"use client";

import { useRef } from "react";
import { useOthers } from "@liveblocks/react";
import { useLivePresence } from "@/app/hooks/useLivePresence";
import { colorClassToGradient } from "@/app/utils/member";
import { Cursor } from "./Cursor";

/**
 * Displays live cursors of all other users in the room
 * Uses Liveblocks presence to track and sync cursor positions in real-time
 *
 * Features:
 * - Real-time cursor position broadcasting via Liveblocks
 * - Unique gradient-colored cursors for each member
 * - Gradient colors matched to member avatar colors
 * - Reusable Cursor component with spring physics animations
 * - Shows user name in badges with contrasting text
 * - Vibrant, modern cursor design with gradients and shadows
 */
export function CursorPresence() {
  const containerRef = useRef<HTMLElement | null>(null);

  // Initialize cursor tracking for current user
  useLivePresence(containerRef as React.RefObject<HTMLElement>);

  // Get all other users and their presence
  const others = useOthers();

  return (
    <div
      className="fixed inset-0 z-50 pointer-events-none"
      data-testid="cursor-presence"
    >
      {others
        .filter((user) => user.presence?.cursor)
        .map(({ connectionId, presence, info }) => {
          const cursor = presence?.cursor;
          if (!cursor) return null;

          const userColorClass = info.color;
          const userColorGradient = colorClassToGradient(userColorClass);
          const userName = info.name;

          return (
            <Cursor
              key={connectionId}
              color={userColorGradient}
              x={cursor.x}
              y={cursor.y}
              name={userName}
              id={`user-${connectionId}`}
            />
          );
        })}
    </div>
  );
}
