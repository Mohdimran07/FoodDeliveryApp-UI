import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Share,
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

interface TimelineEvent {
  title: string;
  description: string;
  time: string;
  icon: string;
  color: string;
  completed: boolean;
}

export default function OrderDetailsScreen({ route, navigation }: any) {
  const { order } = route.params as { order: Order };
  const [showTimeline, setShowTimeline] = useState(true);

  const timelineEvents: TimelineEvent[] = [
    {
      title: "Order Placed",
      description: "Your order has been confirmed",
      time: order.time,
      icon: "checkmark-circle",
      color: "#4CAF50",
      completed: true,
    },
    {
      title: "Restaurant Confirmed",
      description: "Restaurant is preparing your order",
      time: "7:35 PM",
      icon: "hourglass",
      color: "#2196F3",
      completed: order.status === "delivered",
    },
    {
      title: "Order Dispatched",
      description: "Your order is on the way",
      time: order.status === "delivered" ? "8:00 PM" : "—",
      icon: "bicycle",
      color: "#FF9800",
      completed: order.status === "delivered",
    },
    {
      title:
        order.status === "delivered"
          ? "Order Delivered"
          : "Order Cancelled",
      description:
        order.status === "delivered"
          ? "Order has been delivered"
          : "Order was cancelled",
      time: order.status === "delivered" ? "8:15 PM" : order.time,
      icon:
        order.status === "delivered" ? "checkmark-done-circle" : "close-circle",
      color: order.status === "delivered" ? "#4CAF50" : "#EF4444",
      completed: true,
    },
  ];

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out my order from ${order.restaurantName}! Order ID: ${order.id}`,
        title: "Order Details",
      });
    } catch (error) {
      console.error(error);
    }
  };

  const subtotal = order.items.reduce((sum, item) => sum + item.price, 0);
  const deliveryFee = 50;
  const tax = Math.round(subtotal * 0.05);

  const handleRefresh = async () => {
    // Reload order details
    // In a real app, you would fetch fresh order data from your API
    console.log("Refreshing order details...");
  };

  return (
    <Screen>
      <PullToRefresh onRefresh={handleRefresh} style={styles.container}>
        <View style={styles.content}>
          {/* Header with Back Button */}
          <View style={styles.headerBar}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons
                name="chevron-back"
                size={28}
                color={COLORS.primary}
              />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Order Details</Text>
            <TouchableOpacity onPress={handleShare}>
              <Ionicons name="share-social" size={24} color={COLORS.primary} />
            </TouchableOpacity>
          </View>

          {/* Order Summary Card */}
          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <View>
                <Text style={styles.orderId}>Order #{order.id}</Text>
                <Text style={styles.orderDate}>
                  {order.date} at {order.time}
                </Text>
              </View>
              <View
                style={[
                  styles.statusBadgeLarge,
                  {
                    backgroundColor:
                      order.status === "delivered"
                        ? "#4CAF5020"
                        : "#EF444420",
                  },
                ]}
              >
                <Ionicons
                  name={
                    order.status === "delivered"
                      ? "checkmark-circle"
                      : "close-circle"
                  }
                  size={20}
                  color={
                    order.status === "delivered" ? "#4CAF50" : "#EF4444"
                  }
                />
                <Text
                  style={[
                    styles.statusBadgeText,
                    {
                      color:
                        order.status === "delivered"
                          ? "#4CAF50"
                          : "#EF4444",
                    },
                  ]}
                >
                  {order.status === "delivered" ? "Delivered" : "Cancelled"}
                </Text>
              </View>
            </View>

            {/* Delivery Info */}
            <View style={styles.deliveryInfo}>
              <View style={styles.deliveryItem}>
                <Ionicons name="location" size={20} color={COLORS.primary} />
                <View style={styles.deliveryText}>
                  <Text style={styles.deliveryLabel}>Restaurant</Text>
                  <Text style={styles.deliveryValue}>
                    {order.restaurantName}
                  </Text>
                </View>
              </View>
              <View style={styles.deliveryItem}>
                <Ionicons
                  name="time-outline"
                  size={20}
                  color={COLORS.primary}
                />
                <View style={styles.deliveryText}>
                  <Text style={styles.deliveryLabel}>Delivery Time</Text>
                  <Text style={styles.deliveryValue}>{order.deliveryTime}</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Timeline Toggle */}
          {order.status === "delivered" && (
            <TouchableOpacity
              style={styles.timelineToggle}
              onPress={() => setShowTimeline(!showTimeline)}
            >
              <Ionicons
                name="time-outline"
                size={20}
                color={COLORS.primary}
              />
              <Text style={styles.timelineToggleText}>
                {showTimeline ? "Hide" : "Show"} Delivery Timeline
              </Text>
              <Ionicons
                name={showTimeline ? "chevron-up" : "chevron-down"}
                size={20}
                color={COLORS.primary}
              />
            </TouchableOpacity>
          )}

          {/* Timeline */}
          {showTimeline && order.status === "delivered" && (
            <View style={styles.timeline}>
              {timelineEvents.map((event, index) => (
                <View key={index} style={styles.timelineEvent}>
                  {/* Connector Line */}
                  {index !== timelineEvents.length - 1 && (
                    <View
                      style={[
                        styles.connectorLine,
                        {
                          backgroundColor: event.completed
                            ? event.color
                            : COLORS.border,
                        },
                      ]}
                    />
                  )}

                  {/* Timeline Dot and Content */}
                  <View style={styles.eventContent}>
                    <View
                      style={[
                        styles.eventDot,
                        {
                          borderColor: event.color,
                          backgroundColor: event.completed
                            ? event.color
                            : COLORS.background,
                        },
                      ]}
                    >
                      <Ionicons
                        name={event.icon as any}
                        size={16}
                        color={event.completed ? COLORS.white : event.color}
                      />
                    </View>

                    <View style={styles.eventInfo}>
                      <Text style={styles.eventTitle}>{event.title}</Text>
                      <Text style={styles.eventDescription}>
                        {event.description}
                      </Text>
                      <Text style={styles.eventTime}>{event.time}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* Items Section */}
          <View style={styles.itemsSection}>
            <Text style={styles.sectionTitle}>Items Ordered</Text>

            <View style={styles.itemsList}>
              {order.items.map((item) => (
                <View key={item.id} style={styles.itemRow}>
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemEmoji}>{item.emoji}</Text>
                    <View style={styles.itemDetails}>
                      <Text style={styles.itemName}>{item.name}</Text>
                      <Text style={styles.itemQty}>Qty: {item.quantity}</Text>
                    </View>
                  </View>
                  <Text style={styles.itemPrice}>₹{item.price}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Bill Summary */}
          <View style={styles.billSection}>
            <Text style={styles.sectionTitle}>Bill Summary</Text>

            <View style={styles.billItem}>
              <Text style={styles.billLabel}>Subtotal</Text>
              <Text style={styles.billValue}>₹{subtotal}</Text>
            </View>

            <View style={styles.billItem}>
              <Text style={styles.billLabel}>Delivery Fee</Text>
              <Text style={styles.billValue}>₹{deliveryFee}</Text>
            </View>

            <View style={styles.billItem}>
              <Text style={styles.billLabel}>Tax</Text>
              <Text style={styles.billValue}>₹{tax}</Text>
            </View>

            <View style={styles.billDivider} />

            <View style={styles.billTotal}>
              <Text style={styles.billTotalLabel}>Total Amount</Text>
              <Text style={styles.billTotalValue}>₹{order.totalAmount}</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            {order.status === "delivered" && (
              <>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons
                    name="star-outline"
                    size={20}
                    color={COLORS.primary}
                  />
                  <Text style={styles.actionButtonText}>Rate Order</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.reorderButtonFull}>
                  <Ionicons name="repeat" size={20} color={COLORS.white} />
                  <Text style={styles.reorderButtonText}>Reorder</Text>
                </TouchableOpacity>
              </>
            )}

            {order.status === "cancelled" && (
              <View style={styles.cancelledNote}>
                <Ionicons
                  name="alert-circle"
                  size={20}
                  color="#EF4444"
                />
                <Text style={styles.cancelledNoteText}>
                  This order was cancelled. You can place a new order if you'd like.
                </Text>
              </View>
            )}
          </View>

          {/* Help Section */}
          <TouchableOpacity style={styles.helpCard}>
            <Ionicons name="help-circle-outline" size={20} color={COLORS.primary} />
            <View style={styles.helpText}>
              <Text style={styles.helpTitle}>Need Help?</Text>
              <Text style={styles.helpSubtitle}>
                Contact support for any issues
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={COLORS.textSecondary}
            />
          </TouchableOpacity>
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

  headerBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.lg,
  },

  headerTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    fontWeight: "700",
  },

  summaryCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    ...SHADOW,
  },

  summaryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: SPACING.lg,
  },

  orderId: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    fontWeight: "700",
    marginBottom: SPACING.xs,
  },

  orderDate: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },

  statusBadgeLarge: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
  },

  statusBadgeText: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
  },

  deliveryInfo: {
    gap: SPACING.md,
    paddingTop: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  deliveryItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },

  deliveryText: {
    flex: 1,
  },

  deliveryLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },

  deliveryValue: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    fontWeight: "600",
  },

  timelineToggle: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    backgroundColor: `${COLORS.primary}15`,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.lg,
  },

  timelineToggleText: {
    flex: 1,
    ...TYPOGRAPHY.body,
    color: COLORS.primary,
    fontWeight: "600",
  },

  timeline: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    ...SHADOW,
  },

  timelineEvent: {
    marginBottom: SPACING.lg,
    position: "relative",
  },

  connectorLine: {
    position: "absolute",
    left: 20,
    top: 42,
    width: 2,
    height: 60,
  },

  eventContent: {
    flexDirection: "row",
    gap: SPACING.md,
  },

  eventDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },

  eventInfo: {
    flex: 1,
    paddingTop: SPACING.sm,
  },

  eventTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },

  eventDescription: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },

  eventTime: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
    fontWeight: "600",
  },

  itemsSection: {
    marginBottom: SPACING.lg,
  },

  sectionTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    fontWeight: "700",
    marginBottom: SPACING.md,
  },

  itemsList: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    overflow: "hidden",
    ...SHADOW,
  },

  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  itemInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    flex: 1,
  },

  itemEmoji: {
    fontSize: 32,
  },

  itemDetails: {
    flex: 1,
  },

  itemName: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    fontWeight: "600",
    marginBottom: SPACING.xs,
  },

  itemQty: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },

  itemPrice: {
    ...TYPOGRAPHY.h3,
    color: COLORS.primary,
    fontWeight: "700",
  },

  billSection: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    ...SHADOW,
  },

  billItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: SPACING.sm,
  },

  billLabel: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },

  billValue: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    fontWeight: "600",
  },

  billDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },

  billTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  billTotalLabel: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    fontWeight: "700",
  },

  billTotalValue: {
    ...TYPOGRAPHY.h2,
    color: COLORS.primary,
    fontWeight: "700",
  },

  actionButtons: {
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },

  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.md,
    borderWidth: 2,
    borderColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
  },

  actionButtonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.primary,
    fontWeight: "700",
  },

  reorderButtonFull: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.md,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    ...SHADOW,
  },

  reorderButtonText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.white,
    fontWeight: "700",
  },

  cancelledNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    backgroundColor: "#EF444415",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    borderLeftWidth: 4,
    borderLeftColor: "#EF4444",
  },

  cancelledNoteText: {
    flex: 1,
    ...TYPOGRAPHY.caption,
    color: COLORS.textPrimary,
    lineHeight: 18,
  },

  helpCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    backgroundColor: COLORS.card,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.xl,
    ...SHADOW,
  },

  helpText: {
    flex: 1,
  },

  helpTitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    fontWeight: "600",
    marginBottom: SPACING.xs,
  },

  helpSubtitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
});
