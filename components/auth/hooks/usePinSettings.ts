import { Alert } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useSession } from '../AuthProvider';

interface UsePinSettingsProps {
  onPinSetup: () => void;
  onPinChange: () => void;
}

export const usePinSettings = ({ onPinSetup, onPinChange }: UsePinSettingsProps) => {
  const { authConfig, disablePin } = useSession();

  const handlePinToggle = () => {
    if (authConfig?.isPinEnabled) {
      // Disable PIN
      Alert.alert(
        'Disable PIN',
        'Are you sure you want to disable PIN code?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Disable',
            style: 'destructive',
            onPress: async () => {
              try {
                await disablePin();
                await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              } catch (error) {
                Alert.alert('Error', 'Failed to disable PIN code');
              }
            },
          },
        ]
      );
    } else {
      // Enable PIN
      onPinSetup();
    }
  };

  const handleChangePinPress = () => {
    onPinChange();
  };

  return {
    isPinEnabled: authConfig?.isPinEnabled || false,
    handlePinToggle,
    handleChangePinPress,
  };
}; 