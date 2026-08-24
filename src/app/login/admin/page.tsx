'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Terminal, Lock, Mail, ArrowRight, Sparkles, Key } from 'lucide-react';
import { useApp } from '@/lib/store';

export default function AdminLoginPage() {
  const router = useRouter();
  const { loginAdmin, showToast } = useApp();

  const [adminEmail, setAdminEmail] = useState('admin@commerceai.os');
  const [password, setPassword] = useState('admin2026');
  const [isLoading, setIsLoading] = useState(false);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminEmail || !password) {
      showToast('Please enter admin credentials.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      loginAdmin(adminEmail, password);
      setIsLoading(false);
      router.push('/admin');
    }, 600);
  };

  const handleQuickDemoAdmin = () => {
    setAdminEmail('admin@commerceai.os');
    setPassword('admin2026');
    setIsLoading(true);
    setTimeout(() => {
      loginAdmin('admin@commerceai.os', 'admin2026');
      setIsLoading(false);
      router.push('/admin');
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white shadow-xl shadow-amber-500/25 mb-2">
            <Terminal className="h-6 w-6" />
          </div>
          <div className="flex items-center justify-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono uppercase">
              Admin Login
            </h1>
            <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-400 border border-amber-500/30 font-mono">
              ROOT ACCESS
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Sign in to the COMMERCE AI OS Merchant Command Center & Agent Galaxy.
          </p>
        </div>

        {/* Form Container */}
        <div className="rounded-3xl border border-amber-500/30 bg-slate-900/90 p-6 sm:p-8 space-y-6 shadow-2xl shadow-amber-500/10">
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div className="space-y-1.5 text-xs">
              <label className="font-bold text-slate-300 font-mono">Admin Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="admin@commerceai.os"
                  required
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none font-mono"
                />
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <label className="font-bold text-slate-300 font-mono">Master Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-amber-500/25 hover:from-amber-400 hover:to-orange-400 transition-all font-mono uppercase tracking-wider"
            >
              <span>{isLoading ? 'Verifying Credentials...' : 'ADMIN LOGIN'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Quick 1-Click Demo Fill */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleQuickDemoAdmin}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-amber-950/20 py-2.5 text-xs font-bold text-amber-400 hover:bg-amber-950/40 transition-all font-mono"
            >
              <Key className="h-3.5 w-3.5" />
              <span>1-Click Admin Sign In (Demo)</span>
            </button>
          </div>

          <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-800">
            Need customer shopping access?{' '}
            <Link href="/login" className="text-blue-400 hover:underline font-bold">
              User Login →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
