# Task: Create an Implementation Plan for a 4B Coding Model

Replace the existing canvas placeholder with a Liveblocks-based React Flow canvas.

Your responsibility is to perform **all architectural reasoning, codebase investigation, technical decision-making, and implementation planning** before the 4B model starts implementing anything.

You are a 35B-parameter model. The implementation will be delegated to a significantly smaller 4B-parameter model using Pi's sub-agent system.

Therefore, do not create a plan that assumes the implementing model can independently solve complex architectural problems, infer missing requirements, or make good technical decisions. Your job is to eliminate as much ambiguity and reasoning as possible before implementation begins.

## 1. Understand the Existing Codebase

Before creating the plan:

- Inspect the existing project structure and relevant implementation files.
- Identify the current workspace page, canvas placeholder, React Flow setup (if any), Liveblocks configuration, authentication endpoint, and existing shared types.
- Inspect the existing dependencies and installed package versions. Do not assume APIs or examples from different versions are compatible.
- Identify existing conventions, reusable components, hooks, utilities, and architectural patterns.
- Trace the relevant data flow and understand how the current workspace obtains and passes its room ID.
- Identify any existing implementation that should be reused rather than recreated.

Do not make assumptions when the codebase can answer a question.

## 2. Investigate the Pi Sub-Agent Environment

The 4B model will use Pi's sub-agent capabilities to execute your implementation plan.

You have access to the same Pi sub-agent system and its available sub-agent tools/skills.

Before writing the plan:

- Inspect the available sub-agent capabilities, their instructions, and their limitations.
- Determine what types of tasks can be delegated effectively.
- Identify whether sub-agents can independently inspect files, modify files, run commands, and verify implementations.
- Understand any relevant context-sharing or coordination limitations.
- Determine whether the sub-agent system supports parallel execution safely.

Use your findings to design a plan that works with the actual available environment, not an assumed multi-agent architecture.

## 3. Decide the Execution Strategy

You must explicitly decide whether implementation should follow:

- **Parallel execution:** Independent tasks are assigned to different sub-agents and executed concurrently.
- **Sequential execution:** Tasks are executed in a controlled order, with each step depending on the verified output of the previous step.
- **Hybrid execution:** Independent tasks are parallelized, while dependent or integration-sensitive tasks are executed sequentially.

Do not automatically choose parallel execution just because sub-agents are available.

Analyze:

- File ownership and potential overlapping modifications.
- Dependencies between implementation tasks.
- Shared context requirements.
- Integration complexity.
- Whether parallel work would actually save time or introduce merge conflicts and inconsistencies.

Choose the strategy that maximizes implementation reliability for a 4B model.

Explain your decision and provide an explicit execution order.

For parallel tasks, specify which sub-agent handles each task, what files it owns, and what other tasks it depends on.

For sequential tasks, specify what must be completed and verified before proceeding.

**Avoid assigning multiple agents to modify the same files simultaneously.**

## 4. Prepare Work for the 4B Model

Investigate whether you can reduce the implementation burden by preparing useful supporting materials.

Consider preparing:

- Implementation helper scripts.
- Small code templates or skeletons.
- Type definitions.
- API usage examples compatible with the installed package versions.
- File-specific implementation instructions.
- Validation scripts.
- Build, lint, or type-check commands.
- A dependency map.
- A checklist of implementation requirements.
- Any other reusable artifacts that would reduce the amount of reasoning required from the 4B model.

Do not create unnecessary abstractions or infrastructure.

If a script or artifact can safely be prepared now and will make implementation more deterministic, prepare it.

If you create or modify any files, clearly identify them, explain their purpose, and distinguish preparation artifacts from implementation changes.

Do not implement the actual canvas feature yourself unless explicitly required to prepare a supporting artifact. The main objective is to produce an implementation-ready plan.

## 5. Feature Requirements

Replace the canvas placeholder with a Liveblocks-based React Flow canvas.

### Workspace architecture

1. Keep the workspace page server-side.
2. Create a client-side editor/canvas wrapper that initializes the Liveblocks room.

### Liveblocks integration

The client-side wrapper should include:

- `LiveblocksProvider` using `/api/liveblocks-auth`.
- `RoomProvider` using the current room ID.
- Initial presence with `cursor: null`.
- `ClientSideSuspense` with a simple loading state.
- An error fallback for Liveblocks connection issues.

### React Flow integration

Wire React Flow to Liveblocks state:

- Use `useLiveblocksFlow`.
- Enable suspense.
- Start with empty nodes and edges.
- Pass synchronized nodes, edges, and their corresponding change handlers into `ReactFlow`.

### Shared types

- Add shared canvas types in `types/canvas.ts`.
- Follow existing project conventions.
- Avoid duplicating types that already exist.

Treat these as required functional requirements, not suggestions. If you identify a conflict with the existing architecture or installed library versions, explain it and recommend a concrete resolution.

## 6. Scope Limits — Strictly Enforced

This task is exclusively about establishing the collaborative canvas foundation.

**Do not expand the scope.**

The implementation must NOT include:

- Canvas controls or additional UI controls.
- Custom node rendering.
- Custom edge rendering.
- Persistence logic or database integration for canvas data.
- AI behavior or AI-powered canvas functionality.
- Additional canvas features that are not explicitly required.

Use the default React Flow node and edge rendering.

Do not introduce functionality simply because it might be useful in a future iteration.

Keep the implementation minimal and focused on establishing the Liveblocks-backed collaborative canvas infrastructure.

If you identify future improvements, list them separately under optional future considerations. Do not include them in the implementation tasks.

## 7. Technical Research and Compatibility

Verify the exact APIs and usage patterns against the installed versions of:

- Liveblocks.
- The relevant Liveblocks React Flow integration.
- React Flow / `@xyflow/react`.
- Any other directly relevant dependencies.

Do not invent hook signatures, provider props, configuration options, or imports.

Identify:

- Required imports and their actual package locations.
- Required provider nesting.
- Required hook configuration.
- Required types and generic parameters.
- Any necessary setup or configuration.
- Potential compatibility issues.

When useful, provide concrete code snippets or reference implementations that the 4B model can follow directly.

## 8. Design the Implementation Plan for a 4B Model

This is particularly important.

The plan must be extremely explicit and implementation-oriented.

For every implementation task, provide:

1. **Task ID:** A unique identifier.
2. **Objective:** Exactly what needs to be accomplished.
3. **Assigned agent:** Main agent or a specific sub-agent.
4. **Files to inspect:** Existing files the agent must understand.
5. **Files to create or modify:** Explicit paths whenever possible.
6. **Implementation instructions:** Concrete steps, including relevant APIs, imports, component structure, and expected behavior.
7. **Dependencies:** Tasks that must be completed first.
8. **Constraints:** Things the agent must not change or introduce.
9. **Acceptance criteria:** Specific conditions that establish completion.
10. **Verification:** Commands or checks to run.

Avoid vague instructions such as "integrate Liveblocks" or "connect React Flow."

Instead, explain exactly how each part should be implemented based on your codebase investigation.

Keep individual tasks small enough that a 4B model can execute them reliably.

Do not make sub-agents independently redesign the architecture or make major technical decisions. Those decisions belong to you.

## 9. Integration and Verification Strategy

Define how the main agent should integrate and verify the work.

Include:

- Integration order.
- Expected interfaces and contracts between components.
- How to detect inconsistent implementations from different sub-agents.
- TypeScript checks.
- Linting and build checks.
- Relevant runtime or functional checks.
- How to verify that the workspace remains server-side while the canvas functionality runs client-side.
- How to verify that the room ID is correctly propagated.
- How to verify that node and edge changes are synchronized through Liveblocks.

Distinguish between checks that can be performed automatically and those requiring manual testing.

## 10. Check When Done — Mandatory Acceptance Criteria

The implementation is not complete until ALL the following conditions are satisfied:

1. **Client canvas wrapper:** The client-side canvas wrapper correctly initializes and sets up the Liveblocks room.
2. **Collaborative React Flow:** React Flow uses Liveblocks-synchronized nodes and edges, including their corresponding change handlers.
3. **Shared types:** Shared canvas types exist in `types/canvas.ts` and follow the existing project conventions.
4. **Build verification:** `npm run build` completes successfully.

The 4B model must explicitly verify each condition before declaring the task complete.

Do not treat a successful TypeScript check as a substitute for a successful production build.

If the build fails:

- Investigate the actual cause.
- Fix issues introduced by this implementation.
- Avoid modifying unrelated functionality to force the build to pass.
- Rerun `npm run build` after the fixes.

The final implementation report must list each acceptance criterion and its verification result.

## 11. Output Format

Produce a structured implementation plan with these sections:

1. **Codebase Investigation:** Relevant files, existing architecture, and findings.
2. **Sub-Agent Environment Investigation:** Available Pi sub-agents, capabilities, limitations, and relevant findings.
3. **Architectural Decisions:** Final architecture and reasoning behind important decisions.
4. **Execution Strategy:** Parallel, sequential, or hybrid, with justification.
5. **Preparation Artifacts:** Files, scripts, templates, or other materials prepared for the 4B model.
6. **Dependency Graph:** Task dependencies and execution order.
7. **Detailed Implementation Tasks:** Explicit, agent-ready instructions for every task.
8. **Integration Strategy:** How the main agent coordinates and integrates sub-agent work.
9. **Verification Plan:** Commands, checks, and acceptance criteria.
10. **Risks and Edge Cases:** Potential problems and their concrete solutions.
11. **Out-of-Scope Items:** Explicit confirmation of excluded functionality.
12. **Final Handoff Instructions:** A concise operational guide telling the 4B model exactly how to begin, delegate, execute, and finish the implementation.

## 12. Important Rules

- Do all substantial architectural thinking yourself.
- Do not delegate architectural investigation or planning to the 4B model.
- Do not leave important implementation decisions unresolved.
- Do not assume the 4B model will infer missing details correctly.
- Do not create unnecessary tasks or overcomplicate the implementation.
- Prefer existing project patterns over introducing new abstractions.
- Do not assume parallel execution is always better.
- Make the plan deterministic and easy to follow.
- Ensure sub-agents have clearly defined ownership and deliverables.
- Do not allow sub-agents to modify overlapping files concurrently.
- Do not silently omit requirements.
- Do not modify unrelated functionality.
- Strictly respect the scope limits.
- If something cannot be verified, explicitly state that rather than guessing.

**Your final deliverable must be a complete, implementation-ready plan that allows a 4B model to focus primarily on following instructions, writing code, and verifying results rather than solving architectural problems.**