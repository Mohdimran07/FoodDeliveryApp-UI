import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Configure your backend URL here
// For local development: "http://192.168.100.3:5000/api" (your machine's IP)
// For emulator: "http://10.0.2.2:5000/api"
// For production: your server URL
const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || "http://192.168.100.4:7000/api"; // Default to localhost if not set

console.log("🚀 API Client initialized with:", API_BASE_URL);

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Add token and timestamp to requests
apiClient.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Optimization: Track start time for performance monitoring
    (config as any).metadata = { startTime: new Date().getTime() };

    console.log("📤 API Request:", {
      url: `${config.baseURL}${config.url}`,
      method: config.method?.toUpperCase(),
      hasToken: !!token,
    });

    return config;
  },
  (error) => {
    console.error("❌ Request Error:", error);
    return Promise.reject(error);
  },
);

// Handle responses
apiClient.interceptors.response.use(
  (response) => {
    // Optimization: Calculate and log duration
    const startTime = (response.config as any).metadata?.startTime;
    const duration = startTime ? new Date().getTime() - startTime : null;

    console.log(`✅ API Response [${duration}ms]:`, {
      status: response.status,
      url: response.config.url,
    });
    return response;
  },
  (error) => {
    console.error("❌ API Error:", {
      status: error.response?.status,
      statusText: error.response?.statusText,
      message: "Something went wrong, Please try again later.",
      code: error.code,
      url: error.config?.url,
      data: error.response?.data,
      timestamp: new Date().toLocaleTimeString(),
    });

    // Check for common issues
    if (error.code === "ECONNREFUSED") {
      console.error("🔴 Connection Refused - Backend may not be running");
    }
    if (error.code === "ENOTFOUND") {
      console.error("🔴 Cannot find host - Check API URL and network");
    }
    if (error.code === "ETIMEDOUT") {
      console.error(
        "🔴 Connection Timeout - Backend taking too long or unreachable",
      );
    }

    if (error.response?.status === 401) {
      AsyncStorage.removeItem("authToken");
    }

    return Promise.reject(error);
  },
);

export default apiClient;
