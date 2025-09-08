import {
  ActivityIndicator,
  FlatList,
  Text,
  View,
  StyleSheet,
} from "react-native";
import { MovieCard, SearchBar } from "@/components/index";

interface SearchScreenProps {
  moviesLoading: boolean;
  moviesError: Error | null;
  movies: Movie[] | null;
  onSearchMovies: (value: string) => void;
  searchQuery: string;
}

const SearchScreen = ({
  moviesLoading,
  movies,
  onSearchMovies,
  searchQuery,
}: SearchScreenProps) => {
  const getItemLayout = (
    data: ArrayLike<Movie> | null | undefined,
    index: number,
  ) => ({
    length: 208,
    offset: 208 * index,
    index,
  });
  const renderItem = ({ item }: { item: Movie }) => <MovieCard {...item} />;
  const keyExtractor = (item: Movie) => item.id.toString();

  return (
    <View className="flex-1 mt-5">
      <SearchBar
        placeholder="Search for a movie"
        onChangeText={onSearchMovies}
        value={searchQuery}
      />
      {moviesLoading ? (
        <ActivityIndicator size="large" color="$0000ff" />
      ) : (
        <>
          <Text className="text-lg text-text-primary-light dark:text-text-primary-dark font-bold mt-5 mb-3">
            Search Movies
          </Text>

          <FlatList
            getItemLayout={getItemLayout}
            data={movies}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            numColumns={3}
            columnWrapperStyle={styles.moviesList}
            className="mt-2 pb-32"
            scrollEnabled={false}
            removeClippedSubviews={true}
            maxToRenderPerBatch={10}
            windowSize={5}
            initialNumToRender={20}
          />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  moviesList: {
    justifyContent: "flex-start",
    gap: 20,
    paddingRight: 5,
    marginBottom: 10,
  },
});

export default SearchScreen;
