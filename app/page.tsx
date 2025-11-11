"use client";

import { useState } from "react";
import { Avatar, Card, CardBody } from "@/app/components/ui";
import { CursorPresence } from "@/app/components/collaboration";
import { UserNameDialog } from "@/app/components/dialogs";
import { MemberStatusBar } from "@/app/components/members";
import { CreateTaskForm } from "@/app/components/tasks";
import { TaskListViewEnhanced } from "@/app/components/tasks/TaskListViewEnhanced";
import { useMember } from "@/app/hooks/useMember";

/**
 * Main application page
 *
 * Connected to Liveblocks via RoomProvider in Providers.tsx
 * Uses hooks:
 * - useMember: Local member info from localStorage
 * - useOthers: Other connected users from Liveblocks
 * - CursorPresence: Live cursor tracking via useLivePresence hook
 */
export default function Page() {
  const { name, color, hasMember, allMembers } = useMember();
  const [showCreateForm, setShowCreateForm] = useState(false);

  if (!hasMember) {
    return <UserNameDialog onNameSet={() => {}} />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Cursor Presence */}
      <CursorPresence />

      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Section */}
          <div className="flex items-center justify-between py-4">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                    Taskerty
                  </h1>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                    Collaborative Task Management
                  </p>
                </div>
              </div>
            </div>

            {/* User Avatar with Badge */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="hidden sm:flex flex-col items-end">
                <p className="text-sm font-semibold text-foreground">{name}</p>
                <p className="text-xs text-muted-foreground">
                  {allMembers.length} online
                </p>
              </div>
              <Avatar
                name={name}
                color={color}
                size="md"
                showOnlineIndicator
                className="shadow-md"
              />
            </div>
          </div>

          {/* Member Status Bar */}
          <MemberStatusBar />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Create Task Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              {/* Create Task Card */}
              <Card className="border-primary/20">
                <CardBody className="p-4">
                  <div className="space-y-3">
                    <h3 className="font-semibold text-foreground">New Task</h3>
                    <button
                      onClick={() => setShowCreateForm(!showCreateForm)}
                      className="w-full px-4 py-3 rounded-md bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors text-sm"
                    >
                      {showCreateForm ? "Hide Form" : "+ Add Task"}
                    </button>

                    {showCreateForm && (
                      <div className="border-t border-border pt-3 mt-3">
                        <CreateTaskForm />
                      </div>
                    )}
                  </div>
                </CardBody>
              </Card>

              {/* Team Info Card */}
              <Card>
                <CardBody className="p-4">
                  <h3 className="font-semibold text-foreground mb-3">
                    Team Members
                  </h3>
                  <div className="space-y-2">
                    {allMembers.map((member) => (
                      <div
                        key={member.name}
                        className="flex items-center gap-2 p-2 rounded hover:bg-muted/50 transition-colors"
                      >
                        <Avatar
                          name={member.name}
                          color={member.color}
                          size="sm"
                        />
                        <span className="text-sm text-foreground truncate">
                          {member.name}
                        </span>
                        {member.name === name && (
                          <span className="ml-auto text-xs text-success font-medium">
                            You
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>

              {/* Keyboard Shortcuts */}
              <Card>
                <CardBody className="p-4">
                  <h3 className="font-semibold text-foreground mb-3 text-sm">
                    Features
                  </h3>
                  <ul className="space-y-2 text-xs text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">💬</span>
                      <span>Comment on tasks</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">👥</span>
                      <span>See cursor positions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">⚡</span>
                      <span>Real-time updates</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">🎯</span>
                      <span>Assign & prioritize</span>
                    </li>
                  </ul>
                </CardBody>
              </Card>
            </div>
          </div>

          {/* Main Content - Task List */}
          <div className="lg:col-span-3">
            <TaskListViewEnhanced
              memberName={name}
              memberColor={color}
              members={allMembers.map((m) => ({
                name: m.name,
                color: m.color,
              }))}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
