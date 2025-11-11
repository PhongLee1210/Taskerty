"use client";

import { useEffect, useMemo, useState } from "react";
import { useOthers, useUpdateMyPresence } from "@liveblocks/react";
import { generateRandomColor } from "@/app/utils/member";
import { MEMBER_AVATAR_COLORS, STORAGE_KEYS } from "@/lib/constants";

export type Member = {
  name: string;
  color: string;
  isOnline: boolean;
};

export function useMember() {
  const [name, setName] = useState<string>("");
  const [color, setColor] = useState<string>("");
  const updateMyPresence = useUpdateMyPresence();
  const others = useOthers();

  useEffect(() => {
    const storedName = localStorage.getItem(STORAGE_KEYS.MEMBER_NAME);
    const storedColor = localStorage.getItem(STORAGE_KEYS.MEMBER_COLOR);

    if (storedName) {
      // Validate stored color - regenerate if it's not in the allowed list
      const isValidColor =
        storedColor && MEMBER_AVATAR_COLORS.includes(storedColor as any);
      const validColor = isValidColor ? storedColor! : generateRandomColor();

      // Update localStorage if color was invalid
      if (!isValidColor) {
        localStorage.setItem(STORAGE_KEYS.MEMBER_COLOR, validColor);
      }

      setName(storedName);
      setColor(validColor);

      // Sync stored name to Liveblocks presence
      updateMyPresence({
        name: storedName,
        color: validColor,
      });
    }
  }, [updateMyPresence]);

  const setMemberName = (newName: string) => {
    const newColor = generateRandomColor();
    setName(newName);
    setColor(newColor);
    localStorage.setItem(STORAGE_KEYS.MEMBER_NAME, newName);
    localStorage.setItem(STORAGE_KEYS.MEMBER_COLOR, newColor);

    // Sync new name to Liveblocks presence
    updateMyPresence({
      name: newName,
      color: newColor,
    });
  };

  // Collect all members including current user and others from Liveblocks
  // Uses proper Liveblocks User type for type safety
  const allMembers = useMemo<Member[]>(() => {
    const members: Member[] = [
      { name, color, isOnline: true },
      ...others.map(({ info }) => ({
        name: info.name,
        color: info.color,
        isOnline: true,
      })),
    ];

    // Remove duplicates based on name
    return Array.from(new Map(members.map((m) => [m.name, m])).values());
  }, [name, color, others]);

  return {
    name,
    color,
    setMemberName,
    hasMember: !!name,
    allMembers,
  };
}
