import { Platform } from "react-native";

export const SHADOW = Platform.select({
  ios: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  android: {
    elevation: 3,
  },
}) as object;

// Alias so both `SHADOW` and `SHADOWS` imports work
export const SHADOWS = SHADOW;
