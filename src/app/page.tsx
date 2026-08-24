'use client';

import React from 'react';
import Link from 'next/link';
import {
  Brain,
  ShoppingBag,
  Bot,
  Cpu,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Handshake,
  Sliders,
  Scale,
  Zap,
  Activity,
  CheckCircle2,
  Lock,
  Layers,
} from 'lucide-react';
import { useApp } from '@/lib/store';

export default function HomePage() {
  const { kpis, setIsDemoMode } = useApp();

  const architectureStages = [
    { title: 'AI Buyer', role: 'Conversational & Multimodal intent capture', icon: Bot, color: 'from-blue-600 to-indigo-600' },
    { title: 'Commerce Orchestrator', role: 'Task planning & agent dispatch', icon: Cpu, color: 'from-indigo-600 to-purple-600' },
    { title: 'AI Agents', role: '18 Specialized multi-agent reasoning models', icon: Brain, color: 'from-purple-600 to-pink-600' },
    { title: 'Policy Engine', role: 'Real-time spend & margin limits', icon: ShieldCheck, color: 'from-pink-600 to-rose-600' },
    { title: 'Commerce', role: 'Governed Razorpay checkout & settlement', icon: ShoppingBag, color: 'from-rose-600 to-amber-600' },
    { title: 'Revenue Intelligence', role: 'Autonomous revenue loop & simulation', icon: TrendingUp, color: 'from-amber-600 to-emerald-600' },
  ];

  const corePillars = [
    {
      title: 'AI Store & Hero AI Buyer',
      desc: '100+ agent-readable catalog products with semantic vector search, dynamic bundle negotiation, and multimodal voice & vision input.',
      href: '/store',
      icon: ShoppingBag,
      tag: 'Customer Experience',
    },
    {
      title: 'Merchant Brain & Natural Language OS',
      desc: 'Autonomous revenue intelligence, anomaly root-cause diagnosis, and 1-click campaign generation under strict margin policies.',
      href: '/merchant',
      icon: Brain,
      tag: 'Executive Intelligence',
    },
    {
      title: 'Agent Studio & Debate Arena',
      desc: 'Inspect 18 specialized AI agents with granular permissions, spending thresholds, live debate synthesis, and knowledge graphs.',
      href: '/agent-studio',
      icon: Cpu,
      tag: '18 Agents',
    },
    {
      title: 'Simulation Lab & Digital Twins',
      desc: 'Test campaigns against 10,000 synthetic buyer personas, tune price elasticity on the Revenue Twin, and simulate risk scenarios.',
      href: '/simulation-lab',
      icon: Sliders,
      tag: 'Predictive Modeling',
    },
    {
      title: 'Trust Center & Governance',
      desc: 'Cryptographic immutable AI decision ledger, approval queues, algorithmic fairness monitor, and self-healing fault recovery.',
      href: '/trust-center',
      icon: ShieldCheck,
      tag: 'Governance & Safety',
    },
    {
      title: 'Self-Healing Commerce',
      desc: 'Automated failure detection, payment timeout hot-failover, stockout rebalancing, and zero-downtime recovery loops.',
      href: '/trust-center?tab=healing',
      icon: Zap,
      tag: 'Zero Downtime',
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#090d16] text-slate-100 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[450px] bg-gradient-to-b from-blue-600/15 via-indigo-600/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-96 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-96 left-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-20 text-center">
        {/* Track Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-400 mb-8 shadow-sm shadow-blue-500/20">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Track 1 — AI Growth & Agentic Commerce</span>
          <span className="h-1 w-1 rounded-full bg-blue-400" />
          <span className="text-slate-300">2026 Autonomous OS</span>
        </div>

        {/* Hero Headline */}
        <h1 className="mx-auto max-w-5xl text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
          THE OPERATING SYSTEM FOR{' '}
          <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
            AI-NATIVE COMMERCE
          </span>
        </h1>

        {/* Subheadline */}
        <p className="mx-auto max-w-3xl text-lg sm:text-xl text-slate-300 mt-6 leading-relaxed">
          AI buyers discover. AI agents decide. Merchants grow. Every important action stays governed.
        </p>

        {/* Hero CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/store"
            className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-600/30 hover:from-blue-500 hover:to-purple-500 hover:scale-105 transition-all"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>ENTER AI STORE</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/merchant"
            className="flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-7 py-4 text-sm font-bold text-slate-200 hover:border-blue-500/50 hover:bg-slate-800/80 hover:text-white transition-all backdrop-blur-md"
          >
            <Brain className="h-4 w-4 text-blue-400" />
            <span>OPEN MERCHANT BRAIN</span>
          </Link>

          <button
            onClick={() => setIsDemoMode(true)}
            className="flex items-center gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-6 py-4 text-sm font-bold text-amber-400 hover:bg-amber-500/20 transition-all shadow-lg shadow-amber-500/10"
          >
            <Sparkles className="h-4 w-4" />
            <span>START HACKATHON TOUR</span>
          </button>
        </div>

        {/* Real-time KPI Preview Bar */}
        <div className="mt-14 mx-auto max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 backdrop-blur-md text-left">
            <span className="text-xs text-slate-400 font-medium">Platform GMV</span>
            <div className="text-xl font-extrabold text-white mt-1">₹{(kpis.revenue / 1000).toFixed(1)}k</div>
            <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
              <TrendingUp className="h-3 w-3" /> +{kpis.revenueChangePercent}% velocity
            </span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 backdrop-blur-md text-left">
            <span className="text-xs text-slate-400 font-medium">AI-Generated Share</span>
            <div className="text-xl font-extrabold text-blue-400 mt-1">{kpis.aiGeneratedRevenuePercent}%</div>
            <span className="text-[11px] text-slate-400 font-medium mt-0.5">18 Active Agents</span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 backdrop-blur-md text-left">
            <span className="text-xs text-slate-400 font-medium">Conversion Rate</span>
            <div className="text-xl font-extrabold text-emerald-400 mt-1">{kpis.conversionRate}%</div>
            <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
              <TrendingUp className="h-3 w-3" /> +{kpis.conversionChangePercent}% vs benchmark
            </span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 backdrop-blur-md text-left">
            <span className="text-xs text-slate-400 font-medium">Decision Integrity</span>
            <div className="text-xl font-extrabold text-purple-400 mt-1">100%</div>
            <span className="text-[11px] text-slate-400 font-medium mt-0.5">Cryptographic Ledger</span>
          </div>
        </div>
      </section>

      {/* Architecture Flow Diagram Visualizer */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/80">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
            End-to-End Orchestration Architecture
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
            How Autonomous Commerce Executes
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-2xl mx-auto">
            From consumer natural language intent to dynamic multi-agent negotiation, policy verification, and autonomous revenue learning.
          </p>
        </div>

        {/* Visualizer Flow Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
          {architectureStages.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.title}
                className="relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-4 transition-all duration-300 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/10"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr ${stage.color} text-white shadow-md`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-[10px] text-slate-500 font-bold">0{idx + 1}</span>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white">{stage.title}</h3>
                  <p className="text-[11px] text-slate-400 mt-1 leading-snug">{stage.role}</p>
                </div>
                <div className="mt-3 flex items-center gap-1 text-[10px] text-emerald-400 font-medium pt-2 border-t border-slate-800/80">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>Governed & Active</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Six Primary Product Pillars */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/80">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            Core Modules
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
            Six Primary Product Surfaces
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {corePillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link
                key={pillar.title}
                href={pillar.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-slate-900/80 hover:shadow-xl hover:shadow-blue-500/10"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[10px] font-semibold text-slate-300 border border-slate-700">
                      {pillar.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-blue-400 group-hover:translate-x-1 transition-transform">
                  <span>Explore Surface</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Autonomous Revenue Loop Diagram */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/80 mb-12">
        <div className="rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-950 p-8 text-center relative overflow-hidden">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Autonomous Self-Reinforcing Growth
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
            The Autonomous Revenue Loop
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-2xl mx-auto">
            Customer Behavior → Opportunity Detection → Growth Agent → Recommended Action → Simulation → Approval → Action → Measurement → Learning Signal → Next Opportunity
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
            {[
              'Customer Behaviour', 'Opportunity Detection', 'Growth Agent',
              'Recommended Action', 'Simulation Lab', 'Governance Gate',
              'Action Execution', 'Measurement', 'Learning Signal', 'Next Opportunity'
            ].map((step, idx) => (
              <React.Fragment key={step}>
                <span className="rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-semibold text-slate-200 shadow-sm">
                  {step}
                </span>
                {idx < 9 && <ArrowRight className="h-3.5 w-3.5 text-blue-400 shrink-0" />}
              </React.Fragment>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              href="/merchant"
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-xs font-bold text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20"
            >
              <span>Inspect Live Revenue Loop</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
