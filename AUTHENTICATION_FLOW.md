# Authentication Flow Documentation

## Overview

The application implements a multi-layered authentication system that ensures:
1. **Logged-in users** cannot access the login page (redirected to home)
2. **Non-logged-in users** cannot access protected pages (redirected to login)
3. **Seamless redirects** preserve the intended destination after login

## Authentication Layers

### 1. Middleware (Edge Protection)

**File**: `apps/web/middleware.ts`

The middleware runs on every request and provides fast, edge-level protection:

```typescript
// Case 1: User tries to access protected page without token
if (!token && isProtectedPage) {
  // Redirect to login with redirect parameter
  return NextResponse.redirect(loginUrl);
}

// Case 2: User is already logged in and tries to access login page
if (token && isAuthPage) {
  // Redirect to home (or redirect parameter if exists)
  return NextResponse.redirect(new URL(redirectUrl, request.url));
}
```

**Protected Routes:**
- `/` (home page)
- `/pokemon/*` (all Pokemon routes)

**Auth Routes:**
- `/login` (login page)

### 2. Protected Layout (Server-Side Check)

**File**: `apps/web/app/(protected)/layout.tsx`

All protected routes are wrapped in a layout that verifies authentication server-side:

```typescript
const token = cookieStore.get('auth-token');
if (!token) {
  redirect('/login');
}
```

This provides a server-side safety net in case middleware is bypassed.

### 3. Login Form (Client-Side Check)

**File**: `apps/web/features/authentication/components/login-form/login-form.tsx`

The login form checks authentication status on mount:

```typescript
useEffect(() => {
  const checkAuthentication = async () => {
    await checkAuth();
    if (authState.isAuthenticated) {
      router.replace(redirect);
    }
  };
  checkAuthentication();
}, []);
```

This handles edge cases where:
- User navigates directly to `/login` while authenticated
- Token exists but wasn't caught by middleware
- Client-side navigation bypasses middleware

## Authentication Flow Scenarios

### Scenario 1: Non-logged-in user tries to access protected page

1. User navigates to `/` or `/pokemon/1`
2. **Middleware** detects no token → redirects to `/login?redirect=/pokemon/1`
3. User logs in successfully
4. **Login Form** redirects to `/pokemon/1` (from redirect param)

### Scenario 2: Logged-in user tries to access login page

1. User navigates to `/login`
2. **Middleware** detects token → redirects to `/`
3. User never sees login form

### Scenario 3: User logs in from login page

1. User is on `/login` (no token)
2. User enters credentials and submits
3. **Login API** sets HTTP-only cookie
4. **Login Form** redirects to `/` (or redirect param if exists)

### Scenario 4: User logs out

1. User clicks logout
2. **Auth Store** clears cookie and state
3. User is redirected to `/login`
4. **Middleware** prevents access to protected routes

## Token Storage

- **Storage**: HTTP-only cookie (`auth-token`)
- **Security**: 
  - `httpOnly: true` - Prevents XSS attacks
  - `secure: true` (production) - HTTPS only
  - `sameSite: 'lax'` - CSRF protection
  - `maxAge: 7 days` - Session duration

## API Authentication

All API routes verify the token:

```typescript
// apps/web/app/api/auth/verify/route.ts
const token = cookieStore.get('auth-token');
const response = await fetch(`${API_URL}/auth/verify`, {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
});
```

## Testing the Flow

### Test 1: Protected Route Access (Not Logged In)
1. Clear cookies or use incognito mode
2. Navigate to `http://localhost:3000/`
3. **Expected**: Redirected to `/login?redirect=/`

### Test 2: Login Page Access (Logged In)
1. Log in with credentials (`admin`/`admin`)
2. Navigate to `http://localhost:3000/login`
3. **Expected**: Redirected to `/`

### Test 3: Login and Redirect
1. Clear cookies
2. Navigate to `http://localhost:3000/pokemon/1`
3. **Expected**: Redirected to `/login?redirect=/pokemon/1`
4. Log in
5. **Expected**: Redirected to `/pokemon/1`

### Test 4: Direct Login Page Access
1. Clear cookies
2. Navigate directly to `http://localhost:3000/login`
3. **Expected**: Login form displayed
4. Log in
5. **Expected**: Redirected to `/` (no redirect param)

## Security Considerations

1. **HTTP-only Cookies**: Prevents JavaScript access (XSS protection)
2. **Server-Side Verification**: Token verified on backend
3. **Middleware Protection**: Fast edge-level checks
4. **Multiple Layers**: Defense in depth approach
5. **Redirect Parameters**: Sanitized to prevent open redirects

## Implementation Status

 **Middleware Protection**: Implemented and tested
 **Protected Layout**: Server-side check implemented
 **Login Form Redirect**: Client-side check implemented
 **Redirect Parameter**: Preserved through login flow
 **Token Verification**: API endpoints verify tokens
 **Logout Flow**: Clears cookie and redirects to login

## Future Enhancements

- [ ] Token refresh mechanism
- [ ] Remember me functionality
- [ ] Session timeout handling
- [ ] Multi-device session management
- [ ] Rate limiting on login attempts

