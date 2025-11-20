/**
 * Redirects to home if authenticated, or to login if not authenticated
 * Used when handling 404 errors
 */
export function redirectOn404(): void {
  if (typeof window === 'undefined') {
    return; // Server-side, skip
  }

  // Check if user is authenticated by checking for auth-token cookie
  const cookies = document.cookie.split(';');
  const authToken = cookies.find((cookie) => cookie.trim().startsWith('auth-token='));
  const isAuthenticated = !!authToken && authToken.split('=')[1]?.trim() !== '';

  if (isAuthenticated) {
    window.location.href = '/';
  } else {
    window.location.href = '/login';
  }
}

