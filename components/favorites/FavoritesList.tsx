import React from "react";
import { FlatList, StyleSheet } from "react-native";
import { FavoriteMovieItem } from "@/components";

interface FavoritesListProps {
  favorites: FavoriteMovie[];
  ListHeaderComponent: React.ComponentType | React.ReactElement;
}

export function FavoritesList({
  favorites,
  ListHeaderComponent,
}: FavoritesListProps) {
  const renderMovieItem = ({ item }: { item: FavoriteMovie }) => (
    <FavoriteMovieItem item={item} />
  );

  return (
    <FlatList
      ListHeaderComponent={ListHeaderComponent}
      data={favorites}
      renderItem={renderMovieItem}
      keyExtractor={(item) => item.id.toString()}
      numColumns={3}
      columnWrapperStyle={styles.moviesList}
      className="mt-2 pb-32"
      scrollEnabled={false}
      removeClippedSubviews={true}
      maxToRenderPerBatch={10}
      windowSize={5}
      initialNumToRender={20}
    />
  );
}

const styles = StyleSheet.create({
  moviesList: {
    justifyContent: "flex-start",
    gap: 20,
    paddingRight: 10,
    marginBottom: 10,
  },
});
