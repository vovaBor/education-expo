import { useCallback } from "react";
import { useFavoritesStore } from "@/stores/favoritesStore";

export const useFavorites = () => {
  const {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    clearFavorites,
  } = useFavoritesStore();

  const toggleFavorite = useCallback(
    async (movie: Movie) => {
      if (isFavorite(movie.id)) {
        removeFromFavorites(movie.id);
      } else {
        await addToFavorites(movie);
      }
    },
    [isFavorite, addToFavorites, removeFromFavorites],
  );

  const getFavoriteMovie = useCallback(
    (movieId: number): FavoriteMovie | null => {
      return favorites.find((fav) => fav.id === movieId) || null;
    },
    [favorites],
  );

  return {
    favorites,
    favoritesCount: favorites.length,

    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite,
    getFavoriteMovie,
    clearFavorites,
  };
};
