'use client';

import React, { useState } from 'react';
import {
  Zap,
  X,
  CreditCard,
  PackageX,
  ShieldBan,
  Clock,
  TrendingDown,
  Activity,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { useApp } from '@/lib/store';
import { useRouter } from 'next/navigation';

export function DemoControlPanel() {
  const router = useRouter();
  const {
    isDemoPanelOpen,
    setIsDemoPanelOpen,
    triggerSelfHealingFailure,
    showToast,
    updatePolicy,
    policy,
  } = useApp();

  const [activeTrigger, setActiveTrigger] = useState<string | null>(null);

  if (!isDemoPanelOpen) return null;

  const handleTrigger = async (
    name: string,
    action: () => Promise<void> | void
  ) => {
    setActiveTrigger(name);
    await action();
    setTimeout(() => setActiveTrigger(null), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-xl rounded-2xl border border-amber-500/30 bg-slate-900/95 p-6 shadow-2xl shadow-amber-500/10">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Demo Control Panel</h3>
                <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-400 border border-amber-500/30">
                  INTERNAL TESTING
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Trigger controlled simulated faults to demonstrate autonomous self-healing and policy governance.
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsDemoPanelOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Controls Grid */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[60vh] overflow-y-auto pr-1">
          {/* 1. Payment Failure */}
          <button
            onClick={() =>
              handleTrigger('payment', async () => {
                await triggerSelfHealingFailure('PAYMENT_GATEWAY_TIMEOUT');
                router.push('/trust-center?tab=healing');
              })
            }
            className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-left hover:border-red-500/40 hover:bg-red-500/5 transition-all group"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-400 group-hover:scale-105 transition-transform">
              <CreditCard className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-white">Payment Latency Drop</span>
                {activeTrigger === 'payment' && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Simulates UPI timeout → Payment Agent auto-failovers to Route #B in 340ms.
              </p>
            </div>
          </button>

          {/* 2. Inventory Shortage */}
          <button
            onClick={() =>
              handleTrigger('inventory', async () => {
                await triggerSelfHealingFailure('INVENTORY_STOCKOUT');
                router.push('/trust-center?tab=healing');
              })
            }
            className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-left hover:border-amber-500/40 hover:bg-amber-500/5 transition-all group"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 group-hover:scale-105 transition-transform">
              <PackageX className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-white">Inventory Stockout</span>
                {activeTrigger === 'inventory' && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Simulates depleted bakery stock → Auto-substitutes & dispatches Supplier PO.
              </p>
            </div>
          </button>

          {/* 3. Policy Rejection Brake */}
          <button
            onClick={() =>
              handleTrigger('policy', async () => {
                await triggerSelfHealingFailure('POLICY_OVER_BUDGET');
                router.push('/trust-center?tab=policy');
              })
            }
            className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-left hover:border-blue-500/40 hover:bg-blue-500/5 transition-all group"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 group-hover:scale-105 transition-transform">
              <ShieldBan className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-white">Policy Over-Budget</span>
                {activeTrigger === 'policy' && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Attempts spending beyond ₹5000 monthly cap → Compliance hard brake halts checkout.
              </p>
            </div>
          </button>

          {/* 4. AI Timeout & Fallback */}
          <button
            onClick={() =>
              handleTrigger('ai_timeout', async () => {
                await triggerSelfHealingFailure('AI_SERVICE_UNAVAILABLE');
                showToast('Cloud AI latency triggered → Switched to deterministic [DEMO FALLBACK]');
              })
            }
            className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-left hover:border-purple-500/40 hover:bg-purple-500/5 transition-all group"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400 group-hover:scale-105 transition-transform">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-white">AI Latency Timeout</span>
                {activeTrigger === 'ai_timeout' && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Forces LLM timeout → Activates deterministic offline ruleset gracefully.
              </p>
            </div>
          </button>

          {/* 5. Revenue Drop Anomaly */}
          <button
            onClick={() =>
              handleTrigger('revenue_drop', () => {
                router.push('/merchant');
                showToast('Triggered Revenue Drop query in Natural Language Merchant OS');
              })
            }
            className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-left hover:border-rose-500/40 hover:bg-rose-500/5 transition-all group"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 group-hover:scale-105 transition-transform">
              <TrendingDown className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-white">Revenue Drop Anomaly</span>
                {activeTrigger === 'revenue_drop' && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Navigates to Merchant OS for root-cause diagnosis ("Why did revenue drop?").
              </p>
            </div>
          </button>

          {/* 6. Demand Spike */}
          <button
            onClick={() =>
              handleTrigger('demand_spike', async () => {
                await triggerSelfHealingFailure('DEMAND_SPIKE_CONGESTION');
                router.push('/trust-center?tab=healing');
              })
            }
            className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-left hover:border-emerald-500/40 hover:bg-emerald-500/5 transition-all group"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:scale-105 transition-transform">
              <Activity className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-white">10x Traffic Spike</span>
                {activeTrigger === 'demand_spike' && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Simulates 10,000 synthetic shopping agents hitting queue → Auto-caches & balances.
              </p>
            </div>
          </button>
        </div>

        {/* Footer info */}
        <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3 text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
            <span>All demo injections are strictly recorded in the AI Decision Ledger.</span>
          </div>
          <button
            onClick={() => {
              showToast('Demo state reset to default parameters');
              setIsDemoPanelOpen(false);
            }}
            className="flex items-center gap-1 text-slate-400 hover:text-white"
          >
            <RefreshCw className="h-3 w-3" />
            <span>Reset Demo</span>
          </button>
        </div>
      </div>
    </div>
  );
}
