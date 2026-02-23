import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { TYPOGRAPHY, SPACING, RADIUS } from "../theme";

interface BottomSheetProps {
  isVisible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  height?: number;
  showHandle?: boolean;
}

const { height: screenHeight } = Dimensions.get("window");

export const BottomSheet: React.FC<BottomSheetProps> = ({
  isVisible,
  onClose,
  title,
  children,
  height = screenHeight * 0.6,
  showHandle = true,
}) => {
  const { colors } = useTheme();
  const [translateY] = useState(new Animated.Value(height));

  React.useEffect(() => {
    if (isVisible) {
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(translateY, {
        toValue: height,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [isVisible]);

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <View style={[styles.overlay, { backgroundColor: colors.OVERLAY }]}>
        <TouchableOpacity
          style={styles.overlayTouch}
          onPress={onClose}
          activeOpacity={1}
        />

        <Animated.View
          style={[
            styles.container,
            {
              backgroundColor: colors.CARD_BG,
              height,
              transform: [{ translateY }],
            },
          ]}
        >
          {showHandle && <View style={styles.handle} />}

          {title && (
            <View style={styles.header}>
              <Text style={[styles.title, { color: colors.TEXT_DARK }]}>
                {title}
              </Text>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Ionicons
                  name="close"
                  size={24}
                  color={colors.TEXT_DARK}
                />
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.content}>{children}</View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  overlayTouch: {
    flex: 1,
  },
  container: {
    borderTopLeftRadius: RADIUS.L,
    borderTopRightRadius: RADIUS.L,
    paddingBottom: SPACING.L,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#999",
    alignSelf: "center",
    marginTop: SPACING.M,
    marginBottom: SPACING.M,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.L,
    paddingVertical: SPACING.M,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  title: {
    ...TYPOGRAPHY.SEMIBOLD_18,
  },
  closeButton: {
    padding: SPACING.M,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.L,
    paddingVertical: SPACING.M,
  },
});
