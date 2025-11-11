"use client";

import { useMemo } from "react";
import { useTasks } from "@/app/hooks/useTasks";
import { TaskCardEnhanced } from "./TaskCardEnhanced";

interface TaskListViewEnhancedProps {
  memberName: string;
  memberColor: string;
  members: Array<{ name: string; color: string }>;
}

export function TaskListViewEnhanced({
  memberName,
  memberColor,
  members,
}: TaskListViewEnhancedProps) {
  const { tasks } = useTasks();

  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => b.updatedAt - a.updatedAt);
  }, [tasks]);

  const taskStats = useMemo(() => {
    return {
      total: tasks.length,
      assigned: tasks.filter((t) => t.assignedTo).length,
      unassigned: tasks.filter((t) => !t.assignedTo).length,
      highPriority: tasks.filter((t) => t.priority === 3).length,
    };
  }, [tasks]);

  return (
    <div className="space-y-6">
      {/* Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-card border border-border rounded-lg p-3 sm:p-4">
          <p className="text-xs text-muted-foreground font-medium">
            Total Tasks
          </p>
          <p className="text-xl sm:text-2xl font-bold text-foreground mt-1">
            {taskStats.total}
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-3 sm:p-4">
          <p className="text-xs text-muted-foreground font-medium">Assigned</p>
          <p className="text-xl sm:text-2xl font-bold text-foreground mt-1">
            {taskStats.assigned}
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-3 sm:p-4">
          <p className="text-xs text-muted-foreground font-medium">
            Unassigned
          </p>
          <p className="text-xl sm:text-2xl font-bold text-foreground mt-1">
            {taskStats.unassigned}
          </p>
        </div>
        <div className="bg-card border border-border rounded-lg p-3 sm:p-4">
          <p className="text-xs text-muted-foreground font-medium">
            🔥 High Priority
          </p>
          <p className="text-xl sm:text-2xl font-bold text-error mt-1">
            {taskStats.highPriority}
          </p>
        </div>
      </div>

      {/* Tasks Grid */}
      {sortedTasks.length === 0 ? (
        <div className="text-center py-12 sm:py-16 bg-card border border-dashed border-border rounded-lg">
          <svg
            className="w-12 h-12 sm:w-16 sm:h-16 mx-auto text-muted-foreground mb-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
            />
          </svg>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No tasks yet
          </h3>
          <p className="text-muted-foreground text-sm">
            Create your first task to get started
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
          {sortedTasks.map((task) => (
            <TaskCardEnhanced
              key={task.id}
              task={task}
              members={members}
              memberName={memberName}
              memberColor={memberColor}
            />
          ))}
        </div>
      )}
    </div>
  );
}
