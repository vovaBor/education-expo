import React from 'react';
import { View } from 'react-native';
import { PinSettings } from './settings/PinSettings';
import { SettingsHeader } from './ui/SettingsHeader';

interface AuthSettingsProps {
  onPinSetup: () => void;
  onPinChange: () => void;
}

export const AuthSettings: React.FC<AuthSettingsProps> = ({
  onPinSetup,
  onPinChange,
}) => {
  return (
    <View className="flex-1 px-4 py-6">
      <SettingsHeader
        title="Security Settings"
        description="Configure PIN authentication for app access"
      />

      <PinSettings 
        onPinSetup={onPinSetup}
        onPinChange={onPinChange}
      />
    </View>
  );
}; 