import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Linking,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SPACING, TYPOGRAPHY, RADIUS, SHADOW } from "../../theme";
import type { AppColors } from "../../theme";
import Screen from "../../components/layout/Screen";
import { useTheme, useAppColors } from "../../context/ThemeContext";
import { makeStyles } from "../../utils/makeStyles";

const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { paddingHorizontal: SPACING.sm, paddingVertical: SPACING.lg },
    sectionHeader: { marginBottom: SPACING.md, marginTop: SPACING.lg },
    sectionTitle: { ...TYPOGRAPHY.h2, color: colors.textPrimary },
    section: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      overflow: "hidden",
      ...SHADOW,
      marginBottom: SPACING.lg,
    },
    settingItem: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: SPACING.md,
      paddingVertical: SPACING.md,
    },
    settingContent: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.md,
      flex: 1,
    },
    iconContainer: {
      width: 44,
      height: 44,
      borderRadius: RADIUS.md,
      backgroundColor: `${colors.primary}15`,
      justifyContent: "center",
      alignItems: "center",
    },
    textContainer: { flex: 1 },
    settingTitle: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
      marginBottom: SPACING.xs,
    },
    settingSubtitle: { ...TYPOGRAPHY.caption, color: colors.textSecondary },
    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginHorizontal: SPACING.md,
    },
    infoCard: {
      backgroundColor: `${colors.primary}10`,
      borderRadius: RADIUS.md,
      padding: SPACING.lg,
      alignItems: "center",
      borderLeftWidth: 4,
      borderLeftColor: colors.primary,
      marginBottom: SPACING.xl,
    },
    infoTitle: {
      ...TYPOGRAPHY.h3,
      color: colors.textPrimary,
      marginTop: SPACING.md,
      marginBottom: SPACING.sm,
    },
    infoText: {
      ...TYPOGRAPHY.caption,
      color: colors.textSecondary,
      textAlign: "center",
      lineHeight: 18,
    },
  }),
);

export default function SettingsHelpScreen() {
  const styles = useStyles();
  const colors = useAppColors();
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleContactSupport = () =>
    Linking.openURL("mailto:support@foodapp.com?subject=Support Request");
  const handleOpenWebsite = () => Linking.openURL("https://www.foodapp.com");
  const handleOpenPrivacy = () =>
    Linking.openURL("https://www.foodapp.com/privacy");

  const SettingItem = ({
    icon,
    title,
    subtitle,
    showToggle,
    toggleValue,
    onToggle,
    onPress,
  }: any) => (
    <TouchableOpacity
      style={styles.settingItem}
      activeOpacity={0.7}
      onPress={onPress}
    >
      <View style={styles.settingContent}>
        <View style={styles.iconContainer}>
          <Ionicons name={icon as any} size={24} color={colors.primary} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {showToggle ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{
            false: `${colors.textSecondary}30`,
            true: `${colors.primary}60`,
          }}
          thumbColor={toggleValue ? colors.primary : "#f4f3f4"}
        />
      ) : (
        <Ionicons
          name="chevron-forward"
          size={20}
          color={colors.textSecondary}
        />
      )}
    </TouchableOpacity>
  );

  return (
    <Screen>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text
            style={[
              styles.sectionTitle,
              { marginLeft: SPACING.sm, marginBottom: SPACING.md },
            ]}
          >
            Settings
          </Text>
          <View style={styles.section}>
            <SettingItem
              icon="notifications"
              title="Push Notifications"
              subtitle="Get updates about orders and offers"
              showToggle={true}
              toggleValue={notificationsEnabled}
              onToggle={setNotificationsEnabled}
            />
            <View style={styles.divider} />
            <SettingItem
              icon="moon"
              title="Dark Mode"
              subtitle="Enable dark theme for comfortable viewing"
              showToggle={true}
              toggleValue={isDarkMode}
              onToggle={toggleDarkMode}
            />
          </View>

          <Text
            style={[
              styles.sectionTitle,
              { marginLeft: SPACING.sm, marginBottom: SPACING.md },
            ]}
          >
            Help & Support
          </Text>
          <View style={styles.section}>
            <SettingItem
              icon="help-circle"
              title="Frequently Asked Questions"
              subtitle="Get answers to common questions"
              onPress={() => {}}
            />
            <View style={styles.divider} />
            <SettingItem
              icon="mail"
              title="Contact Support"
              subtitle="Email us with your concerns"
              onPress={handleContactSupport}
            />
          </View>

          <View style={styles.infoCard}>
            <Ionicons name="bulb" size={28} color={colors.primary} />
            <Text style={styles.infoTitle}>Need Help?</Text>
            <Text style={styles.infoText}>
              Our support team is always ready to assist you. Reach out via
              email or phone during business hours.
            </Text>
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}
