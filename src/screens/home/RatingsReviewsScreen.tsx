import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  TextInput,
  Modal,
  Dimensions,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/layout/Screen";
import { PullToRefresh } from "../../components/PullToRefresh";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS } from "../../theme";
import { SHADOW } from "../../theme/shadows";

const { width } = Dimensions.get("window");

interface Review {
  id: string;
  userName: string;
  userImage?: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  itemName: string;
  restaurantName: string;
  verified: boolean;
  helpful: number;
}

const REVIEWS: Review[] = [
  {
    id: "1",
    userName: "Raj Kumar",
    rating: 5,
    title: "Excellent taste and quality!",
    comment:
      "The biryani was absolutely delicious. Fresh ingredients and perfect spice blend. Delivery was quick too!",
    date: "2 days ago",
    itemName: "Hyderabadi Biryani",
    restaurantName: "Taj Cuisine",
    verified: true,
    helpful: 24,
  },
  {
    id: "2",
    userName: "Priya Singh",
    rating: 4,
    title: "Good but a bit cold",
    comment:
      "Taste was amazing but arrived slightly cold. Still enjoyed it. Will order again for the taste.",
    date: "1 week ago",
    itemName: "Butter Chicken",
    restaurantName: "Spicy Hub",
    verified: true,
    helpful: 12,
  },
  {
    id: "3",
    userName: "Amit Patel",
    rating: 5,
    title: "Best pizza in town!",
    comment:
      "Crispy crust, fresh toppings, amazing cheese. This is definitely the best pizza I've had. Highly recommended!",
    date: "1 week ago",
    itemName: "Margherita Pizza",
    restaurantName: "Pizza Palace",
    verified: true,
    helpful: 45,
  },
  {
    id: "4",
    userName: "Neha Gupta",
    rating: 3,
    title: "Average experience",
    comment:
      "The burger was okay but nothing special. Could have been juicier. Price is a bit high for the quality.",
    date: "2 weeks ago",
    itemName: "Deluxe Burger",
    restaurantName: "Burger House",
    verified: true,
    helpful: 8,
  },
  {
    id: "5",
    userName: "Vikram Sharma",
    rating: 4,
    title: "Tasty and healthy!",
    comment:
      "Great combination of taste and health. Loved the salad and the dressing. Will definitely order again.",
    date: "3 weeks ago",
    itemName: "Greek Salad",
    restaurantName: "Health Kitchen",
    verified: true,
    helpful: 18,
  },
];

const RatingsReviewsScreen = ({ navigation }: any) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [sortBy, setSortBy] = useState<"recent" | "helpful" | "rating">(
    "recent"
  );

  const averageRating =
    REVIEWS.reduce((sum, r) => sum + r.rating, 0) / REVIEWS.length;
  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => {
    const count = REVIEWS.filter((r) => r.rating === star).length;
    return {
      star,
      count,
      percentage: (count / REVIEWS.length) * 100,
    };
  });

  const handleSubmitReview = () => {
    if (selectedRating === 0 || !reviewTitle.trim() || !reviewComment.trim()) {
      alert("Please fill all fields");
      return;
    }
    setModalVisible(false);
    setSelectedRating(0);
    setReviewTitle("");
    setReviewComment("");
    alert("Review submitted successfully!");
  };

  const getSortedReviews = () => {
    const reviews = [...REVIEWS];
    if (sortBy === "helpful") {
      return reviews.sort((a, b) => b.helpful - a.helpful);
    } else if (sortBy === "rating") {
      return reviews.sort((a, b) => b.rating - a.rating);
    }
    return reviews;
  };

  const sortedReviews = getSortedReviews();

  const handleRefresh = async () => {
    // Reload reviews
    // In a real app, you would fetch fresh reviews from your API
    console.log("Refreshing reviews...");
  };

  return (
    <Screen>
      <PullToRefresh onRefresh={handleRefresh} style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Reviews</Text>
        </View>

        <FlatList
          data={sortedReviews}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: SPACING.lg }}
          ListHeaderComponent={
            <>
              {/* Rating Summary */}
              <View style={styles.ratingSummary}>
                <View style={styles.ratingScore}>
                  <Text style={styles.averageRating}>
                    {averageRating.toFixed(1)}
                  </Text>
                  <View style={styles.starsContainer}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Ionicons
                        key={star}
                        name={star <= Math.round(averageRating) ? "star" : "star-outline"}
                        size={14}
                        color={COLORS.primary}
                      />
                    ))}
                  </View>
                  <Text style={styles.totalReviews}>
                    Based on {REVIEWS.length} reviews
                  </Text>
                </View>

                {/* Rating Distribution */}
                <View style={styles.ratingDistribution}>
                  {ratingDistribution.map((item) => (
                    <View key={item.star} style={styles.distributionRow}>
                      <View style={styles.starLabel}>
                        <Ionicons
                          name="star"
                          size={14}
                          color={COLORS.primary}
                        />
                        <Text style={styles.starCount}>{item.star}</Text>
                      </View>
                      <View style={styles.progressBar}>
                        <View
                          style={[
                            styles.progressFill,
                            { width: `${item.percentage}%` },
                          ]}
                        />
                      </View>
                      <Text style={styles.countText}>{item.count}</Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Write Review Button */}
              <TouchableOpacity
                style={styles.writeReviewButton}
                onPress={() => setModalVisible(true)}
              >
                <Ionicons name="add-circle" size={20} color={COLORS.white} />
                <Text style={styles.writeReviewText}>Write a Review</Text>
              </TouchableOpacity>

              {/* Sort Options */}
              <View style={styles.sortContainer}>
                <Text style={styles.sortLabel}>Sort by:</Text>
                <View style={styles.sortButtons}>
                  {["recent", "helpful", "rating"].map((option) => (
                    <TouchableOpacity
                      key={option}
                      style={[
                        styles.sortButton,
                        sortBy === option && styles.activeSortButton,
                      ]}
                      onPress={() =>
                        setSortBy(option as "recent" | "helpful" | "rating")
                      }
                    >
                      <Text
                        style={[
                          styles.sortButtonText,
                          sortBy === option && styles.activeSortButtonText,
                        ]}
                      >
                        {option.charAt(0).toUpperCase() + option.slice(1)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Reviews Header */}
              <View style={styles.reviewsHeader}>
                <Text style={styles.reviewsTitle}>Customer Reviews</Text>
              </View>
            </>
          }
          renderItem={({ item }) => (
            <View style={styles.reviewCard}>
              {/* Header */}
              <View style={styles.reviewHeader}>
                <View style={styles.userInfo}>
                  <View style={styles.userAvatar}>
                    <Text style={styles.avatarText}>
                      {item.userName.charAt(0)}
                    </Text>
                  </View>
                  <View style={styles.userDetails}>
                    <View style={styles.userNameRow}>
                      <Text style={styles.userName}>{item.userName}</Text>
                      {item.verified && (
                        <View style={styles.verifiedBadge}>
                          <Ionicons
                            name="checkmark"
                            size={12}
                            color={COLORS.white}
                          />
                          <Text style={styles.verifiedText}>Verified</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.reviewDate}>{item.date}</Text>
                  </View>
                </View>

                {/* Rating Stars */}
                <View style={styles.ratingStars}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Ionicons
                      key={star}
                      name={star <= item.rating ? "star" : "star-outline"}
                      size={16}
                      color={COLORS.primary}
                    />
                  ))}
                </View>
              </View>

              {/* Item Info */}
              <View style={styles.itemInfo}>
                <Ionicons
                  name="fast-food-outline"
                  size={14}
                  color={COLORS.textMuted}
                />
                <Text style={styles.itemText}>
                  {item.itemName} • {item.restaurantName}
                </Text>
              </View>

              {/* Review Content */}
              <Text style={styles.reviewTitle}>{item.title}</Text>
              <Text style={styles.reviewComment}>{item.comment}</Text>

              {/* Helpful Button */}
              <TouchableOpacity style={styles.helpfulButton}>
                <Ionicons name="thumbs-up-outline" size={14} color={COLORS.primary} />
                <Text style={styles.helpfulText}>
                  Helpful ({item.helpful})
                </Text>
              </TouchableOpacity>
            </View>
          )}
        />

        {/* Write Review Modal */}
        <Modal visible={modalVisible} animationType="slide">
          <Screen>
            <View style={styles.modalContainer}>
              {/* Modal Header */}
              <View style={styles.modalHeader}>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.modalTitle}>Write a Review</Text>
                <View style={{ width: 24 }} />
              </View>

              {/* Modal Content - Scrollable */}
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
              >
                {/* Rating Selection */}
                <View style={styles.ratingSelection}>
                  <Text style={styles.ratingLabel}>Rate your experience</Text>
                  <View style={styles.starsSelection}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <TouchableOpacity
                        key={star}
                        onPress={() => setSelectedRating(star)}
                      >
                        <Ionicons
                          name={
                            star <= selectedRating ? "star" : "star-outline"
                          }
                          size={40}
                          color={COLORS.primary}
                          style={{ marginHorizontal: SPACING.sm }}
                        />
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {/* Title Input */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Review Title</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="e.g., Best pizza ever!"
                    placeholderTextColor={COLORS.textMuted}
                    value={reviewTitle}
                    onChangeText={setReviewTitle}
                    maxLength={60}
                  />
                </View>

                {/* Comment Input */}
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Your Review</Text>
                  <TextInput
                    style={[styles.input, styles.commentInput]}
                    placeholder="Share your experience..."
                    placeholderTextColor={COLORS.textMuted}
                    value={reviewComment}
                    onChangeText={setReviewComment}
                    multiline
                    maxLength={500}
                    textAlignVertical="top"
                  />
                  <Text style={styles.charCount}>
                    {reviewComment.length}/500
                  </Text>
                </View>

                {/* Submit Button */}
                <TouchableOpacity
                  style={[
                    styles.submitButton,
                    selectedRating === 0 &&
                      !reviewTitle.trim() &&
                      styles.disabledButton,
                  ]}
                  onPress={handleSubmitReview}
                  disabled={selectedRating === 0}
                >
                  <Text style={styles.submitButtonText}>Submit Review</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </Screen>
        </Modal>
      </PullToRefresh>
    </Screen>
  );
};

export default RatingsReviewsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
  },

  header: {
    paddingVertical: SPACING.md,
    marginBottom: SPACING.md,
    borderBottomColor: COLORS.border,
    borderBottomWidth: 1,
  },

  headerTitle: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
  },

  ratingSummary: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
    ...SHADOW,
  },

  ratingScore: {
    alignItems: "center",
    marginBottom: SPACING.lg,
  },

  averageRating: {
    fontSize: 44,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },

  starsContainer: {
    flexDirection: "row",
    gap: SPACING.xs,
    marginTop: SPACING.xs,
  },

  totalReviews: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },

  ratingDistribution: {
    gap: SPACING.sm,
  },

  distributionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },

  starLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    width: 40,
  },

  starCount: {
    ...TYPOGRAPHY.caption,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },

  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: COLORS.border,
    borderRadius: 3,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
  },

  countText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    width: 25,
    textAlign: "right",
  },

  writeReviewButton: {
    flexDirection: "row",
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.md,
    justifyContent: "center",
    alignItems: "center",
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },

  writeReviewText: {
    ...TYPOGRAPHY.body,
    color: COLORS.white,
    fontWeight: "600",
  },

  sortContainer: {
    marginBottom: SPACING.lg,
  },

  sortLabel: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    marginBottom: SPACING.sm,
    color: COLORS.textPrimary,
  },

  sortButtons: {
    flexDirection: "row",
    gap: SPACING.sm,
  },

  sortButton: {
    flex: 1,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    alignItems: "center",
  },

  activeSortButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  sortButtonText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    fontWeight: "600",
  },

  activeSortButtonText: {
    color: COLORS.white,
  },

  reviewsHeader: {
    marginBottom: SPACING.md,
  },

  reviewsTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
  },

  reviewCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    ...SHADOW,
  },

  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: SPACING.md,
  },

  userInfo: {
    flexDirection: "row",
    flex: 1,
    marginRight: SPACING.md,
  },

  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },

  avatarText: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 16,
  },

  userDetails: {
    flex: 1,
  },

  userNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
    flexWrap: "wrap",
  },

  userName: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },

  verifiedBadge: {
    flexDirection: "row",
    backgroundColor: "#4CAF50",
    paddingVertical: 2,
    paddingHorizontal: SPACING.xs,
    borderRadius: 3,
    alignItems: "center",
    gap: 2,
  },

  verifiedText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: "600",
  },

  reviewDate: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },

  ratingStars: {
    flexDirection: "row",
    gap: 2,
  },

  itemInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    marginBottom: SPACING.md,
    paddingBottom: SPACING.md,
    borderBottomColor: COLORS.border,
    borderBottomWidth: 1,
  },

  itemText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    flex: 1,
  },

  reviewTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },

  reviewComment: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.md,
  },

  helpfulButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    paddingVertical: SPACING.sm,
  },

  helpfulText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
    fontWeight: "600",
  },

  modalContainer: {
    flex: 1,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.xl * 2.5,
  },

  scrollContent: {
    paddingBottom: SPACING.xl,
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.lg,
    paddingBottom: SPACING.md,
    borderBottomColor: COLORS.border,
    borderBottomWidth: 1,
  },

  modalTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
  },

  ratingSelection: {
    alignItems: "center",
    marginBottom: SPACING.xl,
  },

  ratingLabel: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    marginBottom: SPACING.md,
    color: COLORS.textPrimary,
  },

  starsSelection: {
    flexDirection: "row",
  },

  inputGroup: {
    marginBottom: SPACING.lg,
  },

  inputLabel: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    marginBottom: SPACING.sm,
    color: COLORS.textPrimary,
  },

  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.card,
  },

  commentInput: {
    height: 120,
    textAlignVertical: "top",
    paddingTop: SPACING.md,
  },

  charCount: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    textAlign: "right",
    marginTop: SPACING.xs,
  },

  submitButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    alignItems: "center",
    marginTop: SPACING.xl,
  },

  disabledButton: {
    opacity: 0.5,
  },

  submitButtonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.white,
    fontWeight: "600",
  },
});
