import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { TYPOGRAPHY, SPACING, RADIUS } from "../theme";

interface ConfirmationModalProps {
  isVisible: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
  isDestructive?: boolean;
  isLoading?: boolean;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isVisible,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = "Confirm",
  cancelText = "Cancel",
  isDestructive = false,
  isLoading = false,
}) => {
  const { colors } = useTheme();
  const scaleAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (isVisible) {
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 100,
        friction: 10,
        useNativeDriver: true,
      }).start();
    } else {
      scaleAnim.setValue(0);
    }
  }, [isVisible]);

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="none"
      onRequestClose={onCancel}
    >
      <View style={[styles.overlay, { backgroundColor: colors.OVERLAY }]}>
        <Animated.View
          style={[
            styles.modalContainer,
            {
              backgroundColor: colors.CARD_BG,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <Text style={[styles.title, { color: colors.TEXT_DARK }]}>
            {title}
          </Text>
          <Text style={[styles.message, { color: colors.TEXT_LIGHT }]}>
            {message}
          </Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, { borderColor: colors.BORDER }]}
              onPress={onCancel}
              disabled={isLoading}
            >
              <Text style={[styles.buttonText, { color: colors.TEXT_DARK }]}>
                {cancelText}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.button,
                styles.confirmButton,
                {
                  backgroundColor: isDestructive ? "#ff4444" : colors.ACCENT,
                },
              ]}
              onPress={onConfirm}
              disabled={isLoading}
            >
              <Text style={[styles.confirmButtonText]}>
                {isLoading ? "Loading..." : confirmText}
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "80%",
    borderRadius: RADIUS.L,
    padding: SPACING.L,
  },
  title: {
    ...TYPOGRAPHY.SEMIBOLD_18,
    marginBottom: SPACING.M,
    textAlign: "center",
  },
  message: {
    ...TYPOGRAPHY.REGULAR_14,
    marginBottom: SPACING.L,
    textAlign: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: SPACING.M,
  },
  button: {
    flex: 1,
    paddingVertical: SPACING.M,
    borderRadius: RADIUS.M,
    borderWidth: 1,
    alignItems: "center",
  },
  confirmButton: {
    borderWidth: 0,
  },
  buttonText: {
    ...TYPOGRAPHY.SEMIBOLD_16,
  },
  confirmButtonText: {
    ...TYPOGRAPHY.SEMIBOLD_16,
    color: "#fff",
  },
});
