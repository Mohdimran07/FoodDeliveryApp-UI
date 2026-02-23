import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS, SHADOW } from "../../theme";
import Screen from "../../components/layout/Screen";
import { AuthContext } from "../../context/AuthContext";

export default function AddressSetupScreen({ navigation }: any) {
  const authContext = useContext(AuthContext);
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [addressType, setAddressType] = useState<"home" | "office">("home");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!addressLine1.trim()) {
      newErrors.addressLine1 = "Address line 1 is required";
    }
    if (!city.trim()) {
      newErrors.city = "City is required";
    }
    if (!state.trim()) {
      newErrors.state = "State is required";
    }
    if (!zipCode.trim()) {
      newErrors.zipCode = "Zip code is required";
    } else if (!/^\d{6}$/.test(zipCode.replace(/\s/g, ""))) {
      newErrors.zipCode = "Please enter a valid 6-digit zip code";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFinish = () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Mark onboarding as complete
      authContext?.completeOnboarding();
      // Navigation will automatically move to AppNavigator
    }, 1500);
  };

  const InputField = ({
    label,
    value,
    onChangeText,
    placeholder,
    icon,
    keyboardType = "default",
    error,
    multiline = false,
  }: any) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputContainer, error && styles.inputError]}>
        <Ionicons name={icon} size={20} color={COLORS.primary} />
        <TextInput
          style={[styles.input, multiline && styles.multilineInput]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textSecondary}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={multiline ? 3 : 1}
          blurOnSubmit={false}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <ScrollView 
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
            {/* Step Indicator */}
            <View style={styles.stepIndicator}>
              <View style={styles.step}>
                <View style={styles.stepNumber}>
                  <Ionicons name="checkmark" size={20} color={COLORS.white} />
                </View>
                <Text style={styles.stepLabel}>Welcome</Text>
              </View>

              <View style={styles.stepLine} />

              <View style={styles.step}>
                <View style={styles.stepNumber}>
                  <Ionicons name="checkmark" size={20} color={COLORS.white} />
                </View>
                <Text style={styles.stepLabel}>Profile</Text>
              </View>

              <View style={styles.stepLine} />

              <View style={styles.step}>
                <View style={[styles.stepNumber, styles.stepNumberActive]}>
                  <Text style={styles.stepNumberText}>3</Text>
                </View>
                <Text style={[styles.stepLabel, styles.stepLabelActive]}>
                  Address
                </Text>
              </View>
            </View>

            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>Add Delivery Address</Text>
              <Text style={styles.subtitle}>
                Where should we deliver your food?
              </Text>
            </View>

            {/* Address Form */}
            <InputField
              label="Address Line 1"
              value={addressLine1}
              onChangeText={setAddressLine1}
              placeholder="House/Apartment number, street name"
              icon="location"
              error={errors.addressLine1}
            />

            <InputField
              label="Address Line 2 (Optional)"
              value={addressLine2}
              onChangeText={setAddressLine2}
              placeholder="Landmark, building name, etc."
              icon="pin"
              multiline={true}
            />

            <View style={styles.rowContainer}>
              <View style={styles.rowItem}>
                <InputField
                  label="City"
                  value={city}
                  onChangeText={setCity}
                  placeholder="Enter city"
                  icon="home"
                  error={errors.city}
                />
              </View>

              <View style={styles.rowItem}>
                <InputField
                  label="State"
                  value={state}
                  onChangeText={setState}
                  placeholder="Enter state"
                  icon="map"
                  error={errors.state}
                />
              </View>
            </View>

            <InputField
              label="Zip Code"
              value={zipCode}
              onChangeText={setZipCode}
              placeholder="6-digit zip code"
              icon="pin"
              keyboardType="number-pad"
              error={errors.zipCode}
            />

            {/* Address Type Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Address Type</Text>
              <View style={styles.typeButtons}>
                <TouchableOpacity
                  style={[
                    styles.typeButton,
                    addressType === "home" && styles.typeButtonActive,
                  ]}
                  onPress={() => setAddressType("home")}
                >
                  <Ionicons
                    name="home"
                    size={24}
                    color={
                      addressType === "home"
                        ? COLORS.white
                        : COLORS.primary
                    }
                  />
                  <Text
                    style={[
                      styles.typeButtonText,
                      addressType === "home" && styles.typeButtonTextActive,
                    ]}
                  >
                    Home
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.typeButton,
                    addressType === "office" && styles.typeButtonActive,
                  ]}
                  onPress={() => setAddressType("office")}
                >
                  <Ionicons
                    name="briefcase"
                    size={24}
                    color={
                      addressType === "office"
                        ? COLORS.white
                        : COLORS.primary
                    }
                  />
                  <Text
                    style={[
                      styles.typeButtonText,
                      addressType === "office" && styles.typeButtonTextActive,
                    ]}
                  >
                    Office
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Location Picker */}
            <TouchableOpacity style={styles.locationPicker}>
              <View style={styles.locationIcon}>
                <Ionicons
                  name="map"
                  size={24}
                  color={COLORS.primary}
                />
              </View>
              <View style={styles.locationInfo}>
                <Text style={styles.locationTitle}>
                  Pick location from map
                </Text>
                <Text style={styles.locationSubtext}>
                  Tap to open map and select precise location
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={24}
                color={COLORS.textSecondary}
              />
            </TouchableOpacity>

            {/* Info Section */}
            <View style={styles.infoSection}>
              <Ionicons
                name="information-circle"
                size={24}
                color={COLORS.primary}
              />
              <Text style={styles.infoText}>
                Make sure your address is accurate to ensure smooth delivery
              </Text>
            </View>
          </View>
        {/* </ScrollView> */}

        {/* Footer Buttons */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.skipButton}
            onPress={() => navigation.navigate("MainApp")}
            disabled={isLoading}
          >
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.finishButton, isLoading && styles.buttonDisabled]}
            onPress={handleFinish}
            disabled={isLoading}
          >
            {isLoading ? (
              <Ionicons
                name="hourglass"
                size={20}
                color={COLORS.white}
              />
            ) : (
              <>
                <Text style={styles.finishText}>Finish Setup</Text>
                <Ionicons
                  name="arrow-forward"
                  size={20}
                  color={COLORS.white}
                />
              </>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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

  stepIndicator: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.xl,
  },

  step: {
    alignItems: "center",
    flex: 1,
  },

  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${COLORS.primary}30`,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },

  stepNumberActive: {
    backgroundColor: COLORS.primary,
  },

  stepNumberText: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },

  stepLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    fontWeight: "600",
  },

  stepLabelActive: {
    color: COLORS.primary,
  },

  stepLine: {
    flex: 0.5,
    height: 2,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.sm,
  },

  header: {
    marginBottom: SPACING.xl,
  },

  title: {
    ...TYPOGRAPHY.h2,
    fontWeight: "800",
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },

  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },

  inputGroup: {
    marginBottom: SPACING.lg,
  },

  label: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  inputError: {
    borderColor: "#EF4444",
    backgroundColor: "#EF444408",
  },

  input: {
    flex: 1,
    paddingVertical: SPACING.md,
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },

  multilineInput: {
    minHeight: 80,
    textAlignVertical: "top",
  },

  errorText: {
    ...TYPOGRAPHY.caption,
    color: "#EF4444",
    fontWeight: "600",
    marginTop: SPACING.xs,
  },

  rowContainer: {
    flexDirection: "row",
    gap: SPACING.md,
  },

  rowItem: {
    flex: 1,
  },

  section: {
    marginBottom: SPACING.lg,
  },

  sectionTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },

  typeButtons: {
    flexDirection: "row",
    gap: SPACING.md,
  },

  typeButton: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
    paddingVertical: SPACING.lg,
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

  locationPicker: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
  },

  locationIcon: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: `${COLORS.primary}15`,
    justifyContent: "center",
    alignItems: "center",
  },

  locationInfo: {
    flex: 1,
  },

  locationTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },

  locationSubtext: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },

  infoSection: {
    flexDirection: "row",
    gap: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
    backgroundColor: `${COLORS.primary}10`,
    borderRadius: RADIUS.md,
    alignItems: "center",
    marginBottom: SPACING.xl,
  },

  infoText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    flex: 1,
  },

  footer: {
    flexDirection: "row",
    gap: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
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

  finishButton: {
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

  buttonDisabled: {
    opacity: 0.6,
  },

  finishText: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.white,
  },
});
