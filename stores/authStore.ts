import { create } from 'zustand';
import { AuthStore, AuthConfig, AuthMethod } from '@/types/auth';
import { SecureStorageService } from '@/services/secureStorage';
import { hashPin, verifyPin, validatePin, logSecurityEvent } from '@/lib/crypto';

/**
 * Authentication management store
 */
export const useAuthStore = create<AuthStore>((set, get) => ({
  // State
  isAuthenticated: false,
  isInitialized: false,
  authConfig: null,

  // Initialization
  initializeAuth: async () => {
    try {
      const state = get();
      if (state.isInitialized) {
        return;
      }

      const authConfig = await SecureStorageService.getAuthConfig();

      set({
        authConfig: authConfig || {
          isPinEnabled: false,
        },
        isInitialized: true,
      });
    } catch (error) {
      set({
        authConfig: {
          isPinEnabled: false,
        },
        isInitialized: true,
      });
    }
  },

  // Check authentication status
  checkAuthStatus: async () => {
    const { authConfig, isAuthenticated } = get();
    
    if (!authConfig?.isPinEnabled) {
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
      
      // Check if account is locked
      if (authConfig?.lockedUntil && now < authConfig.lockedUntil) {
        throw new Error('Too many failed attempts. Try again later.');
      }

      const pinData = await SecureStorageService.getPinHash();
      
      if (!pinData) {
        throw new Error('PIN not found');
      }

      const isValid = await verifyPin(pin, pinData.hash, pinData.salt);
      
      if (isValid) {
        // Reset failed attempts counter on successful authentication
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
        // Increment failed attempts counter
        const failedAttempts = (authConfig?.failedAttempts || 0) + 1;
        const updatedConfig = {
          ...authConfig,
          failedAttempts,
          lastFailedAttempt: now,
          // Lock for 5 minutes after 5 failed attempts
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

  // Enable PIN
  enablePin: async (pin: string): Promise<void> => {
    try {
      // Validate PIN code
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
        // Reset counters when setting new PIN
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

  // Logout
  logout: async (): Promise<void> => {
    set({ isAuthenticated: false });
    logSecurityEvent('logout', true);
  },
})); 