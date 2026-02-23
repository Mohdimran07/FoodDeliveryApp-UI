import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  FlatList,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/layout/Screen";
import { SPACING, TYPOGRAPHY, RADIUS } from "../../theme";
import type { AppColors } from "../../theme";
import { SHADOW } from "../../theme/shadows";
import { getOrderById } from "../../services/orderService";
import type { Order } from "../../services/orderTypes";
import { makeStyles } from "../../utils/makeStyles";
import { useAppColors } from "../../context/ThemeContext";

const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: {
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.lg,
      flexGrow: 1,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    loadingText: {
      marginTop: SPACING.md,
      ...TYPOGRAPHY.body,
      color: colors.textSecondary,
    },
    errorContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: SPACING.md,
    },
    errorTitle: {
      ...TYPOGRAPHY.h2,
      color: colors.textPrimary,
      marginTop: SPACING.md,
    },
    errorText: {
      ...TYPOGRAPHY.body,
      color: colors.textSecondary,
      marginTop: SPACING.sm,
      textAlign: "center",
    },
    retryButton: {
      marginTop: SPACING.lg,
      paddingVertical: SPACING.md,
      paddingHorizontal: SPACING.lg,
      backgroundColor: colors.primary,
      borderRadius: RADIUS.md,
    },
    retryButtonText: {
      color: colors.white,
      ...TYPOGRAPHY.body,
      fontWeight: "600",
    },
    successContainer: { alignItems: "center", marginBottom: SPACING.xl },
    iconCircle: {
      width: 140,
      height: 140,
      borderRadius: 70,
      backgroundColor: `${colors.primary}15`,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: SPACING.md,
    },
    title: {
      ...TYPOGRAPHY.h1,
      color: colors.textPrimary,
      textAlign: "center",
      marginBottom: SPACING.sm,
    },
    subtitle: {
      ...TYPOGRAPHY.body,
      color: colors.textSecondary,
      textAlign: "center",
      marginBottom: SPACING.xl,
      fontSize: 16,
    },
    orderIdCard: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      marginBottom: SPACING.lg,
      borderLeftWidth: 4,
      borderLeftColor: colors.primary,
      ...SHADOW,
    },
    orderIdRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: SPACING.sm,
    },
    orderIdLabel: { ...TYPOGRAPHY.body, color: colors.textSecondary },
    orderIdValue: {
      ...TYPOGRAPHY.body,
      fontWeight: "700",
      color: colors.textPrimary,
    },
    orderIdTotal: {
      ...TYPOGRAPHY.h2,
      fontWeight: "700",
      color: colors.primary,
    },
    orderIdDivider: {
      height: 1,
      backgroundColor: colors.border,
      marginVertical: SPACING.sm,
    },
    statusCard: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      marginBottom: SPACING.lg,
      ...SHADOW,
    },
    sectionTitle: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
      marginBottom: SPACING.md,
    },
    statusBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.md,
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.md,
      borderRadius: RADIUS.md,
    },
    statusText: { ...TYPOGRAPHY.body, fontWeight: "600" },
    infoCard: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      marginBottom: SPACING.lg,
      ...SHADOW,
    },
    infoItem: {
      flexDirection: "row",
      alignItems: "flex-start",
      paddingVertical: SPACING.sm,
    },
    infoIconContainer: {
      width: 48,
      height: 48,
      borderRadius: RADIUS.md,
      backgroundColor: `${colors.primary}15`,
      justifyContent: "center",
      alignItems: "center",
      marginRight: SPACING.md,
    },
    infoContent: { flex: 1 },
    infoLabel: {
      ...TYPOGRAPHY.caption,
      color: colors.textSecondary,
      marginBottom: SPACING.xs,
    },
    infoValue: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
    },
    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginVertical: SPACING.md,
    },
    itemsCard: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      marginBottom: SPACING.lg,
      ...SHADOW,
    },
    orderItemRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: SPACING.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    orderItemInfo: { flex: 1 },
    orderItemName: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
      marginBottom: SPACING.xs,
    },
    orderItemQuantity: { ...TYPOGRAPHY.caption, color: colors.textSecondary },
    orderItemPrice: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.primary,
    },
    priceCard: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      marginBottom: SPACING.lg,
      ...SHADOW,
    },
    priceRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: SPACING.md,
    },
    priceLabel: { ...TYPOGRAPHY.body, color: colors.textSecondary },
    priceValue: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
    },
    priceDivider: {
      height: 1,
      backgroundColor: colors.border,
      marginVertical: SPACING.md,
    },
    totalLabel: { ...TYPOGRAPHY.h2, color: colors.textPrimary },
    totalPrice: { ...TYPOGRAPHY.h2, fontWeight: "700", color: colors.primary },
    notesCard: {
      backgroundColor: `#FFC10715`,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      marginBottom: SPACING.lg,
      borderLeftWidth: 4,
      borderLeftColor: "#FFC107",
    },
    notesHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.sm,
      marginBottom: SPACING.md,
    },
    notesTitle: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
    },
    notesText: {
      ...TYPOGRAPHY.caption,
      color: colors.textSecondary,
      lineHeight: 18,
    },
    tipsCard: {
      backgroundColor: `${colors.primary}08`,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      marginBottom: SPACING.lg,
      borderLeftWidth: 4,
      borderLeftColor: colors.primary,
    },
    tipsHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.sm,
      marginBottom: SPACING.md,
    },
    tipsTitle: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
    },
    tipsText: {
      ...TYPOGRAPHY.caption,
      color: colors.textSecondary,
      marginBottom: SPACING.sm,
      lineHeight: 18,
    },
    primaryButton: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: SPACING.md,
      backgroundColor: colors.primary,
      paddingVertical: SPACING.lg,
      borderRadius: RADIUS.md,
      marginBottom: SPACING.md,
      ...SHADOW,
    },
    primaryButtonText: { color: colors.white, fontSize: 16, fontWeight: "700" },
    secondaryButton: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: SPACING.md,
      backgroundColor: colors.card,
      paddingVertical: SPACING.lg,
      borderRadius: RADIUS.md,
      borderWidth: 2,
      borderColor: colors.primary,
      marginBottom: SPACING.xl,
      ...SHADOW,
    },
    secondaryButtonText: {
      color: colors.primary,
      fontSize: 16,
      fontWeight: "700",
    },
  }),
);

export default function OrderSuccessScreen({ route, navigation }: any) {
  const styles = useStyles();
  const colors = useAppColors();
  const { orderId, total } = route.params || {};

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [scaleAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    fetchOrderDetails();
    triggerSuccessAnimation();
  }, []);

  const triggerSuccessAnimation = () => {
    Animated.sequence([
      Animated.delay(200),
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        speed: 8,
      }),
    ]).start();
  };

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      if (orderId) {
        const response = await getOrderById(orderId);
        if (response?.order) setOrder(response.order);
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to fetch order details");
    } finally {
      setLoading(false);
    }
  };

  const getOrderStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "#2196F3";
      case "Preparing":
        return "#FF9800";
      case "Ready":
        return "#8BC34A";
      case "Out for Delivery":
        return "#2196F3";
      case "Delivered":
        return "#4CAF50";
      default:
        return colors.primary;
    }
  };

  const getOrderStatusIcon = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "checkmark-circle";
      case "Preparing":
        return "timer-outline";
      case "Ready":
        return "checkmark-done";
      case "Out for Delivery":
        return "car-outline";
      case "Delivered":
        return "checkmark-done";
      default:
        return "time-outline";
    }
  };

  if (loading) {
    return (
      <Screen>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>Processing your order...</Text>
        </View>
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={64} color="#FF6B6B" />
          <Text style={styles.errorTitle}>Something went wrong</Text>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={fetchOrderDetails}
          >
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.successContainer,
            { transform: [{ scale: scaleAnim }] },
          ]}
        >
          <View style={styles.iconCircle}>
            <Ionicons
              name="checkmark-circle"
              size={120}
              color={colors.primary}
            />
          </View>
        </Animated.View>

        <Text style={styles.title}>Order Confirmed!</Text>
        <Text style={styles.subtitle}>
          Your delicious meal is being prepared 🍔
        </Text>

        <View style={styles.orderIdCard}>
          <View style={styles.orderIdRow}>
            <Text style={styles.orderIdLabel}>Order ID</Text>
            <Text style={styles.orderIdValue}>{order?.orderId || orderId}</Text>
          </View>
          <View style={styles.orderIdDivider} />
          <View style={styles.orderIdRow}>
            <Text style={styles.orderIdLabel}>Order Total</Text>
            <Text style={styles.orderIdTotal}>
              ₹{(order?.total || total)?.toFixed(2)}
            </Text>
          </View>
        </View>

        {order && (
          <View style={styles.statusCard}>
            <Text style={styles.sectionTitle}>Order Status</Text>
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor: `${getOrderStatusColor(order.orderStatus)}15`,
                },
              ]}
            >
              <Ionicons
                name={getOrderStatusIcon(order.orderStatus) as any}
                size={20}
                color={getOrderStatusColor(order.orderStatus)}
              />
              <Text
                style={[
                  styles.statusText,
                  { color: getOrderStatusColor(order.orderStatus) },
                ]}
              >
                {order.orderStatus}
              </Text>
            </View>
          </View>
        )}

        <View style={styles.infoCard}>
          <View style={styles.infoItem}>
            <View style={styles.infoIconContainer}>
              <Ionicons name="time-outline" size={24} color={colors.primary} />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Estimated Delivery</Text>
              <Text style={styles.infoValue}>
                {order?.deliveryTime?.estimatedTime || 35} minutes
              </Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoItem}>
            <View style={styles.infoIconContainer}>
              <Ionicons
                name="location-outline"
                size={24}
                color={colors.primary}
              />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Delivery Address</Text>
              <Text style={styles.infoValue} numberOfLines={2}>
                {order?.deliveryAddress?.type} -{" "}
                {order?.deliveryAddress?.address}
              </Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoItem}>
            <View style={styles.infoIconContainer}>
              <Ionicons
                name={
                  (order?.paymentMethod?.type === "card"
                    ? "card-outline"
                    : order?.paymentMethod?.type === "upi"
                      ? "phone-portrait-outline"
                      : "wallet-outline") as any
                }
                size={24}
                color={colors.primary}
              />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Payment Method</Text>
              <Text style={styles.infoValue}>
                {order?.paymentMethod?.name} ({order?.paymentStatus})
              </Text>
            </View>
          </View>
        </View>

        {order && order.items && order.items.length > 0 && (
          <View style={styles.itemsCard}>
            <Text style={styles.sectionTitle}>
              Order Items ({order.items.length})
            </Text>
            {order.items.map((item, index) => (
              <View key={index} style={styles.orderItemRow}>
                <View style={styles.orderItemInfo}>
                  <Text style={styles.orderItemName} numberOfLines={1}>
                    {item.menuItemId}
                  </Text>
                  <Text style={styles.orderItemQuantity}>
                    Qty: {item.quantity}
                  </Text>
                </View>
                <Text style={styles.orderItemPrice}>
                  ₹{(item.subtotal || item.price * item.quantity).toFixed(2)}
                </Text>
              </View>
            ))}
          </View>
        )}

        {order && (
          <View style={styles.priceCard}>
            <Text style={styles.sectionTitle}>Price Breakdown</Text>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Subtotal</Text>
              <Text style={styles.priceValue}>
                ₹{order.subtotal?.toFixed(2)}
              </Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Delivery Fee</Text>
              <Text style={styles.priceValue}>
                ₹{order.deliveryFee?.toFixed(2)}
              </Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Taxes & Charges</Text>
              <Text style={styles.priceValue}>₹{order.tax?.toFixed(2)}</Text>
            </View>
            {order.discount > 0 && (
              <View style={styles.priceRow}>
                <Text style={[styles.priceLabel, { color: "#4CAF50" }]}>
                  Discount
                </Text>
                <Text style={[styles.priceValue, { color: "#4CAF50" }]}>
                  -₹{order.discount?.toFixed(2)}
                </Text>
              </View>
            )}
            <View style={styles.priceDivider} />
            <View style={styles.priceRow}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalPrice}>₹{order.total?.toFixed(2)}</Text>
            </View>
          </View>
        )}

        {order?.specialInstructions && (
          <View style={styles.notesCard}>
            <View style={styles.notesHeader}>
              <Ionicons name="document-text" size={20} color={colors.primary} />
              <Text style={styles.notesTitle}>Special Instructions</Text>
            </View>
            <Text style={styles.notesText}>{order.specialInstructions}</Text>
          </View>
        )}

        <View style={styles.tipsCard}>
          <View style={styles.tipsHeader}>
            <Ionicons name="bulb-outline" size={20} color={colors.primary} />
            <Text style={styles.tipsTitle}>Tips</Text>
          </View>
          <Text style={styles.tipsText}>
            • Track your order in real-time for updates
          </Text>
          <Text style={styles.tipsText}>
            • You can rate your experience after delivery
          </Text>
          <Text style={styles.tipsText}>
            • Contact support if you face any issues
          </Text>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate("OrderTracking", { orderId })}
          activeOpacity={0.8}
        >
          <Ionicons name="pin" size={20} color={colors.white} />
          <Text style={styles.primaryButtonText}>Track Order</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.popToTop()}
          activeOpacity={0.8}
        >
          <Text style={styles.secondaryButtonText}>Back to Home</Text>
          <Ionicons name="arrow-forward" size={20} color={colors.primary} />
        </TouchableOpacity>
      </ScrollView>
    </Screen>
  );
}
