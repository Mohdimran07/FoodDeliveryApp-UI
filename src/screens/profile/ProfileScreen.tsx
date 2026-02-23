import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/layout/Screen";
import { PullToRefresh } from "../../components/PullToRefresh";
import { SPACING, TYPOGRAPHY, RADIUS } from "../../theme";
import type { AppColors } from "../../theme";
import { SHADOW } from "../../theme/shadows";
import { useAuth } from "../../context/AuthContext";
import { makeStyles } from "../../utils/makeStyles";

// ─── Theme-aware styles ───────────────────────────────────────
const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    content: { paddingHorizontal: SPACING.sm, paddingVertical: SPACING.lg },
    profileCard: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      padding: SPACING.lg,
      alignItems: "center",
      marginBottom: SPACING.lg,
      ...SHADOW,
    },
    avatarContainer: { position: "relative", marginBottom: SPACING.md },
    editAvatarButton: {
      position: "absolute",
      bottom: 0,
      right: 0,
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: colors.primary,
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 3,
      borderColor: colors.card,
    },
    name: {
      ...TYPOGRAPHY.h1,
      color: colors.textPrimary,
      marginBottom: SPACING.xs,
    },
    email: {
      ...TYPOGRAPHY.body,
      color: colors.textSecondary,
      marginBottom: SPACING.md,
    },
    editProfileButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.sm,
      backgroundColor: `${colors.primary}15`,
      paddingVertical: SPACING.sm,
      paddingHorizontal: SPACING.md,
      borderRadius: RADIUS.md,
      marginTop: SPACING.md,
    },
    editProfileText: {
      ...TYPOGRAPHY.caption,
      color: colors.primary,
      fontWeight: "600",
    },
    sectionTitle: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
      marginTop: SPACING.lg,
      marginBottom: SPACING.md,
      paddingHorizontal: SPACING.sm,
    },
    menuCard: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      overflow: "hidden",
      marginBottom: SPACING.md,
      ...SHADOW,
    },
    menuItem: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: SPACING.md,
      paddingHorizontal: SPACING.md,
      gap: SPACING.md,
    },
    menuIconContainer: {
      width: 48,
      height: 48,
      borderRadius: RADIUS.md,
      backgroundColor: `${colors.primary}15`,
      justifyContent: "center",
      alignItems: "center",
    },
    menuContent: { flex: 1 },
    menuText: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
      marginBottom: SPACING.xs,
    },
    menuSubtext: { ...TYPOGRAPHY.caption, color: colors.textSecondary },
    divider: { height: 1, backgroundColor: colors.border, marginVertical: 0 },
    logoutButton: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: SPACING.md,
      backgroundColor: "#EF4444",
      paddingVertical: SPACING.lg,
      borderRadius: RADIUS.md,
      marginTop: SPACING.lg,
      marginBottom: SPACING.xl,
      ...SHADOW,
    },
    logoutText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },

    // NEW CSS
    profileHeader: {
      backgroundColor: colors.primary,
      padding: SPACING.xl,
      borderBottomLeftRadius: 30,
      borderBottomRightRadius: 30,
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      // marginTop: SPACING.xl,
    },

    avatarRow: {
      flexDirection: "row",
      alignItems: "center",
    },

    avatar: {
      marginRight: SPACING.md,
    },

    userInfo: {
      flex: 1,
    },

    userName: {
      ...TYPOGRAPHY.h1,
      color: "#FFF",
    },

    userEmail: {
      ...TYPOGRAPHY.caption,
      color: "#E5E7EB",
    },

    editBtn: {
      backgroundColor: "#FFFFFF30",
      paddingHorizontal: SPACING.md,
      paddingVertical: 6,
      borderRadius: 20,
      marginTop: 6,
    },
    dangerZone: {
      marginTop: SPACING.xl,
      paddingHorizontal: SPACING.md,
    },

    logout_Button: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      paddingVertical: SPACING.md,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: "#EF4444",
    },
  }),
);

// ─── Component ────────────────────────────────────────────────
const ProfileScreen = () => {
  const navigation = useNavigation<any>();
  const { logout, user } = useAuth();
  const styles = useStyles();

  const handleRefresh = async () => {};

  const handleLogout = async () => {
    await logout();
  };

  return (
    <Screen>
      <PullToRefresh onRefresh={handleRefresh}>
        <View style={styles.content}>
          {/* Profile Header Card */}
          {/* <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              <Ionicons
                name="person-circle"
                size={100}
                color={styles.editProfileText.color}
              />
              <TouchableOpacity style={styles.editAvatarButton}>
                <Ionicons name="camera" size={16} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <Text style={styles.name}>{user?.user.name}</Text>
            <Text style={styles.email}>{user?.user.email}</Text>

            <TouchableOpacity
              style={styles.editProfileButton}
              onPress={() => navigation.navigate("EditProfileScreen")}
            >
              <Ionicons
                name="pencil"
                size={16}
                color={styles.editProfileText.color}
              />
              <Text style={styles.editProfileText}>Edit Profile</Text>
            </TouchableOpacity>
          </View> */}
          <View style={styles.profileHeader}>
            <View style={styles.avatarRow}>
              <Ionicons name="person-circle" size={70} color="#FFF" />

              <View style={styles.userInfo}>
                <Text style={styles.userName}>{user?.user.name}</Text>
                <Text style={styles.userEmail}>{user?.user.email}</Text>

                <TouchableOpacity
                  style={styles.editBtn}
                  onPress={() => navigation.navigate("EditProfileScreen")}
                >
                  <Text style={{ color: "#FFF" }}>Edit Profile</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Account Section */}
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.menuCard}>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => navigation.navigate("OrderHistory")}
            >
              <View style={styles.menuIconContainer}>
                <Ionicons
                  name="receipt-outline"
                  size={22}
                  color={styles.editProfileText.color}
                />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuText}>Order History</Text>
                <Text style={styles.menuSubtext}>View past orders</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={styles.menuSubtext.color}
              />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => navigation.navigate("Addresses")}
            >
              <View style={styles.menuIconContainer}>
                <Ionicons
                  name="location-outline"
                  size={22}
                  color={styles.editProfileText.color}
                />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuText}>My Addresses</Text>
                <Text style={styles.menuSubtext}>
                  Manage delivery addresses
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={styles.menuSubtext.color}
              />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => navigation.navigate("Payments")}
            >
              <View style={styles.menuIconContainer}>
                <Ionicons
                  name="card-outline"
                  size={22}
                  color={styles.editProfileText.color}
                />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuText}>Payment Methods</Text>
                <Text style={styles.menuSubtext}>Manage your cards</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={styles.menuSubtext.color}
              />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.menuItem}>
              <View style={styles.menuIconContainer}>
                <Ionicons
                  name="wallet-outline"
                  size={22}
                  color={styles.editProfileText.color}
                />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuText}>Wallet</Text>
                <Text style={styles.menuSubtext}>Balance: ₹500</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={styles.menuSubtext.color}
              />
            </TouchableOpacity>
          </View>

          {/* Support Section */}
          <Text style={styles.sectionTitle}>Support</Text>
          <View style={styles.menuCard}>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => navigation.navigate("SettingsHelp")}
            >
              <View style={styles.menuIconContainer}>
                <Ionicons
                  name="help-circle-outline"
                  size={22}
                  color={styles.editProfileText.color}
                />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuText}>Help & Support</Text>
                <Text style={styles.menuSubtext}>FAQ and customer support</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={styles.menuSubtext.color}
              />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => navigation.navigate("SettingsHelp")}
            >
              <View style={styles.menuIconContainer}>
                <Ionicons
                  name="settings-outline"
                  size={22}
                  color={styles.editProfileText.color}
                />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuText}>Settings</Text>
                <Text style={styles.menuSubtext}>Preferences & privacy</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={styles.menuSubtext.color}
              />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.menuItem}>
              <View style={styles.menuIconContainer}>
                <Ionicons
                  name="information-circle-outline"
                  size={22}
                  color={styles.editProfileText.color}
                />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuText}>About</Text>
                <Text style={styles.menuSubtext}>Version 1.0.0</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={styles.menuSubtext.color}
              />
            </TouchableOpacity>
          </View>

          {/* Logout Button */}
          <View style={styles.dangerZone}>
            <TouchableOpacity
              style={styles.logout_Button}
              onPress={handleLogout}
            >
              <Ionicons name="log-out-outline" size={20} color="#EF4444" />
              <Text style={{ color: "#EF4444", marginLeft: 6 }}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </PullToRefresh>
    </Screen>
  );
};

export default ProfileScreen;
