import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFavorites } from "@/hooks/useFavorites";
import { useFavoritesActions } from "@/hooks/useFavoritesActions";
import {
  FavoritesHeader,
  FavoritesEmptyState,
  FavoritesList,
} from "@/components";

export default function FavoritesScreen() {
  const { favorites, favoritesCount, clearFavorites } = useFavorites();
  const { handleClearAll } = useFavoritesActions({ clearFavorites });

  const RenderHeader = () => (
    <FavoritesHeader
      favoritesCount={favoritesCount}
      onClearAll={handleClearAll}
    />
  );

  if (!favorites.length) {
    return (
      <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
        <RenderHeader />
        <FavoritesEmptyState />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark px-5">
      <FavoritesList favorites={favorites} ListHeaderComponent={RenderHeader} />
    </SafeAreaView>
  );
}
