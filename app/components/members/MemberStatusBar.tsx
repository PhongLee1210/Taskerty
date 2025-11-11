"use client";

import { useOthers, useSelf } from "@liveblocks/react";
import { getInitials } from "@/app/utils/member";

interface MemberStatusBarProps {
  memberName: string;
  memberColor: string;
}

export function MemberStatusBar({
  memberName,
  memberColor,
}: MemberStatusBarProps) {
  const others = useOthers();
  const self = useSelf();

  const allMembers = [
    {
      name: memberName,
      color: memberColor,
      id: self?.id || "self",
      isOnline: true,
    },
    ...others.map((user) => ({
      name: user.info?.name || "Unknown",
      color: user.info?.color || "bg-gray-500",
      id: user.connectionId,
      isOnline: true,
    })),
  ];

  const uniqueMembers = Array.from(
    new Map(allMembers.map((m) => [m.name, m])).values()
  );

  return (
    <div className="flex items-center gap-3 p-4 bg-card border-b border-border">
      <div className="flex-1">
        <p className="text-sm font-semibold text-card-foreground">
          Online ({uniqueMembers.length})
        </p>
      </div>
      <div className="flex gap-2">
        {uniqueMembers.map((member) => (
          <div
            key={member.id}
            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white ${member.color} relative`}
            title={member.name}
          >
            {getInitials(member.name)}
            {member.isOnline && (
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-white"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
