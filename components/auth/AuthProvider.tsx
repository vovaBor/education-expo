import React, { createContext, useContext, useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';

interface AuthContextType {
  isAuthenticated: boolean;
  isInitialized: boolean;
  authConfig: any;
  authenticateWithPin: (pin: string) => Promise<boolean>;
  enablePin: (pin: string) => Promise<void>;
  disablePin: () => Promise<void>;
  changePin: (oldPin: string, newPin: string) => Promise<boolean>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useSession() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useSession must be used within AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const authStore = useAuthStore();

  useEffect(() => {
    authStore.initializeAuth();
  }, []);

  useEffect(() => {
    if (authStore.isInitialized) {
      authStore.checkAuthStatus();
    }
  }, [authStore.isInitialized]);

  return (
    <AuthContext.Provider value={authStore}>
      {children}
    </AuthContext.Provider>
  );
} 