import { ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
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
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
      >
        <SearchScreen
          moviesLoading={moviesLoading}
          moviesError={moviesError}
          movies={movies}
          onSearchMovies={handleSearch}
          searchQuery={searchQuery}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Search;
