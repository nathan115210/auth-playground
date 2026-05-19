import { ArrowRight, UserCheck, Shield, Zap, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Chapter } from '@/components/home/Chapter';
import { cn } from '@/lib/utils';
import type { Page, AuthMode } from '@/types/app';
import type { UserProfile } from '@/types/auth';

interface HomePageProps {
  currentUser: UserProfile | null;
  onNavigate: (page: Page, authMode?: AuthMode) => void;
}

export function HomePage({ currentUser, onNavigate }: HomePageProps) {
  return (
    <div className="relative">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/5 rounded-full blur-[100px]" />
      </div>

      {/* Chapter 1: The Entry */}
      <Chapter id="entry" className="pt-32" initialInView={true}>
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs mb-8">
            <span className="bg-indigo-500 text-white font-extrabold px-2 py-0.5 rounded-full text-[10px] tracking-wider uppercase">NEW</span>
            Unlocking Next-Gen Identity Workflows
          </div>

          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white mb-8 leading-tight">
            The Secure Way to <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              Access the Future
            </span>
          </h1>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <Button
              onClick={() => onNavigate(currentUser ? 'profile' : 'auth', 'signin')}
              className="px-10 py-6 h-auto bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-bold rounded-2xl shadow-2xl shadow-indigo-500/20 flex items-center gap-3 group"
            >
              {currentUser ? 'Enter Dashboard' : 'Sign In Now'}
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </Chapter>

      {/* Chapter 2: The Identity */}
      <Chapter id="identity" className="bg-slate-950/50">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">Built for Modern Teams</h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Experience identity management that moves at the speed of your product. 
              Real-time validation, dynamic route protection, and seamless profile transitions.
            </p>
            <div className="space-y-4">
              {[
                { icon: Shield, text: 'Hardened Security Standards', color: 'text-indigo-400' },
                { icon: Zap, text: 'Instant Feedback & Validations', color: 'text-emerald-400' },
                { icon: Lock, text: 'Role-Based Access Control', color: 'text-purple-400' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={cn("p-2 rounded-lg bg-slate-900 border border-slate-800", item.color)}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-slate-200 font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-slate-800 rounded-3xl p-8 relative overflow-hidden aspect-square flex items-center justify-center">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.2)_0%,transparent_70%)]" />
             <div className="w-32 h-32 bg-indigo-500 rounded-full blur-[40px] animate-pulse" />
             <UserCheck className="w-24 h-24 text-white relative z-10" />
          </div>
        </div>
      </Chapter>

      {/* Chapter 3: The Control */}
      <Chapter id="control">
        <div className="bg-indigo-950/30 border border-indigo-500/20 rounded-[3rem] p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Lock className="w-48 h-48" />
          </div>
          
          <h2 className="text-4xl font-bold text-white mb-4">Step Inside the Flow</h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
            Test the system directly with our interactive sandbox credentials. 
            No setup required, just pure exploration.
          </p>

          <div className="inline-flex flex-col sm:flex-row gap-6 p-6 bg-slate-950/80 rounded-2xl border border-slate-800 backdrop-blur-sm mb-12">
            <div className="text-left">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-1">Email Address</span>
              <code className="text-indigo-400 font-mono text-lg">demo@example.com</code>
            </div>
            <div className="w-px h-12 bg-slate-800 hidden sm:block" />
            <div className="text-left">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-1">Password</span>
              <code className="text-indigo-400 font-mono text-lg">password123</code>
            </div>
          </div>

          <div>
            <Button
              onClick={() => onNavigate('auth', 'signin')}
              className="bg-white text-slate-950 hover:bg-slate-200 px-12 py-6 h-auto text-xl font-black rounded-2xl transition-transform hover:scale-105 active:scale-95"
            >
              Get Started for Free
            </Button>
          </div>
        </div>
      </Chapter>

      <div className="h-20" />
    </div>
  );
}
