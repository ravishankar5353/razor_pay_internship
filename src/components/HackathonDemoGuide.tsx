'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  X,
  Play,
  CheckCircle2,
  ExternalLink,
  Bot,
  Brain,
  Cpu,
  Sliders,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useApp } from '@/lib/store';

export function HackathonDemoGuide() {
  const router = useRouter();
  const {
    isDemoMode,
    setIsDemoMode,
    demoStep,
    setDemoStep,
    showToast,
    triggerSelfHealingFailure,
  } = useApp();

  if (!isDemoMode) return null;

  const demoSteps = [
    {
      step: 1,
      title: '1. Customer Enters AI Store',
      description: 'Customer opens the AI Store with 100+ agent-readable catalog products across 6 major categories with rich margins & affinities.',
      targetUrl: '/store',
      surface: 'AI Store',
      icon: Bot,
      actionText: 'Browse Catalog',
    },
    {
      step: 2,
      title: '2. AI Buyer Receives Natural-Language Request',
      description: 'Customer types: "I need groceries for a family of four under ₹2500" into the Multimodal AI Buyer.',
      targetUrl: '/ai-buyer',
      surface: 'AI Buyer',
      icon: Bot,
      actionText: 'Open AI Shopping Agent',
    },
    {
      step: 3,
      title: '3. Vector Search & Ranking Pipeline',
      description: 'Search & Product Intelligence Agents rank organic staples by margin contribution, health scores, and customer segment affinity.',
      targetUrl: '/ai-buyer',
      surface: 'AI Buyer',
      icon: Cpu,
      actionText: 'View Pipeline Steps',
    },
    {
      step: 4,
      title: '4. Dynamic Multi-Agent Negotiation',
      description: 'Customer AI requests ₹1800 budget. Pricing & Negotiation Agents counteroffer ₹1825 (saving ₹372 while preserving 21.8% floor margin).',
      targetUrl: '/ai-buyer?tab=negotiate',
      surface: 'Negotiation Arena',
      icon: Zap,
      actionText: 'Inspect Negotiation',
    },
    {
      step: 5,
      title: '5. Policy Engine & Spending Verification',
      description: 'Compliance Agent checks transaction: ₹1825 spent out of ₹5000 monthly cap (₹3175 remaining). Verified within policy limit.',
      targetUrl: '/trust-center?tab=policy',
      surface: 'Trust Center',
      icon: ShieldCheck,
      actionText: 'Check Spending Rules',
    },
    {
      step: 6,
      title: '6. Governed Demo Checkout',
      description: 'Customer executes 1-click Razorpay UPI checkout. Payment Agent issues cryptographic token and updates wallet.',
      targetUrl: '/store',
      surface: 'AI Store',
      icon: Bot,
      actionText: 'Simulate Order Checkout',
    },
    {
      step: 7,
      title: '7. Customer Digital Twin Updated',
      description: 'Order event flows directly into Aarav Sharma’s Digital Twin: Total spend reaches ₹44,625 and +182 loyalty points awarded.',
      targetUrl: '/store',
      surface: 'Customer Profile',
      icon: Bot,
      actionText: 'View Digital Twin',
    },
    {
      step: 8,
      title: '8. Merchant Brain Receives Event',
      description: 'Merchant dashboard updates real-time GMV velocity, order counters, and AI-generated revenue share (+43.8%).',
      targetUrl: '/merchant',
      surface: 'Merchant Brain',
      icon: Brain,
      actionText: 'Open Merchant Brain',
    },
    {
      step: 9,
      title: '9. Revenue Agent Detects Opportunity',
      description: 'AI detects 142 health-conscious customers approaching 14-day replenishment cycle (+₹1,85,000 GMV opportunity).',
      targetUrl: '/merchant#insights',
      surface: 'Merchant Brain',
      icon: Brain,
      actionText: 'Inspect AI Insights',
    },
    {
      step: 10,
      title: '10. Multi-Agent Debate Arena',
      description: 'Growth, Pricing, Retention, and Supply Chain Agents argue competing campaign proposals. Orchestrator synthesizes optimal strategy.',
      targetUrl: '/agent-studio?tab=debate',
      surface: 'Agent Studio',
      icon: Cpu,
      actionText: 'Watch Agent Debate',
    },
    {
      step: 11,
      title: '11. AI Campaign Orchestrator Generates Campaign',
      description: 'Autonomous Campaign Agent drafts "Monsoon Immunity & Healthy Breakfast Surge" with 20% bundle discount and target copy.',
      targetUrl: '/merchant#campaigns',
      surface: 'Merchant Brain',
      icon: Brain,
      actionText: 'View Generated Campaign',
    },
    {
      step: 12,
      title: '12. Revenue Digital Twin & 10k Synthetic Customers',
      description: 'Simulate campaign performance across 10,000 synthetic buyer personas (+21.4% conversion, ₹2,85,000 projected GMV).',
      targetUrl: '/simulation-lab?tab=synthetic-customers',
      surface: 'Simulation Lab',
      icon: Sliders,
      actionText: 'Run Synthetic Simulation',
    },
    {
      step: 13,
      title: '13. Merchant Approves & Launches Campaign',
      description: 'Merchant reviews risk analysis in the Approval Queue and clicks 1-click Approve. Campaign goes live under policy limits.',
      targetUrl: '/trust-center?tab=approvals',
      surface: 'Trust Center',
      icon: ShieldCheck,
      actionText: 'Review Approval Queue',
    },
    {
      step: 14,
      title: '14. Self-Healing Failure Recovery',
      description: 'System simulates payment gateway timeout; Self-Healing engine detects latency and completes 340ms zero-downtime hot-failover.',
      targetUrl: '/trust-center?tab=healing',
      surface: 'Self-Healing Engine',
      icon: ShieldCheck,
      actionText: 'Test Failure Recovery',
    },
  ];

  const current = demoSteps[demoStep - 1] || demoSteps[0];
  const Icon = current.icon;

  const goToStep = (stepNum: number) => {
    const nextStep = Math.max(1, Math.min(demoSteps.length, stepNum));
    setDemoStep(nextStep);
    const stepObj = demoSteps[nextStep - 1];
    router.push(stepObj.targetUrl);
    showToast(`Hackathon Tour: Step ${nextStep} of ${demoSteps.length} - ${stepObj.surface}`);
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-2xl">
      <div className="rounded-2xl border border-amber-500/40 bg-slate-950/95 p-4 shadow-2xl shadow-amber-500/20 backdrop-blur-xl animate-in slide-in-from-bottom-6">
        {/* Progress Bar & Header */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-[10px]">
              {demoStep}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Hackathon Judge Tour
              </span>
              <span className="text-[10px] text-amber-400 font-semibold">
                ({demoStep}/{demoSteps.length})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-300">
              Surface: {current.surface}
            </span>
            <button
              onClick={() => setIsDemoMode(false)}
              className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800"
              title="Close Tour"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Step Body */}
        <div className="py-3 flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-400 border border-blue-500/20">
            <Icon className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h4 className="text-xs font-bold text-white">{current.title}</h4>
            <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
              {current.description}
            </p>
          </div>
        </div>

        {/* Navigation & Action Controls */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
          <button
            onClick={() => goToStep(demoStep - 1)}
            disabled={demoStep === 1}
            className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Prev</span>
          </button>

          {/* Direct Step Action Button */}
          <button
            onClick={() => {
              router.push(current.targetUrl);
              if (demoStep === 14) {
                triggerSelfHealingFailure('PAYMENT_GATEWAY_TIMEOUT');
              }
            }}
            className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500 shadow-md shadow-blue-600/20 transition-all"
          >
            <span>{current.actionText}</span>
            <ExternalLink className="h-3 w-3" />
          </button>

          <button
            onClick={() => {
              if (demoStep < demoSteps.length) {
                goToStep(demoStep + 1);
              } else {
                showToast('🎉 Hackathon demo walkthrough complete!');
                setIsDemoMode(false);
              }
            }}
            className="flex items-center gap-1 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1.5 text-xs font-bold text-white hover:from-amber-400 hover:to-orange-400 shadow-md shadow-amber-500/25 transition-all"
          >
            <span>{demoStep === demoSteps.length ? 'Finish Tour' : 'Next Step'}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
