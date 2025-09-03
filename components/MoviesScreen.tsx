import {
  ActivityIndicator,
  FlatList,
  Text,
  View,
  StyleSheet,
} from "react-native";
import { MovieCard, SearchBar } from "@/components/index";
import { useRouter } from "expo-router";

interface MoviesScreenProps {
  moviesLoading: boolean;
  moviesError: Error | null;
  movies: Movie[] | null;
}

const MoviesScreen = ({
  moviesLoading,
  moviesError,
  movies,
}: MoviesScreenProps) => {
  const router = useRouter();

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

  if (moviesLoading) {
    return <ActivityIndicator size="large" color="$0000ff" />;
  }

  if (moviesError) {
    return <Text>Error: {moviesError?.message}</Text>;
  }

  return (
    <View className="flex-1 mt-5">
      <SearchBar
        onPress={() => router.push("/search")}
        placeholder="Search for a movie"
      />
      <>
        <Text className="text-lg text-white font-bold mt-5 mb-3">
          Latest Movies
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

export default MoviesScreen;
