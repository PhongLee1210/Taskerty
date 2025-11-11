"use client";

import { useEffect, useState } from "react";
import { useMember } from "@/app/hooks/useMember";
import { Button, Input } from "@/app/components/ui";

interface UserNameDialogProps {
  onNameSet: (name: string) => void;
}

export function UserNameDialog({ onNameSet }: UserNameDialogProps) {
  const [inputValue, setInputValue] = useState("");
  const [showDialog, setShowDialog] = useState(false);
  const { hasMember, setMemberName, isMounted } = useMember();

  useEffect(() => {
    if (isMounted && !hasMember) {
      setShowDialog(true);
    }
  }, [hasMember, isMounted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setMemberName(inputValue.trim());
      onNameSet(inputValue.trim());
      setShowDialog(false);
      setInputValue("");
    }
  };

  if (!isMounted || !showDialog) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
      <div className="bg-card rounded-t-2xl sm:rounded-xl w-full sm:max-w-md shadow-lg border border-border animate-slide-up p-6 sm:p-8">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-h2 text-card-foreground mb-2">
            Welcome to Taskerty
          </h2>
          <p className="text-body-custom text-muted-foreground">
            Enter your name to get started with collaborative task management.
          </p>
        </div>

        {/* Form */}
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

          <Button
            type="submit"
            variant="primary"
            disabled={!inputValue.trim()}
            className="w-full"
          >
            Start Managing Tasks
          </Button>
        </form>

        {/* Footer hint */}
        <p className="text-xs text-muted-foreground text-center mt-6">
          You can update your name anytime in the settings
        </p>
      </div>
    </div>
  );
}
