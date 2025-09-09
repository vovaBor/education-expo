import * as SecureStore from "expo-secure-store";
import { AuthConfig } from "@/types/auth";

const SECURITY_OPTIONS = {
  keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
} as const;

const STORAGE_KEYS = {
  AUTH_CONFIG: "auth_config",
  PIN_HASH: "pin_hash",
  PIN_SALT: "pin_salt",
  BIOMETRIC_ENABLED: "biometric_enabled",
} as const;

export class SecureStorageService {
  static async isAvailable(): Promise<boolean> {
    try {
      return await SecureStore.isAvailableAsync();
    } catch (error) {
      console.error("SecureStore availability check failed:", error);
      return false;
    }
  }

  static async saveAuthConfig(config: AuthConfig): Promise<void> {
    try {
      await SecureStore.setItemAsync(
        STORAGE_KEYS.AUTH_CONFIG,
        JSON.stringify(config),
        SECURITY_OPTIONS,
      );
    } catch (error) {
      console.error("Failed to save auth config:", error);
      throw new Error("Failed to save auth configuration");
    }
  }

  static async getAuthConfig(): Promise<AuthConfig | null> {
    try {
      const configString = await SecureStore.getItemAsync(
        STORAGE_KEYS.AUTH_CONFIG,
      );
      if (!configString) {
        return null;
      }
      return JSON.parse(configString) as AuthConfig;
    } catch (error) {
      console.error("Failed to get auth config:", error);
      return null;
    }
  }

  static async savePinHash(hash: string, salt: string): Promise<void> {
    try {
      await Promise.all([
        SecureStore.setItemAsync(STORAGE_KEYS.PIN_HASH, hash, SECURITY_OPTIONS),
        SecureStore.setItemAsync(STORAGE_KEYS.PIN_SALT, salt, SECURITY_OPTIONS),
      ]);
    } catch (error) {
      console.error("Failed to save PIN hash:", error);
      throw new Error("Failed to save PIN");
    }
  }

  static async getPinHash(): Promise<{ hash: string; salt: string } | null> {
    try {
      const [hash, salt] = await Promise.all([
        SecureStore.getItemAsync(STORAGE_KEYS.PIN_HASH),
        SecureStore.getItemAsync(STORAGE_KEYS.PIN_SALT),
      ]);

      if (!hash || !salt) {
        return null;
      }

      return { hash, salt };
    } catch (error) {
      console.error("Failed to get PIN hash:", error);
      return null;
    }
  }

  static async deletePinHash(): Promise<void> {
    try {
      await Promise.all([
        SecureStore.deleteItemAsync(STORAGE_KEYS.PIN_HASH),
        SecureStore.deleteItemAsync(STORAGE_KEYS.PIN_SALT),
      ]);
    } catch (error) {
      console.error("Failed to delete PIN hash:", error);
      throw new Error("Failed to delete PIN");
    }
  }

  static async setBiometricEnabled(enabled: boolean): Promise<void> {
    try {
      await SecureStore.setItemAsync(
        STORAGE_KEYS.BIOMETRIC_ENABLED,
        enabled.toString(),
        {
          keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
        },
      );
    } catch (error) {
      console.error("Failed to set biometric enabled:", error);
      throw new Error("Failed to save biometric settings");
    }
  }
}
