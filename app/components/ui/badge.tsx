"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "success" | "warning" | "error" | "info";
  children?: React.ReactNode;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  function BadgeComponent(
    { className, variant = "default", children, ...props },
    ref
  ) {
    const variantStyles = {
      default: "bg-muted text-muted-foreground",
      primary: "bg-brand-500 text-white dark:bg-brand-600 dark:text-white",
      success: "bg-success-500 text-white dark:bg-success-600 dark:text-white",
      warning: "bg-warning-500 text-white dark:bg-warning-600 dark:text-white",
      error: "bg-error-500 text-white dark:bg-error-600 dark:text-white",
      info: "bg-brand-400 text-white dark:bg-brand-500 dark:text-white",
    };

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center",
          "px-2.5 py-0.5 rounded-full text-xs font-semibold",
          variantStyles[variant],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";

export { Badge };
