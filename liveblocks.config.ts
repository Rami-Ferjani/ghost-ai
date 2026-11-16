import type { JsonObject, LiveList } from "@liveblocks/client";
import type { CanvasNode, CanvasEdge } from "@/types/canvas";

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
    nodes: LiveList<{[key: string]: any}>;
    edges: LiveList<{[key: string]: any}>;
  }
}

export {};
