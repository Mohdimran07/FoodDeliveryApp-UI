import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS } from "../../theme";
import { SHADOW } from "../../theme/shadows";

interface Props {
  name: string;
  rating: number;
}

export default function RestaurantInfo({ name, rating }: Props) {
  const CoverImage = require("../../assets/spicyHub.png");

  return (
    <View>
      {/* Image Container with overlay */}
      <View style={styles.imageContainer}>
        <Image source={CoverImage} style={styles.image} resizeMode="cover" />
        <View style={styles.imageOverlay} />

        {/* Info Badge Overlay */}
        <View style={styles.badgesContainer}>
          <View style={styles.badge}>
            <Ionicons name="star" size={16} color={COLORS.white} />
            <Text style={styles.badgeText}>{rating}</Text>
          </View>
          <View style={styles.badge}>
            <Ionicons name="time-outline" size={16} color={COLORS.white} />
            <Text style={styles.badgeText}>30 mins</Text>
          </View>
        </View>
      </View>

      {/* Restaurant Details */}
      <View style={styles.infoContainer}>
        <View style={styles.headerRow}>
          <View style={styles.titleSection}>
            <Text style={styles.title}>{name}</Text>
            <Text style={styles.subtitle}>Multi-cuisine • 2.5 km away</Text>
          </View>
          <TouchableOpacity style={styles.favoriteButton}>
            <Ionicons name="heart-outline" size={24} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        <Text style={styles.description}>
          Fresh ingredients, fast delivery, and delicious taste you'll love.
        </Text>

        {/* Quick Info */}
        <View style={styles.quickInfo}>
          <View style={styles.infoItem}>
            <Ionicons name="leaf-outline" size={16} color={COLORS.primary} />
            <Text style={styles.infoText}>100% Fresh</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons
              name="checkmark-circle-outline"
              size={16}
              color={COLORS.primary}
            />
            <Text style={styles.infoText}>100% Hygienic</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="shield-outline" size={16} color={COLORS.primary} />
            <Text style={styles.infoText}>Verified</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    position: "relative",
    height: 280,
    backgroundColor: COLORS.card,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  imageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.2)",
  },

  badgesContainer: {
    position: "absolute",
    bottom: SPACING.md,
    left: SPACING.md,
    flexDirection: "row",
    gap: SPACING.sm,
  },

  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
  },

  badgeText: {
    color: COLORS.white,
    fontWeight: "600",
    fontSize: 12,
  },

  infoContainer: {
    backgroundColor: COLORS.card,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: SPACING.md,
  },

  titleSection: {
    flex: 1,
  },

  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },

  subtitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },

  favoriteButton: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    backgroundColor: `${COLORS.primary}15`,
    justifyContent: "center",
    alignItems: "center",
  },

  description: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.md,
  },

  quickInfo: {
    flexDirection: "row",
    gap: SPACING.md,
  },

  infoItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    backgroundColor: `${COLORS.primary}08`,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
  },

  infoText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textPrimary,
    fontWeight: "600",
  },
});
