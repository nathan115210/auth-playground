import { ArrowRight, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Page, AuthMode } from '@/types/app';
import type { UserProfile } from '@/types/auth';

interface HomePageProps {
  currentUser: UserProfile | null;
  onNavigate: (page: Page, authMode?: AuthMode) => void;
}

export function HomePage({ currentUser, onNavigate }: HomePageProps) {
  return (
    <div className="animate-fade-in">

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-20 pb-24 md:pt-32 md:pb-36 flex flex-col items-center text-center">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs mb-8">
            <span className="bg-indigo-500 text-white font-extrabold px-2 py-0.5 rounded-full text-[10px] tracking-wider uppercase">NEW</span>
            Deploy Next-Gen Secure Authentication Workflows
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Seamless Security for <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              Modern Frontend Apps
            </span>
          </h1>

          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            A beautifully structured identity workflow built with React, TypeScript, and Tailwind CSS.
            Fast mock authentication, user roles, real-time validations, and profile editing — ready to test instantly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {currentUser ? (
              <Button
                onClick={() => onNavigate('profile')}
                className="px-8 py-4 h-auto bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 flex items-center gap-2 group"
              >
                Enter Dashboard
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            ) : (
              <>
                <Button
                  onClick={() => onNavigate('auth', 'signin')}
                  className="px-8 py-4 h-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 flex items-center gap-2 group"
                >
                  Sign In Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => onNavigate('auth', 'signup')}
                  className="px-8 py-4 h-auto bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-800 font-semibold rounded-xl hover:text-white"
                >
                  Create Free Account
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Sandbox info */}
      <section className="px-6 py-4 max-w-4xl mx-auto">
        <div className="bg-indigo-950/40 border border-indigo-500/20 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 shadow-xl">
          <div className="bg-indigo-500/10 p-4 rounded-xl text-indigo-400 shrink-0">
            <UserCheck className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <h3 className="text-white font-bold text-lg mb-1">Interactive Sandbox Mode</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Test sign-in directly using pre-registered users. Try dynamic route protection and full layout adaptation.
            </p>
            <div className="flex flex-wrap gap-4 mt-3">
              <span className="text-xs bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 text-slate-300">
                Login: <strong className="text-indigo-400">demo@example.com</strong>
              </span>
              <span className="text-xs bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 text-slate-300">
                Password: <strong className="text-indigo-400">password123</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
