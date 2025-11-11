"use client";

import { useState } from "react";
import {
  Button,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui";
import { useMember } from "@/app/hooks/useMember";
import { useTasks } from "@/app/hooks/useTasks";

export function CreateTaskForm() {
  const [taskName, setTaskName] = useState("");
  const [difficulty, setDifficulty] = useState<1 | 2 | 3>(2);
  const [priority, setPriority] = useState<1 | 2 | 3>(2);
  const [assignedTo, setAssignedTo] = useState<string | null>(null);
  const { addTask } = useTasks();
  const { allMembers } = useMember();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskName.trim()) {
      addTask({
        name: taskName.trim(),
        difficulty,
        priority,
        assignedTo,
      });
      setTaskName("");
      setDifficulty(2);
      setPriority(2);
      setAssignedTo(null);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 sm:p-6">
      <Input
        label="Task Name"
        type="text"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        placeholder="Add a new task..."
      />

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">
            Difficulty
          </label>
          <Select
            value={String(difficulty)}
            onValueChange={(value) => setDifficulty(Number(value) as 1 | 2 | 3)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Easy</SelectItem>
              <SelectItem value="2">Medium</SelectItem>
              <SelectItem value="3">Hard</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">
            Priority
          </label>
          <Select
            value={String(priority)}
            onValueChange={(value) => setPriority(Number(value) as 1 | 2 | 3)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Low</SelectItem>
              <SelectItem value="2">Medium</SelectItem>
              <SelectItem value="3">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium text-foreground">Assign To</label>
        <Select
          value={assignedTo || ""}
          onValueChange={(value) =>
            setAssignedTo(value === "unassigned" ? null : value)
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select member" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="unassigned">Unassigned</SelectItem>
            {allMembers.map((member) => (
              <SelectItem key={member.name} value={member.name}>
                {member.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button
        variant="primary"
        type="submit"
        disabled={!taskName.trim()}
        className="w-full"
      >
        Add Task
      </Button>
    </form>
  );
}
