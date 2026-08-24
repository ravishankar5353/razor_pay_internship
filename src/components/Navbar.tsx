'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Brain,
  ShoppingBag,
  Bot,
  Cpu,
  ShieldCheck,
  Sparkles,
  Search,
  ShoppingCart,
  Zap,
  Sliders,
  Terminal,
  LogOut,
  User,
  Package,
  FileText,
  DollarSign,
  Layers,
} from 'lucide-react';
import { useApp } from '@/lib/store';
import { CustomerTwinModal } from './CustomerTwinModal';
import { CartDrawer } from './CartDrawer';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    currentUser,
    logout,
    cart,
    currentCustomer,
    setIsCommandPaletteOpen,
    setIsDemoPanelOpen,
    setIsDemoMode,
    isDemoMode,
  } = useApp();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTwinModalOpen, setIsTwinModalOpen] = useState(false);

  // Dynamic Navigation Links based on authentication role
  const isCustomer = currentUser?.role === 'customer';
  const isAdmin = currentUser?.role === 'admin';

  let navLinks: { href: string; label: string; icon: any; badge?: string }[] = [];

  if (isAdmin) {
    navLinks = [
      { href: '/admin', label: 'Command Center', icon: Terminal, badge: 'Main OS' },
      { href: '/admin/agents', label: 'Agent Galaxy', icon: Cpu, badge: '18 Agents' },
      { href: '/admin/revenue', label: 'Revenue', icon: DollarSign },
      { href: '/admin/simulation', label: 'Simulation', icon: Sliders, badge: 'Twin' },
      { href: '/admin/trust', label: 'Trust Center', icon: ShieldCheck, badge: 'Gate' },
      { href: '/admin/audit', label: 'Audit Ledger', icon: FileText },
    ];
  } else if (isCustomer) {
    navLinks = [
      { href: '/store', label: 'AI Store', icon: ShoppingBag },
      { href: '/ai-buyer', label: 'AI Buyer', icon: Bot, badge: 'Hero' },
      { href: '/orders', label: 'Orders', icon: Package },
      { href: '/profile', label: 'Profile', icon: User },
    ];
  } else {
    // Public visitor navigation
    navLinks = [
      { href: '/', label: 'Home', icon: Brain },
      { href: '/store', label: 'AI Store', icon: ShoppingBag },
      { href: '/ai-buyer', label: 'AI Buyer', icon: Bot, badge: 'Hero' },
      { href: '/#features', label: 'Features', icon: Layers },
      { href: '/#how-it-works', label: 'How It Works', icon: Sparkles },
    ];
  }

  const totalCartItems = cart.items.reduce((acc, item) => acc + item.quantity, 0);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-2xl">
        {/* Top Mini Status Bar */}
        <div className="hidden md:flex items-center justify-between px-6 py-1 bg-slate-900/60 border-b border-slate-800/40 text-[10px] text-slate-400 font-mono">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              COMMERCE AI OS 2026 — 18 AUTONOMOUS AGENTS ACTIVE
            </span>
            <span className="text-slate-600">|</span>
            <span>POLICY ENGINE: ₹5,000 SPEND CAP</span>
            <span className="text-slate-600">|</span>
            <span className="text-blue-400 font-bold">Developed by Ravish 🚀</span>
          </div>
          <div className="flex items-center gap-4">
            {currentUser ? (
              <span className="text-emerald-400 font-semibold uppercase">
                Logged in as {currentUser.name} ({currentUser.role})
              </span>
            ) : (
              <span>VISITOR MODE</span>
            )}
            <span className="text-slate-600">|</span>
            <span>ZERO-DOWNTIME RESILIENCE: 100%</span>
          </div>
        </div>

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-500 p-0.5 shadow-lg shadow-blue-500/25 transition-transform group-hover:scale-105">
                <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950">
                  <Brain className="h-5 w-5 text-blue-400 animate-pulse-subtle" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold tracking-wider text-white text-base font-mono">
                    COMMERCE AI
                  </span>
                  <span className="rounded-md bg-blue-500/20 px-1.5 py-0.5 text-[10px] font-bold text-blue-400 border border-blue-500/40">
                    OS
                  </span>
                </div>
                <p className="text-[9px] text-slate-400 tracking-widest uppercase font-semibold">
                  Autonomous Multi-Agent Commerce
                </p>
              </div>
            </Link>
          </div>

          {/* Center Navigation Links (Role-Adaptive) */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30 shadow-sm shadow-blue-500/10'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className={`ml-0.5 rounded px-1.5 py-0.2 text-[9px] font-bold ${
                      isActive ? 'bg-blue-500/20 text-blue-300' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2.5">
            {/* Global Command Palette */}
            <button
              onClick={() => setIsCommandPaletteOpen(true)}
              className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/90 px-2.5 py-1.5 text-xs text-slate-400 hover:border-slate-700 hover:text-slate-200 transition-colors"
              title="Global Command Palette (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5 text-blue-400" />
              <kbd className="hidden sm:inline-block rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-mono text-slate-400">
                ⌘K
              </kbd>
            </button>

            {/* Shopping Cart Drawer Trigger (Always accessible to customer/visitor) */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex h-8 w-8 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-blue-500/50 hover:text-blue-400 transition-colors"
              title="Open Shopping Cart"
            >
              <ShoppingCart className="h-4 w-4" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white shadow-md shadow-blue-600/50">
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* Authentication Buttons if NOT logged in */}
            {!currentUser ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="rounded-xl border border-blue-500/40 bg-blue-600/10 px-3 py-1.5 text-xs font-bold text-blue-400 hover:bg-blue-600/20 transition-all font-mono"
                >
                  USER LOGIN
                </Link>
                <Link
                  href="/login/admin"
                  className="rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1.5 text-xs font-bold text-white shadow-md shadow-amber-500/20 hover:from-amber-400 hover:to-orange-400 transition-all font-mono"
                >
                  ADMIN LOGIN
                </Link>
              </div>
            ) : (
              /* User Profile & Logout if LOGGED IN */
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsTwinModalOpen(true)}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-xs text-slate-300 hover:border-blue-500/40 transition-colors"
                  title="Inspect Profile"
                >
                  <div className="h-5 w-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-[10px]">
                    {currentUser.name.charAt(0)}
                  </div>
                  <span className="hidden md:inline font-medium">{currentUser.name.split(' ')[0]}</span>
                  <span className="text-[10px] text-emerald-400 font-bold uppercase">
                    ({currentUser.role})
                  </span>
                </button>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-950/20 px-2.5 py-1.5 text-xs font-bold text-rose-400 hover:bg-rose-900/40 transition-colors font-mono"
                  title="Log out"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">LOGOUT</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="flex xl:hidden overflow-x-auto px-4 py-2 border-t border-slate-800/60 bg-slate-950/95 gap-2 scrollbar-none">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className="h-3 w-3" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </div>
      </header>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Customer Digital Twin Profile Modal */}
      <CustomerTwinModal isOpen={isTwinModalOpen} onClose={() => setIsTwinModalOpen(false)} />
    </>
  );
}
