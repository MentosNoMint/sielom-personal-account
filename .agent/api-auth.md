# API Specification: OAuth Backend Service (v1.0)

This document provides a structured overview of the Auth Service API for use in development and AI-assisted automation.

**Base URL:** `http://193.168.48.37:3002`
**Data Wrapper:** All requests and responses use a `{ data: ... }` wrapper.

---

## 1. Data Models (Typescript)

```typescript
/**
 * Main User object returned from the backend (1C data integrated)
 */
export interface User {
  id: string;               // UUID
  phone_number: string;     // e.g., "89998887766"
  telegram_id?: string;
  one_c_user_id: string;
  one_c_group_id: string;
  full_name: string;
  status: string;           // User role, e.g., "Студент"
  group_name: string;       // e.g., "ИС-101"
  one_c_synced_at: string;  // ISO Date string
  created_at: string;
  updated_at: string;
}

/**
 * Standard Auth Response after successful login or refresh
 */
export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

/**
 * Response when initiating phone verification
 */
export interface VerificationInitResponse {
  verified: boolean;        // Whether the number is already known/verified
  ttlSec: number;           // Code expiration time in seconds
  expiresAt: string;        // Absolute expiration timestamp
  delivery: {
    flashCall: boolean;     // True if PIN is delivered via last digits of incoming call
    telegram: boolean;      // True if PIN is delivered via Telegram bot
  };
}

/**
 * Simplified profile data returned by /auth/user/data
 */
export interface ProfileResponse {
  user_id: string;
  name: string;
  group: string;
  group_id: string;
  status: string;
}
```

---

## 2. API Endpoints

### 2.1 Health Check (GET `/auth/health`)
- **Response:** `{ status: "ok", timestamp: string }`

### 2.2 Get Current User Data (GET `/auth/user/data`)
- **Query Params:** `force` (boolean, optional)
- **Response:** `ProfileResponse`

### 2.3 Refresh Session (GET `/auth/user/refresh`)
- **Response:** `{ data: AuthResponse }`

### 2.4 Logout (DELETE `/auth/user/logout`)
- **Response:** `{ data: { message: string } }`

---

## 3. Implementation Details

- **Next.js Proxy Paths**:
  - `/api/auth/logout` -> `DELETE /auth/user/logout`
  - `/api/auth/refresh` -> `GET /auth/user/refresh`
- **Host Variable**: Uses `process.env.API_HOST_OAUTH_PROD` as base URL.
