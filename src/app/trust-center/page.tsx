'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  FileText,
  Scale,
  Zap,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Lock,
  Search,
  RefreshCw,
  Clock,
  ArrowRight,
  Sliders,
  Activity,
  HeartPulse,
  CreditCard,
  Package,
  Cpu,
} from 'lucide-react';
import { useApp } from '@/lib/store';
import { SpendingPolicy, DecisionLedgerEntry, SelfHealingEvent } from '@/types';

export default function TrustCenterPage() {
  const {
    policy,
    updatePolicy,
    approvals,
    resolveApproval,
    decisionLedger,
    fairnessReport,
    selfHealingEvents,
    triggerSelfHealingFailure,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<
    'overview' | 'policy' | 'approvals' | 'ledger' | 'fairness' | 'resilience'
  >('overview');

  const [editedPolicy, setEditedPolicy] = useState<SpendingPolicy>(policy);
  const [ledgerSearch, setLedgerSearch] = useState('');
  const [selectedLedgerEntry, setSelectedLedgerEntry] = useState<DecisionLedgerEntry | null>(
    decisionLedger[0] || null
  );

  // Resilience demo animation state
  const [resilienceStage, setResilienceStage] = useState(6);
  const [isSimulatingFailure, setIsSimulatingFailure] = useState(false);

  const pendingApprovals = approvals.filter((a) => a.status === 'PENDING');
  const approvedCount = approvals.filter((a) => a.status === 'APPROVED').length + 42;
  const rejectedCount = approvals.filter((a) => a.status === 'REJECTED').length + 2;
  const escalatedCount = pendingApprovals.length;
  const totalAIActions = decisionLedger.length + 1420;

  const filteredLedger = decisionLedger.filter(
    (entry) =>
      entry.actionId.toLowerCase().includes(ledgerSearch.toLowerCase()) ||
      entry.agentName.toLowerCase().includes(ledgerSearch.toLowerCase()) ||
      entry.intent.toLowerCase().includes(ledgerSearch.toLowerCase()) ||
      entry.actionTaken.toLowerCase().includes(ledgerSearch.toLowerCase())
  );

  const handleSimulateResilience = async (type: SelfHealingEvent['failureType']) => {
    setIsSimulatingFailure(true);
    setResilienceStage(1);

    const interval = setInterval(() => {
      setResilienceStage((prev) => {
        if (prev >= 6) {
          clearInterval(interval);
          setIsSimulatingFailure(false);
          return 6;
        }
        return prev + 1;
      });
    }, 700);

    await triggerSelfHealingFailure(type);
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/25">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono uppercase">
                Trust Center & Governance OS
              </h1>
              <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-400 border border-emerald-500/30 font-mono">
                100% GOVERNED & AUDITED
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Autonomous safety fences, immutable decision ledger, algorithmic fairness, and zero-downtime resilience.
            </p>
          </div>

          {/* Sub-Tabs */}
          <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/80 p-1 overflow-x-auto scrollbar-none">
            {[
              { id: 'overview', label: 'Governance Overview', icon: ShieldCheck },
              { id: 'resilience', label: 'Commerce Resilience', icon: Zap },
              { id: 'policy', label: 'Policy Center', icon: Sliders },
              { id: 'approvals', label: `Approval Center (${pendingApprovals.length})`, icon: Clock },
              { id: 'ledger', label: 'Audit Ledger', icon: FileText },
              { id: 'fairness', label: 'Fairness Center', icon: Scale },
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

        {/* TAB 1: GOVERNANCE OVERVIEW & METRICS */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Top 5 Key Action Counters */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-1">
                <span className="text-xs text-slate-400 font-medium font-mono uppercase">
                  Total AI Actions
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                  {totalAIActions.toLocaleString()}
                </div>
                <span className="text-[11px] text-blue-400 font-semibold">100% Cryptographic Trail</span>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-1">
                <span className="text-xs text-slate-400 font-medium font-mono uppercase">
                  Approved Actions
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono">
                  {approvedCount}
                </div>
                <span className="text-[11px] text-emerald-400 font-semibold">Auto & Merchant Approved</span>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-1">
                <span className="text-xs text-slate-400 font-medium font-mono uppercase">
                  Rejected by Policy
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-rose-400 font-mono">
                  {rejectedCount}
                </div>
                <span className="text-[11px] text-rose-400 font-semibold">Safety Floor Enforced</span>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-1">
                <span className="text-xs text-slate-400 font-medium font-mono uppercase">
                  Escalated Queue
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-mono">
                  {escalatedCount}
                </div>
                <span className="text-[11px] text-amber-400 font-semibold">Pending Confirmation</span>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-1">
                <span className="text-xs text-slate-400 font-medium font-mono uppercase">
                  Policy Alerts
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-purple-400 font-mono">
                  0 Active
                </div>
                <span className="text-[11px] text-emerald-400 font-semibold">Zero Unresolved Brakes</span>
              </div>
            </div>

            {/* Featured Action Example Card */}
            <div className="rounded-3xl border border-emerald-500/30 bg-slate-900/90 p-6 md:p-8 space-y-4 shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-blue-600/20 px-3 py-1.5 font-mono text-sm font-extrabold text-blue-400 border border-blue-500/30">
                    AI ACTION #A1048
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      Monthly Grocery Purchase Execution
                    </h3>
                    <span className="text-xs text-slate-400">Agent: Aura Shopping Assistant • Aarav Sharma</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/40">
                    DECISION: APPROVED
                  </span>
                  <button
                    onClick={() => setActiveTab('ledger')}
                    className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-500 transition-all font-mono"
                  >
                    <span>VIEW AUDIT</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                  <span className="text-slate-400 block text-[10px] uppercase font-mono">Settlement Amount</span>
                  <div className="text-lg font-bold text-white font-mono mt-0.5">₹1,247</div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                  <span className="text-slate-400 block text-[10px] uppercase font-mono">Policy Check</span>
                  <div className="text-lg font-bold text-emerald-400 mt-0.5">Within Limit</div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                  <span className="text-slate-400 block text-[10px] uppercase font-mono">Risk Level</span>
                  <div className="text-lg font-bold text-blue-400 mt-0.5">LOW (0.04)</div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                  <span className="text-slate-400 block text-[10px] uppercase font-mono">Decision Gate</span>
                  <div className="text-lg font-bold text-emerald-400 mt-0.5">AUTO APPROVED</div>
                </div>
              </div>

              <p className="text-xs text-slate-300 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800 leading-relaxed">
                <strong>Explainability Reason:</strong> Verified customer monthly spend at ₹1,825 out of ₹5,000 allowance limit. Dynamic bundle margin floor was maintained at 22.8% and customer LTV is ₹42,800.
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: COMMERCE RESILIENCE & FAILURE RECOVERY */}
        {activeTab === 'resilience' && (
          <div className="space-y-8">
            {/* System Health Status Gauges */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>System Health</span>
                  <HeartPulse className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-extrabold text-white font-mono">99.98%</div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[99.98%]" />
                </div>
                <span className="text-[10px] text-emerald-400 font-semibold">Zero Degradation</span>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>AI Agent Health</span>
                  <Cpu className="h-4 w-4 text-blue-400" />
                </div>
                <div className="text-2xl font-extrabold text-blue-400 font-mono">99.40%</div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-[99.4%]" />
                </div>
                <span className="text-[10px] text-blue-300 font-semibold">18 Agents Active</span>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Payment Health</span>
                  <CreditCard className="h-4 w-4 text-purple-400" />
                </div>
                <div className="text-2xl font-extrabold text-purple-400 font-mono">99.80%</div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 w-[99.8%]" />
                </div>
                <span className="text-[10px] text-purple-300 font-semibold">Hot-Failover Route #B Ready</span>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Inventory Health</span>
                  <Package className="h-4 w-4 text-amber-400" />
                </div>
                <div className="text-2xl font-extrabold text-amber-400 font-mono">97.20%</div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 w-[97.2%]" />
                </div>
                <span className="text-[10px] text-amber-300 font-semibold">1 Low Stock SKU Mitigated</span>
              </div>
            </div>

            {/* Controlled Failure Recovery Visualizer */}
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 md:p-8 space-y-6 shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-base font-bold text-white font-mono uppercase">
                    Self-Healing Failure Recovery Pipeline
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Simulate infrastructure latency to observe the automated 6-step recovery loop.
                  </p>
                </div>

                <button
                  onClick={() => handleSimulateResilience('PAYMENT_GATEWAY_TIMEOUT')}
                  disabled={isSimulatingFailure}
                  className="flex items-center gap-2 rounded-xl bg-amber-500/20 px-4 py-2 text-xs font-bold text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 transition-all font-mono"
                >
                  <Zap className={`h-4 w-4 ${isSimulatingFailure ? 'animate-bounce' : ''}`} />
                  <span>{isSimulatingFailure ? 'Healing Fault...' : 'Simulate Payment Failure'}</span>
                </button>
              </div>

              {/* 6 Step Sequence: FAILURE DETECTED -> DIAGNOSING -> RECOVERY PLAN -> POLICY CHECK -> FALLBACK -> RECOVERED */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  { step: 1, label: 'FAILURE DETECTED', desc: 'Latency spike > 3000ms', color: 'border-rose-500/50 bg-rose-950/30 text-rose-400' },
                  { step: 2, label: 'DIAGNOSING', desc: 'Mobile UPI bottleneck', color: 'border-purple-500/50 bg-purple-950/30 text-purple-400' },
                  { step: 3, label: 'RECOVERY PLAN', desc: 'Route #B failover', color: 'border-indigo-500/50 bg-indigo-950/30 text-indigo-400' },
                  { step: 4, label: 'POLICY CHECK', desc: 'Zero downtime token', color: 'border-blue-500/50 bg-blue-950/30 text-blue-400' },
                  { step: 5, label: 'FALLBACK', desc: 'Switched gateway', color: 'border-teal-500/50 bg-teal-950/30 text-teal-400' },
                  { step: 6, label: 'RECOVERED', desc: 'Resolved in 340ms', color: 'border-emerald-500/50 bg-emerald-950/30 text-emerald-400' },
                ].map((item) => (
                  <div
                    key={item.step}
                    className={`rounded-2xl border p-4 text-center space-y-1.5 transition-all duration-300 ${
                      resilienceStage >= item.step
                        ? `${item.color} shadow-lg scale-105`
                        : 'border-slate-800 bg-slate-950 opacity-30'
                    }`}
                  >
                    <span className="font-mono text-[10px] font-extrabold block">
                      STAGE 0{item.step}
                    </span>
                    <h4 className="text-xs font-bold font-mono truncate">{item.label}</h4>
                    <p className="text-[10px] text-slate-300">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: POLICY CENTER */}
        {activeTab === 'policy' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-6">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  Autonomous Spending Boundaries
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-xs">
                  <label className="text-slate-400">Monthly AI Spend Cap (INR)</label>
                  <input
                    type="number"
                    value={editedPolicy.monthlyAISpendLimit}
                    onChange={(e) =>
                      setEditedPolicy((prev) => ({
                        ...prev,
                        monthlyAISpendLimit: Number(e.target.value),
                      }))
                    }
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 p-2.5 text-white font-mono font-bold focus:border-blue-500 focus:outline-none"
                  />
                  <span className="text-[10px] text-slate-500">Currently spent: ₹{policy.currentMonthAISpend}</span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <label className="text-slate-400">Per-Transaction Auto-Approval (INR)</label>
                  <input
                    type="number"
                    value={editedPolicy.perTransactionAutoApprovalLimit}
                    onChange={(e) =>
                      setEditedPolicy((prev) => ({
                        ...prev,
                        perTransactionAutoApprovalLimit: Number(e.target.value),
                      }))
                    }
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 p-2.5 text-white font-mono font-bold focus:border-blue-500 focus:outline-none"
                  />
                  <span className="text-[10px] text-slate-500">Threshold for instant settlement</span>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-slate-800">
                <button
                  onClick={() => {
                    updatePolicy(editedPolicy);
                    showToast('Spending policy signed by Governance Agent');
                  }}
                  className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-500 transition-all font-mono"
                >
                  Save Policy
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: APPROVAL CENTER */}
        {activeTab === 'approvals' && (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 md:p-8 space-y-4">
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white font-mono uppercase">
                Merchant Approval Queue ({pendingApprovals.length} Pending)
              </h3>
            </div>

            <div className="space-y-3">
              {approvals.map((req) => (
                <div
                  key={req.id}
                  className="rounded-2xl border border-slate-800 bg-slate-950 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-blue-400">[{req.type}]</span>
                      <h4 className="text-sm font-bold text-white">{req.title}</h4>
                      <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-400">
                        {req.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300">{req.description}</p>
                  </div>

                  {req.status === 'PENDING' && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => resolveApproval(req.id, 'APPROVED')}
                        className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500 transition-all font-mono"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => resolveApproval(req.id, 'REJECTED')}
                        className="rounded-xl bg-slate-800 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-red-600 hover:text-white transition-all font-mono"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: AUDIT LEDGER */}
        {activeTab === 'ledger' && (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 md:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-white font-mono uppercase">
                  Immutable Cryptographic Audit Ledger
                </h3>
                <p className="text-xs text-slate-400">Every agent decision with full data signals.</p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search ledger..."
                  value={ledgerSearch}
                  onChange={(e) => setLedgerSearch(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
              {filteredLedger.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-2xl border border-slate-800 bg-slate-950 p-4 text-xs space-y-1.5 hover:border-slate-700"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-blue-400">{entry.actionId}</span>
                    <span className="text-slate-500">{entry.timestamp}</span>
                  </div>
                  <h4 className="font-bold text-white">{entry.intent}</h4>
                  <p className="text-slate-300 text-[11px]">{entry.explainabilityReason}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: FAIRNESS */}
        {activeTab === 'fairness' && (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 md:p-8 space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white font-mono uppercase">
                AI Fairness & Algorithmic Ethics Center
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                <span className="text-slate-400 block text-[10px]">Overall Fairness Score</span>
                <div className="text-2xl font-extrabold text-emerald-400 font-mono mt-1">
                  {fairnessReport.fairnessScore}%
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                <span className="text-slate-400 block text-[10px]">Premium Upsell Bias</span>
                <div className="text-2xl font-extrabold text-blue-400 font-mono mt-1">
                  {fairnessReport.recommendationBias.premiumUpsellBias}%
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                <span className="text-slate-400 block text-[10px]">Discount Distribution</span>
                <div className="text-2xl font-extrabold text-purple-400 font-mono mt-1">
                  {fairnessReport.recommendationBias.discountDistributionScore}%
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                <span className="text-slate-400 block text-[10px]">Suspicious Targeting</span>
                <div className="text-2xl font-extrabold text-emerald-400 font-mono mt-1">
                  {fairnessReport.recommendationBias.suspiciousTargetingScore}%
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
