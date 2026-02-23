import RootNavigator from "./src/navigations/RootNavigator";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider } from "./src/context/AuthContext";
import { ThemeProvider } from "./src/context/ThemeContext";
import { StripeProvider } from "@stripe/stripe-react-native";

export default function App() {
  return (
    <SafeAreaProvider>
      <StripeProvider
        publishableKey="pk_test_51T28pdCF7RHqfypV6JgDtB0njbGLsEAdhGXNQPqSYZ38uoaKT8IHws8ka2HGjthfqaEddih9kutkeKIMbrGZPFUS00LREx5yyc"
        urlScheme="firstapp"
      >
        <AuthProvider>
          <ThemeProvider>
            <RootNavigator />
          </ThemeProvider>
        </AuthProvider>
      </StripeProvider>
    </SafeAreaProvider>
  );
}
