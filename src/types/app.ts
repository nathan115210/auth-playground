export type Page = 'home' | 'auth' | 'profile';
export type AuthMode = 'signin' | 'signup';

export type ToastMessage = {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
};

export type MockUserRecord = {
  id: string;
  username: string;
  email: string;
  password: string;
  bio: string;
  avatarColor: string;
  joinDate: string;
  role: string;
};
