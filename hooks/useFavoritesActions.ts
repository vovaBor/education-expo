import { Alert } from "react-native";

interface UseFavoritesActionsProps {
  clearFavorites: () => void;
}

export function useFavoritesActions({ clearFavorites }: UseFavoritesActionsProps) {
  const handleClearAll = () => {
    Alert.alert(
      "Clear All Favorites",
      "This will remove all movies from your favorites. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear All",
          style: "destructive",
          onPress: clearFavorites,
        },
      ],
    );
  };

  return {
    handleClearAll,
  };
} 