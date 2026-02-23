import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/layout/Screen";
import { PullToRefresh } from "../../components/PullToRefresh";
import { RADIUS, SPACING, TYPOGRAPHY } from "../../theme";
import { SHADOW } from "../../theme/shadows";
import type { AppColors } from "../../theme";
import { useNavigation } from "@react-navigation/native";
import { getUserOrders } from "../../services/orderService";
import { makeStyles } from "../../utils/makeStyles";
import { useAppColors } from "../../context/ThemeContext";

const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    content: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.lg },
    header: { marginBottom: SPACING.xl },
    title: { fontSize: 26, fontWeight: "700", color: colors.textPrimary },
    subtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },
    cardWrapper: { marginBottom: SPACING.lg },
    card: {
      backgroundColor: colors.card,
      borderRadius: 18,
      padding: SPACING.lg,
      ...SHADOW,
    },
    topRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    leftSection: { flex: 1 },
    orderId: { fontSize: 16, fontWeight: "600", color: colors.textPrimary },
    date: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
    statusPill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 50 },
    statusText: { fontSize: 12, fontWeight: "600" },
    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginVertical: SPACING.lg,
    },
    bottomRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    total: { fontSize: 18, fontWeight: "700", color: colors.primary },
    trackButton: { flexDirection: "row", alignItems: "center", gap: 6 },
    trackText: { fontSize: 14, fontWeight: "600", color: colors.primary },
    emptyContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      marginTop: 50,
    },
    emptyText: { color: colors.textMuted, marginTop: SPACING.md },
  }),
);

const OrdersScreen = () => {
  const styles = useStyles();
  const colors = useAppColors();
  const navigation = useNavigation<any>();

  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await getUserOrders();
      if (response?.orders) {
        setOrders(response.orders);
      }
    } catch (err) {
      console.log("Orders fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    await fetchOrders();
  };

  const onOrderPress = (order: any) => {
    if (
      order.orderStatus !== "Delivered" &&
      order.orderStatus !== "Cancelled"
    ) {
      navigation.navigate("OrderTracking", { orderId: order._id });
    }
  };

  if (loading) {
    return (
      <Screen>
        <View style={{ flex: 1, justifyContent: "center" }}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <PullToRefresh onRefresh={handleRefresh}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>My Orders</Text>
            <Text style={styles.subtitle}>Track and manage your orders</Text>
          </View>

          <FlatList
            data={orders}
            keyExtractor={(item) => item._id}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: SPACING.lg }}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Ionicons
                  name="receipt-outline"
                  size={64}
                  color={colors.textMuted}
                />
                <Text style={styles.emptyText}>No orders yet</Text>
              </View>
            }
            renderItem={({ item }) => {
              const statusColor =
                item.orderStatus === "Delivered"
                  ? "#16A34A"
                  : item.orderStatus === "Cancelled"
                    ? "#DC2626"
                    : item.orderStatus === "Out for Delivery"
                      ? colors.primary
                      : "#F59E0B";

              return (
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => onOrderPress(item)}
                  style={styles.cardWrapper}
                >
                  <View style={styles.card}>
                    <View style={styles.topRow}>
                      <View style={styles.leftSection}>
                        <Text style={styles.orderId}>
                          {item.orderId || "N/A"}
                        </Text>
                        <Text style={styles.date}>
                          {new Date(item.createdAt).toDateString()}
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.statusPill,
                          { backgroundColor: `${statusColor}15` },
                        ]}
                      >
                        <Text
                          style={[styles.statusText, { color: statusColor }]}
                        >
                          {item.orderStatus}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.bottomRow}>
                      <Text style={styles.total}>₹{item.total.toFixed(2)}</Text>
                      {item.orderStatus !== "Delivered" &&
                        item.orderStatus !== "Cancelled" && (
                          <View style={styles.trackButton}>
                            <Text style={styles.trackText}>Track</Text>
                            <Ionicons
                              name="arrow-forward"
                              size={14}
                              color={colors.primary}
                            />
                          </View>
                        )}
                    </View>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </PullToRefresh>
    </Screen>
  );
};

export default OrdersScreen;
