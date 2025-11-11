"use client";

import { useMemo, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui";
import { useMember } from "@/app/hooks/useMember";
import { useTasks } from "@/app/hooks/useTasks";
import { TaskCard } from "./TaskCard";

interface TaskListViewProps {
  memberName: string;
}

type SortOption = "priority" | "difficulty" | "name" | "assigned";
type FilterOption = "all" | "assigned-to-me" | "unassigned";

export function TaskListView({ memberName }: TaskListViewProps) {
  const [sortBy, setSortBy] = useState<SortOption>("priority");
  const [filterBy, setFilterBy] = useState<FilterOption>("all");
  const { tasks } = useTasks();
  const { allMembers } = useMember();

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (filterBy === "assigned-to-me") return task.assignedTo === memberName;
      if (filterBy === "unassigned") return !task.assignedTo;
      return true;
    });
  }, [tasks, filterBy, memberName]);

  const sortedTasks = useMemo(() => {
    const sorted = [...filteredTasks];
    sorted.sort((a, b) => {
      switch (sortBy) {
        case "priority":
          return b.priority - a.priority || b.difficulty - a.difficulty;
        case "difficulty":
          return b.difficulty - a.difficulty || b.priority - a.priority;
        case "name":
          return a.name.localeCompare(b.name);
        case "assigned":
          const aAssigned = a.assignedTo;
          const bAssigned = b.assignedTo;
          if (!aAssigned) return 1;
          if (!bAssigned) return -1;
          return aAssigned.localeCompare(bAssigned);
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
          value={sortBy}
          onValueChange={(value) => setSortBy(value as SortOption)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="priority">Sort: Priority</SelectItem>
            <SelectItem value="difficulty">Sort: Difficulty</SelectItem>
            <SelectItem value="name">Sort: Name</SelectItem>
            <SelectItem value="assigned">Sort: Assigned</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filterBy}
          onValueChange={(value) => setFilterBy(value as FilterOption)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Tasks</SelectItem>
            <SelectItem value="assigned-to-me">Assigned to Me</SelectItem>
            <SelectItem value="unassigned">Unassigned</SelectItem>
          </SelectContent>
        </Select>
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
