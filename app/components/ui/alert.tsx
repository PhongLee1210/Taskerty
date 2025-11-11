"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Info,
  X,
} from "lucide-react";

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "success" | "warning" | "error" | "info";
  title?: string;
  description?: string;
  onClose?: () => void;
  dismissible?: boolean;
}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function AlertComponent(
    {
      className,
      variant = "info",
      title,
      description,
      onClose,
      dismissible = false,
      children,
      ...props
    },
    ref
  ) {
    const variantStyles = {
      success:
        "bg-success-50 border-success-300 text-success-900 dark:bg-success-900/20 dark:border-success-800 dark:text-success-100",
      warning:
        "bg-warning-50 border-warning-300 text-warning-900 dark:bg-warning-900/20 dark:border-warning-800 dark:text-warning-100",
      error:
        "bg-error-50 border-error-300 text-error-900 dark:bg-error-900/20 dark:border-error-800 dark:text-error-100",
      info: "bg-brand-50 border-brand-300 text-brand-900 dark:bg-brand-900/20 dark:border-brand-800 dark:text-brand-100",
    };

    const iconVariant = {
      success: <CheckCircle2 className="h-5 w-5" />,
      warning: <AlertTriangle className="h-5 w-5" />,
      error: <AlertCircle className="h-5 w-5" />,
      info: <Info className="h-5 w-5" />,
    };

    return (
      <div
        ref={ref}
        className={cn(
          "relative w-full p-4 rounded-lg border",
          "flex items-start gap-3",
          variantStyles[variant],
          className
        )}
        {...props}
      >
        <div className="shrink-0 mt-0.5">{iconVariant[variant]}</div>
        <div className="flex-1">
          {title && <h4 className="font-semibold text-sm mb-1">{title}</h4>}
          {description && <p className="text-sm">{description}</p>}
          {children}
        </div>
        {dismissible && onClose && (
          <button
            onClick={onClose}
            className="shrink-0 opacity-70 hover:opacity-100 transition-opacity"
            aria-label="Close alert"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
    );
  }
);

Alert.displayName = "Alert";

export { Alert };
