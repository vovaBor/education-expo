import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { notificationService } from "@/services/notificationService";

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],

      addToFavorites: async (movie: Movie) => {
        const favoriteMovie: FavoriteMovie = {
          ...movie,
          addedAt: new Date().toISOString(),
        };

        set((state) => ({
          favorites: [favoriteMovie, ...state.favorites],
        }));

        await notificationService.sendFavoriteAddedNotification(movie.title);

        try {
          const imagesToPreload: string[] = [];

          if (movie.poster_path) {
            imagesToPreload.push(
              `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
            );
          }
          if (movie.backdrop_path) {
            imagesToPreload.push(
              `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`,
            );
          }

          await Promise.all(
            imagesToPreload.map((uri) =>
              Image.prefetch(uri, { cachePolicy: "memory-disk" }),
            ),
          );
        } catch (error) {
          console.warn(
            `⚠️ Failed to cache images for "${movie.title}":`,
            error,
          );
        }
      },

      removeFromFavorites: (movieId: number) => {
        set((state) => ({
          favorites: state.favorites.filter((fav) => fav.id !== movieId),
        }));
      },

      isFavorite: (movieId: number) => {
        const { favorites } = get();
        return favorites.some((fav) => fav.id === movieId);
      },

      clearFavorites: () => {
        set({ favorites: [] });
      },
    }),
    {
      name: "favorites-storage",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
