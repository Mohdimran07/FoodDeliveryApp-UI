import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { SPACING, RADIUS } from "../theme";
import { makeStyles } from "../utils/makeStyles";
import type { AppColors } from "../theme";

interface Props {
  total: number;
  onCheckout: () => void;
}

const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    container: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: colors.card,
      padding: SPACING.md,
      borderTopWidth: 1,
      borderColor: colors.border,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    label: {
      color: colors.textSecondary,
    },
    total: {
      fontSize: 18,
      fontWeight: "700",
      color: colors.textPrimary,
    },
    btn: {
      backgroundColor: colors.primary,
      paddingHorizontal: SPACING.lg,
      paddingVertical: SPACING.sm,
      borderRadius: RADIUS.md,
    },
    btnText: {
      color: colors.buttonText,
      fontSize: 16,
      fontWeight: "600",
    },
  })
);

export default function CartSummaryBar({ total, onCheckout }: Props) {
  const styles = useStyles();
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.label}>Total Amount</Text>
        <Text style={styles.total}>₹{total}</Text>
      </View>

      <TouchableOpacity style={styles.btn} onPress={onCheckout}>
        <Text style={styles.btnText}>Checkout</Text>
      </TouchableOpacity>
    </View>
  );
}
