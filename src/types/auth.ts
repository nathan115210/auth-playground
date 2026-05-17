export type PublicUserData = {
  id: string;
  username: string;
  email: string;
};

export type UserProfile = {
  id: string;
  username: string;
  email: string;
  bio: string;
  avatarColor: string;
  joinDate: string;
  role: string;
};

export type UserAuthResponseBody = {
  message: string;
  data: {
    user: PublicUserData;
  };
};

export const AuthErrorType = {
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  EMAIL_ALREADY_IN_USE: 'EMAIL_ALREADY_IN_USE',
  USERNAME_ALREADY_IN_USE: 'USERNAME_ALREADY_IN_USE',
  USER_NOT_FOUND: 'USER_NOT_FOUND',
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  DATABASE_ERROR: 'DATABASE_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  SESSION_MISSING: 'SESSION_MISSING',
  SESSION_NOT_FOUND: 'SESSION_NOT_FOUND',
  SESSION_EXPIRED: 'SESSION_EXPIRED',
  INVALID_USERNAME: 'INVALID_USERNAME',
  EMAIL_REQUIRED: 'EMAIL_REQUIRED',
  PASSWORD_REQUIRED: 'PASSWORD_REQUIRED',
  INVALID_EMAIL: 'INVALID_EMAIL',
  PASSWORD_HASH_FAILED: 'PASSWORD_HASH_FAILED',
} as const;

export type AuthErrorType = (typeof AuthErrorType)[keyof typeof AuthErrorType];

export const USERNAME_MIN_LENGTH = 3;
export const USERNAME_MIN_LENGTH_MESSAGE = 'Username must be at least 3 characters';
export const AUTH_SESSION_COOKIE_NAME = 'authSessionId';
export const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 7;
