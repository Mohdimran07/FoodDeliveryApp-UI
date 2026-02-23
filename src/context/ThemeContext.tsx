import React, { createContext, useContext, useState, useCallback } from "react";
import { useColorScheme } from "react-native";
import { LIGHT_COLORS, DARK_COLORS } from "../theme/colors";
import type { AppColors } from "../theme/colors";

// ─────────────────────────────────────────────────────────────
// ThemeContext
// Exposes:
//   • colors      — theme-aware color object (same shape as COLORS / LIGHT_COLORS)
//   • isDarkMode  — boolean flag
//   • toggleDarkMode — toggle function
//   • textScale   — accessibility text scale
//   • setTextScale
// ─────────────────────────────────────────────────────────────

interface ThemeContextType {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  colors: AppColors;
  textScale: number;
  setTextScale: (scale: number) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === "dark");
  const [textScale, setTextScale] = useState(1);

  const toggleDarkMode = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, []);

  // Pick the correct palette — same key shape, different values
  const colors: AppColors = isDarkMode ? DARK_COLORS : LIGHT_COLORS;

  return (
    <ThemeContext.Provider
      value={{
        isDarkMode,
        toggleDarkMode,
        colors,
        textScale,
        setTextScale,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

// ─────────────────────────────────────────────────────────────
// useTheme — primary hook for all components
// Returns the full theme context including theme-aware `colors`
// ─────────────────────────────────────────────────────────────
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};

// ─────────────────────────────────────────────────────────────
// useAppColors — convenience hook when you only need colors
// Drop-in replacement for `import { COLORS } from "../theme"`
// so screens can become theme-aware with a one-line change:
//   const COLORS = useAppColors();
// ─────────────────────────────────────────────────────────────
export const useAppColors = (): AppColors => {
  return useTheme().colors;
};
