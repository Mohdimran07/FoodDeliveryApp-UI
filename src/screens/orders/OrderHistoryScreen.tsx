import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS, SHADOW } from "../../theme";
import Screen from "../../components/layout/Screen";
import { PullToRefresh } from "../../components/PullToRefresh";

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  emoji: string;
}

interface Order {
  id: string;
  date: string;
  time: string;
  restaurantName: string;
  totalAmount: number;
  items: OrderItem[];
  status: "delivered" | "cancelled";
  deliveryTime: string;
  itemCount: number;
}

const MOCK_ORDERS: Order[] = [
  {
    id: "ORD001",
    date: "Feb 8, 2026",
    time: "7:30 PM",
    restaurantName: "Spicy Hub",
    totalAmount: 599,
    status: "delivered",
    deliveryTime: "45 mins",
    itemCount: 3,
    items: [
      {
        id: "1",
        name: "Margherita Pizza",
        quantity: 1,
        price: 199,
        emoji: "🍕",
      },
      {
        id: "2",
        name: "Cheese Burst Pizza",
        quantity: 1,
        price: 299,
        emoji: "🧀",
      },
      {
        id: "3",
        name: "Coke 250ml",
        quantity: 1,
        price: 101,
        emoji: "🥤",
      },
    ],
  },
  {
    id: "ORD002",
    date: "Feb 5, 2026",
    time: "1:15 PM",
    restaurantName: "Taj Cuisine",
    totalAmount: 849,
    status: "delivered",
    deliveryTime: "55 mins",
    itemCount: 2,
    items: [
      {
        id: "4",
        name: "Hyderabadi Biryani",
        quantity: 2,
        price: 849,
        emoji: "🍛",
      },
    ],
  },
  {
    id: "ORD003",
    date: "Feb 2, 2026",
    time: "8:00 PM",
    restaurantName: "Burger House",
    totalAmount: 450,
    status: "delivered",
    deliveryTime: "35 mins",
    itemCount: 2,
    items: [
      {
        id: "5",
        name: "Deluxe Burger",
        quantity: 1,
        price: 250,
        emoji: "🍔",
      },
      {
        id: "6",
        name: "Fries",
        quantity: 1,
        price: 100,
        emoji: "🍟",
      },
    ],
  },
  {
    id: "ORD004",
    date: "Jan 28, 2026",
    time: "12:45 PM",
    restaurantName: "Pizza Palace",
    totalAmount: 399,
    status: "cancelled",
    deliveryTime: "—",
    itemCount: 1,
    items: [
      {
        id: "7",
        name: "Farmhouse Pizza",
        quantity: 1,
        price: 249,
        emoji: "🌽",
      },
    ],
  },
];

export default function OrderHistoryScreen({ navigation }: any) {
  const [filterStatus, setFilterStatus] = useState<"all" | "delivered" | "cancelled">("all");

  const filteredOrders =
    filterStatus === "all"
      ? MOCK_ORDERS
      : MOCK_ORDERS.filter((order) => order.status === filterStatus);

  const getStatusColor = (status: string) => {
    return status === "delivered" ? "#4CAF50" : "#EF4444";
  };

  const getStatusIcon = (status: string) => {
    return status === "delivered" ? "checkmark-circle" : "close-circle";
  };

  const OrderCard = ({ order }: { order: Order }) => (
    <TouchableOpacity
      style={styles.orderCard}
      activeOpacity={0.7}
      onPress={() => navigation.navigate("OrderDetails", { order })}
    >
      {/* Header */}
      <View style={styles.cardHeader}>
        <View style={styles.restaurantInfo}>
          <Text style={styles.restaurantName}>{order.restaurantName}</Text>
          <Text style={styles.orderMeta}>
            {order.date} at {order.time}
          </Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor: `${getStatusColor(order.status)}20`,
            },
          ]}
        >
          <Ionicons
            name={getStatusIcon(order.status) as any}
            size={16}
            color={getStatusColor(order.status)}
          />
          <Text
            style={[
              styles.statusText,
              { color: getStatusColor(order.status) },
            ]}
          >
            {order.status === "delivered" ? "Delivered" : "Cancelled"}
          </Text>
        </View>
      </View>

      {/* Items Preview */}
      <View style={styles.itemsPreview}>
        <View style={styles.itemsList}>
          {order.items.slice(0, 2).map((item) => (
            <View key={item.id} style={styles.itemPreview}>
              <Text style={styles.itemEmoji}>{item.emoji}</Text>
              <View style={styles.itemPreviewText}>
                <Text style={styles.itemName}>{item.name}</Text>
                {item.quantity > 1 && (
                  <Text style={styles.itemQty}>x{item.quantity}</Text>
                )}
              </View>
            </View>
          ))}
          {order.itemCount > 2 && (
            <Text style={styles.moreItems}>+{order.itemCount - 2} more</Text>
          )}
        </View>
      </View>

      {/* Footer */}
      <View style={styles.cardFooter}>
        <View>
          <Text style={styles.amountLabel}>Total Amount</Text>
          <Text style={styles.amount}>₹{order.totalAmount}</Text>
        </View>
        <View style={styles.footerRight}>
          {order.status === "delivered" && (
            <TouchableOpacity style={styles.reorderButton}>
              <Ionicons name="repeat" size={16} color={COLORS.primary} />
              <Text style={styles.reorderText}>Reorder</Text>
            </TouchableOpacity>
          )}
          <Ionicons
            name="chevron-forward"
            size={20}
            color={COLORS.textSecondary}
          />
        </View>
      </View>
    </TouchableOpacity>
  );

  const handleRefresh = async () => {
    // Reload order history
    // In a real app, you would fetch fresh order data from your API
    console.log("Refreshing order history...");
  };

  return (
    <Screen>
      <PullToRefresh onRefresh={handleRefresh} style={styles.container}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Order History</Text>
            <Text style={styles.subtitle}>
              {filteredOrders.length} {filteredOrders.length === 1 ? "order" : "orders"}
            </Text>
          </View>

          {/* Filter Tabs */}
          <View style={styles.filterTabs}>
            {["all", "delivered", "cancelled"].map((status) => (
              <TouchableOpacity
                key={status}
                style={[
                  styles.filterTab,
                  filterStatus === status && styles.filterTabActive,
                ]}
                onPress={() =>
                  setFilterStatus(status as "all" | "delivered" | "cancelled")
                }
              >
                <Text
                  style={[
                    styles.filterTabText,
                    filterStatus === status && styles.filterTabTextActive,
                  ]}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Orders List */}
          {filteredOrders.length > 0 ? (
            <FlatList
              data={filteredOrders}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              contentContainerStyle={styles.listContent}
              renderItem={({ item }) => <OrderCard order={item} />}
            />
          ) : (
            <View style={styles.emptyState}>
              <Ionicons
                name="document-outline"
                size={64}
                color={COLORS.textSecondary}
                style={{ marginBottom: SPACING.lg }}
              />
              <Text style={styles.emptyTitle}>No Orders Found</Text>
              <Text style={styles.emptySubtitle}>
                {filterStatus === "cancelled"
                  ? "You have no cancelled orders"
                  : "You haven't placed any orders yet"}
              </Text>
            </View>
          )}
        </View>
      </PullToRefresh>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
  },

  header: {
    marginBottom: SPACING.lg,
  },

  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },

  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },

  filterTabs: {
    flexDirection: "row",
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },

  filterTab: {
    flex: 1,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
  },

  filterTabActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  filterTabText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    fontWeight: "600",
  },

  filterTabTextActive: {
    color: COLORS.white,
  },

  listContent: {
    gap: SPACING.md,
    paddingBottom: SPACING.xl,
  },

  orderCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    ...SHADOW,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: SPACING.md,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  restaurantInfo: {
    flex: 1,
  },

  restaurantName: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },

  orderMeta: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.sm,
  },

  statusText: {
    ...TYPOGRAPHY.caption,
    fontWeight: "600",
  },

  itemsPreview: {
    marginBottom: SPACING.md,
  },

  itemsList: {
    gap: SPACING.sm,
  },

  itemPreview: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },

  itemEmoji: {
    fontSize: 24,
  },

  itemPreviewText: {
    flex: 1,
  },

  itemName: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    fontWeight: "500",
  },

  itemQty: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },

  moreItems: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
    fontWeight: "600",
    marginTop: SPACING.xs,
  },

  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  amountLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },

  amount: {
    ...TYPOGRAPHY.h3,
    color: COLORS.primary,
    fontWeight: "700",
  },

  footerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },

  reorderButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    backgroundColor: `${COLORS.primary}15`,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.sm,
  },

  reorderText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
    fontWeight: "600",
  },

  emptyState: {
    flex: 1,
    minHeight: 400,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: SPACING.xl,
  },

  emptyTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    textAlign: "center",
  },

  emptySubtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: "center",
  },
});
