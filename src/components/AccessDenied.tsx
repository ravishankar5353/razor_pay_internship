'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldAlert, ArrowLeft, Lock, Key } from 'lucide-react';

export function AccessDenied({
  requiredRole = 'admin',
}: {
  requiredRole?: 'admin' | 'customer';
}) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6 text-slate-100">
      <div className="max-w-md w-full rounded-3xl border border-rose-500/30 bg-slate-950/90 p-8 text-center space-y-6 shadow-2xl shadow-rose-500/10">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
          <ShieldAlert className="h-8 w-8" />
        </div>

        <div className="space-y-2">
          <span className="rounded-full bg-rose-500/20 px-3 py-1 text-xs font-extrabold text-rose-400 border border-rose-500/30 font-mono">
            SECURITY POLICY GATE
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight uppercase">
            ACCESS DENIED
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            You do not have the required <strong>{requiredRole.toUpperCase()}</strong> permissions to access this command center surface.
          </p>
        </div>

        <div className="pt-2 flex flex-col gap-3">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-blue-600/25 hover:from-blue-500 hover:to-indigo-500 transition-all font-mono"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>RETURN HOME</span>
          </Link>

          {requiredRole === 'admin' && (
            <Link
              href="/login/admin"
              className="flex items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-amber-950/30 py-2.5 text-xs font-bold text-amber-300 hover:bg-amber-950/50 transition-all font-mono"
            >
              <Key className="h-3.5 w-3.5" />
              <span>SIGN IN AS ADMIN</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
