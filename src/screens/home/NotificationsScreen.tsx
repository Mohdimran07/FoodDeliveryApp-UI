import React from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/layout/Screen";
import { PullToRefresh } from "../../components/PullToRefresh";
import { SPACING, TYPOGRAPHY, RADIUS } from "../../theme";
import type { AppColors } from "../../theme";
import { SHADOW } from "../../theme/shadows";
import { useNotificationStore } from "../../store/notificationStore";
import { makeStyles } from "../../utils/makeStyles";
import { useAppColors } from "../../context/ThemeContext";

const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: SPACING.md,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: SPACING.md,
      marginBottom: SPACING.md,
      borderBottomColor: colors.border,
      borderBottomWidth: 1,
    },
    title: {
      ...TYPOGRAPHY.h1,
      color: colors.textPrimary,
    },
    markAllButton: {
      paddingVertical: SPACING.xs,
      paddingHorizontal: SPACING.sm,
    },
    markAllText: {
      ...TYPOGRAPHY.caption,
      color: colors.primary,
      fontWeight: "600",
    },
    emptyState: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: SPACING.lg,
    },
    emptyTitle: {
      ...TYPOGRAPHY.h2,
      textAlign: "center",
      marginBottom: SPACING.sm,
      color: colors.textPrimary,
    },
    emptySubtitle: {
      ...TYPOGRAPHY.body,
      color: colors.textSecondary,
      textAlign: "center",
    },
    notificationCard: {
      flexDirection: "row",
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      marginBottom: SPACING.md,
      alignItems: "center",
      ...SHADOW,
    },
    unreadCard: {
      backgroundColor: `${colors.primary}08`,
      borderLeftWidth: 4,
      borderLeftColor: colors.primary,
    },
    cardContent: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
    },
    iconContainer: {
      width: 48,
      height: 48,
      borderRadius: RADIUS.md,
      justifyContent: "center",
      alignItems: "center",
      marginRight: SPACING.md,
    },
    textContent: {
      flex: 1,
    },
    cardTitle: {
      ...TYPOGRAPHY.h2,
      color: colors.textPrimary,
      fontSize: 16,
    },
    message: {
      ...TYPOGRAPHY.caption,
      color: colors.textSecondary,
      marginVertical: SPACING.xs,
      lineHeight: 18,
    },
    unreadMessage: {
      color: colors.textPrimary,
      fontWeight: "500",
    },
    unreadTitle: {
      fontWeight: "700",
    },
    time: {
      ...TYPOGRAPHY.caption,
      color: colors.textMuted,
      marginTop: SPACING.xs,
    },
    unreadIndicator: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: colors.primary,
      marginRight: SPACING.sm,
    },
    deleteButton: {
      padding: SPACING.sm,
      marginLeft: SPACING.sm,
    },
  }),
);

const getNotificationIcon = (type: string) => {
  switch (type) {
    case "order":
      return "receipt";
    case "promo":
      return "gift";
    case "warning":
      return "alert-circle";
    default:
      return "information-circle";
  }
};

const getNotificationColor = (type: string, colors: AppColors) => {
  switch (type) {
    case "order":
      return colors.primary;
    case "promo":
      return "#FF6B6B";
    case "warning":
      return "#FFA500";
    default:
      return colors.primary;
  }
};

const formatTime = (date: Date) => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
};

const NotificationsScreen = () => {
  const styles = useStyles();
  const colors = useAppColors();
  const notifications = useNotificationStore((state) => state.notifications);
  const markAsRead = useNotificationStore((state) => state.markAsRead);
  const markAllAsRead = useNotificationStore((state) => state.markAllAsRead);
  const deleteNotification = useNotificationStore(
    (state) => state.deleteNotification,
  );
  const unreadCount = useNotificationStore((state) => state.unreadCount());

  const handleRefresh = async () => {
    markAllAsRead();
  };

  return (
    <Screen>
      <PullToRefresh onRefresh={handleRefresh}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Notifications</Text>
            {unreadCount > 0 && (
              <TouchableOpacity
                style={styles.markAllButton}
                onPress={markAllAsRead}
              >
                <Text style={styles.markAllText}>Mark all as read</Text>
              </TouchableOpacity>
            )}
          </View>

          {notifications.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons
                name="notifications-off-outline"
                size={64}
                color={colors.textMuted}
                style={{ marginBottom: SPACING.md }}
              />
              <Text style={styles.emptyTitle}>No Notifications</Text>
              <Text style={styles.emptySubtitle}>
                You're all caught up! Check back later for updates
              </Text>
            </View>
          ) : (
            <FlatList
              data={notifications}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: SPACING.lg }}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.notificationCard,
                    !item.read && styles.unreadCard,
                  ]}
                  onPress={() => markAsRead(item.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.cardContent}>
                    <View
                      style={[
                        styles.iconContainer,
                        {
                          backgroundColor: `${getNotificationColor(item.type, colors)}15`,
                        },
                      ]}
                    >
                      <Ionicons
                        name={getNotificationIcon(item.type) as any}
                        size={24}
                        color={getNotificationColor(item.type, colors)}
                      />
                    </View>

                    <View style={styles.textContent}>
                      <Text
                        style={[
                          styles.cardTitle,
                          !item.read && styles.unreadTitle,
                        ]}
                        numberOfLines={1}
                      >
                        {item.title}
                      </Text>
                      <Text
                        style={[
                          styles.message,
                          !item.read && styles.unreadMessage,
                        ]}
                        numberOfLines={2}
                      >
                        {item.message}
                      </Text>
                      <Text style={styles.time}>
                        {formatTime(new Date(item.timestamp))}
                      </Text>
                    </View>
                  </View>

                  {!item.read && <View style={styles.unreadIndicator} />}

                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => deleteNotification(item.id)}
                  >
                    <Ionicons
                      name="close-circle"
                      size={20}
                      color={colors.textMuted}
                    />
                  </TouchableOpacity>
                </TouchableOpacity>
              )}
            />
          )}
        </View>
      </PullToRefresh>
    </Screen>
  );
};

export default NotificationsScreen;
