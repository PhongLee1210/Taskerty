/**
 * TASKERTY DESIGN SYSTEM - Constants & Design Tokens
 *
 * This file contains all design system constants including:
 * - Color palettes and semantic colors
 * - Typography scales
 * - Spacing values
 * - Component-specific constants
 * - Status and state mappings
 * - Storage keys for localStorage and Liveblocks
 */

/* ========================================
   STORAGE KEYS - Centralized Management
   ======================================== */

export const STORAGE_KEYS = {
  // Member/User storage keys
  MEMBER_NAME: "taskerty_member_name",
  MEMBER_COLOR: "taskerty_member_color",
} as const;

/* ========================================
   LIVEBLOCKS CONFIGURATION - Room Settings
   ======================================== */

export const LIVEBLOCKS_CONFIG = {
  // Default room ID for collaborative features
  DEFAULT_ROOM_ID: "taskerty-default-room",

  // Room connection timeout (ms)
  ROOM_CONNECTION_TIMEOUT: 5000,
} as const;

/* ========================================
   TASK DIFFICULTY CONFIGURATION
   ======================================== */

export const DIFFICULTY_LABELS: Record<1 | 2 | 3, string> = {
  1: "Easy",
  2: "Medium",
  3: "Hard",
};

export const DIFFICULTY_COLORS: Record<1 | 2 | 3, string> = {
  1: "bg-success-100 text-success-800 dark:bg-success-900 dark:text-success-100 border-l-4 border-success-500",
  2: "bg-warning-100 text-warning-800 dark:bg-warning-900 dark:text-warning-100 border-l-4 border-warning-500",
  3: "bg-error-100 text-error-800 dark:bg-error-900 dark:text-error-100 border-l-4 border-error-500",
};

export const DIFFICULTY_BADGE_COLORS: Record<1 | 2 | 3, string> = {
  1: "badge-success",
  2: "badge-warning",
  3: "badge-error",
};

/* ========================================
   TASK PRIORITY CONFIGURATION
   ======================================== */

export const PRIORITY_LABELS: Record<1 | 2 | 3, string> = {
  1: "Low",
  2: "Medium",
  3: "High",
};

export const PRIORITY_COLORS: Record<1 | 2 | 3, string> = {
  1: "border-l-4 border-border",
  2: "border-l-4 border-muted-foreground",
  3: "border-l-4 border-foreground",
};

export const PRIORITY_BADGE_COLORS: Record<1 | 2 | 3, string> = {
  1: "badge",
  2: "badge-primary",
  3: "badge-primary",
};

/* ========================================
   MEMBER AVATAR COLORS - Collaborative Features
   ======================================== */

export const MEMBER_AVATAR_COLORS = [
  "bg-brand-500",
  "bg-success-500",
  "bg-purple-500",
  "bg-pink-500",
  "bg-indigo-500",
  "bg-teal-500",
  "bg-cyan-500",
  "bg-amber-500",
] as const;

export const MEMBER_AVATAR_COLORS_DARK = [
  "dark:bg-brand-600",
  "dark:bg-success-600",
  "dark:bg-purple-600",
  "dark:bg-pink-600",
  "dark:bg-indigo-600",
  "dark:bg-teal-600",
  "dark:bg-cyan-600",
  "dark:bg-amber-600",
] as const;

/* ========================================
   COLOR PALETTES - Brand & Status Colors
   ======================================== */

export const COLOR_PALETTE = {
  // Brand colors - Primary interaction
  brand: {
    50: "rgb(239, 246, 255)",
    100: "rgb(219, 234, 254)",
    200: "rgb(191, 219, 254)",
    300: "rgb(147, 197, 253)",
    400: "rgb(96, 165, 250)",
    500: "rgb(59, 130, 246)",
    600: "rgb(37, 99, 235)",
    700: "rgb(29, 78, 216)",
    800: "rgb(30, 64, 175)",
    900: "rgb(30, 58, 138)",
  },

  // Status colors
  success: {
    light: "rgb(240, 253, 244)",
    main: "rgb(34, 197, 94)",
    dark: "rgb(21, 128, 61)",
  },

  warning: {
    light: "rgb(254, 252, 232)",
    main: "rgb(234, 179, 8)",
    dark: "rgb(161, 98, 7)",
  },

  error: {
    light: "rgb(254, 242, 242)",
    main: "rgb(239, 68, 68)",
    dark: "rgb(185, 28, 28)",
  },

  // Neutral palette
  neutral: {
    0: "rgb(255, 255, 255)",
    50: "rgb(250, 250, 250)",
    100: "rgb(245, 245, 245)",
    200: "rgb(229, 229, 229)",
    300: "rgb(212, 212, 212)",
    400: "rgb(163, 163, 163)",
    500: "rgb(115, 115, 115)",
    600: "rgb(82, 82, 82)",
    700: "rgb(64, 64, 64)",
    800: "rgb(38, 38, 38)",
    900: "rgb(23, 23, 23)",
    950: "rgb(10, 10, 10)",
  },
};

/* ========================================
   SPACING SCALE - 8px Based
   ======================================== */

export const SPACING = {
  xs: "0.5rem", // 8px
  sm: "1rem", // 16px
  md: "1.5rem", // 24px
  lg: "2rem", // 32px
  xl: "3rem", // 48px
  "2xl": "4rem", // 64px
  "3xl": "6rem", // 96px
} as const;

/* ========================================
   BORDER RADIUS - Consistent Corner Treatment
   ======================================== */

export const BORDER_RADIUS = {
  sm: "2px",
  md: "4px",
  lg: "8px",
  full: "9999px",
} as const;

/* ========================================
   SHADOWS - Elevation & Depth
   ======================================== */

export const SHADOWS = {
  sm: "0px 1px 2px 0px rgba(0, 0, 0, 0.05)",
  md: "0px 4px 16px -2px rgba(0, 0, 0, 0.08), 0px 2px 4px -1px rgba(0, 0, 0, 0.08)",
  lg: "0px 12px 32px -4px rgba(0, 0, 0, 0.08), 0px 4px 8px -2px rgba(0, 0, 0, 0.08)",
} as const;

/* ========================================
   TYPOGRAPHY SCALE - Mobile First
   ======================================== */

export const TYPOGRAPHY = {
  scales: {
    caption: {
      size: "12px",
      weight: "400",
      lineHeight: "16px",
    },
    "caption-bold": {
      size: "12px",
      weight: "500",
      lineHeight: "16px",
    },
    body: {
      size: "14px",
      weight: "400",
      lineHeight: "20px",
    },
    "body-bold": {
      size: "14px",
      weight: "500",
      lineHeight: "20px",
    },
    "heading-3": {
      size: "16px",
      weight: "600",
      lineHeight: "20px",
    },
    "heading-2": {
      size: "20px",
      weight: "600",
      lineHeight: "24px",
    },
    "heading-1": {
      size: "30px",
      weight: "500",
      lineHeight: "36px",
    },
  },
  fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, sans-serif",
  monoFontFamily: "monospace",
} as const;

/* ========================================
   ANIMATION & TRANSITION TIMINGS
   ======================================== */

export const ANIMATION = {
  durations: {
    fast: "150ms",
    normal: "300ms",
    slow: "500ms",
  },
  easings: {
    linear: "linear",
    easeOut: "cubic-bezier(0, 0, 0.2, 1)",
    easeIn: "cubic-bezier(0.4, 0, 1, 1)",
    easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
  },
} as const;

/* ========================================
   BREAKPOINTS - Mobile First Responsive
   ======================================== */

export const BREAKPOINTS = {
  xs: "0px",
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

/* ========================================
   Z-INDEX SCALE - Stacking Context
   ======================================== */

export const Z_INDEX = {
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  "modal-backdrop": 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
} as const;

/* ========================================
   TRANSITION CLASSES - Quick Apply
   ======================================== */

export const TRANSITIONS = {
  all: "transition-all duration-200 ease-smooth",
  colors: "transition-colors duration-200 ease-smooth",
  opacity: "transition-opacity duration-200 ease-smooth",
  transform: "transition-transform duration-200 ease-smooth",
  shadow: "transition-shadow duration-200 ease-smooth",
  border: "transition-border duration-200 ease-smooth",
} as const;

/* ========================================
   COMPONENT CONFIGURATION
   ======================================== */

export const COMPONENT_CONFIG = {
  button: {
    height: {
      sm: "32px",
      md: "40px",
      lg: "48px",
    },
    padding: {
      sm: "8px 16px",
      md: "12px 24px",
      lg: "16px 32px",
    },
  },

  input: {
    height: "40px",
    padding: "12px 16px",
  },

  card: {
    padding: "16px",
    borderRadius: "8px",
  },

  badge: {
    height: "20px",
    padding: "4px 10px",
    borderRadius: "9999px",
  },
} as const;

/* ========================================
   ACCESSIBILITY - WCAG Standards
   ======================================== */

export const A11Y = {
  focusRing:
    "focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2",
  skipLink: "sr-only focus:not-sr-only",
} as const;
