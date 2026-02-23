import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";
import Screen from "../../components/layout/Screen";
import { PullToRefresh } from "../../components/PullToRefresh";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS } from "../../theme";

export default function SettingsAccessibilityScreen({ navigation }: any) {
  const { isDarkMode, toggleDarkMode, textScale, setTextScale } = useTheme();

  const handleRefresh = async () => {
    // Reload settings
    // In a real app, you would fetch fresh settings data from your API
    console.log("Refreshing accessibility settings...");
  };

  return (
    <PullToRefresh onRefresh={handleRefresh} style={styles.container}>
      {/* Dark Mode Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: COLORS.TEXT_DARK }]}>
          Appearance
        </Text>

        <View style={[styles.settingItem, { borderBottomColor: COLORS.GRAY_LIGHTER }]}>
          <View style={styles.settingLeft}>
            <Ionicons
              name={isDarkMode ? "moon" : "sunny"}
              size={24}
              color={COLORS.PRIMARY}
            />
            <View style={styles.settingText}>
              <Text style={[styles.settingLabel, { color: COLORS.TEXT_DARK }]}>
                Dark Mode
              </Text>
              <Text style={[styles.settingDescription, { color: COLORS.GRAY }]}>
                {isDarkMode ? "Enabled" : "Disabled"}
              </Text>
            </View>
          </View>
          <Switch
            value={isDarkMode}
            onValueChange={toggleDarkMode}
            accessible={true}
            accessibilityRole="switch"
            accessibilityLabel="Dark mode toggle"
            accessibilityState={{ checked: isDarkMode }}
          />
        </View>
      </View>

      {/* Accessibility Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: COLORS.TEXT_DARK }]}>
          Accessibility
        </Text>

        <View style={[styles.settingItem, { borderBottomColor: COLORS.GRAY_LIGHTER }]}>
          <View style={styles.settingLeft}>
            <Ionicons
              name="text"
              size={24}
              color={COLORS.PRIMARY}
            />
            <View style={styles.settingText}>
              <Text style={[styles.settingLabel, { color: COLORS.TEXT_DARK }]}>
                Text Size
              </Text>
              <Text style={[styles.settingDescription, { color: COLORS.GRAY }]}>
                Current: {Math.round(textScale * 100)}%
              </Text>
            </View>
          </View>
        </View>

        {/* Text Scale Slider */}
        <View style={styles.sliderContainer}>
          <Text style={[styles.sliderLabel, { color: COLORS.GRAY }]}>
            A
          </Text>
          <View style={styles.sliderButtons}>
            {[0.8, 1, 1.2, 1.4].map((scale) => (
              <TouchableOpacity
                key={scale}
                style={[
                  styles.scaleButton,
                  {
                    backgroundColor:
                      Math.abs(textScale - scale) < 0.01
                        ? COLORS.PRIMARY
                        : COLORS.GRAY_LIGHTER,
                  },
                ]}
                onPress={() => setTextScale(scale)}
                accessible={true}
                accessibilityRole="button"
                accessibilityLabel={`Set text size to ${Math.round(scale * 100)}%`}
              >
                <Text
                  style={[
                    styles.scaleButtonText,
                    {
                      color:
                        Math.abs(textScale - scale) < 0.01
                          ? "white"
                          : COLORS.TEXT_DARK,
                    },
                  ]}
                >
                  {Math.round(scale * 100)}%
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={[styles.sliderLabel, { color: COLORS.GRAY }]}>
            A+
          </Text>
        </View>

        {/* Preview */}
        <View
          style={[
            styles.previewBox,
            { backgroundColor: COLORS.GRAY_LIGHTER },
          ]}
        >
          <Text
            style={[
              styles.previewText,
              {
                color: COLORS.TEXT_DARK,
                fontSize: TYPOGRAPHY.REGULAR_16.fontSize * textScale,
              },
            ]}
          >
            This is a preview of how text will look at the selected size.
          </Text>
        </View>
      </View>

      {/* Screen Reader Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: COLORS.TEXT_DARK }]}>
          Screen Reader
        </Text>

        <View
          style={[
            styles.infoBox,
            { backgroundColor: COLORS.PRIMARY },
          ]}
        >
          <Ionicons
            name="information-circle"
            size={24}
            color={COLORS.GRAY}
            style={styles.infoIcon}
          />
          <Text style={[styles.infoText, { color: COLORS.TEXT_DARK }]}>
            Screen reader is {
              // This would check actual screen reader status
              "available"
            }. Swipe with two fingers to navigate.
          </Text>
        </View>
      </View>
    </PullToRefresh>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  section: {
    paddingVertical: SPACING.L,
    paddingHorizontal: SPACING.M,
  },
  sectionTitle: {
    ...TYPOGRAPHY.SEMIBOLD_18,
    marginBottom: SPACING.M,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: SPACING.M,
    borderBottomWidth: 1,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  settingText: {
    marginLeft: SPACING.M,
    flex: 1,
  },
  settingLabel: {
    ...TYPOGRAPHY.SEMIBOLD_16,
    marginBottom: SPACING.XS,
  },
  settingDescription: {
    ...TYPOGRAPHY.REGULAR_12,
  },
  sliderContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: SPACING.L,
    paddingHorizontal: SPACING.M,
  },
  sliderLabel: {
    ...TYPOGRAPHY.SEMIBOLD_18,
  },
  sliderButtons: {
    flexDirection: "row",
    gap: SPACING.S,
    flex: 1,
    marginHorizontal: SPACING.M,
  },
  scaleButton: {
    flex: 1,
    paddingVertical: SPACING.M,
    borderRadius: RADIUS.M,
    alignItems: "center",
  },
  scaleButtonText: {
    ...TYPOGRAPHY.SEMIBOLD_14,
  },
  previewBox: {
    padding: SPACING.L,
    borderRadius: RADIUS.M,
    marginVertical: SPACING.M,
  },
  previewText: {
    ...TYPOGRAPHY.REGULAR_16,
  },
  infoBox: {
    flexDirection: "row",
    padding: SPACING.L,
    borderRadius: RADIUS.M,
    marginVertical: SPACING.M,
  },
  infoIcon: {
    marginRight: SPACING.M,
  },
  infoText: {
    ...TYPOGRAPHY.REGULAR_14,
    flex: 1,
  },
});
