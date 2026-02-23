import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS, SHADOW } from "../../theme";
import Screen from "../../components/layout/Screen";

interface Slide {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  description: string;
}

const SLIDES: Slide[] = [
  {
    id: "1",
    emoji: "🍕",
    title: "Order Your Favorites",
    subtitle: "From your favorite restaurants",
    description: "Browse through a wide variety of restaurants and cuisines",
  },
  {
    id: "2",
    emoji: "🚗",
    title: "Fast Delivery",
    subtitle: "Quick and reliable service",
    description: "Get your food delivered hot and fresh to your doorstep",
  },
  {
    id: "3",
    emoji: "💰",
    title: "Great Deals",
    subtitle: "Save with our exclusive offers",
    description: "Enjoy special discounts and promotions on every order",
  },
  {
    id: "4",
    emoji: "⭐",
    title: "Track Your Order",
    subtitle: "Real-time delivery updates",
    description: "Know exactly when your food will arrive with live tracking",
  },
];

export default function WelcomeScreen({ navigation }: any) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < SLIDES.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigation.navigate("Permissions");
    }
  };

  const handleSkip = () => {
    navigation.navigate("Permissions");
  };

  const slide = SLIDES[currentSlide];

  return (
    <Screen>
      <View style={styles.container}>
        {/* Skip Button */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleSkip}>
            <Text style={styles.skipButton}>Skip</Text>
          </TouchableOpacity>
        </View>

        {/* Slide Content */}
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.slideContainer}>
            {/* Emoji/Image */}
            <Text style={styles.emoji}>{slide.emoji}</Text>

            {/* Title */}
            <Text style={styles.title}>{slide.title}</Text>

            {/* Subtitle */}
            <Text style={styles.subtitle}>{slide.subtitle}</Text>

            {/* Description */}
            <Text style={styles.description}>{slide.description}</Text>
          </View>
        </ScrollView>

        {/* Indicators */}
        <View style={styles.indicatorsContainer}>
          {SLIDES.map((_, index) => (
            <View
              key={index}
              style={[
                styles.indicator,
                index === currentSlide && styles.indicatorActive,
              ]}
            />
          ))}
        </View>

        {/* Navigation Buttons */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => {
              if (currentSlide > 0) {
                setCurrentSlide(currentSlide - 1);
              }
            }}
            disabled={currentSlide === 0}
          >
            <Ionicons
              name="chevron-back"
              size={24}
              color={currentSlide === 0 ? COLORS.textSecondary : COLORS.primary}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.nextButton}
            onPress={handleNext}
          >
            <Text style={styles.nextButtonText}>
              {currentSlide === SLIDES.length - 1 ? "Get Started" : "Next"}
            </Text>
            <Ionicons
              name="arrow-forward"
              size={20}
              color={COLORS.white}
            />
          </TouchableOpacity>
        </View>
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
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },

  skipButton: {
    ...TYPOGRAPHY.body,
    color: COLORS.primary,
    fontWeight: "600",
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xl,
  },

  slideContainer: {
    alignItems: "center",
    justifyContent: "center",
  },

  emoji: {
    fontSize: 100,
    marginBottom: SPACING.xl,
  },

  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
    fontWeight: "800",
    marginBottom: SPACING.md,
    textAlign: "center",
  },

  subtitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.primary,
    fontWeight: "600",
    marginBottom: SPACING.md,
    textAlign: "center",
  },

  description: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: SPACING.lg,
  },

  indicatorsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: SPACING.sm,
    paddingVertical: SPACING.lg,
  },

  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.border,
  },

  indicatorActive: {
    backgroundColor: COLORS.primary,
    width: 24,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
    gap: SPACING.md,
  },

  backButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.card,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  nextButton: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: SPACING.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    ...SHADOW,
  },

  nextButtonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.white,
    fontWeight: "700",
  },
});
