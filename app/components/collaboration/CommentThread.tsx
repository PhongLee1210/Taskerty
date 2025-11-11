"use client";

import { useEffect, useRef, useState } from "react";
import {
  Avatar,
  Button,
  CloseButton,
  DeleteButton,
  Input,
} from "@/app/components/ui";
import { useComments } from "@/app/hooks/useComments";
import { cn, isFunction } from "@/lib/utils";
import type { Comment } from "@/liveblocks.config";

interface CommentThreadProps {
  taskId: string;
  memberName: string;
  memberColor: string;
  comments: Comment[];
  onClose?: () => void;
}

export function CommentThread({
  taskId,
  memberName,
  memberColor,
  comments,
  onClose,
}: CommentThreadProps) {
  const [newComment, setNewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addComment, deleteComment } = useComments();
  const commentsEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    commentsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [comments]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setIsSubmitting(true);
    try {
      addComment(taskId, memberName, memberColor, newComment.trim());
      setNewComment("");
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="flex flex-col h-full bg-background rounded-lg border border-border overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-card sticky top-0">
        <h3 className="font-semibold text-foreground">
          Comments ({comments.length})
        </h3>
        {onClose && (
          <CloseButton onClick={onClose} variant="ghost" iconSize="md" />
        )}
      </div>

      {/* Comments List */}
      <div className="flex-1 overflow-y-auto space-y-3 p-4">
        {comments.length === 0 ? (
          <p className="text-center text-muted-foreground text-sm py-8">
            No comments yet. Start the conversation!
          </p>
        ) : (
          comments.map((comment) => {
            const commentObj = comment as any;
            const getField = (fieldName: string) =>
              isFunction(commentObj?.get)
                ? commentObj.get(fieldName)
                : commentObj[fieldName];

            const id = getField("id");
            const author = getField("author");
            const authorColor = getField("authorColor");
            const content = getField("content");
            const createdAt = getField("createdAt");
            const editedAt = getField("editedAt");

            return (
              <div key={id} className="flex gap-3">
                {/* User Avatar */}
                <Avatar name={author} color={authorColor} size="sm" />

                {/* Comment Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground">
                        {author}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatTime(createdAt)}
                        {editedAt && " (edited)"}
                      </p>
                    </div>

                    {/* Delete Button */}
                    {author === memberName && (
                      <DeleteButton
                        onClick={() => deleteComment(id)}
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive/80 shrink-0"
                      />
                    )}
                  </div>

                  {/* Comment Text */}
                  <p className="text-sm text-foreground mt-2 wrap-break-words">
                    {content}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={commentsEndRef} />
      </div>

      {/* Comment Input */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-border p-4 bg-card sticky bottom-0"
      >
        <div className="flex gap-2">
          <Avatar name={memberName} color={memberColor} size="sm" />

          <div className="flex-1 min-w-0">
            <Input
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              aria-label="Add a comment"
              className="text-sm"
              disabled={isSubmitting}
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="sm"
            disabled={!newComment.trim() || isSubmitting}
            className="shrink-0"
          >
            {isSubmitting ? "..." : "Send"}
          </Button>
        </div>
      </form>
    </div>
  );
}
