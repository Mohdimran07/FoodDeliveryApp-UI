// ─────────────────────────────────────────────────────────────
// makeStyles — Theme-aware StyleSheet helper
//
// Usage in any component:
//
//   import { makeStyles } from "../../utils/makeStyles";
//   import { useAppColors } from "../../context/ThemeContext";
//   import type { AppColors } from "../../theme";
//
//   const useStyles = makeStyles((colors: AppColors) =>
//     StyleSheet.create({
//       container: { backgroundColor: colors.background },
//     })
//   );
//
//   export default function MyScreen() {
//     const styles = useStyles();   // ← re-computed when theme changes
//     ...
//   }
// ─────────────────────────────────────────────────────────────
import { useAppColors } from "../context/ThemeContext";
import type { AppColors } from "../theme";

export function makeStyles<T extends Record<string, any>>(
  factory: (colors: AppColors) => T
): () => T {
  return function useStyles(): T {
    const colors = useAppColors();
    return factory(colors);
  };
}
