"use client";

import { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
} from "@/app/components/ui";
import { useMember } from "@/app/hooks/useMember";

interface UserNameDialogProps {
  onNameSet: (name: string) => void;
}

export function UserNameDialog({ onNameSet }: UserNameDialogProps) {
  const [inputValue, setInputValue] = useState("");
  const [showDialog, setShowDialog] = useState(false);
  const { hasMember, setMemberName } = useMember();

  useEffect(() => {
    if (!hasMember) {
      setShowDialog(true);
    }
  }, [hasMember]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setMemberName(inputValue.trim());
      onNameSet(inputValue.trim());
      setShowDialog(false);
      setInputValue("");
    }
  };

  return (
    <Dialog open={showDialog} onOpenChange={setShowDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Welcome to Taskerty</DialogTitle>
          <DialogDescription>
            Enter your name to get started with collaborative task management.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="name-input"
            label="Your Name"
            type="text"
            placeholder="Enter your full name"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            autoFocus
          />

          <DialogFooter>
            <Button
              type="submit"
              variant="primary"
              disabled={!inputValue.trim()}
              className="w-full"
            >
              Start Managing Tasks
            </Button>
          </DialogFooter>
        </form>

        <p className="text-xs text-muted-foreground text-center mt-4">
          You can update your name anytime in the settings
        </p>
      </DialogContent>
    </Dialog>
  );
}
