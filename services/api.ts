import { FETCH_MOVIES_TYPE, TMDB_CONFIG } from "@/constants/api";

const getMoviesEndpoint = (type: string, query?: string) => {
  switch (type) {
    case FETCH_MOVIES_TYPE.TRENDING:
      return `${TMDB_CONFIG.BASE_URL}/trending/movie/week`;
    case FETCH_MOVIES_TYPE.SEARCH:
      return query
        ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${TMDB_CONFIG.BASE_URL}/trending/movie/week`;
    default:
      return `${TMDB_CONFIG.BASE_URL}/trending/movie/week`;
  }
};

export const fetchMovies = async ({
  type,
  query,
}: {
  query?: string;
  type: string;
}): Promise<Movie[]> => {
  const endpoint = getMoviesEndpoint(type, query);

  const response = await fetch(endpoint, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }

  const data = await response.json();
  return data.results;
};

export const fetchMovieDetails = async ({
  movieId,
}: {
  movieId: string;
}): Promise<MovieDetails> => {
  const endpoint = `${TMDB_CONFIG.BASE_URL}/movie/${movieId}`;

  const response = await fetch(endpoint, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });

  if (!response.ok) {
    throw new Error(response.statusText);
  }

  return await response.json();
};
