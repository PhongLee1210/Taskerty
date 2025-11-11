"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "danger"
    | "success"
    | "warning";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  children?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function ButtonComponent(
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      children,
      disabled,
      ...props
    },
    ref
  ) {
    const baseStyles = cn(
      "relative inline-flex items-center justify-center gap-2",
      "font-medium transition-all duration-200",
      "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background",
      "disabled:opacity-50 disabled:cursor-not-allowed"
    );

    const variantStyles = {
      primary: cn(
        "bg-primary text-primary-foreground",
        "hover:bg-primary/90 active:bg-primary/80"
      ),
      secondary: cn(
        "bg-secondary text-secondary-foreground",
        "hover:bg-secondary/80 active:bg-secondary/70"
      ),
      outline: cn(
        "border-2 border-border text-foreground",
        "hover:bg-accent active:bg-accent/80"
      ),
      ghost: cn("text-foreground hover:bg-accent active:bg-accent/80"),
      danger: cn(
        "bg-destructive text-destructive-foreground",
        "hover:bg-destructive/90 active:bg-destructive/80"
      ),
      success: cn(
        "bg-success-600 text-success-foreground dark:text-white",
        "hover:bg-success-700 active:bg-success-800"
      ),
      warning: cn(
        "bg-warning-600 text-warning-foreground dark:text-white",
        "hover:bg-warning-700 active:bg-warning-800"
      ),
    };

    const sizeStyles = {
      sm: "px-3 py-1.5 text-sm rounded-md",
      md: "px-4 py-2 text-base rounded-lg",
      lg: "px-6 py-3 text-lg rounded-lg",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
