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
    'revenue-twin' | 'synthetic-customers' | 'experiments' | 'risk-simulator' | 'federated' | 'cross-merchant'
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

  // Cross-Merchant state
  const crossMerchantResults = compareCrossMerchants(1825);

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
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Simulation Lab & Digital Twins
              </h1>
              <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-xs font-bold text-amber-400 border border-amber-500/30">
                PREDICTIVE REVENUE TWINS
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Monte Carlo revenue forecasting, 10,000 synthetic customer stress tests, and automated risk fallback modeling.
            </p>
          </div>

          {/* Sub-Tab Navigation */}
          <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/80 p-1 overflow-x-auto scrollbar-none">
            {[
              { id: 'revenue-twin', label: 'Revenue Digital Twin', icon: Sliders },
              { id: 'synthetic-customers', label: '10k Synthetic Buyers', icon: Users },
              { id: 'experiments', label: 'A/B/n Experiments', icon: FlaskConical },
              { id: 'risk-simulator', label: 'Risk Simulator', icon: ShieldAlert },
              { id: 'federated', label: 'Federated Benchmarks', icon: BarChart3 },
              { id: 'cross-merchant', label: 'Marketplace Mode', icon: ShoppingBag },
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Interactive Sliders */}
            <div className="lg:col-span-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Configurable Market Elasticity Sliders
                </h3>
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
                  <span>Reset Defaults</span>
                </button>
              </div>

              {/* Slider 1: Discount Rate */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Promotional Discount Rate</span>
                  <span className="font-mono font-bold text-blue-400">{twinInputs.discountRatePercent}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="40"
                  value={twinInputs.discountRatePercent}
                  onChange={(e) =>
                    setTwinInputs((prev) => ({ ...prev, discountRatePercent: Number(e.target.value) }))
                  }
                  className="w-full h-1.5 bg-slate-800 accent-blue-500 rounded-lg cursor-pointer"
                />
              </div>

              {/* Slider 2: Campaign Spend */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Campaign Ad Spend</span>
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
                    setTwinInputs((prev) => ({ ...prev, campaignSpendINR: Number(e.target.value) }))
                  }
                  className="w-full h-1.5 bg-slate-800 accent-indigo-500 rounded-lg cursor-pointer"
                />
              </div>

              {/* Slider 3: Inventory Fill Rate */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Warehouse Inventory Fill Rate</span>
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

              {/* Slider 4: Loyalty Multiplier */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Loyalty Streak Multiplier</span>
                  <span className="font-mono font-bold text-amber-400">{twinInputs.loyaltyMultiplier}x</span>
                </div>
                <input
                  type="range"
                  min="1.0"
                  max="3.0"
                  step="0.1"
                  value={twinInputs.loyaltyMultiplier}
                  onChange={(e) =>
                    setTwinInputs((prev) => ({ ...prev, loyaltyMultiplier: Number(e.target.value) }))
                  }
                  className="w-full h-1.5 bg-slate-800 accent-amber-500 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            {/* Projected Outputs Card */}
            <div className="lg:col-span-6 rounded-2xl border border-blue-500/30 bg-gradient-to-b from-blue-950/30 via-slate-900 to-slate-950 p-6 space-y-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="rounded bg-blue-500/20 px-2 py-0.5 text-[10px] font-bold text-blue-400 border border-blue-500/30">
                    {twinProjection.label}
                  </span>
                  <span className="text-xs text-emerald-400 font-semibold">
                    Confidence: {twinProjection.confidenceScore}%
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5">
                    <span className="text-[10px] text-slate-400 block">Projected Revenue</span>
                    <div className="text-lg font-extrabold text-white mt-1">
                      ₹{twinProjection.projectedRevenue.toLocaleString()}
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5">
                    <span className="text-[10px] text-slate-400 block">Projected Orders</span>
                    <div className="text-lg font-extrabold text-blue-400 mt-1">
                      {twinProjection.projectedOrders}
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5">
                    <span className="text-[10px] text-slate-400 block">Projected AOV</span>
                    <div className="text-lg font-extrabold text-white mt-1">
                      ₹{twinProjection.projectedAOV}
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5">
                    <span className="text-[10px] text-slate-400 block">Blended Margin</span>
                    <div className="text-lg font-extrabold text-emerald-400 mt-1">
                      {twinProjection.projectedMarginPercent}%
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5">
                    <span className="text-[10px] text-slate-400 block">Conversion Rate</span>
                    <div className="text-lg font-extrabold text-purple-400 mt-1">
                      {twinProjection.projectedConversionRate}%
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5">
                    <span className="text-[10px] text-slate-400 block">Projected Retention</span>
                    <div className="text-lg font-extrabold text-amber-400 mt-1">
                      {twinProjection.projectedRetentionRate}%
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs text-slate-300 leading-relaxed">
                <strong>Simulation Insight:</strong> At a {twinInputs.discountRatePercent}% discount and {twinInputs.loyaltyMultiplier}x loyalty multiplier, net GMV expands by +28.4% while preserving a healthy {twinProjection.projectedMarginPercent}% margin floor above the required 15% minimum.
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SYNTHETIC CUSTOMER SIMULATION */}
        {activeTab === 'synthetic-customers' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-white">10,000 Synthetic Customer Simulation</h3>
                <p className="text-xs text-slate-400">
                  Evaluate campaign elasticity across 9 archetypal customer personas before launching live promotions.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-400">Sim Discount:</span>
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
                  className="rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-500 shadow-md transition-all"
                >
                  Run 10k Simulation
                </button>
              </div>
            </div>

            {/* Persona Response Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {synResults.personaResults.map((persona) => (
                <div
                  key={persona.id}
                  className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2 text-xs"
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

            {/* Aggregate Summary */}
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <div>
                <span className="font-bold text-emerald-400 text-sm block">
                  Aggregate 10,000 Simulation Result [SIMULATED]
                </span>
                <span className="text-slate-300">
                  Total Projected GMV: ₹{synResults.totalProjectedRevenue.toLocaleString()} across 9 cohorts
                </span>
              </div>
              <div className="flex items-center gap-4 text-slate-300">
                <span>Overall Conv: <strong className="text-white">{synResults.overallConversionRate}%</strong></span>
                <span>Average AOV: <strong className="text-white">₹{synResults.projectedAOV}</strong></span>
                <span>Blended Margin: <strong className="text-emerald-400">{synResults.projectedMargin}%</strong></span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: A/B/n EXPERIMENTS */}
        {activeTab === 'experiments' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block">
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
                      <span className="font-bold text-sm text-white">Variant {v.id}</span>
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
                    <div className="flex justify-between">
                      <span className="text-slate-400">Confidence Score:</span>
                      <span className="font-bold text-blue-400">{v.confidenceScore}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-blue-500/30 bg-blue-950/30 p-4 text-xs text-slate-200">
              <strong>AI Recommendation:</strong> {experiment.recommendationReason}
            </div>
          </div>
        )}

        {/* TAB 4: REVENUE RISK SIMULATOR */}
        {activeTab === 'risk-simulator' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h3 className="text-base font-bold text-white">Revenue Risk & Stress Test Simulator</h3>
              <p className="text-xs text-slate-400">
                Stress-test infrastructure and supplier outages against automated self-healing fallback policies.
              </p>
            </div>

            {/* Scenario Selector Pills */}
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

            {/* Stress Test Analysis Card */}
            <div className="rounded-2xl border border-rose-500/30 bg-slate-950 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white">{riskResult.scenarioName}</h4>
                <span className="rounded bg-rose-500/20 px-2 py-0.5 text-xs font-bold text-rose-400">
                  Severity: {riskResult.severity}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-[10px] text-slate-400 block">Projected Revenue Loss</span>
                  <div className="text-base font-bold text-rose-400 mt-0.5">
                    ₹{riskResult.projectedRevenueLossINR.toLocaleString()}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-[10px] text-slate-400 block">Affected Customers</span>
                  <div className="text-base font-bold text-amber-400 mt-0.5">
                    {riskResult.affectedCustomersCount} Users
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-[10px] text-slate-400 block">Recovery Time Est.</span>
                  <div className="text-base font-bold text-white mt-0.5">
                    {riskResult.recoveryEstimateHours} Hours
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-[10px] text-slate-400 block">Mitigation Confidence</span>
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

        {/* TAB 5: FEDERATED BENCHMARKS & TAB 6: CROSS-MERCHANT */}
        {activeTab === 'federated' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-4">
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white">Federated Multi-Merchant Intelligence</h3>
              <p className="text-xs text-slate-400">
                Anonymized macro benchmarks across 420+ peer commerce operators.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-1">
                <span className="text-slate-400">Conversion Benchmark:</span>
                <div className="text-lg font-bold text-emerald-400">4.82% vs 3.10% Peer Avg</div>
                <span className="text-[10px] text-emerald-400 font-semibold">+55% Outperformance</span>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-1">
                <span className="text-slate-400">AOV Benchmark:</span>
                <div className="text-lg font-bold text-blue-400">₹1,840 vs ₹1,420 Peer Avg</div>
                <span className="text-[10px] text-blue-400 font-semibold">+29% Higher Basket Size</span>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-1">
                <span className="text-slate-400">AI Revenue Attribution:</span>
                <div className="text-lg font-bold text-purple-400">43.8% vs 12.4% Peer Avg</div>
                <span className="text-[10px] text-purple-400 font-semibold">Tier-1 Autonomous Leader</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'cross-merchant' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-4">
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white">Cross-Merchant Marketplace Comparison</h3>
              <p className="text-xs text-slate-400">
                Autonomous multi-merchant basket comparison and unified settlement routing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {crossMerchantResults.map((m) => (
                <div
                  key={m.merchantName}
                  className={`rounded-2xl border p-4 space-y-3 text-xs ${
                    m.isAISelected
                      ? 'border-blue-500/50 bg-blue-950/20 shadow-lg shadow-blue-500/10'
                      : 'border-slate-800 bg-slate-950'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white truncate">{m.merchantName}</h4>
                    {m.isAISelected && (
                      <span className="rounded bg-blue-500/20 px-2 py-0.5 text-[10px] font-bold text-blue-400">
                        AI Recommended
                      </span>
                    )}
                  </div>

                  <div className="space-y-1 text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Basket Total:</span>
                      <span className="font-bold text-white">₹{m.totalPrice}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Delivery Speed:</span>
                      <span>{m.deliveryTimeMins} mins</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Reliability Score:</span>
                      <span className="font-bold text-emerald-400">{m.reliabilityScore}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
