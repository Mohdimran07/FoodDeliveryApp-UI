import React, { useState } from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useFocusEffect } from "@react-navigation/native";
import { useFonts } from "expo-font";
import { useColorScheme } from "react-native";
import { useTranslation } from "react-i18next";

const { width } = Dimensions.get("window");

const handleNext = () => {
  if (currentSlide < slides.length - 1) {
    setCurrentSlide(currentSlide + 1);
  } else {
    // Navigate to Permissions screen
    navigation.navigate("Permissions");
  }
};

const handleSkip = () => {
  // Skip to Permissions
  navigation.navigate("Permissions");
};

export default function OnboardingScreen({ navigation }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { slides } = useOnboardingData();
  const navigation = useNavigation();
  const { useFocusEffect } = useFocusEffect();
  const { useFonts } = useFonts();
  const { useColorScheme } = useColorScheme();
  const { useTranslation } = useTranslation();

  const { width } = Dimensions.get("window");

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      // Navigate to Permissions screen
      navigation.navigate("Permissions");
    }
  };

  const handleSkip = () => {
    // Skip to Permissions
    navigation.navigate("Permissions");
  };

  return (
    <View style={styles.container}>
      {slides.map((slide, index) => (
        <View key={index} style={styles.slide}>
          <View style={styles.imageContainer}>
            <View style={styles.image}>
              <View style={styles.imageContent}>
                <View style={styles.imageText}>
                  <Text>{slide.title}</Text>
                </View>
              </View>
            </View>
          </View>
          <View style={styles.textContainer}>
            <View style={styles.text}>
              <View style={styles.textContent}>
                <View style={styles.textText}>
                  <Text>{slide.text}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      ))}
      <View style={styles.buttonContainer}>
        <View style={styles.buttonNext} onPress={handleNext}>
          <Text>Next</Text>
        </View>
        <View style={styles.buttonSkip} onPress={handleSkip}>
          <Text>Skip</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  slide: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  imageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  image: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  imageContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  imageText: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  text: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  textContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  textText: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  buttonContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  buttonNext: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  buttonSkip: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
});