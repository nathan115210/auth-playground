import { AuthErrorType } from '@/types/auth';

const BASE_URL = '/api/v1/auth-sessions';

type PublicUser = { id: string; username: string; email: string };
type AuthResponseData = { user: PublicUser };
type ApiResponse<T> = { message: string; data: T };

const ERROR_MESSAGES: Partial<Record<AuthErrorType, string>> = {
  [AuthErrorType.INVALID_CREDENTIALS]: 'Incorrect email/username or password.',
  [AuthErrorType.USER_NOT_FOUND]: 'No account found with those details.',
  [AuthErrorType.EMAIL_ALREADY_IN_USE]: 'An account with this email already exists.',
  [AuthErrorType.USERNAME_ALREADY_IN_USE]: 'That username is already taken.',
  [AuthErrorType.INVALID_USERNAME]: 'Username must be at least 3 characters.',
  [AuthErrorType.INVALID_EMAIL]: 'Please enter a valid email address.',
  [AuthErrorType.EMAIL_REQUIRED]: 'Email address is required.',
  [AuthErrorType.PASSWORD_REQUIRED]: 'Password is required.',
  [AuthErrorType.VALIDATION_ERROR]: 'Invalid input — please check your details.',
  [AuthErrorType.SESSION_MISSING]: 'Your session has expired. Please sign in again.',
  [AuthErrorType.SESSION_NOT_FOUND]: 'Session not found. Please sign in again.',
  [AuthErrorType.SESSION_EXPIRED]: 'Your session has expired. Please sign in again.',
  [AuthErrorType.DATABASE_ERROR]: 'Something went wrong on our end. Please try again.',
  [AuthErrorType.INTERNAL_ERROR]: 'Something went wrong on our end. Please try again.',
  [AuthErrorType.PASSWORD_HASH_FAILED]: 'Something went wrong on our end. Please try again.',
};

export class RateLimitError extends Error {
  readonly retryAfterSeconds: number;
  constructor(retryAfterSeconds: number) {
    super('Too many attempts. Please wait a moment and try again.');
    this.name = 'RateLimitError';
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<ApiResponse<T>> {
  const res = await fetch(`${BASE_URL}${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (res.status === 429) {
    const raw = res.headers.get('Retry-After');
    const seconds = raw ? Math.max(1, parseInt(raw, 10) || 60) : 60;
    throw new RateLimitError(seconds);
  }

  const body = await res.json();

  if (!res.ok) {
    const code = body.error?.code as AuthErrorType | undefined;
    const message = (code && ERROR_MESSAGES[code]) ?? body.error?.message ?? 'Something went wrong.';
    throw new Error(message);
  }

  return body;
}

export async function apiSignIn(identifier: string, password: string) {
  return request<AuthResponseData>('/signin', {
    method: 'POST',
    body: JSON.stringify({ identifier, password }),
  });
}

export async function apiSignUp(username: string, email: string, password: string) {
  return request<AuthResponseData>('/signup', {
    method: 'POST',
    body: JSON.stringify({ username, email, password }),
  });
}

export async function apiGetProfile() {
  return request<AuthResponseData>('/profile');
}

export async function apiSignOut() {
  return request<Record<string, never>>('/signout', { method: 'POST' });
}

export async function apiSignOutAll() {
  return request<Record<string, never>>('/signout-all', { method: 'POST' });
}
