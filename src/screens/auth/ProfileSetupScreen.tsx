import React, { useState } from "react";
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

export default function ProfileSetupScreen({ navigation }: any) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    profilePhoto: null,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigation.navigate("AddressSetup");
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
  }: any) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputContainer, error && styles.inputError]}>
        <Ionicons name={icon} size={20} color={COLORS.primary} />
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textSecondary}
          keyboardType={keyboardType}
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
                <View style={[styles.stepNumber, styles.stepNumberActive]}>
                  <Text style={styles.stepNumberText}>2</Text>
                </View>
                <Text style={[styles.stepLabel, styles.stepLabelActive]}>
                  Profile
                </Text>
              </View>

              <View style={styles.stepLine} />

              <View style={styles.step}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>3</Text>
                </View>
                <Text style={styles.stepLabel}>Address</Text>
              </View>
            </View>

            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>Complete Your Profile</Text>
              <Text style={styles.subtitle}>
                Let's get to know you better
              </Text>
            </View>

            {/* Profile Photo Section */}
            <TouchableOpacity style={styles.photoPickerContainer}>
              <View style={styles.photoPicker}>
                <Ionicons
                  name="camera"
                  size={40}
                  color={COLORS.primary}
                />
              </View>
              <Text style={styles.photoText}>Add Profile Photo</Text>
              <Text style={styles.photoSubtext}>Optional</Text>
            </TouchableOpacity>

            {/* Form Fields */}
            <InputField
              label="Full Name"
              value={formData.fullName}
              onChangeText={(text: string) =>
                setFormData({ ...formData, fullName: text })
              }
              placeholder="Enter your full name"
              icon="person"
              error={errors.fullName}
            />

            <InputField
              label="Email Address"
              value={formData.email}
              onChangeText={(text: string) =>
                setFormData({ ...formData, email: text })
              }
              placeholder="your@email.com"
              icon="mail"
              keyboardType="email-address"
              error={errors.email}
            />

            <InputField
              label="Phone Number"
              value={formData.phone}
              onChangeText={(text: string) =>
                setFormData({ ...formData, phone: text })
              }
              placeholder="9876543210"
              icon="call"
              keyboardType="phone-pad"
              error={errors.phone}
            />

            {/* Benefits Section */}
            <View style={styles.benefitsSection}>
              <Text style={styles.benefitsTitle}>Complete your profile to:</Text>

              <View style={styles.benefitItem}>
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={COLORS.primary}
                />
                <Text style={styles.benefitText}>
                  Get personalized recommendations
                </Text>
              </View>

              <View style={styles.benefitItem}>
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={COLORS.primary}
                />
                <Text style={styles.benefitText}>
                  Faster checkout and delivery
                </Text>
              </View>

              <View style={styles.benefitItem}>
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={COLORS.primary}
                />
                <Text style={styles.benefitText}>
                  Exclusive deals and offers
                </Text>
              </View>
            </View>
          </View>
        {/* </ScrollView> */}

        {/* Footer Buttons */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.skipButton}
            onPress={() => navigation.navigate("AddressSetup")}
            disabled={isLoading}
          >
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.continueButton, isLoading && styles.buttonDisabled]}
            onPress={handleContinue}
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
                <Text style={styles.continueText}>Continue</Text>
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

  photoPickerContainer: {
    alignItems: "center",
    paddingVertical: SPACING.lg,
    marginBottom: SPACING.lg,
    backgroundColor: `${COLORS.primary}10`,
    borderRadius: RADIUS.md,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: COLORS.primary,
  },

  photoPicker: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: `${COLORS.primary}20`,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
  },

  photoText: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.primary,
  },

  photoSubtext: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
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

  errorText: {
    ...TYPOGRAPHY.caption,
    color: "#EF4444",
    fontWeight: "600",
    marginTop: SPACING.xs,
  },

  benefitsSection: {
    marginTop: SPACING.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
    backgroundColor: `${COLORS.primary}08`,
    borderRadius: RADIUS.md,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },

  benefitsTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },

  benefitItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },

  benefitText: {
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

  buttonDisabled: {
    opacity: 0.6,
  },

  continueText: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.white,
  },
});
