'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Terminal,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Users,
  Sparkles,
  ArrowRight,
  Send,
  Sliders,
  Megaphone,
  ShieldCheck,
  Zap,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Bot,
  Brain,
  Cpu,
  Package,
  Layers,
} from 'lucide-react';
import { useApp } from '@/lib/store';
import { AgentGalaxy } from '@/components/AgentGalaxy';

export default function AICommandCenterPage() {
  const router = useRouter();
  const {
    kpis,
    decisionLedger,
    createCampaign,
    showToast,
    setIsDemoMode,
  } = useApp();

  const [commandQuery, setCommandQuery] = useState('');
  const [isProcessingCommand, setIsProcessingCommand] = useState(false);

  const commandExamples = [
    'Why did revenue drop?',
    "Find today's biggest opportunity.",
    'Create a campaign.',
    'Simulate a 10% discount.',
    'Find stockout risks.',
  ];

  const handleCommandExecute = (input: string) => {
    if (!input.trim()) return;
    setIsProcessingCommand(true);
    const q = input.toLowerCase();

    setTimeout(() => {
      setIsProcessingCommand(false);
      setCommandQuery('');

      if (q.includes('revenue drop') || q.includes('why')) {
        router.push('/merchant');
        showToast('Diagnosing revenue drop in Natural Language Merchant OS...');
      } else if (q.includes('opportunity') || q.includes('biggest')) {
        showToast('Top opportunity: Weekend Grocery Bundle (+₹82k projected GMV).');
      } else if (q.includes('campaign') || q.includes('create')) {
        router.push('/merchant#campaigns');
        showToast('Opened AI Campaign Orchestrator.');
      } else if (q.includes('simulate') || q.includes('discount')) {
        router.push('/simulation-lab?tab=revenue-twin');
        showToast('Opened Revenue Digital Twin with 10% discount simulation.');
      } else if (q.includes('stockout') || q.includes('risk')) {
        router.push('/trust-center?tab=healing');
        showToast('Auditing supply chain stockout risks...');
      } else {
        router.push('/ai-buyer');
        showToast(`Routed command: "${input}" to Commerce AI Orchestrator.`);
      }
    }, 600);
  };

  // 4 Intelligent Opportunity Cards
  const revenueOpportunities = [
    {
      id: 'opp-1',
      title: 'Weekend Grocery Bundle',
      description: 'Pair Basmati Rice (84 in stock) with A2 Desi Cow Ghee for 1,420 breakfast shoppers.',
      projectedRevenue: '+₹82,000',
      risk: 'LOW',
      margin: '31.4%',
      confidence: 96,
      targetSegment: 'Health-Focused Families',
    },
    {
      id: 'opp-2',
      title: 'Dormant VIP Replenishment Surge',
      description: '142 Platinum customers reached 14-day re-order milestone. Proactive 2x streak trigger ready.',
      projectedRevenue: '+₹1,85,000',
      risk: 'LOW',
      margin: '38.0%',
      confidence: 94,
      targetSegment: 'Platinum Loyalty Cohort',
    },
    {
      id: 'opp-3',
      title: 'Sourdough Emergency Substitution',
      description: 'Bakery stock depleted (19 left). Dynamically promote high-margin Rosemary Artisan Crackers.',
      projectedRevenue: '+₹28,000',
      risk: 'LOW',
      margin: '42.0%',
      confidence: 98,
      targetSegment: 'Gourmet Brunch Buyers',
    },
    {
      id: 'opp-4',
      title: 'Monsoon Immunity Superfood Push',
      description: 'Regional weather signal: Rainfall expected. Cold-pressed honey + Lakadong turmeric pack.',
      projectedRevenue: '+₹1,12,000',
      risk: 'LOW',
      margin: '29.5%',
      confidence: 93,
      targetSegment: 'Immunity & Wellness Shoppers',
    },
  ];

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-10">
        {/* Top Title & System Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
                <Terminal className="h-4 w-4" />
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono uppercase">
                AI Command Center
              </h1>
              <span className="rounded-full bg-blue-500/20 px-2.5 py-0.5 text-xs font-bold text-blue-400 border border-blue-500/30">
                PRIMARY OPERATING SYSTEM
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Autonomous multi-agent control center coordinating consumer discovery, dynamic negotiation, revenue loops, and governed risk policies.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsDemoMode(true)}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-amber-500/25 hover:scale-105 transition-all"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Launch Judge Tour (14 Steps)</span>
            </button>
          </div>
        </div>

        {/* 1. Global Omnibar: "Ask Commerce AI anything..." */}
        <div className="rounded-3xl border border-blue-500/30 bg-gradient-to-b from-slate-900/95 to-slate-950 p-6 md:p-8 shadow-2xl shadow-blue-500/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-400 font-mono">
              Global Autonomous Command Omnibar
            </span>
            <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-mono">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              18 Agents Listening
            </span>
          </div>

          <div className="relative flex items-center">
            <Terminal className="absolute left-4 h-5 w-5 text-blue-400" />
            <input
              type="text"
              value={commandQuery}
              onChange={(e) => setCommandQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCommandExecute(commandQuery)}
              placeholder="Ask Commerce AI anything... (e.g. 'Why did revenue drop?', 'Find stockout risks', 'Create a campaign')"
              className="w-full rounded-2xl border border-slate-800 bg-slate-950/90 pl-12 pr-28 py-4 text-sm sm:text-base text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none shadow-inner"
            />
            <button
              onClick={() => handleCommandExecute(commandQuery)}
              disabled={!commandQuery.trim() || isProcessingCommand}
              className="absolute right-3 flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-40 transition-all"
            >
              <span>{isProcessingCommand ? 'Dispatching...' : 'Execute'}</span>
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Quick Click Prompts */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mr-1">
              Suggested:
            </span>
            {commandExamples.map((ex) => (
              <button
                key={ex}
                onClick={() => {
                  setCommandQuery(ex);
                  handleCommandExecute(ex);
                }}
                className="rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1 text-xs text-slate-300 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-white transition-all font-mono"
              >
                &ldquo;{ex}&rdquo;
              </button>
            ))}
          </div>
        </div>

        {/* 2. Top 4 Core Metrics: Revenue, Orders, AOV, AI Revenue */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
              <span>Platform Revenue</span>
              <DollarSign className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white">
              ₹{kpis.revenue.toLocaleString()}
            </div>
            <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
              <TrendingUp className="h-3.5 w-3.5" /> +{kpis.revenueChangePercent}% vs last period
            </span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
              <span>Completed Orders</span>
              <ShoppingCart className="h-4 w-4 text-blue-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white">{kpis.orders}</div>
            <span className="text-xs text-blue-400 font-semibold flex items-center gap-1">
              <TrendingUp className="h-3.5 w-3.5" /> +{kpis.ordersChangePercent}% volume
            </span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
              <span>Average Order Value (AOV)</span>
              <Users className="h-4 w-4 text-purple-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white">₹{kpis.averageOrderValue}</div>
            <span className="text-xs text-emerald-400 font-semibold">
              +{kpis.aovChangePercent}% Margin Expansion
            </span>
          </div>

          <div className="rounded-2xl border border-blue-500/30 bg-blue-950/20 p-5 space-y-1">
            <div className="flex items-center justify-between text-xs text-blue-300 font-medium">
              <span>AI-Generated Revenue</span>
              <Sparkles className="h-4 w-4 text-blue-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">
              ₹{kpis.aiGeneratedRevenue.toLocaleString()}
            </div>
            <span className="text-xs text-blue-300 font-bold">
              {kpis.aiGeneratedRevenuePercent}% of Total Platform GMV
            </span>
          </div>
        </div>

        {/* 3. REVENUE OPPORTUNITIES (3-5 Intelligent Cards with [SIMULATE] & [CREATE CAMPAIGN]) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-400" />
              <h2 className="text-lg font-extrabold text-white font-mono uppercase tracking-wide">
                Autonomous Revenue Opportunities
              </h2>
            </div>
            <span className="text-xs text-slate-400 font-mono">
              Detected by Growth & Revenue Agents
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {revenueOpportunities.map((opp) => (
              <div
                key={opp.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-4 flex flex-col justify-between hover:border-blue-500/40 hover:shadow-xl transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                      Risk: {opp.risk}
                    </span>
                    <span className="text-xs font-extrabold text-emerald-400 font-mono">
                      {opp.projectedRevenue}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white leading-snug">{opp.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{opp.description}</p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-800 text-xs">
                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span>Target: {opp.targetSegment}</span>
                    <span className="font-bold text-blue-400">Margin: {opp.margin}</span>
                  </div>

                  {/* Actions: [ SIMULATE ] and [ CREATE CAMPAIGN ] */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        router.push('/simulation-lab?tab=revenue-twin');
                        showToast(`Simulating ${opp.title} on Revenue Digital Twin...`);
                      }}
                      className="rounded-xl border border-slate-700 bg-slate-800 py-2 text-center text-xs font-bold text-slate-200 hover:border-blue-500 hover:bg-slate-700 transition-all font-mono"
                    >
                      SIMULATE
                    </button>

                    <button
                      onClick={() => {
                        createCampaign({
                          name: opp.title,
                          prompt: opp.description,
                          targetSegment: opp.targetSegment,
                          products: ['Organic Basmati Rice', 'Desi A2 Ghee', 'Raw Honey'],
                          offer: `Instant 20% Bundle Savings on ${opp.title}`,
                          discountPercent: 20,
                          message: opp.description,
                          expectedOrders: 320,
                          expectedRevenue: 82000,
                          expectedMargin: 31.4,
                          riskLevel: 'LOW',
                          status: 'ACTIVE',
                        });
                        showToast(`🎉 Autonomous Campaign "${opp.title}" launched under policy!`);
                      }}
                      className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-2 text-center text-xs font-bold text-white shadow-md shadow-blue-600/20 hover:from-blue-500 hover:to-indigo-500 transition-all font-mono"
                    >
                      CAMPAIGN
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. AGENT GALAXY NETWORK (Visual Multi-Agent Topology) */}
        <AgentGalaxy />

        {/* 5. LIVE AI AGENT ACTIVITY STREAM */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 md:p-8 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-emerald-400" />
              <h2 className="text-base font-extrabold text-white font-mono uppercase tracking-wide">
                Live AI Agent Activity & Decision Stream
              </h2>
            </div>
            <Link
              href="/trust-center?tab=ledger"
              className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 font-mono"
            >
              <span>View Full Immutable Audit Ledger</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
            {decisionLedger.slice(0, 5).map((log) => (
              <div
                key={log.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-xs gap-3 hover:border-slate-700 transition-all"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-blue-400">
                      {log.actionId}
                    </span>
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-300">
                      {log.agentName}
                    </span>
                    <span className="text-[10px] text-slate-500">{log.timestamp}</span>
                  </div>
                  <h4 className="font-bold text-white">{log.intent}</h4>
                  <p className="text-slate-300 text-[11px] leading-relaxed">{log.actionTaken}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right font-mono">
                    <span className="text-[10px] text-slate-400 block">Policy Status</span>
                    <span className="font-bold text-emerald-400">{log.policyResult}</span>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/30">
                    {log.executionResult}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6. Autonomous Commerce Loop Visual Guide */}
        <div className="rounded-3xl border border-slate-800 bg-gradient-to-r from-blue-950/30 via-slate-900 to-purple-950/30 p-8 text-center space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-400 font-mono">
            Autonomous Commerce Loop
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white">
            Customer → AI Buyer → Agents → Orchestrator → Policy → Action → Revenue → Simulation
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto">
            Every customer shopping event automatically flows into merchant intelligence to detect growth opportunities, simulate outcomes, and adapt policies.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/ai-buyer"
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-500 shadow-md shadow-blue-600/20 transition-all font-mono"
            >
              Open AI Buyer Terminal
            </Link>
            <Link
              href="/simulation-lab"
              className="rounded-xl border border-slate-700 bg-slate-800 px-5 py-2.5 text-xs font-bold text-slate-200 hover:bg-slate-700 transition-all font-mono"
            >
              Tune Revenue Digital Twin
            </Link>
            <Link
              href="/trust-center"
              className="rounded-xl border border-slate-700 bg-slate-800 px-5 py-2.5 text-xs font-bold text-slate-200 hover:bg-slate-700 transition-all font-mono"
            >
              Inspect Trust Center
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
