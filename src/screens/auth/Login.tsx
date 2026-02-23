import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import { SPACING, TYPOGRAPHY, RADIUS } from "../../theme";
import { Ionicons } from "@expo/vector-icons";
import type { AppColors } from "../../theme";
import { useAuth } from "../../context/AuthContext";
import { useAppColors } from "../../context/ThemeContext";
import { loginUser } from "../../services/authService";
import { makeStyles } from "../../utils/makeStyles";

const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      justifyContent: "center",
      padding: SPACING.lg,
    },
    card: {
      backgroundColor: colors.background,
      padding: SPACING.xl,
      borderRadius: RADIUS.lg,
    },
    subtitle: {
      ...TYPOGRAPHY.body,
      color: colors.textSecondary,
      marginTop: SPACING.sm,
      marginBottom: SPACING.xl,
    },
    // New Error Container Style
    errorContainer: {
      backgroundColor: "#FFEBEB", // Or use colors.errorLight if available
      padding: SPACING.md,
      borderRadius: RADIUS.md,
      marginBottom: SPACING.md,
      borderWidth: 1,
      borderColor: "#FFC1C1",
    },
    errorText: {
      color: "#D8000C", // Or use colors.error if available
      fontSize: 14,
      textAlign: "center",
    },
    input: {
      backgroundColor: colors.inputBg,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      fontSize: 16,
      color: colors.textPrimary,
      marginBottom: SPACING.md,
    },
    inputError: {
      borderColor: "#D8000C",
    },
    button: {
      backgroundColor: colors.primary,
      paddingVertical: SPACING.md,
      borderRadius: RADIUS.md,
      alignItems: "center",
      marginTop: SPACING.sm,
      marginBottom: SPACING.lg,
    },
    linkText: {
      textAlign: "center",
      color: colors.textSecondary,
    },
    link: {
      color: colors.primary,
      fontWeight: "600",
    },

    passwordContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.inputBg,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: RADIUS.md,
      marginBottom: SPACING.md,
    },
    passwordInput: {
      flex: 1,
      padding: SPACING.md,
      fontSize: 16,
      color: colors.textPrimary,
    },
    iconContainer: {
      paddingHorizontal: SPACING.md,
    },
  }),
);

const Login = ({ navigation }: any) => {
  const styles = useStyles();
  const colors = useAppColors();
  const { loginExistingUser } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null); // State for error
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    // Reset error at start of attempt
    setErrorMessage(null);

    if (!email || !password) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      const response = await loginUser(email, password);
      if (!response.data) {
        throw new Error("Invalid response from server.");
      }
      await loginExistingUser(response.data);
    } catch (error: any) {
      // Set the specific error message from the API or a fallback
      setErrorMessage(
        error.message || "Login failed. Please check your credentials.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.card}>
        <Text style={[TYPOGRAPHY.h1, { color: colors.textPrimary }]}>
          Welcome Back
        </Text>
        <Text style={styles.subtitle}>
          Login to continue ordering delicious food
        </Text>

        {/* PROPER ERROR MESSAGE UI */}
        {errorMessage && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        )}

        <TextInput
          style={[styles.input, errorMessage && !email && styles.inputError]}
          placeholder="Email"
          placeholderTextColor={colors.textMuted}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            if (errorMessage) setErrorMessage(null); // Clear error when typing
          }}
        />

        {/* 2. UPDATED PASSWORD INPUT WITH ICON */}
        <View
          style={[
            styles.passwordContainer,
            errorMessage && !password && styles.inputError,
          ]}
        >
          <TextInput
            style={styles.passwordInput}
            placeholder="Password"
            placeholderTextColor={colors.textMuted}
            // Toggle visibility based on state
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errorMessage) setErrorMessage(null);
            }}
          />
          <TouchableOpacity
            style={styles.iconContainer}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Ionicons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={22}
              color={colors.textSecondary}
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.6 }]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={[TYPOGRAPHY.button, { color: colors.white }]}>
              Login
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate("Register")}
          disabled={loading}
        >
          <Text style={styles.linkText}>
            Don't have an account? <Text style={styles.link}>Register</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default Login;
