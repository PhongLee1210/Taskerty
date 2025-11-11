"use client";

import { useState, useMemo } from "react";
import { useOthers } from "@liveblocks/react";
import { useTasks } from "@/app/hooks/useTasks";
import { TaskCard } from "./TaskCard";
import { Select } from "@/app/components/ui";
import type { Task } from "@/liveblocks.config";

interface TaskListViewProps {
  memberName: string;
  memberColor: string;
}

type SortOption = "priority" | "difficulty" | "name" | "assigned";
type FilterOption = "all" | "assigned-to-me" | "unassigned";

export function TaskListView({ memberName, memberColor }: TaskListViewProps) {
  const [sortBy, setSortBy] = useState<SortOption>("priority");
  const [filterBy, setFilterBy] = useState<FilterOption>("all");
  const { tasks } = useTasks();
  const others = useOthers();

  const allMembers = useMemo(() => {
    const membersList = [{ name: memberName, color: memberColor }];
    others.forEach((user) => {
      if (
        user.info?.name &&
        !membersList.find((m) => m.name === user.info?.name)
      ) {
        membersList.push({
          name: user.info.name,
          color: user.info.color || "bg-gray-500",
        });
      }
    });
    return membersList;
  }, [memberName, memberColor, others]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (filterBy === "assigned-to-me") return task.assignedTo === memberName;
      if (filterBy === "unassigned") return !task.assignedTo;
      return true;
    });
  }, [tasks, filterBy, memberName]);

  const sortedTasks = useMemo(() => {
    const sorted = [...filteredTasks];
    sorted.sort((a: Task, b: Task) => {
      switch (sortBy) {
        case "priority":
          return b.priority - a.priority || b.difficulty - a.difficulty;
        case "difficulty":
          return b.difficulty - a.difficulty || b.priority - a.priority;
        case "name":
          return a.name.localeCompare(b.name);
        case "assigned":
          if (!a.assignedTo) return 1;
          if (!b.assignedTo) return -1;
          return a.assignedTo.localeCompare(b.assignedTo);
        default:
          return 0;
      }
    });
    return sorted;
  }, [filteredTasks, sortBy]);

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-4 sm:gap-3 sm:p-0">
        <Select
          options={[
            { value: "priority", label: "Sort: Priority" },
            { value: "difficulty", label: "Sort: Difficulty" },
            { value: "name", label: "Sort: Name" },
            { value: "assigned", label: "Sort: Assigned" },
          ]}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
        />

        <Select
          options={[
            { value: "all", label: "All Tasks" },
            { value: "assigned-to-me", label: "Assigned to Me" },
            { value: "unassigned", label: "Unassigned" },
          ]}
          value={filterBy}
          onChange={(e) => setFilterBy(e.target.value as FilterOption)}
        />
      </div>

      {/* Task List */}
      {sortedTasks.length === 0 ? (
        <div className="text-center py-12 px-4">
          <p className="text-muted-foreground">
            {filterBy === "assigned-to-me"
              ? "No tasks assigned to you"
              : filterBy === "unassigned"
                ? "No unassigned tasks"
                : "No tasks yet. Create one to get started!"}
          </p>
        </div>
      ) : (
        <div className="space-y-3 px-4 sm:px-0">
          {sortedTasks.map((task) => (
            <TaskCard key={task.id} task={task} members={allMembers} />
          ))}
        </div>
      )}
    </div>
  );
}
