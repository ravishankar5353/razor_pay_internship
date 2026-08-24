'use client';

import React from 'react';
import Image from 'next/image';
import {
  X,
  User,
  ShieldCheck,
  Award,
  TrendingUp,
  Activity,
  Heart,
  Zap,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import { useApp } from '@/lib/store';

interface CustomerTwinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CustomerTwinModal({ isOpen, onClose }: CustomerTwinModalProps) {
  const { currentCustomer, policy } = useApp();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-900/95 p-6 shadow-2xl shadow-blue-500/10 max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-blue-500/40">
              <Image
                src={currentCustomer.avatar}
                alt={currentCustomer.name}
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">{currentCustomer.name}</h3>
                <span className="rounded-full bg-blue-500/20 px-2 py-0.5 text-[10px] font-bold text-blue-400 border border-blue-500/30">
                  {currentCustomer.segment}
                </span>
                <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-400 border border-amber-500/30">
                  {currentCustomer.loyaltyTier} Tier
                </span>
              </div>
              <p className="text-xs text-slate-400">{currentCustomer.email} • ID: {currentCustomer.id}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Digital Twin Core Metrics */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
            <span className="text-[11px] text-slate-400">Total Lifetime Spend</span>
            <div className="text-sm font-bold text-white mt-0.5">₹{currentCustomer.totalSpend.toLocaleString()}</div>
            <span className="text-[10px] text-emerald-400 font-medium">{currentCustomer.purchaseHistoryCount} Orders</span>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
            <span className="text-[11px] text-slate-400">Average Order Value</span>
            <div className="text-sm font-bold text-white mt-0.5">₹{currentCustomer.averageOrderValue}</div>
            <span className="text-[10px] text-blue-400 font-medium">Cadence: ~{currentCustomer.purchaseFrequencyDays} days</span>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
            <span className="text-[11px] text-slate-400">Churn Probability</span>
            <div className="text-sm font-bold text-emerald-400 mt-0.5">{currentCustomer.churnProbability}%</div>
            <span className="text-[10px] text-slate-400 font-medium">Low Churn Risk</span>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
            <span className="text-[11px] text-slate-400">Next Purchase Est.</span>
            <div className="text-sm font-bold text-amber-400 mt-0.5">{currentCustomer.nextPurchasePredictionDays} Days</div>
            <span className="text-[10px] text-slate-400 font-medium">Replenishment Ready</span>
          </div>
        </div>

        {/* Category Affinity Breakdown */}
        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-blue-400" />
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Category Affinity Scores
              </h4>
            </div>
            <span className="text-[10px] text-slate-400">Behavioral Matrix Model</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {Object.entries(currentCustomer.categoryAffinity).map(([category, score]) => (
              <div key={category} className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-300">{category}</span>
                  <span className="font-mono font-bold text-blue-400">{score}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* NEXT-BEST-ACTION ENGINE */}
        <div className="mt-4 rounded-xl border border-blue-500/30 bg-gradient-to-r from-blue-950/40 via-indigo-950/40 to-slate-900 p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-400" />
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Next-Best-Action Engine
              </h4>
            </div>
            <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
              ACTION: BUY
            </span>
          </div>

          <p className="text-xs text-slate-200 leading-relaxed">
            <strong>Reason:</strong> Customer is 3 days from replenishment milestone for Organic Basmati Rice and A2 Cow Ghee. High category affinity (94%) justifies proactive bundle offer.
          </p>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-[11px]">
            <div>
              <span className="text-slate-400 block text-[10px]">Expected Impact</span>
              <span className="font-semibold text-white">+₹1,825 GMV</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">AI Confidence</span>
              <span className="font-semibold text-emerald-400">96.4%</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Risk Score</span>
              <span className="font-semibold text-blue-400">0.04 (Low)</span>
            </div>
          </div>
        </div>

        {/* WHY THIS WAS RECOMMENDED (Observable Reasons) */}
        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
            <HelpCircle className="h-4 w-4 text-purple-400" />
            <span>Why This Was Recommended</span>
          </div>
          <ul className="space-y-1.5 text-xs text-slate-300">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span>Prior purchases show 4 repeat orders of organic grain and ghee staples.</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span>Current monthly spend is ₹{currentCustomer.currentMonthSpend} out of ₹{currentCustomer.budgetMonthly} budget limit.</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span>Platinum loyalty status qualifies customer for 2x streak multipliers and instant ₹372 bundle discount.</span>
            </li>
          </ul>
        </div>

        {/* Footer */}
        <div className="mt-4 flex justify-end border-t border-slate-800 pt-3">
          <button
            onClick={onClose}
            className="rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-700 transition-colors"
          >
            Close Profile
          </button>
        </div>
      </div>
    </div>
  );
}
