import React from 'react';
import { View } from 'react-native';
import { SettingItem } from '../ui/SettingItem';
import { ActionItem } from '../ui/ActionItem';
import { usePinSettings } from '../hooks/usePinSettings';

interface PinSettingsProps {
  onPinSetup: () => void;
  onPinChange: () => void;
}

export const PinSettings: React.FC<PinSettingsProps> = ({
  onPinSetup,
  onPinChange,
}) => {
  const { isPinEnabled, handlePinToggle, handleChangePinPress } = usePinSettings({
    onPinSetup,
    onPinChange,
  });

  return (
    <View>
      <SettingItem
        icon="lock-closed"
        title="PIN Code"
        description={isPinEnabled ? 'PIN code is enabled' : 'Create PIN code for app access'}
        value={isPinEnabled}
        onToggle={handlePinToggle}
      />

      {isPinEnabled && (
        <ActionItem
          icon="create"
          title="Change PIN"
          description="Change your current PIN code"
          onPress={handleChangePinPress}
        />
      )}
    </View>
  );
}; 