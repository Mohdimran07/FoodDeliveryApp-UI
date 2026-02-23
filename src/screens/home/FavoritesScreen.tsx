import React from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/layout/Screen";
import { SPACING, TYPOGRAPHY, RADIUS } from "../../theme";
import type { AppColors } from "../../theme";
import { SHADOW } from "../../theme/shadows";
import { useFavoriteStore } from "../../store/favoriteStore";
import { makeStyles } from "../../utils/makeStyles";
import { useAppColors } from "../../context/ThemeContext";

const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: SPACING.screenPadding,
      marginBottom: SPACING.md,
    },
    backButton: {
      padding: SPACING.sm,
      marginLeft: -SPACING.sm,
    },
    title: {
      ...TYPOGRAPHY.h2,
      color: colors.textPrimary,
      flex: 1,
      textAlign: "center",
    },
    badgeCount: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      width: 24,
      height: 24,
      justifyContent: "center",
      alignItems: "center",
    },
    badgeText: {
      color: colors.white,
      fontWeight: "bold",
      fontSize: 12,
    },
    listContent: {
      paddingHorizontal: SPACING.screenPadding,
      paddingBottom: SPACING.xl,
      gap: SPACING.md,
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
      color: colors.textPrimary,
    },
    emptySubtitle: {
      ...TYPOGRAPHY.body,
      color: colors.textMuted,
      textAlign: "center",
      marginBottom: SPACING.lg,
    },
    exploreButton: {
      backgroundColor: colors.primary,
      paddingVertical: SPACING.md,
      paddingHorizontal: SPACING.lg,
      borderRadius: RADIUS.lg,
      ...SHADOW,
    },
    buttonText: {
      color: colors.white,
      textAlign: "center",
      ...TYPOGRAPHY.h2,
    },
    favoriteCardWrapper: {
      borderRadius: RADIUS.lg,
      overflow: "hidden",
    },
    favoriteCard: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: colors.card,
      borderRadius: RADIUS.lg,
      padding: SPACING.md,
      ...SHADOW,
    },
    cardContent: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
    },
    iconContainer: {
      width: 56,
      height: 56,
      borderRadius: RADIUS.md,
      backgroundColor: colors.primary,
      justifyContent: "center",
      alignItems: "center",
      marginRight: SPACING.md,
    },
    info: {
      flex: 1,
      gap: SPACING.xs,
    },
    favoriteName: {
      ...TYPOGRAPHY.h2,
      color: colors.textPrimary,
    },
    cuisine: {
      ...TYPOGRAPHY.caption,
      color: colors.textMuted,
    },
    ratingContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.xs,
    },
    rating: {
      ...TYPOGRAPHY.caption,
      color: colors.textMuted,
      fontWeight: "600",
    },
    removeButton: {
      padding: SPACING.sm,
      marginLeft: SPACING.sm,
    },
  }),
);

const FavoritesScreen = ({ navigation }: any) => {
  const styles = useStyles();
  const colors = useAppColors();
  const favorites = useFavoriteStore((state) => state.favorites);
  const removeFavorite = useFavoriteStore((state) => state.removeFavorite);
  const [refreshing, setRefreshing] = React.useState(false);

  const handleNavigate = (item: any) => {
    if (item.type === "restaurant") {
      navigation.navigate("RestaurantStack", {
        screen: "RestaurantDetails",
        params: {
          restaurantName: item.name,
          restaurantRating: item.rating,
          restaurantsId: item.id,
        },
      });
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setRefreshing(false);
  };

  return (
    <Screen>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Your Favorites</Text>
        {favorites.length > 0 && (
          <View style={styles.badgeCount}>
            <Text style={styles.badgeText}>{favorites.length}</Text>
          </View>
        )}
      </View>

      {favorites.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons
            name="heart-outline"
            size={64}
            color={colors.textMuted}
            style={{ marginBottom: SPACING.md }}
          />
          <Text style={styles.emptyTitle}>No Favorites Yet</Text>
          <Text style={styles.emptySubtitle}>
            Tap the heart icon to save your favorite restaurants and dishes
          </Text>
          <TouchableOpacity
            style={styles.exploreButton}
            onPress={() => navigation.navigate("Home")}
          >
            <Text style={styles.buttonText}>Explore Restaurants</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={colors.primary}
            />
          }
          renderItem={({ item }) => (
            <View style={styles.favoriteCardWrapper}>
              <TouchableOpacity
                style={styles.favoriteCard}
                onPress={() => handleNavigate(item)}
                activeOpacity={0.7}
              >
                <View style={styles.cardContent}>
                  <View style={styles.iconContainer}>
                    <Ionicons
                      name={
                        item.type === "restaurant" ? "restaurant" : "fast-food"
                      }
                      size={28}
                      color={colors.white}
                    />
                  </View>
                  <View style={styles.info}>
                    <Text style={styles.favoriteName} numberOfLines={1}>
                      {item.name}
                    </Text>
                    {item.cuisine && (
                      <Text style={styles.cuisine} numberOfLines={1}>
                        {item.cuisine}
                      </Text>
                    )}
                    <View style={styles.ratingContainer}>
                      <Ionicons name="star" size={14} color="#FFC107" />
                      <Text style={styles.rating}>{item.rating}</Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeFavorite(item.id)}
                >
                  <Ionicons
                    name="close-circle"
                    size={24}
                    color={colors.error}
                  />
                </TouchableOpacity>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </Screen>
  );
};

export default FavoritesScreen;
