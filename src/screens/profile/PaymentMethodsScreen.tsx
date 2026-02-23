import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/layout/Screen";
import { PullToRefresh } from "../../components/PullToRefresh";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS } from "../../theme";
import { SHADOW } from "../../theme/shadows";

const PAYMENT_METHODS = [
  {
    id: "1",
    cardNumber: "4242 4242 4242 4242",
    cardholderName: "John Doe",
    expiryDate: "12/25",
    cvv: "123",
    cardType: "visa" as const,
    isDefault: true,
  },
  {
    id: "2",
    cardNumber: "5555 5555 5555 8899",
    cardholderName: "John Doe",
    expiryDate: "08/26",
    cvv: "456",
    cardType: "mastercard" as const,
    isDefault: false,
  },
];

const PaymentMethodsScreen = ({ navigation }: any) => {
  const handleEditPayment = (payment: typeof PAYMENT_METHODS[0]) => {
    navigation.navigate("EditPaymentScreen", { payment });
  };

  const handleRefresh = async () => {
    // Reload payment methods
    // In a real app, you would fetch fresh payment methods from your API
    console.log("Refreshing payment methods...");
  };

  return (
    <Screen>
      <PullToRefresh onRefresh={handleRefresh} style={styles.container}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.heading}>Payment Methods</Text>
            <Text style={styles.subtitle}>Manage your payment cards</Text>
          </View>

          {/* Payment Methods List */}
          <FlatList
            data={PAYMENT_METHODS}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={({ item, index }) => (
              <View key={item.id} style={styles.paymentCard}>
                {/* Card Display */}
                <View style={styles.cardDisplay}>
                  <View style={styles.cardIcon}>
                    <Ionicons name="card" size={32} color={COLORS.white} />
                  </View>
                  <View style={styles.cardInfo}>
                    <Text style={styles.cardType}>{item.cardType.toUpperCase()}</Text>
                    <Text style={styles.cardNumber}>•••• •••• •••• {item.cardNumber.slice(-4)}</Text>
                  </View>
                  {item.isDefault && (
                    <View style={styles.defaultLabel}>
                      <Text style={styles.defaultLabelText}>Default</Text>
                    </View>
                  )}
                </View>

                {/* Action Buttons */}
                <View style={styles.cardActions}>
                  <TouchableOpacity
                    style={styles.editBtn}
                    onPress={() => handleEditPayment(item)}
                  >
                    <Ionicons name="pencil" size={18} color={COLORS.primary} />
                    <Text style={styles.editText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.setDefaultBtn}>
                    <Ionicons name="checkmark-circle" size={18} color={COLORS.primary} />
                    <Text style={styles.setDefaultText}>
                      {item.isDefault ? "Default" : "Set Default"}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.deleteBtn}>
                    <Ionicons name="trash" size={18} color="#EF4444" />
                    <Text style={styles.deleteText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            contentContainerStyle={{ gap: SPACING.md, marginBottom: SPACING.lg }}
          />

          {/* Security Info */}
          <View style={styles.securityCard}>
            <View style={styles.securityHeader}>
              <Ionicons name="shield-checkmark" size={24} color={COLORS.primary} />
              <Text style={styles.securityTitle}>Secure Payment</Text>
            </View>
            <Text style={styles.securityText}>
              Your payment information is encrypted and secured with latest SSL technology
            </Text>
          </View>

          {/* Add New Card Button */}
          <TouchableOpacity style={styles.addButton} activeOpacity={0.8}>
            <Ionicons name="add-circle" size={24} color={COLORS.white} />
            <Text style={styles.addText}>Add New Card</Text>
          </TouchableOpacity>
        </View>
      </PullToRefresh>
    </Screen>
  );
};

export default PaymentMethodsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.lg,
  },

  header: {
    marginBottom: SPACING.lg,
  },

  heading: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },

  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },

  paymentCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    overflow: "hidden",
    ...SHADOW,
  },

  cardDisplay: {
    flexDirection: "row",
    alignItems: "center",
    padding: SPACING.md,
    backgroundColor: `${COLORS.primary}10`,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  cardIcon: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },

  cardInfo: {
    flex: 1,
  },

  cardType: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },

  cardNumber: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    letterSpacing: 2,
  },

  defaultLabel: {
    backgroundColor: `${COLORS.primary}20`,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.sm,
  },

  defaultLabelText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
    fontWeight: "600",
  },

  cardActions: {
    flexDirection: "row",
    gap: SPACING.sm,
    padding: SPACING.md,
  },

  editBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.xs,
    backgroundColor: `${COLORS.primary}15`,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
  },

  editText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
    fontWeight: "600",
  },

  setDefaultBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.xs,
    backgroundColor: `${COLORS.primary}15`,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
  },

  setDefaultText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
    fontWeight: "600",
  },

  deleteBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.xs,
    backgroundColor: "#EF444415",
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
  },

  deleteText: {
    ...TYPOGRAPHY.caption,
    color: "#EF4444",
    fontWeight: "600",
  },

  securityCard: {
    backgroundColor: `${COLORS.primary}08`,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },

  securityHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },

  securityTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },

  securityText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },

  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.md,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.lg,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.xl,
    ...SHADOW,
  },

  addText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
