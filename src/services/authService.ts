import apiClient from "./apiClient";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Register user
export const registerUser = async (
  name: string,
  email: string,
  password: string,
  phone: string,
) => {
  console.log("authServices Register:", { name, email, password, phone });
  try {
    const response = await apiClient.post("/auth/register", {
      name,
      email,
      password,
      phone,
    });
    console.log("Register Response:", response.data);
    if (response.data.token) {
      await AsyncStorage.setItem("authToken", response.data.token);
      console.log("Token saved to AsyncStorage");
    }

    return response.data;
  } catch (error: any) {
    console.log("Register Error:", error);
    const errorMessage =
      error.response?.data?.message || error.message || "Registration failed";
    throw { message: errorMessage };
  }
};

// Login user
export const loginUser = async (email: string, password: string) => {
  console.log("authServices Login:", { email, password });
  try {
    const response = await apiClient.post("/auth/login", {
      email,
      password,
    });
    console.log("Login Response:", response.data);
    if (response.data.token) {
      await AsyncStorage.setItem("authToken", response.data.token);
      console.log("Token saved to AsyncStorage");
    }

    return response;
  } catch (error: any) {
    console.log("Login Error:", error);
    const errorMessage =
      error.response?.data?.message || error.message || "Login failed";
    throw { message: errorMessage };
  }
};

// Get user profile
export const getUserProfile = async () => {
  try {
    const response = await apiClient.get("/auth/profile");
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to fetch profile" };
  }
};

// Update user profile
export const updateUserProfile = async (
  name: string,
  phone: string,
  profileImage?: string,
) => {
  try {
    const response = await apiClient.put("/auth/profile", {
      name,
      phone,
      profileImage,
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to update profile" };
  }
};

// Add address
export const addUserAddress = async (
  address: string,
  addressType: string,
  isPrimary: boolean,
) => {
  try {
    const response = await apiClient.post("/auth/address", {
      address,
      addressType,
      isPrimary,
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to add address" };
  }
};

// Logout
export const logout = async () => {
  await AsyncStorage.removeItem("authToken");
};
