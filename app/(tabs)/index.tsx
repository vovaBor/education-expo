import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MoviesScreen } from "@/components";
import { useMovies } from "@/hooks/useMovies";
import { FETCH_MOVIES_TYPE } from "@/constants/api";

export default function Index() {
  const {
    movies,
    isLoading: moviesLoading,
    error: moviesError,
  } = useMovies(FETCH_MOVIES_TYPE.TRENDING);

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
      >
        <MoviesScreen
          moviesLoading={moviesLoading}
          moviesError={moviesError}
          movies={movies}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
