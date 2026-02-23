import { create } from "zustand";

type OrderState = {
  activeOrderId: string | null;
  setActiveOrder: (id: string) => void;
  clearActiveOrder: () => void;
};

export const useOrderStore = create<OrderState>((set) => ({
  activeOrderId: null,
  setActiveOrder: (id) => set({ activeOrderId: id }),
  clearActiveOrder: () => set({ activeOrderId: null }),
}));
