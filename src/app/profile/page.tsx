'use client';

import React from 'react';
import Image from 'next/image';
import { User, Award, ShieldCheck, Heart, Sparkles, TrendingUp, DollarSign } from 'lucide-react';
import { useApp } from '@/lib/store';

export default function CustomerProfilePage() {
  const { currentCustomer, currentUser, policy } = useApp();

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Profile Card */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-slate-800 pb-6">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 rounded-2xl overflow-hidden border-2 border-blue-500/40 bg-slate-950">
                <Image
                  src={currentCustomer.avatar}
                  alt={currentCustomer.name}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-extrabold text-white">
                    {currentUser?.name || currentCustomer.name}
                  </h1>
                  <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-xs font-bold text-amber-400 border border-amber-500/30">
                    {currentCustomer.loyaltyTier}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  ID: {currentCustomer.id} • {currentUser?.email || currentCustomer.email}
                </p>
              </div>
            </div>

            <div className="text-right font-mono">
              <span className="text-[10px] text-slate-400 uppercase block">Loyalty Points</span>
              <div className="text-2xl font-extrabold text-amber-400">
                {currentCustomer.loyaltyPoints} PTS
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
              <span className="text-slate-400 block text-[10px] uppercase font-mono">Monthly Budget</span>
              <div className="text-lg font-bold text-white font-mono mt-0.5">
                ₹{currentCustomer.budgetMonthly.toLocaleString()}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
              <span className="text-slate-400 block text-[10px] uppercase font-mono">Current Spend</span>
              <div className="text-lg font-bold text-blue-400 font-mono mt-0.5">
                ₹{currentCustomer.currentMonthSpend.toLocaleString()}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
              <span className="text-slate-400 block text-[10px] uppercase font-mono">Average Order</span>
              <div className="text-lg font-bold text-emerald-400 font-mono mt-0.5">
                ₹{currentCustomer.averageOrderValue}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
              <span className="text-slate-400 block text-[10px] uppercase font-mono">Policy Spend Gate</span>
              <div className="text-lg font-bold text-purple-400 font-mono mt-0.5">
                ₹{policy.monthlyAISpendLimit} Cap
              </div>
            </div>
          </div>

          {/* Category Affinities */}
          <div className="space-y-3 pt-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block font-mono">
              AI Category Affinity Radar
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              {Object.entries(currentCustomer.categoryAffinity).map(([cat, score]) => (
                <div key={cat} className="rounded-xl border border-slate-800 bg-slate-950 p-3 space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-semibold text-white">{cat}</span>
                    <span className="font-mono text-blue-400">{Math.round(score * 100)}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${score * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
