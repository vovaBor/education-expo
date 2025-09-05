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
      <SafeAreaView className="flex-1 bg-primary">
        <RenderHeader />
        <FavoritesEmptyState />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-primary px-5">
      <FavoritesList favorites={favorites} ListHeaderComponent={RenderHeader} />
    </SafeAreaView>
  );
}
