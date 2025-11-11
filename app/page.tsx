"use client";

import { UserNameDialog } from "@/app/components/dialogs";
import { useMember } from "@/app/hooks/useMember";

export default function Page() {
  const { name, color, hasMember, isMounted } = useMember();

  if (!isMounted) {
    return (
      <div
        className="flex items-center justify-center min-h-screen"
        suppressHydrationWarning
      >
        Loading...
      </div>
    );
  }

  if (!hasMember) {
    return <UserNameDialog onNameSet={() => {}} />;
  }

  if (!name || !color) {
    return (
      <div
        className="flex items-center justify-center min-h-screen"
        suppressHydrationWarning
      >
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="flex items-center justify-between p-4 sm:px-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
              Taskerty
            </h1>
            <p className="text-sm text-muted-foreground">Hi, {name}!</p>
          </div>
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold text-white ${color}`}
            title={name}
          >
            {name
              .split(" ")
              .map((word) => word[0])
              .join("")
              .toUpperCase()
              .slice(0, 2)}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 sm:p-6">
        <p className="text-center text-muted-foreground">
          Welcome {name}! The task management dashboard is loading...
        </p>
      </div>
    </div>
  );
}
