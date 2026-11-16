when i open a project from the side bar i get this error 

**Export LiveBlocks doesn't exist in target module**

./components/editor/workspace-toggle-client.tsx (3:1)

```
Export LiveBlocks doesn't exist in target module
  1 | "use client";
  2 | import { useState, useCallback } from "react";
> 3 | import { LiveBlocks, ClientSideSuspense } from "@liveblocks/react/suspense";
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  4 | import { EditorNavbar } from "@/components/editor/editor-navbar";
  5 | import { ProjectSidebar } from "@/components/editor/project-sidebar";
  6 | import { CanvasWrapper } from "@/components/editor/canvas-wrapper";

The export LiveBlocks was not found in module [project]/node_modules/@liveblocks/react/dist/suspense.js [app-client] (ecmascript).
Did you mean to import LiveblocksProvider?
All exports of the module are statically known (It doesn't have dynamic exports). So it's known statically that the requested export doesn't exist.

Import trace:
  Server Component:
    ./components/editor/workspace-toggle-client.tsx
    ./components/editor/workspace-layout.tsx
    ./app/editor/[roomId]/page.tsx
```

  
deeply analyze the issue and when you come up with a solution present it to me and wait for me to give oyu the green light to proceed with the fix.
