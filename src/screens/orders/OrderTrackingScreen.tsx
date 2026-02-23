import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/layout/Screen";
import { PullToRefresh } from "../../components/PullToRefresh";
import { SPACING, TYPOGRAPHY, RADIUS } from "../../theme";
import type { AppColors } from "../../theme";
import { SHADOW } from "../../theme/shadows";
import { getOrderById } from "../../services/orderService";
import type { Order } from "../../services/orderTypes";
import { makeStyles } from "../../utils/makeStyles";
import { useAppColors } from "../../context/ThemeContext";

const STATUS_FLOW = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Ready",
  "Out for Delivery",
  "Delivered",
];

export default function OrderTrackingScreen({ navigation, route }: any) {
  const styles = useStyles();
  const colors = useAppColors();
  const { orderId } = route.params;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();

    // 🔄 Auto refresh every 10 seconds
    const interval = setInterval(fetchOrder, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchOrder = async () => {
    try {
      const response = await getOrderById(orderId);
      if (response?.order) {
        setOrder(response.order);
      }
    } catch (err) {
      console.log("Tracking error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    await fetchOrder();
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const currentStepIndex = order ? STATUS_FLOW.indexOf(order.orderStatus) : 0;

  const dynamicSteps = STATUS_FLOW.map((status, index) => ({
    id: index + 1,
    title: status,
    description: `Order is ${status.toLowerCase()}`,
    icon:
      status === "Preparing"
        ? "restaurant"
        : status === "Out for Delivery"
          ? "bicycle"
          : status === "Delivered"
            ? "home"
            : "checkmark-circle",
  }));

  if (loading) {
    return (
      <Screen>
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <PullToRefresh onRefresh={handleRefresh} style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.heading}>Track Order</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Order Info */}
        <View style={styles.orderCard}>
          <View style={styles.orderHeader}>
            <Text style={styles.orderNumber}>
              Order #{order?._id?.slice(-6)}
            </Text>

            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{order?.orderStatus}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={18} color={colors.primary} />
            <View style={{ flex: 1, marginLeft: SPACING.sm }}>
              <Text style={styles.infoLabel}>Estimated Delivery</Text>
              <Text style={styles.infoValue}>
                {order?.deliveryTime?.estimatedTime || 35} mins
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="location-outline"
              size={18}
              color={colors.primary}
            />
            <View style={{ flex: 1, marginLeft: SPACING.sm }}>
              <Text style={styles.infoLabel}>Delivery Address</Text>
              <Text style={styles.infoValue}>
                {order?.deliveryAddress?.type} -{" "}
                {order?.deliveryAddress?.address}
              </Text>
            </View>
          </View>
        </View>

        {/* Timeline */}
        <View style={styles.timelineSection}>
          <Text style={styles.sectionTitle}>Order Status</Text>

          {dynamicSteps.map((step, index) => {
            const isCompleted = index < currentStepIndex;
            const isActive = index === currentStepIndex;

            return (
              <View key={step.id} style={styles.timelineItem}>
                {index < dynamicSteps.length - 1 && (
                  <View
                    style={[
                      styles.timelineLine,
                      isCompleted && styles.timelineLineActive,
                    ]}
                  />
                )}

                <View
                  style={[
                    styles.stepIndicator,
                    isCompleted && styles.stepIndicatorActive,
                    isActive && styles.stepIndicatorCurrent,
                  ]}
                >
                  <Ionicons
                    name={step.icon as any}
                    size={20}
                    color={isCompleted ? colors.white : colors.textMuted}
                  />
                </View>

                <View style={styles.stepContent}>
                  <Text
                    style={[
                      styles.stepTitle,
                      (isCompleted || isActive) && styles.stepTitleActive,
                    ]}
                  >
                    {step.title}
                  </Text>
                  <Text style={styles.stepDescription}>{step.description}</Text>
                </View>
              </View>
            );
          })}
        </View>
      </PullToRefresh>
    </Screen>
  );
}
const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },

    loader: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },

    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: SPACING.lg,
    },

    backButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.card,
      justifyContent: "center",
      alignItems: "center",
    },

    heading: {
      ...TYPOGRAPHY.h2,
      color: colors.textPrimary,
    },

    orderCard: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.lg,
      padding: SPACING.md,
      marginBottom: SPACING.lg,
      ...SHADOW,
    },

    orderHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    orderNumber: {
      ...TYPOGRAPHY.body,
      fontWeight: "700",
      color: colors.textPrimary,
    },

    statusBadge: {
      backgroundColor: colors.primary,
      paddingHorizontal: SPACING.md,
      paddingVertical: 6,
      borderRadius: 20,
    },

    statusText: {
      color: colors.white,
      fontSize: 12,
      fontWeight: "600",
    },

    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginVertical: SPACING.md,
    },

    infoRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: SPACING.md,
    },

    infoLabel: {
      fontSize: 12,
      color: colors.textMuted,
    },

    infoValue: {
      ...TYPOGRAPHY.body,
      color: colors.textPrimary,
      fontWeight: "500",
    },

    timelineSection: {
      marginTop: SPACING.md,
    },

    sectionTitle: {
      ...TYPOGRAPHY.body,
      fontWeight: "700",
      marginBottom: SPACING.lg,
      color: colors.textPrimary,
    },

    timelineItem: {
      marginBottom: SPACING.xl,
      paddingLeft: 40,
    },

    timelineLine: {
      position: "absolute",
      left: 18,
      top: 30,
      width: 2,
      height: 70,
      backgroundColor: colors.border,
    },

    timelineLineActive: {
      backgroundColor: colors.primary,
    },

    stepIndicator: {
      position: "absolute",
      left: 0,
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: colors.card,
      borderWidth: 2,
      borderColor: colors.border,
      justifyContent: "center",
      alignItems: "center",
    },

    stepIndicatorActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },

    stepIndicatorCurrent: {
      borderColor: colors.primary,
    },

    stepContent: {
      marginLeft: SPACING.md,
    },

    stepTitle: {
      ...TYPOGRAPHY.body,
      color: colors.textMuted,
      fontWeight: "600",
    },

    stepTitleActive: {
      color: colors.textPrimary,
    },

    stepDescription: {
      fontSize: 12,
      color: colors.textMuted,
      marginTop: 4,
    },
  }),
);
