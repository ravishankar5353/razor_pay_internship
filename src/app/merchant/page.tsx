'use client';

import React, { useState } from 'react';
import {
  Brain,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Users,
  Sparkles,
  Megaphone,
  AlertTriangle,
  ArrowRight,
  Send,
  CheckCircle2,
  Sliders,
  ShieldCheck,
  RefreshCw,
  Zap,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useApp } from '@/lib/store';

export default function MerchantBrainPage() {
  const {
    kpis,
    insights,
    dismissInsight,
    campaigns,
    createCampaign,
    showToast,
  } = useApp();

  const [osQuery, setOsQuery] = useState('');
  const [osConversation, setOsConversation] = useState<
    { role: 'admin' | 'ai'; text: string; step?: number; action?: any }[]
  >([
    {
      role: 'ai',
      text: 'Merchant Brain OS active. You can ask diagnostic questions like "Why did revenue drop today?", "What is the biggest issue?", or "Prepare a campaign".',
    },
  ]);
  const [isOsThinking, setIsOsThinking] = useState(false);

  // Campaign Generator state
  const [campaignPrompt, setCampaignPrompt] = useState('Increase weekend grocery revenue with organic staples.');
  const [isGeneratingCampaign, setIsGeneratingCampaign] = useState(false);

  // Chart data
  const revenueTrendData = [
    { time: '00:00', organic: 12000, ai: 8500 },
    { time: '04:00', organic: 6000, ai: 4200 },
    { time: '08:00', organic: 34000, ai: 28000 },
    { time: '12:00', organic: 58000, ai: 49000 },
    { time: '16:00', organic: 62000, ai: 54000 },
    { time: '20:00', organic: 78000, ai: 68000 },
    { time: '23:59', organic: 45000, ai: 41000 },
  ];

  const categoryShareData = [
    { name: 'Groceries', value: 42, color: '#3b82f6' },
    { name: 'Wellness', value: 24, color: '#10b981' },
    { name: 'Gourmet', value: 18, color: '#8b5cf6' },
    { name: 'Electronics', value: 16, color: '#f59e0b' },
  ];

  const handleOsPrompt = (text: string) => {
    if (!text.trim() || isOsThinking) return;
    const userMsg = text.trim();
    setOsConversation((prev) => [...prev, { role: 'admin', text: userMsg }]);
    setOsQuery('');
    setIsOsThinking(true);

    setTimeout(() => {
      const lower = userMsg.toLowerCase();
      let reply = '';
      let stepNum = 1;

      if (lower.includes('why did revenue drop') || lower.includes('drop')) {
        reply =
          'Diagnostic Report: Payment gateway latency spiked to 2.8s between 14:00 - 16:30 on mobile UPI sessions, leading to a temporary 14% drop in completed checkouts. Secondary factor: Sourdough loaf stockout.';
        stepNum = 1;
      } else if (lower.includes('biggest issue') || lower.includes('issue')) {
        reply =
          'The primary bottleneck is mobile checkout friction (₹38,500 GMV deferred) and unfulfilled morning grocery demand. High repurchase cohort (142 customers) is currently idle.';
        stepNum = 2;
      } else if (lower.includes('simulate') || lower.includes('solution')) {
        reply =
          'Simulation Result: Hot-failover to secondary Razorpay gateway + launching an instant 18% "Restock Essentials" bundle campaign is projected to recover +₹42,000 GMV with a 31.4% retained margin.';
        stepNum = 3;
      } else if (lower.includes('campaign') || lower.includes('prepare')) {
        reply =
          'Generated Campaign: "Monsoon Immunity & Healthy Breakfast Surge" targeting 1,420 Health-Focused customers with 20% bundle discount across A2 Cow Ghee, Basmati Rice, and Honey.';
        stepNum = 4;
      } else if (lower.includes('submit') || lower.includes('approval') || lower.includes('launch')) {
        reply =
          'Campaign submitted to Governance Gate. Policy check verified (Spend ₹14,500 <= ₹50,000 merchant buffer). Click Approve in Trust Center or 1-Click Launch below.';
        stepNum = 5;
      } else {
        reply =
          'Merchant Brain OS has evaluated your query against real-time sales velocity, inventory logs, and customer digital twins.';
        stepNum = 1;
      }

      setOsConversation((prev) => [...prev, { role: 'ai', text: reply, step: stepNum }]);
      setIsOsThinking(false);
    }, 1200);
  };

  const handleGenerateCampaign = () => {
    setIsGeneratingCampaign(true);
    setTimeout(() => {
      createCampaign({
        name: 'Monsoon Immunity & Breakfast Surge',
        prompt: campaignPrompt,
        targetSegment: 'Health-Focused & Daily Grocery Shoppers',
        products: ['Organic Basmati Rice', 'Desi A2 Ghee', 'Raw Forest Honey'],
        offer: '20% Off 3-Item Organic Breakfast Bundle + 2x Loyalty Points',
        discountPercent: 20,
        message: 'Boost your morning vitality with certified organic superfoods delivered in 30 mins.',
        expectedOrders: 340,
        expectedRevenue: 285000,
        expectedMargin: 29.5,
        riskLevel: 'LOW',
        status: 'ACTIVE',
      });
      setIsGeneratingCampaign(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/25">
                <Brain className="h-4 w-4" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Merchant Brain — Revenue Intelligence
              </h1>
              <span className="rounded-full bg-purple-500/20 px-2.5 py-0.5 text-xs font-bold text-purple-400 border border-purple-500/30">
                EXECUTIVE OS
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Autonomous GMV optimization, anomaly root-cause detection, multi-agent campaign orchestration, and predictive growth.
            </p>
          </div>
        </div>

        {/* 10 Core Merchant KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-[11px] text-slate-400 font-medium">Total Platform GMV</span>
            <div className="text-xl font-extrabold text-white mt-1">₹{kpis.revenue.toLocaleString()}</div>
            <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
              <TrendingUp className="h-3 w-3" /> +{kpis.revenueChangePercent}% velocity
            </span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-[11px] text-slate-400 font-medium">Completed Orders</span>
            <div className="text-xl font-extrabold text-white mt-1">{kpis.orders}</div>
            <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
              <TrendingUp className="h-3 w-3" /> +{kpis.ordersChangePercent}% volume
            </span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-[11px] text-slate-400 font-medium">Conversion Rate</span>
            <div className="text-xl font-extrabold text-blue-400 mt-1">{kpis.conversionRate}%</div>
            <span className="text-[11px] text-slate-400 mt-0.5">Industry Avg: 3.2%</span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-[11px] text-slate-400 font-medium">Average Order Value</span>
            <div className="text-xl font-extrabold text-white mt-1">₹{kpis.averageOrderValue}</div>
            <span className="text-[11px] text-emerald-400 font-semibold mt-0.5">+{kpis.aovChangePercent}% AOV</span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-[11px] text-slate-400 font-medium">Active Customers</span>
            <div className="text-xl font-extrabold text-white mt-1">{kpis.activeCustomers}</div>
            <span className="text-[11px] text-purple-400 font-semibold mt-0.5">
              {kpis.repeatCustomers} Repeat (57.7%)
            </span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-[11px] text-slate-400 font-medium">AI-Generated Revenue</span>
            <div className="text-xl font-extrabold text-blue-400 mt-1">₹{kpis.aiGeneratedRevenue.toLocaleString()}</div>
            <span className="text-[11px] text-blue-400 font-semibold mt-0.5">
              {kpis.aiGeneratedRevenuePercent}% of Total GMV
            </span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-[11px] text-slate-400 font-medium">Campaign Revenue</span>
            <div className="text-xl font-extrabold text-indigo-400 mt-1">₹{kpis.campaignRevenue.toLocaleString()}</div>
            <span className="text-[11px] text-slate-400 mt-0.5">Autonomous Multi-Agent</span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-[11px] text-slate-400 font-medium">Recovery Revenue</span>
            <div className="text-xl font-extrabold text-emerald-400 mt-1">₹{kpis.recoveryRevenue.toLocaleString()}</div>
            <span className="text-[11px] text-emerald-400 font-semibold mt-0.5">Self-Healing Failovers</span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-[11px] text-slate-400 font-medium">Inventory Risk Index</span>
            <div className="text-xl font-extrabold text-amber-400 mt-1">{kpis.inventoryRiskIndex}/100</div>
            <span className="text-[11px] text-slate-400 mt-0.5">Optimal Buffer</span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-[11px] text-slate-400 font-medium">Governance Policy</span>
            <div className="text-xl font-extrabold text-emerald-400 mt-1">ACTIVE</div>
            <span className="text-[11px] text-slate-400 mt-0.5">100% Policy Pass</span>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Velocity Chart */}
          <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">GMV Velocity: AI-Driven vs Organic</h3>
                <p className="text-xs text-slate-400">Real-time revenue attribution stream</p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1 text-blue-400">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-500" /> AI-Generated
                </span>
                <span className="flex items-center gap-1 text-slate-400">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" /> Organic
                </span>
              </div>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueTrendData}>
                  <defs>
                    <linearGradient id="colorAi" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorOrg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#64748b" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="#64748b" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="time" stroke="#64748b" textAnchor="end" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="ai"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorAi)"
                  />
                  <Area
                    type="monotone"
                    dataKey="organic"
                    stroke="#64748b"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorOrg)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category Distribution Pie */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">GMV Share by Category</h3>
              <p className="text-xs text-slate-400">Pantry & Groceries represent top margin driver</p>
            </div>

            <div className="h-44 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryShareData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {categoryShareData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-800">
              {categoryShareData.map((cat) => (
                <div key={cat.name} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-slate-300">{cat.name}:</span>
                  <span className="font-bold text-white">{cat.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section: Natural Language Merchant OS */}
        <div className="rounded-2xl border border-purple-500/30 bg-gradient-to-b from-slate-900/90 to-slate-950 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-600/20 text-purple-400">
                <Brain className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Natural Language Merchant OS</h3>
                <p className="text-[11px] text-slate-400">
                  Execute multi-step conversational diagnosis, simulation, and campaign deployment.
                </p>
              </div>
            </div>
          </div>

          {/* Preset flow steps pills */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              'Why did revenue drop today?',
              'What is the biggest issue?',
              'Simulate the best solution.',
              'Prepare a campaign.',
              'Submit it for approval.',
            ].map((promptText) => (
              <button
                key={promptText}
                onClick={() => handleOsPrompt(promptText)}
                className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-xs text-slate-300 hover:border-purple-500/40 hover:bg-purple-500/10 transition-all"
              >
                &ldquo;{promptText}&rdquo;
              </button>
            ))}
          </div>

          {/* Conversation history */}
          <div className="space-y-3 max-h-64 overflow-y-auto bg-slate-950/80 p-4 rounded-xl border border-slate-800">
            {osConversation.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 text-xs ${
                  msg.role === 'admin' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.role === 'ai' && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-purple-600 text-white font-bold text-[10px]">
                    OS
                  </div>
                )}
                <div
                  className={`rounded-xl p-3 max-w-xl leading-relaxed ${
                    msg.role === 'admin'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-900 border border-slate-800 text-slate-200'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isOsThinking && (
              <div className="flex items-center gap-2 text-xs text-purple-400 animate-pulse">
                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                <span>Merchant Brain OS reasoning across catalog & ledger...</span>
              </div>
            )}
          </div>

          {/* Input field */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={osQuery}
              onChange={(e) => setOsQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleOsPrompt(osQuery)}
              placeholder="Ask Merchant OS (e.g. 'Why did revenue drop today?')..."
              className="flex-1 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none"
            />
            <button
              onClick={() => handleOsPrompt(osQuery)}
              disabled={!osQuery.trim() || isOsThinking}
              className="flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2 text-xs font-bold text-white hover:bg-purple-500 disabled:opacity-40 transition-all"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Ask OS</span>
            </button>
          </div>
        </div>

        {/* Section: Live AI Insights Stream */}
        <div id="insights" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">Live AI Insights & Anomaly Stream</h3>
            <span className="text-xs text-slate-400">Generated by Revenue & Growth Agents</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {insights.map((insight) => (
              <div
                key={insight.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 text-[10px] font-bold text-blue-400 border border-blue-500/20">
                      {insight.category}
                    </span>
                    <span className="text-[11px] text-emerald-400 font-semibold">
                      {insight.metricImpact}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white mt-2">{insight.title}</h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {insight.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs">
                  <span className="text-slate-400">Confidence: {insight.confidence}%</span>
                  <button
                    onClick={() => {
                      showToast(`Executed autonomous action for: ${insight.title}`);
                      dismissInsight(insight.id);
                    }}
                    className="flex items-center gap-1 font-semibold text-blue-400 hover:text-blue-300"
                  >
                    <span>Execute 1-Click Resolution</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section: AI Campaign Orchestrator */}
        <div id="campaigns" className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-indigo-400" />
              <div>
                <h3 className="text-base font-bold text-white">AI Campaign Orchestrator</h3>
                <p className="text-xs text-slate-400">
                  Prompt → Target Segment → Products → Offer → Message → Margin Calculation → 1-Click Launch
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={campaignPrompt}
              onChange={(e) => setCampaignPrompt(e.target.value)}
              placeholder="e.g. 'Increase weekend revenue by bundling high margin pantry staples'..."
              className="flex-1 rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            <button
              onClick={handleGenerateCampaign}
              disabled={isGeneratingCampaign || !campaignPrompt.trim()}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 transition-all"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{isGeneratingCampaign ? 'Orchestrating...' : 'Generate & Launch'}</span>
            </button>
          </div>

          {/* Active Campaigns List */}
          <div className="space-y-3 pt-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
              Active Governed Campaigns ({campaigns.length})
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {campaigns.map((camp) => (
                <div
                  key={camp.id}
                  className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white">{camp.name}</h4>
                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                      {camp.status}
                    </span>
                  </div>
                  <p className="text-slate-300 text-[11px]">{camp.offer}</p>
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-[10px] text-slate-400">
                    <div>
                      <span>Expected GMV</span>
                      <div className="font-bold text-white mt-0.5">₹{camp.expectedRevenue.toLocaleString()}</div>
                    </div>
                    <div>
                      <span>Target Orders</span>
                      <div className="font-bold text-white mt-0.5">{camp.expectedOrders}</div>
                    </div>
                    <div>
                      <span>Retained Margin</span>
                      <div className="font-bold text-emerald-400 mt-0.5">{camp.expectedMargin}%</div>
                    </div>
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
