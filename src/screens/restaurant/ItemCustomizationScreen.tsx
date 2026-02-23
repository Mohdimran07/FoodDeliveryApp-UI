import React, { useState, useMemo, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Switch,
  ActivityIndicator,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SPACING, TYPOGRAPHY, RADIUS, SHADOW } from "../../theme";
import type { AppColors } from "../../theme";
import Screen from "../../components/layout/Screen";
import { useCartStore } from "../../store/cartStore";
import { addToCart } from "../../services/cartService";
import { makeStyles } from "../../utils/makeStyles";
import { useAppColors } from "../../context/ThemeContext";

interface Size {
  id: string;
  name: string;
  priceModifier: number;
}

interface Addon {
  id: string;
  name: string;
  price: number;
  selected: boolean;
}

const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.lg,
    },
    itemHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.md,
      marginBottom: SPACING.lg,
      backgroundColor: colors.card,
      padding: SPACING.md,
      borderRadius: RADIUS.md,
      ...SHADOW,
    },
    itemInfo: {
      flex: 1,
    },
    itemName: {
      ...TYPOGRAPHY.h3,
      color: colors.textPrimary,
      marginBottom: SPACING.xs,
    },
    itemDescription: {
      ...TYPOGRAPHY.caption,
      color: colors.textSecondary,
      lineHeight: 16,
    },
    priceCard: {
      backgroundColor: `${colors.primary}10`,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      marginBottom: SPACING.lg,
      borderLeftWidth: 4,
      borderLeftColor: colors.primary,
    },
    priceRow: {
      flexDirection: "row",
      justifyContent: "space-around",
      marginBottom: SPACING.md,
      paddingBottom: SPACING.md,
      borderBottomWidth: 1,
      borderBottomColor: `${colors.primary}30`,
    },
    priceLabel: {
      ...TYPOGRAPHY.caption,
      color: colors.textSecondary,
      marginBottom: SPACING.xs,
    },
    priceValue: {
      ...TYPOGRAPHY.h3,
      color: colors.primary,
      fontWeight: "700",
    },
    totalPriceRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    totalLabel: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
    },
    totalPrice: {
      ...TYPOGRAPHY.h2,
      color: colors.primary,
      fontWeight: "700",
    },
    section: {
      marginBottom: SPACING.xl,
    },
    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.sm,
      marginBottom: SPACING.md,
    },
    sectionTitle: {
      ...TYPOGRAPHY.h3,
      color: colors.textPrimary,
      fontWeight: "700",
    },
    sizeContainer: {
      flexDirection: "row",
      gap: SPACING.md,
      justifyContent: "space-between",
    },
    sizeButton: {
      flex: 1,
      paddingVertical: SPACING.md,
      paddingHorizontal: SPACING.sm,
      borderRadius: RADIUS.md,
      backgroundColor: colors.card,
      borderWidth: 2,
      borderColor: colors.border,
      alignItems: "center",
    },
    sizeButtonActive: {
      backgroundColor: `${colors.primary}15`,
      borderColor: colors.primary,
    },
    sizeButtonText: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
      marginBottom: SPACING.xs,
    },
    sizeButtonTextActive: {
      color: colors.primary,
    },
    sizePriceText: {
      ...TYPOGRAPHY.caption,
      color: colors.textSecondary,
    },
    sizePriceTextActive: {
      color: colors.primary,
      fontWeight: "700",
    },
    addonsContainer: {
      gap: SPACING.sm,
    },
    addonCard: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: colors.card,
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.md,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: colors.border,
    },
    addonLeft: {
      flex: 1,
    },
    addonName: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
      marginBottom: SPACING.xs,
    },
    addonPrice: {
      ...TYPOGRAPHY.caption,
      color: colors.primary,
      fontWeight: "700",
    },
    instructionsInput: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.md,
      ...TYPOGRAPHY.body,
      color: colors.textPrimary,
      minHeight: 100,
    },
    quantityContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.md,
      justifyContent: "center",
    },
    quantityButton: {
      width: 48,
      height: 48,
      borderRadius: RADIUS.md,
      backgroundColor: colors.primary,
      justifyContent: "center",
      alignItems: "center",
      ...SHADOW,
    },
    quantityDisplay: {
      minWidth: 80,
      height: 48,
      borderRadius: RADIUS.md,
      backgroundColor: colors.card,
      borderWidth: 2,
      borderColor: colors.border,
      justifyContent: "center",
      alignItems: "center",
    },
    quantityText: {
      ...TYPOGRAPHY.h3,
      color: colors.textPrimary,
      fontWeight: "700",
    },
    summaryCard: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      marginBottom: SPACING.lg,
      gap: SPACING.md,
      ...SHADOW,
    },
    summaryRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingBottom: SPACING.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    summaryLabel: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textSecondary,
    },
    summaryTotal: {
      ...TYPOGRAPHY.h2,
      color: colors.primary,
      fontWeight: "700",
    },
    instructionsSummary: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.sm,
      backgroundColor: `${colors.primary}08`,
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.sm,
      borderRadius: RADIUS.md,
    },
    instructionsSummaryText: {
      ...TYPOGRAPHY.caption,
      color: colors.textSecondary,
      flex: 1,
    },
    addonsSummary: {
      backgroundColor: `#4CAF5008`,
      borderRadius: RADIUS.md,
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.sm,
    },
    addonsList: {
      gap: SPACING.xs,
    },
    addonSummaryItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.sm,
    },
    addonSummaryText: {
      ...TYPOGRAPHY.caption,
      color: colors.textPrimary,
      fontWeight: "600",
    },
    addToCartButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: colors.primary,
      paddingVertical: SPACING.lg,
      paddingHorizontal: SPACING.lg,
      borderRadius: RADIUS.md,
      marginBottom: SPACING.xl,
      ...SHADOW,
    },
    addToCartButtonDisabled: {
      opacity: 0.7,
      backgroundColor: `${colors.primary}99`,
    },
    notificationContainer: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.md,
      marginHorizontal: SPACING.md,
      marginTop: SPACING.lg,
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.md,
      borderRadius: RADIUS.md,
      zIndex: 1000,
      ...SHADOW,
    },
    notificationSuccess: {
      backgroundColor: "#4CAF50",
    },
    notificationError: {
      backgroundColor: "#EF4444",
    },
    notificationText: {
      ...TYPOGRAPHY.body,
      color: colors.white,
      fontWeight: "600",
      flex: 1,
    },
    addToCartText: {
      ...TYPOGRAPHY.h3,
      color: colors.white,
      fontWeight: "700",
      flex: 1,
      textAlign: "center",
    },
    addToCartPrice: {
      ...TYPOGRAPHY.h3,
      color: colors.white,
      fontWeight: "700",
    },
  }),
);

export default function ItemCustomizationScreen({ route, navigation }: any) {
  const styles = useStyles();
  const colors = useAppColors();
  const { item, restaurantId } = route.params;

  const [selectedSize, setSelectedSize] = useState<string>("medium");
  const [addons, setAddons] = useState<Addon[]>([
    { id: "1", name: "Extra Cheese", price: 30, selected: false },
    { id: "2", name: "Extra Toppings", price: 25, selected: false },
    { id: "3", name: "Garlic Sauce", price: 15, selected: false },
    { id: "4", name: "Chili Flakes", price: 10, selected: false },
    { id: "5", name: "Herbs", price: 15, selected: false },
    { id: "6", name: "Olives", price: 20, selected: false },
  ]);
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });
  const [toastAnim] = useState(new Animated.Value(0));

  const sizes: Size[] = [
    { id: "small", name: "Small", priceModifier: -30 },
    { id: "medium", name: "Medium", priceModifier: 0 },
    { id: "large", name: "Large", priceModifier: 50 },
  ];

  const selectedSizeObj = sizes.find((s) => s.id === selectedSize)!;
  const selectedAddonsTotal = addons
    .filter((a) => a.selected)
    .reduce((sum, a) => sum + a.price, 0);

  const pricePerItem =
    item.price + selectedSizeObj.priceModifier + selectedAddonsTotal;
  const totalPrice = pricePerItem * quantity;

  const toggleAddon = (addonId: string) => {
    setAddons((prev) =>
      prev.map((addon) =>
        addon.id === addonId ? { ...addon, selected: !addon.selected } : addon,
      ),
    );
  };

  const showNotification = (type: "success" | "error", message: string) => {
    setNotification({ type, message });

    Animated.sequence([
      Animated.timing(toastAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.delay(2500),
      Animated.timing(toastAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setNotification({ type: null, message: "" });
    });
  };

  const handleAddToCart = async () => {
    setLoading(true);
    try {
      await addToCart(restaurantId, item._id, quantity);
      showNotification("success", "✓ Item added to cart successfully!");
      setTimeout(() => {
        navigation.goBack();
      }, 2000);
    } catch (err: any) {
      showNotification(
        "error",
        "Failed to add item to cart. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const incrementQuantity = () => setQuantity((q) => q + 1);
  const decrementQuantity = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  return (
    <Screen>
      {notification.type && (
        <Animated.View
          style={[
            styles.notificationContainer,
            {
              opacity: toastAnim,
              transform: [
                {
                  translateY: toastAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-100, 0],
                  }),
                },
              ],
            },
            notification.type === "success"
              ? styles.notificationSuccess
              : styles.notificationError,
          ]}
        >
          <Ionicons
            name={
              notification.type === "success"
                ? "checkmark-circle"
                : "alert-circle"
            }
            size={20}
            color={colors.white}
          />
          <Text style={styles.notificationText}>{notification.message}</Text>
        </Animated.View>
      )}

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.itemHeader}>
            <Ionicons name="restaurant" size={32} color={colors.primary} />
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemDescription}>{item.description}</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name="close-circle" size={28} color={colors.primary} />
            </TouchableOpacity>
          </View>

          <View style={styles.priceCard}>
            <View style={styles.priceRow}>
              <View>
                <Text style={styles.priceLabel}>Base Price</Text>
                <Text style={styles.priceValue}>₹{item.price}</Text>
              </View>
              {selectedSizeObj.priceModifier !== 0 && (
                <View>
                  <Text style={styles.priceLabel}>Size Adjustment</Text>
                  <Text
                    style={[
                      styles.priceValue,
                      {
                        color:
                          selectedSizeObj.priceModifier > 0
                            ? "#EF4444"
                            : "#4CAF50",
                      },
                    ]}
                  >
                    {selectedSizeObj.priceModifier > 0 ? "+" : ""}₹
                    {selectedSizeObj.priceModifier}
                  </Text>
                </View>
              )}
              {selectedAddonsTotal > 0 && (
                <View>
                  <Text style={styles.priceLabel}>Add-ons</Text>
                  <Text style={styles.priceValue}>+₹{selectedAddonsTotal}</Text>
                </View>
              )}
            </View>
            <View style={styles.totalPriceRow}>
              <Text style={styles.totalLabel}>Price Per Item</Text>
              <Text style={styles.totalPrice}>₹{pricePerItem}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="resize" size={20} color={colors.primary} />
              <Text style={styles.sectionTitle}>Select Size</Text>
            </View>

            <View style={styles.sizeContainer}>
              {sizes.map((size) => (
                <TouchableOpacity
                  key={size.id}
                  style={[
                    styles.sizeButton,
                    selectedSize === size.id && styles.sizeButtonActive,
                  ]}
                  onPress={() => setSelectedSize(size.id)}
                >
                  <Text
                    style={[
                      styles.sizeButtonText,
                      selectedSize === size.id && styles.sizeButtonTextActive,
                    ]}
                  >
                    {size.name}
                  </Text>
                  {size.priceModifier !== 0 && (
                    <Text
                      style={[
                        styles.sizePriceText,
                        selectedSize === size.id && styles.sizePriceTextActive,
                      ]}
                    >
                      {size.priceModifier > 0 ? "+" : ""}₹{size.priceModifier}
                    </Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="add-circle" size={20} color={colors.primary} />
              <Text style={styles.sectionTitle}>Add-ons</Text>
            </View>

            <View style={styles.addonsContainer}>
              {addons.map((addon) => (
                <View key={addon.id} style={styles.addonCard}>
                  <View style={styles.addonLeft}>
                    <Text style={styles.addonName}>{addon.name}</Text>
                    <Text style={styles.addonPrice}>+₹{addon.price}</Text>
                  </View>
                  <Switch
                    value={addon.selected}
                    onValueChange={() => toggleAddon(addon.id)}
                    trackColor={{
                      false: `${colors.textSecondary}30`,
                      true: `${colors.primary}60`,
                    }}
                    thumbColor={addon.selected ? colors.primary : "#f4f3f4"}
                  />
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="document-text" size={20} color={colors.primary} />
              <Text style={styles.sectionTitle}>Special Instructions</Text>
            </View>

            <TextInput
              style={styles.instructionsInput}
              placeholder="Add any special requests (e.g., less spice, no onions)"
              placeholderTextColor={colors.textSecondary}
              value={specialInstructions}
              onChangeText={setSpecialInstructions}
              multiline={true}
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="layers" size={20} color={colors.primary} />
              <Text style={styles.sectionTitle}>Quantity</Text>
            </View>

            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={decrementQuantity}
              >
                <Ionicons name="remove" size={20} color={colors.white} />
              </TouchableOpacity>

              <View style={styles.quantityDisplay}>
                <Text style={styles.quantityText}>{quantity}</Text>
              </View>

              <TouchableOpacity
                style={styles.quantityButton}
                onPress={incrementQuantity}
              >
                <Ionicons name="add" size={20} color={colors.white} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>
                {quantity} × ₹{pricePerItem}
              </Text>
              <Text style={styles.summaryTotal}>₹{totalPrice}</Text>
            </View>

            {specialInstructions.trim() && (
              <View style={styles.instructionsSummary}>
                <Ionicons
                  name="document-text"
                  size={14}
                  color={colors.primary}
                />
                <Text style={styles.instructionsSummaryText}>
                  {specialInstructions.length > 50
                    ? specialInstructions.substring(0, 50) + "..."
                    : specialInstructions}
                </Text>
              </View>
            )}

            {addons.filter((a) => a.selected).length > 0 && (
              <View style={styles.addonsSummary}>
                <View style={styles.addonsList}>
                  {addons
                    .filter((a) => a.selected)
                    .map((addon) => (
                      <View key={addon.id} style={styles.addonSummaryItem}>
                        <Ionicons
                          name="checkmark-circle"
                          size={14}
                          color={colors.primary}
                        />
                        <Text style={styles.addonSummaryText}>
                          {addon.name}
                        </Text>
                      </View>
                    ))}
                </View>
              </View>
            )}
          </View>

          <TouchableOpacity
            style={[
              styles.addToCartButton,
              loading && styles.addToCartButtonDisabled,
            ]}
            activeOpacity={0.8}
            onPress={handleAddToCart}
            disabled={loading}
          >
            {loading ? (
              <>
                <ActivityIndicator color={colors.white} size="small" />
                <Text style={styles.addToCartText}>Adding...</Text>
              </>
            ) : (
              <>
                <Ionicons name="cart" size={20} color={colors.white} />
                <Text style={styles.addToCartText}>Add to Cart</Text>
                <Text style={styles.addToCartPrice}>₹{totalPrice}</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </Screen>
  );
}
