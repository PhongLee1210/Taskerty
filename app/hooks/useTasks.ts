"use client";

import { useStorage, useMutation } from "@liveblocks/react";
import { LiveObject } from "@liveblocks/client";
import { nanoid } from "nanoid";
import type { Task } from "@/liveblocks.config";

export function useTasks() {
  const tasks = useStorage((root) => root.tasks);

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
      const tasks = storage.get("tasks");
      const index = tasks.findIndex((task) => task.get("id") === id);
      if (index !== -1) {
        const task = tasks.get(index);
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
    const tasks = storage.get("tasks");
    const index = tasks.findIndex((task) => task.get("id") === id);
    if (index !== -1) {
      tasks.delete(index);
    }
  }, []);

  const assignTask = useMutation(
    ({ storage }, id: string, memberName: string | null) => {
      const tasks = storage.get("tasks");
      const index = tasks.findIndex((task) => task.get("id") === id);
      if (index !== -1) {
        const task = tasks.get(index);
        if (task) {
          task.set("assignedTo", memberName);
          task.set("updatedAt", Date.now());
        }
      }
    },
    []
  );

  return {
    tasks: tasks || [],
    addTask,
    updateTask,
    deleteTask,
    assignTask,
  };
}
