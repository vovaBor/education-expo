import React from "react";
import { MovieCard } from "@/components";

interface FavoriteMovieItemProps {
  item: FavoriteMovie;
}

export function FavoriteMovieItem({ item }: FavoriteMovieItemProps) {
  return <MovieCard {...item} />;
}
