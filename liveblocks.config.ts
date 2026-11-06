import type { JsonObject, LiveList } from "@liveblocks/client";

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
      nodes: LiveList<{ id: string; x: number; y: number; type: string; data: JsonObject }>;
      edges: LiveList<{ id: string; from: string; to: string; type: string; data: JsonObject }>;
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
