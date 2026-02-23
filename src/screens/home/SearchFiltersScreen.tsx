import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Slider,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS, SHADOW } from "../../theme";
import Screen from "../../components/layout/Screen";
import { PullToRefresh } from "../../components/PullToRefresh";

export default function SearchFiltersScreen({ route, navigation }: any) {
  const { query } = route.params || { query: "" };

  const [priceRange, setPriceRange] = useState([100, 500]);
  const [selectedRating, setSelectedRating] = useState(0);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [selectedSort, setSelectedSort] = useState("relevance");

  const CUISINES = [
    "Italian",
    "Chinese",
    "Indian",
    "Mexican",
    "Thai",
    "Japanese",
    "Continental",
    "Fast Food",
  ];

  const SORT_OPTIONS = [
    { id: "relevance", label: "Relevance" },
    { id: "rating", label: "Highest Rated" },
    { id: "delivery", label: "Fastest Delivery" },
    { id: "price-low", label: "Price: Low to High" },
    { id: "price-high", label: "Price: High to Low" },
  ];

  const RATINGS = [
    { value: 0, label: "All Ratings" },
    { value: 4.5, label: "4.5+ ⭐" },
    { value: 4.0, label: "4.0+ ⭐" },
    { value: 3.5, label: "3.5+ ⭐" },
  ];

  const toggleCuisine = (cuisine: string) => {
    if (selectedCuisines.includes(cuisine)) {
      setSelectedCuisines(selectedCuisines.filter((c) => c !== cuisine));
    } else {
      setSelectedCuisines([...selectedCuisines, cuisine]);
    }
  };

  const handleReset = () => {
    setPriceRange([100, 500]);
    setSelectedRating(0);
    setSelectedCuisines([]);
    setSelectedSort("relevance");
  };

  const handleApply = () => {
    // Apply filters and navigate back
    navigation.goBack();
  };

  const handleRefresh = async () => {
    // Reload filter options
    // In a real app, you would fetch fresh filter data from your API
    handleReset();
  };

  return (
    <Screen>
      <PullToRefresh onRefresh={handleRefresh}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name="chevron-back" size={28} color={COLORS.primary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Filters & Sort</Text>
            <TouchableOpacity onPress={handleReset}>
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.content}>
              {/* Sorting Section */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Sort By</Text>
                <View style={styles.optionsContainer}>
                  {SORT_OPTIONS.map((option) => (
                    <TouchableOpacity
                      key={option.id}
                      style={[
                        styles.optionItem,
                        selectedSort === option.id && styles.optionItemActive,
                      ]}
                      onPress={() => setSelectedSort(option.id)}
                    >
                      <View
                        style={[
                          styles.radio,
                          selectedSort === option.id && styles.radioActive,
                        ]}
                      >
                        {selectedSort === option.id && (
                          <View style={styles.radioDot} />
                        )}
                      </View>
                      <Text
                        style={[
                          styles.optionText,
                          selectedSort === option.id && styles.optionTextActive,
                        ]}
                      >
                        {option.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Rating Filter */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Rating</Text>
                <View style={styles.optionsContainer}>
                  {RATINGS.map((rating) => (
                    <TouchableOpacity
                      key={rating.value}
                      style={[
                        styles.optionItem,
                        selectedRating === rating.value &&
                          styles.optionItemActive,
                      ]}
                      onPress={() => setSelectedRating(rating.value)}
                    >
                      <View
                        style={[
                          styles.radio,
                          selectedRating === rating.value && styles.radioActive,
                        ]}
                      >
                        {selectedRating === rating.value && (
                          <View style={styles.radioDot} />
                        )}
                      </View>
                      <Text
                        style={[
                          styles.optionText,
                          selectedRating === rating.value &&
                            styles.optionTextActive,
                        ]}
                      >
                        {rating.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Price Range Filter */}
              <View style={styles.section}>
                <View style={styles.priceHeader}>
                  <Text style={styles.sectionTitle}>Price Range</Text>
                  <Text style={styles.priceValue}>
                    ₹{Math.round(priceRange[0])} - ₹{Math.round(priceRange[1])}
                  </Text>
                </View>

                <View style={styles.sliderContainer}>
                  <Slider
                    style={styles.slider}
                    minimumValue={0}
                    maximumValue={1000}
                    step={10}
                    minimumTrackTintColor={COLORS.primary}
                    maximumTrackTintColor={COLORS.border}
                    value={priceRange[0]}
                    onValueChange={(value) =>
                      setPriceRange([value, priceRange[1]])
                    }
                  />
                </View>

                <View style={styles.sliderContainer}>
                  <Slider
                    style={styles.slider}
                    minimumValue={0}
                    maximumValue={1000}
                    step={10}
                    minimumTrackTintColor={COLORS.primary}
                    maximumTrackTintColor={COLORS.border}
                    value={priceRange[1]}
                    onValueChange={(value) =>
                      setPriceRange([priceRange[0], value])
                    }
                  />
                </View>

                <View style={styles.priceLabels}>
                  <Text style={styles.priceLabel}>₹0</Text>
                  <Text style={styles.priceLabel}>₹1000+</Text>
                </View>
              </View>

              {/* Cuisines Filter */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Cuisines</Text>
                <View style={styles.cuisinesGrid}>
                  {CUISINES.map((cuisine) => (
                    <TouchableOpacity
                      key={cuisine}
                      style={[
                        styles.cuisineChip,
                        selectedCuisines.includes(cuisine) &&
                          styles.cuisineChipActive,
                      ]}
                      onPress={() => toggleCuisine(cuisine)}
                    >
                      <Text
                        style={[
                          styles.cuisineText,
                          selectedCuisines.includes(cuisine) &&
                            styles.cuisineTextActive,
                        ]}
                      >
                        {cuisine}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Active Filters Summary */}
              {(selectedCuisines.length > 0 ||
                selectedRating > 0 ||
                selectedSort !== "relevance") && (
                <View style={styles.activeSummary}>
                  <View style={styles.filterBadges}>
                    {selectedCuisines.map((cuisine) => (
                      <View key={cuisine} style={styles.badge}>
                        <Text style={styles.badgeText}>{cuisine}</Text>
                        <TouchableOpacity
                          onPress={() => toggleCuisine(cuisine)}
                        >
                          <Ionicons
                            name="close"
                            size={14}
                            color={COLORS.white}
                            style={{ marginLeft: SPACING.xs }}
                          />
                        </TouchableOpacity>
                      </View>
                    ))}

                    {selectedRating > 0 && (
                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>
                          {selectedRating}+ ⭐
                        </Text>
                        <TouchableOpacity onPress={() => setSelectedRating(0)}>
                          <Ionicons
                            name="close"
                            size={14}
                            color={COLORS.white}
                            style={{ marginLeft: SPACING.xs }}
                          />
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                </View>
              )}
            </View>
          </ScrollView>

          {/* Action Buttons */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
              <Text style={styles.applyText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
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

  resetText: {
    ...TYPOGRAPHY.body,
    color: COLORS.primary,
    fontWeight: "600",
  },

  content: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
  },

  section: {
    marginBottom: SPACING.xl,
  },

  sectionTitle: {
    ...TYPOGRAPHY.h3,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },

  optionsContainer: {
    gap: SPACING.md,
  },

  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    paddingVertical: SPACING.sm,
  },

  optionItemActive: {
    backgroundColor: `${COLORS.primary}10`,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    marginHorizontal: -SPACING.md,
    paddingHorizontal: SPACING.md,
  },

  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: "center",
    alignItems: "center",
  },

  radioActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary,
  },

  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.white,
  },

  optionText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    fontWeight: "500",
  },

  optionTextActive: {
    fontWeight: "700",
    color: COLORS.primary,
  },

  priceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.md,
  },

  priceValue: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.primary,
  },

  sliderContainer: {
    marginBottom: SPACING.md,
  },

  slider: {
    width: "100%",
    height: 40,
  },

  priceLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: SPACING.md,
  },

  priceLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },

  cuisinesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.md,
  },

  cuisineChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  cuisineChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  cuisineText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    fontWeight: "600",
  },

  cuisineTextActive: {
    color: COLORS.white,
  },

  activeSummary: {
    marginBottom: SPACING.lg,
  },

  filterBadges: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.sm,
  },

  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.primary,
  },

  badgeText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.white,
    fontWeight: "600",
  },

  footer: {
    flexDirection: "row",
    gap: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  cancelButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.background,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: "center",
  },

  cancelText: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },

  applyButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    ...SHADOW,
  },

  applyText: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.white,
  },
});
