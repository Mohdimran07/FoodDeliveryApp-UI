import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import WelcomeScreen from "../screens/auth/WelcomeScreen";
import PermissionsScreen from "../screens/auth/PermissionsScreen";
import ProfileSetupScreen from "../screens/auth/ProfileSetupScreen";
import AddressSetupScreen from "../screens/auth/AddressSetupScreen";

const Stack = createNativeStackNavigator();

export default function OnboardingNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
        options={{ animationEnabled: false }}
      />
      <Stack.Screen
        name="Permissions"
        component={PermissionsScreen}
        options={{ animationEnabled: false }}
      />
      <Stack.Screen
        name="ProfileSetup"
        component={ProfileSetupScreen}
        options={{ animationEnabled: false }}
      />
      <Stack.Screen
        name="AddressSetup"
        component={AddressSetupScreen}
        options={{ animationEnabled: false }}
      />
    </Stack.Navigator>
  );
}
