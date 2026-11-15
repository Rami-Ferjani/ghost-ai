Replace the canvas placeholder with a Liveblocks-based react flow canvas.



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

