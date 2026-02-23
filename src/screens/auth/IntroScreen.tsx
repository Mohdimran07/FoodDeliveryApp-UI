import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS, SHADOWS } from "../../theme";

const { width } = Dimensions.get("window");

const IntroScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      {/* Image */}
      <View style={styles.imageContainer}>
        <Image source={require("../../assets/food.jpg")} style={styles.image} />
      </View>

      {/* Text */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>Welcome to Foodie's Paradise!</Text>
        <Text style={styles.subtitle}>
          Your ultimate app for delicious recipes and culinary inspiration.
        </Text>
      </View>

      {/* Button */}
      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.8}
        onPress={() => navigation.replace("Login")}
      >
        <Text style={[TYPOGRAPHY.button, { color: COLORS.white }]}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};

export default IntroScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "space-around",
    paddingVertical: SPACING.xl,
  },

  imageContainer: {
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: 160,
    padding: SPACING.sm,
  },

  image: {
    width: 280,
    height: 280,
    borderRadius: 140,
  },

  textContainer: {
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    textAlign: "center",
  },
  title: {
    ...TYPOGRAPHY.h1,
    textAlign: "center",
  },

  subtitle: {
    ...TYPOGRAPHY.body,
    textAlign: "center",
    lineHeight: 24,
    marginTop: SPACING.sm,
  },

  button: {
    backgroundColor: COLORS.buttonBg,
    width: width * 0.8,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.xl,
    alignItems: "center",
    color: COLORS.white,
    ...SHADOWS,
  },
});
