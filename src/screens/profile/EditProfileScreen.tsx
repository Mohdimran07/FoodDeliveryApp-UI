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
import { useAuth } from "../../context/AuthContext";
import { updateUserProfile } from "../../services/authService";
import { PullToRefresh } from "../../components/PullToRefresh";

const InputField = ({
  label,
  value,
  onChangeText,
  placeholder,
  icon,
  error,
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
      style={[styles.input, error && styles.inputError]}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={COLORS.textSecondary}
      keyboardType={keyboardType}
    />
  </View>
);

export default function EditProfileScreen({ navigation }: any) {
  const { user, updateUser } = useAuth();

  // Extract correct nested user data based on ProfileScreen observation
  const userData = (user as any)?.user || user;

  const [name, setName] = useState(userData?.name || "");
  const [email, setEmail] = useState(userData?.email || "");
  const [phone, setPhone] = useState(userData?.phone || "");
  const [bio, setBio] = useState(userData?.bio || "");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSaving, setIsSaving] = useState(false);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!name?.trim()) {
      newErrors.name = "Name is required";
    }
    if (!email?.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email is invalid";
    }
    if (!phone?.trim()) {
      newErrors.phone = "Phone number is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      Alert.alert("Validation Error", "Please fill all fields correctly");
      return;
    }

    setIsSaving(true);
    try {
      await updateUserProfile(name, phone);

      // Update global context state
      await updateUser({
        ...user,
        user: {
          ...(user as any)?.user,
          name,
          phone,
          bio,
        },
      });

      Alert.alert("Success", "Profile updated successfully!", [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error: any) {
      console.error("Update Profile Error:", error);
      Alert.alert(
        "Error",
        error.message || "Failed to update profile. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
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
                <Ionicons
                  name="chevron-back"
                  size={28}
                  color={COLORS.primary}
                />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Edit Profile</Text>
              <View style={{ width: 28 }} />
            </View>

            {/* Profile Photo Section */}
            <View style={styles.photoSection}>
              <View style={styles.photoContainer}>
                <Ionicons
                  name="person-circle"
                  size={100}
                  color={COLORS.primary}
                />
                <TouchableOpacity style={styles.changePhotoButton}>
                  <Ionicons name="camera" size={18} color={COLORS.white} />
                </TouchableOpacity>
              </View>
              <Text style={styles.photoHint}>Tap to change profile photo</Text>
            </View>

            {/* Form Section */}
            <View style={styles.formSection}>
              <InputField
                label="Full Name"
                value={name}
                onChangeText={setName}
                placeholder="Enter your full name"
                icon="person"
                error={errors.name}
              />

              <InputField
                label="Email"
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email"
                icon="mail"
                error={errors.email}
                keyboardType="email-address"
              />

              <InputField
                label="Phone Number"
                value={phone}
                onChangeText={setPhone}
                placeholder="+91 9876543210"
                icon="call"
                error={errors.phone}
                keyboardType="phone-pad"
              />
            </View>

            {/* Bio Section */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons
                  name="document-text"
                  size={20}
                  color={COLORS.primary}
                />
                <Text style={styles.sectionTitle}>Bio (Optional)</Text>
              </View>
              <TextInput
                style={styles.bioInput}
                value={bio}
                onChangeText={setBio}
                placeholder="Write something about yourself..."
                placeholderTextColor={COLORS.textSecondary}
                multiline={true}
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>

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
                  <Ionicons name="hourglass" size={20} color={COLORS.white} />
                ) : (
                  <Ionicons name="checkmark" size={20} color={COLORS.white} />
                )}
                <Text style={styles.saveButtonText}>
                  {isSaving ? "Saving..." : "Save Changes"}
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

  photoSection: {
    alignItems: "center",
    marginBottom: SPACING.xl,
  },

  photoContainer: {
    position: "relative",
    marginBottom: SPACING.md,
  },

  changePhotoButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: COLORS.background,
  },

  photoHint: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },

  formSection: {
    marginBottom: SPACING.xl,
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

  bioInput: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    minHeight: 100,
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
