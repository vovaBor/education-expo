import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Redirect } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useColorScheme } from 'nativewind';
import { PinInput } from '@/components/auth/PinInput';
import { useSession } from '@/components/auth/AuthProvider';

const AuthScreen = () => {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [attemptCount, setAttemptCount] = useState(0);

  const {
    isAuthenticated,
    isInitialized,
    authConfig,
    biometricInfo,
    authenticateWithPin,
    authenticateWithBiometric,
  } = useSession();

  // Show loading while auth is initializing
  if (!isInitialized) {
    return (
      <View className="flex-1 bg-white dark:bg-gray-900 items-center justify-center">
        <ActivityIndicator size="large" color={isDark ? '#3B82F6' : '#2563EB'} />
        <Text className="text-gray-600 dark:text-gray-400 mt-4">
          Loading...
        </Text>
      </View>
    );
  }

  // If user is already authenticated, redirect to main app
  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  // If no auth is configured, redirect to main app
  const hasAuthEnabled = authConfig?.isPinEnabled || authConfig?.isBiometricEnabled;
  if (!hasAuthEnabled) {
    return <Redirect href="/(tabs)" />;
  }

  const handlePinComplete = async (pin: string) => {
    if (isLoading) return;

    setIsLoading(true);
    setError('');

    try {
      const success = await authenticateWithPin(pin);
      
      if (success) {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setAttemptCount(0);
        // Navigation will happen automatically through Redirect above
      } else {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        setAttemptCount(prev => prev + 1);
        setError(
          attemptCount >= 2
            ? 'Invalid PIN code. Account will be locked after next error.'
            : 'Invalid PIN code. Please try again.'
        );
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBiometricAuth = async () => {
    if (!biometricInfo?.isAvailable) {
      setError('Biometric authentication not available');
      return;
    }

    if (isLoading) return;

    setIsLoading(true);
    try {
      const success = await authenticateWithBiometric();
      
      if (success) {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setAttemptCount(0);
        // Navigation will happen automatically through Redirect above
      } else {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    } catch (err) {
      setError('Biometric authentication error');
    } finally {
      setIsLoading(false);
    }
  };

  const getBiometricIcon = () => {
    if (!biometricInfo?.supportedTypes.length) return 'finger-print';
    
    const hasFaceId = biometricInfo.supportedTypes.some((type: string) => 
      type.toLowerCase().includes('face') || type.toLowerCase().includes('iris')
    );
    
    return hasFaceId ? 'scan' : 'finger-print';
  };

  const getBiometricText = () => {
    if (!biometricInfo?.supportedTypes.length) return 'Use Biometric';
    
    const hasFingerprint = biometricInfo.supportedTypes.some((type: string) => 
      type.toLowerCase().includes('fingerprint') || type.toLowerCase().includes('touch')
    );
    const hasFaceId = biometricInfo.supportedTypes.some((type: string) => 
      type.toLowerCase().includes('face') || type.toLowerCase().includes('iris')
    );

    if (hasFaceId) return 'Use Face ID';
    if (hasFingerprint) return 'Use Fingerprint';
    
    return 'Use Biometric';
  };

  return (
    <View className="flex-1 bg-white dark:bg-gray-900">
      {/* Header */}
      <View className="pt-16 pb-8 px-6">
        <View className="items-center mb-8">
          <View className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full items-center justify-center mb-4">
            <Ionicons
              name="shield-checkmark"
              size={40}
              color={isDark ? '#3B82F6' : '#2563EB'}
            />
          </View>
          <Text className="text-gray-900 dark:text-white text-2xl font-bold text-center">
            Authentication Required
          </Text>
          <Text className="text-gray-500 dark:text-gray-400 text-base text-center mt-2">
            Please authenticate to access the app
          </Text>
        </View>
      </View>

      {/* Content */}
      <View className="flex-1 px-6">
        {/* PIN Authentication */}
        {authConfig?.isPinEnabled && (
          <View className="mb-8">
            <PinInput
              title="Enter PIN Code"
              subtitle="Enter your 4-digit PIN to continue"
              onPinComplete={handlePinComplete}
              error={error}
              disabled={isLoading}
            />
          </View>
        )}

        {/* Biometric Authentication */}
        {authConfig?.isBiometricEnabled && biometricInfo?.isAvailable && (
          <View className="items-center">
            {/* Separator */}
            {authConfig?.isPinEnabled && (
              <View className="flex-row items-center w-full mb-6">
                <View className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
                <Text className="mx-4 text-gray-500 dark:text-gray-400 text-sm">
                  or
                </Text>
                <View className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
              </View>
            )}

            <TouchableOpacity
              onPress={handleBiometricAuth}
              disabled={isLoading}
              className="flex-row items-center justify-center py-4 px-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800"
              style={{ opacity: isLoading ? 0.7 : 1 }}
            >
              <Ionicons
                name={getBiometricIcon()}
                size={24}
                color={isDark ? '#3B82F6' : '#2563EB'}
                style={{ marginRight: 12 }}
              />
              <Text className="text-blue-600 dark:text-blue-400 font-medium text-base">
                {getBiometricText()}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Loading State */}
        {isLoading && (
          <View className="items-center mt-8">
            <ActivityIndicator size="small" color={isDark ? '#3B82F6' : '#2563EB'} />
            <Text className="text-gray-500 dark:text-gray-400 text-sm mt-2">
              Authenticating...
            </Text>
          </View>
        )}

        {/* Security Notice */}
        <View className="mt-auto mb-8">
          <View className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
            <View className="flex-row items-start">
              <Ionicons
                name="shield-checkmark"
                size={20}
                color={isDark ? '#6B7280' : '#9CA3AF'}
                style={{ marginRight: 12, marginTop: 2 }}
              />
              <Text className="text-gray-600 dark:text-gray-400 text-sm leading-5 flex-1">
                Your data is protected with secure authentication. PIN codes are encrypted and biometric data is stored securely on your device.
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default AuthScreen; 