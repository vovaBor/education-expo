import React from 'react';
import { View, Text, Switch, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'nativewind';
import { SettingItemProps } from '../types';

export const SettingItem: React.FC<SettingItemProps> = ({
  icon,
  title,
  description,
  value,
  onToggle,
  disabled = false,
  loading = false,
}) => {
  const { colorScheme } = useColorScheme();

  return (
    <View className="flex-row items-center justify-between py-4 px-4 bg-white dark:bg-gray-800 rounded-xl mb-3">
      <View className="flex-row items-center flex-1">
        <View className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 items-center justify-center mr-3">
          <Ionicons
            name={icon as any}
            size={20}
            color={colorScheme === 'dark' ? '#3B82F6' : '#2563EB'}
          />
        </View>
        <View className="flex-1">
          <Text className="text-gray-900 dark:text-white font-medium mb-1">
            {title}
          </Text>
          <Text className="text-gray-500 dark:text-gray-400 text-sm">
            {description}
          </Text>
        </View>
      </View>
      <View className="flex-row items-center">
        {loading && (
          <ActivityIndicator 
            size="small" 
            color={colorScheme === 'dark' ? '#3B82F6' : '#2563EB'} 
            style={{ marginRight: 8 }} 
          />
        )}
        <Switch
          value={value}
          onValueChange={onToggle}
          disabled={disabled || loading}
          trackColor={{ 
            false: colorScheme === 'dark' ? '#374151' : '#E5E7EB', 
            true: colorScheme === 'dark' ? '#3B82F6' : '#2563EB' 
          }}
          thumbColor={value ? '#FFFFFF' : '#F3F4F6'}
        />
      </View>
    </View>
  );
}; 