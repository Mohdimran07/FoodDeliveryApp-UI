import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/layout/Screen";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS } from "../../theme";
import { SHADOW } from "../../theme/shadows";
import { CATEGORIES } from "../../constants";
import { getAllRestaurants } from "../../services/restaurantService";
import RestaurantCard from "../../components/RestaurantCard";

const { width } = Dimensions.get("window");

const CategoryScreen = ({ navigation }: any) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchRestaurants = async () => {
    try {
      const response = await getAllRestaurants();
      setRestaurants(response.restaurants);
      if (!selectedCategory) {
        setFilteredRestaurants(response.restaurants);
      } else {
        filterByCategory(response.restaurants, selectedCategory);
      }
    } catch (error) {
      console.error("Error fetching restaurants:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const filterByCategory = (items: any[], category: string) => {
    const filtered = items.filter((restaurant: any) =>
      restaurant.cuisine?.toLowerCase().includes(category.toLowerCase())
    );
    setFilteredRestaurants(filtered);
  };

  const handleCategoryPress = (categoryId: string) => {
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
      setFilteredRestaurants(restaurants);
    } else {
      setSelectedCategory(categoryId);
      filterByCategory(restaurants, categoryId);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchRestaurants();
  };

  const handleRestaurantPress = (restaurant: any) => {
    navigation.navigate("RestaurantStack", {
      screen: "RestaurantDetails",
      params: {
        restaurantName: restaurant.name,
        restaurantRating: restaurant.rating,
        restaurantsId: restaurant._id,
      },
    });
  };

  return (
    <Screen>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Categories</Text>
        <View style={styles.headerSpacer} />
      </View>

      <FlatList
        data={CATEGORIES}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.categoriesContainer}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoryItem,
              selectedCategory === item.id && styles.categoryItemActive,
            ]}
            onPress={() => handleCategoryPress(item.id)}
          >
            <View
              style={[
                styles.categoryIconContainer,
                selectedCategory === item.id &&
                  styles.categoryIconContainerActive,
              ]}
            >
              <Ionicons
                name="restaurant"
                size={24}
                color={
                  selectedCategory === item.id
                    ? COLORS.white
                    : COLORS.primary
                }
              />
            </View>
            <Text
              style={[
                styles.categoryItemText,
                selectedCategory === item.id && styles.categoryItemTextActive,
              ]}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />

      <View style={styles.divider} />

      <View style={styles.resultsHeader}>
        <Text style={styles.resultsTitle}>
          {selectedCategory
            ? `${selectedCategory} Restaurants`
            : "All Restaurants"}
        </Text>
        <Text style={styles.resultsCount}>({filteredRestaurants.length})</Text>
      </View>

      <FlatList
        data={filteredRestaurants}
        keyExtractor={(item) => item._id}
        scrollEnabled={true}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.restaurantsContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={COLORS.primary}
          />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.restaurantWrapper}
            onPress={() => handleRestaurantPress(item)}
            activeOpacity={0.7}
          >
            <RestaurantCard restaurant={item} />
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          !loading ? (
            <View style={styles.emptyContainer}>
              <Ionicons
                name="restaurant-outline"
                size={48}
                color={COLORS.textMuted}
              />
              <Text style={styles.emptyText}>
                No restaurants found in this category
              </Text>
            </View>
          ) : null
        }
      />
    </Screen>
  );
};

export default CategoryScreen;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.screenPadding,
  },
  backButton: {
    padding: SPACING.sm,
    marginLeft: -SPACING.sm,
  },
  headerTitle: {
    ...TYPOGRAPHY.h2,
    textAlign: "center",
    flex: 1,
  },
  headerSpacer: {
    width: 40,
  },
  categoriesContainer: {
    gap: SPACING.md,
    paddingHorizontal: SPACING.screenPadding,
    paddingBottom: SPACING.md,
  },
  categoryItem: {
    alignItems: "center",
    gap: SPACING.sm,
  },
  categoryItemActive: {
    opacity: 1,
  },
  categoryIconContainer: {
    width: 60,
    height: 60,
    borderRadius: RADIUS.lg,
    backgroundColor: `${COLORS.primary}10`,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryIconContainerActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryItemText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    maxWidth: 70,
    textAlign: "center",
  },
  categoryItemTextActive: {
    ...TYPOGRAPHY.captionSemibold,
    color: COLORS.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.screenPadding,
    marginBottom: SPACING.md,
  },
  resultsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    paddingHorizontal: SPACING.screenPadding,
    marginBottom: SPACING.md,
  },
  resultsTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
  },
  resultsCount: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  restaurantsContainer: {
    paddingHorizontal: SPACING.screenPadding,
    paddingBottom: SPACING.xl,
    gap: SPACING.md,
  },
  restaurantWrapper: {
    borderRadius: RADIUS.lg,
    overflow: "hidden",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 80,
    gap: SPACING.md,
  },
  emptyText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
    textAlign: "center",
  },
});