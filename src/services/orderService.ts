import apiClient from "./apiClient";
import {
  CreateOrderData,
  Order,
  OrderStatusUpdate,
  PaymentStatusUpdate,
  CancelOrderData,
  OrderReviewData,
  AssignDeliveryData,
} from "./orderTypes";

// Create Order
export const createOrder = async (orderData: CreateOrderData): Promise<{ success: boolean; orderId: string; order: Order }> => {
  try {
    const response = await apiClient.post("/orders/create", orderData);
    return response.data;
  } catch (error: any) {
    console.error("Error creating order:", error);
    throw error;
  }
};

// Get User Orders
export const getUserOrders = async (): Promise<{ success: boolean; orders: Order[] }> => {
  try {
    const response = await apiClient.get("/orders/user");
    return response.data;
  } catch (error: any) {
    console.error("Error fetching user orders:", error);
    throw error;
  }
};

// Get Order by ID
export const getOrderById = async (orderId: string): Promise<{ success: boolean; order: Order }> => {
  try {
    const response = await apiClient.get(`/orders/${orderId}`);
    return response.data;
  } catch (error: any) {
    console.error(`Error fetching order ${orderId}:`, error);
    throw error;
  }
};

// Update Order Status
export const updateOrderStatus = async (
  orderId: string,
  statusData: OrderStatusUpdate
): Promise<{ success: boolean; order: Order }> => {
  try {
    const response = await apiClient.put(`/orders/${orderId}/status`, statusData);
    return response.data;
  } catch (error: any) {
    console.error(`Error updating order status for ${orderId}:`, error);
    throw error;
  }
};

// Update Payment Status
export const updatePaymentStatus = async (
  orderId: string,
  paymentData: PaymentStatusUpdate
): Promise<{ success: boolean; order: Order }> => {
  try {
    const response = await apiClient.put(`/orders/${orderId}/payment-status`, paymentData);
    return response.data;
  } catch (error: any) {
    console.error(`Error updating payment status for ${orderId}:`, error);
    throw error;
  }
};

// Cancel Order
export const cancelOrder = async (
  orderId: string,
  cancelData: CancelOrderData
): Promise<{ success: boolean; order: Order }> => {
  try {
    const response = await apiClient.put(`/orders/${orderId}/cancel`, cancelData);
    return response.data;
  } catch (error: any) {
    console.error(`Error cancelling order ${orderId}:`, error);
    throw error;
  }
};

// Add Order Review
export const addOrderReview = async (
  orderId: string,
  reviewData: OrderReviewData
): Promise<{ success: boolean; order: Order }> => {
  try {
    const response = await apiClient.put(`/orders/${orderId}/review`, reviewData);
    return response.data;
  } catch (error: any) {
    console.error(`Error adding review for order ${orderId}:`, error);
    throw error;
  }
};

// Assign Delivery Person
export const assignDeliveryPerson = async (
  orderId: string,
  assignData: AssignDeliveryData
): Promise<{ success: boolean; order: Order }> => {
  try {
    const response = await apiClient.put(`/orders/${orderId}/assign-delivery`, assignData);
    return response.data;
  } catch (error: any) {
    console.error(`Error assigning delivery person for ${orderId}:`, error);
    throw error;
  }
};

// Get Restaurant Orders
export const getRestaurantOrders = async (restaurantId: string): Promise<{ success: boolean; orders: Order[] }> => {
  try {
    const response = await apiClient.get(`/orders/restaurant/${restaurantId}`);
    return response.data;
  } catch (error: any) {
    console.error(`Error fetching orders for restaurant ${restaurantId}:`, error);
    throw error;
  }
};
