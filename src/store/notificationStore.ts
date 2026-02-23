import { create } from "zustand";

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "order" | "promo" | "info" | "warning";
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
}

interface NotificationStore {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, "id">) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
  clearAll: () => void;
  unreadCount: () => number;
}

export const useNotificationStore = create<NotificationStore>((set, get) => ({
  notifications: [
    {
      id: "1",
      title: "Order Delivered",
      message: "Your order from Spicy Hub has been delivered",
      type: "order",
      timestamp: new Date(Date.now() - 60000),
      read: false,
    },
    {
      id: "2",
      title: "Special Offer",
      message: "Get 30% off on all orders above ₹300",
      type: "promo",
      timestamp: new Date(Date.now() - 3600000),
      read: false,
    },
    {
      id: "3",
      title: "Order Confirmed",
      message: "Your order #12345 is being prepared",
      type: "order",
      timestamp: new Date(Date.now() - 7200000),
      read: true,
    },
  ],

  addNotification: (notification) => {
    set((state) => ({
      notifications: [
        {
          ...notification,
          id: Date.now().toString(),
        },
        ...state.notifications,
      ],
    }));
  },

  markAsRead: (id: string) => {
    set((state) => ({
      notifications: state.notifications.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif
      ),
    }));
  },

  markAllAsRead: () => {
    set((state) => ({
      notifications: state.notifications.map((notif) => ({
        ...notif,
        read: true,
      })),
    }));
  },

  deleteNotification: (id: string) => {
    set((state) => ({
      notifications: state.notifications.filter((notif) => notif.id !== id),
    }));
  },

  clearAll: () => {
    set({ notifications: [] });
  },

  unreadCount: () => {
    return get().notifications.filter((notif) => !notif.read).length;
  },
}));
