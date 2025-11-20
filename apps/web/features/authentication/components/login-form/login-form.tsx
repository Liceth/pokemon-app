'use client';

import { useState, FormEvent, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useShallow } from 'zustand/react/shallow';
import { useAuthStore } from '../../store/auth-store';
import { CHECKING_AUTHENTICATION_MESSAGE, DEFAULT_CREDENTIALS, ENTER_PASSWORD_PLACEHOLDER, ENTER_USERNAME_PLACEHOLDER, LOGGING_IN_MESSAGE, LOGIN_BUTTON_TEXT, LOGIN_FORM_TITLE, PASSWORD_LABEL, POKEMON_APP_TITLE, USERNAME_LABEL } from '@/features/pokemon/constants/constants';
import { Typography } from '@pokemon-app/ui';
import { LoadingSpinner } from '@/core/components/loading-spinner';

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isLoading, error, clearError, isAuthenticated, checkAuth } = useAuthStore(
    useShallow((state) => ({
      login: state.login,
      isLoading: state.isLoading,
      error: state.error,
      clearError: state.clearError,
      isAuthenticated: state.isAuthenticated,
      checkAuth: state.checkAuth,
    }))
  );
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Check if user is already authenticated on mount
  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        await checkAuth();
        // After checkAuth, get the current state
        const authState = useAuthStore.getState();
        if (authState.isAuthenticated) {
          const redirect = searchParams.get('redirect') || '/';
          router.replace(redirect);
          return;
        }
      } catch {
     
      } finally {
        setIsCheckingAuth(false);
      }
    };

    checkAuthentication();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run on mount

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    clearError();

    try {
      await login({ username, password });
      const redirect = searchParams.get('redirect') || '/';
      router.push(redirect);
    } catch (err) {
      // Error is handled by store (useAuthStore)
      console.error(err);
    }
  };

  // Show loading state while checking authentication
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-identity-primary from-blue-50 to-indigo-100">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
          <Typography variant="headline" className="text-primary mb-4 text-center">{POKEMON_APP_TITLE}</Typography>
          <div className="text-center text-gray-600 flex items-center justify-center gap-2">
            <LoadingSpinner width={24} height={24} />
            <Typography variant="body3" className="text-gray-medium">{CHECKING_AUTHENTICATION_MESSAGE}</Typography>
          </div>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-identity-primary from-blue-50 to-indigo-100">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">

        <Typography variant="headline" className="text-primary mb-4 text-center">{POKEMON_APP_TITLE}</Typography>
        <Typography variant="headline" className="text-primary mb-4">{LOGIN_FORM_TITLE}</Typography>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              {USERNAME_LABEL}
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              placeholder={ENTER_USERNAME_PLACEHOLDER}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              {PASSWORD_LABEL}
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              placeholder={ENTER_PASSWORD_PLACEHOLDER}
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? LOGGING_IN_MESSAGE : LOGIN_BUTTON_TEXT}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          {DEFAULT_CREDENTIALS}
        </p>
      </div>
    </div>
  );
}

