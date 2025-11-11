"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  variant?: "default" | "elevated" | "outlined";
  interactive?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(function CardComponent(
  { className, variant = "default", interactive = false, children, ...props },
  ref
) {
  const variantStyles = {
    default: cn(
      "bg-card text-card-foreground",
      "border border-border rounded-lg p-4",
      "shadow-sm hover:shadow-md transition-shadow duration-200"
    ),
    elevated: cn(
      "bg-card text-card-foreground",
      "rounded-lg p-4",
      "shadow-md hover:shadow-lg transition-shadow duration-200"
    ),
    outlined: cn(
      "bg-background text-foreground",
      "border-2 border-border rounded-lg p-4",
      "hover:border-primary transition-colors duration-200"
    ),
  };

  const interactiveStyle = interactive && "cursor-pointer";

  return (
    <div
      ref={ref}
      className={cn(variantStyles[variant], interactiveStyle, className)}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function CardHeaderComponent({ className, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn("mb-4 pb-4 border-b border-border", className)}
      {...props}
    />
  );
});

CardHeader.displayName = "CardHeader";

const CardBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function CardBodyComponent({ className, ...props }, ref) {
  return <div ref={ref} className={cn("space-y-4", className)} {...props} />;
});

CardBody.displayName = "CardBody";

const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(function CardTitleComponent({ className, ...props }, ref) {
  return (
    <h3
      ref={ref}
      className={cn(
        "text-lg font-semibold tracking-tight text-card-foreground",
        className
      )}
      {...props}
    />
  );
});

CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(function CardDescriptionComponent({ className, ...props }, ref) {
  return (
    <p
      ref={ref}
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
});

CardDescription.displayName = "CardDescription";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function CardFooterComponent({ className, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn("mt-4 pt-4 border-t border-border flex gap-2", className)}
      {...props}
    />
  );
});

CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardBody, CardTitle, CardDescription, CardFooter };
