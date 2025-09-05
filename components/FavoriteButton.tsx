import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '@/hooks/useFavorites';

interface FavoriteButtonProps {
  movie: Movie;
  size?: number;
  onPress?: () => void;
}

export const FavoriteButton: React.FC<FavoriteButtonProps> = ({
  movie,
  size = 24,
  onPress,
}) => {
  const { isFavorite, toggleFavorite } = useFavorites();

  const isMovieFavorite = isFavorite(movie.id);

  const handlePress = async () => {
    await toggleFavorite(movie);
    onPress?.();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      className="p-2 bg-black/50 rounded-full"
      activeOpacity={0.7}
    >
      <Ionicons
        name={isMovieFavorite ? "heart" : "heart-outline"}
        size={size}
        color={isMovieFavorite ? "#ef4444" : "#ffffff"}
      />
    </TouchableOpacity>
  );
}; 