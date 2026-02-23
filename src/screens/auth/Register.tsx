import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SPACING, TYPOGRAPHY, RADIUS } from "../../theme";
import type { AppColors } from "../../theme";
import { useAuth } from "../../context/AuthContext";
import { useAppColors } from "../../context/ThemeContext";
import { registerUser } from "../../services/authService";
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
  }),
);

const Register = ({ navigation }: any) => {
  const styles = useStyles();
  const colors = useAppColors();
  const { registerNewUser } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password || !phone) {
      Alert.alert("Please fill in all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Please enter a valid email");
      return;
    }

    setLoading(true);
    try {
      const data = await registerUser(name, email, password, phone);
      await registerNewUser(
        data?.user ?? { id: data?.userId ?? "", name, email },
      );
    } catch (error: any) {
      Alert.alert(
        "Registration Failed",
        error.message || "Something went wrong",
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
          Create Account
        </Text>
        <Text style={styles.subtitle}>
          Sign up to start ordering your favorite meals
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Full Name"
          placeholderTextColor={colors.textMuted}
          value={name}
          onChangeText={setName}
          editable={!loading}
        />

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor={colors.textMuted}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          editable={!loading}
        />

        <TextInput
          style={styles.input}
          placeholder="Phone"
          placeholderTextColor={colors.textMuted}
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
          editable={!loading}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor={colors.textMuted}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          editable={!loading}
        />

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.6 }]}
          onPress={handleRegister}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={[TYPOGRAPHY.button, { color: colors.white }]}>
              Sign Up
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.goBack()}
          disabled={loading}
        >
          <Text style={styles.linkText}>
            Already have an account? <Text style={styles.link}>Login</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default Register;
