"use client";

import { Avatar } from "@/app/components/ui";
import { useMember } from "@/app/hooks/useMember";

export function MemberStatusBar() {
  const { allMembers } = useMember();

  return (
    <div className="flex items-center gap-3 p-4 bg-card border-b border-border">
      <div className="flex-1">
        <p className="text-sm font-semibold text-card-foreground">
          Online ({allMembers.length})
        </p>
      </div>
      <div className="flex gap-2">
        {allMembers.map((member) => (
          <Avatar
            key={member.name}
            name={member.name}
            color={member.color}
            size="sm"
            showOnlineIndicator={member.isOnline}
          />
        ))}
      </div>
    </div>
  );
}
