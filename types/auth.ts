export interface AuthConfig {
  isPinEnabled: boolean;
  isBiometricEnabled: boolean;
  pinHash?: string;
  biometricType?: string;
  failedAttempts?: number;
  lastFailedAttempt?: number;
  lockedUntil?: number;
}

export interface BiometricInfo {
  isAvailable: boolean;
  isEnrolled: boolean;
  supportedTypes: string[];
  hasHardware: boolean;
}

export interface AuthState {
  isAuthenticated: boolean;
  isInitialized: boolean;
  authConfig: AuthConfig | null;
  biometricInfo: BiometricInfo | null;
}

export interface AuthActions {
  // Authentication
  authenticateWithPin: (pin: string) => Promise<boolean>;
  authenticateWithBiometric: () => Promise<boolean>;

  // PIN management
  enablePin: (pin: string) => Promise<void>;
  disablePin: () => Promise<void>;
  changePin: (oldPin: string, newPin: string) => Promise<boolean>;

  // Biometric management
  enableBiometric: () => Promise<boolean>;
  disableBiometric: () => Promise<void>;

  // General
  logout: () => Promise<void>;
  checkAuthStatus: () => Promise<void>;
  initializeAuth: () => Promise<void>;
}

export type AuthStore = AuthState & AuthActions;

export enum AuthMethod {
  PIN = "pin",
  BIOMETRIC = "biometric",
  NONE = "none",
}

export interface AuthAttempt {
  method: AuthMethod;
  success: boolean;
  timestamp: number;
  error?: string;
}
