import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS, SHADOW } from "../../theme";
import Screen from "../../components/layout/Screen";
import { PullToRefresh } from "../../components/PullToRefresh";

interface PaymentMethod {
  id: string;
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  cvv: string;
  cardType: "visa" | "mastercard" | "amex";
  isDefault: boolean;
}

export default function EditPaymentScreen({ route, navigation }: any) {
  const { payment } = route.params as { payment: PaymentMethod };

  const [cardNumber, setCardNumber] = useState(payment.cardNumber);
  const [cardholderName, setCardholderName] = useState(payment.cardholderName);
  const [expiryDate, setExpiryDate] = useState(payment.expiryDate);
  const [cvv, setCvv] = useState(payment.cvv);
  const [isDefault, setIsDefault] = useState(payment.isDefault);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSaving, setIsSaving] = useState(false);

  // Detect card type based on first digits
  const detectCardType = (number: string): "visa" | "mastercard" | "amex" => {
    const cleanNumber = number.replace(/\s/g, "");
    if (/^4/.test(cleanNumber)) return "visa";
    if (/^5[1-5]/.test(cleanNumber)) return "mastercard";
    if (/^3[47]/.test(cleanNumber)) return "amex";
    return "visa";
  };

  const formatCardNumber = (number: string) => {
    const cleanNumber = number.replace(/\s/g, "");
    if (cleanNumber.length > 16) return cardNumber; // Limit to 16 digits
    
    const formatted = cleanNumber.replace(/(\d{4})/g, "$1 ").trim();
    return formatted;
  };

  const formatExpiryDate = (date: string) => {
    const cleanDate = date.replace(/\D/g, "");
    if (cleanDate.length > 4) return expiryDate;
    
    if (cleanDate.length >= 2) {
      return `${cleanDate.slice(0, 2)}/${cleanDate.slice(2, 4)}`;
    }
    return cleanDate;
  };

  const formatCVV = (code: string) => {
    const cleanCode = code.replace(/\D/g, "");
    return cleanCode.slice(0, 4);
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    const cleanCardNumber = cardNumber.replace(/\s/g, "");
    if (!cleanCardNumber) {
      newErrors.cardNumber = "Card number is required";
    } else if (cleanCardNumber.length < 13 || cleanCardNumber.length > 16) {
      newErrors.cardNumber = "Card number must be 13-16 digits";
    } else if (!/^\d+$/.test(cleanCardNumber)) {
      newErrors.cardNumber = "Card number must contain only digits";
    }

    if (!cardholderName.trim()) {
      newErrors.cardholderName = "Cardholder name is required";
    }

    if (!expiryDate) {
      newErrors.expiryDate = "Expiry date is required";
    } else if (!/^\d{2}\/\d{2}$/.test(expiryDate)) {
      newErrors.expiryDate = "Format must be MM/YY";
    } else {
      const [month, year] = expiryDate.split("/");
      const monthNum = parseInt(month);
      if (monthNum < 1 || monthNum > 12) {
        newErrors.expiryDate = "Invalid month (01-12)";
      }
    }

    if (!cvv) {
      newErrors.cvv = "CVV is required";
    } else if (!/^\d{3,4}$/.test(cvv)) {
      newErrors.cvv = "CVV must be 3-4 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) {
      Alert.alert("Validation Error", "Please fill all fields correctly");
      return;
    }

    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      Alert.alert("Success", "Payment method updated successfully!", [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]);
    }, 1000);
  };

  const InputField = ({
    label,
    value,
    onChangeText,
    placeholder,
    icon,
    error,
    keyboardType = "default",
    maxLength,
  }: any) => (
    <View style={styles.inputGroup}>
      <View style={styles.labelRow}>
        <View style={styles.labelContainer}>
          <Ionicons name={icon} size={18} color={COLORS.primary} />
          <Text style={styles.label}>{label}</Text>
        </View>
        {error && <Text style={styles.errorText}>{error}</Text>}
      </View>
      <TextInput
        style={[styles.input, error && styles.inputError]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textSecondary}
        keyboardType={keyboardType}
        maxLength={maxLength}
      />
    </View>
  );

  const cardTypeIcon = {
    visa: "card",
    mastercard: "card",
    amex: "card",
  };

  const cardTypeColor = {
    visa: "#1A1F71",
    mastercard: "#EB001B",
    amex: "#006FCF",
  };

  return (
    <Screen>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            {/* Header */}
            <View style={styles.headerBar}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Ionicons name="chevron-back" size={28} color={COLORS.primary} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Edit Payment Method</Text>
              <View style={{ width: 28 }} />
            </View>

            {/* Card Preview */}
            <View
              style={[
                styles.cardPreview,
                { backgroundColor: cardTypeColor[detectCardType(cardNumber)] },
              ]}
            >
              <View style={styles.cardTop}>
                <Text style={styles.cardTypeLabel}>
                  {detectCardType(cardNumber).toUpperCase()}
                </Text>
                <Ionicons name="wifi" size={24} color={COLORS.white} />
              </View>

              <View style={styles.cardMiddle}>
                <Text style={styles.cardNumber}>
                  {cardNumber ? cardNumber : "•••• •••• •••• ••••"}
                </Text>
              </View>

              <View style={styles.cardBottom}>
                <View>
                  <Text style={styles.cardLabel}>CARDHOLDER</Text>
                  <Text style={styles.cardValue}>
                    {cardholderName || "NAME"}
                  </Text>
                </View>
                <View style={styles.cardExpiry}>
                  <Text style={styles.cardLabel}>EXPIRES</Text>
                  <Text style={styles.cardValue}>
                    {expiryDate || "MM/YY"}
                  </Text>
                </View>
              </View>
            </View>

            {/* Form Fields */}
            <InputField
              label="Card Number"
              value={cardNumber}
              onChangeText={(text: string) =>
                setCardNumber(formatCardNumber(text))
              }
              placeholder="1234 5678 9012 3456"
              icon="card"
              error={errors.cardNumber}
              keyboardType="number-pad"
              maxLength={19}
            />

            <InputField
              label="Cardholder Name"
              value={cardholderName}
              onChangeText={setCardholderName}
              placeholder="John Doe"
              icon="person"
              error={errors.cardholderName}
            />

            <View style={styles.row}>
              <View style={styles.rowItem}>
                <InputField
                  label="Expiry Date"
                  value={expiryDate}
                  onChangeText={(text: string) =>
                    setExpiryDate(formatExpiryDate(text))
                  }
                  placeholder="MM/YY"
                  icon="calendar"
                  error={errors.expiryDate}
                  keyboardType="number-pad"
                  maxLength={5}
                />
              </View>

              <View style={styles.rowItem}>
                <InputField
                  label="CVV"
                  value={cvv}
                  onChangeText={(text: string) => setCvv(formatCVV(text))}
                  placeholder="123"
                  icon="lock-closed"
                  error={errors.cvv}
                  keyboardType="number-pad"
                  maxLength={4}
                />
              </View>
            </View>

            {/* Security Info */}
            <View style={styles.securitySection}>
              <View style={styles.securityIcon}>
                <Ionicons name="shield-checkmark" size={24} color={COLORS.primary} />
              </View>
              <View style={styles.securityContent}>
                <Text style={styles.securityTitle}>Your payment is secure</Text>
                <Text style={styles.securityText}>
                  We use SSL encryption to protect your card details
                </Text>
              </View>
            </View>

            {/* Default Payment Toggle */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="star" size={20} color={COLORS.primary} />
                <Text style={styles.sectionTitle}>Set as Default Payment</Text>
              </View>

              <View style={styles.toggleContainer}>
                <Text style={styles.toggleLabel}>
                  Use this for future transactions
                </Text>
                <TouchableOpacity
                  style={[
                    styles.toggleSwitch,
                    isDefault && styles.toggleSwitchActive,
                  ]}
                  onPress={() => setIsDefault(!isDefault)}
                >
                  <Ionicons
                    name={isDefault ? "checkmark" : "close"}
                    size={18}
                    color={isDefault ? COLORS.white : COLORS.textSecondary}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Delete Button */}
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => {
                Alert.alert(
                  "Delete Payment Method",
                  "Are you sure you want to delete this payment method?",
                  [
                    { text: "Cancel", style: "cancel" },
                    {
                      text: "Delete",
                      style: "destructive",
                      onPress: () => {
                        navigation.goBack();
                      },
                    },
                  ]
                );
              }}
            >
              <Ionicons name="trash-outline" size={20} color="#EF4444" />
              <Text style={styles.deleteButtonText}>Delete Card</Text>
            </TouchableOpacity>

            {/* Action Buttons */}
            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => navigation.goBack()}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.saveButton,
                  isSaving && styles.saveButtonDisabled,
                ]}
                onPress={handleSave}
                disabled={isSaving}
              >
                {isSaving ? (
                  <Ionicons
                    name="hourglass"
                    size={20}
                    color={COLORS.white}
                  />
                ) : (
                  <Ionicons name="checkmark" size={20} color={COLORS.white} />
                )}
                <Text style={styles.saveButtonText}>
                  {isSaving ? "Saving..." : "Save Card"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
  },

  headerBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.lg,
  },

  headerTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    fontWeight: "700",
  },

  cardPreview: {
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.xl,
    aspectRatio: 1.7,
    justifyContent: "space-between",
    ...SHADOW,
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  cardTypeLabel: {
    ...TYPOGRAPHY.body,
    color: COLORS.white,
    fontWeight: "700",
    letterSpacing: 2,
  },

  cardMiddle: {
    justifyContent: "center",
  },

  cardNumber: {
    ...TYPOGRAPHY.h2,
    color: COLORS.white,
    fontWeight: "600",
    letterSpacing: 2,
  },

  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },

  cardLabel: {
    ...TYPOGRAPHY.caption,
    color: `${COLORS.white}70`,
    fontWeight: "600",
    letterSpacing: 1,
  },

  cardValue: {
    ...TYPOGRAPHY.body,
    color: COLORS.white,
    fontWeight: "600",
    marginTop: SPACING.xs,
  },

  cardExpiry: {
    alignItems: "flex-end",
  },

  inputGroup: {
    marginBottom: SPACING.lg,
  },

  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },

  labelContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },

  label: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },

  errorText: {
    ...TYPOGRAPHY.caption,
    color: "#EF4444",
    fontWeight: "600",
  },

  input: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    fontFamily: Platform.OS === "ios" ? "Courier New" : "monospace",
  },

  inputError: {
    borderColor: "#EF4444",
    backgroundColor: "#EF444408",
  },

  row: {
    flexDirection: "row",
    gap: SPACING.md,
  },

  rowItem: {
    flex: 1,
  },

  securitySection: {
    flexDirection: "row",
    backgroundColor: `${COLORS.primary}15`,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.xl,
    gap: SPACING.md,
    alignItems: "center",
  },

  securityIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${COLORS.primary}25`,
    justifyContent: "center",
    alignItems: "center",
  },

  securityContent: {
    flex: 1,
  },

  securityTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.primary,
  },

  securityText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },

  section: {
    marginBottom: SPACING.xl,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },

  sectionTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },

  toggleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: COLORS.card,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  toggleLabel: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    fontWeight: "500",
  },

  toggleSwitch: {
    width: 48,
    height: 28,
    borderRadius: 14,
    backgroundColor: `${COLORS.textSecondary}30`,
    justifyContent: "center",
    alignItems: "center",
  },

  toggleSwitchActive: {
    backgroundColor: COLORS.primary,
  },

  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.md,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: "#EF444415",
    borderWidth: 2,
    borderColor: "#EF4444",
    marginBottom: SPACING.lg,
  },

  deleteButtonText: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: "#EF4444",
  },

  buttonGroup: {
    flexDirection: "row",
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },

  cancelButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.card,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: "center",
  },

  cancelButtonText: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },

  saveButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    ...SHADOW,
  },

  saveButtonDisabled: {
    opacity: 0.6,
  },

  saveButtonText: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.white,
  },
});
