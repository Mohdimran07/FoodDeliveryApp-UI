import React, { useState, useMemo } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/layout/Screen";
import { PullToRefresh } from "../../components/PullToRefresh";
import { RADIUS, SPACING, TYPOGRAPHY } from "../../theme";
import { SHADOW } from "../../theme/shadows";
import type { AppColors } from "../../theme";
import { RESTAURANTS } from "../../constants";
import { makeStyles } from "../../utils/makeStyles";
import { useAppColors } from "../../context/ThemeContext";

const { width } = Dimensions.get("window");

const MENU_ITEMS = [
  {
    id: "1",
    name: "Margherita Pizza",
    restaurant: "Pizza Palace",
    rating: 4.6,
  },
  { id: "2", name: "Butter Chicken", restaurant: "Spicy Hub", rating: 4.5 },
  { id: "3", name: "Biryani", restaurant: "Taj Cuisine", rating: 4.7 },
  { id: "4", name: "Cheese Burger", restaurant: "Burger House", rating: 4.2 },
  { id: "5", name: "Fish Curry", restaurant: "Sea Food Palace", rating: 4.4 },
  { id: "6", name: "Fried Rice", restaurant: "Dragon Garden", rating: 4.3 },
];

const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    container: { flex: 1 },
    header: {
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.md,
      borderBottomColor: colors.border,
      borderBottomWidth: 1,
    },
    searchBox: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      paddingHorizontal: SPACING.md,
      borderWidth: 1,
      borderColor: colors.border,
      ...SHADOW,
    },
    searchInput: {
      flex: 1,
      paddingVertical: SPACING.md,
      paddingHorizontal: SPACING.sm,
      ...TYPOGRAPHY.body,
      color: colors.textPrimary,
    },
    tabsContainer: {
      flexDirection: "row",
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.md,
      gap: SPACING.sm,
    },
    tab: {
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.sm,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.card,
    },
    activeTab: { backgroundColor: colors.primary, borderColor: colors.primary },
    tabText: {
      ...TYPOGRAPHY.caption,
      color: colors.textSecondary,
      fontWeight: "600",
    },
    activeTabText: { color: colors.white },
    emptyState: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: SPACING.lg,
      marginTop: 100,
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
      marginBottom: SPACING.lg,
    },
    recentSection: { width: "100%", marginTop: SPACING.xl },
    sectionTitle: {
      ...TYPOGRAPHY.h3,
      marginBottom: SPACING.md,
      color: colors.textPrimary,
    },
    tagContainer: { flexDirection: "row", flexWrap: "wrap", gap: SPACING.sm },
    tag: {
      paddingVertical: SPACING.sm,
      paddingHorizontal: SPACING.md,
      backgroundColor: colors.primary,
      borderRadius: RADIUS.md,
    },
    tagText: { ...TYPOGRAPHY.caption, color: colors.white, fontWeight: "600" },
    resultCard: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.md,
      borderBottomColor: colors.border,
      borderBottomWidth: 1,
    },
    resultIconContainer: {
      width: 48,
      height: 48,
      borderRadius: RADIUS.md,
      backgroundColor: `${colors.primary}15`,
      justifyContent: "center",
      alignItems: "center",
      marginRight: SPACING.md,
    },
    resultContent: { flex: 1 },
    resultName: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
      marginBottom: SPACING.xs,
    },
    resultSubtitle: { ...TYPOGRAPHY.caption, color: colors.textSecondary },
    resultRating: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.xs,
    },
    ratingText: {
      ...TYPOGRAPHY.caption,
      color: colors.textPrimary,
      fontWeight: "600",
    },
    noResults: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: SPACING.xl,
      marginTop: 100,
    },
    noResultsText: {
      ...TYPOGRAPHY.body,
      color: colors.textSecondary,
      textAlign: "center",
    },
  }),
);

const SearchScreen = ({ navigation }: any) => {
  const styles = useStyles();
  const colors = useAppColors();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "restaurants" | "dishes">(
    "all",
  );
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const filteredResults = useMemo(() => {
    const query = searchQuery.toLowerCase();
    if (query === "") return { restaurants: [], dishes: [] };

    let restaurants = RESTAURANTS.filter((r) =>
      r.name.toLowerCase().includes(query),
    );
    let dishes = MENU_ITEMS.filter((item) =>
      item.name.toLowerCase().includes(query),
    );

    if (activeFilters.includes("Rating 4.5+")) {
      restaurants = restaurants.filter((r) => r.rating >= 4.5);
      dishes = dishes.filter((d) => d.rating >= 4.5);
    }

    return { restaurants, dishes };
  }, [searchQuery, activeFilters]);

  const getDisplayResults = () => {
    if (activeTab === "restaurants") return filteredResults.restaurants;
    if (activeTab === "dishes") return filteredResults.dishes;
    return [
      ...filteredResults.restaurants.map((r) => ({
        ...r,
        type: "restaurant",
        id: r._id,
      })),
      ...filteredResults.dishes.map((d) => ({ ...d, type: "dish", id: d.id })),
    ];
  };

  const displayResults = getDisplayResults();
  const hasResults = searchQuery.length > 0;

  const handleRefresh = async () => {};

  return (
    <Screen>
      <PullToRefresh onRefresh={handleRefresh} style={styles.container}>
        <View style={styles.header}>
          <View style={styles.searchBox}>
            <Ionicons name="search" size={20} color={colors.textMuted} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search restaurants or dishes"
              placeholderTextColor={colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery("")}>
                <Ionicons
                  name="close-circle"
                  size={20}
                  color={colors.textMuted}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {hasResults && (
          <View style={styles.tabsContainer}>
            {["all", "restaurants", "dishes"].map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, activeTab === tab && styles.activeTab]}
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
        )}

        {!hasResults ? (
          <View style={styles.emptyState}>
            <Ionicons
              name="search"
              size={64}
              color={colors.textMuted}
              style={{ marginBottom: SPACING.md }}
            />
            <Text style={styles.emptyTitle}>
              Search for restaurants or dishes
            </Text>
            <Text style={styles.emptySubtitle}>
              Type in the search box to find what you're looking for
            </Text>
            <View style={styles.recentSection}>
              <Text style={styles.sectionTitle}>Popular Searches</Text>
              <View style={styles.tagContainer}>
                {["Pizza", "Biryani", "Burger", "Chinese", "Desserts"].map(
                  (tag) => (
                    <TouchableOpacity
                      key={tag}
                      style={styles.tag}
                      onPress={() => setSearchQuery(tag)}
                    >
                      <Text style={styles.tagText}>{tag}</Text>
                    </TouchableOpacity>
                  ),
                )}
              </View>
            </View>
          </View>
        ) : (
          <FlatList
            data={displayResults}
            keyExtractor={(item: any) => `${item.type}-${item.id}`}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
            renderItem={({ item }: any) => (
              <TouchableOpacity
                style={styles.resultCard}
                onPress={() => {
                  if (item.type === "restaurant") {
                    navigation.navigate("RestaurantDetails", {
                      restaurantName: item.name,
                      restaurantRating: item.rating,
                    });
                  } else if (item.type === "dish") {
                    navigation.navigate("RestaurantDetails", {
                      restaurantName: item.restaurant,
                      restaurantRating: item.rating,
                    });
                  }
                }}
                activeOpacity={0.7}
              >
                <View style={styles.resultIconContainer}>
                  <Ionicons
                    name={
                      item.type === "restaurant" ? "restaurant" : "fast-food"
                    }
                    size={24}
                    color={colors.primary}
                  />
                </View>
                <View style={styles.resultContent}>
                  <Text style={styles.resultName}>{item.name}</Text>
                  <Text style={styles.resultSubtitle}>
                    {item.restaurant || item.cuisine || "Dish"}
                  </Text>
                </View>
                <View style={styles.resultRating}>
                  <Ionicons name="star" size={16} color={colors.primary} />
                  <Text style={styles.ratingText}>{item.rating}</Text>
                </View>
              </TouchableOpacity>
            )}
            ListEmptyComponent={
              <View style={styles.noResults}>
                <Ionicons
                  name="sad-outline"
                  size={48}
                  color={colors.textMuted}
                  style={{ marginBottom: SPACING.md }}
                />
                <Text style={styles.noResultsText}>
                  No results found for "{searchQuery}"
                </Text>
              </View>
            }
          />
        )}
      </PullToRefresh>
    </Screen>
  );
};

export default SearchScreen;
