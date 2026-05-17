import { useState, useEffect } from 'react';
import { Lock, LogOut, LogOutIcon, Settings, ShieldCheck } from 'lucide-react';
import { apiSignOutAll } from '@/lib/authApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { getInitials } from '@/lib/mockDb';
import type { Page, AuthMode, ToastMessage } from '@/types/app';
import type { UserProfile } from '@/types/auth';

interface ProfilePageProps {
  currentUser: UserProfile | null;
  onSignOut: () => void;
  onUpdateProfile: (updates: Partial<Pick<UserProfile, 'username' | 'bio' | 'role'>>) => void;
  onNavigate: (page: Page, authMode?: AuthMode) => void;
  showToast: (text: string, type: ToastMessage['type']) => void;
}

export function ProfilePage({ currentUser, onSignOut, onUpdateProfile, onNavigate, showToast }: ProfilePageProps) {
  const [editUsername, setEditUsername] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editRole, setEditRole] = useState('');
  const [isSigningOutAll, setIsSigningOutAll] = useState(false);

  const handleSignOutAll = async () => {
    setIsSigningOutAll(true);
    try {
      await apiSignOutAll();
      showToast('Signed out from all devices.', 'info');
      onSignOut();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not sign out all sessions.', 'error');
    } finally {
      setIsSigningOutAll(false);
    }
  };

  useEffect(() => {
    if (currentUser) {
      setEditUsername(currentUser.username);
      setEditBio(currentUser.bio);
      setEditRole(currentUser.role);
    }
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="animate-fade-in max-w-5xl mx-auto px-6 py-12">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center max-w-xl mx-auto">
          <div className="bg-rose-500/10 p-4 rounded-full text-rose-400 w-16 h-16 flex items-center justify-center mx-auto mb-6">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Access Restricted</h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            This dashboard is for authenticated users only. Please sign in or register to continue.
          </p>
          <div className="flex gap-4 justify-center">
            <Button
              onClick={() => onNavigate('auth', 'signin')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl"
            >
              Go to Login
            </Button>
            <Button
              variant="outline"
              onClick={() => onNavigate('home')}
              className="bg-slate-950 border-slate-800 text-slate-400 hover:text-white rounded-xl"
            >
              View Homepage
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editUsername.trim()) {
      showToast('Username cannot be empty.', 'error');
      return;
    }
    onUpdateProfile({ username: editUsername, bio: editBio, role: editRole });
    showToast('Your profile has been updated.', 'success');
  };

  return (
    <div className="animate-fade-in max-w-5xl mx-auto px-6 py-12">
      <div className="grid md:grid-cols-3 gap-8 items-start">

        {/* Profile card */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 flex flex-col items-center text-center shadow-xl">
          <div
            className={`w-24 h-24 rounded-full bg-gradient-to-br ${currentUser.avatarColor} flex items-center justify-center text-3xl font-extrabold text-white tracking-wider shadow-2xl`}
          >
            {getInitials(currentUser.username)}
          </div>

          <h2 className="text-2xl font-bold text-white mt-5">{currentUser.username}</h2>
          <Badge className="mt-2 bg-indigo-500/10 text-indigo-400 border border-indigo-500/25 uppercase tracking-wide text-xs">
            {currentUser.role}
          </Badge>

          <div className="w-full border-t border-slate-800/80 my-6 pt-6 text-left space-y-4 text-xs">
            <div>
              <p className="text-slate-500 font-bold uppercase tracking-wider mb-1">Email</p>
              <p className="text-slate-300 font-medium break-all">{currentUser.email}</p>
            </div>
            <div>
              <p className="text-slate-500 font-bold uppercase tracking-wider mb-1">Member Since</p>
              <p className="text-slate-300 font-medium">{currentUser.joinDate}</p>
            </div>
            {currentUser.bio && (
              <div>
                <p className="text-slate-500 font-bold uppercase tracking-wider mb-1">Bio</p>
                <p className="text-slate-300 leading-relaxed">{currentUser.bio}</p>
              </div>
            )}
          </div>

          <div className="w-full space-y-2">
            <Button
              onClick={onSignOut}
              variant="outline"
              className="w-full bg-slate-950 hover:bg-rose-950/20 border-slate-800 hover:border-rose-500/30 text-slate-300 hover:text-rose-400 rounded-xl flex items-center justify-center gap-2 transition-all"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
            <Button
              onClick={handleSignOutAll}
              disabled={isSigningOutAll}
              variant="outline"
              className="w-full bg-slate-950 hover:bg-rose-950/20 border-slate-800 hover:border-rose-500/30 text-slate-400 hover:text-rose-400 rounded-xl flex items-center justify-center gap-2 transition-all text-xs disabled:opacity-50"
            >
              <LogOutIcon className="w-3.5 h-3.5" />
              {isSigningOutAll ? 'Signing out...' : 'Sign Out All Devices'}
            </Button>
          </div>
        </div>

        {/* Right panel */}
        <div className="md:col-span-2 space-y-8">

          {/* Edit form */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 shadow-xl">
            <h3 className="text-xl font-bold text-white mb-6 pb-4 border-b border-slate-800 flex items-center gap-2">
              <Settings className="w-5 h-5 text-indigo-400" />
              Account Settings
            </h3>

            <form onSubmit={handleUpdateProfile} className="space-y-6">

              <div className="space-y-2">
                <Label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Username</Label>
                <Input
                  type="text"
                  value={editUsername}
                  onChange={(e) => setEditUsername(e.target.value)}
                  placeholder="Your username"
                  className="bg-slate-950 border-slate-800 text-white focus-visible:ring-indigo-500 focus-visible:border-indigo-500 rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Bio</Label>
                <textarea
                  rows={4}
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  placeholder="Tell us about yourself..."
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none resize-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Role</Label>
                  <Input
                    type="text"
                    value={editRole}
                    onChange={(e) => setEditRole(e.target.value)}
                    placeholder="Developer, Designer..."
                    className="bg-slate-950 border-slate-800 text-white focus-visible:ring-indigo-500 focus-visible:border-indigo-500 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Session Token</Label>
                  <div className="px-3 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-slate-500 text-sm font-mono flex justify-between items-center overflow-hidden">
                    <span className="truncate">SF_{currentUser.email.split('@')[0].toUpperCase()}_TOK</span>
                    <span className="ml-2 text-[10px] bg-indigo-500/10 text-indigo-400 px-1.5 py-0.5 rounded border border-indigo-500/20 uppercase font-sans font-bold shrink-0">
                      MOCK
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-slate-800/60">
                <Button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/10"
                >
                  Save Changes
                </Button>
              </div>

            </form>
          </div>

          {/* Security log */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 shadow-xl">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-400" />
              Security Log
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Security events registered on your session token — interactive demo sandbox.
            </p>

            <div className="divide-y divide-slate-800">
              {[
                { label: 'Session token authenticated', time: 'Just now', color: 'bg-emerald-500', pulse: true },
                { label: 'Verified from IP 127.0.0.1', time: '2 mins ago', color: 'bg-emerald-500', pulse: false },
                { label: 'Profile payload updated', time: '4 mins ago', color: 'bg-indigo-400', pulse: false },
              ].map((entry) => (
                <div key={entry.label} className="py-3 flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${entry.color} block ${entry.pulse ? 'animate-pulse' : ''}`} />
                    <span className="text-slate-300 font-medium">{entry.label}</span>
                  </div>
                  <span className="text-slate-500">{entry.time}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
