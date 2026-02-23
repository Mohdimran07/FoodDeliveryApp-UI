import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/home/HomeScreen";
import OrdersScreen from "../screens/orders/OrdersScreen";
import CartScreen from "../screens/cart/CartScreen";

import { TYPOGRAPHY } from "../theme";
import { useCartStore } from "../store/cartStore";
import { useAppColors } from "../context/ThemeContext";
import ProfileStackNavigator from "./ProfileStackNavigator";

export type TabParamList = {
  Home: undefined;
  Orders: undefined;
  Profile: undefined;
  Cart: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

export default function BottomTabNavigator() {
  const totalItems = useCartStore((state) => state.totalItems());
  const colors = useAppColors(); // ← live theme colors

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        // ✅ Theme-aware tab bar — updates instantly on dark mode toggle
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          borderTopWidth: 1,
        },

        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,

        tabBarLabelStyle: {
          fontSize: TYPOGRAPHY.caption.fontSize,
          fontWeight: "600",
        },

        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          switch (route.name) {
            case "Home":
              iconName = focused ? "home" : "home-outline";
              break;
            case "Orders":
              iconName = focused ? "receipt" : "receipt-outline";
              break;
            case "Profile":
              iconName = focused ? "person" : "person-outline";
              break;
            case "Cart":
              iconName = focused ? "cart" : "cart-outline";
              break;
            default:
              iconName = "ellipse-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: ({ color }) => (
            <Text style={{ ...TYPOGRAPHY.caption, color }}>Home</Text>
          ),
        }}
      />

      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          tabBarLabel: ({ color }) => (
            <Text style={{ ...TYPOGRAPHY.caption, color }}>Orders</Text>
          ),
        }}
      />

      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarLabel: ({ color }) => (
            <Text style={{ ...TYPOGRAPHY.caption, color }}>Cart</Text>
          ),
          tabBarBadge: totalItems > 0 ? totalItems : undefined,
          tabBarBadgeStyle: {
            backgroundColor: colors.primary,
            color: colors.white,
            fontSize: 12,
          },
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileStackNavigator}
        options={{
          tabBarLabel: ({ color }) => (
            <Text style={{ ...TYPOGRAPHY.caption, color }}>Profile</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}
