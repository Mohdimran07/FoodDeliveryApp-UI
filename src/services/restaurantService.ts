import apiClient from "./apiClient";

// Get all restaurants
export const getAllRestaurants = async () => {
  try {
    const response = await apiClient.get("/restaurants");
//     console.log(response)
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to fetch restaurants" };
  }
};

// Get restaurant by ID with menu items
export const getRestaurantById = async (restaurantId: string) => {
  try {
    const response = await apiClient.get(`/restaurants/${restaurantId}`);
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to fetch restaurant" };
  }
};

// Search restaurants
export const searchRestaurants = async (query: string) => {
  try {
    const response = await apiClient.get("/restaurants/search", {
      params: { query },
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Search failed" };
  }
};

// Get menu items by restaurant
export const getMenuItems = async (restaurantId: string, category?: string) => {
  try {
    const response = await apiClient.get(`/restaurants/${restaurantId}/menu`, {
      params: { ...(category && { category }) },
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to fetch menu items" };
  }
};

// Get menu item by ID
export const getMenuItemById = async (menuItemId: string) => {
  try {
    const response = await apiClient.get(`/restaurants/menu/${menuItemId}`);
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to fetch menu item" };
  }
};

// Get categories
export const getCategories = async () => {
  try {
    const response = await apiClient.get("/restaurants/categories/all");
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to fetch categories" };
  }
};
