import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Tailwind CSS className merger utility
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Type guard utilities for common type checks
 */

export function isFunction(value: unknown): value is Function {
  return typeof value === "function";
}

export function isUndef(value: unknown): value is undefined {
  return value === undefined;
}

export function isNull(value: unknown): value is null {
  return value === null;
}

export function isString(value: unknown): value is string {
  return typeof value === "string";
}

export function isNumber(value: unknown): value is number {
  return typeof value === "number";
}

export function isBoolean(value: unknown): value is boolean {
  return typeof value === "boolean";
}

export function isObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function isArray(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

export function isDefined<T>(value: T | undefined | null): value is T {
  return value !== undefined && value !== null;
}

/**
 * Color contrast utilities for text readability
 */

type RGB = {
  r: number;
  g: number;
  b: number;
} | null;

/**
 * Determines if a color is light or dark
 * @param rgb - RGB color object
 * @returns true if color is dark, false if light
 */
function getColor(rgb: RGB): boolean {
  if (!rgb) {
    return false;
  }

  const { r, g, b } = rgb;
  if (r && g && b) {
    const isLight = 1 - (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return isLight < 0.5;
  }
  return false;
}

/**
 * Standardizes color string to hex format
 * @param str - Color string (hex, named, rgb, etc.)
 * @returns Standardized hex color
 */
function standardizeColor(str: string): string {
  const ctx = document.createElement("canvas").getContext("2d");

  if (!ctx) {
    return "";
  }

  ctx.fillStyle = str;
  return ctx.fillStyle;
}

/**
 * Converts hex color to RGB object
 * @param hex - Hex color string (with or without #)
 * @returns RGB object or null if invalid
 */
function hexToRgb(hex: string): RGB {
  // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  hex = hex.replace(shorthandRegex, function (m, r, g, b) {
    return r + r + g + g + b + b;
  });

  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

/**
 * Converts HSL color to RGB format
 * @param h - Hue (0-360)
 * @param s - Saturation (0-100)
 * @param l - Lightness (0-100)
 * @returns RGB string in format "rgb(r, g, b)"
 */
export function hslToRgb(h: number, s: number, l: number): string {
  const c = (1 - Math.abs(2 * (l / 100) - 1)) * (s / 100);
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l / 100 - c / 2;

  let r = 0,
    g = 0,
    b = 0;

  if (h >= 0 && h < 60) {
    r = c;
    g = x;
    b = 0;
  } else if (h >= 60 && h < 120) {
    r = x;
    g = c;
    b = 0;
  } else if (h >= 120 && h < 180) {
    r = 0;
    g = c;
    b = x;
  } else if (h >= 180 && h < 240) {
    r = 0;
    g = x;
    b = c;
  } else if (h >= 240 && h < 300) {
    r = x;
    g = 0;
    b = c;
  } else if (h >= 300 && h < 360) {
    r = c;
    g = 0;
    b = x;
  }

  const R = Math.round((r + m) * 255);
  const G = Math.round((g + m) * 255);
  const B = Math.round((b + m) * 255);

  return `rgb(${R}, ${G}, ${B})`;
}

/**
 * Gets the contrasting text color for the app's background
 * Reads the --background CSS variable and returns appropriate text color
 * @returns Text color that contrasts with app background
 */
export function getAppBackgroundContrastColor(): string {
  if (typeof window === "undefined") {
    return "#ffffff";
  }

  const style = getComputedStyle(document.documentElement);
  const bgHSL = style.getPropertyValue("--background").trim();

  // Parse HSL string: "0 0% 100%" or "240 10% 3.9%"
  const parts = bgHSL.split(" ");
  const h = parseFloat(parts[0]);
  const s = parseFloat(parts[1]);
  const l = parseFloat(parts[2]);

  const bgRGB = hslToRgb(h, s, l);
  return getContrastingColor(bgRGB);
}

/**
 * Determines the best contrasting text color (black or white) for a given background color
 * Supports multiple color formats: hex, named colors, rgb, etc.
 * @param col - Color string (hex, named, rgb format, etc.)
 * @returns "#000000" for dark backgrounds, "#ffffff" for light backgrounds
 */
export function getContrastingColor(col: string): string {
  if (typeof window === "undefined") {
    return "#ffffff";
  }

  const useBlack = getColor(hexToRgb(standardizeColor(col)));
  return useBlack ? "#000000" : "#ffffff";
}
