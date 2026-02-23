import React from "react";
import { Platform, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppColors } from "../../context/ThemeContext";
import { SPACING } from "../../theme";

type Props = {
  children: React.ReactNode;
};

const Screen = ({ children }: Props) => {
  const colors = useAppColors();
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={Platform.OS === "ios" ? ["top"] : ["top"]}
    >
      {children}
    </SafeAreaView>
  );
};

export default Screen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
