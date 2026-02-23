import apiClient from "./apiClient";

// Get cart
export const getCart = async () => {
  try {
    const response = await apiClient.get("/cart");
    return response;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to fetch cart" };
  }
};

// Add item to cart
export const addToCart = async (restaurantId: string, menuItemId: string, quantity: number) => {
  try {
    const response = await apiClient.post("/cart/add", {
      restaurantId,
      menuItemId,
      quantity,
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to add to cart" };
  }
};

// Update cart item quantity
export const updateCartItem = async (restaurantId: string, menuItemId: string, quantity: number) => {
  console.log('updateCartItem called with:', restaurantId, menuItemId, quantity)
  try {
    const response = await apiClient.put("/cart/update", {
      restaurantId,
      menuItemId,
      quantity,
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to update cart" };
  }
};

// Remove item from cart
export const removeFromCart = async (restaurantId: string, menuItemId: string) => {
  try {
    const response = await apiClient.delete(`/cart/${restaurantId}/${menuItemId}`);
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to remove item" };
  }
};

// Clear cart
export const clearCart = async () => {
  try {
    const response = await apiClient.delete("/cart");
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to clear cart" };
  }
};

// Update cart (delivery fee, notes)
export const updateCart = async (deliveryFee?: number, notes?: string) => {
  try {
    const response = await apiClient.put("/cart", {
      ...(deliveryFee !== undefined && { deliveryFee }),
      ...(notes && { notes }),
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to update cart" };
  }
};
