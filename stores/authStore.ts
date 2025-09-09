import { create } from 'zustand';
import { AuthStore, AuthConfig, BiometricInfo, AuthMethod } from '@/types/auth';
import { SecureStorageService } from '@/services/secureStorage';
import { BiometricService } from '@/services/biometricService';
import { hashPin, verifyPin, validatePin, logSecurityEvent } from '@/lib/crypto';

/**
 * Authentication management store
 */
export const useAuthStore = create<AuthStore>((set, get) => ({
  // State
  isAuthenticated: false,
  isInitialized: false,
  authConfig: null,
  biometricInfo: null,

  // Initialization
  initializeAuth: async () => {
    try {
      const state = get();
      if (state.isInitialized) {
        return;
      }

      const [authConfig, biometricInfo] = await Promise.all([
        SecureStorageService.getAuthConfig(),
        BiometricService.getBiometricInfo(),
      ]);

      set({
        authConfig: authConfig || {
          isPinEnabled: false,
          isBiometricEnabled: false,
        },
        biometricInfo,
        isInitialized: true,
      });
    } catch (error) {
      set({
        authConfig: {
          isPinEnabled: false,
          isBiometricEnabled: false,
        },
        biometricInfo: {
          isAvailable: false,
          isEnrolled: false,
          hasHardware: false,
          supportedTypes: [],
        },
        isInitialized: true,
      });
    }
  },

  // Check authentication status
  checkAuthStatus: async () => {
    const { authConfig, isAuthenticated } = get();
    
    if (!authConfig?.isPinEnabled && !authConfig?.isBiometricEnabled) {
      set({ isAuthenticated: true });
      return;
    }

    // Check if user was already authenticated in current session
    // On app restart isAuthenticated will be false
    if (isAuthenticated) {
      return;
    }

    set({ isAuthenticated: false });
  },

  // PIN authentication
  authenticateWithPin: async (pin: string): Promise<boolean> => {
    try {
      const { authConfig } = get();
      const now = Date.now();
      
      // Проверка блокировки
      if (authConfig?.lockedUntil && now < authConfig.lockedUntil) {
        throw new Error('Too many failed attempts. Try again later.');
      }

      const pinData = await SecureStorageService.getPinHash();
      
      if (!pinData) {
        throw new Error('PIN not found');
      }

      const isValid = await verifyPin(pin, pinData.hash, pinData.salt);
      
      if (isValid) {
        // Сброс счетчика неудачных попыток при успешной авторизации
        const updatedConfig = {
          ...authConfig,
          failedAttempts: 0,
          lastFailedAttempt: undefined,
          lockedUntil: undefined,
        } as AuthConfig;
        
        await SecureStorageService.saveAuthConfig(updatedConfig);
        set({ 
          isAuthenticated: true,
          authConfig: updatedConfig
        });
        
        logSecurityEvent('pin_auth_success', true);
        return true;
      } else {
        // Увеличение счетчика неудачных попыток
        const failedAttempts = (authConfig?.failedAttempts || 0) + 1;
        const updatedConfig = {
          ...authConfig,
          failedAttempts,
          lastFailedAttempt: now,
          // Блокировка на 5 минут после 5 неудачных попыток
          lockedUntil: failedAttempts >= 5 ? now + (5 * 60 * 1000) : undefined,
        } as AuthConfig;
        
        await SecureStorageService.saveAuthConfig(updatedConfig);
        set({ authConfig: updatedConfig });
        
        logSecurityEvent('pin_auth_failed', false, { 
          attempts: failedAttempts,
          isLocked: failedAttempts >= 5 
        });
        return false;
      }
    } catch (error) {
      return false;
    }
  },

  // Biometric authentication
  authenticateWithBiometric: async (): Promise<boolean> => {
    try {
      const success = await BiometricService.authenticate();
      
      if (success) {
        set({ isAuthenticated: true });
        logSecurityEvent('biometric_auth_success', true);
        return true;
      }
      
      logSecurityEvent('biometric_auth_failed', false);
      return false;
    } catch (error) {
      logSecurityEvent('biometric_auth_error', false, { error: error instanceof Error ? error.message : 'Unknown error' });
      return false;
    }
  },

  // Enable PIN
  enablePin: async (pin: string): Promise<void> => {
    try {
      // Валидация PIN-кода
      const validation = validatePin(pin);
      if (!validation.isValid) {
        throw new Error(validation.error || 'Invalid PIN');
      }

      const { hash, salt } = await hashPin(pin);
      await SecureStorageService.savePinHash(hash, salt);
      
      const newConfig = {
        ...get().authConfig,
        isPinEnabled: true,
        pinHash: hash,
        // Сброс счетчиков при установке нового PIN
        failedAttempts: 0,
        lastFailedAttempt: undefined,
        lockedUntil: undefined,
      } as AuthConfig;
      
      await SecureStorageService.saveAuthConfig(newConfig);
      
      // After setting PIN, user is considered authenticated
      set({ 
        authConfig: newConfig,
        isAuthenticated: true 
      });
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Failed to setup PIN code');
    }
  },

  // Disable PIN
  disablePin: async (): Promise<void> => {
    try {
      await SecureStorageService.deletePinHash();
      
      const newConfig = {
        ...get().authConfig,
        isPinEnabled: false,
        pinHash: undefined,
      } as AuthConfig;
      
      await SecureStorageService.saveAuthConfig(newConfig);
      set({ authConfig: newConfig });
    } catch (error) {
      throw new Error('Failed to disable PIN code');
    }
  },

  // Change PIN
  changePin: async (oldPin: string, newPin: string): Promise<boolean> => {
    try {
      // Verify old PIN
      const isOldPinValid = await get().authenticateWithPin(oldPin);
      
      if (!isOldPinValid) {
        return false;
      }

      // Set new PIN
      await get().enablePin(newPin);
      return true;
    } catch (error) {
      return false;
    }
  },

  // Enable biometric authentication
  enableBiometric: async (): Promise<boolean> => {
    try {
      const biometricInfo = await BiometricService.getBiometricInfo();
      
      if (!biometricInfo.isAvailable) {
        throw new Error('Biometric authentication is not available');
      }

      // Check availability through authentication attempt
      const canAuthenticate = await BiometricService.authenticate(
        'Confirm enabling biometric authentication'
      );
      
      if (!canAuthenticate) {
        return false;
      }

      await SecureStorageService.setBiometricEnabled(true);
      
      const newConfig = {
        ...get().authConfig,
        isBiometricEnabled: true,
        biometricType: biometricInfo.supportedTypes[0] || 'unknown',
      } as AuthConfig;
      
      await SecureStorageService.saveAuthConfig(newConfig);
      
      // After enabling biometric, user is considered authenticated
      set({ 
        authConfig: newConfig,
        biometricInfo,
        isAuthenticated: true
      });
      
      return true;
    } catch (error) {
      return false;
    }
  },

  // Disable biometric authentication
  disableBiometric: async (): Promise<void> => {
    try {
      await SecureStorageService.setBiometricEnabled(false);
      
      const newConfig = {
        ...get().authConfig,
        isBiometricEnabled: false,
        biometricType: undefined,
      } as AuthConfig;
      
      await SecureStorageService.saveAuthConfig(newConfig);
      set({ authConfig: newConfig });
    } catch (error) {
      throw new Error('Failed to disable biometric authentication');
    }
  },

  // Logout
  logout: async (): Promise<void> => {
    set({ isAuthenticated: false });
    logSecurityEvent('logout', true);
  },
})); 