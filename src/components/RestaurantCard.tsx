import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { RADIUS, SPACING, TYPOGRAPHY } from "../theme";
import type { AppColors } from "../theme";
import { SHADOW } from "../theme/shadows";
import { useFavoriteStore } from "../store/favoriteStore";
import { makeStyles } from "../utils/makeStyles";
import { useAppColors } from "../context/ThemeContext";

interface Props {
  restaurant: {
    _id: string;
    name: string;
    rating: number;
    cuisine?: string;
    deliveryTime?: string;
    deliveryFee?: number;
    minimumOrder?: number;
    image?: string;
  };
  onPress?: () => void;
  showFavoriteButton?: boolean;
}

const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.lg,
      overflow: "hidden",
      marginBottom: SPACING.md,
      ...SHADOW,
    },
    imageContainer: {
      position: "relative",
      height: 180,
      backgroundColor: `${colors.primary}10`,
      justifyContent: "center",
      alignItems: "center",
    },
    imagePlaceholder: {
      width: "100%",
      height: "100%",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: `${colors.primary}10`,
    },
    favoriteButton: {
      position: "absolute",
      top: SPACING.md,
      right: SPACING.md,
      width: 40,
      height: 40,
      borderRadius: RADIUS.xl,
      backgroundColor: `rgba(0, 0, 0, 0.4)`,
      justifyContent: "center",
      alignItems: "center",
    },
    ratingBadge: {
      position: "absolute",
      bottom: SPACING.md,
      left: SPACING.md,
      backgroundColor: colors.card,
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.xs,
      paddingHorizontal: SPACING.sm,
      paddingVertical: SPACING.xs,
      borderRadius: RADIUS.md,
      ...SHADOW,
    },
    ratingText: {
      ...TYPOGRAPHY.caption,
      fontWeight: "600",
      color: colors.textPrimary,
    },
    content: {
      padding: SPACING.md,
      gap: SPACING.md,
    },
    header: {
      gap: SPACING.sm,
    },
    titleContainer: {
      gap: SPACING.xs,
    },
    name: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
    },
    cuisine: {
      ...TYPOGRAPHY.caption,
      color: colors.textMuted,
    },
    infoRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.md,
      flexWrap: "wrap",
    },
    infoItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.xs,
    },
    infoText: {
      ...TYPOGRAPHY.caption,
      color: colors.textMuted,
    },
  }),
);

const RestaurantCard = React.memo(
  ({ restaurant, onPress, showFavoriteButton = true }: Props) => {
    const styles = useStyles();
    const colors = useAppColors();
    const { isFavorite, addFavorite, removeFavorite } = useFavoriteStore();
    const [favorite, setFavorite] = React.useState(isFavorite(restaurant._id));

    // Optimization check: In a real app, this helps profile re-renders
    // console.log(`[RestaurantCard] Rendering: ${restaurant.name}`);

    const handleToggleFavorite = (e: any) => {
      e.stopPropagation();
      setFavorite(!favorite);

      if (!favorite) {
        addFavorite({
          id: restaurant._id,
          name: restaurant.name,
          rating: restaurant.rating,
          cuisine: restaurant.cuisine,
          type: "restaurant",
        });
      } else {
        removeFavorite(restaurant._id);
      }
    };

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={onPress}
        activeOpacity={0.8}
      >
        {/* Image Container */}
        <View style={styles.imageContainer}>
          <View style={styles.imagePlaceholder}>
            <Ionicons name="restaurant" size={40} color={colors.primary} />
          </View>

          {/* Favorite Button */}
          {showFavoriteButton && (
            <TouchableOpacity
              style={styles.favoriteButton}
              onPress={handleToggleFavorite}
            >
              <Ionicons
                name={favorite ? "heart" : "heart-outline"}
                size={24}
                color={favorite ? colors.error : colors.white}
              />
            </TouchableOpacity>
          )}

          {/* Rating Badge */}
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={14} color="#FFC107" />
            <Text style={styles.ratingText}>{restaurant.rating}</Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.titleContainer}>
              <Text style={styles.name} numberOfLines={2}>
                {restaurant.name}
              </Text>
              {restaurant.cuisine && (
                <Text style={styles.cuisine} numberOfLines={1}>
                  {restaurant.cuisine}
                </Text>
              )}
            </View>
          </View>

          {/* Quick Info */}
          <View style={styles.infoRow}>
            {restaurant.deliveryTime && (
              <View style={styles.infoItem}>
                <Ionicons
                  name="time-outline"
                  size={14}
                  color={colors.textMuted}
                />
                <Text style={styles.infoText}>{restaurant.deliveryTime}</Text>
              </View>
            )}

            {restaurant.deliveryFee !== undefined && (
              <View style={styles.infoItem}>
                <Ionicons
                  name="car-outline"
                  size={14}
                  color={colors.textMuted}
                />
                <Text style={styles.infoText}>₹{restaurant.deliveryFee}</Text>
              </View>
            )}

            {restaurant.minimumOrder && (
              <View style={styles.infoItem}>
                <Ionicons
                  name="wallet-outline"
                  size={14}
                  color={colors.textMuted}
                />
                <Text style={styles.infoText}>
                  Min ₹{restaurant.minimumOrder}
                </Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  },
);

export default RestaurantCard;
