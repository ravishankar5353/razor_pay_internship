'use client';

import React from 'react';
import Link from 'next/link';
import { Brain, ShieldCheck, Sparkles, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/95 text-slate-400 text-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 text-white shadow-md">
                <Brain className="h-4 w-4" />
              </div>
              <span className="font-extrabold text-white text-base tracking-wider font-mono">
                COMMERCE AI OS
              </span>
            </div>
            <p className="text-slate-400 text-xs max-w-sm leading-relaxed">
              The Operating System for AI-Native Commerce. AI buyers discover. AI agents decide. Merchants grow. Every critical action stays governed.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 px-3 py-1 text-xs font-bold text-blue-400 border border-blue-500/30">
                Developed by Ravish 🚀
              </span>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] font-mono">
              Product
            </h4>
            <ul className="space-y-1.5">
              <li><Link href="/store" className="hover:text-blue-400 transition-colors">AI Store</Link></li>
              <li><Link href="/ai-buyer" className="hover:text-blue-400 transition-colors">AI Buyer</Link></li>
              <li><Link href="/admin/revenue" className="hover:text-blue-400 transition-colors">Merchant Brain</Link></li>
              <li><Link href="/admin/agents" className="hover:text-blue-400 transition-colors">Agent Galaxy</Link></li>
              <li><Link href="/admin/revenue" className="hover:text-blue-400 transition-colors">Revenue Intelligence</Link></li>
              <li><Link href="/admin/simulation" className="hover:text-blue-400 transition-colors">Simulation Lab</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] font-mono">
              Company
            </h4>
            <ul className="space-y-1.5">
              <li><Link href="/#about" className="hover:text-blue-400 transition-colors">About</Link></li>
              <li><Link href="/#features" className="hover:text-blue-400 transition-colors">Features</Link></li>
              <li><Link href="/#how-it-works" className="hover:text-blue-400 transition-colors">How It Works</Link></li>
              <li><Link href="/#contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Account Links */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] font-mono">
              Account
            </h4>
            <ul className="space-y-1.5">
              <li><Link href="/login" className="hover:text-blue-400 transition-colors">User Login</Link></li>
              <li><Link href="/signup" className="hover:text-blue-400 transition-colors">Create Account</Link></li>
              <li><Link href="/login/admin" className="text-amber-400 hover:text-amber-300 font-semibold transition-colors">Admin Login</Link></li>
              <li><Link href="/admin" className="hover:text-blue-400 transition-colors">Command Center</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © 2026 COMMERCE AI OS. <strong className="text-slate-300 font-medium">Developed by Ravish 🚀</strong>
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Security Center</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
