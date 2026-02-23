// ─────────────────────────────────────────────────────────────
// Unified Color System — Light & Dark variants share the same keys
// All screens import COLORS for the light palette.
// ThemeContext maps these same keys to dark values at runtime.
// ─────────────────────────────────────────────────────────────

export const LIGHT_COLORS = {
  // Brand
  background: "#F6F1E5",   // Cream Shell
  primary: "#5F4313",      // Dark Chocolate
  subtitle: "#866E44",     // Olive Brown

  // Text
  textPrimary: "#5F4313",
  textSecondary: "#866E44",
  textMuted: "#9E8B6B",

  // UI
  white: "#FFFFFF",
  border: "#D8CFC0",
  inputBg: "#FFFFFF",

  // Actions
  buttonBg: "#5F4313",
  buttonText: "#F6F1E5",

  // Status
  success: "#4CAF50",
  error: "#D32F2F",
  warning: "#F9A825",

  // Cards & Misc
  card: "#FFFFFF",
  rating: "#F4B400",

  // Skeleton / shimmer
  skeleton: "#E8E8E8",
  skeletonHighlight: "#F5F5F5",
};

export const DARK_COLORS = {
  // Brand
  background: "#0F0F0F",
  primary: "#D4A96A",      // Warm Gold — readable on dark bg
  subtitle: "#A88B5E",

  // Text
  textPrimary: "#F5F0E8",
  textSecondary: "#B0A090",
  textMuted: "#7A6A58",

  // UI
  white: "#FFFFFF",
  border: "#3A3020",
  inputBg: "#1E1A14",

  // Actions
  buttonBg: "#D4A96A",
  buttonText: "#0F0F0F",

  // Status
  success: "#4CAF50",
  error: "#FF6B6B",
  warning: "#FFC107",

  // Cards & Misc
  card: "#1A1510",
  rating: "#F4B400",

  // Skeleton / shimmer
  skeleton: "#2A2520",
  skeletonHighlight: "#3A3028",
};

// Default export = light palette (used by screens that import COLORS directly)
export const COLORS = LIGHT_COLORS;

// Shared type so ThemeContext is always in sync
export type AppColors = typeof LIGHT_COLORS;
