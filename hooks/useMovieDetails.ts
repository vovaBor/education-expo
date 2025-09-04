import { useQuery } from "@tanstack/react-query";
import { fetchMovieDetails } from "@/services/api";

export const useMovieDetails = (movieId: string) => {
  const movieDetailsQuery = useQuery({
    queryKey: [movieId],
    queryFn: () => fetchMovieDetails({ movieId }),
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });

  return {
    // Server state
    movieDetails: movieDetailsQuery.data,
    isLoading: movieDetailsQuery.isLoading,
    error: movieDetailsQuery.error,
  };
};
