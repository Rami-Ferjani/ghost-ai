"use client";

import type { OnNodesChange, OnEdgesChange, OnConnect, OnDelete } from "@xyflow/react";
import { useLiveblocksFlow, Cursors } from "@liveblocks/react-flow";
import { ReactFlow } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import "@liveblocks/react-ui/styles.css";
import "@liveblocks/react-flow/styles.css";

export interface CanvasWrapperProps { projectId: string; }

/**
 * Canvas wrapper component that manages LiveBlocks collaboration and
 * React Flow integration for a canvas project.
 */
export const CanvasWrapper: React.FC<CanvasWrapperProps> = ({ projectId }) => {
  const currentRoomId = (): string => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get("roomId") ?? projectId;
  };

  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, onDelete } = useLiveblocksFlow({
    suspense: true,
    nodes: {
      sync: { "*": { label: false, color: "atomic", shape: "atomic" }}
    },
    edges: {
      sync: { "*": {} }
    }
 });

  return (
    <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDelete={onDelete}
        fitView
        style={{ backgroundColor: "#0a0f14" }}
        >
      <Cursors />
    </ReactFlow>
  );
};