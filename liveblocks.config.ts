import { LiveList, LiveObject } from "@liveblocks/client";

type Task = {
  id: string;
  name: string;
  difficulty: 1 | 2 | 3; // Easy, Medium, Hard
  priority: 1 | 2 | 3; // Low, Medium, High
  assignedTo: string | null;
  createdAt: number;
  updatedAt: number;
};

type Comment = {
  id: string;
  taskId: string;
  author: string;
  authorColor: string;
  content: string;
  createdAt: number;
  editedAt?: number;
};

declare global {
  interface Liveblocks {
    UserMeta: {
      id: string;
      info: {
        name: string;
        color: string;
      };
    };
    Presence: {
      name: string;
      color: string;
      cursor?: { x: number; y: number } | null;
    };
    Storage: {
      tasks: LiveList<LiveObject<Task>>;
      comments: LiveList<LiveObject<Comment>>;
    };
  }
}

export type { Task, Comment };
