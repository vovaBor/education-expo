import React from 'react';
import { View } from 'react-native';
import { SettingItem } from '../ui/SettingItem';
import { InfoNotice } from '../ui/InfoNotice';
import { useBiometricSettings } from '../hooks/useBiometricSettings';

export const BiometricSettings: React.FC = () => {
  const {
    biometricInfo,
    isBiometricEnabled,
    isTogglingBiometric,
    getBiometricTypeText,
    getBiometricIcon,
    handleBiometricToggle,
  } = useBiometricSettings();

  if (!biometricInfo?.isAvailable) {
    return (
      <InfoNotice
        message="Biometric authentication is not available on this device"
        icon="information-circle"
      />
    );
  }

  return (
    <View>
      <SettingItem
        icon={getBiometricIcon()}
        title={getBiometricTypeText()}
        description={
          isBiometricEnabled 
            ? 'Biometric authentication is enabled' 
            : 'Enable biometric authentication'
        }
        value={isBiometricEnabled}
        onToggle={handleBiometricToggle}
        disabled={!biometricInfo.isEnrolled}
        loading={isTogglingBiometric}
      />
    </View>
  );
}; 