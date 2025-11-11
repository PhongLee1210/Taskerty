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
      primary:
        "bg-brand-100 text-brand-900 dark:bg-brand-900 dark:text-brand-100",
      success:
        "bg-success-100 text-success-900 dark:bg-success-900 dark:text-success-100",
      warning:
        "bg-warning-100 text-warning-900 dark:bg-warning-900 dark:text-warning-100",
      error:
        "bg-error-100 text-error-900 dark:bg-error-900 dark:text-error-100",
      info: "bg-brand-100 text-brand-900 dark:bg-brand-900 dark:text-brand-100",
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
