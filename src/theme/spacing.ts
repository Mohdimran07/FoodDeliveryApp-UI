import { Dimensions, Platform } from "react-native";

const { width } = Dimensions.get("window");

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,

  screenPadding: Platform.OS === "android" ? 16 : 20,
  cardRadius: 16,
  cardPadding: 16,
};
