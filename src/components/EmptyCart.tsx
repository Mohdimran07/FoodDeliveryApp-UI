import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SPACING, COLORS } from "../theme";


export default function EmptyCart() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your cart is empty 🛒</Text>
      <Text style={styles.subtitle}>
        Add some delicious food to get started
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.lg,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },

  subtitle: {
    marginTop: SPACING.xs,
    color: COLORS.textSecondary,
    textAlign: "center",
  },
});
