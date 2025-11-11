"use client";

import { useState } from "react";
import { useOthers } from "@liveblocks/react";
import { useTasks } from "@/app/hooks/useTasks";
import { Button, Input, Select } from "@/app/components/ui";

interface CreateTaskFormProps {
  memberName: string;
}

export function CreateTaskForm({ memberName }: CreateTaskFormProps) {
  const [taskName, setTaskName] = useState("");
  const [difficulty, setDifficulty] = useState<1 | 2 | 3>(2);
  const [priority, setPriority] = useState<1 | 2 | 3>(2);
  const [assignedTo, setAssignedTo] = useState<string | null>(null);
  const { addTask } = useTasks();
  const others = useOthers();

  const members = [
    { name: memberName, id: memberName },
    ...others.map((user) => ({
      name: user.info?.name || "Unknown",
      id: user.info?.name || "Unknown",
    })),
  ];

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
        <Select
          label="Difficulty"
          options={[
            { value: "1", label: "Easy" },
            { value: "2", label: "Medium" },
            { value: "3", label: "Hard" },
          ]}
          value={String(difficulty)}
          onChange={(e) => setDifficulty(Number(e.target.value) as 1 | 2 | 3)}
        />

        <Select
          label="Priority"
          options={[
            { value: "1", label: "Low" },
            { value: "2", label: "Medium" },
            { value: "3", label: "High" },
          ]}
          value={String(priority)}
          onChange={(e) => setPriority(Number(e.target.value) as 1 | 2 | 3)}
        />
      </div>

      <Select
        label="Assign To"
        options={[
          { value: "", label: "Unassigned" },
          ...members.map((member) => ({
            value: member.name,
            label: member.name,
          })),
        ]}
        value={assignedTo || ""}
        onChange={(e) => setAssignedTo(e.target.value || null)}
      />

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
