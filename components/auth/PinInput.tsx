import React, { useImperativeHandle, forwardRef, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { OtpInput } from 'react-native-otp-entry';
import { useColorScheme } from 'nativewind';

export interface PinInputRef {
  clear: () => void;
}

interface PinInputProps {
  title: string;
  subtitle?: string;
  onPinComplete: (pin: string) => void;
  onPinChange?: (pin: string) => void;
  error?: string;
  disabled?: boolean;
  clearOnError?: boolean;
}

export const PinInput = forwardRef<PinInputRef, PinInputProps>(({
  title,
  subtitle,
  onPinComplete,
  onPinChange,
  error,
  disabled = false,
  clearOnError = false,
}, ref) => {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const otpRef = useRef<any>(null);
  const lastCompletedPin = useRef<string>('');

  useImperativeHandle(ref, () => ({
    clear: () => {
      if (otpRef.current) {
        otpRef.current.clear();
        lastCompletedPin.current = '';
      }
    }
  }));

  const handlePinChange = (pin: string) => {
    onPinChange?.(pin);
    
    if (pin.length === 4) {
      // Prevent duplicate calls for the same PIN
      if (lastCompletedPin.current !== pin) {
        lastCompletedPin.current = pin;
        onPinComplete(pin);
      }
    } else {
      // Reset when PIN is incomplete
      lastCompletedPin.current = '';
    }
  };

  const containerStyle = {
    backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
  };

  const textStyle = {
    color: isDark ? '#F9FAFB' : '#111827',
  };

  const subtitleStyle = {
    color: isDark ? '#9CA3AF' : '#6B7280',
  };

  const errorStyle = {
    color: '#EF4444',
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.header}>
        <Text style={[styles.title, textStyle]}>{title}</Text>
        {subtitle && (
          <Text style={[styles.subtitle, subtitleStyle]}>{subtitle}</Text>
        )}
      </View>

      <View style={styles.inputContainer}>
        <OtpInput
          ref={otpRef}
          numberOfDigits={4}
          onTextChange={handlePinChange}
          autoFocus={true}
          disabled={disabled}
          secureTextEntry={true}
          focusColor={isDark ? '#3B82F6' : '#2563EB'}
          type="numeric"
          blurOnFilled={true}
          hideStick={false}
          focusStickBlinkingDuration={500}
          theme={{
            containerStyle: styles.otpContainer,
            pinCodeContainerStyle: {
              ...styles.pinContainer,
              backgroundColor: isDark ? '#374151' : '#F3F4F6',
              borderColor: isDark ? '#4B5563' : '#D1D5DB',
            },
            pinCodeTextStyle: {
              ...styles.pinText,
              color: isDark ? '#F9FAFB' : '#111827',
            },
            focusStickStyle: {
              backgroundColor: isDark ? '#3B82F6' : '#2563EB',
            },
            focusedPinCodeContainerStyle: {
              borderColor: isDark ? '#3B82F6' : '#2563EB',
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
            },
          }}
        />
      </View>

      {error && (
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, errorStyle]}>{error}</Text>
        </View>
      )}
    </View>
  );
});

PinInput.displayName = 'PinInput';

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
  },
  inputContainer: {
    marginBottom: 20,
  },
  otpContainer: {
    justifyContent: 'center',
  },
  pinContainer: {
    width: 60,
    height: 60,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  pinText: {
    fontSize: 24,
    fontWeight: '600',
  },
  errorContainer: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
  errorText: {
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '500',
  },
}); 