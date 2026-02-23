import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Share,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/layout/Screen";
import { PullToRefresh } from "../../components/PullToRefresh";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS } from "../../theme";
import { SHADOW } from "../../theme/shadows";

const { width } = Dimensions.get("window");

interface Coupon {
  id: string;
  code: string;
  title: string;
  description: string;
  discount: string;
  minOrder: number;
  expiryDate: string;
  type: "discount" | "offer" | "cashback";
  used: boolean;
  validUntil: Date;
}

const COUPONS: Coupon[] = [
  {
    id: "1",
    code: "WELCOME30",
    title: "Welcome Offer",
    description: "30% off on your first order",
    discount: "30%",
    minOrder: 300,
    expiryDate: "Dec 31, 2025",
    type: "discount",
    used: false,
    validUntil: new Date("2025-12-31"),
  },
  {
    id: "2",
    code: "FOOD50",
    title: "Food Festival",
    description: "₹50 off on orders above ₹500",
    discount: "₹50",
    minOrder: 500,
    expiryDate: "Feb 28, 2026",
    type: "offer",
    used: false,
    validUntil: new Date("2026-02-28"),
  },
  {
    id: "3",
    code: "CASHBACK20",
    title: "Cashback Offer",
    description: "20% cashback on select restaurants",
    discount: "20%",
    minOrder: 250,
    expiryDate: "Mar 15, 2026",
    type: "cashback",
    used: false,
    validUntil: new Date("2026-03-15"),
  },
  {
    id: "4",
    code: "SUNDAY100",
    title: "Sunday Special",
    description: "Flat ₹100 off on orders",
    discount: "₹100",
    minOrder: 400,
    expiryDate: "Feb 15, 2026",
    type: "discount",
    used: true,
    validUntil: new Date("2026-02-15"),
  },
  {
    id: "5",
    code: "PARTY25",
    title: "Party Package",
    description: "25% off on bulk orders",
    discount: "25%",
    minOrder: 1000,
    expiryDate: "Mar 31, 2026",
    type: "offer",
    used: false,
    validUntil: new Date("2026-03-31"),
  },
  {
    id: "6",
    code: "LOYALTY15",
    title: "Loyalty Reward",
    description: "15% off for existing customers",
    discount: "15%",
    minOrder: 200,
    expiryDate: "Apr 30, 2026",
    type: "discount",
    used: false,
    validUntil: new Date("2026-04-30"),
  },
];

const getCouponColor = (type: string) => {
  switch (type) {
    case "discount":
      return "#FF6B6B";
    case "offer":
      return "#4ECDC4";
    case "cashback":
      return "#FFD93D";
    default:
      return COLORS.primary;
  }
};

const getCouponIcon = (type: string) => {
  switch (type) {
    case "discount":
      return "pricetag";
    case "offer":
      return "gift";
    case "cashback":
      return "wallet";
    default:
      return "ticket";
  }
};

const CouponsScreen = () => {
  const [activeTab, setActiveTab] = useState<"all" | "unused" | "used">("all");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const getFilteredCoupons = () => {
    if (activeTab === "unused") {
      return COUPONS.filter((c) => !c.used);
    } else if (activeTab === "used") {
      return COUPONS.filter((c) => c.used);
    }
    return COUPONS;
  };

  const filteredCoupons = getFilteredCoupons();

  const handleCopyCoupon = (code: string) => {
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleShareCoupon = async (coupon: Coupon) => {
    try {
      await Share.share({
        message: `Check out this amazing offer: ${coupon.title} - Use code ${coupon.code}`,
        title: "Share Coupon",
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleRefresh = async () => {
    // Reload coupons data
    // In a real app, you would fetch fresh coupons from your API
    console.log("Refreshing coupons...");
  };

  return (
    <Screen>
      <PullToRefresh onRefresh={handleRefresh}>
        <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Offers & Coupons</Text>
          <View style={styles.promoIcon}>
            <Ionicons name="gift" size={24} color={COLORS.primary} />
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {["all", "unused", "used"].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && styles.activeTab,
              ]}
              onPress={() => setActiveTab(tab as any)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {filteredCoupons.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons
              name="ticket-outline"
              size={64}
              color={COLORS.textMuted}
              style={{ marginBottom: SPACING.md }}
            />
            <Text style={styles.emptyTitle}>
              No {activeTab === "used" ? "used" : "available"} coupons
            </Text>
            <Text style={styles.emptySubtitle}>
              {activeTab === "used"
                ? "You haven't used any coupons yet"
                : "Check back soon for amazing offers!"}
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredCoupons}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: SPACING.lg }}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.couponCard,
                  item.used && styles.usedCoupon,
                ]}
              >
                {/* Coupon Badge */}
                {item.used && (
                  <View style={styles.usedBadge}>
                    <Text style={styles.usedBadgeText}>USED</Text>
                  </View>
                )}

                {/* Left Side - Discount Info */}
                <View
                  style={[
                    styles.discountSection,
                    { backgroundColor: getCouponColor(item.type) },
                  ]}
                >
                  <Ionicons
                    name={getCouponIcon(item.type) as any}
                    size={32}
                    color={COLORS.white}
                    style={{ marginBottom: SPACING.sm }}
                  />
                  <Text style={styles.discountText}>{item.discount}</Text>
                  <Text style={styles.discountLabel}>off</Text>
                </View>

                {/* Right Side - Details */}
                <View style={styles.detailsSection}>
                  <Text style={styles.couponTitle}>{item.title}</Text>
                  <Text style={styles.couponDescription} numberOfLines={2}>
                    {item.description}
                  </Text>

                  <View style={styles.couponFooter}>
                    <View style={styles.minOrderInfo}>
                      <Ionicons
                        name="information-circle"
                        size={14}
                        color={COLORS.textMuted}
                      />
                      <Text style={styles.minOrderText}>
                        Min order ₹{item.minOrder}
                      </Text>
                    </View>
                    <Text style={styles.expiryDate}>
                      Expires {item.expiryDate}
                    </Text>
                  </View>

                  {/* Coupon Code Section */}
                  <View style={styles.codeSection}>
                    <Text style={styles.codeLabel}>Code:</Text>
                    <TouchableOpacity
                      style={styles.codeBadge}
                      onPress={() => handleCopyCoupon(item.code)}
                    >
                      <Text style={styles.codeText}>{item.code}</Text>
                      {copiedCode === item.code && (
                        <Ionicons
                          name="checkmark"
                          size={14}
                          color={COLORS.primary}
                          style={{ marginLeft: SPACING.xs }}
                        />
                      )}
                    </TouchableOpacity>
                  </View>

                  {/* Action Buttons */}
                  <View style={styles.actionButtons}>
                    <TouchableOpacity
                      style={[
                        styles.actionButton,
                        item.used && styles.disabledButton,
                      ]}
                      onPress={() => handleCopyCoupon(item.code)}
                      disabled={item.used}
                    >
                      <Ionicons
                        name="copy"
                        size={16}
                        color={item.used ? COLORS.textMuted : COLORS.primary}
                      />
                      <Text
                        style={[
                          styles.actionButtonText,
                          item.used && styles.disabledText,
                        ]}
                      >
                        Copy
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => handleShareCoupon(item)}
                    >
                      <Ionicons
                        name="share-social"
                        size={16}
                        color={COLORS.primary}
                      />
                      <Text style={styles.actionButtonText}>Share</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}
          />
        )}
      </View>
    </PullToRefresh>
    </Screen>
  );
};

export default CouponsScreen;

const styles = StyleSheet.create({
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
    borderBottomColor: COLORS.border,
    borderBottomWidth: 1,
  },

  headerTitle: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
  },

  promoIcon: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    backgroundColor: `${COLORS.primary}15`,
    justifyContent: "center",
    alignItems: "center",
  },

  tabsContainer: {
    flexDirection: "row",
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },

  tab: {
    flex: 1,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
  },

  activeTab: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  tabText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    fontWeight: "600",
  },

  activeTabText: {
    color: COLORS.white,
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
  },

  emptySubtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: "center",
  },

  couponCard: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.md,
    overflow: "hidden",
    ...SHADOW,
    minHeight: 200,
  },

  usedCoupon: {
    opacity: 0.6,
  },

  usedBadge: {
    position: "absolute",
    top: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: "#FF6B6B",
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.sm,
    zIndex: 10,
  },

  usedBadgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: "700",
  },

  discountSection: {
    width: "25%",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: SPACING.md,
  },

  discountText: {
    ...TYPOGRAPHY.h2,
    color: COLORS.white,
    fontWeight: "700",
  },

  discountLabel: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "600",
  },

  detailsSection: {
    flex: 1,
    padding: SPACING.md,
  },

  couponTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },

  couponDescription: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    lineHeight: 16,
  },

  couponFooter: {
    marginBottom: SPACING.sm,
  },

  minOrderInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    marginBottom: SPACING.xs,
  },

  minOrderText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },

  expiryDate: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    fontSize: 11,
  },

  codeSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.sm,
    gap: SPACING.sm,
  },

  codeLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    fontWeight: "600",
  },

  codeBadge: {
    flexDirection: "row",
    backgroundColor: `${COLORS.primary}15`,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.sm,
    alignItems: "center",
  },

  codeText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
    fontWeight: "700",
    letterSpacing: 1,
  },

  actionButtons: {
    flexDirection: "row",
    gap: SPACING.sm,
  },

  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.primary,
    gap: SPACING.xs,
  },

  disabledButton: {
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },

  actionButtonText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
    fontWeight: "600",
  },

  disabledText: {
    color: COLORS.textMuted,
  },
});
