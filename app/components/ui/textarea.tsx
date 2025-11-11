"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
  errorMessage?: string;
  label?: string;
  helperText?: string;
  maxLength?: number;
  showCharCount?: boolean;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function TextareaComponent(
    {
      className,
      error = false,
      errorMessage,
      label,
      helperText,
      maxLength,
      showCharCount = false,
      value,
      ...props
    },
    ref
  ) {
    const charCount = typeof value === "string" ? value.length : 0;

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label className="text-sm font-medium text-foreground">{label}</label>
        )}
        <textarea
          ref={ref}
          maxLength={maxLength}
          value={value}
          className={cn(
            "w-full px-3 py-2 bg-background border border-input rounded-lg",
            "text-foreground placeholder-muted-foreground",
            "transition-colors duration-200 resize-none",
            "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            error && "border-destructive focus:ring-destructive",
            className
          )}
          {...props}
        />
        <div className="flex items-center justify-between text-xs">
          <div>
            {(errorMessage || helperText) && (
              <p
                className={error ? "text-destructive" : "text-muted-foreground"}
              >
                {errorMessage || helperText}
              </p>
            )}
          </div>
          {showCharCount && maxLength && (
            <p className="text-muted-foreground">
              {charCount}/{maxLength}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };
