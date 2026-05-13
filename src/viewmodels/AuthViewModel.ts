import { useCallback, useState } from 'react';
import { User, AuthState } from '../types';
import { mockUser } from '../data/mockData';

export const useAuthViewModel = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    loading: false,
  });

  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (email: string, password: string) => {
    try {
      setAuthState(prev => ({ ...prev, loading: true }));
      setError(null);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Validate inputs
      if (!email || !password) {
        throw new Error('Email e senha são obrigatórios');
      }

      // Demo authentication - accept any email/password
      const user: User = {
        ...mockUser,
        email,
      };

      setAuthState({
        isAuthenticated: true,
        user,
        loading: false,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao fazer login';
      setError(errorMessage);
      setAuthState(prev => ({ ...prev, loading: false }));
    }
  }, []);

  const logout = useCallback(() => {
    setAuthState({
      isAuthenticated: false,
      user: null,
      loading: false,
    });
    setError(null);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    ...authState,
    error,
    login,
    logout,
    clearError,
  };
};
