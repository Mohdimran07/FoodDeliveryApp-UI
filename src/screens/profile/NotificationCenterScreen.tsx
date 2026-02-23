import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Switch,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS, SHADOW } from "../../theme";
import Screen from "../../components/layout/Screen";
import { PullToRefresh } from "../../components/PullToRefresh";

const NOTIFICATIONS = [
  {
    id: "1",
    type: "order",
    title: "Order Confirmed",
    message: "Your order #1234 has been confirmed",
    timestamp: "5 mins ago",
    icon: "checkmark-circle",
    read: false,
  },
  {
    id: "2",
    type: "delivery",
    title: "On The Way",
    message: "Your delivery partner is 10 minutes away",
    timestamp: "2 hours ago",
    icon: "car",
    read: false,
  },
  {
    id: "3",
    type: "promo",
    title: "Special Offer!",
    message: "Get 50% off on your next order with code HALF50",
    timestamp: "1 day ago",
    icon: "gift",
    read: true,
  },
  {
    id: "4",
    type: "order",
    title: "Order Delivered",
    message: "Your order #1233 has been delivered successfully",
    timestamp: "2 days ago",
    icon: "checkmark-done",
    read: true,
  },
  {
    id: "5",
    type: "rating",
    title: "Rate Your Order",
    message: "How was your experience with Pizza Paradise?",
    timestamp: "3 days ago",
    icon: "star",
    read: true,
  },
  {
    id: "6",
    type: "promo",
    title: "Birthday Offer",
    message: "On your birthday! Get 30% off on your orders",
    timestamp: "1 week ago",
    icon: "cake",
    read: true,
  },
];

export default function NotificationCenterScreen({ navigation }: any) {
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const filteredNotifications =
    filter === "unread"
      ? notifications.filter((n) => !n.read)
      : notifications;

  const handleMarkAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "order":
        return { bg: `${COLORS.primary}15`, icon: COLORS.primary };
      case "delivery":
        return { bg: "#4CAF5015", icon: "#4CAF50" };
      case "promo":
        return { bg: "#FF980015", icon: "#FF9800" };
      case "rating":
        return { bg: "#FFC10715", icon: "#FFC107" };
      default:
        return { bg: `${COLORS.primary}15`, icon: COLORS.primary };
    }
  };

  const NotificationCard = ({ item }: any) => {
    const colors = getNotificationColor(item.type);
    return (
      <TouchableOpacity
        style={[styles.notificationCard, !item.read && styles.unreadCard]}
        onPress={() => handleMarkAsRead(item.id)}
      >
        {!item.read && <View style={styles.unreadDot} />}

        <View style={[styles.iconContainer, { backgroundColor: colors.bg }]}>
          <Ionicons name={item.icon as any} size={24} color={colors.icon} />
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.message} numberOfLines={2}>
            {item.message}
          </Text>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDeleteNotification(item.id)}
        >
          <Ionicons name="close" size={20} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  const handleRefresh = async () => {
    // Reload notifications
    // In a real app, you would fetch fresh notifications from your API
    console.log("Refreshing notifications...");
  };

  return (
    <Screen>
      <PullToRefresh onRefresh={handleRefresh} style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={28} color={COLORS.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notifications</Text>
          <View style={{ width: 28 }} />
        </View>

        {/* Notification Settings */}
        <View style={styles.settingsBar}>
          <View style={styles.settingOption}>
            <View>
              <Text style={styles.settingLabel}>Push Notifications</Text>
              <Text style={styles.settingSubtext}>
                Stay updated with orders & offers
              </Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: COLORS.border, true: `${COLORS.primary}50` }}
              thumbColor={notificationsEnabled ? COLORS.primary : COLORS.textSecondary}
            />
          </View>
        </View>

        {/* Filter Tabs */}
        <View style={styles.filterTabs}>
          <TouchableOpacity
            style={[
              styles.filterTab,
              filter === "all" && styles.filterTabActive,
            ]}
            onPress={() => setFilter("all")}
          >
            <Text
              style={[
                styles.filterTabText,
                filter === "all" && styles.filterTabTextActive,
              ]}
            >
              All ({notifications.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterTab,
              filter === "unread" && styles.filterTabActive,
            ]}
            onPress={() => setFilter("unread")}
          >
            <Text
              style={[
                styles.filterTabText,
                filter === "unread" && styles.filterTabTextActive,
              ]}
            >
              Unread (
              {notifications.filter((n) => !n.read).length})
            </Text>
          </TouchableOpacity>

          {notifications.length > 0 && (
            <TouchableOpacity onPress={handleClearAll} style={styles.clearAll}>
              <Text style={styles.clearAllText}>Clear All</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Notifications List */}
        {filteredNotifications.length > 0 ? (
          <>
            {notifications.some((n) => !n.read) && (
              <TouchableOpacity
                style={styles.markAllButton}
                onPress={handleMarkAllAsRead}
              >
                <Ionicons
                  name="checkmark-done"
                  size={16}
                  color={COLORS.primary}
                />
                <Text style={styles.markAllText}>Mark all as read</Text>
              </TouchableOpacity>
            )}

            <FlatList
              data={filteredNotifications}
              renderItem={({ item }) => <NotificationCard item={item} />}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.listContent}
              scrollEnabled={true}
              showsVerticalScrollIndicator={false}
            />
          </>
        ) : (
          <View style={styles.emptyState}>
            <Ionicons
              name="notifications-off"
              size={64}
              color={COLORS.textSecondary}
            />
            <Text style={styles.emptyText}>
              {filter === "unread"
                ? "All caught up!"
                : "No notifications yet"}
            </Text>
            <Text style={styles.emptySubtext}>
              {filter === "unread"
                ? "You have read all your notifications"
                : "Check back later for updates"}
            </Text>
          </View>
        )}
      </PullToRefresh>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  headerTitle: {
    ...TYPOGRAPHY.h3,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },

  settingsBar: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  settingOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  settingLabel: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },

  settingSubtext: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },

  filterTabs: {
    flexDirection: "row",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    gap: SPACING.md,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    alignItems: "center",
  },

  filterTab: {
    flex: 1,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.background,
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
    fontWeight: "600",
    color: COLORS.textPrimary,
  },

  filterTabTextActive: {
    color: COLORS.white,
  },

  clearAll: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },

  clearAllText: {
    ...TYPOGRAPHY.caption,
    color: "#EF4444",
    fontWeight: "600",
  },

  markAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.md,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: `${COLORS.primary}15`,
  },

  markAllText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
    fontWeight: "600",
  },

  listContent: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    gap: SPACING.md,
  },

  notificationCard: {
    flexDirection: "row",
    gap: SPACING.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.card,
    alignItems: "flex-start",
    ...SHADOW,
  },

  unreadCard: {
    backgroundColor: `${COLORS.primary}08`,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },

  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginTop: SPACING.md,
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    justifyContent: "center",
    alignItems: "center",
    marginTop: SPACING.xs,
  },

  content: {
    flex: 1,
  },

  title: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },

  message: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    lineHeight: 18,
  },

  timestamp: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },

  deleteButton: {
    padding: SPACING.sm,
    marginTop: SPACING.xs,
  },

  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: SPACING.xl * 2,
  },

  emptyText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    marginTop: SPACING.lg,
    fontWeight: "700",
  },

  emptySubtext: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
  },
});
