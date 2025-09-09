import { useState } from 'react';
import { Alert } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useSession } from '../AuthProvider';

export const useBiometricSettings = () => {
  const { authConfig, biometricInfo, enableBiometric, disableBiometric } = useSession();
  const [isTogglingBiometric, setIsTogglingBiometric] = useState(false);

  const getBiometricTypeText = (): string => {
    if (!biometricInfo?.supportedTypes.length) return 'Biometric';
    
    const hasFingerprint = biometricInfo.supportedTypes.some((type: string) => 
      type.toLowerCase().includes('fingerprint') || type.toLowerCase().includes('touch')
    );
    const hasFaceId = biometricInfo.supportedTypes.some((type: string) => 
      type.toLowerCase().includes('face') || type.toLowerCase().includes('iris')
    );

    if (hasFingerprint && hasFaceId) return 'Biometric Authentication';
    if (hasFaceId) return 'Face ID';
    if (hasFingerprint) return 'Fingerprint';
    
    return 'Biometric';
  };

  const getBiometricIcon = (): string => {
    if (!biometricInfo?.supportedTypes.length) return 'finger-print';
    
    const hasFaceId = biometricInfo.supportedTypes.some((type: string) => 
      type.toLowerCase().includes('face') || type.toLowerCase().includes('iris')
    );
    
    return hasFaceId ? 'scan' : 'finger-print';
  };

  const handleBiometricToggle = async () => {
    if (isTogglingBiometric) return;

    try {
      setIsTogglingBiometric(true);

      if (authConfig?.isBiometricEnabled) {
        // Disable biometric
        Alert.alert(
          'Disable Biometric',
          'Are you sure you want to disable biometric authentication?',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Disable',
              style: 'destructive',
              onPress: async () => {
                try {
                  await disableBiometric();
                  await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                } catch (error) {
                  Alert.alert('Error', 'Failed to disable biometric authentication');
                }
              },
            },
          ]
        );
      } else {
        // Enable biometric
        const success = await enableBiometric();
        if (success) {
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        } else {
          Alert.alert(
            'Biometric Setup Failed',
            'Failed to enable biometric authentication. Please check your device settings.',
            [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Try Again',
                onPress: () => handleBiometricToggle(),
              },
            ]
          );
        }
      }
    } catch (error) {
      Alert.alert('Error', 'An error occurred while setting up biometric authentication');
    } finally {
      setIsTogglingBiometric(false);
    }
  };

  return {
    biometricInfo,
    isBiometricEnabled: authConfig?.isBiometricEnabled || false,
    isTogglingBiometric,
    getBiometricTypeText,
    getBiometricIcon,
    handleBiometricToggle,
  };
}; 