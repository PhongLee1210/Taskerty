"use client";

import { useEffect, useState } from "react";
import { generateRandomColor } from "@/app/utils/member";

const MEMBER_NAME_KEY = "taskerty_member_name";
const MEMBER_COLOR_KEY = "taskerty_member_color";

export function useMember() {
  const [name, setName] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const storedName = localStorage.getItem(MEMBER_NAME_KEY);
    const storedColor = localStorage.getItem(MEMBER_COLOR_KEY);

    if (storedName) {
      setName(storedName);
      setColor(storedColor || generateRandomColor());
    }
    setIsMounted(true);
  }, []);

  const setMemberName = (newName: string) => {
    const newColor = generateRandomColor();
    setName(newName);
    setColor(newColor);
    localStorage.setItem(MEMBER_NAME_KEY, newName);
    localStorage.setItem(MEMBER_COLOR_KEY, newColor);
  };

  return {
    name,
    color,
    isMounted,
    setMemberName,
    hasMember: isMounted && !!name,
  };
}
