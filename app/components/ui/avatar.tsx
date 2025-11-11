import { getInitials } from "@/app/utils/member";
import { cn } from "@/lib/utils";

export interface AvatarProps {
  name: string;
  color: string;
  size?: "sm" | "md" | "lg";
  showOnlineIndicator?: boolean;
  className?: string;
}

export function Avatar({
  name,
  color,
  size = "md",
  showOnlineIndicator = false,
  className,
}: AvatarProps) {
  const initials = getInitials(name);
  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 sm:w-12 sm:h-12 text-sm sm:text-base",
    lg: "w-12 h-12 text-base",
  };

  const indicatorSize = {
    sm: "w-2 h-2",
    md: "w-3 h-3",
    lg: "w-3 h-3",
  };

  return (
    <div
      className={cn(
        "rounded-full flex items-center justify-center font-semibold text-white relative shrink-0",
        sizeClasses[size],
        color,
        className
      )}
      title={name}
    >
      {initials}
      {showOnlineIndicator && (
        <div
          className={cn(
            "absolute bottom-0 right-0 bg-green-500 rounded-full border",
            indicatorSize[size],
            size === "md" ? "border-2 border-card" : "border border-white"
          )}
        />
      )}
    </div>
  );
}
