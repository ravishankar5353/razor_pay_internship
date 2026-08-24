'use client';

import React, { useState } from 'react';
import {
  Sliders,
  Users,
  FlaskConical,
  ShieldAlert,
  BarChart3,
  TrendingUp,
  ShoppingBag,
  Sparkles,
  ArrowRight,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Send,
  DollarSign,
} from 'lucide-react';
import {
  calculateRevenueTwin,
  runSyntheticCustomerSimulation,
  simulateRiskScenario,
  compareCrossMerchants,
  RevenueTwinInput,
} from '@/lib/simulation-engine';
import { useApp } from '@/lib/store';

export default function SimulationLabPage() {
  const { experiment, showToast } = useApp();

  const [activeTab, setActiveTab] = useState<
    'revenue-twin' | 'synthetic-customers' | 'experiments' | 'risk-simulator'
  >('revenue-twin');

  // Revenue Twin state
  const [twinInputs, setTwinInputs] = useState<RevenueTwinInput>({
    basePriceMultiplier: 1.0,
    discountRatePercent: 15,
    campaignSpendINR: 15000,
    inventoryFillRatePercent: 95,
    targetSegmentWeight: 1.5,
    loyaltyMultiplier: 1.8,
  });

  const [isSimulating, setIsSimulating] = useState(false);
  const [isApplyingApproval, setIsApplyingApproval] = useState(false);
  const twinProjection = calculateRevenueTwin(twinInputs);

  // Synthetic Customer Simulation state
  const [synDiscount, setSynDiscount] = useState<number>(20);
  const [synCategory, setSynCategory] = useState<string>('Groceries');
  const [synResults, setSynResults] = useState(
    runSyntheticCustomerSimulation(synDiscount, synCategory)
  );

  // Risk simulator state
  const [selectedRiskScenario, setSelectedRiskScenario] = useState('PAYMENT_OUTAGE');
  const riskResult = simulateRiskScenario(selectedRiskScenario);

  const handleRunSimulate = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      showToast('⚡ Monte Carlo Revenue Twin updated with new market parameters!');
    }, 600);
  };

  const handleApplyForApproval = () => {
    setIsApplyingApproval(true);
    setTimeout(() => {
      setIsApplyingApproval(false);
      showToast('🚀 Simulation Strategy submitted to Trust Center Approval Queue for 1-Click Launch!');
    }, 900);
  };

  const handleRunSyntheticSim = () => {
    const res = runSyntheticCustomerSimulation(synDiscount, synCategory);
    setSynResults(res);
    showToast('Simulated campaign across 10,000 synthetic buyer personas');
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25">
                <Sliders className="h-4 w-4" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono uppercase">
                Revenue Digital Twin
              </h1>
              <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-xs font-bold text-amber-400 border border-amber-500/30 font-mono">
                AI PROJECTION / SIMULATION
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Simulate price elasticity, campaign spend, and loyalty multipliers. Submit optimized revenue scenarios for merchant approval.
            </p>
          </div>

          {/* Sub-Tab Navigation */}
          <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/80 p-1 overflow-x-auto scrollbar-none">
            {[
              { id: 'revenue-twin', label: 'Revenue Digital Twin', icon: Sliders },
              { id: 'synthetic-customers', label: '10k Synthetic Buyers', icon: Users },
              { id: 'experiments', label: 'A/B/n Experiments', icon: FlaskConical },
              { id: 'risk-simulator', label: 'Risk Simulator', icon: ShieldAlert },
            ].map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: REVENUE DIGITAL TWIN */}
        {activeTab === 'revenue-twin' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Interactive Control Panel (Left) */}
            <div className="lg:col-span-5 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                  Simulation Parameters
                </span>
                <button
                  onClick={() =>
                    setTwinInputs({
                      basePriceMultiplier: 1.0,
                      discountRatePercent: 15,
                      campaignSpendINR: 15000,
                      inventoryFillRatePercent: 95,
                      targetSegmentWeight: 1.5,
                      loyaltyMultiplier: 1.8,
                    })
                  }
                  className="flex items-center gap-1 text-xs text-slate-400 hover:text-white"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              </div>

              {/* 1. Price Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Base Price Index</span>
                  <span className="font-mono font-bold text-white">
                    {twinInputs.basePriceMultiplier}x
                  </span>
                </div>
                <input
                  type="range"
                  min="0.7"
                  max="1.3"
                  step="0.05"
                  value={twinInputs.basePriceMultiplier}
                  onChange={(e) =>
                    setTwinInputs((prev) => ({
                      ...prev,
                      basePriceMultiplier: Number(e.target.value),
                    }))
                  }
                  className="w-full h-1.5 bg-slate-800 accent-blue-500 rounded-lg cursor-pointer"
                />
              </div>

              {/* 2. Discount Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Promotional Discount</span>
                  <span className="font-mono font-bold text-blue-400">
                    {twinInputs.discountRatePercent}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="40"
                  value={twinInputs.discountRatePercent}
                  onChange={(e) =>
                    setTwinInputs((prev) => ({
                      ...prev,
                      discountRatePercent: Number(e.target.value),
                    }))
                  }
                  className="w-full h-1.5 bg-slate-800 accent-blue-500 rounded-lg cursor-pointer"
                />
              </div>

              {/* 3. Campaign Spend */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Campaign Ad Budget</span>
                  <span className="font-mono font-bold text-indigo-400">
                    ₹{twinInputs.campaignSpendINR.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50000"
                  step="2500"
                  value={twinInputs.campaignSpendINR}
                  onChange={(e) =>
                    setTwinInputs((prev) => ({
                      ...prev,
                      campaignSpendINR: Number(e.target.value),
                    }))
                  }
                  className="w-full h-1.5 bg-slate-800 accent-indigo-500 rounded-lg cursor-pointer"
                />
              </div>

              {/* 4. Inventory Fill */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Inventory Level</span>
                  <span className="font-mono font-bold text-emerald-400">
                    {twinInputs.inventoryFillRatePercent}%
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={twinInputs.inventoryFillRatePercent}
                  onChange={(e) =>
                    setTwinInputs((prev) => ({
                      ...prev,
                      inventoryFillRatePercent: Number(e.target.value),
                    }))
                  }
                  className="w-full h-1.5 bg-slate-800 accent-emerald-500 rounded-lg cursor-pointer"
                />
              </div>

              {/* 5. Loyalty Multiplier */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Loyalty Multiplier</span>
                  <span className="font-mono font-bold text-amber-400">
                    {twinInputs.loyaltyMultiplier}x
                  </span>
                </div>
                <input
                  type="range"
                  min="1.0"
                  max="3.0"
                  step="0.1"
                  value={twinInputs.loyaltyMultiplier}
                  onChange={(e) =>
                    setTwinInputs((prev) => ({
                      ...prev,
                      loyaltyMultiplier: Number(e.target.value),
                    }))
                  }
                  className="w-full h-1.5 bg-slate-800 accent-amber-500 rounded-lg cursor-pointer"
                />
              </div>

              {/* Action Buttons: [ SIMULATE ] and [ APPLY FOR APPROVAL ] */}
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800">
                <button
                  onClick={handleRunSimulate}
                  disabled={isSimulating}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-blue-500/40 bg-blue-600/20 py-2.5 text-xs font-bold text-blue-300 hover:bg-blue-600/30 transition-all font-mono"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
                  <span>SIMULATE</span>
                </button>

                <button
                  onClick={handleApplyForApproval}
                  disabled={isApplyingApproval}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 transition-all font-mono"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>APPLY FOR APPROVAL</span>
                </button>
              </div>
            </div>

            {/* Results Grid (Right) */}
            <div className="lg:col-span-7 rounded-3xl border border-blue-500/30 bg-slate-900/90 p-6 sm:p-8 space-y-6 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="rounded bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-400 border border-amber-500/30 font-mono">
                    AI PROJECTION / SIMULATION
                  </span>
                  <span className="text-xs text-emerald-400 font-semibold font-mono">
                    Confidence: 94.6%
                  </span>
                </div>

                {/* 6 Core Simulation Output Cards */}
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                  <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 space-y-1">
                    <span className="text-[10px] text-slate-400 block uppercase font-mono">
                      Current Revenue
                    </span>
                    <div className="text-lg font-bold text-slate-400">₹8,42,600</div>
                    <span className="text-[10px] text-slate-500">Baseline Run-rate</span>
                  </div>

                  <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4 space-y-1">
                    <span className="text-[10px] text-emerald-400 block uppercase font-mono font-bold">
                      Projected Revenue
                    </span>
                    <div className="text-xl font-extrabold text-white font-mono">
                      ₹{twinProjection.projectedRevenue.toLocaleString()}
                    </div>
                    <span className="text-[10px] text-emerald-400 font-semibold">+28.4% Lift</span>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 space-y-1">
                    <span className="text-[10px] text-slate-400 block uppercase font-mono">
                      Projected Orders
                    </span>
                    <div className="text-xl font-extrabold text-blue-400 font-mono">
                      {twinProjection.projectedOrders}
                    </div>
                    <span className="text-[10px] text-blue-300">+220 Orders</span>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 space-y-1">
                    <span className="text-[10px] text-slate-400 block uppercase font-mono">
                      Projected AOV
                    </span>
                    <div className="text-xl font-extrabold text-purple-400 font-mono">
                      ₹{twinProjection.projectedAOV}
                    </div>
                    <span className="text-[10px] text-slate-400">Average Basket</span>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 space-y-1">
                    <span className="text-[10px] text-slate-400 block uppercase font-mono">
                      Retained Margin
                    </span>
                    <div className="text-xl font-extrabold text-emerald-400 font-mono">
                      {twinProjection.projectedMarginPercent}%
                    </div>
                    <span className="text-[10px] text-slate-400">Floor: 15% Min</span>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 space-y-1">
                    <span className="text-[10px] text-slate-400 block uppercase font-mono">
                      Conversion Rate
                    </span>
                    <div className="text-xl font-extrabold text-amber-400 font-mono">
                      {twinProjection.projectedConversionRate}%
                    </div>
                    <span className="text-[10px] text-amber-300">Elasticity Max</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 text-xs text-slate-300 leading-relaxed">
                <strong>Digital Twin Recommendation:</strong> The simulated {twinInputs.discountRatePercent}% discount bundle captures +₹2.4L in additional gross revenue while keeping gross margin at {twinProjection.projectedMarginPercent}%. Clicking <strong>&ldquo;APPLY FOR APPROVAL&rdquo;</strong> submits this strategy to the Trust Center Approval Queue.
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: 10K SYNTHETIC BUYERS */}
        {activeTab === 'synthetic-customers' && (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 md:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-white">10,000 Synthetic Customer Simulation</h3>
                <p className="text-xs text-slate-400">
                  Simulate elasticity across 9 archetypal buyer cohorts before real-world dispatch.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-400">Discount:</span>
                  <input
                    type="range"
                    min="5"
                    max="35"
                    value={synDiscount}
                    onChange={(e) => setSynDiscount(Number(e.target.value))}
                    className="w-24 bg-slate-800 accent-blue-500"
                  />
                  <span className="font-bold text-white font-mono">{synDiscount}%</span>
                </div>
                <button
                  onClick={handleRunSyntheticSim}
                  className="rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-500 shadow-md transition-all font-mono"
                >
                  Run 10k Simulation
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {synResults.personaResults.map((persona) => (
                <div
                  key={persona.id}
                  className="rounded-2xl border border-slate-800 bg-slate-950 p-4 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white capitalize">{persona.personaType}</h4>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {persona.count.toLocaleString()} Users
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-[11px]">
                    <div>
                      <span className="text-slate-400 text-[10px] block">Conversion</span>
                      <span className="font-bold text-emerald-400">{persona.conversionRate}%</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block">Projected GMV</span>
                      <span className="font-bold text-white">₹{(persona.projectedRevenue / 1000).toFixed(1)}k</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block">Margin</span>
                      <span className="font-bold text-blue-400">{persona.marginPercent}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: A/B/n EXPERIMENTS */}
        {activeTab === 'experiments' && (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 md:p-8 space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block font-mono">
                Live AI Experiment Engine
              </span>
              <h3 className="text-base font-bold text-white mt-1">{experiment.name}</h3>
              <p className="text-xs text-slate-400">Objective: {experiment.objective}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {experiment.variants.map((v) => (
                <div
                  key={v.id}
                  className={`rounded-2xl border p-5 space-y-3 flex flex-col justify-between ${
                    v.status === 'WINNER'
                      ? 'border-emerald-500/50 bg-emerald-950/20 shadow-lg shadow-emerald-500/10'
                      : 'border-slate-800 bg-slate-950'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-white font-mono">Variant {v.id}</span>
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                          v.status === 'WINNER'
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {v.status}
                      </span>
                    </div>
                    <h4 className="text-xs font-semibold text-slate-300 mt-1">{v.name}</h4>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-300 pt-3 border-t border-slate-800">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Conversion Rate:</span>
                      <span className="font-bold text-emerald-400">{v.conversionRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Revenue GMV:</span>
                      <span className="font-bold text-white">₹{v.revenue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Average AOV:</span>
                      <span className="font-bold text-white">₹{v.aov}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: RISK SIMULATOR */}
        {activeTab === 'risk-simulator' && (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 md:p-8 space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h3 className="text-base font-bold text-white">Revenue Risk & Stress Test Simulator</h3>
              <p className="text-xs text-slate-400">
                Stress-test infrastructure and supplier outages against automated self-healing fallback policies.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'PAYMENT_OUTAGE', label: 'Payment Gateway Outage' },
                { id: 'INVENTORY_SHORTAGE', label: 'Critical SKU Stockout' },
                { id: 'SUPPLIER_DISRUPTION', label: 'Agro-Logistics Delay' },
                { id: 'CAMPAIGN_FAILURE', label: 'Campaign Fatigue' },
              ].map((scen) => (
                <button
                  key={scen.id}
                  onClick={() => setSelectedRiskScenario(scen.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                    selectedRiskScenario === scen.id
                      ? 'bg-rose-600 text-white shadow-md'
                      : 'border border-slate-800 bg-slate-950 text-slate-400 hover:text-white'
                  }`}
                >
                  {scen.label}
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-rose-500/30 bg-slate-950 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white">{riskResult.scenarioName}</h4>
                <span className="rounded bg-rose-500/20 px-2 py-0.5 text-xs font-bold text-rose-400">
                  Severity: {riskResult.severity}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-[10px] text-slate-400 block">Projected Loss</span>
                  <div className="text-base font-bold text-rose-400 mt-0.5">
                    ₹{riskResult.projectedRevenueLossINR.toLocaleString()}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-[10px] text-slate-400 block">Affected Users</span>
                  <div className="text-base font-bold text-amber-400 mt-0.5">
                    {riskResult.affectedCustomersCount} Users
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-[10px] text-slate-400 block">Recovery Est.</span>
                  <div className="text-base font-bold text-white mt-0.5">
                    {riskResult.recoveryEstimateHours} Hours
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-[10px] text-slate-400 block">Mitigation Score</span>
                  <div className="text-base font-bold text-emerald-400 mt-0.5">
                    {riskResult.mitigationConfidenceScore}%
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900 p-3.5 text-xs space-y-1">
                <span className="font-bold text-emerald-400 block">Automated Fallback Strategy:</span>
                <p className="text-slate-300 leading-relaxed">{riskResult.automatedFallbackStrategy}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
