"use client";

import * as React from "react";
import {
  Check,
  Copy,
  Download,
  Edit2,
  Filter,
  Loader2,
  MoreVertical,
  Plus,
  Search,
  Share2,
  Trash2,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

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

// Preset Icon Buttons for reusability
interface IconButtonProps extends ButtonProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  iconSize?: "sm" | "md" | "lg";
}

const iconSizeMap = {
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-6 h-6",
};

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButtonComponent(
    {
      icon: Icon,
      label,
      iconSize = "md",
      variant = "ghost",
      size = "md",
      className,
      ...props
    },
    ref
  ) {
    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        aria-label={label}
        title={label}
        className={cn("p-2", className)}
        {...props}
      >
        <Icon className={iconSizeMap[iconSize]} />
      </Button>
    );
  }
);

IconButton.displayName = "IconButton";

// Preset icon button components
const CloseButton = React.forwardRef<
  HTMLButtonElement,
  Omit<IconButtonProps, "icon" | "label">
>((props, ref) => <IconButton ref={ref} icon={X} label="Close" {...props} />);
CloseButton.displayName = "CloseButton";

const AddButton = React.forwardRef<
  HTMLButtonElement,
  Omit<IconButtonProps, "icon" | "label">
>((props, ref) => (
  <IconButton
    ref={ref}
    icon={Plus}
    label="Add"
    variant={props.variant || "primary"}
    {...props}
  />
));
AddButton.displayName = "AddButton";

const EditButton = React.forwardRef<
  HTMLButtonElement,
  Omit<IconButtonProps, "icon" | "label">
>((props, ref) => (
  <IconButton ref={ref} icon={Edit2} label="Edit" {...props} />
));
EditButton.displayName = "EditButton";

const DeleteButton = React.forwardRef<
  HTMLButtonElement,
  Omit<IconButtonProps, "icon" | "label">
>((props, ref) => (
  <IconButton
    ref={ref}
    icon={Trash2}
    label="Delete"
    variant={props.variant || "danger"}
    {...props}
  />
));
DeleteButton.displayName = "DeleteButton";

const CheckButton = React.forwardRef<
  HTMLButtonElement,
  Omit<IconButtonProps, "icon" | "label">
>((props, ref) => (
  <IconButton
    ref={ref}
    icon={Check}
    label="Confirm"
    variant={props.variant || "success"}
    {...props}
  />
));
CheckButton.displayName = "CheckButton";

const MoreButton = React.forwardRef<
  HTMLButtonElement,
  Omit<IconButtonProps, "icon" | "label">
>((props, ref) => (
  <IconButton ref={ref} icon={MoreVertical} label="More options" {...props} />
));
MoreButton.displayName = "MoreButton";

const SearchButton = React.forwardRef<
  HTMLButtonElement,
  Omit<IconButtonProps, "icon" | "label">
>((props, ref) => (
  <IconButton ref={ref} icon={Search} label="Search" {...props} />
));
SearchButton.displayName = "SearchButton";

const FilterButton = React.forwardRef<
  HTMLButtonElement,
  Omit<IconButtonProps, "icon" | "label">
>((props, ref) => (
  <IconButton ref={ref} icon={Filter} label="Filter" {...props} />
));
FilterButton.displayName = "FilterButton";

const CopyButton = React.forwardRef<
  HTMLButtonElement,
  Omit<IconButtonProps, "icon" | "label">
>((props, ref) => <IconButton ref={ref} icon={Copy} label="Copy" {...props} />);
CopyButton.displayName = "CopyButton";

const ShareButton = React.forwardRef<
  HTMLButtonElement,
  Omit<IconButtonProps, "icon" | "label">
>((props, ref) => (
  <IconButton ref={ref} icon={Share2} label="Share" {...props} />
));
ShareButton.displayName = "ShareButton";

const DownloadButton = React.forwardRef<
  HTMLButtonElement,
  Omit<IconButtonProps, "icon" | "label">
>((props, ref) => (
  <IconButton ref={ref} icon={Download} label="Download" {...props} />
));
DownloadButton.displayName = "DownloadButton";

export {
  Button,
  IconButton,
  CloseButton,
  AddButton,
  EditButton,
  DeleteButton,
  CheckButton,
  MoreButton,
  SearchButton,
  FilterButton,
  CopyButton,
  ShareButton,
  DownloadButton,
};
