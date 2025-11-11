"use client";

import { useEffect, useRef } from "react";
import { useUpdateMyPresence } from "@liveblocks/react";

/**
 * Hook to sync mouse cursor position to Liveblocks presence
 * Tracks cursor position with viewport-relative coordinates
 * Listens on window to avoid blocking click events
 *
 * Usage:
 * ```tsx
 * const containerRef = useRef<HTMLElement>(null);
 * useLivePresence(containerRef);
 * ```
 *
 * @param containerRef - Reference to the container element (used for cleanup tracking)
 */
export function useLivePresence(containerRef: React.RefObject<HTMLElement>) {
  const updateMyPresence = useUpdateMyPresence();

  useEffect(() => {
    const updateCursor = (event: PointerEvent) => {
      // Send viewport-relative coordinates
      // These are consistent across all users viewing the same fixed-position layer
      updateMyPresence({
        cursor: {
          x: Math.round(event.clientX),
          y: Math.round(event.clientY),
        },
      });
    };

    const removeCursor = () => {
      updateMyPresence({
        cursor: null,
      });
    };

    // Listen on window for pointer events (won't interfere with button clicks)
    window.addEventListener("pointermove", updateCursor);
    window.addEventListener("pointerleave", removeCursor);

    return () => {
      window.removeEventListener("pointermove", updateCursor);
      window.removeEventListener("pointerleave", removeCursor);
      // Clean up presence when component unmounts
      updateMyPresence({ cursor: null });
    };
  }, [updateMyPresence]);
}
