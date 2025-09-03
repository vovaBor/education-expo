import { Image, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { Link } from "expo-router";
import { icons } from "@/constants/icons";

const MovieCard = ({
  id,
  poster_path,
  title,
  vote_average,
  release_date,
}: Movie) => {
  const uri = poster_path
    ? `https://image.tmdb.org/t/p/w500/${poster_path}`
    : "https://placehold.co/600x400/1a1a1a/ffffff.png";
  const voteAverage = Math.round(vote_average / 2);
  const releaseDate = release_date?.split("-")[0];

  return (
    <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity className="w-[30%]">
        <Image
          source={{
            uri,
          }}
          className="w-full h-52 rounded-lg"
          resizeMode="cover"
        />

        <Text className="text-sm font-bold text-white mt-2" numberOfLines={1}>
          {title}
        </Text>

        <View className="flex-row items-center justify-start gap-x1">
          <Image source={icons.star} className="size-4" />
          <Text className="text-xs text-white font-bold uppercase">
            {voteAverage}
          </Text>
        </View>

        <View>
          <Text className="text-xs text-light-300 font-medium mt-1">
            {releaseDate}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
