import { COLOR_PALETTE, MEMBER_AVATAR_COLORS } from "@/lib/constants";

/**
 * Maps Tailwind avatar color classes to RGB values for cursor display
 */
const AVATAR_COLOR_TO_RGB: Record<string, string> = {
  "bg-brand-500": COLOR_PALETTE.brand[500],
  "bg-success-500": COLOR_PALETTE.success.main,
  "bg-purple-500": "rgb(168, 85, 247)",
  "bg-pink-500": "rgb(236, 72, 153)",
  "bg-indigo-500": "rgb(99, 102, 241)",
  "bg-teal-500": "rgb(20, 184, 166)",
  "bg-cyan-500": "rgb(6, 182, 212)",
  "bg-amber-500": "rgb(245, 158, 11)",
  // Legacy color fallbacks (for users who haven't refreshed yet)
  "bg-error-500": "rgb(168, 85, 247)", // Map to purple
  "bg-warning-500": "rgb(245, 158, 11)", // Map to amber
};

/**
 * Maps Tailwind avatar color classes to gradient color pairs (light, dark)
 * Used for cursor gradient effects
 */
const AVATAR_COLOR_TO_GRADIENT: Record<string, [string, string]> = {
  "bg-brand-500": [COLOR_PALETTE.brand[500], COLOR_PALETTE.brand[700]],
  "bg-success-500": [COLOR_PALETTE.success.main, COLOR_PALETTE.success.dark],
  "bg-purple-500": ["rgb(168, 85, 247)", "rgb(126, 34, 206)"],
  "bg-pink-500": ["rgb(236, 72, 153)", "rgb(190, 24, 93)"],
  "bg-indigo-500": ["rgb(99, 102, 241)", "rgb(67, 56, 202)"],
  "bg-teal-500": ["rgb(20, 184, 166)", "rgb(13, 148, 136)"],
  "bg-cyan-500": ["rgb(6, 182, 212)", "rgb(8, 145, 178)"],
  "bg-amber-500": ["rgb(245, 158, 11)", "rgb(217, 119, 6)"],
  // Legacy color fallbacks (for users who haven't refreshed yet)
  "bg-error-500": ["rgb(168, 85, 247)", "rgb(126, 34, 206)"], // Map to purple
  "bg-warning-500": ["rgb(245, 158, 11)", "rgb(217, 119, 6)"], // Map to amber
};

/**
 * Generate a random color for member identification
 * Returns a Tailwind color class for avatar display
 */
export function generateRandomColor(): string {
  return MEMBER_AVATAR_COLORS[
    Math.floor(Math.random() * MEMBER_AVATAR_COLORS.length)
  ];
}

/**
 * Convert avatar color class to RGB format for cursor display
 * @param colorClass - Tailwind color class like "bg-brand-500"
 * @returns RGB color string like "rgb(59, 130, 246)"
 */
export function colorClassToRgb(colorClass: string): string {
  return AVATAR_COLOR_TO_RGB[colorClass] || COLOR_PALETTE.brand[500];
}

/**
 * Convert avatar color class to gradient color pair for cursor display
 * Returns a tuple of two colors for linear gradient effect
 * @param colorClass - Tailwind color class like "bg-brand-500"
 * @returns Tuple of [lightColor, darkColor] in RGB format
 */
export function colorClassToGradient(colorClass: string): [string, string] {
  return (
    AVATAR_COLOR_TO_GRADIENT[colorClass] || [
      COLOR_PALETTE.brand[500],
      COLOR_PALETTE.brand[700],
    ]
  );
}

export function getColorClass(color: string): string {
  return color;
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
