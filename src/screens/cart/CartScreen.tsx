import React, { useEffect } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Text,
  Alert,
  Image,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/layout/Screen";
import { PullToRefresh } from "../../components/PullToRefresh";
import { RADIUS, SPACING, TYPOGRAPHY } from "../../theme";
import type { AppColors } from "../../theme";
import { SHADOW } from "../../theme/shadows";
import { useCartStore } from "../../store/cartStore";
import { makeStyles } from "../../utils/makeStyles";
import { useAppColors } from "../../context/ThemeContext";
import {
  getCart,
  updateCartItem,
  removeFromCart,
} from "../../services/cartService";

// ─── Theme-aware styles ───────────────────────────────────────
const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { paddingHorizontal: SPACING.sm },
    header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.lg, marginBottom: SPACING.lg },
    title: { fontSize: 26, fontWeight: "700", color: colors.textPrimary, marginBottom: SPACING.xs },
    subtitle: { fontSize: 16, fontWeight: "500", color: colors.textSecondary },
    clearButton: { width: 44, height: 44, borderRadius: RADIUS.md, backgroundColor: "#EF4444", justifyContent: "center", alignItems: "center", ...SHADOW },
    emptyContainer: { flex: 1, minHeight: 500, alignItems: "center", justifyContent: "center", paddingVertical: SPACING.xl },
    emptyIconContainer: { width: 100, height: 100, borderRadius: 50, backgroundColor: `${colors.primary}15`, justifyContent: "center", alignItems: "center", marginBottom: SPACING.lg },
    emptyText: { fontSize: 20, fontWeight: "600", color: colors.textPrimary, marginBottom: SPACING.sm, textAlign: "center" },
    emptySubtext: { fontSize: 16, fontWeight: "500", color: colors.textSecondary, marginBottom: SPACING.lg, textAlign: "center" },
    exploreButton: { flexDirection: "row", alignItems: "center", gap: SPACING.md, backgroundColor: colors.primary, paddingVertical: SPACING.md, paddingHorizontal: SPACING.lg, borderRadius: RADIUS.md, ...SHADOW },
    exploreText: { color: colors.white, fontSize: 16, fontWeight: "600" },
    restaurantCartCard: { backgroundColor: colors.card, borderRadius: RADIUS.md, overflow: "hidden", marginBottom: SPACING.md, ...SHADOW },
    restaurantHeader: { flexDirection: "row", padding: SPACING.md, borderBottomWidth: 1, borderBottomColor: colors.border },
    restaurantImage: { width: 60, height: 60, borderRadius: RADIUS.sm, marginRight: SPACING.md },
    restaurantInfo: { flex: 1, justifyContent: "center" },
    restaurantName: { ...TYPOGRAPHY.body, fontWeight: "700", color: colors.textPrimary, marginBottom: SPACING.xs },
    restaurantMeta: { flexDirection: "row", alignItems: "center", gap: SPACING.xs },
    rating: { fontSize: TYPOGRAPHY.caption.fontSize, fontWeight: "400", color: colors.textSecondary },
    restaurantItems: { padding: SPACING.md, borderBottomWidth: 1, borderBottomColor: colors.border },
    modernItemCard: { backgroundColor: `${colors.primary}08`, borderRadius: RADIUS.md, padding: SPACING.md, marginBottom: SPACING.sm, borderWidth: 1, borderColor: `${colors.primary}15` },
    modernItemTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: SPACING.sm },
    modernItemName: { fontSize: 16, fontWeight: "600", color: colors.textPrimary },
    modernItemPrice: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
    modernItemBottom: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    modernQuantityWrapper: { flexDirection: "row", alignItems: "center", backgroundColor: colors.card, borderRadius: RADIUS.sm, padding: 2, borderWidth: 1, borderColor: colors.border },
    modernQtyBtn: { width: 28, height: 28, justifyContent: "center", alignItems: "center" },
    modernQtyText: { marginHorizontal: SPACING.md, fontSize: 14, fontWeight: "600", color: colors.textPrimary },
    modernItemTotal: { fontSize: 15, fontWeight: "700", color: colors.primary },
    noItems: { textAlign: "center", color: colors.textMuted, padding: SPACING.md },
    restaurantSummary: { padding: SPACING.md, backgroundColor: `${colors.background}50` },
    summaryRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: SPACING.sm },
    summaryLabel: { fontSize: 14, color: colors.textSecondary },
    summaryValue: { fontSize: 14, fontWeight: "600", color: colors.textPrimary },
    divider: { height: 1, backgroundColor: colors.border, marginVertical: SPACING.sm },
    totalLabel: { fontSize: 16, fontWeight: "700", color: colors.textPrimary },
    totalPrice: { fontSize: 18, fontWeight: "800", color: colors.primary },
    overallSummaryCard: { backgroundColor: colors.card, borderRadius: RADIUS.md, padding: SPACING.lg, marginTop: SPACING.md, marginBottom: SPACING.lg, ...SHADOW },
    overallSummaryTitle: { fontSize: 18, fontWeight: "700", color: colors.textPrimary, marginBottom: SPACING.md },
    grandTotal: { fontSize: 22, fontWeight: "800", color: colors.primary },
    checkoutBtn: { flexDirection: "row", justifyContent: "center", alignItems: "center", gap: SPACING.md, backgroundColor: colors.primary, paddingVertical: SPACING.lg, borderRadius: RADIUS.md, marginBottom: SPACING.xl, ...SHADOW },
    checkoutText: { color: colors.white, fontSize: 16, fontWeight: "700" },
    loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  })
);

export default function CartScreen({ navigation }: any) {
  const styles = useStyles();
  const colors = useAppColors();
  const clearCart = useCartStore((state) => state.clearCart);

  const [carts, setCarts] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [updatingItem, setUpdatingItem] = React.useState<string | null>(null);
  const [totalSubtotal, setTotalSubtotal] = React.useState(0);
  const [totalTax, setTotalTax] = React.useState(0);
  const [totalDeliveryFee, setTotalDeliveryFee] = React.useState(0);
  const [totalAmount, setTotalAmount] = React.useState(0);

  const handleRefresh = async () => {
    setLoading(true);
    try {
      const response = await getCart();
      if (response && response.data && response.data.cart && Array.isArray(response.data.cart)) {
        const cartsData = response.data.cart;
        setCarts(cartsData);

        let subtotal = 0;
        let tax = 0;
        let deliveryFee = 0;

        cartsData.forEach((cart: any) => {
          subtotal += cart.subtotal || 0;
          tax += cart.tax || 0;
          deliveryFee += cart.deliveryFee || 0;
        });

        setTotalSubtotal(subtotal);
        setTotalTax(tax);
        setTotalDeliveryFee(deliveryFee);
        setTotalAmount(subtotal + tax + deliveryFee);
      } else {
        setCarts([]);
        setTotalSubtotal(0);
        setTotalTax(0);
        setTotalDeliveryFee(0);
        setTotalAmount(0);
      }
    } catch (error) {
      console.error("Failed to fetch cart items:", error);
      Alert.alert("Error", "Failed to fetch cart data");
    } finally {
      setLoading(false);
    }
  };

  const handleClearCart = () => {
    Alert.alert("Clear Cart", "Are you sure you want to remove all items from your cart?", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", onPress: () => clearCart(), style: "destructive" },
    ]);
  };

  const handleQuantityChange = async (Item: any, menuItemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(Item, Item.menuItemId?._id || menuItemId);
      return;
    }

    setUpdatingItem(menuItemId);
    try {
      await updateCartItem(Item.menuItemId.restaurantId, menuItemId, newQuantity);
      setTimeout(() => {
        handleRefresh();
        setUpdatingItem(null);
      }, 300);
    } catch (error) {
      Alert.alert("Error", "Failed to update item quantity");
      setUpdatingItem(null);
    }
  };

  const handleRemoveItem = async (Item: any, menuItemId: string) => {
    setUpdatingItem(menuItemId);
    try {
      await removeFromCart(Item.menuItemId.restaurantId, menuItemId);
      setTimeout(() => {
        handleRefresh();
        setUpdatingItem(null);
      }, 300);
    } catch (error) {
      Alert.alert("Error", "Failed to remove item");
      setUpdatingItem(null);
    }
  };

  useEffect(() => {
    handleRefresh();
  }, []);

  return (
    <Screen>
      <PullToRefresh onRefresh={handleRefresh}>
        <View style={styles.content}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Your Cart</Text>
              <Text style={styles.subtitle}>
                {carts.length} {carts.length === 1 ? "restaurant" : "restaurants"}
              </Text>
            </View>

            {carts.length > 0 && (
              <TouchableOpacity style={styles.clearButton} onPress={handleClearCart}>
                <Ionicons name="trash" size={18} color={colors.white} />
              </TouchableOpacity>
            )}
          </View>

          {carts.length === 0 ? (
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIconContainer}>
                <Ionicons name="cart-outline" size={64} color={colors.textMuted} />
              </View>
              <Text style={styles.emptyText}>Your cart is empty</Text>
              <Text style={styles.emptySubtext}>Start adding items from restaurants</Text>
              <TouchableOpacity style={styles.exploreButton} onPress={() => navigation.navigate("Home")}>
                <Ionicons name="arrow-back" size={18} color={colors.white} />
                <Text style={styles.exploreText}>Continue Browsing</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <FlatList
                data={carts}
                keyExtractor={(item) => item._id}
                scrollEnabled={false}
                renderItem={({ item: cart }) => (
                  <View style={styles.restaurantCartCard}>
                    <View style={styles.restaurantHeader}>
                      {cart.restaurantId?.image && (
                        <Image source={{ uri: cart.restaurantId.image }} style={styles.restaurantImage as any} />
                      )}
                      <View style={styles.restaurantInfo}>
                        <Text style={styles.restaurantName}>{cart.restaurantId?.name || "Restaurant"}</Text>
                        <View style={styles.restaurantMeta}>
                          <Ionicons name="star" size={14} color={colors.warning} />
                          <Text style={styles.rating}>
                            {cart.restaurantId?.rating || "4.5"} • {cart.restaurantId?.cuisine || "Multi-cuisine"}
                          </Text>
                        </View>
                      </View>
                    </View>

                    <View style={styles.restaurantItems}>
                      {cart.items && cart.items.length > 0 ? (
                        cart.items.map((item: any) => (
                          <View key={item._id} style={styles.modernItemCard}>
                            <View style={styles.modernItemTop}>
                              <View style={{ flex: 1 }}>
                                <Text style={styles.modernItemName} numberOfLines={1}>
                                  {item.menuItemId?.name || item.name || "Item"}
                                </Text>
                                <Text style={styles.modernItemPrice}>₹{item.price?.toFixed(2) || "0.00"} each</Text>
                              </View>
                              <TouchableOpacity onPress={() => handleRemoveItem(item, item.menuItemId?._id || item._id)}>
                                <Ionicons name="close-circle" size={22} color="#EF4444" />
                              </TouchableOpacity>
                            </View>

                            <View style={styles.modernItemBottom}>
                              {updatingItem === item._id ? (
                                <ActivityIndicator color={colors.primary} size="small" />
                              ) : (
                                <>
                                  <View style={styles.modernQuantityWrapper}>
                                    <TouchableOpacity
                                      style={styles.modernQtyBtn}
                                      onPress={() => handleQuantityChange(item, item._id, item.quantity - 1)}
                                    >
                                      <Ionicons name="remove" size={16} color={colors.primary} />
                                    </TouchableOpacity>
                                    <Text style={styles.modernQtyText}>{item.quantity}</Text>
                                    <TouchableOpacity
                                      style={styles.modernQtyBtn}
                                      onPress={() => handleQuantityChange(item, item._id, item.quantity + 1)}
                                    >
                                      <Ionicons name="add" size={16} color={colors.primary} />
                                    </TouchableOpacity>
                                  </View>
                                  <Text style={styles.modernItemTotal}>₹{(item.price * item.quantity).toFixed(2)}</Text>
                                </>
                              )}
                            </View>
                          </View>
                        ))
                      ) : (
                        <Text style={styles.noItems}>No items in this cart</Text>
                      )}
                    </View>

                    <View style={styles.restaurantSummary}>
                      <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Subtotal</Text>
                        <Text style={styles.summaryValue}>₹{cart.subtotal?.toFixed(2) || "0.00"}</Text>
                      </View>
                      <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Delivery</Text>
                        <Text style={styles.summaryValue}>₹{cart.deliveryFee?.toFixed(2) || "0.00"}</Text>
                      </View>
                      <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Tax</Text>
                        <Text style={styles.summaryValue}>₹{cart.tax?.toFixed(2) || "0.00"}</Text>
                      </View>
                      <View style={styles.divider} />
                      <View style={styles.summaryRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalPrice}>₹{cart.total?.toFixed(2) || "0.00"}</Text>
                      </View>
                    </View>
                  </View>
                )}
                contentContainerStyle={{ gap: SPACING.md }}
                showsVerticalScrollIndicator={false}
              />

              <View style={styles.overallSummaryCard}>
                <Text style={styles.overallSummaryTitle}>Order Summary</Text>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Subtotal</Text>
                  <Text style={styles.summaryValue}>₹{totalSubtotal.toFixed(2)}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Total Delivery</Text>
                  <Text style={styles.summaryValue}>₹{totalDeliveryFee.toFixed(2)}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Total Tax</Text>
                  <Text style={styles.summaryValue}>₹{totalTax.toFixed(2)}</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.summaryRow}>
                  <Text style={styles.totalLabel}>Grand Total</Text>
                  <Text style={styles.grandTotal}>₹{totalAmount.toFixed(2)}</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.checkoutBtn}
                onPress={() => navigation.navigate("Checkout")}
                activeOpacity={0.8}
              >
                <Text style={styles.checkoutText}>Proceed to Checkout</Text>
                <Ionicons name="arrow-forward" size={20} color={colors.white} />
              </TouchableOpacity>
            </>
          )}
        </View>
      </PullToRefresh>
    </Screen>
  );
}
