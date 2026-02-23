import React from "react";
import {
  AccessibilityInfo,
  useWindowDimensions,
  AccessibilityRole,
} from "react-native";

/**
 * Accessibility utility hooks and functions
 */

// Hook to announce screen changes for screen readers
export const useScreenReaderAnnouncement = (message: string) => {
  React.useEffect(() => {
    AccessibilityInfo.announceForAccessibility(message);
  }, [message]);
};

// Hook for text scaling based on accessibility settings
export const useAccessibleText = (baseSize: number) => {
  const { fontScale } = useWindowDimensions();
  return baseSize * fontScale;
};

// Helper to create accessible button
export interface AccessibleButtonProps {
  onPress: () => void;
  label: string;
  hint?: string;
  disabled?: boolean;
  role?: AccessibilityRole;
}

export const getAccessibleButtonProps = (props: AccessibleButtonProps) => ({
  onPress: props.onPress,
  accessible: true,
  accessibilityRole: props.role || "button",
  accessibilityLabel: props.label,
  accessibilityHint: props.hint,
  disabled: props.disabled,
});

// Helper for accessible links
export const getAccessibleLinkProps = (label: string, hint?: string) => ({
  accessible: true,
  accessibilityRole: "link" as AccessibilityRole,
  accessibilityLabel: label,
  accessibilityHint: hint,
});

// Helper for form inputs
export interface AccessibleInputProps {
  label: string;
  hint?: string;
  required?: boolean;
}

export const getAccessibleInputProps = (props: AccessibleInputProps) => ({
  accessible: true,
  accessibilityRole: "adjustable" as AccessibilityRole,
  accessibilityLabel: props.label,
  accessibilityHint: props.hint,
  accessibilityLiveRegion: "polite" as const,
});

// Announce loading states
export const announceLoading = (message: string = "Loading") => {
  AccessibilityInfo.announceForAccessibility(message);
};

// Announce errors
export const announceError = (error: string) => {
  AccessibilityInfo.announceForAccessibility(`Error: ${error}`);
};

// Announce success
export const announceSuccess = (message: string) => {
  AccessibilityInfo.announceForAccessibility(`Success: ${message}`);
};
