"use client";

import { LiveObject } from "@liveblocks/client";
import { useMutation, useStorage } from "@liveblocks/react";
import { nanoid } from "nanoid";
import type { Comment } from "@/liveblocks.config";

export function useComments() {
  const comments = useStorage((root) => root.comments);

  const addComment = useMutation(
    (
      { storage },
      taskId: string,
      author: string,
      authorColor: string,
      content: string
    ) => {
      storage.get("comments").push(
        new LiveObject<Comment>({
          id: nanoid(),
          taskId,
          author,
          authorColor,
          content,
          createdAt: Date.now(),
        })
      );
    },
    []
  );

  const deleteComment = useMutation(({ storage }, commentId: string) => {
    const comments = storage.get("comments");
    const index = comments.findIndex(
      (comment) => comment.get("id") === commentId
    );
    if (index !== -1) {
      comments.delete(index);
    }
  }, []);

  const updateComment = useMutation(
    ({ storage }, commentId: string, content: string) => {
      const comments = storage.get("comments");
      const index = comments.findIndex(
        (comment) => comment.get("id") === commentId
      );
      if (index !== -1) {
        const comment = comments.get(index);
        if (comment) {
          comment.set("content", content);
          comment.set("editedAt", Date.now());
        }
      }
    },
    []
  );

  const getTaskComments = (taskId: string) => {
    return (comments || []).filter((comment) => comment.taskId === taskId);
  };

  return {
    comments: comments || [],
    addComment,
    deleteComment,
    updateComment,
    getTaskComments,
  };
}
