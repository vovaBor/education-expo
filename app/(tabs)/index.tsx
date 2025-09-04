import { Image, ScrollView, View } from "react-native";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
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
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
      >
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />
        <MoviesScreen
          moviesLoading={moviesLoading}
          moviesError={moviesError}
          movies={movies}
        />
      </ScrollView>
    </View>
  );
}
