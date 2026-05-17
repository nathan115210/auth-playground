import { useState, useCallback, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { Header } from '@/components/Header';
import { ToastHub } from '@/components/ToastHub';
import { HomePage } from '@/pages/HomePage';
import { AuthPage } from '@/pages/AuthPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { AVATAR_GRADIENTS } from '@/lib/mockDb';
import { apiSignIn, apiSignUp, apiSignOut, apiGetProfile, RateLimitError } from '@/lib/authApi';
import type { Page, AuthMode, ToastMessage } from '@/types/app';
import type { UserProfile } from '@/types/auth';

function randomGradient() {
  return AVATAR_GRADIENTS[Math.floor(Math.random() * AVATAR_GRADIENTS.length)];
}

const RATE_LIMIT_KEY = 'rateLimitEndsAt';

function getRateLimitRemaining(): number {
  const stored = localStorage.getItem(RATE_LIMIT_KEY);
  if (!stored) return 0;
  const remaining = Math.ceil((Number(stored) - Date.now()) / 1000);
  return remaining > 0 ? remaining : 0;
}

function buildProfile(user: { id: string; username: string; email: string }, extra?: Partial<UserProfile>): UserProfile {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    bio: extra?.bio ?? '',
    avatarColor: extra?.avatarColor ?? randomGradient(),
    joinDate: extra?.joinDate ?? new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    role: extra?.role ?? 'Member',
  };
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [authMode, setAuthMode] = useState<AuthMode>('signin');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rateLimitCountdown, setRateLimitCountdown] = useState(() => getRateLimitRemaining());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    if (rateLimitCountdown <= 0) {
      localStorage.removeItem(RATE_LIMIT_KEY);
      return;
    }
    const id = setTimeout(() => setRateLimitCountdown((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [rateLimitCountdown]);

  const showToast = useCallback((text: string, type: ToastMessage['type'] = 'success') => {
    const id = Math.random().toString(36).substring(2, 11);
    setToasts((prev) => [...prev, { id, type, text }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000);
  }, []);

  const navigate = useCallback((page: Page, mode?: AuthMode) => {
    setCurrentPage(page);
    if (mode) setAuthMode(mode);
  }, []);

  // Restore session from cookie on mount
  useEffect(() => {
    apiGetProfile()
      .then(({ data }) => {
        setCurrentUser(buildProfile(data.user));
        setCurrentPage('profile');
      })
      .catch(() => {
        // No active session — stay on home
      });
  }, []);

  const handleSignIn = useCallback(
    async (email: string, password: string) => {
      setIsSubmitting(true);
      try {
        const { data } = await apiSignIn(email, password);
        setCurrentUser(buildProfile(data.user));
        showToast(`Welcome back, ${data.user.username}!`, 'success');
        setCurrentPage('profile');
      } catch (err) {
        if (err instanceof RateLimitError) {
          localStorage.setItem(RATE_LIMIT_KEY, String(Date.now() + err.retryAfterSeconds * 1000));
          setRateLimitCountdown(err.retryAfterSeconds);
        }
        showToast(err instanceof Error ? err.message : 'Invalid email or password.', 'error');
      } finally {
        setIsSubmitting(false);
      }
    },
    [showToast],
  );

  const handleSignUp = useCallback(
    async (username: string, email: string, password: string) => {
      setIsSubmitting(true);
      try {
        const { data } = await apiSignUp(username, email, password);
        setCurrentUser(buildProfile(data.user, { avatarColor: randomGradient() }));
        showToast(`Account created! Welcome, ${data.user.username}!`, 'success');
        setCurrentPage('profile');
      } catch (err) {
        if (err instanceof RateLimitError) {
          localStorage.setItem(RATE_LIMIT_KEY, String(Date.now() + err.retryAfterSeconds * 1000));
          setRateLimitCountdown(err.retryAfterSeconds);
        }
        showToast(err instanceof Error ? err.message : 'Could not create account.', 'error');
      } finally {
        setIsSubmitting(false);
      }
    },
    [showToast],
  );

  const handleSignOut = useCallback(async () => {
    try {
      await apiSignOut();
      setCurrentUser(null);
      showToast('Signed out successfully.', 'info');
      setCurrentPage('home');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Sign out failed. Please try again.', 'error');
    }
  }, [showToast]);

  const handleUpdateProfile = useCallback(
    (updates: Partial<Pick<UserProfile, 'username' | 'bio' | 'role'>>) => {
      if (!currentUser) return;
      setCurrentUser({ ...currentUser, ...updates });
    },
    [currentUser],
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      <ToastHub toasts={toasts} />

      <Header
        currentPage={currentPage}
        currentUser={currentUser}
        onNavigate={navigate}
        onSignOut={handleSignOut}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage currentUser={currentUser} onNavigate={navigate} />
        )}
        {currentPage === 'auth' && (
          <AuthPage
            authMode={authMode}
            onAuthModeChange={setAuthMode}
            onSignIn={handleSignIn}
            onSignUp={handleSignUp}
            onNavigateHome={() => navigate('home')}
            isSubmitting={isSubmitting}
            rateLimitCountdown={rateLimitCountdown}
            showToast={showToast}
          />
        )}
        {currentPage === 'profile' && (
          <ProfilePage
            currentUser={currentUser}
            onSignOut={handleSignOut}
            onUpdateProfile={handleUpdateProfile}
            onNavigate={navigate}
            showToast={showToast}
          />
        )}
      </main>

      <footer className="bg-slate-950 border-t border-slate-900 px-6 py-8 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 ShieldFlow identity systems. Built under secure design criteria.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Safety Statement</span>
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Developer Portal</span>
            <span className="hover:text-slate-300 transition-colors flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
