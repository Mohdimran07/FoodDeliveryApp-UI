import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { SPACING, RADIUS } from "../theme";
import { useCartStore } from "../store/cartStore";
import { makeStyles } from "../utils/makeStyles";
import type { AppColors } from "../theme";

const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.card,
      marginHorizontal: SPACING.md,
      marginTop: SPACING.sm,
      padding: SPACING.md,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: colors.border,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    imageContainer: {
      width: 60,
      height: 60,
      borderRadius: 30,
    },
    image: {
      width: 60,
      height: 60,
      borderRadius: 30,
    },
    info: {
      flex: 1,
      paddingRight: SPACING.sm,
    },
    name: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.textPrimary,
    },
    price: {
      marginTop: 4,
      color: colors.textSecondary,
    },
    qtyContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    qtyBtn: {
      width: 30,
      height: 30,
      borderRadius: 15,
      backgroundColor: colors.primary,
      alignItems: "center",
      justifyContent: "center",
    },
    qtyText: {
      color: colors.buttonText,
      fontSize: 18,
    },
    qty: {
      marginHorizontal: SPACING.sm,
      fontSize: 16,
      fontWeight: "600",
      color: colors.textPrimary,
    },
  })
);

export default function CartItem({ item }: any) {
  const styles = useStyles();
  const addItem = useCartStore((state) => state.addItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const updateQuantityHandler = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    } else {
      removeItem(item.id);
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image source={require("../assets/Pizza.png")} style={styles.image} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{item.menuItemId.name}</Text>
        <Text style={styles.price}>₹{item.menuItemId.price}</Text>
      </View>

      <View style={styles.qtyContainer}>
        <TouchableOpacity style={styles.qtyBtn} onPress={updateQuantityHandler}>
          <Text style={styles.qtyText}>−</Text>
        </TouchableOpacity>

        <Text style={styles.qty}>{item.quantity}</Text>

        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => addItem({ ...item, quantity: item.quantity + 1 })}
        >
          <Text style={styles.qtyText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
