import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BottomTabNavigator from "./BottomTabNavigator";
import RestaurantScreen from "../screens/restaurant/RestaurantScreen";
import ItemCustomizationScreen from "../screens/restaurant/ItemCustomizationScreen";
import MenuFiltersScreen from "../screens/restaurant/MenuFiltersScreen";
import CartScreen from "../screens/cart/CartScreen";
import CheckoutScreen from "../screens/cart/CheckoutScreen";
import OrderTrackingScreen from "../screens/orders/OrderTrackingScreen";
import OrderSuccessScreen from "../screens/orders/OrderSuccessScreen";
import SearchScreen from "../screens/home/SearchScreen";
import SearchFiltersScreen from "../screens/home/SearchFiltersScreen";
import FavoritesScreen from "../screens/home/FavoritesScreen";
import CategoryScreen from "../screens/home/CategoryScreen";
import NotificationsScreen from "../screens/home/NotificationsScreen";
import NotificationCenterScreen from "../screens/profile/NotificationCenterScreen";
import CouponsScreen from "../screens/home/CouponsScreen";
import RatingsReviewsScreen from "../screens/home/RatingsReviewsScreen";
import { useAppColors } from "../context/ThemeContext";

export type AppStackParamList = {
  Tabs: undefined;
  RestaurantDetails: {
    restaurantName: string;
    restaurantRating: number;
    restaurantsId: string;
  };
  RestaurantInfo: undefined;
  MenuFilters: undefined;
  ItemCustomization: { item: any };
  Cart: undefined;
  Checkout: undefined;
  OrderTracking: { orderId: string };
  OrderSuccessScreen: undefined;
  Search: undefined;
  SearchFilters: { query: string };
  Favorites: undefined;
  Categories: undefined;
  Notifications: undefined;
  NotificationCenter: undefined;
  Coupons: undefined;
  RatingsReviews: undefined;
};

const Stack = createNativeStackNavigator<AppStackParamList>();

export default function AppNavigator() {
  const colors = useAppColors();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: { fontWeight: "700" },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="Tabs"
        component={BottomTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="RestaurantDetails"
        component={RestaurantScreen}
        options={{ title: "Restaurant" }}
      />
      <Stack.Screen
        name="RestaurantInfo"
        component={RestaurantScreen}
        options={{ title: "Info" }}
      />
      <Stack.Screen
        name="MenuFilters"
        component={MenuFiltersScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ItemCustomization"
        component={ItemCustomizationScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Cart"
        component={CartScreen}
        options={{ title: "My Cart" }}
      />
      <Stack.Screen
        name="Checkout"
        component={CheckoutScreen}
        options={{ title: "Checkout" }}
      />
      <Stack.Screen
        name="OrderSuccessScreen"
        component={OrderSuccessScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="OrderTracking"
        component={OrderTrackingScreen}
        options={{ title: "Track Order" }}
      />
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SearchFilters"
        component={SearchFiltersScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Categories"
        component={CategoryScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="NotificationCenter"
        component={NotificationCenterScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Coupons"
        component={CouponsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="RatingsReviews"
        component={RatingsReviewsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
