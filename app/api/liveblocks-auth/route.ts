import { auth, clerkClient } from "@clerk/nextjs/server";
import { getCurrentClerkIdentity, hasUserAccessToProject } from "@/lib/project-access";

export async function POST(req: Request) {
  // Lazy-import the Liveblocks client so the secret-key-dependent singleton is only
  // evaluated when a request arrives, not at module-load during build/page-data collection.
  const { liveblocksClient, generateCursorColor } = await import("@/lib/liveblocks-client");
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
  const client = await clerkClient();
  const clerkUser = await client.users.getUser(userId);
  if (!clerkUser) {
    return Response.json({ error: "Failed to retrieve user information" }, { status: 500 });
  }

  const displayName = clerkUser.fullName ?? clerkUser.firstName ?? clerkUser.lastName ?? "Unknown";
  const avatarUrl = clerkUser.imageUrl ?? "";

  try {
    // Step 4: Verify project access (inside the try so a thrown error returns a clean JSON 500, not an unhandled rejection)
    const { email } = await getCurrentClerkIdentity();
    const hasAccess = await hasUserAccessToProject(userId, email, projectId);

    if (!hasAccess) {
      return Response.json({ error: "Forbidden: no access to this project" }, { status: 403 });
    }

    // Step 5: Generate deterministic cursor color (inside the same try)
    const cursorColor = generateCursorColor(userId);

    // Step 6: Ensure the room exists (projectId is the room id) and issue the session token
    // @liveblocks/node real API: getOrCreateRoom creates or returns the room (projectId as room id);
    // the room must exist for the session to be issued. The plan's written createRoom({ private, metadata })
    // params do not match CreateRoomOptions; defaultAccesses (RoomPermissions) replaces the invalid `private` field.
    await liveblocksClient.getOrCreateRoom(projectId, {
      defaultAccesses: ["*:read"],
      metadata: {
        projectId,
        userId,
        displayName,
        avatarUrl,
      },
    });

    // @liveblocks/node real API: prepareSession prepares a session and authorize() returns the access token (AuthResponse).
    // The plan's written createSessionToken(room.id, {...}) does not exist; prepareSession + authorize is the real surface.
    const session = await liveblocksClient.prepareSession(userId, {
      userInfo: {
        name: displayName,
        avatar: avatarUrl,
        cursorColor,
      },
    });
    const authResponse = await session.authorize();
    if (authResponse.error) {
      return Response.json(
        { error: authResponse.error.message },
        { status: 500 }
      );
    }

    return Response.json(
      { token: authResponse.body, name: displayName, avatar: avatarUrl, cursorColor },
      { status: 200 }
    );
  } catch (err) {
    // Handle room creation or token generation failures
    const errorMessage = err instanceof Error ? err.message : "Failed to create Liveblocks session";
    return Response.json({ error: errorMessage }, { status: 500 });
  }
}
