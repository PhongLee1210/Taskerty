"use client";

import { LIVEBLOCKS_CONFIG } from "@/lib/constants";

/**
 * Hook to get the current room ID
 * 
 * Used for accessing the Liveblocks room identifier in components
 * that need to reference or work with room-specific data.
 * 
 * @returns The current Liveblocks room ID
 */
export function useRoomId() {
  return LIVEBLOCKS_CONFIG.DEFAULT_ROOM_ID;
}

