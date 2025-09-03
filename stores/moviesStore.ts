import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface MoviesClientState {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const useMoviesStore = create<MoviesClientState>()(
  persist(
    (set) => ({
      searchQuery: "",
      setSearchQuery: (query: string) => set({ searchQuery: query }),
    }),
    {
      name: "movies-client-state",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
