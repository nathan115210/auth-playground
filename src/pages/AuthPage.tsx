import { useState } from 'react';
import { Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { INITIAL_USERS } from '@/lib/mockDb';
import type { AuthMode, ToastMessage } from '@/types/app';

function formatCountdown(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  const ss = String(s).padStart(2, '0');
  return m > 0 ? `${String(m).padStart(2, '0')}m ${ss}s` : `${ss}s`;
}

interface AuthPageProps {
  authMode: AuthMode;
  onAuthModeChange: (mode: AuthMode) => void;
  onSignIn: (identifier: string, password: string) => void;
  onSignUp: (username: string, email: string, password: string) => void;
  onNavigateHome: () => void;
  isSubmitting: boolean;
  rateLimitCountdown: number;
  showToast: (text: string, type: ToastMessage['type']) => void;
}

export function AuthPage({
  authMode,
  onAuthModeChange,
  onSignIn,
  onSignUp,
  onNavigateHome,
  isSubmitting,
  rateLimitCountdown,
  showToast,
}: AuthPageProps) {
  const [usernameInput, setUsernameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'signin') {
      if (!emailInput || !passwordInput) {
        showToast('Please enter your email or username and password.', 'error');
        return;
      }
      onSignIn(emailInput, passwordInput);
    } else {
      if (!usernameInput || !emailInput || !passwordInput) {
        showToast('Please complete all fields to sign up.', 'error');
        return;
      }
      if (passwordInput.length < 6) {
        showToast('Password must be at least 6 characters.', 'error');
        return;
      }
      onSignUp(usernameInput, emailInput, passwordInput);
    }
  };

  const switchMode = (mode: AuthMode) => {
    onAuthModeChange(mode);
    setUsernameInput('');
    setEmailInput('');
    setPasswordInput('');
    setShowPassword(false);
  };

  return (
    <div className="animate-fade-in py-12 px-4 sm:px-6 max-w-md mx-auto">

      <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">

        {/* Tabs */}
        <div className="flex border-b border-slate-800">
          {(['signin', 'signup'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => switchMode(mode)}
              className={`relative w-1/2 py-4 text-center font-semibold text-sm transition-colors ${
                authMode === mode ? 'text-white' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {mode === 'signin' ? 'Sign In' : 'Sign Up'}
              {authMode === mode && (
                <span className="absolute bottom-0 left-0 w-full h-[3px] bg-indigo-500 rounded-t" />
              )}
            </button>
          ))}
        </div>

        {/* Form */}
        <div className="p-8">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-white">
              {authMode === 'signin' ? 'Welcome Back' : 'Create an Account'}
            </h2>
            <p className="text-xs text-slate-400 mt-1.5">
              {authMode === 'signin'
                ? 'Enter your credentials to access your dashboard.'
                : 'Fill in your details to get started.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Username (sign up only) */}
            {authMode === 'signup' && (
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Username
                </Label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <Input
                    type="text"
                    placeholder="johndoe"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    className="pl-10 bg-slate-950 border-slate-800 text-white placeholder:text-slate-600 focus-visible:ring-indigo-500 focus-visible:border-indigo-500 rounded-xl"
                  />
                </div>
              </div>
            )}

            {/* Email / identifier */}
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {authMode === 'signin' ? 'Email or Username' : 'Email Address'}
              </Label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <Input
                  type={authMode === 'signin' ? 'text' : 'email'}
                  placeholder={authMode === 'signin' ? 'you@example.com or johndoe' : 'you@example.com'}
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="pl-10 bg-slate-950 border-slate-800 text-white placeholder:text-slate-600 focus-visible:ring-indigo-500 focus-visible:border-indigo-500 rounded-xl"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <Label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Password
                </Label>
                {authMode === 'signin' && (
                  <button
                    type="button"
                    onClick={() => showToast('Password reset: demo mode — no DB resets supported.', 'info')}
                    className="text-xs text-indigo-400 hover:underline"
                  >
                    Forgot?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="pl-10 pr-10 bg-slate-950 border-slate-800 text-white placeholder:text-slate-600 focus-visible:ring-indigo-500 focus-visible:border-indigo-500 rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting || rateLimitCountdown > 0}
              className="w-full py-3.5 h-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold rounded-xl shadow-xl shadow-indigo-600/10 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Authenticating...
                </>
              ) : rateLimitCountdown > 0 ? (
                `Try again in ${formatCountdown(rateLimitCountdown)}`
              ) : authMode === 'signin' ? 'Sign In' : 'Create Account'}
            </Button>

          </form>

          {/* Toggle helper */}
          <p className="mt-6 text-center text-xs text-slate-500">
            {authMode === 'signin' ? (
              <>
                Don&apos;t have an account?{' '}
                <button onClick={() => switchMode('signup')} className="text-indigo-400 font-semibold hover:underline">
                  Create one here
                </button>
              </>
            ) : (
              <>
                Already registered?{' '}
                <button onClick={() => switchMode('signin')} className="text-indigo-400 font-semibold hover:underline">
                  Sign in instead
                </button>
              </>
            )}
          </p>

          {/* Quick-fill sandbox users */}
          {authMode === 'signin' && (
            <div className="mt-8 border-t border-slate-800/60 pt-6">
              <p className="text-xs font-bold text-slate-400 mb-3 text-center uppercase tracking-widest">
                Quick Fill Sandbox Users
              </p>
              <div className="space-y-2">
                {Object.values(INITIAL_USERS).map((user) => (
                  <button
                    key={user.email}
                    onClick={() => {
                      setEmailInput(user.email);
                      setPasswordInput(user.password);
                      showToast(`Loaded ${user.username}'s credentials.`, 'info');
                    }}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-left hover:border-indigo-500/50 transition-all text-xs flex justify-between items-center group"
                  >
                    <div>
                      <p className="font-semibold text-slate-300 group-hover:text-white transition-colors">
                        {user.username}
                      </p>
                      <p className="text-slate-500 text-[10px] mt-0.5">{user.email}</p>
                    </div>
                    <span className="text-indigo-400 text-[10px] px-2 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20 font-bold">
                      Fill Demo
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      <div className="text-center mt-6">
        <button
          onClick={onNavigateHome}
          className="text-xs text-slate-500 hover:text-white transition-colors"
        >
          ← Back to Home
        </button>
      </div>

    </div>
  );
}
