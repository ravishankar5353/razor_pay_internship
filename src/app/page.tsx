'use client';

import React from 'react';
import Link from 'next/link';
import {
  Brain,
  Bot,
  Cpu,
  TrendingUp,
  Sliders,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Zap,
  CheckCircle2,
  Lock,
  Layers,
  Terminal,
} from 'lucide-react';
import { useApp } from '@/lib/store';

export default function HomePage() {
  const { isDemoMode, setIsDemoMode } = useApp();

  const corePillars = [
    {
      id: 'pillar-buyer',
      title: 'AI Buyer',
      subtitle: 'Multimodal Consumer Shopping Agent',
      description: 'Conversational natural language, speech-to-text, and visual computer vision with dynamic 12-stage multi-agent price bargaining.',
      icon: Bot,
      color: 'from-blue-600 to-indigo-600',
      badge: 'Consumer Hero',
      href: '/ai-buyer',
    },
    {
      id: 'pillar-multiagent',
      title: 'Multi-Agent Commerce',
      subtitle: '18 Specialized Logical Agents',
      description: 'Aura Shopping, VectorSearch, Dynamic Pricing, BargainBot, and Apex Growth agents operating autonomously in a unified network topology.',
      icon: Cpu,
      color: 'from-purple-600 to-pink-600',
      badge: 'Agent Galaxy',
      href: '/admin/agents',
    },
    {
      id: 'pillar-merchant',
      title: 'Merchant Brain',
      subtitle: 'Natural Language Merchant OS',
      description: 'Step-by-step autonomous revenue diagnosis: "Why did revenue drop?" → Root cause → Simulation → 1-Click Governed Campaign launch.',
      icon: Brain,
      color: 'from-emerald-600 to-teal-600',
      badge: 'Merchant Intelligence',
      href: '/admin/revenue',
    },
    {
      id: 'pillar-revenue',
      title: 'Revenue Intelligence',
      subtitle: 'Autonomous Revenue Loops',
      description: 'Real-time GMV velocity tracking, multi-touch attribution, churn prediction, and dynamic margin optimization across every transaction.',
      icon: TrendingUp,
      color: 'from-amber-500 to-orange-600',
      badge: 'Growth Engine',
      href: '/admin/revenue',
    },
    {
      id: 'pillar-simulation',
      title: 'Revenue Digital Twin',
      subtitle: '10k Synthetic Buyer Simulation',
      description: 'Monte Carlo elasticity modeling across 9 consumer cohorts before running real-world promotions, with direct approval dispatch.',
      icon: Sliders,
      color: 'from-cyan-600 to-blue-600',
      badge: 'Digital Twin',
      href: '/admin/simulation',
    },
    {
      id: 'pillar-trust',
      title: 'Trust & Governance OS',
      subtitle: 'Cryptographic Decision Ledger',
      description: 'Configurable spending caps (₹5,000 monthly limit), algorithmic fairness monitor, and zero-downtime 340ms self-healing resilience.',
      icon: ShieldCheck,
      color: 'from-teal-600 to-emerald-600',
      badge: 'Risk Gate',
      href: '/admin/trust',
    },
  ];

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 selection:bg-blue-500 selection:text-white">
      {/* Background Glows & Subtle Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.12)_0%,transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b08_1px,transparent_1px),linear-gradient(to_bottom,#1e293b08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-24">
        {/* HERO SECTION */}
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          {/* Creator Signature Tag */}
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-950/40 px-4 py-1.5 text-xs font-extrabold text-blue-300 shadow-lg shadow-blue-500/10 backdrop-blur-md">
            <Sparkles className="h-4 w-4 text-blue-400 animate-pulse" />
            <span>Developed by Ravish 🚀</span>
            <span className="text-slate-500">•</span>
            <span className="text-emerald-400 font-mono">Track 1: AI Growth & Agentic Commerce</span>
          </div>

          {/* Hero Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-mono uppercase">
              COMMERCE AI OS
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              &ldquo;The Operating System for AI-Native Commerce&rdquo;
            </p>
          </div>

          {/* Short Description */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            AI buyers discover. AI agents decide. Merchants grow. Every important action stays governed.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/store"
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-8 py-4 text-sm sm:text-base font-extrabold text-white shadow-xl shadow-blue-500/25 hover:scale-105 transition-all font-mono"
            >
              <span>START NOW 🚀</span>
              <ArrowRight className="h-5 w-5" />
            </Link>

            <Link
              href="/login/admin"
              className="flex items-center gap-2 rounded-2xl border border-amber-500/40 bg-slate-900/90 px-8 py-4 text-sm sm:text-base font-extrabold text-amber-400 shadow-xl shadow-amber-500/10 hover:bg-amber-500/10 hover:border-amber-500 transition-all font-mono"
            >
              <Terminal className="h-5 w-5 text-amber-400" />
              <span>ADMIN LOGIN</span>
            </Link>
          </div>

          {/* Live System Metric Ticker */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-8 max-w-3xl mx-auto text-xs font-mono">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3 text-center">
              <span className="text-slate-400 block text-[10px]">AUTONOMOUS AGENTS</span>
              <strong className="text-emerald-400 text-sm">18 Specialized</strong>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3 text-center">
              <span className="text-slate-400 block text-[10px]">DECISION INTEGRITY</span>
              <strong className="text-blue-400 text-sm">100% Audited</strong>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3 text-center">
              <span className="text-slate-400 block text-[10px]">SPENDING POLICY</span>
              <strong className="text-purple-400 text-sm">₹5,000 Cap</strong>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3 text-center">
              <span className="text-slate-400 block text-[10px]">SELF-HEALING FAILOVER</span>
              <strong className="text-amber-400 text-sm">340ms Recovery</strong>
            </div>
          </div>
        </div>

        {/* 6 CORE PILLARS SECTION */}
        <div id="features" className="space-y-8">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-400 font-mono">
              Enterprise Architecture
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Six Core Pillars of Autonomous Commerce
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Connecting customer shopping intent with autonomous merchant revenue intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {corePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Link
                  key={pillar.id}
                  href={pillar.href}
                  className="group rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8 space-y-4 hover:border-blue-500/40 hover:bg-slate-900/90 hover:shadow-2xl transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr ${pillar.color} text-white shadow-lg`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-slate-800 px-3 py-1 text-[10px] font-bold text-slate-300 font-mono">
                        {pillar.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-white group-hover:text-blue-400 transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs font-semibold text-blue-400">{pillar.subtitle}</p>
                    <p className="text-xs text-slate-300 leading-relaxed">{pillar.description}</p>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-bold text-blue-400 group-hover:translate-x-1 transition-transform pt-3 border-t border-slate-800">
                    <span>Explore Surface</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* HOW IT WORKS SECTION */}
        <div id="how-it-works" className="rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900/80 to-slate-950 p-8 sm:p-12 space-y-8">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-400 font-mono">
              Unified Flow
            </span>
            <h3 className="text-2xl font-extrabold text-white">
              How Autonomous Agent Commerce Works
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              From consumer voice/image query to cryptographic ledger settlement in 12 stages.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-slate-300">
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 space-y-2 text-center">
              <span className="text-blue-400 font-mono font-bold text-sm block">01. DISCOVER & BARGAIN</span>
              <p>Customer AI Buyer analyzes requirements, searches 100+ SKUs, and negotiates bundle discounts with Pricing Agents.</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 space-y-2 text-center">
              <span className="text-purple-400 font-mono font-bold text-sm block">02. GOVERN & AUDIT</span>
              <p>Policy Engine checks monthly spend limits, margin floors, and algorithmic fairness before cryptographic ledger execution.</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 space-y-2 text-center">
              <span className="text-emerald-400 font-mono font-bold text-sm block">03. GROW & SIMULATE</span>
              <p>Merchant Brain detects replenishment opportunities, runs 10,000 synthetic simulations, and triggers 1-click campaigns.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
