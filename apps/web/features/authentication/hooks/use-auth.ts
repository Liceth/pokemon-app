import { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useAuthStore } from '../store/auth-store';

export function useAuth() {
  const { user, isAuthenticated, isLoading, checkAuth } = useAuthStore(
    useShallow((state) => ({
      user: state.user,
      isAuthenticated: state.isAuthenticated,
      isLoading: state.isLoading,
      checkAuth: state.checkAuth,
    }))
  );

  useEffect(() => {
    if (!isAuthenticated && !isLoading) {
      checkAuth();
    }
  }, [isAuthenticated, isLoading, checkAuth]);

  return {
    user,
    isAuthenticated,
    isLoading,
  };
}

