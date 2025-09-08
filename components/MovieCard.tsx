import { Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { Link } from "expo-router";
import { Image } from "expo-image";
import { icons } from "@/constants/icons";
import { FavoriteButton } from "./FavoriteButton";

const MovieCard = (movie: Movie) => {
  const { id, poster_path, title, vote_average, release_date } = movie;
  const uri = poster_path
    ? `https://image.tmdb.org/t/p/w500/${poster_path}`
    : "https://placehold.co/600x400/1a1a1a/ffffff.png";
  const voteAverage = Math.round(vote_average / 2);
  const releaseDate = release_date?.split("-")[0];

  return (
    <View className="w-[30%] relative">
      <Link href={`/movies/${id}`} asChild>
        <TouchableOpacity>
          <Image
            source={{ uri }}
            style={{ width: "100%", height: 208 }}
            className="rounded-lg"
            contentFit="cover"
            cachePolicy="memory-disk"
            priority="high"
            transition={200}
          />

          <Text
            className="text-sm font-bold text-text-primary-light dark:text-text-primary-dark mt-2"
            numberOfLines={1}
          >
            {title}
          </Text>

          <View className="flex-row items-center justify-start gap-x1">
            <Image source={icons.star} style={{ width: 16, height: 16 }} />
            <Text className="text-xs text-text-primary-light dark:text-text-primary-dark font-bold uppercase">
              {voteAverage}
            </Text>
          </View>

          <View>
            <Text className="text-xs text-text-primary-light dark:text-text-primary-dark font-medium mt-1">
              {releaseDate}
            </Text>
          </View>
        </TouchableOpacity>
      </Link>

      <View className="absolute top-2 right-2">
        <FavoriteButton movie={movie} size={20} />
      </View>
    </View>
  );
};

export default MovieCard;
