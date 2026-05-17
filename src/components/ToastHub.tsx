import { AlertCircle, CheckCircle, ShieldCheck } from 'lucide-react';
import type { ToastMessage } from '@/types/app';

interface ToastHubProps {
  toasts: ToastMessage[];
}

export function ToastHub({ toasts }: ToastHubProps) {
  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`p-4 rounded-xl shadow-2xl flex items-start gap-3 border animate-fade-in pointer-events-auto ${
            toast.type === 'success'
              ? 'bg-slate-900 border-emerald-500/30 text-emerald-400'
              : toast.type === 'error'
              ? 'bg-slate-900 border-rose-500/30 text-rose-400'
              : 'bg-slate-900 border-indigo-500/30 text-indigo-400'
          }`}
        >
          {toast.type === 'success' && <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />}
          {toast.type === 'error' && <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />}
          {toast.type === 'info' && <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />}
          <p className="text-sm font-medium">{toast.text}</p>
        </div>
      ))}
    </div>
  );
}
