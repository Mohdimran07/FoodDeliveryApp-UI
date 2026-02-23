// Order Item Interface
export interface OrderItem {
  menuItemId: string;
  restaurantId: string;
  quantity: number;
  price: number;
  subtotal: number;
}

// Delivery Address Interface
export interface DeliveryAddress {
  address: string;
  type: "Home" | "Work" | "Other";
  street?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

// Payment Method Interface
export interface PaymentMethod {
  name: string;
  type: "card" | "upi" | "wallet" | "cash";
}

// Delivery Time Interface
export interface DeliveryTime {
  estimatedTime: number;
  actualDeliveryTime?: number;
}

// Create Order Data Interface
export interface CreateOrderData {
  userId: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: "Pending" | "Completed" | "Failed" | "Refunded";
  orderStatus:
    | "Pending"
    | "Confirmed"
    | "Preparing"
    | "Ready"
    | "Out for Delivery"
    | "Delivered"
    | "Cancelled";
  deliveryAddress: DeliveryAddress;
  deliveryTime: DeliveryTime;
  specialInstructions?: string;
}

// Complete Order Interface
export interface Order extends CreateOrderData {
  _id: string;
  orderId: string;
  createdAt: string;
  updatedAt: string;
  deliveryPersonId?: string;
  rating?: number;
  review?: string;
  isCancelled: boolean;
  cancellationReason?: string;
  cancellationTime?: string;
}

// Order Status Update Interface
export interface OrderStatusUpdate {
  status:
    | "Pending"
    | "Confirmed"
    | "Preparing"
    | "Ready"
    | "Out for Delivery"
    | "Delivered"
    | "Cancelled";
}

// Payment Status Update Interface
export interface PaymentStatusUpdate {
  paymentStatus: "Pending" | "Completed" | "Failed" | "Refunded";
}

// Cancel Order Data Interface
export interface CancelOrderData {
  cancellationReason: string;
}

// Order Review Data Interface
export interface OrderReviewData {
  rating: number;
  review: string;
}

// Assign Delivery Data Interface
export interface AssignDeliveryData {
  deliveryPersonId: string;
}
