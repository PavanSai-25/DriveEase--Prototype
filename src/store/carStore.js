import { create } from "zustand";
import { persist } from "zustand/middleware";
import cars from "../data/cars.json";

const defaultFilters = {
  query: "",
  type: "All",
  seats: "All",
  transmission: "All",
  fuelType: "All",
  priceRange: 13000,
  rating: 0,
  sort: "popular",
};

export const useCarStore = create(
  persist(
    (set) => ({
      cars,
      filters: defaultFilters,
      selectedCar: null,
      wishlist: [],
      recentlyViewed: [],
      compare: [],
      setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
      resetFilters: () => set({ filters: defaultFilters }),
      setSelectedCar: (car) =>
        set((state) => ({
          selectedCar: car,
          recentlyViewed: car ? [car.id, ...state.recentlyViewed.filter((id) => id !== car.id)].slice(0, 6) : state.recentlyViewed,
        })),
      toggleWishlist: (id) =>
        set((state) => ({ wishlist: state.wishlist.includes(id) ? state.wishlist.filter((item) => item !== id) : [...state.wishlist, id] })),
      toggleCompare: (id) =>
        set((state) => {
          if (state.compare.includes(id)) return { compare: state.compare.filter((item) => item !== id) };
          if (state.compare.length >= 3) return state;
          return { compare: [...state.compare, id] };
        }),
    }),
    { name: "driveease-cars" },
  ),
);
