import { useQuery } from "@tanstack/react-query";
import { fetchMovies } from "@/services/api";
import { useMoviesStore } from "@/stores/moviesStore";
import { useCallback } from "react";

export const useMovies = (type: string) => {
  const clientState = useMoviesStore();

  const moviesQuery = useQuery({
    queryKey: [clientState.searchQuery, type],
    queryFn: () => fetchMovies({ type, query: clientState.searchQuery }),
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });

  const handleSearch = useCallback(
    (query: string) => {
      clientState.setSearchQuery(query);
    },
    [clientState],
  );

  const clearSearch = useCallback(() => {
    clientState.setSearchQuery("");
  }, [clientState]);

  return {
    // Server state
    movies: moviesQuery.data || null,
    isLoading: moviesQuery.isLoading,
    error: moviesQuery.error,

    // Client state
    searchQuery: clientState.searchQuery,

    // Actions
    handleSearch,
    clearSearch,
  };
};
