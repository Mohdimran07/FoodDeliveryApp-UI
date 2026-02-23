import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS, SHADOW } from "../../theme";
import Screen from "../../components/layout/Screen";

const MENU_CATEGORIES = [
  { id: "1", name: "All", icon: "grid" },
  { id: "2", name: "Pizza", icon: "restaurant" },
  { id: "3", name: "Desserts", icon: "cake" },
  { id: "4", name: "Beverages", icon: "wine" },
  { id: "5", name: "Sides", icon: "leaf" },
];

const MENU_ITEMS = [
  {
    id: "1",
    name: "Margherita Pizza",
    category: "Pizza",
    price: 299,
    rating: 4.7,
    reviews: 156,
    isVeg: true,
    image: "🍕",
  },
  {
    id: "2",
    name: "Pepperoni Pizza",
    category: "Pizza",
    price: 349,
    rating: 4.6,
    reviews: 134,
    isVeg: false,
    image: "🍕",
  },
  {
    id: "3",
    name: "Chocolate Lava Cake",
    category: "Desserts",
    price: 199,
    rating: 4.9,
    reviews: 89,
    isVeg: true,
    image: "🍰",
  },
  {
    id: "4",
    name: "Coca Cola",
    category: "Beverages",
    price: 50,
    rating: 4.5,
    reviews: 45,
    isVeg: true,
    image: "🥤",
  },
  {
    id: "5",
    name: "Garlic Bread",
    category: "Sides",
    price: 99,
    rating: 4.6,
    reviews: 78,
    isVeg: true,
    image: "🍞",
  },
];

export default function MenuFiltersScreen({ navigation }: any) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState<"relevance" | "price" | "rating">(
    "relevance"
  );
  const [showVegOnly, setShowVegOnly] = useState(false);

  const filteredItems = MENU_ITEMS.filter((item) => {
    const categoryMatch =
      selectedCategory === "All" || item.category === selectedCategory;
    const vegMatch = !showVegOnly || item.isVeg;
    return categoryMatch && vegMatch;
  }).sort((a, b) => {
    if (sortBy === "price") return a.price - b.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  const MenuItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.menuCard}
      onPress={() => navigation.navigate("ItemCustomization", { item })}
    >
      <View style={styles.imageContainer}>
        <Text style={styles.itemImage}>{item.image}</Text>
        {item.isVeg && (
          <View style={styles.vegBadge}>
            <Text style={styles.vegText}>🌱</Text>
          </View>
        )}
      </View>

      <View style={styles.itemInfo}>
        <Text style={styles.itemName} numberOfLines={2}>
          {item.name}
        </Text>

        <View style={styles.ratingRow}>
          <Ionicons name="star" size={14} color="#FFB800" />
          <Text style={styles.rating}>{item.rating}</Text>
          <Text style={styles.reviews}>({item.reviews})</Text>
        </View>

        <View style={styles.priceContainer}>
          <Text style={styles.price}>₹{item.price}</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate("ItemCustomization", { item })}
          >
            <Ionicons name="add" size={18} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <Screen>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={28} color={COLORS.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Menu</Text>
          <View style={{ width: 28 }} />
        </View>

        {/* Filter & Sort Controls */}
        <View style={styles.controlsBar}>
          <TouchableOpacity
            style={[
              styles.vegToggle,
              showVegOnly && styles.vegToggleActive,
            ]}
            onPress={() => setShowVegOnly(!showVegOnly)}
          >
            <Text style={styles.vegToggleIcon}>🌱</Text>
            <Text
              style={[
                styles.vegToggleText,
                showVegOnly && styles.vegToggleTextActive,
              ]}
            >
              Veg Only
            </Text>
          </TouchableOpacity>

          <View style={styles.sortSelector}>
            <Ionicons name="arrow-down" size={16} color={COLORS.primary} />
            <TouchableOpacity>
              <Text style={styles.sortText}>
                {sortBy === "relevance"
                  ? "Relevance"
                  : sortBy === "price"
                  ? "Price"
                  : "Rating"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Category Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScroll}
          contentContainerStyle={styles.categoriesContent}
        >
          {MENU_CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.categoryTab,
                selectedCategory === cat.name && styles.categoryTabActive,
              ]}
              onPress={() => setSelectedCategory(cat.name)}
            >
              <Ionicons
                name={cat.icon as any}
                size={18}
                color={
                  selectedCategory === cat.name
                    ? COLORS.white
                    : COLORS.primary
                }
              />
              <Text
                style={[
                  styles.categoryTabText,
                  selectedCategory === cat.name &&
                    styles.categoryTabTextActive,
                ]}
              >
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Menu Items Grid */}
        <FlatList
          data={filteredItems}
          renderItem={({ item }) => <MenuItem item={item} />}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.gridContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons
                name="restaurant"
                size={64}
                color={COLORS.textSecondary}
              />
              <Text style={styles.emptyText}>No items found</Text>
              <Text style={styles.emptySubtext}>
                Try a different category or filter
              </Text>
            </View>
          }
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  headerTitle: {
    ...TYPOGRAPHY.h3,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },

  controlsBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: SPACING.md,
  },

  vegToggle: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  vegToggleActive: {
    backgroundColor: `${COLORS.primary}20`,
    borderColor: COLORS.primary,
  },

  vegToggleIcon: {
    fontSize: 16,
  },

  vegToggleText: {
    ...TYPOGRAPHY.caption,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },

  vegToggleTextActive: {
    color: COLORS.primary,
  },

  sortSelector: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  sortText: {
    ...TYPOGRAPHY.caption,
    fontWeight: "600",
    color: COLORS.primary,
  },

  categoriesScroll: {
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  categoriesContent: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    gap: SPACING.md,
  },

  categoryTab: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  categoryTabActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  categoryTabText: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    color: COLORS.primary,
  },

  categoryTabTextActive: {
    color: COLORS.white,
  },

  gridContent: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
    gap: SPACING.md,
  },

  gridRow: {
    gap: SPACING.md,
    justifyContent: "space-between",
  },

  menuCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    overflow: "hidden",
    ...SHADOW,
  },

  imageContainer: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  itemImage: {
    fontSize: 50,
  },

  vegBadge: {
    position: "absolute",
    top: SPACING.sm,
    right: SPACING.sm,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  vegText: {
    fontSize: 16,
  },

  itemInfo: {
    padding: SPACING.md,
  },

  itemName: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    marginBottom: SPACING.md,
  },

  rating: {
    ...TYPOGRAPHY.caption,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },

  reviews: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },

  priceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  price: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.primary,
  },

  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: SPACING.xl * 2,
    marginTop: SPACING.xl,
  },

  emptyText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    marginTop: SPACING.lg,
    fontWeight: "700",
  },

  emptySubtext: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
  },
});
