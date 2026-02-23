import { create } from "zustand";

export interface FavoriteItem {
  id: string;
  name: string;
  rating: number;
  cuisine?: string;
  imageUrl?: string;
  type: "restaurant" | "dish";
}

interface FavoriteStore {
  favorites: FavoriteItem[];
  addFavorite: (item: FavoriteItem) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  clearFavorites: () => void;
}

export const useFavoriteStore = create<FavoriteStore>((set, get) => ({
  favorites: [],

  addFavorite: (item: FavoriteItem) => {
    set((state) => ({
      favorites: [...state.favorites, item],
    }));
  },

  removeFavorite: (id: string) => {
    set((state) => ({
      favorites: state.favorites.filter((fav) => fav.id !== id),
    }));
  },

  isFavorite: (id: string) => {
    return get().favorites.some((fav) => fav.id === id);
  },

  clearFavorites: () => {
    set({ favorites: [] });
  },
}));
