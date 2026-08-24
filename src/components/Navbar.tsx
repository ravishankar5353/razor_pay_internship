'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Brain,
  ShoppingBag,
  Bot,
  Cpu,
  ShieldCheck,
  Sparkles,
  Search,
  ShoppingCart,
  User,
  Sun,
  Moon,
  Zap,
  Sliders,
  Compass,
} from 'lucide-react';
import { useApp } from '@/lib/store';
import { CustomerTwinModal } from './CustomerTwinModal';
import { CartDrawer } from './CartDrawer';

export function Navbar() {
  const pathname = usePathname();
  const {
    cart,
    currentCustomer,
    isDarkMode,
    toggleDarkMode,
    setIsCommandPaletteOpen,
    setIsDemoPanelOpen,
    setIsDemoMode,
    isDemoMode,
  } = useApp();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTwinModalOpen, setIsTwinModalOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Overview', icon: Compass },
    { href: '/store', label: 'AI Store', icon: ShoppingBag },
    { href: '/ai-buyer', label: 'AI Buyer', icon: Bot, badge: 'Hero' },
    { href: '/merchant', label: 'Merchant Brain', icon: Brain },
    { href: '/agent-studio', label: 'Agent Studio', icon: Cpu, badge: '18 Agents' },
    { href: '/simulation-lab', label: 'Simulation Lab', icon: Sliders },
    { href: '/trust-center', label: 'Trust Center', icon: ShieldCheck, badge: 'Governance' },
  ];

  const totalCartItems = cart.items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-xl">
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
                  <span className="font-bold tracking-tight text-white text-base">COMMERCE AI</span>
                  <span className="rounded-md bg-blue-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-blue-400 border border-blue-500/30">
                    OS
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 tracking-wider uppercase font-medium">
                  Autonomous Multi-Agent Platform
                </p>
              </div>
            </Link>
          </div>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30 shadow-sm shadow-blue-500/10'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="ml-0.5 rounded-full bg-slate-800 px-1.5 py-0.2 text-[9px] font-semibold text-slate-300 border border-slate-700">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2">
            {/* Hackathon Tour CTA */}
            <button
              onClick={() => setIsDemoMode(!isDemoMode)}
              className={`hidden sm:flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                isDemoMode
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30 animate-pulse'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-500 hover:to-indigo-500 shadow-md shadow-blue-600/20'
              }`}
              title="Launch Guided 14-Step Hackathon Tour"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{isDemoMode ? 'Demo Tour Active' : 'Hackathon Tour'}</span>
            </button>

            {/* Command Palette Button */}
            <button
              onClick={() => setIsCommandPaletteOpen(true)}
              className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1.5 text-xs text-slate-400 hover:border-slate-700 hover:text-slate-200 transition-colors"
              title="Global Command Palette (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5" />
              <kbd className="hidden sm:inline-block rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-mono text-slate-400">
                ⌘K
              </kbd>
            </button>

            {/* Demo Control Panel Toggle */}
            <button
              onClick={() => setIsDemoPanelOpen(true)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-400 hover:border-amber-500/40 hover:text-amber-400 transition-colors"
              title="Demo Control Panel (Failure Injections)"
            >
              <Zap className="h-3.5 w-3.5" />
            </button>

            {/* Customer Digital Twin Profile Trigger */}
            <button
              onClick={() => setIsTwinModalOpen(true)}
              className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-xs text-slate-300 hover:border-blue-500/40 transition-colors"
              title="Inspect Customer Digital Twin"
            >
              <div className="h-5 w-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-[10px]">
                {currentCustomer.name.charAt(0)}
              </div>
              <span className="hidden md:inline font-medium">{currentCustomer.name.split(' ')[0]}</span>
              <span className="hidden lg:inline text-[10px] text-amber-400 font-semibold">({currentCustomer.loyaltyTier})</span>
            </button>

            {/* Shopping Cart Drawer Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-blue-500/50 hover:text-blue-400 transition-colors"
              title="Open Shopping Cart"
            >
              <ShoppingCart className="h-4 w-4" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white shadow-md shadow-blue-600/50">
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* Dark/Light Mode Switcher */}
            <button
              onClick={toggleDarkMode}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-amber-400 transition-colors"
              title="Toggle Theme"
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="flex lg:hidden overflow-x-auto px-4 py-2 border-t border-slate-800/60 bg-slate-950/95 gap-2 scrollbar-none">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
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

      {/* Customer Digital Twin Modal */}
      <CustomerTwinModal isOpen={isTwinModalOpen} onClose={() => setIsTwinModalOpen(false)} />
    </>
  );
}
