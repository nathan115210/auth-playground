import { useState } from 'react';
import { Key, LogOut, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getInitials } from '@/lib/mockDb';
import type { Page, AuthMode } from '@/types/app';
import type { UserProfile } from '@/types/auth';

interface HeaderProps {
  currentPage: Page;
  currentUser: UserProfile | null;
  onNavigate: (page: Page, authMode?: AuthMode) => void;
  onSignOut: () => void;
}

export function Header({ currentPage, currentUser, onNavigate, onSignOut }: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/60 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Brand */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 group"
        >
          <div className="bg-gradient-to-tr from-indigo-500 to-violet-600 p-2 rounded-xl shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-all">
            <Key className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
            ShieldFlow
          </span>
        </button>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
          <button
            onClick={() => onNavigate('home')}
            className={`hover:text-white transition-colors ${currentPage === 'home' ? 'text-white' : ''}`}
          >
            Overview
          </button>
          <button
            onClick={() => currentUser ? onNavigate('profile') : onNavigate('auth', 'signin')}
            className={`hover:text-white transition-colors ${currentPage === 'profile' ? 'text-white' : ''}`}
          >
            Dashboard
          </button>
        </nav>

        {/* CTA / Avatar */}
        <div className="relative">
          {currentUser ? (
            <>
              <button
                onClick={() => setDropdownOpen((v) => !v)}
                className={`w-10 h-10 rounded-full bg-gradient-to-br ${currentUser.avatarColor} flex items-center justify-center font-bold text-sm text-white tracking-wider shadow-md hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              >
                {getInitials(currentUser.username)}
              </button>

              {dropdownOpen && (
                <>
                  {/* backdrop to close */}
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setDropdownOpen(false)}
                  />
                  <div className="absolute right-0 top-12 mt-2 w-56 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl py-2 z-50 animate-fade-in text-sm">
                    <div className="px-4 py-2.5 border-b border-slate-800">
                      <p className="font-semibold text-white truncate">{currentUser.username}</p>
                      <p className="text-xs text-slate-400 truncate">{currentUser.email}</p>
                    </div>
                    <button
                      onClick={() => { onNavigate('profile'); setDropdownOpen(false); }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-800 text-slate-300 hover:text-white flex items-center gap-2"
                    >
                      <User className="w-4 h-4 text-indigo-400" />
                      My Profile
                    </button>
                    <button
                      onClick={() => { onSignOut(); setDropdownOpen(false); }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-800 text-rose-400 hover:text-rose-300 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </>
          ) : (
            <Button
              onClick={() => onNavigate('auth', 'signin')}
              className="bg-gradient-to-br from-purple-600 to-indigo-500 hover:from-purple-700 hover:to-indigo-600 text-white rounded-xl px-5 py-2 text-sm font-semibold shadow-lg shadow-indigo-500/20"
            >
              Get Started
            </Button>
          )}
        </div>

      </div>
    </header>
  );
}
