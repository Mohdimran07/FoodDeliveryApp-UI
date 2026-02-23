import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS, SHADOW } from "../../theme";
import Screen from "../../components/layout/Screen";

interface Permission {
  id: string;
  title: string;
  description: string;
  icon: string;
  granted: boolean;
  required: boolean;
}

export default function PermissionsScreen({ navigation }: any) {
  const [permissions, setPermissions] = useState<Permission[]>([
    {
      id: "location",
      title: "Location Access",
      description: "Allow us to find restaurants near you",
      icon: "location",
      granted: false,
      required: true,
    },
    {
      id: "notifications",
      title: "Push Notifications",
      description: "Get updates about your orders and deals",
      icon: "notifications",
      granted: false,
      required: false,
    },
    {
      id: "contacts",
      title: "Contact Information",
      description: "Quick access for delivery address",
      icon: "person",
      granted: false,
      required: false,
    },
    {
      id: "camera",
      title: "Camera Access",
      description: "Upload photos for profile picture",
      icon: "camera",
      granted: false,
      required: false,
    },
  ]);

  const handlePermissionToggle = (id: string) => {
    setPermissions(
      permissions.map((perm) =>
        perm.id === id ? { ...perm, granted: !perm.granted } : perm
      )
    );
  };

  const handleContinue = () => {
    // Check if all required permissions are granted
    const allRequiredGranted = permissions
      .filter((p) => p.required)
      .every((p) => p.granted);

    if (allRequiredGranted) {
      navigation.navigate("ProfileSetup");
    } else {
      // Show alert to grant required permissions
      alert("Please grant required permissions to continue");
    }
  };

  const PermissionItem = ({ permission }: { permission: Permission }) => (
    <View style={styles.permissionCard}>
      <View style={styles.iconContainer}>
        <Ionicons
          name={permission.icon as any}
          size={28}
          color={COLORS.primary}
        />
      </View>

      <View style={styles.permissionInfo}>
        <View style={styles.titleRow}>
          <Text style={styles.permissionTitle}>{permission.title}</Text>
          {permission.required && (
            <View style={styles.requiredBadge}>
              <Text style={styles.requiredText}>Required</Text>
            </View>
          )}
        </View>
        <Text style={styles.permissionDescription}>
          {permission.description}
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.permissionToggle,
          permission.granted && styles.permissionToggleActive,
        ]}
        onPress={() => handlePermissionToggle(permission.id)}
      >
        <Ionicons
          name={permission.granted ? "checkmark-circle" : "radio-button-off"}
          size={28}
          color={
            permission.granted ? COLORS.primary : COLORS.textSecondary
          }
        />
      </TouchableOpacity>
    </View>
  );

  const grantedCount = permissions.filter((p) => p.granted).length;

  return (
    <Screen>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Permissions</Text>
          <Text style={styles.headerSubtitle}>
            Allow us to provide the best experience
          </Text>
        </View>

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${(grantedCount / permissions.length) * 100}%` },
              ]}
            />
          </View>
          <Text style={styles.progressText}>
            {grantedCount} of {permissions.length} granted
          </Text>
        </View>

        {/* Permissions List */}
        <ScrollView
          contentContainerStyle={styles.permissionsList}
          showsVerticalScrollIndicator={false}
        >
          {permissions.map((permission) => (
            <PermissionItem
              key={permission.id}
              permission={permission}
            />
          ))}

          {/* Why Permissions Section */}
          <View style={styles.infoSection}>
            <Text style={styles.infoTitle}>Why do we need these?</Text>

            <View style={styles.infoItem}>
              <View style={styles.infoDot} />
              <Text style={styles.infoText}>
                <Text style={styles.infoBold}>Location</Text> helps us show
                nearby restaurants
              </Text>
            </View>

            <View style={styles.infoItem}>
              <View style={styles.infoDot} />
              <Text style={styles.infoText}>
                <Text style={styles.infoBold}>Notifications</Text> keep you
                updated on orders
              </Text>
            </View>

            <View style={styles.infoItem}>
              <View style={styles.infoDot} />
              <Text style={styles.infoText}>
                <Text style={styles.infoBold}>Camera</Text> for your profile
                picture
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.skipButton}
            onPress={() => navigation.navigate("ProfileSetupScreen")}
          >
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.continueButton}
            onPress={handleContinue}
          >
            <Text style={styles.continueText}>Continue</Text>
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
    paddingVertical: SPACING.lg,
  },

  headerTitle: {
    ...TYPOGRAPHY.h2,
    fontWeight: "800",
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },

  headerSubtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },

  progressContainer: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
  },

  progressBar: {
    width: "100%",
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.border,
    overflow: "hidden",
    marginBottom: SPACING.md,
  },

  progressFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
  },

  progressText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    textAlign: "center",
  },

  permissionsList: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    gap: SPACING.md,
  },

  permissionCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    ...SHADOW,
  },

  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: RADIUS.md,
    backgroundColor: `${COLORS.primary}15`,
    justifyContent: "center",
    alignItems: "center",
  },

  permissionInfo: {
    flex: 1,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    marginBottom: SPACING.xs,
  },

  permissionTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },

  requiredBadge: {
    backgroundColor: `#EF444420`,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.sm,
  },

  requiredText: {
    ...TYPOGRAPHY.caption,
    color: "#EF4444",
    fontWeight: "600",
  },

  permissionDescription: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },

  permissionToggle: {
    padding: SPACING.sm,
  },

  permissionToggleActive: {},

  infoSection: {
    marginTop: SPACING.lg,
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: `${COLORS.primary}10`,
    borderRadius: RADIUS.md,
  },

  infoTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },

  infoItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },

  infoDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    marginTop: SPACING.sm,
  },

  infoText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    flex: 1,
    lineHeight: 22,
  },

  infoBold: {
    fontWeight: "700",
    color: COLORS.textPrimary,
  },

  footer: {
    flexDirection: "row",
    gap: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  skipButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.background,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: "center",
  },

  skipText: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },

  continueButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.md,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    ...SHADOW,
  },

  continueText: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.white,
  },
});
