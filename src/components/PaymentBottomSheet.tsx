import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { SPACING, RADIUS } from "../theme";
import type { AppColors } from "../theme";
import { SHADOW } from "../theme/shadows";
import { makeStyles } from "../utils/makeStyles";

const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    sheet: {
      backgroundColor: colors.card,
      borderTopLeftRadius: RADIUS.lg,
      borderTopRightRadius: RADIUS.lg,
      padding: SPACING.md,
      ...SHADOW,
    },
    item: {
      paddingVertical: SPACING.md,
    },
    text: {
      color: colors.textPrimary,
      fontWeight: "600",
    },
  }),
);

export default function PaymentBottomSheet({ onSelect }: any) {
  const styles = useStyles();

  return (
    <View style={styles.sheet}>
      {["Visa •••• 4242", "UPI", "Cash on Delivery"].map((method) => (
        <TouchableOpacity
          key={method}
          style={styles.item}
          onPress={() => onSelect(method)}
        >
          <Text style={styles.text}>{method}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
