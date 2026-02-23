import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  AccessibilityInfo,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BottomSheet } from "./BottomSheet";
import { useTheme } from "../context/ThemeContext";
import { TYPOGRAPHY, SPACING, RADIUS, COLORS } from "../theme";

export interface FilterOption {
  id: string;
  label: string;
  value: any;
  selected?: boolean;
}

interface FilterModalProps {
  isVisible: boolean;
  onClose: () => void;
  title: string;
  filters: {
    [key: string]: FilterOption[];
  };
  onApply: (selectedFilters: { [key: string]: any[] }) => void;
  onReset?: () => void;
}

export const FilterModal: React.FC<FilterModalProps> = ({
  isVisible,
  onClose,
  title,
  filters,
  onApply,
  onReset,
}) => {
  const { colors } = useTheme();
  const [selectedFilters, setSelectedFilters] = useState<{
    [key: string]: string[];
  }>({});

  const handleToggleFilter = (filterKey: string, optionId: string) => {
    setSelectedFilters((prev) => {
      const current = prev[filterKey] || [];
      const isSelected = current.includes(optionId);

      return {
        ...prev,
        [filterKey]: isSelected
          ? current.filter((id) => id !== optionId)
          : [...current, optionId],
      };
    });
  };

  const handleApply = () => {
    const appliedFilters: { [key: string]: any[] } = {};

    Object.keys(selectedFilters).forEach((key) => {
      const selectedIds = selectedFilters[key];
      appliedFilters[key] = filters[key]
        .filter((opt) => selectedIds.includes(opt.id))
        .map((opt) => opt.value);
    });

    onApply(appliedFilters);
    onClose();
  };

  const handleReset = () => {
    setSelectedFilters({});
    onReset?.();
  };

  return (
    <BottomSheet
      isVisible={isVisible}
      onClose={onClose}
      title={title}
      height={600}
    >
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {Object.entries(filters).map(([filterKey, options]) => (
          <View key={filterKey} style={styles.filterSection}>
            <Text
              style={[styles.sectionTitle, { color: colors.TEXT_DARK }]}
              accessible={true}
              accessibilityRole="header"
            >
              {filterKey}
            </Text>

            {options.map((option) => {
              const isSelected = (selectedFilters[filterKey] || []).includes(
                option.id
              );
              return (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.filterOption,
                    {
                      borderColor: isSelected ? colors.ACCENT : colors.BORDER,
                      backgroundColor: isSelected ? colors.ACCENT + "10" : "transparent",
                    },
                  ]}
                  onPress={() => handleToggleFilter(filterKey, option.id)}
                  accessible={true}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: isSelected }}
                  accessibilityLabel={`${option.label}, ${isSelected ? "selected" : "not selected"}`}
                >
                  <Ionicons
                    name={
                      isSelected ? "checkbox" : "checkbox-outline"
                    }
                    size={20}
                    color={isSelected ? colors.ACCENT : colors.GRAY}
                  />
                  <Text
                    style={[
                      styles.optionLabel,
                      { color: colors.TEXT_DARK },
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </ScrollView>

      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.button, { borderColor: colors.BORDER, borderWidth: 1 }]}
          onPress={handleReset}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Reset filters"
        >
          <Text style={[styles.buttonText, { color: colors.TEXT_DARK }]}>
            Reset
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.ACCENT }]}
          onPress={handleApply}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Apply filters"
        >
          <Text style={[styles.buttonText, { color: "#fff" }]}>
            Apply Filters
          </Text>
        </TouchableOpacity>
      </View>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  filterSection: {
    marginBottom: SPACING.L,
  },
  sectionTitle: {
    ...TYPOGRAPHY.SEMIBOLD_16,
    marginBottom: SPACING.M,
  },
  filterOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: SPACING.M,
    paddingHorizontal: SPACING.M,
    borderRadius: RADIUS.M,
    borderWidth: 1,
    marginBottom: SPACING.M,
  },
  optionLabel: {
    ...TYPOGRAPHY.REGULAR_14,
    marginLeft: SPACING.M,
  },
  actionButtons: {
    flexDirection: "row",
    gap: SPACING.M,
    paddingTop: SPACING.L,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  button: {
    flex: 1,
    paddingVertical: SPACING.M,
    borderRadius: RADIUS.M,
    alignItems: "center",
  },
  buttonText: {
    ...TYPOGRAPHY.SEMIBOLD_16,
  },
});
