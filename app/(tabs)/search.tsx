import { Image, ScrollView, View } from "react-native";
import React from "react";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import { SearchScreen } from "@/components";
import { useMovies } from "@/hooks/useMovies";
import { FETCH_MOVIES_TYPE } from "@/constants/api";

const Search = () => {
  const {
    movies,
    isLoading: moviesLoading,
    error: moviesError,
    handleSearch,
    searchQuery,
  } = useMovies(FETCH_MOVIES_TYPE.SEARCH);

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
      >
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />
        <SearchScreen
          moviesLoading={moviesLoading}
          moviesError={moviesError}
          movies={movies}
          onSearchMovies={handleSearch}
          searchQuery={searchQuery}
        />
      </ScrollView>
    </View>
  );
};

export default Search;
