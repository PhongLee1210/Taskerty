"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { COLOR_PALETTE } from "@/lib/constants";
import { getAppBackgroundContrastColor } from "@/lib/utils";

export interface CursorProps {
  /**
   * Cursor gradient colors - Tuple of [lightColor, darkColor] in RGB format
   * Example: ["rgb(59, 130, 246)", "rgb(29, 78, 216)"]
   */
  color: [string, string];

  /**
   * X position in viewport coordinates
   */
  x: number;

  /**
   * Y position in viewport coordinates
   */
  y: number;

  /**
   * Member name to display
   */
  name?: string;

  /**
   * Unique identifier for gradient (prevents duplicate SVG defs)
   */
  id?: string;
}

/**
 * Reusable Cursor Component
 *
 * Displays a smooth, animated cursor with:
 * - Compact, minimal cursor arrow with gradient fill
 * - Unique gradient colors per member
 * - Member name badge with text color contrasting app background
 * - Spring physics animation via Framer Motion
 * - Design system styling
 *
 * @example
 * ```tsx
 * <Cursor
 *   color={["rgb(59, 130, 246)", "rgb(29, 78, 216)"]}
 *   x={100}
 *   y={200}
 *   name="John"
 *   id="user-1"
 * />
 * ```
 */
export function Cursor({
  color = [COLOR_PALETTE.brand[500], COLOR_PALETTE.brand[700]],
  x,
  y,
  name,
  id = "cursor",
}: CursorProps) {
  const textColor = useMemo(() => getAppBackgroundContrastColor(), []);

  const gradientId = `cursor-gradient-${id}`;

  return (
    <motion.div
      className="absolute pointer-events-none"
      initial={{ x, y }}
      animate={{ x, y }}
      transition={{
        type: "spring",
        bounce: 0.6,
        damping: 30,
        mass: 0.8,
        stiffness: 350,
        restSpeed: 0.01,
      }}
      style={{
        transform: "translate(-6px, -6px)",
      }}
    >
      {/* Cursor Arrow with Gradient */}
      <svg
        className="drop-shadow-lg"
        width="20"
        height="28"
        viewBox="0 0 24 36"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color[0]} />
            <stop offset="100%" stopColor={color[1]} />
          </linearGradient>
        </defs>
        <path
          fill={`url(#${gradientId})`}
          d="M0.928548 2.18278C0.619075 1.37094 1.42087 0.577818 2.2293 0.896107L14.3863 5.68247C15.2271 6.0135 15.2325 7.20148 14.3947 7.54008L9.85984 9.373C9.61167 9.47331 9.41408 9.66891 9.31127 9.91604L7.43907 14.4165C7.09186 15.2511 5.90335 15.2333 5.58136 14.3886L0.928548 2.18278Z"
          style={{
            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.15))",
          }}
        />
      </svg>

      {/* Member Name Badge */}
      {name && (
        <div
          className="absolute top-5 left-2 px-2 py-1 rounded-full text-xs font-bold whitespace-nowrap shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${color[0]}, ${color[1]})`,
            color: textColor,
          }}
        >
          {name}
        </div>
      )}
    </motion.div>
  );
}
