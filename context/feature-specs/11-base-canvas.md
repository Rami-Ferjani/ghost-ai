Replace the canvas placeholder with a Liveblocks-based react flow canvas.Check the liveblock skills for this task.



##Implementation

1.Keep the workspace page server-side.

2.Create a client-side editor/canvas wrapper that sets up the Liveblocks room.

    it should include:

     -`LiveblocksProvider` using `/api/liveblocks-auth`

     -`RoomProvider` using the current room ID

    -initial presence with `cursor:null`

     -ClientSideSuspense` with a simple loading state

     -an error fallback for Liveblocks connection issues

3-Wire React Flow to Liveblocks state.

  -use `useLiveblocksFlow`

  -enable suspense

   -start with empty nodes and edges

  -pass the synced nodes, edges, and change handlers into `ReactFlow`



4-Add shared canvas types in `types/canvas.ts`

  `node data should support:`

 `-label` 

 `-color`

 `-shape`



`Also define the custon node and edge types:`

`-`canvasNode``

`-`canvasEdge``



`5.Render the basic canvas.`

`Include:`

`-loose connection behavior`

`-`fitView``

`-`MiniMap``

`-dot pattern background`



`##scope limits`

`-Don't add controls yet`

`-Don't add custome node or edge rendering yet`

`-don't add persistence logic`

`-don't add AI behavior`

`-kepp this focused on the collaborative canvas foundation`



`##Check When Done`

`-Client canvas wrapper sets up the Liveblocks room.`

`-react flow uses Liveblocks-synced nodes and edges.`

-shared canvas types exist in `types/canvas.ts`

-`npm run build` passes