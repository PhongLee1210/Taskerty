"use client";

import { ReactNode, useEffect, useState } from "react";
import { LiveList, LiveObject } from "@liveblocks/client";
import {
  ClientSideSuspense,
  LiveblocksProvider,
  RoomProvider,
} from "@liveblocks/react";
import { LIVEBLOCKS_CONFIG, STORAGE_KEYS } from "@/lib/constants";
import type { Comment, Task } from "@/liveblocks.config";

/**
 * Root provider component for Liveblocks integration
 *
 * Structure:
 * 1. LiveblocksProvider - Sets up Liveblocks client authentication
 * 2. RoomProvider - Connects to a specific collaboration room
 * 3. ClientSideSuspense - Handles loading states for Liveblocks hooks
 *
 * All Liveblocks hooks (useOthers, useStorage, useMyPresence, etc.)
 * require this provider hierarchy to function properly.
 *
 * Reference: https://liveblocks.io/docs/tutorial/react/getting-started/joining-a-room
 */
export function Providers({ children }: { children: ReactNode }) {
  // Use centralized room configuration
  const roomId = LIVEBLOCKS_CONFIG.DEFAULT_ROOM_ID;

  // Load initial presence from localStorage
  const [initialPresence, setInitialPresence] = useState({
    name: "User",
    color: "rgb(59, 130, 246)",
    cursor: null,
  });

  useEffect(() => {
    const storedName = localStorage.getItem(STORAGE_KEYS.MEMBER_NAME);
    const storedColor = localStorage.getItem(STORAGE_KEYS.MEMBER_COLOR);

    if (storedName) {
      setInitialPresence({
        name: storedName,
        color: storedColor || "rgb(59, 130, 246)",
        cursor: null,
      });
    }
  }, []);

  return (
    <LiveblocksProvider authEndpoint="/api/liveblocks-auth">
      <RoomProvider
        id={roomId}
        initialPresence={initialPresence}
        initialStorage={{
          tasks: new LiveList<LiveObject<Task>>([]),
          comments: new LiveList<LiveObject<Comment>>([]),
        }}
      >
        <ClientSideSuspense fallback={<LoadingSpinner />}>
          {children}
        </ClientSideSuspense>
      </RoomProvider>
    </LiveblocksProvider>
  );
}

/**
 * Simple loading spinner displayed while Liveblocks room connects
 */
function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-sm text-muted-foreground">
          Connecting to collaboration room...
        </p>
      </div>
    </div>
  );
}
