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

interface Address {
  id: string;
  title: string;
  fullAddress: string;
  zipCode: string;
  type: "home" | "office" | "other";
  isDefault: boolean;
}

export default function EditAddressScreen({ route, navigation }: any) {
  const { address } = route.params as { address: Address };

  const [title, setTitle] = useState(address.title);
  const [fullAddress, setFullAddress] = useState(address.fullAddress);
  const [zipCode, setZipCode] = useState(address.zipCode);
  const [addressType, setAddressType] = useState<"home" | "office" | "other">(
    address.type
  );
  const [isDefault, setIsDefault] = useState(address.isDefault);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSaving, setIsSaving] = useState(false);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!title.trim()) {
      newErrors.title = "Address title is required";
    }
    if (!fullAddress.trim()) {
      newErrors.fullAddress = "Address is required";
    }
    if (!zipCode.trim()) {
      newErrors.zipCode = "Zip code is required";
    } else if (!/^\d{6}$/.test(zipCode.replace(/\s/g, ""))) {
      newErrors.zipCode = "Zip code must be 6 digits";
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
      Alert.alert("Success", "Address updated successfully!", [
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
    multiline,
    keyboardType = "default",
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
        style={[
          styles.input,
          multiline && styles.multilineInput,
          error && styles.inputError,
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textSecondary}
        multiline={multiline}
        numberOfLines={multiline ? 4 : 1}
        textAlignVertical={multiline ? "top" : "center"}
        keyboardType={keyboardType}
      />
    </View>
  );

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
              <Text style={styles.headerTitle}>Edit Address</Text>
              <View style={{ width: 28 }} />
            </View>

            {/* Form Section */}
            <InputField
              label="Label (Home, Office, etc.)"
              value={title}
              onChangeText={setTitle}
              placeholder="e.g., Home"
              icon="tag"
              error={errors.title}
            />

            <InputField
              label="Full Address"
              value={fullAddress}
              onChangeText={setFullAddress}
              placeholder="Enter complete address"
              icon="location"
              error={errors.fullAddress}
              multiline={true}
            />

            <InputField
              label="Zip Code"
              value={zipCode}
              onChangeText={setZipCode}
              placeholder="Enter 6-digit zip code"
              icon="pin"
              error={errors.zipCode}
              keyboardType="number-pad"
            />

            {/* Address Type */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="home" size={20} color={COLORS.primary} />
                <Text style={styles.sectionTitle}>Address Type</Text>
              </View>

              <View style={styles.typeButtons}>
                {["home", "office", "other"].map((type) => (
                  <TouchableOpacity
                    key={type}
                    style={[
                      styles.typeButton,
                      addressType === type && styles.typeButtonActive,
                    ]}
                    onPress={() =>
                      setAddressType(type as "home" | "office" | "other")
                    }
                  >
                    <Ionicons
                      name={
                        type === "home"
                          ? "home"
                          : type === "office"
                          ? "briefcase"
                          : "location"
                      }
                      size={20}
                      color={
                        addressType === type
                          ? COLORS.white
                          : COLORS.primary
                      }
                    />
                    <Text
                      style={[
                        styles.typeButtonText,
                        addressType === type &&
                          styles.typeButtonTextActive,
                      ]}
                    >
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Default Address Toggle */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons
                  name="star"
                  size={20}
                  color={COLORS.primary}
                />
                <Text style={styles.sectionTitle}>Set as Default Address</Text>
              </View>

              <View style={styles.toggleContainer}>
                <Text style={styles.toggleLabel}>
                  Use this as default delivery address
                </Text>
                {/* Simple toggle using button */}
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
                  "Delete Address",
                  "Are you sure you want to delete this address?",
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
              <Text style={styles.deleteButtonText}>Delete Address</Text>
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
                style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}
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
                  {isSaving ? "Saving..." : "Save Address"}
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
  },

  multilineInput: {
    minHeight: 100,
  },

  inputError: {
    borderColor: "#EF4444",
    backgroundColor: "#EF444408",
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

  typeButtons: {
    flexDirection: "row",
    gap: SPACING.md,
    justifyContent: "space-between",
  },

  typeButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.card,
    borderWidth: 2,
    borderColor: COLORS.border,
  },

  typeButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  typeButtonText: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    color: COLORS.primary,
  },

  typeButtonTextActive: {
    color: COLORS.white,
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
