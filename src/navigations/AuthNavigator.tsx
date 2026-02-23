import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/auth/Login";
import RegisterScreen from "../screens/auth/Register";
import IntroScreen from "../screens/auth/IntroScreen";
import OtpScreen from "../screens/auth/OtpScreen";

export type AuthStackParamList = {
  Intro: undefined;
  Login: undefined;
  Register: undefined;
  OTP: { email: string };
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export default function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Intro" component={IntroScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="OTP" component={OtpScreen} />
    </Stack.Navigator>
  );
}
