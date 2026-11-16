import type { JsonObject } from "@liveblocks/client";

/**
 * Base data interface for canvas nodes stored in LiveBlocks storage.
 */
export interface CanvasNodeData extends JsonObject {
  label: string;
  color: string;
  shape: string;
}

/**
 * Extended canvas node type containing position information.
 */
export interface CanvasNode extends JsonObject {
  id: string;
  x: number;
  y: number;
  data: CanvasNodeData;
}

/**
 * Base data interface for canvas edges stored in LiveBlocks storage.
 */
export interface CanvasEdgeData extends JsonObject {
  label?: string;
}

/**
 * Extended canvas edge type containing source/target information.
 */
export interface CanvasEdge extends JsonObject {
  id: string;
  from: string;
  to: string;
  data: CanvasEdgeData;
}


// Merge TypeScript types into liveblocks generic interfaces
export type SyncedCanvasNodes = CanvasNode[];
export type SyncedCanvasEdges = CanvasEdge[];

/**
 * Change handlers for canvas mutations in LiveBlocks.
 */
export interface CanvasChangeHandlers {
  addNode(node: CanvasNode): void;
  updateNode(id: string, partialData: Partial<CanvasNodeData>): void;
  removeNode(id: string): void;
}
