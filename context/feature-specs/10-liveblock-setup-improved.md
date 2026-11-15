# Task: Design an Implementation Plan for a 4B Model Using Pi Sub-Agents

Your task is to investigate the existing codebase and produce a detailed, implementation-ready plan for the following task.

**You are the senior architect and planner. A smaller 4B-parameter model will execute your plan.**

You have access to the same repository, tools, and Pi sub-agent capabilities that the 4B implementation model will have. Take advantage of this to prepare the implementation process as much as possible.

## Most Important Objective

Do ALL the architectural thinking, investigation, technical decision-making, and implementation planning yourself.

Do not delegate architectural decisions to the 4B model.

The 4B model should primarily execute clearly specified instructions rather than figure out how the system should work.

Your plan must be:

- Explicit and unambiguous.
- Grounded in the actual repository implementation.
- Broken into small, manageable implementation steps.
- Suitable for a relatively weak 4B-parameter coding model.
- Designed around the available Pi sub-agent capabilities.
- Structured to minimize context consumption, unnecessary file exploration, and implementation mistakes.

Do not assume that the codebase follows conventional patterns. Inspect it first.

---

# Phase 1: Repository Investigation

Before writing the plan, investigate the existing implementation.

Examine the relevant areas, including:

- Project structure and existing architecture.
- Package dependencies and installed Liveblocks packages.
- Existing Liveblocks-related configuration or implementation, if any.
- Clerk authentication configuration and existing authentication patterns.
- Existing project access helpers and their exact behavior.
- Project database schema and project ownership/collaboration relationships.
- Existing API route conventions, error handling, and response formats.
- Existing `lib` utilities and server-side client initialization patterns.
- TypeScript configuration and relevant type conventions.
- Existing tests and build configuration.

Trace the actual execution paths wherever necessary.

Identify:

1. Which files need to be created.
2. Which existing files need modification.
3. Which existing helpers should be reused.
4. Which implementation details are already handled by the codebase.
5. Any potential conflicts, architectural issues, or missing information.
6. Any assumptions that must be verified before implementation.

Avoid unnecessary exploration of unrelated parts of the application.

---

# Phase 2: Pi Sub-Agent Investigation and Execution Strategy

Inspect the actual Pi sub-agent environment available to you.

The 4B model will use the same environment, so investigate the capabilities that are genuinely available.

Determine:

- Which sub-agent skills and tools are installed.
- How sub-agents are invoked.
- Whether sub-agents can access the same repository.
- Whether they can work on separate files safely.
- Whether their results are returned to the parent agent as summaries or full context.
- Any limitations concerning shared context, file access, concurrent execution, or coordination.
- Whether there are existing skills or workflows that can help with implementation, testing, or code review.

Do not assume a particular sub-agent capability exists without verifying it.

## Choose the Execution Strategy

Explicitly decide whether the 4B model should use:

**A. Sequential execution**

- The parent agent implements one step at a time.
- Each step builds on verified results from the previous step.
- Sub-agents may be used for isolated investigation or review.

**B. Parallel execution**

- Independent tasks are delegated to separate sub-agents.
- The parent agent coordinates their work and integrates the results.

**C. Hybrid execution**

- Independent investigation or implementation tasks are parallelized.
- Dependent tasks are executed sequentially.
- The parent agent handles integration and verification.

Choose whichever strategy is most reliable and efficient for THIS specific task and the capabilities you actually inspected.

Explain your decision.

If parallel or hybrid execution is appropriate, specify:

- Exactly which tasks should be delegated.
- Which files each sub-agent is allowed to modify.
- What information each sub-agent needs.
- What each sub-agent must return.
- Dependencies between sub-agents.
- How the parent agent should integrate and verify their work.
- How to prevent overlapping file modifications and conflicting changes.

Do not introduce parallelism simply because sub-agents are available. Reliability is more important than theoretical speed.

---

# Phase 3: Prepare Implementation Assets

Think about what you can prepare to make implementation easier for the 4B model.

Determine whether any of the following would be useful:

- Implementation scripts.
- Small helper scripts for validation or verification.
- Predefined code snippets or templates.
- Detailed sub-agent task prompts.
- File-specific implementation instructions.
- A dependency or execution checklist.
- Test commands or validation procedures.
- Other reusable assets that reduce the amount of reasoning required during implementation.

If useful, actually create these assets in the repository or in a clearly designated planning directory.

However:

- Do not implement the requested feature yourself.
- Do not modify production source files.
- Do not make architectural changes.
- Do not install unnecessary dependencies.
- Do not create scripts or documentation that add more complexity than they remove.

If you create an asset, explain its purpose, location, and exactly how the 4B model should use it.

If no additional assets are useful, explicitly say so.

---

# Phase 4: Produce the Implementation Plan

Write a complete implementation plan that the 4B model can follow without having to rediscover the architecture.

## Feature Requirements

Set up the realtime collaboration infrastructure using Liveblocks.

### 1. Liveblocks Configuration

Configure `liveblocks.config.ts` at the project root.

Define:

**Presence**

- Cursor position.
- `isThinking` boolean.

**UserMeta**

- User ID.
- Display name.
- Avatar URL.
- Cursor color.

Use the correct Liveblocks types and conventions based on the installed package versions.

### 2. Liveblocks Server Client

Create a cached Liveblocks Node.js client in `lib`.

Add a helper that deterministically maps a user ID to a consistent color from a fixed palette.

Specify the intended implementation and any important edge cases.

### 3. Authentication Route

Create `POST /api/liveblocks-auth`.

Use the project ID as the Liveblocks room ID.

The route must:

1. Require Clerk authentication.
2. Verify project access using the existing project access helper.
3. Ensure the Liveblocks room exists, creating it only if necessary.
4. Return a session token containing:
   - User name.
   - Avatar.
   - Generated cursor color.

Return `403` for unauthorized project access.

Specify all relevant authentication, authorization, room creation, and session authorization details.

### 4. Dependencies

All required Liveblocks packages are already installed.

Do not add dependencies unless repository investigation proves an existing dependency is insufficient. Explain any exception.

---

# Phase 5: Implementation Instructions for the 4B Model

This is particularly important.

Write the plan as a set of small, deterministic implementation steps.

For every step, specify:

1. **Objective:** What exactly must be accomplished?
2. **Files:** Exact file paths to create or modify.
3. **Existing context:** Relevant existing functions, types, patterns, and code locations.
4. **Instructions:** Concrete implementation requirements.
5. **Constraints:** What must not be changed or introduced?
6. **Dependencies:** Which previous steps must be completed?
7. **Verification:** How the 4B model can verify the step independently.
8. **Sub-agent assignment:** Whether the parent or a specific sub-agent should execute it.

Where appropriate, provide:

- Exact function signatures.
- Type definitions.
- Expected request and response shapes.
- Required imports.
- Error handling behavior.
- Pseudocode for nontrivial logic.
- Relevant package API usage.

Resolve ambiguities yourself wherever possible.

Do not leave decisions such as which authentication helper to use, which Liveblocks API to call, or how to handle room creation to the 4B model.

If an implementation detail cannot be established from the repository or installed package documentation, clearly identify it rather than inventing an API.

---

# Phase 6: Verification and Completion

Define a concrete verification checklist.

At minimum:

- `liveblocks.config.ts` defines Presence and UserMeta.
- Liveblocks server client is cached.
- Color generation is deterministic.
- Authentication route requires Clerk authentication.
- Project access is checked using the existing helper.
- Unauthorized access returns `403`.
- Liveblocks rooms are created only when necessary.
- Session metadata is attached correctly.
- `npm run build` passes.

Add any relevant tests or additional verification commands based on the existing project setup.

Also specify how the parent agent should review sub-agent changes before considering the task complete.

---

# Required Deliverables

Produce the following:

1. **Repository findings:** A concise summary of the existing architecture relevant to this feature.
2. **Sub-agent assessment:** Available Pi capabilities and recommended execution strategy.
3. **Preparation assets:** Any scripts, templates, or helper files you created, including their locations and usage instructions.
4. **Implementation plan:** Ordered, detailed, file-specific steps.
5. **Sub-agent task prompts:** Ready-to-use prompts for each sub-agent assignment, if applicable.
6. **Verification checklist:** Exact commands and expected outcomes.
7. **Risk assessment:** Likely implementation mistakes and how the 4B model should avoid them.

## Final Quality Requirements

Before finishing, review your own plan from the perspective of a 4B coding model.

Ask yourself:

- Could a 4B model misunderstand any instruction?
- Are there decisions it would still need to make?
- Are there steps that are too large or complicated?
- Are the file boundaries clear enough for sub-agent execution?
- Could parallel execution introduce conflicts?
- Have I provided enough repository context to avoid unnecessary exploration?
- Are the verification instructions concrete enough to catch incorrect implementations?

Fix any weaknesses you identify.

**Do not optimize the plan for a powerful coding model. Optimize it specifically for the 4B model that will execute it.**

The quality of the implementation plan is more important than its brevity.