import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'nativewind';
import { ActionItemProps } from '../types';

export const ActionItem: React.FC<ActionItemProps> = ({
  icon,
  title,
  description,
  onPress,
  color,
}) => {
  const { colorScheme } = useColorScheme();
  const defaultColor = colorScheme === 'dark' ? '#3B82F6' : '#2563EB';
  const itemColor = color || defaultColor;

  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex-row items-center py-4 px-4 bg-white dark:bg-gray-800 rounded-xl mb-3"
    >
      <View 
        className="w-10 h-10 rounded-full items-center justify-center mr-3"
        style={{ backgroundColor: itemColor + '20' }}
      >
        <Ionicons
          name={icon as any}
          size={20}
          color={itemColor}
        />
      </View>
      <View className="flex-1">
        <Text className="font-medium mb-1" style={{ color: itemColor }}>
          {title}
        </Text>
        <Text className="text-gray-500 dark:text-gray-400 text-sm">
          {description}
        </Text>
      </View>
      <Ionicons
        name="chevron-forward"
        size={20}
        color={colorScheme === 'dark' ? '#6B7280' : '#9CA3AF'}
      />
    </TouchableOpacity>
  );
}; 