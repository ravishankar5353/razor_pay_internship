'use client';

import React, { useState } from 'react';
import {
  Brain,
  Bot,
  Search,
  PackageSearch,
  TrendingUp,
  Handshake,
  Rocket,
  DollarSign,
  Megaphone,
  HeartHandshake,
  Crown,
  Truck,
  CreditCard,
  ShieldAlert,
  FileCheck,
  Scale,
  Cpu,
  Radio,
  X,
  CheckCircle2,
  Zap,
  Activity,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '@/lib/store';
import { AIAgent } from '@/types';

export function AgentGalaxy() {
  const { agents, updateAgentStatus, showToast } = useApp();
  const [selectedAgent, setSelectedAgent] = useState<AIAgent | null>(agents[0]);

  // Primary 14 orbital nodes around the Orchestrator
  const galaxyAgents = [
    { role: 'Shopping Agent', label: 'AI BUYER', icon: Bot, color: '#3b82f6', angle: 0 },
    { role: 'Search Agent', label: 'SEARCH', icon: Search, color: '#06b6d4', angle: 25.7 },
    { role: 'Product Intelligence Agent', label: 'PRODUCT', icon: PackageSearch, color: '#10b981', angle: 51.4 },
    { role: 'Pricing Agent', label: 'PRICING', icon: TrendingUp, color: '#84cc16', angle: 77.1 },
    { role: 'Negotiation Agent', label: 'NEGOTIATION', icon: Handshake, color: '#eab308', angle: 102.8 },
    { role: 'Growth Agent', label: 'GROWTH', icon: Rocket, color: '#f97316', angle: 128.5 },
    { role: 'Revenue Agent', label: 'REVENUE', icon: DollarSign, color: '#ef4444', angle: 154.2 },
    { role: 'Campaign Agent', label: 'CAMPAIGN', icon: Megaphone, color: '#ec4899', angle: 180 },
    { role: 'Retention Agent', label: 'RETENTION', icon: HeartHandshake, color: '#d946ef', angle: 205.7 },
    { role: 'Loyalty Agent', label: 'LOYALTY', icon: Crown, color: '#a855f7', angle: 231.4 },
    { role: 'Supply Chain Agent', label: 'SUPPLY', icon: Truck, color: '#8b5cf6', angle: 257.1 },
    { role: 'Risk Agent', label: 'RISK', icon: ShieldAlert, color: '#6366f1', angle: 282.8 },
    { role: 'Simulation Agent', label: 'SIMULATION', icon: Cpu, color: '#3b82f6', angle: 308.5 },
    { role: 'Compliance Agent', label: 'POLICY', icon: FileCheck, color: '#14b8a6', angle: 334.2 },
  ];

  return (
    <div className="relative rounded-3xl border border-slate-800 bg-slate-950/90 p-6 md:p-8 overflow-hidden shadow-2xl">
      {/* Background Radial Canvas & Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.08)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b10_1px,transparent_1px),linear-gradient(to_bottom,#1e293b10_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4 mb-6 z-10 relative">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/30">
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-extrabold text-white tracking-wide font-mono uppercase">
                Agent Galaxy Network
              </h2>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                14 ORBITAL NODES
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Interactive visual topology. Click any agent node to inspect permissions, spending limits, and live telemetry.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            14 Active
          </span>
          <span>•</span>
          <span>Orchestrator: NEXUS v2.4</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Galaxy Radial Visualization (Left / Center) */}
        <div className="lg:col-span-8 flex items-center justify-center py-6 min-h-[480px]">
          <div className="relative w-[340px] sm:w-[420px] md:w-[460px] h-[340px] sm:h-[420px] md:h-[460px] flex items-center justify-center">
            {/* Concentric Orbit Rings */}
            <div className="absolute inset-0 rounded-full border border-blue-500/15 animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-8 rounded-full border border-dashed border-indigo-500/20 animate-[spin_40s_linear_infinite_reverse]" />
            <div className="absolute inset-20 rounded-full border border-purple-500/20" />

            {/* Central Orchestrator Sun Node */}
            <button
              onClick={() => {
                const orch = agents.find((a) => a.role === 'Orchestrator Agent') || agents[0];
                setSelectedAgent(orch);
              }}
              className="group relative z-20 flex h-24 w-24 flex-col items-center justify-center rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 p-0.5 shadow-2xl shadow-blue-500/40 transition-all duration-300 hover:scale-110"
            >
              <div className="flex h-full w-full flex-col items-center justify-center rounded-[22px] bg-slate-950 p-2 text-center">
                <Brain className="h-7 w-7 text-blue-400 animate-pulse-subtle" />
                <span className="text-[9px] font-extrabold text-white tracking-wider uppercase font-mono mt-1">
                  ORCHESTRATOR
                </span>
                <span className="text-[8px] text-emerald-400 font-bold">NEXUS CORE</span>
              </div>
            </button>

            {/* Orbiting Agent Nodes */}
            {galaxyAgents.map((gAgent, idx) => {
              const radius = 175; // px from center
              const rad = (gAgent.angle * Math.PI) / 180;
              const x = Math.cos(rad) * radius;
              const y = Math.sin(rad) * radius;
              const Icon = gAgent.icon;

              const matchedAgent =
                agents.find((a) => a.role === gAgent.role) || agents[idx % agents.length];
              const isSelected = selectedAgent?.id === matchedAgent.id;

              return (
                <button
                  key={gAgent.label}
                  onClick={() => setSelectedAgent(matchedAgent)}
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                  }}
                  className={`absolute z-20 flex h-12 w-12 sm:h-14 sm:w-14 flex-col items-center justify-center rounded-2xl border transition-all duration-300 ${
                    isSelected
                      ? 'scale-125 border-blue-400 bg-blue-600/30 shadow-xl shadow-blue-500/30'
                      : 'border-slate-800 bg-slate-900/90 text-slate-300 hover:border-blue-500/50 hover:bg-slate-800 hover:scale-110 shadow-md'
                  }`}
                  title={`${gAgent.label} (${matchedAgent.role})`}
                >
                  <Icon
                    className="h-4 w-4 sm:h-5 sm:w-5"
                    style={{ color: gAgent.color }}
                  />
                  <span className="text-[8px] font-bold text-slate-200 mt-0.5 tracking-tight truncate max-w-[44px]">
                    {gAgent.label}
                  </span>
                  <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-emerald-400 border-2 border-slate-950" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Agent Detailed Inspector Modal Card (Right) */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-800 bg-slate-900/90 p-5 space-y-4 shadow-xl">
          {selectedAgent ? (
            <>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400 font-bold text-sm">
                    {selectedAgent.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-white">{selectedAgent.name}</h3>
                    <span className="text-[11px] text-blue-400 font-medium">{selectedAgent.role}</span>
                  </div>
                </div>

                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                  {selectedAgent.status}
                </span>
              </div>

              {/* Description & Current Task */}
              <div className="space-y-1 text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Current Telemetry Task
                </span>
                <p className="text-slate-300 text-xs leading-relaxed bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                  {selectedAgent.recentActions[0]?.action || selectedAgent.description}
                </p>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-2">
                  <span className="text-[9px] text-slate-500 block">Performance</span>
                  <span className="font-bold text-blue-400">{selectedAgent.performanceRating}%</span>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-2">
                  <span className="text-[9px] text-slate-500 block">Success Rate</span>
                  <span className="font-bold text-emerald-400">{selectedAgent.successRate}%</span>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-2">
                  <span className="text-[9px] text-slate-500 block">Latency</span>
                  <span className="font-bold text-purple-400">{selectedAgent.avgResponseTimeMs}ms</span>
                </div>
              </div>

              {/* Governance limits */}
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-3 space-y-1 text-xs">
                <div className="flex items-center justify-between text-slate-400">
                  <span>Spending Limit:</span>
                  <span className="font-bold text-white font-mono">
                    ₹{selectedAgent.spendingLimit.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>Approval Rule:</span>
                  <span className="text-blue-400 font-semibold">{selectedAgent.approvalRequirement}</span>
                </div>
              </div>

              {/* Allowed Actions */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Allowed Actions ({selectedAgent.allowedActions.length})
                </span>
                <div className="flex flex-wrap gap-1">
                  {selectedAgent.allowedActions.map((act) => (
                    <span
                      key={act}
                      className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-300"
                    >
                      {act}
                    </span>
                  ))}
                </div>
              </div>

              {/* Status Toggle Action */}
              <div className="pt-2 border-t border-slate-800 flex justify-end">
                <button
                  onClick={() => {
                    const next = selectedAgent.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
                    updateAgentStatus(selectedAgent.id, next);
                    setSelectedAgent((prev) => (prev ? { ...prev, status: next } : null));
                    showToast(`Agent ${selectedAgent.name} is now ${next}`);
                  }}
                  className="rounded-xl bg-slate-800 px-4 py-1.5 text-xs font-semibold text-white hover:bg-slate-700 transition-colors"
                >
                  {selectedAgent.status === 'ACTIVE' ? 'Pause Agent' : 'Activate Agent'}
                </button>
              </div>
            </>
          ) : (
            <div className="py-20 text-center text-xs text-slate-500">
              Click any node in the Agent Galaxy to view its status.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
