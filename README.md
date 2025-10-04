# Sikompoten - Authentication System

## Overview

This project implements a secure authentication system for the Sikompoten Dashboard using Vite, React, TanStack Router, and Tailwind CSS.

## Authentication Flow

### 1. Public Access Token
- When the application loads, it automatically requests a public access token from the middleware/proxy
- The proxy forwards the request to `https://sample.id/auth/public-access` with the client-id parameter
- This token is used for all subsequent API calls

### 2. User Authentication
- Users access the login page if not authenticated
- Login process involves OTP verification via WhatsApp
- After successful OTP verification, user data is fetched and stored

### 3. Protected Routes & Redirect Management
- All dashboard routes are protected and require authentication
- Unauthenticated users are redirected to the login page
- The intended URL is saved when users try to access protected routes
- After successful login, users are redirected to their intended URL or home page
- Authenticated users are redirected to their intended URL if they try to access login

### 4. OTP Verification Success Flow
- When OTP verification is successful:
  1. New access token is saved to localStorage
  2. User data is fetched from the server using the new token
  3. Success message is displayed
  4. User is automatically redirected to intended URL or home page after 1.5 seconds
- Token handling ensures the latest token is always used for API calls

## API Endpoints

### Public Access
- **URL**: `/api/auth/public-access`
- **Method**: POST
- **Payload**: `client-id: ae69d64f-0642-4589-9c3b-aff121d0bd3c`
- **Response**: Access token and refresh token

### User Authentication Check
- **URL**: `/api/auth/public-access`
- **Method**: POST
- **Headers**: `Authorization: Bearer <token>`
- **Response**: User profile and bank information

### OTP Verification
- **URL**: `/api/auth/verify-otp`
- **Method**: POST
- **Payload**: `{ phone: string, otp: string }`

## Project Structure

```
src/
├── components/
│   ├── ProtectedRoute.tsx    # Route protection with intended URL saving
│   ├── PublicRoute.tsx       # Public route with redirect management
│   ├── SuccessMessage.tsx    # Success message component for OTP verification
│   └── Header.tsx           # Header with user info and logout
├── context/
│   ├── AuthContext.tsx      # Authentication context with redirect management
│   └── UseLocalStorage.tsx  # Local storage hook
├── lib/
│   ├── api.ts              # API configuration with interceptors
│   ├── proxy.ts            # Proxy configuration for public access
│   └── auth.ts             # Authentication utility functions
├── pages/
│   ├── Home.tsx            # Protected dashboard page
│   └── Login.tsx           # Public login page with OTP verification
├── routes/
│   ├── index.tsx           # Protected home route
│   └── login.tsx           # Public login route
└── type/
    └── AuthContext.ts      # TypeScript types for authentication
```

## Key Features

### 1. Automatic Token Management
- Public access tokens are automatically fetched on app startup
- Tokens are automatically attached to all API requests
- Token refresh is handled automatically

### 2. Route Protection & Redirect Management
- `ProtectedRoute` component guards authenticated routes and saves intended URLs
- `PublicRoute` component prevents authenticated users from accessing login
- Automatic redirect to intended URL after successful login
- Loading states are handled during authentication checks

### 3. User Information Display
- User name and bank information are displayed in the header
- User type and role information is shown
- Logout functionality is available

### 4. OTP Verification Success Flow
- Success message display after OTP verification
- Automatic user data fetching after successful verification
- Smooth transition to dashboard with loading states
- Disabled form inputs during success state

### 5. Error Handling & Debugging
- Comprehensive error handling for API calls
- User-friendly error messages
- Automatic logout on authentication failures
- Detailed debugging logs for token management and authentication flow
- Token validation and verification logging

## Environment Variables

Make sure to set the following environment variables:

```env
VITE_API_BASE_URL=https://sample.id
```

## Development

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. The application will automatically handle authentication flow

## Security Features

- Client ID is hidden behind the proxy middleware
- Tokens are stored in localStorage with automatic cleanup
- All API requests include proper authorization headers
- Route protection prevents unauthorized access
- Automatic token refresh on expiration

## Usage

1. **First Visit**: User is automatically redirected to login if not authenticated
2. **Login**: Enter phone number, receive OTP via WhatsApp, verify OTP
3. **Success Flow**: After OTP verification, success message is shown and user is redirected
4. **Dashboard**: User is redirected to intended URL or home page after successful authentication
5. **Logout**: Click logout button to clear authentication and return to login

The authentication system ensures secure access to the Sikompoten while providing a smooth user experience.

