export interface AuthConfig {
  isPinEnabled: boolean;
  pinHash?: string;
  failedAttempts?: number;
  lastFailedAttempt?: number;
  lockedUntil?: number;
}

export interface AuthState {
  isAuthenticated: boolean;
  isInitialized: boolean;
  authConfig: AuthConfig | null;
}

export interface AuthActions {
  // Authentication
  authenticateWithPin: (pin: string) => Promise<boolean>;

  // PIN management
  enablePin: (pin: string) => Promise<void>;
  disablePin: () => Promise<void>;
  changePin: (oldPin: string, newPin: string) => Promise<boolean>;

  // General
  logout: () => Promise<void>;
  checkAuthStatus: () => Promise<void>;
  initializeAuth: () => Promise<void>;
}

export type AuthStore = AuthState & AuthActions;

export enum AuthMethod {
  PIN = "pin",
  NONE = "none",
}

export interface AuthAttempt {
  method: AuthMethod;
  success: boolean;
  timestamp: number;
  error?: string;
}
