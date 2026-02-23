import React, { useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  // ScrollView,
  // Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SPACING, TYPOGRAPHY, RADIUS } from "../../theme";
import type { AppColors } from "../../theme";
import { makeStyles } from "../../utils/makeStyles";
import { useAppColors } from "../../context/ThemeContext";
import Screen from "../../components/layout/Screen";
import CategoryCard from "../../components/CategoryCard";
import RestaurantCard from "../../components/RestaurantCard";
import { PullToRefresh } from "../../components/PullToRefresh";
import { CATEGORIES, RESTAURANTS } from "../../constants";
import { SHADOW } from "../../theme/shadows";
import { useNotificationStore } from "../../store/notificationStore";
import { getAllRestaurants } from "../../services/restaurantService";
import { getCart } from "../../services/cartService";
import { useCartStore } from "../../store/cartStore";

const { width } = Dimensions.get("window");

const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { paddingHorizontal: SPACING.sm },
    topBar: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: SPACING.md,
      paddingTop: SPACING.sm,
    },
    subtitle: {
      ...TYPOGRAPHY.body,
      marginTop: SPACING.xs,
      color: colors.textSecondary,
    },
    notificationIcon: {
      width: 44,
      height: 44,
      borderRadius: RADIUS.md,
      backgroundColor: colors.card,
      justifyContent: "center",
      alignItems: "center",
      ...SHADOW,
    },
    notificationBadge: {
      position: "absolute",
      top: -5,
      right: -5,
      backgroundColor: "#FF6B6B",
      borderRadius: 10,
      minWidth: 20,
      height: 20,
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 2,
      borderColor: colors.background,
    },
    badgeText: { color: colors.white, fontSize: 10, fontWeight: "700" },
    searchContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.inputBg,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: RADIUS.md,
      paddingHorizontal: SPACING.md,
      marginBottom: SPACING.md,
      ...SHADOW,
    },
    searchInput: {
      flex: 1,
      padding: SPACING.md,
      fontSize: 16,
      color: colors.textPrimary,
    },
    quickActionsContainer: { marginBottom: SPACING.md },
    quickActionsContent: { gap: SPACING.sm, paddingHorizontal: SPACING.sm },
    quickActionButton: {
      flex: 1,
      alignItems: "center",
      paddingVertical: SPACING.md,
      paddingHorizontal: SPACING.sm,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      backgroundColor: colors.card,
      ...SHADOW,
    },
    actionIconContainer: {
      width: 40,
      height: 40,
      borderRadius: RADIUS.md,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: SPACING.xs,
    },
    actionLabel: {
      ...TYPOGRAPHY.caption,
      color: colors.textPrimary,
      fontWeight: "600",
      textAlign: "center",
    },
    sectionTitle: { ...TYPOGRAPHY.h2, color: colors.textPrimary, flex: 1 },
    sectionHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: SPACING.sm,
      marginTop: SPACING.lg,
      marginBottom: SPACING.md,
    },
    viewAllText: {
      ...TYPOGRAPHY.caption,
      color: colors.primary,
      fontWeight: "600",
    },
    categoriesContainer: { height: 160, marginBottom: SPACING.lg },
    categoryCard: {
      width: 100,
      alignItems: "center",
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      ...SHADOW,
    },
    categoryImageContainer: {
      width: 60,
      height: 60,
      borderRadius: RADIUS.md,
      backgroundColor: `${colors.primary}15`,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: SPACING.sm,
    },
    categoryName: {
      ...TYPOGRAPHY.caption,
      color: colors.textPrimary,
      fontWeight: "600",
      textAlign: "center",
      marginBottom: SPACING.xs,
    },
    categoryBadge: {
      backgroundColor: colors.primary,
      paddingVertical: SPACING.xs,
      paddingHorizontal: SPACING.sm,
      borderRadius: RADIUS.sm,
    },
    categoryCount: { color: colors.white, fontSize: 11, fontWeight: "600" },
    restaurantCardWrapper: {
      marginHorizontal: SPACING.sm,
      marginBottom: SPACING.md,
    },
    restaurantCard: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      ...SHADOW,
    },
    restaurantHeader: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: SPACING.md,
    },
    restaurantImagePlaceholder: {
      width: 56,
      height: 56,
      borderRadius: RADIUS.md,
      backgroundColor: `${colors.primary}15`,
      justifyContent: "center",
      alignItems: "center",
      marginRight: SPACING.md,
    },
    restaurantInfo: { flex: 1 },
    restaurantName: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
      marginBottom: SPACING.xs,
    },
    ratingBadge: {
      flexDirection: "row",
      backgroundColor: colors.primary,
      paddingVertical: SPACING.xs,
      paddingHorizontal: SPACING.sm,
      borderRadius: RADIUS.sm,
      alignItems: "center",
      gap: SPACING.xs,
      alignSelf: "flex-start",
    },
    ratingBadgeText: { color: colors.white, fontSize: 12, fontWeight: "600" },
    deliveryBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.xs,
      backgroundColor: `${colors.primary}15`,
      paddingVertical: SPACING.xs,
      paddingHorizontal: SPACING.sm,
      borderRadius: RADIUS.sm,
    },
    deliveryTime: {
      ...TYPOGRAPHY.caption,
      color: colors.primary,
      fontWeight: "600",
    },
    restaurantDetails: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: SPACING.sm,
      paddingBottom: SPACING.sm,
      borderBottomColor: colors.border,
      borderBottomWidth: 1,
    },
    detailItem: { flexDirection: "row", alignItems: "center", gap: SPACING.xs },
    detailText: { ...TYPOGRAPHY.caption, color: colors.textMuted },
    detailDivider: { marginHorizontal: SPACING.sm, color: colors.border },
    promoBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.xs,
      backgroundColor: `${colors.primary}15`,
      paddingVertical: SPACING.sm,
      paddingHorizontal: SPACING.md,
      borderRadius: RADIUS.md,
    },
    promoText: {
      ...TYPOGRAPHY.caption,
      color: colors.primary,
      fontWeight: "600",
    },
  }),
);

export default function HomeScreen({ navigation }: any) {
  const styles = useStyles();
  const colors = useAppColors();
  const unreadCount = useNotificationStore((state) => state.unreadCount());
  const addItem = useCartStore((state) => state.addItem);

  const [restaurants, setRestaurants] = React.useState<any[]>([]);
  const [searchQuery, setSearchQuery] = React.useState("");

  const handleRefresh = async () => {
    try {
      const response = await getAllRestaurants();
      const cartResponse = await getCart();
      if (cartResponse.data.cart !== null) {
        // Handle cart sync if needed
      }
      setRestaurants(response.restaurants);
    } catch (error) {
      console.error("Error fetching restaurants:", error);
    }
  };

  // Optimization: Debounced search logic
  useEffect(() => {
    if (!searchQuery) {
      // Re-fetch or reset to initial if search is empty
      const fetchInitial = async () => {
        const response = await getAllRestaurants();
        setRestaurants(response.restaurants);
      };
      fetchInitial();
      return;
    }

    const timer = setTimeout(() => {
      // In a real app, this might be an API call
      // For now, we filter the local state or static data
      const filtered = restaurants.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
      setRestaurants(filtered);
    }, 500); // 500ms debounce

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    handleRefresh();
  }, []);

  const renderHeader = () => (
    <View style={styles.content}>
      {/* Header with Notification */}
      <View style={styles.topBar}>
        <View>
          <Text style={TYPOGRAPHY.h1}>Food App</Text>
          <Text style={styles.subtitle}>Delivering to your doorstep</Text>
        </View>
        <TouchableOpacity
          style={styles.notificationIcon}
          onPress={() => navigation.navigate("Notifications")}
        >
          <Ionicons name="notifications" size={24} color={colors.textPrimary} />
          {unreadCount > 0 && (
            <View style={styles.notificationBadge}>
              <Text style={styles.badgeText}>
                {unreadCount > 9 ? "9+" : unreadCount}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Search Input - Clickable */}
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={colors.textMuted} />
          <TextInput
            placeholder="Search restaurants or dishes"
            placeholderTextColor={colors.textMuted}
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </KeyboardAvoidingView>

      {/* Restaurants Section Title */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Popular Restaurants</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Search")}>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <Screen>
      <FlatList
        data={restaurants}
        keyExtractor={(item) => item._id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: SPACING.lg }}
        ListHeaderComponent={renderHeader}
        // Optimization: Enabled scrolling and removed nesting inside ScrollView via Screen/PullToRefresh if possible
        // Note: PullToRefresh needs to be compatible with FlatList
        refreshing={false}
        onRefresh={handleRefresh}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.restaurantCardWrapper}
            onPress={() =>
              navigation.navigate("RestaurantDetails", {
                restaurantName: item.name,
                restaurantRating: item.rating,
                restaurantsId: item._id,
              })
            }
            activeOpacity={0.7}
          >
            <View style={styles.restaurantCard}>
              {/* Restaurant Header */}
              <View style={styles.restaurantHeader}>
                <View style={styles.restaurantImagePlaceholder}>
                  <Ionicons
                    name="restaurant"
                    size={32}
                    color={colors.primary}
                  />
                </View>

                <View style={styles.restaurantInfo}>
                  <Text style={styles.restaurantName}>{item.name}</Text>
                  <View style={styles.ratingBadge}>
                    <Ionicons name="star" size={14} color={colors.white} />
                    <Text style={styles.ratingBadgeText}>{item.rating}</Text>
                  </View>
                </View>

                <View style={styles.deliveryBadge}>
                  <Ionicons
                    name="time-outline"
                    size={14}
                    color={colors.primary}
                  />
                  <Text style={styles.deliveryTime}>30 mins</Text>
                </View>
              </View>

              {/* Restaurant Details */}
              <View style={styles.restaurantDetails}>
                <View style={styles.detailItem}>
                  <Ionicons
                    name="pin-outline"
                    size={12}
                    color={colors.textMuted}
                  />
                  <Text style={styles.detailText}>2.5 km away</Text>
                </View>
                <Text style={styles.detailDivider}>•</Text>
                <View style={styles.detailItem}>
                  <Ionicons
                    name="leaf-outline"
                    size={12}
                    color={colors.textMuted}
                  />
                  <Text style={styles.detailText}>Multi-cuisine</Text>
                </View>
              </View>

              {/* Promo Badge */}
              <View style={styles.promoBadge}>
                <Ionicons
                  name="gift-outline"
                  size={12}
                  color={colors.primary}
                />
                <Text style={styles.promoText}>
                  Save 30% on orders above ₹300
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </Screen>
  );
}
