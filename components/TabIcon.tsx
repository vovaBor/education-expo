import React from "react";
import {
  ImageBackground,
  Image,
  Text,
  View,
} from "react-native";
import { images } from "@/constants/images";
import { TabIconProps } from "@/types/components";
import { useTheme } from "@/contexts/ThemeContext";

const TabIcon = ({ focused, icon, title }: TabIconProps) => {
  const { actualTheme } = useTheme();

  if (focused) {
    return (
      <ImageBackground
        source={images.highlight}
        className="flex flex-row w-full flex-1 min-w-[112px] min-h-16 mt-4 justify-center items-center rounded-full overflow-hidden"
      >
        <Image 
          source={icon} 
          tintColor={actualTheme === 'dark' ? "#151312" : "#1F2937"} 
          className="size-5" 
        />
        <Text className="text-secondary text-base font-semibold ml-2">
          {title}
        </Text>
      </ImageBackground>
    );
  }

  return (
    <View className="size-full justify-center items-center mt-4 rounded-full">
      <Image 
        source={icon} 
        tintColor={actualTheme === 'dark' ? "#A8B5DB" : "#6B7280"} 
        className="size-5" 
      />
    </View>
  );
};

export default TabIcon; 