import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS, SHADOW } from "../../theme";
import { useCartStore } from "../../store/cartStore";
import { MENU_ITEMS } from "../../constants";
import Screen from "../../components/layout/Screen";
import { PullToRefresh } from "../../components/PullToRefresh";

export default function MenuItemScreen() {
  const addItem = useCartStore((state) => state.addItem);

  const handleRefresh = async () => {
    // Reload menu items
    // In a real app, you would fetch fresh menu from your API
    console.log("Refreshing menu items...");
  };

  return (
    <Screen>
      <PullToRefresh onRefresh={handleRefresh} style={styles.container}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.heading}>Menu</Text>
            <Text style={styles.subtitle}>Delicious items crafted for you</Text>
          </View>

          <FlatList
            data={MENU_ITEMS}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            contentContainerStyle={{ gap: SPACING.md }}
            renderItem={({ item }) => (
              <View style={styles.menuCard}>
                <View style={styles.cardContent}>
                  <View style={styles.itemHeader}>
                    <View style={styles.titleSection}>
                      <Text style={styles.emoji}>{item.emoji}</Text>
                      <View style={styles.titleInfo}>
                        <View style={styles.nameRow}>
                          <Text style={styles.menuName}>{item.name}</Text>
                          {item.vegetarian && (
                            <View style={styles.vegBadge}>
                              <Text style={styles.vegText}>🌱 VEG</Text>
                            </View>
                          )}
                        </View>
                        <Text style={styles.description}>{item.description}</Text>
                      </View>
                    </View>
                  </View>

                  <View style={styles.ratingSection}>
                    <View style={styles.rating}>
                      <Ionicons name="star" size={14} color="#FFC107" />
                      <Text style={styles.ratingText}>{item.rating}</Text>
                      <Text style={styles.reviewCount}>({item.reviews})</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.footer}>
                  <View style={styles.priceContainer}>
                    <Text style={styles.priceLabel}>Price</Text>
                    <Text style={styles.menuPrice}>₹{item.price}</Text>
                  </View>

                  <TouchableOpacity
                    style={styles.addButton}
                    activeOpacity={0.8}
                    onPress={() => addItem({ ...item, quantity: 1 })}
                  >
                    <Ionicons name="add" size={20} color={COLORS.white} />
                    <Text style={styles.addText}>ADD</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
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
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.lg,
  },

  header: {
    marginBottom: SPACING.lg,
  },

  heading: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },

  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },

  menuCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    overflow: "hidden",
    ...SHADOW,
  },

  cardContent: {
    padding: SPACING.md,
  },

  itemHeader: {
    marginBottom: SPACING.md,
  },

  titleSection: {
    flexDirection: "row",
    gap: SPACING.md,
    alignItems: "flex-start",
  },

  emoji: {
    fontSize: 40,
  },

  titleInfo: {
    flex: 1,
  },

  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },

  menuName: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
  },

  vegBadge: {
    backgroundColor: `#4CAF5015`,
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: RADIUS.sm,
  },

  vegText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#4CAF50",
  },

  description: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },

  ratingSection: {
    marginBottom: SPACING.md,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },

  ratingText: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },

  reviewCount: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
  },

  priceContainer: {
    flex: 1,
  },

  priceLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },

  menuPrice: {
    ...TYPOGRAPHY.h3,
    color: COLORS.primary,
    fontWeight: "700",
  },

  addButton: {
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.xs,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
  },

  addText: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 13,
  },
});
