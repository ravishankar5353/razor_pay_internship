'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Bot, Mail, Lock, ArrowRight, Sparkles, CheckCircle2, UserCheck } from 'lucide-react';
import { useApp } from '@/lib/store';

export default function UserLoginPage() {
  const router = useRouter();
  const { loginCustomer, showToast } = useApp();

  const [email, setEmail] = useState('aarav.sharma@example.com');
  const [password, setPassword] = useState('customer123');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showToast('Please enter both email and password.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      loginCustomer(email, password);
      setIsLoading(false);
      router.push('/store');
    }, 600);
  };

  const handleDemoCustomerLogin = () => {
    setEmail('aarav.sharma@example.com');
    setPassword('customer123');
    setIsLoading(true);
    setTimeout(() => {
      loginCustomer('aarav.sharma@example.com', 'customer123');
      setIsLoading(false);
      router.push('/store');
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md space-y-6">
        {/* Logo and Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-xl shadow-blue-500/25 mb-2">
            <Bot className="h-6 w-6" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            User Login
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Sign in to access your AI Store, Smart Baskets, and Customer Twin.
          </p>
        </div>

        {/* Login Form Box */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8 space-y-6 shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5 text-xs">
              <label className="font-bold text-slate-300">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <label className="font-bold text-slate-300">Password</label>
                <button
                  type="button"
                  onClick={() => showToast('Password reset link sent to demo email.')}
                  className="text-[11px] text-blue-400 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Submit Button: [ LOGIN ] */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 transition-all font-mono"
            >
              <span>{isLoading ? 'Signing in...' : 'LOGIN'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Quick 1-Click Demo Fill */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleDemoCustomerLogin}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-blue-500/30 bg-blue-950/20 py-2.5 text-xs font-bold text-blue-400 hover:bg-blue-950/40 transition-all font-mono"
            >
              <UserCheck className="h-3.5 w-3.5" />
              <span>1-Click Demo Customer Sign In</span>
            </button>
          </div>

          <div className="relative my-4 flex items-center justify-center">
            <div className="w-full border-t border-slate-800" />
            <span className="absolute bg-slate-900 px-3 text-[10px] uppercase tracking-wider text-slate-500">
              New Customer?
            </span>
          </div>

          {/* Create Account Link: [ CREATE ACCOUNT ] */}
          <Link
            href="/signup"
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 py-2.5 text-xs sm:text-sm font-bold text-slate-200 hover:bg-slate-700 hover:text-white transition-all font-mono"
          >
            <span>CREATE ACCOUNT</span>
          </Link>
        </div>

        {/* Admin Login Alternative */}
        <div className="text-center text-xs text-slate-500">
          Are you a store administrator?{' '}
          <Link href="/login/admin" className="text-amber-400 hover:underline font-bold">
            Admin Login →
          </Link>
        </div>
      </div>
    </div>
  );
}
