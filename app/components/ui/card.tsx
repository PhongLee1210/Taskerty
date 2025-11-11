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
      // Surface & text
      "bg-card text-card-foreground",
      // Shape & spacing
      "rounded-lg p-4",
      // Visual treatment
      "border border-border",
      // Motion
      "transition-colors duration-200"
    ),
    elevated: cn(
      // Surface & text
      "bg-card text-card-foreground",
      // Shape & spacing
      "rounded-lg p-4",
      // Visual treatment
      "shadow-[0_1px_3px_0_rgb(0_0_0_0.1),0_1px_2px_-1px_rgb(0_0_0_0.1)]",
      // Motion
      "hover:shadow-[0_4px_6px_-1px_rgb(0_0_0_0.1),0_2px_4px_-2px_rgb(0_0_0_0.1)] transition-shadow duration-200"
    ),
    outlined: cn(
      // Surface & text
      "bg-card text-card-foreground",
      // Shape & spacing
      "rounded-lg p-4",
      // Visual treatment
      "border-2 border-border",
      // Motion
      "hover:border-ring transition-colors duration-200"
    ),
  };

  const interactiveStyle =
    interactive &&
    cn(
      // Cursor & motion
      "cursor-pointer transition-transform duration-200",
      // Subtle lift on hover
      "hover:-translate-y-0.5",
      // Accessible focus ring using design tokens
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    );

  return (
    <div
      ref={ref}
      className={cn(variantStyles[variant], interactiveStyle, className)}
      {...(interactive ? { role: "button", tabIndex: 0 } : {})}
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
