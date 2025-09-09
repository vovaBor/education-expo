import React, { useState, useRef, useEffect } from 'react';
import { 
  Modal, 
  View, 
  Text, 
  StyleSheet, 
  Alert, 
  TouchableOpacity,
  ActivityIndicator 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useColorScheme } from 'nativewind';
import { PinInput, PinInputRef } from './PinInput';
import { useSession } from './AuthProvider';

enum SetupStep {
  ENTER_OLD_PIN = 'enter_old_pin',
  ENTER_NEW_PIN = 'enter_new_pin',
}

interface PinSetupModalProps {
  visible: boolean;
  onClose: () => void;
  isChanging?: boolean;
}

export const PinSetupModal: React.FC<PinSetupModalProps> = ({
  visible,
  onClose,
  isChanging = false,
}) => {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { enablePin, changePin } = useSession();

  const [currentStep, setCurrentStep] = useState<SetupStep>(
    isChanging ? SetupStep.ENTER_OLD_PIN : SetupStep.ENTER_NEW_PIN
  );
  const [oldPin, setOldPin] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Reset state when modal opens
  useEffect(() => {
    if (visible) {
      setCurrentStep(isChanging ? SetupStep.ENTER_OLD_PIN : SetupStep.ENTER_NEW_PIN);
      setOldPin('');
      setError('');
      setIsLoading(false);
      clearPinInput();
    }
  }, [visible, isChanging]);

  const handleClose = () => {
    setCurrentStep(isChanging ? SetupStep.ENTER_OLD_PIN : SetupStep.ENTER_NEW_PIN);
    setOldPin('');
    setError('');
    setIsLoading(false);
    onClose();
  };

  const clearPinInput = () => {
    // Small delay for UI to update
    setTimeout(() => {
      if (pinInputRef.current) {
        pinInputRef.current.clear();
      }
    }, 100);
  };

  const handlePinComplete = async (pin: string) => {
    if (isLoading) {
      return;
    }

    setError('');

    switch (currentStep) {
      case SetupStep.ENTER_OLD_PIN:
        setOldPin(pin);
        setCurrentStep(SetupStep.ENTER_NEW_PIN);
        clearPinInput();
        break;

      case SetupStep.ENTER_NEW_PIN:
        setIsLoading(true);
        try {
          let success = false;
          
          if (isChanging) {
            success = await changePin(oldPin, pin);
            if (!success) {
              setError('Invalid current PIN code');
              setCurrentStep(SetupStep.ENTER_OLD_PIN);
              setOldPin('');
              clearPinInput();
              return;
            }
          } else {
            await enablePin(pin);
            success = true;
          }

          if (success) {
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            Alert.alert('Success', 'PIN code has been set', [
              { text: 'OK', onPress: handleClose },
            ]);
          }
        } catch (err) {
          setError('An error occurred. Please try again.');
          clearPinInput();
        } finally {
          setIsLoading(false);
        }
        break;
    }
  };

  const pinInputRef = useRef<PinInputRef>(null);

  const getStepTitle = (): string => {
    switch (currentStep) {
      case SetupStep.ENTER_OLD_PIN:
        return 'Enter Current PIN';
      case SetupStep.ENTER_NEW_PIN:
        return isChanging ? 'Enter New PIN' : 'Create PIN Code';
      default:
        return 'Create PIN Code';
    }
  };

  const getStepSubtitle = (): string => {
    switch (currentStep) {
      case SetupStep.ENTER_OLD_PIN:
        return 'To change PIN code, enter current PIN';
      case SetupStep.ENTER_NEW_PIN:
        return isChanging ? 'Enter new 4-digit PIN code' : 'Create 4-digit PIN code for app access';
      default:
        return 'Create 4-digit PIN code for app access';
    }
  };

  const containerStyle = {
    backgroundColor: isDark ? '#111827' : '#FFFFFF',
  };

  const headerStyle = {
    backgroundColor: isDark ? '#1F2937' : '#F9FAFB',
    borderBottomColor: isDark ? '#374151' : '#E5E7EB',
  };

  const titleStyle = {
    color: isDark ? '#F9FAFB' : '#111827',
  };

  const closeButtonStyle = {
    color: isDark ? '#9CA3AF' : '#6B7280',
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}
    >
      <View style={[styles.container, containerStyle]}>
        {/* Header */}
        <View style={[styles.header, headerStyle]}>
          <Text style={[styles.title, titleStyle]}>PIN Setup</Text>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={closeButtonStyle.color} />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <PinInput
            ref={pinInputRef}
            title={getStepTitle()}
            subtitle={getStepSubtitle()}
            onPinComplete={handlePinComplete}
            error={error}
            disabled={isLoading}
            clearOnError={true}
          />
        </View>

        {/* Loading indicator */}
        {isLoading && (
          <View className="absolute inset-0 bg-black/50 items-center justify-center">
            <View className="bg-white dark:bg-gray-800 p-6 rounded-xl items-center">
              <ActivityIndicator size="large" color={isDark ? '#3B82F6' : '#2563EB'} />
              <Text className="text-gray-900 dark:text-white mt-3 text-base font-medium">
                {isChanging ? 'Changing PIN...' : 'Setting up PIN...'}
              </Text>
            </View>
          </View>
        )}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  closeButton: {
    padding: 4,
  },
  content: {
    flex: 1,
    paddingTop: 40,
  },
}); 