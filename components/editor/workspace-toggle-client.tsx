"use client";
import { useState, useCallback } from "react";
import { createClient } from "@liveblocks/client";
import { ClientSideSuspense, RoomProvider, LiveblocksProvider } from "@liveblocks/react/suspense";
import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectSidebar } from "@/components/editor/project-sidebar";
import { CanvasWrapper } from "@/components/editor/canvas-wrapper";
import { AISidebarPlaceholder } from "@/components/editor/ai-sidebar-placeholder";
import type { CollaboratorEnrichment } from "@/lib/share-dialog-helpers";

export interface WorkspaceToggleClientProps {
  project: {
    id: string;
    name: string;
    slug: string;
    ownerId: string;
  };
  userId: string;
  role: "owner" | "collaborator" | null;
  currentEmail: string;
  collaborators: CollaboratorEnrichment[];
}

export const WorkspaceToggleClient: React.FC<WorkspaceToggleClientProps> = ({
  project,
  userId,
  role,
  currentEmail,
  collaborators,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [shareOpen, setShareOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [isInviting, setIsInviting] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleToggleSidebar = useCallback(() => setSidebarOpen((open) => !open), []);

  const handleOnOpenShare = useCallback(() => setShareOpen(true), []);
  const handleOnClose = useCallback(() => setShareOpen(false), []);

  const refreshCollaborators = useCallback(async () => {
    try {
      const res = await fetch(`/api/projects/${project.id}/collaborators`);
      if (!res.ok) return;
      // _unused: data exists
    } catch {
      // Network/API errors: keep the existing collaborator list.
    }
  }, [project.id]);

  const handleInvite = useCallback(async () => {
    setIsInviting(true);
    try {
      const res = await fetch(`/api/projects/${project.id}/collaborators`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: inviteEmail }),
      });
      if (!res.ok) return;
      setInviteEmail("");
      refreshCollaborators();
    } catch {
      // Invite failed: keep the invite email for retry.
    } finally {
      setIsInviting(false);
    }
  }, [inviteEmail, project.id, refreshCollaborators]);

  const handleRemove = useCallback(async (email: string) => {
    try {
      const res = await fetch(`/api/projects/${project.id}/collaborators`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) return;
      refreshCollaborators();
    } catch {
      // Remove failed: leave the email as-is for retry.
    }
  }, [project.id, refreshCollaborators]);

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(`/editor/${project.id}`);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1500);
    } catch {
      // Clipboard write failure: do not overwrite parent state.
    }
  }, [project.id]);

  const share = {
    open: shareOpen,
    onClose: handleOnClose,
    onOpenShare: handleOnOpenShare,
    project,
    role,
    currentEmail,
    collaborators,
    inviteEmail,
    setInviteEmail,
    isInviting,
    onInvite: handleInvite,
    onRemove: handleRemove,
    copyUrl: `/editor/${project.id}`,
    isCopied,
    onCopyLink: handleCopyLink,
  };

  // Create superClient for independent liveblocks context
  const superClient = createClient({
    authEndpoint: async (room?: string) => {
      const res = await fetch("/api/liveblocks-auth", {
        method: "POST",
        body: JSON.stringify({ projectId: room ?? "" }),
        });
        if (!res.ok) throw new Error(await res.json().then((data) => data.error || "Failed"));
        return res.json();
      },
    });

  // Current roomId from URL params or projectId fallback
  const currentRoomId = (): string => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get("roomId") ?? project.id;
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Top navbar */}
      <EditorNavbar
        isSidebarOpen={sidebarOpen}
        onToggleSidebar={handleToggleSidebar}
        projectId={project.id}
        projectName={project.name}
        userId={userId}
        share={share}
      />
      {/* Body: left sidebar, right AI sidebar, central canvas */}
      <div className="flex h-full overflow-hidden">
        {/* Left sidebar */}
        <ProjectSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          projects={[project]}
          currentUserId={userId}
          selectedProjectId={project.id}
          onSelectProject={() => setSidebarOpen(true)}
          onOpenCreate={() => {}}
          onOpenRename={() => {}}
          onOpenDelete={() => {}}
        />
        {/* Central canvas with LiveBlocks provider boundary */}
        <main className="flex-1 flex overflow-hidden">
          <ClientSideSuspense
            fallback={<div className="flex items-center justify-center h-full text-muted">Loading canvas...</div>}
            children={() => (
              <LiveblocksProvider client={superClient}>
                <RoomProvider id={currentRoomId()} initialPresence={{ cursor: { x: 0, y: 0 }, isThinking: false }}>
                  <CanvasWrapper projectId={project.id} />
                </RoomProvider>
              </LiveblocksProvider>
            )}
          />
        </main>
        {/* Right AI sidebar */}
        <AISidebarPlaceholder />
      </div>
    </div>
  );
};