"use client";

import { LiveObject } from "@liveblocks/client";
import { useMutation, useStorage } from "@liveblocks/react";
import { nanoid } from "nanoid";
import type { Task } from "@/liveblocks.config";

export function useTasks() {
  // useStorage returns the serialized data from Liveblocks storage
  // It returns readonly Task[] (the actual data, not LiveObject instances)
  const tasksData = useStorage((root) => root.tasks);

  const addTask = useMutation(
    ({ storage }, taskData: Omit<Task, "id" | "createdAt" | "updatedAt">) => {
      storage.get("tasks").push(
        new LiveObject<Task>({
          id: nanoid(),
          ...taskData,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        })
      );
    },
    []
  );

  const updateTask = useMutation(
    ({ storage }, id: string, updates: Partial<Task>) => {
      const tasksList = storage.get("tasks");
      const index = tasksList.findIndex((task) => task.get("id") === id);
      if (index !== -1) {
        const task = tasksList.get(index);
        if (task) {
          Object.entries(updates).forEach(([key, value]) => {
            if (key !== "id" && key !== "createdAt") {
              task.set(key as keyof Task, value);
            }
          });
          task.set("updatedAt", Date.now());
        }
      }
    },
    []
  );

  const deleteTask = useMutation(({ storage }, id: string) => {
    const tasksList = storage.get("tasks");
    const index = tasksList.findIndex((task) => task.get("id") === id);
    if (index !== -1) {
      tasksList.delete(index);
    }
  }, []);

  const assignTask = useMutation(
    ({ storage }, id: string, memberName: string | null) => {
      const tasksList = storage.get("tasks");
      const index = tasksList.findIndex((task) => task.get("id") === id);
      if (index !== -1) {
        const task = tasksList.get(index);
        if (task) {
          task.set("assignedTo", memberName);
          task.set("updatedAt", Date.now());
        }
      }
    },
    []
  );

  // useStorage returns readonly serialized data, convert to mutable array for components
  const tasks: Task[] = tasksData ? [...tasksData] : [];

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    assignTask,
  };
}
