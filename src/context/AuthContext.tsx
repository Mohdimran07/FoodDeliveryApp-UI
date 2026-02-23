import React, {
  createContext,
  useState,
  useCallback,
  useEffect,
  useContext,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// ─────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────
export interface AuthUser {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  [key: string]: any;
}

interface AuthContextType {
  // State
  isLoggedIn: boolean;
  hasCompletedOnboarding: boolean;
  user: AuthUser | null;
  isRestoring: boolean; // true while reading AsyncStorage on startup

  // Actions
  loginExistingUser: (user: AuthUser) => Promise<void>;
  registerNewUser: (user: AuthUser) => Promise<void>;
  completeOnboarding: () => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (userData: Partial<AuthUser>) => Promise<void>;
}

// ─────────────────────────────────────────────────────────────
// AsyncStorage keys
// ─────────────────────────────────────────────────────────────
const STORAGE_KEYS = {
  IS_LOGGED_IN: "@auth/isLoggedIn",
  HAS_COMPLETED_ONBOARDING: "@auth/hasCompletedOnboarding",
  USER: "@auth/user",
} as const;

// ─────────────────────────────────────────────────────────────
// Context
// ─────────────────────────────────────────────────────────────
const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  hasCompletedOnboarding: false,
  user: null,
  isRestoring: true,
  loginExistingUser: async () => {},
  registerNewUser: async () => {},
  completeOnboarding: async () => {},
  logout: async () => {},
  updateUser: async () => {},
});

export { AuthContext };

// ─────────────────────────────────────────────────────────────
// Provider
// ─────────────────────────────────────────────────────────────
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isRestoring, setIsRestoring] = useState(true);

  // ── Restore persisted auth state on app start ──────────────
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const [storedLogin, storedOnboarding, storedUser] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.IS_LOGGED_IN),
          AsyncStorage.getItem(STORAGE_KEYS.HAS_COMPLETED_ONBOARDING),
          AsyncStorage.getItem(STORAGE_KEYS.USER),
        ]);

        if (storedLogin === "true") {
          setIsLoggedIn(true);
        }
        if (storedOnboarding === "true") {
          setHasCompletedOnboarding(true);
        }
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (e) {
        // If storage read fails, default to logged-out state (safe)
        console.warn("Failed to restore auth session:", e);
      } finally {
        setIsRestoring(false);
      }
    };

    restoreSession();
  }, []);

  // ── Login existing user (skips onboarding) ─────────────────
  const loginExistingUser = useCallback(async (userData: AuthUser) => {
    setIsLoggedIn(true);
    setHasCompletedOnboarding(true);
    setUser(userData);
    await Promise.all([
      AsyncStorage.setItem(STORAGE_KEYS.IS_LOGGED_IN, "true"),
      AsyncStorage.setItem(STORAGE_KEYS.HAS_COMPLETED_ONBOARDING, "true"),
      AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData)),
    ]);
  }, []);

  // ── Register new user (requires onboarding) ────────────────
  const registerNewUser = useCallback(async (userData: AuthUser) => {
    setIsLoggedIn(true);
    setHasCompletedOnboarding(false);
    setUser(userData);
    await Promise.all([
      AsyncStorage.setItem(STORAGE_KEYS.IS_LOGGED_IN, "true"),
      AsyncStorage.setItem(STORAGE_KEYS.HAS_COMPLETED_ONBOARDING, "false"),
      AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData)),
    ]);
  }, []);

  // ── Complete onboarding ────────────────────────────────────
  const completeOnboarding = useCallback(async () => {
    setHasCompletedOnboarding(true);
    await AsyncStorage.setItem(STORAGE_KEYS.HAS_COMPLETED_ONBOARDING, "true");
  }, []);

  // ── Logout — clears all persisted state ───────────────────
  const logout = useCallback(async () => {
    setIsLoggedIn(false);
    setHasCompletedOnboarding(false);
    setUser(null);
    await Promise.all([
      AsyncStorage.multiRemove([
        STORAGE_KEYS.IS_LOGGED_IN,
        STORAGE_KEYS.HAS_COMPLETED_ONBOARDING,
        STORAGE_KEYS.USER,
        "authToken",
      ]),
    ]);
  }, []);

  // ── Update user profile data ──────────────────────────────
  const updateUser = useCallback(
    async (userData: Partial<AuthUser>) => {
      if (!user) return;

      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      await AsyncStorage.setItem(
        STORAGE_KEYS.USER,
        JSON.stringify(updatedUser),
      );
    },
    [user],
  );

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        hasCompletedOnboarding,
        user,
        isRestoring,
        loginExistingUser,
        registerNewUser,
        completeOnboarding,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ─────────────────────────────────────────────────────────────
// useAuth — convenience hook (throws if used outside provider)
// ─────────────────────────────────────────────────────────────
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export default AuthContext;
