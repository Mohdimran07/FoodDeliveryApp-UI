import { Platform } from "react-native";

export const TYPOGRAPHY = {
  h1: {
    fontSize: 26,
    fontWeight: "700" as const,
    fontFamily: Platform.OS === "android" ? "sans-serif-medium" : undefined,
  },
  h2: {
    fontSize: 20,
    fontWeight: "600" as const,
  },
  h3: {
    fontSize: 18,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    fontWeight: "500" as const,
  },
  bodySemibold: {
    fontSize: 16,
    fontWeight: "700" as const,
  },
  caption: {
    fontSize: 13,
    fontWeight: "400" as const,
  },
  button: {
    fontSize: 16,
    fontWeight: "600" as const,
  },
};
