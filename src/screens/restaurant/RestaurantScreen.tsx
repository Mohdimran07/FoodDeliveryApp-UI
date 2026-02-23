import React, { useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/layout/Screen";
import { RADIUS, SPACING, TYPOGRAPHY } from "../../theme";
import type { AppColors } from "../../theme";
import { SHADOW } from "../../theme/shadows";
import { useCartStore } from "../../store/cartStore";
import { getRestaurantById } from "../../services/restaurantService";
import { makeStyles } from "../../utils/makeStyles";
import { useAppColors } from "../../context/ThemeContext";

const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    listContent: { paddingBottom: SPACING.xl },
    imageContainer: {
      position: "relative",
      height: 280,
      backgroundColor: colors.card,
    },
    image: { width: "100%", height: "100%" },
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
    badgeText: { color: colors.white, fontWeight: "600", fontSize: 12 },
    infoContainer: {
      backgroundColor: colors.card,
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.lg,
    },
    headerRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: SPACING.md,
    },
    titleSection: { flex: 1 },
    title: {
      ...TYPOGRAPHY.h1,
      color: colors.textPrimary,
      marginBottom: SPACING.xs,
    },
    subtitle: { ...TYPOGRAPHY.caption, color: colors.textSecondary },
    favoriteButton: { padding: SPACING.sm },
    description: {
      ...TYPOGRAPHY.body,
      color: colors.textSecondary,
      marginBottom: SPACING.md,
      lineHeight: 20,
    },
    quickInfo: {
      flexDirection: "row",
      gap: SPACING.md,
      justifyContent: "space-around",
      paddingTop: SPACING.md,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    infoItem: { flexDirection: "row", alignItems: "center", gap: SPACING.xs },
    infoText: {
      ...TYPOGRAPHY.caption,
      color: colors.textPrimary,
      fontWeight: "600",
    },
    menuSection: {
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.lg,
      backgroundColor: colors.background,
    },
    menuHeading: {
      ...TYPOGRAPHY.h2,
      color: colors.textPrimary,
      marginBottom: SPACING.xs,
    },
    menuSubtitle: { ...TYPOGRAPHY.caption, color: colors.textSecondary },
    menuCard: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      overflow: "hidden",
      marginHorizontal: SPACING.md,
      marginBottom: SPACING.md,
      ...SHADOW,
    },
    cardContent: { padding: SPACING.md },
    itemHeader: { marginBottom: SPACING.md },
    titleSection2: {
      flexDirection: "row",
      gap: SPACING.md,
      alignItems: "flex-start",
    },
    titleInfo: { flex: 1 },
    nameRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.sm,
      marginBottom: SPACING.xs,
    },
    menuName: { ...TYPOGRAPHY.h3, color: colors.textPrimary },
    vegBadge: {
      backgroundColor: `#4CAF5015`,
      paddingVertical: 2,
      paddingHorizontal: 8,
      borderRadius: RADIUS.sm,
    },
    vegText: { fontSize: 11, fontWeight: "700", color: "#4CAF50" },
    descriptionItem: {
      ...TYPOGRAPHY.caption,
      color: colors.textSecondary,
      lineHeight: 18,
    },
    ratingSection: {
      marginBottom: SPACING.md,
      paddingBottom: SPACING.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    rating: { flexDirection: "row", alignItems: "center", gap: SPACING.xs },
    ratingText: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
    },
    reviewCount: { ...TYPOGRAPHY.caption, color: colors.textSecondary },
    footer: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.md,
      paddingHorizontal: SPACING.md,
      paddingBottom: SPACING.md,
    },
    priceContainer: { flex: 1 },
    priceLabel: {
      ...TYPOGRAPHY.caption,
      color: colors.textSecondary,
      marginBottom: SPACING.xs,
    },
    menuPrice: { ...TYPOGRAPHY.h3, color: colors.primary, fontWeight: "700" },
    addButton: {
      backgroundColor: colors.primary,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: SPACING.xs,
      paddingHorizontal: SPACING.lg,
      paddingVertical: SPACING.sm,
      borderRadius: RADIUS.md,
    },
    addText: { color: colors.white, fontWeight: "700", fontSize: 13 },
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: colors.background,
    },
  }),
);

export default function RestaurantScreen({ route, navigation }: any) {
  const styles = useStyles();
  const colors = useAppColors();
  const { restaurantName, restaurantRating, restaurantsId } = route.params;
  const CoverImage = require("../../assets/spicyHub.png");

  const [restaurantDetails, setRestaurantDetails] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    const fetchRestaurantDetails = async (ID: string) => {
      try {
        setLoading(true);
        const response = await getRestaurantById(ID);
        setRestaurantDetails(response);
      } catch (error) {
        console.error("Failed to fetch restaurant details:", error);
      } finally {
        setLoading(false);
      }
    };
    if (restaurantsId) fetchRestaurantDetails(restaurantsId);
  }, [restaurantsId]);

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      const response = await getRestaurantById(restaurantsId);
      setRestaurantDetails(response);
    } catch (error) {
      console.error("Failed to refresh restaurant details:", error);
    } finally {
      setRefreshing(false);
    }
  };

  const handleItemPress = (item: any) => {
    navigation.navigate("ItemCustomization", {
      item,
      restaurantId: restaurantsId,
    });
  };

  const renderMenuHeader = () => (
    <>
      <View style={styles.imageContainer}>
        <Image source={CoverImage} style={styles.image} resizeMode="cover" />
        <View style={styles.imageOverlay} />
        <View style={styles.badgesContainer}>
          <View style={styles.badge}>
            <Ionicons name="star" size={16} color="white" />
            <Text style={styles.badgeText}>{restaurantRating}</Text>
          </View>
          <View style={styles.badge}>
            <Ionicons name="time-outline" size={16} color="white" />
            <Text style={styles.badgeText}>30 mins</Text>
          </View>
        </View>
      </View>

      <View style={styles.infoContainer}>
        <View style={styles.headerRow}>
          <View style={styles.titleSection}>
            <Text style={styles.title}>{restaurantName}</Text>
            <Text style={styles.subtitle}>Multi-cuisine • 2.5 km away</Text>
          </View>
          <TouchableOpacity style={styles.favoriteButton}>
            <Ionicons name="heart-outline" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>
        <Text style={styles.description}>
          Fresh ingredients, fast delivery, and delicious taste you'll love.
        </Text>
        <View style={styles.quickInfo}>
          <View style={styles.infoItem}>
            <Ionicons name="leaf-outline" size={16} color={colors.primary} />
            <Text style={styles.infoText}>100% Fresh</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons
              name="checkmark-circle-outline"
              size={16}
              color={colors.primary}
            />
            <Text style={styles.infoText}>100% Hygienic</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="shield-outline" size={16} color={colors.primary} />
            <Text style={styles.infoText}>Verified</Text>
          </View>
        </View>
      </View>

      <View style={styles.menuSection}>
        <Text style={styles.menuHeading}>Menu</Text>
        <Text style={styles.menuSubtitle}>Popular items</Text>
      </View>
    </>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ marginTop: SPACING.md, color: colors.textSecondary }}>
          Loading menu...
        </Text>
      </View>
    );
  }

  return (
    <Screen>
      <FlatList
        data={restaurantDetails?.menuItems || []}
        keyExtractor={(item) => item._id}
        scrollEnabled={true}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={renderMenuHeader}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.menuCard}
            activeOpacity={0.7}
            onPress={() => handleItemPress(item)}
          >
            <View style={styles.cardContent}>
              <View style={styles.itemHeader}>
                <View style={styles.titleSection2}>
                  <Ionicons
                    name="restaurant"
                    size={32}
                    color={colors.primary}
                  />
                  <View style={styles.titleInfo}>
                    <View style={styles.nameRow}>
                      <Text style={styles.menuName}>{item.name}</Text>
                      {item.vegetarian && (
                        <View style={styles.vegBadge}>
                          <Text style={styles.vegText}>🌱 VEGG</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.descriptionItem}>
                      {item.description}
                    </Text>
                  </View>
                </View>
              </View>
              <View style={styles.ratingSection}>
                <View style={styles.rating}>
                  <Ionicons name="star" size={14} color="#FFC107" />
                  <Text style={styles.ratingText}>{item.rating}</Text>
                  <Text style={styles.reviewCount}>({item.reviews || 0})</Text>
                </View>
              </View>
            </View>
            <View style={styles.footer}>
              <View style={styles.priceContainer}>
                <Text style={styles.priceLabel}>Price</Text>
                <Text style={styles.menuPrice}>₹{item.price}</Text>
              </View>
              <View style={styles.addButton}>
                <Ionicons name="add" size={20} color="white" />
                <Text style={styles.addText}>CUSTOMIZE</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
          />
        }
      />
    </Screen>
  );
}
