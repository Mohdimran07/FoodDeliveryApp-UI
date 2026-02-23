import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/layout/Screen";
import { PullToRefresh } from "../../components/PullToRefresh";
import { SPACING, TYPOGRAPHY, RADIUS } from "../../theme";
import type { AppColors } from "../../theme";
import { SHADOW } from "../../theme/shadows";
import { makeStyles } from "../../utils/makeStyles";
import { useAppColors } from "../../context/ThemeContext";

const ADDRESSES = [
  {
    id: "1",
    title: "Home",
    fullAddress: "Flat 203, Green Apartments, Hyderabad",
    zipCode: "500081",
    type: "home" as const,
    isDefault: true,
  },
  {
    id: "2",
    title: "Office",
    fullAddress: "Tech Park, Hitech City, Hyderabad",
    zipCode: "500081",
    type: "office" as const,
    isDefault: false,
  },
];

const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { paddingHorizontal: SPACING.md, paddingVertical: SPACING.lg },
    header: { marginBottom: SPACING.lg },
    heading: {
      ...TYPOGRAPHY.h1,
      color: colors.textPrimary,
      marginBottom: SPACING.xs,
    },
    subtitle: { ...TYPOGRAPHY.body, color: colors.textSecondary },
    addressCard: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      ...SHADOW,
    },
    cardHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.md,
      marginBottom: SPACING.md,
    },
    iconContainer: {
      width: 48,
      height: 48,
      borderRadius: RADIUS.md,
      backgroundColor: colors.primary,
      justifyContent: "center",
      alignItems: "center",
    },
    titleSection: { flex: 1 },
    title: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
      marginBottom: SPACING.xs,
    },
    label: { ...TYPOGRAPHY.caption, color: colors.textSecondary },
    defaultBadge: {
      backgroundColor: `${colors.primary}20`,
      paddingVertical: SPACING.xs,
      paddingHorizontal: SPACING.sm,
      borderRadius: RADIUS.sm,
    },
    defaultBadgeText: {
      ...TYPOGRAPHY.caption,
      color: colors.primary,
      fontWeight: "600",
    },
    address: {
      ...TYPOGRAPHY.body,
      color: colors.textSecondary,
      lineHeight: 20,
      marginBottom: SPACING.md,
    },
    actionButtons: { flexDirection: "row", gap: SPACING.sm, flexWrap: "wrap" },
    editButton: {
      flex: 1,
      minWidth: 100,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: SPACING.xs,
      backgroundColor: `${colors.primary}15`,
      paddingVertical: SPACING.sm,
      paddingHorizontal: SPACING.md,
      borderRadius: RADIUS.md,
    },
    editText: {
      ...TYPOGRAPHY.caption,
      color: colors.primary,
      fontWeight: "600",
    },
    deleteButton: {
      flex: 1,
      minWidth: 100,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: SPACING.xs,
      backgroundColor: "#EF444415",
      paddingVertical: SPACING.sm,
      paddingHorizontal: SPACING.md,
      borderRadius: RADIUS.md,
    },
    deleteText: { ...TYPOGRAPHY.caption, color: "#EF4444", fontWeight: "600" },
    setDefaultButton: {
      flex: 1,
      minWidth: 100,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: SPACING.xs,
      backgroundColor: `${colors.primary}15`,
      paddingVertical: SPACING.sm,
      paddingHorizontal: SPACING.md,
      borderRadius: RADIUS.md,
    },
    setDefaultText: {
      ...TYPOGRAPHY.caption,
      color: colors.primary,
      fontWeight: "600",
    },
    addButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: SPACING.md,
      backgroundColor: colors.primary,
      paddingVertical: SPACING.lg,
      borderRadius: RADIUS.md,
      marginBottom: SPACING.xl,
      ...SHADOW,
    },
    addText: { color: colors.white, fontSize: 16, fontWeight: "700" },
  }),
);

const AddressScreen = ({ navigation }: any) => {
  const styles = useStyles();
  const colors = useAppColors();

  const handleEditAddress = (address: (typeof ADDRESSES)[0]) => {
    navigation.navigate("EditAddressScreen", { address });
  };

  const handleRefresh = async () => {
    // In a real app, you would fetch fresh addresses from your API
  };

  return (
    <Screen>
      <PullToRefresh onRefresh={handleRefresh} style={styles.container}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.heading}>My Addresses</Text>
            <Text style={styles.subtitle}>Manage your delivery locations</Text>
          </View>

          <FlatList
            data={ADDRESSES}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <View style={styles.addressCard}>
                <View style={styles.cardHeader}>
                  <View style={styles.iconContainer}>
                    <Ionicons name="location" size={24} color="white" />
                  </View>
                  <View style={styles.titleSection}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.label}>
                      {item.isDefault ? "Default" : "Saved"}
                    </Text>
                  </View>
                  {item.isDefault && (
                    <View style={styles.defaultBadge}>
                      <Text style={styles.defaultBadgeText}>Default</Text>
                    </View>
                  )}
                </View>

                <Text style={styles.address}>{item.fullAddress}</Text>

                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => handleEditAddress(item)}
                  >
                    <Ionicons name="pencil" size={16} color={colors.primary} />
                    <Text style={styles.editText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.deleteButton}>
                    <Ionicons name="trash" size={16} color="#EF4444" />
                    <Text style={styles.deleteText}>Delete</Text>
                  </TouchableOpacity>
                  {!item.isDefault && (
                    <TouchableOpacity style={styles.setDefaultButton}>
                      <Ionicons
                        name="checkmark-circle"
                        size={16}
                        color={colors.primary}
                      />
                      <Text style={styles.setDefaultText}>Set Default</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            )}
            contentContainerStyle={{
              gap: SPACING.md,
              marginBottom: SPACING.lg,
            }}
          />

          <TouchableOpacity style={styles.addButton} activeOpacity={0.8}>
            <Ionicons name="add-circle" size={24} color="white" />
            <Text style={styles.addText}>Add New Address</Text>
          </TouchableOpacity>
        </View>
      </PullToRefresh>
    </Screen>
  );
};

export default AddressScreen;
