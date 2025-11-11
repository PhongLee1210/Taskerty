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
    };
    Storage: {
      tasks: LiveList<LiveObject<Task>>;
    };
  }
}

export type { Task };
