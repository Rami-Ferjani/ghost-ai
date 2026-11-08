# Liveblocks Collaboration Setup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the three foundational pieces for realtime collaboration: typed config, server client, and auth route.

**Architecture:** Three independent files built in parallel, then verified. The config defines types for the client, the client provides a cached server-side Liveblocks instance, and the auth route uses it to issue session tokens after verifying Clerk authentication and project membership.

**Tech Stack:** Next.js 16, Clerk (@clerk/nextjs/server), Prisma + PostgreSQL, Liveblocks (@liveblocks/node, @liveblocks/react), TypeScript.

**Spec:** `docs/superpowers/specs/2026-10-08-liveblock-setup-design.md`

## Global Constraints

- Do NOT modify any existing source files.
- Do NOT add dependencies — `@liveblocks/client`, `@liveblocks/react`, `@liveblocks/react-ui`, `@liveblocks/react-flow` are already installed at `^3.24.5`.
- Do NOT change Canvas, Editor, or UI components.
- Do NOT touch Prisma schema or database.
- Do NOT modify Clerk authentication setup.
- Use `"use client"` only where required (none in this feature).
- Server components preferred for routes.
- All types must be explicit — no `any`.
- Use the project's CSS custom property tokens from `globals.css` for colors (via the canvas palette defined in `context/ui-context.md`).
- The Liveblocks secret key is stored in `.env` — read it via `process.env.LIVEBLOCKS_SECRET_KEY`.

## Review Focus

1. **Missing user info in session token:** The spec says to return name and avatar, but the auth route only has `userId` and `email`. The route must fetch the Clerk user object to get display name and avatar. Test: auth route returns 404 response when Clerk user lookup fails.
2. **Empty room creation failure:** If `liveblocksClient.createRoom()` fails (e.g., network error), the route should return 500 with a clear error message, not silently proceed. Test: simulate room creation failure and verify 500 status.
3. **Duplicate room creation:** If the room already exists, `createRoom()` should not create a duplicate. Verify that the route handles existing rooms gracefully (Liveblocks API may throw or return existing room — handle accordingly).
4. **Unauthorized project access:** If `hasUserAccessToProject` returns false, the route must return 403, not 401 or 500. Test: authenticated but non-owner/non-collaborator user receives 403.
5. **Secret key missing from env:** If `LIVEBLOCKS_SECRET_KEY` is not set, the client creation should fail with a clear error. Test: env var not present → 500 with descriptive message.

---

## Task 1: Update `liveblocks.config.ts` with Presence and UserMeta

**Files:**
- Modify: `liveblocks.config.ts`

**Interfaces:**
- Consumes: None
- Produces: Typed `Liveblocks` global interface with `Presence`, `UserMeta`, and empty placeholders for `Storage`, `RoomEvent`, `ThreadMetadata`, `RoomInfo`

### Step 1: Rewrite `liveblocks.config.ts` to define Presence and UserMeta

Replace the stubbed config with proper typing:

```typescript
// Define Liveblocks types for your application
// https://liveblocks.io/docs/api-reference/liveblocks-react#Typing-your-data
declare global {
  interface Liveblocks {
    // Each user's Presence
    Presence: {
      cursor: { x: number; y: number };
      isThinking: boolean;
    };

    // The Storage tree for the room
    Storage: {
      // Placeholder for future canvas content
      nodes: LiveList<{ id: string; x: number; y: number; type: string; data: Record<string, unknown> }>;
      edges: LiveList<{ id: string; from: string; to: string; type: string; data: Record<string, unknown> }>;
    };

    // Custom user info set when authenticating
    UserMeta: {
      id: string;
      info: {
        name: string;
        avatar: string;
        cursorColor: string;
      };
    };

    // Custom events
    RoomEvent: {};

    // Custom metadata set on threads
    ThreadMetadata: {};

    // Custom room info set with resolveRoomsInfo
    RoomInfo: {};
  }
}

export {};
```

**Key decisions:**
- `Storage` is defined with `LiveList` placeholders for nodes and edges (future canvas schema)
- `UserMeta.info` includes `cursorColor` in addition to `name` and `avatar` (as specified)
- `Cursor` is in `Presence`, not `UserMeta` (Liveblocks convention)

### Step 2: Verify TypeScript compiles

Run: `npm run build`
Expected: PASS (no errors related to liveblocks types)

### Step 3: Commit

```bash
git add liveblocks.config.ts
git commit -m "feat: define Liveblocks Presence and UserMeta types"
```

---

## Task 2: Create Liveblocks Server Client

**Files:**
- Create: `lib/liveblocks-client.ts`

**Interfaces:**
- Consumes: `process.env.LIVEBLOCKS_SECRET_KEY`
- Produces: `liveblocksClient` (singleton instance) and `generateCursorColor(userId: string): string`

### Step 1: Write the client file

Create `lib/liveblocks-client.ts` with:

```typescript
import { createClient } from "@liveblocks/node";
import type { Room } from "@liveblocks/node";

// Singleton Liveblocks server client
const liveblocksClient = createClient({
  secretKey: process.env.LIVEBLOCKS_SECRET_KEY!,
});

export { liveblocksClient };

// Color palette from the canvas design (context/ui-context.md)
const CURSOR_COLORS: string[] = [
  "#10233D", // Blue
  "#2E1938", // Purple
  "#3A1C2D", // Dark magenta
  "#1A3A4A", // Teal
  "#2E3E4A", // Slate blue
  "#3E2E4E", // Violet
  "#1E2E3E", // Steel blue
  "#2E4E3E", // Mint
];

// Deterministic color generation: hash user ID to pick a consistent color
export function generateCursorColor(userId: string): string {
  let hash = 0;
  for (let i = 0; i < userId.length; i++) {
    hash = ((hash << 5) - hash) + userId.charCodeAt(i);
    hash = hash & hash; // Convert to 32-bit integer
  }
  return CURSOR_COLORS[Math.abs(hash) % CURSOR_COLORS.length];
}
```

**Key decisions:**
- Use `@liveblocks/node` (not `@liveblocks/client`) for server-side auth endpoint
- Singleton pattern via module-level export (Node.js module caching handles singleton behavior)
- 8 colors matching the canvas node palette — deterministic via simple hash
- `!` on `LIVEBLOCKS_SECRET_KEY` — TypeScript strict mode requires explicit handling; env var should be present in production

### Step 2: Verify TypeScript compiles

Run: `npm run build`
Expected: PASS (no errors related to liveblocks-client)

### Step 3: Commit

```bash
git add lib/liveblocks-client.ts
git commit -m "feat: add cached Liveblocks server client and deterministic cursor color generation"
```

---

## Task 3: Create `/api/liveblocks-auth` Route

**Files:**
- Create: `app/api/liveblocks-auth/route.ts`

**Interfaces:**
- Consumes: `getCurrentClerkIdentity()` from `lib/project-access.ts`, `hasUserAccessToProject()` from `lib/project-access.ts`, `liveblocksClient` from `lib/liveblocks-client.ts`, `generateCursorColor()` from `lib/liveblocks-client.ts`
- Produces: JSON response with `token`, `name`, `avatar`, and `cursorColor`

### Step 1: Write the auth route

Create `app/api/liveblocks-auth/route.ts`:

```typescript
import { auth, clerkClient } from "@clerk/nextjs/server";
import { Response } from "next/server";
import { liveblocksClient, generateCursorColor } from "@/lib/liveblocks-client";
import { getCurrentClerkIdentity, hasUserAccessToProject } from "@/lib/project-access";

export async function POST(req: Request) {
  // Step 1: Parse request body
  let body: unknown;
  try {
    body = (await req.json()) as unknown;
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  const projectId = (body as { projectId?: string }).projectId;
  if (!projectId || typeof projectId !== "string") {
    return Response.json({ error: "projectId is required" }, { status: 400 });
  }

  // Step 2: Authenticate via Clerk
  const { isAuthenticated, userId } = await auth();
  if (!isAuthenticated || !userId) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Step 3: Get Clerk user info for name and avatar
  const clerkUser = await clerkClient().users.getUser(userId);
  if (!clerkUser) {
    return Response.json({ error: "Failed to retrieve user information" }, { status: 500 });
  }

  const displayName = clerkUser.fullName ?? clerkUser.firstName ?? clerkUser.lastName ?? "Unknown";
  const avatarUrl = clerkUser.imageUrl ?? "";

  // Step 4: Verify project access
  const { email } = await getCurrentClerkIdentity();
  const hasAccess = await hasUserAccessToProject(userId, email, projectId);

  if (!hasAccess) {
    return Response.json({ error: "Forbidden: no access to this project" }, { status: 403 });
  }

  // Step 5: Generate deterministic cursor color
  const cursorColor = generateCursorColor(userId);

  // Step 6: Create room if it doesn't exist and issue session token
  try {
    const room = await liveblocksClient.createRoom(projectId, {
      private: true,
      metadata: {
        projectId,
        userId,
        displayName,
        avatarUrl,
      },
    });

    const token = await liveblocksClient.createSessionToken(room.id, {
      userId,
      name: displayName,
      avatar: avatarUrl,
      cursorColor,
    });

    return Response.json(
      { token, name: displayName, avatar: avatarUrl, cursorColor },
      { status: 200 }
    );
  } catch (err) {
    // Handle room creation or token generation failures
    const errorMessage = err instanceof Error ? err.message : "Failed to create Liveblocks session";
    return Response.json({ error: errorMessage }, { status: 500 });
  }
}
```

**Key decisions:**
- Request body requires `projectId` — the auth route needs to know which room to create
- Clerk user lookup fetches `fullName` (fallback to `firstName`/`lastName`) and `imageUrl`
- Room created as `private: true` (Liveblocks convention for user-specific rooms)
- `createRoom` handles room creation — if room already exists, Liveblocks API may throw or return existing room; wrapped in try/catch
- Session token includes `name`, `avatar`, and `cursorColor` as specified in the spec
- Error handling: 400 for invalid input, 401 for unauthorized, 403 for no project access, 500 for client/server errors

### Step 2: Verify TypeScript compiles

Run: `npm run build`
Expected: PASS (no errors related to liveblocks-auth route)

### Step 3: Commit

```bash
git add app/api/liveblocks-auth/route.ts
git commit -m "feat: add Liveblocks authentication route for session token issuance"
```

---

## Task 4: Integration Verification

**Files:**
- None (verification only)

**Interfaces:**
- Consumes: All three files from Tasks 1-3
- Produces: Verification results

### Step 1: Run build verification

Run: `npm run build`
Expected: PASS (exit code 0, no errors)

### Step 2: Verify all spec requirements

Run: `npm run lint`
Expected: PASS (no errors or warnings from new files)

### Step 3: Confirm file contents match spec

Read and verify:
1. `liveblocks.config.ts` has Presence (`cursor`, `isThinking`) and UserMeta (`id`, `info: { name, avatar, cursorColor }`)
2. `lib/liveblocks-client.ts` exports a singleton `liveblocksClient` and deterministic `generateCursorColor(userId: string): string`
3. `app/api/liveblocks-auth/route.ts` requires Clerk auth, checks project access, returns 403 on failure, creates room, returns token

### Step 4: Commit verification

```bash
git add docs/superpowers/plans/2026-10-08-liveblock-setup.md
git commit -m "docs: finalize Liveblocks setup implementation plan"
```

---

## Verification Checklist

- [ ] `liveblocks.config.ts` defines Presence (`cursor: { x, y }`, `isThinking: boolean`) and UserMeta (`id: string`, `info: { name, avatar, cursorColor }`)
- [ ] Liveblocks server client is cached (singleton via module-level export)
- [ ] Color generation is deterministic: `generateCursorColor(userId)` produces the same color for the same user ID
- [ ] Auth route requires Clerk authentication (`auth()` returns 401 if not authenticated)
- [ ] Project access is checked using existing `hasUserAccessToProject()` helper
- [ ] Unauthorized access returns `403` with descriptive error message
- [ ] Liveblocks rooms are created only when necessary (wrapped in try/catch)
- [ ] Session metadata includes `name`, `avatar`, and `cursorColor`
- [ ] `npm run build` passes (exit code 0)
- [ ] `npm run lint` passes (no errors or warnings from new files)