import React, { useRef } from "react";
import {
  ScrollView,
  RefreshControl,
  StyleSheet,
  View,
  Animated,
  ViewStyle,
} from "react-native";
import { useTheme } from "../context/ThemeContext";

interface PullToRefreshProps {
  onRefresh: () => Promise<void>;
  children: React.ReactNode;
  style?: ViewStyle;
}

export const PullToRefresh: React.FC<PullToRefreshProps> = ({
  onRefresh,
  children,
  style,
}) => {
  const { colors } = useTheme();
  const [refreshing, setRefreshing] = React.useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handleRefresh = async () => {
    setRefreshing(true);

    // Add scale animation
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();

    try {
      await onRefresh();
    } catch (error) {
      console.error("Refresh error:", error);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <Animated.ScrollView
      style={[{ transform: [{ scale: scaleAnim }] }, style]}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          tintColor={colors.primary}
          progressBackgroundColor={colors.card}
        />
      }
    >
      {children}
    </Animated.ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
