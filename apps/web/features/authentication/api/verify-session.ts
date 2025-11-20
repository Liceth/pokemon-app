import type { User } from '@pokemon-app/api';

export async function verifySession(): Promise<User> {
  const response = await fetch('/api/auth/verify');
  if (!response.ok) {
    throw new Error('Session verification failed');
  }
  return response.json();
}

