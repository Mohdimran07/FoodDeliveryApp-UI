import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS, SHADOW } from "../../theme";
import Screen from "../../components/layout/Screen";
import { AuthContext } from "../../context/AuthContext";

export default function OtpScreen({ route, navigation }: any) {
  const authContext = useContext(AuthContext);
  const { email } = route.params || { email: "" };
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const validateOtp = () => {
    if (!otp.trim()) {
      setError("Please enter the OTP");
      return false;
    }
    if (!/^\d{6}$/.test(otp)) {
      setError("OTP must be 6 digits");
      return false;
    }
    setError("");
    return true;
  };

  const handleVerify = async () => {
    if (!validateOtp()) {
      return;
    }

    setIsLoading(true);
    try {
      // In a real app, you would verify the OTP with the backend
      // For now, we're just simulating the verification
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Call registerNewUser to mark user as logged in and show onboarding flow
      authContext.registerNewUser(email, "");
    } catch (error) {
      Alert.alert("Error", "Failed to verify OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = () => {
    if (timer === 0) {
      setTimer(60);
      setOtp("");
      setError("");
      // Resend OTP logic here
    }
  };

  const maskedEmail = email
    ? `${email.substring(0, 2)}***@${email.split("@")[1]}`
    : "";

  return (
    <Screen>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            {/* Header */}
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}
            >
              <Ionicons name="chevron-back" size={28} color={COLORS.primary} />
            </TouchableOpacity>

            {/* Title */}
            <View style={styles.header}>
              <View style={styles.iconContainer}>
                <Ionicons
                  name="shield-checkmark"
                  size={48}
                  color={COLORS.primary}
                />
              </View>
              <Text style={styles.title}>Verify Your Email</Text>
              <Text style={styles.subtitle}>
                We've sent a 6-digit code to
              </Text>
              <Text style={styles.email}>{maskedEmail}</Text>
            </View>

            {/* OTP Input Section */}
            <View style={styles.otpSection}>
              <Text style={styles.label}>Enter OTP Code</Text>
              <View style={[styles.otpInput, error && styles.otpInputError]}>
                <Ionicons
                  name="lock-closed"
                  size={20}
                  color={COLORS.primary}
                />
                <TextInput
                  style={styles.input}
                  placeholder="000000"
                  placeholderTextColor={COLORS.textSecondary}
                  value={otp}
                  onChangeText={setOtp}
                  keyboardType="number-pad"
                  maxLength={6}
                />
              </View>
              {error && <Text style={styles.errorText}>{error}</Text>}
            </View>

            {/* Info Card */}
            <View style={styles.infoCard}>
              <Ionicons
                name="information-circle"
                size={20}
                color={COLORS.primary}
              />
              <Text style={styles.infoText}>
                Enter the 6-digit code we sent to your email address
              </Text>
            </View>

            {/* Resend Section */}
            <View style={styles.resendSection}>
              <Text style={styles.resendLabel}>Didn't receive the code?</Text>
              {timer > 0 ? (
                <View style={styles.timerContainer}>
                  <Ionicons
                    name="time"
                    size={16}
                    color={COLORS.textSecondary}
                  />
                  <Text style={styles.timerText}>
                    Resend in {timer}s
                  </Text>
                </View>
              ) : (
                <TouchableOpacity onPress={handleResendOtp}>
                  <Text style={styles.resendLink}>Resend Code</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Tips Section */}
            <View style={styles.tipsSection}>
              <View style={styles.tipItem}>
                <View style={styles.tipDot} />
                <Text style={styles.tipText}>
                  Check your spam folder if you don't see the email
                </Text>
              </View>
              <View style={styles.tipItem}>
                <View style={styles.tipDot} />
                <Text style={styles.tipText}>
                  The code will expire in 10 minutes
                </Text>
              </View>
              <View style={styles.tipItem}>
                <View style={styles.tipDot} />
                <Text style={styles.tipText}>
                  Make sure you enter all 6 digits
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Verify Button */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.verifyButton, isLoading && styles.buttonDisabled]}
            onPress={handleVerify}
            disabled={isLoading}
          >
            {isLoading ? (
              <Ionicons name="hourglass" size={20} color={COLORS.white} />
            ) : (
              <>
                <Text style={styles.verifyText}>Verify OTP</Text>
                <Ionicons
                  name="arrow-forward"
                  size={20}
                  color={COLORS.white}
                />
              </>
            )}
          </TouchableOpacity>
        </View>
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

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  header: {
    alignItems: "center",
    marginBottom: SPACING.xl,
  },

  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: `${COLORS.primary}15`,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.lg,
  },

  title: {
    ...TYPOGRAPHY.h2,
    fontWeight: "800",
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    textAlign: "center",
  },

  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
    textAlign: "center",
  },

  email: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.primary,
    textAlign: "center",
  },

  otpSection: {
    marginBottom: SPACING.xl,
  },

  label: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },

  otpInput: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 2,
    borderColor: COLORS.border,
    marginBottom: SPACING.sm,
  },

  otpInputError: {
    borderColor: "#EF4444",
    backgroundColor: "#EF444408",
  },

  input: {
    flex: 1,
    ...TYPOGRAPHY.h2,
    fontWeight: "700",
    color: COLORS.textPrimary,
    letterSpacing: 8,
  },

  errorText: {
    ...TYPOGRAPHY.caption,
    color: "#EF4444",
    fontWeight: "600",
  },

  infoCard: {
    flexDirection: "row",
    gap: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
    backgroundColor: `${COLORS.primary}10`,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.xl,
    alignItems: "center",
  },

  infoText: {
    flex: 1,
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },

  resendSection: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  resendLabel: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    textAlign: "center",
  },

  timerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
  },

  timerText: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.textSecondary,
  },

  resendLink: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.primary,
    textAlign: "center",
  },

  tipsSection: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
    backgroundColor: `#FFC10715`,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.xl,
  },

  tipItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },

  tipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#FFC107",
    marginTop: SPACING.sm,
  },

  tipText: {
    flex: 1,
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },

  footer: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  verifyButton: {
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

  verifyText: {
    ...TYPOGRAPHY.body,
    fontWeight: "700",
    color: COLORS.white,
  },
});
