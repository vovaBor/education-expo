import * as LocalAuthentication from "expo-local-authentication";
import { BiometricInfo } from "@/types/auth";

export class BiometricService {
  static async getBiometricInfo(): Promise<BiometricInfo> {
    try {
      const [hasHardware, isEnrolled, supportedTypes] = await Promise.all([
        LocalAuthentication.hasHardwareAsync(),
        LocalAuthentication.isEnrolledAsync(),
        LocalAuthentication.supportedAuthenticationTypesAsync(),
      ]);

      const isAvailable = hasHardware && isEnrolled;

      return {
        isAvailable,
        isEnrolled,
        hasHardware,
        supportedTypes: supportedTypes.map((type) =>
          this.getAuthenticationTypeName(type),
        ),
      };
    } catch (error) {
      console.error("Failed to get biometric info:", error);
      return {
        isAvailable: false,
        isEnrolled: false,
        hasHardware: false,
        supportedTypes: [],
      };
    }
  }

  static async authenticate(promptMessage?: string): Promise<boolean> {
    try {
      const biometricInfo = await this.getBiometricInfo();

      if (!biometricInfo.isAvailable) {
        throw new Error("Biometric authentication is not available");
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage:
          promptMessage || "Подтвердите личность для входа в приложение",
        disableDeviceFallback: true,
        cancelLabel: "Отмена",
        fallbackLabel: "Использовать PIN-код",
      });

      return result.success;
    } catch (error) {
      console.error("Biometric authentication failed:", error);
      return false;
    }
  }
  static async isEnrolled(): Promise<boolean> {
    try {
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      return isEnrolled;
    } catch (error) {
      console.error("Failed to check biometric enrollment:", error);
      return false;
    }
  }

  static async getSupportedTypes(): Promise<string[]> {
    try {
      const supportedTypes =
        await LocalAuthentication.supportedAuthenticationTypesAsync();
      return supportedTypes.map((type) => this.getAuthenticationTypeName(type));
    } catch (error) {
      console.error("Failed to get supported types:", error);
      return [];
    }
  }

  private static getAuthenticationTypeName(
    type: LocalAuthentication.AuthenticationType,
  ): string {
    switch (type) {
      case LocalAuthentication.AuthenticationType.FINGERPRINT:
        return "Отпечаток пальца";
      case LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION:
        return "Face ID";
      case LocalAuthentication.AuthenticationType.IRIS:
        return "Сканирование радужки";
      default:
        return "Биометрия";
    }
  }
}
