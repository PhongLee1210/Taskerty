"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardBody,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui";
import { CommentThread } from "@/app/components/collaboration/CommentThread";
import { useComments } from "@/app/hooks/useComments";
import { useMember } from "@/app/hooks/useMember";
import { useTasks } from "@/app/hooks/useTasks";
import { getInitials } from "@/app/utils/member";
import {
  DIFFICULTY_COLORS,
  DIFFICULTY_LABELS,
  PRIORITY_COLORS,
  PRIORITY_LABELS,
} from "@/lib/constants";
import { cn, isFunction } from "@/lib/utils";
import type { Task } from "@/liveblocks.config";

interface TaskCardEnhancedProps {
  task: Task;
  members: Array<{ name: string; color: string }>;
  memberName: string;
  memberColor: string;
}

export function TaskCardEnhanced({
  task,
  members,
  memberName,
  memberColor,
}: TaskCardEnhancedProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(task.name);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const { updateTask, deleteTask, assignTask } = useTasks();
  const { getTaskComments } = useComments();
  const { allMembers } = useMember();

  const taskComments = getTaskComments(task.id);
  const assignedMember = members.find((m) => m.name === task.assignedTo);

  const handleSave = () => {
    if (editedName.trim() && editedName !== task.name) {
      updateTask(task.id, { name: editedName.trim() });
    }
    setIsEditing(false);
  };

  const handleDelete = () => {
    deleteTask(task.id);
  };

  const handleAssign = (memberName: string | null) => {
    assignTask(task.id, memberName);
  };

  const createdDate = new Date(task.createdAt);
  const timeAgo = Math.floor((Date.now() - task.createdAt) / 1000);
  let timeStr = "just now";
  if (timeAgo > 60) timeStr = `${Math.floor(timeAgo / 60)}m ago`;
  if (timeAgo > 3600) timeStr = `${Math.floor(timeAgo / 3600)}h ago`;
  if (timeAgo > 86400) timeStr = `${Math.floor(timeAgo / 86400)}d ago`;

  return (
    <Card
      className={cn(
        "transition-all hover:shadow-md overflow-hidden",
        PRIORITY_COLORS[task.priority]
      )}
    >
      <CardBody className="p-0">
        <div className="space-y-4 p-4 sm:p-5">
          {/* Task Header with Name */}
          <div className="flex items-start gap-3">
            {isEditing ? (
              <input
                type="text"
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                onBlur={handleSave}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSave();
                  if (e.key === "Escape") setIsEditing(false);
                }}
                autoFocus
                className="flex-1 px-3 py-2 text-lg font-semibold border border-input rounded focus:outline-none focus:ring-2 focus:ring-primary bg-background"
              />
            ) : (
              <div
                onClick={() => setIsEditing(true)}
                className="flex-1 cursor-pointer hover:opacity-75 transition-opacity"
              >
                <p className="font-semibold text-lg text-card-foreground wrap-break-word">
                  {task.name}
                </p>
              </div>
            )}
          </div>

          {/* Metadata */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{createdDate.toLocaleDateString()}</span>
            <span>•</span>
            <span>{timeStr}</span>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            <Badge
              variant="default"
              className={cn(
                "px-2.5 py-1 text-xs font-semibold",
                DIFFICULTY_COLORS[task.difficulty]
              )}
            >
              {DIFFICULTY_LABELS[task.difficulty]}
            </Badge>
            <Badge
              variant="primary"
              className={cn(
                "px-2.5 py-1 text-xs font-semibold",
                PRIORITY_COLORS[task.priority]
              )}
            >
              {PRIORITY_LABELS[task.priority]}
            </Badge>
          </div>

          {/* Assignment Section */}
          <div className="pt-2 border-t border-border">
            {task.assignedTo ? (
              assignedMember ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    Assigned to:
                  </span>
                  <div
                    className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold text-white",
                      assignedMember.color
                    )}
                  >
                    {getInitials(assignedMember.name)}
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {assignedMember.name}
                  </span>
                </div>
              ) : (
                <span className="text-xs text-muted-foreground">
                  Assigned: {task.assignedTo}
                </span>
              )
            ) : (
              <span className="text-xs text-muted-foreground italic">
                Unassigned
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
            {/* Assign Dropdown */}
            <div className="flex-1 min-w-0">
              <Select
                value={task.assignedTo || ""}
                onValueChange={(value) =>
                  handleAssign(value === "unassigned" ? null : value)
                }
              >
                <SelectTrigger className="w-full text-xs h-8">
                  <SelectValue placeholder="Assign" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="unassigned">Unassign</SelectItem>
                  {allMembers.map((member) => (
                    <SelectItem key={member.name} value={member.name}>
                      {member.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Comment Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowComments(!showComments)}
              className="w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                />
              </svg>
              <span className="text-xs">{taskComments.length}</span>
            </Button>

            {/* Delete Button */}
            {showDeleteConfirm ? (
              <div className="flex gap-2 w-full sm:w-auto">
                <Button
                  size="sm"
                  variant="danger"
                  onClick={handleDelete}
                  className="flex-1 sm:flex-none"
                >
                  Confirm
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 sm:flex-none"
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full sm:w-auto text-destructive hover:bg-destructive/10"
              >
                Delete
              </Button>
            )}
          </div>

          {/* Comments Thread */}
          {showComments && (
            <div className="mt-4 pt-4 border-t border-border">
              <CommentThread
                taskId={task.id}
                memberName={memberName}
                memberColor={memberColor}
                comments={taskComments.map((c) => {
                  const comment = c as any;
                  const getId = (obj: any) =>
                    isFunction(obj?.get) ? obj.get("id") : obj.id;
                  const getTaskId = (obj: any) =>
                    isFunction(obj?.get) ? obj.get("taskId") : obj.taskId;
                  const getAuthor = (obj: any) =>
                    isFunction(obj?.get) ? obj.get("author") : obj.author;
                  const getAuthorColor = (obj: any) =>
                    isFunction(obj?.get)
                      ? obj.get("authorColor")
                      : obj.authorColor;
                  const getContent = (obj: any) =>
                    isFunction(obj?.get) ? obj.get("content") : obj.content;
                  const getCreatedAt = (obj: any) =>
                    isFunction(obj?.get) ? obj.get("createdAt") : obj.createdAt;
                  const getEditedAt = (obj: any) =>
                    isFunction(obj?.get) ? obj.get("editedAt") : obj.editedAt;

                  return {
                    id: getId(comment),
                    taskId: getTaskId(comment),
                    author: getAuthor(comment),
                    authorColor: getAuthorColor(comment),
                    content: getContent(comment),
                    createdAt: getCreatedAt(comment),
                    editedAt: getEditedAt(comment),
                  };
                })}
                onClose={() => setShowComments(false)}
              />
            </div>
          )}
        </div>
      </CardBody>
    </Card>
  );
}
