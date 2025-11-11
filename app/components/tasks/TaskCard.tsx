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
import { useMember } from "@/app/hooks/useMember";
import { useTasks } from "@/app/hooks/useTasks";
import { getInitials } from "@/app/utils/member";
import {
  DIFFICULTY_COLORS,
  DIFFICULTY_LABELS,
  PRIORITY_COLORS,
  PRIORITY_LABELS,
} from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Task } from "@/liveblocks.config";

interface TaskCardProps {
  task: Task;
  members: Array<{ name: string; color: string }>;
}

export function TaskCard({ task, members }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(task.name);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const { updateTask, deleteTask, assignTask } = useTasks();
  const { allMembers } = useMember();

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

  return (
    <Card
      className={cn(
        "transition-all hover:shadow-md",
        PRIORITY_COLORS[task.priority]
      )}
    >
      <CardBody>
        <div className="space-y-3">
          {/* Task Name */}
          <div className="flex gap-3">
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
                className="flex-1 px-3 py-2 border border-input rounded focus:outline-none focus:ring-2 focus:ring-ring bg-background"
              />
            ) : (
              <div
                onClick={() => setIsEditing(true)}
                className="flex-1 cursor-pointer hover:opacity-75"
              >
                <p className="font-semibold text-card-foreground wrap-break-word">
                  {task.name}
                </p>
              </div>
            )}
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            <Badge
              variant="default"
              className={cn(
                "px-2 py-1 text-xs font-semibold",
                DIFFICULTY_COLORS[task.difficulty]
              )}
            >
              {DIFFICULTY_LABELS[task.difficulty]}
            </Badge>
            <Badge
              variant="primary"
              className={cn(
                "px-2 py-1 text-xs font-semibold",
                PRIORITY_COLORS[task.priority]
              )}
            >
              {PRIORITY_LABELS[task.priority]}
            </Badge>
          </div>

          {/* Assignment and Actions */}
          <div className="flex items-center justify-between gap-2 pt-2">
            <div className="flex-1 min-w-0">
              {task.assignedTo ? (
                assignedMember ? (
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold text-white shrink-0",
                        assignedMember.color
                      )}
                    >
                      {getInitials(assignedMember.name)}
                    </div>
                    <span className="text-sm text-muted-foreground truncate">
                      {assignedMember.name}
                    </span>
                  </div>
                ) : (
                  <span className="text-sm text-muted-foreground truncate">
                    {task.assignedTo}
                  </span>
                )
              ) : (
                <span className="text-xs text-muted-foreground">
                  Unassigned
                </span>
              )}
            </div>

            <div className="flex gap-2 shrink-0">
              <Select
                value={task.assignedTo || ""}
                onValueChange={(value) =>
                  handleAssign(value === "unassigned" ? null : value)
                }
              >
                <SelectTrigger className="w-auto text-xs h-8 px-2">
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

              {showDeleteConfirm ? (
                <div className="flex gap-1">
                  <Button size="sm" variant="danger" onClick={handleDelete}>
                    Confirm
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setShowDeleteConfirm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowDeleteConfirm(true)}
                >
                  Delete
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
