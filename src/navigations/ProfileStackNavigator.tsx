import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProfileScreen from "../screens/profile/ProfileScreen";
import AddressScreen from "../screens/profile/AddressScreen";
import PaymentMethodsScreen from "../screens/profile/PaymentMethodsScreen";
import SettingsHelpScreen from "../screens/profile/SettingsHelpScreen";
import OrderHistoryScreen from "../screens/orders/OrderHistoryScreen";
import OrderDetailsScreen from "../screens/orders/OrderDetailsScreen";
import EditProfileScreen from "../screens/profile/EditProfileScreen";
import EditAddressScreen from "../screens/profile/EditAddressScreen";
import EditPaymentScreen from "../screens/profile/EditPaymentScreen";
import NotificationCenterScreen from "../screens/profile/NotificationCenterScreen";

const Stack = createNativeStackNavigator();

export default function ProfileStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ProfileHome"
        component={ProfileScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="EditProfileScreen"
        component={EditProfileScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Addresses"
        component={AddressScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="EditAddressScreen"
        component={EditAddressScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Payments"
        component={PaymentMethodsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="EditPaymentScreen"
        component={EditPaymentScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SettingsHelp"
        component={SettingsHelpScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="NotificationCenter"
        component={NotificationCenterScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="OrderHistory"
        component={OrderHistoryScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="OrderDetails"
        component={OrderDetailsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
