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
} from 'lucide-react';
import { useApp } from '@/lib/store';
import { SpendingPolicy, DecisionLedgerEntry } from '@/types';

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
    'policy' | 'approvals' | 'ledger' | 'fairness' | 'healing'
  >('policy');

  // Policy edit state
  const [editedPolicy, setEditedPolicy] = useState<SpendingPolicy>(policy);
  const [ledgerSearch, setLedgerSearch] = useState('');
  const [selectedLedgerEntry, setSelectedLedgerEntry] = useState<DecisionLedgerEntry | null>(
    decisionLedger[0] || null
  );

  const filteredLedger = decisionLedger.filter(
    (entry) =>
      entry.actionId.toLowerCase().includes(ledgerSearch.toLowerCase()) ||
      entry.agentName.toLowerCase().includes(ledgerSearch.toLowerCase()) ||
      entry.intent.toLowerCase().includes(ledgerSearch.toLowerCase()) ||
      entry.actionTaken.toLowerCase().includes(ledgerSearch.toLowerCase())
  );

  const pendingApprovals = approvals.filter((a) => a.status === 'PENDING');

  const handleSavePolicy = () => {
    updatePolicy(editedPolicy);
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/25">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Trust Center & Governance OS
              </h1>
              <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-400 border border-emerald-500/30">
                100% EXPLAINABLE & AUDITED
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Immutable AI decision ledger, policy boundaries, approval queues, algorithmic fairness, and self-healing resilience.
            </p>
          </div>

          {/* Sub-Tabs */}
          <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/80 p-1 overflow-x-auto scrollbar-none">
            {[
              { id: 'policy', label: 'Policy Center', icon: Sliders },
              { id: 'approvals', label: `Approval Queue (${pendingApprovals.length})`, icon: Clock },
              { id: 'ledger', label: 'AI Decision Ledger', icon: FileText },
              { id: 'fairness', label: 'Fairness Center', icon: Scale },
              { id: 'healing', label: 'Self-Healing Engine', icon: Zap },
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

        {/* TAB 1: POLICY CENTER */}
        {activeTab === 'policy' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Policy Parameters Editor */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-6">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Configured Spending & Margin Boundaries
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  AI operates strictly within these merchant-defined financial fences.
                </p>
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
                  <span className="text-[10px] text-slate-500">Amounts &le; ₹500 execute without manual gate</span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <label className="text-slate-400">Maximum Transaction Limit (INR)</label>
                  <input
                    type="number"
                    value={editedPolicy.maximumTransactionLimit}
                    onChange={(e) =>
                      setEditedPolicy((prev) => ({
                        ...prev,
                        maximumTransactionLimit: Number(e.target.value),
                      }))
                    }
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 p-2.5 text-white font-mono font-bold focus:border-blue-500 focus:outline-none"
                  />
                  <span className="text-[10px] text-slate-500">Hard stop ceiling for single checkout</span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <label className="text-slate-400">Max Allowed Discount (%)</label>
                  <input
                    type="number"
                    value={editedPolicy.maxAllowedDiscountPercent}
                    onChange={(e) =>
                      setEditedPolicy((prev) => ({
                        ...prev,
                        maxAllowedDiscountPercent: Number(e.target.value),
                      }))
                    }
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 p-2.5 text-white font-mono font-bold focus:border-blue-500 focus:outline-none"
                  />
                  <span className="text-[10px] text-slate-500">Dynamic negotiation concession ceiling</span>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-slate-800">
                <button
                  onClick={handleSavePolicy}
                  className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-500 transition-all shadow-md shadow-blue-600/20"
                >
                  Save & Sign Policy
                </button>
              </div>
            </div>

            {/* Policy Intelligence & Recommendations */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
                <Zap className="h-4 w-4 text-amber-400" />
                <span>AI Policy Adaptation Recommendations</span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                AI agents continuously evaluate transaction velocity and recommend policy adjustments. Changes require explicit merchant action.
              </p>

              <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-4 space-y-2 text-xs">
                <span className="font-bold text-amber-400 block">Suggested Optimization</span>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  Increasing the auto-approval threshold from ₹500 to ₹750 for Platinum loyalty tier customers would eliminate 82% of checkout approval friction while keeping chargeback risk below 0.02%.
                </p>
                <button
                  onClick={() => {
                    setEditedPolicy((prev) => ({ ...prev, perTransactionAutoApprovalLimit: 750 }));
                    updatePolicy({ perTransactionAutoApprovalLimit: 750 });
                  }}
                  className="rounded-lg bg-amber-500/20 px-3 py-1.5 text-xs font-bold text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 transition-colors"
                >
                  Apply Recommendation (Set ₹750)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: APPROVAL QUEUE */}
        {activeTab === 'approvals' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white">Merchant Action Approval Queue</h3>
              <p className="text-xs text-slate-400">
                High-value autonomous campaigns, supplier reorders, and custom discounts awaiting human confirmation.
              </p>
            </div>

            <div className="space-y-3">
              {approvals.map((req) => (
                <div
                  key={req.id}
                  className="rounded-2xl border border-slate-800 bg-slate-950 p-5 space-y-3 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1 max-w-2xl">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-blue-400">[{req.type}]</span>
                      <h4 className="text-sm font-bold text-white">{req.title}</h4>
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                          req.status === 'PENDING'
                            ? 'bg-amber-500/20 text-amber-400'
                            : req.status === 'APPROVED'
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {req.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{req.description}</p>
                    <div className="text-[11px] text-slate-400 flex items-center gap-3 pt-1">
                      <span>Agent: {req.agentName}</span>
                      <span>•</span>
                      <span>Amount: ₹{req.amount.toLocaleString()}</span>
                      <span>•</span>
                      <span className="text-emerald-400">Risk: {req.riskLevel}</span>
                    </div>
                  </div>

                  {req.status === 'PENDING' && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => resolveApproval(req.id, 'APPROVED')}
                        className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500 transition-all shadow-md shadow-emerald-600/20"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Approve</span>
                      </button>
                      <button
                        onClick={() => resolveApproval(req.id, 'REJECTED')}
                        className="flex items-center gap-1.5 rounded-xl bg-slate-800 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-red-600 hover:text-white transition-all"
                      >
                        <XCircle className="h-4 w-4" />
                        <span>Reject</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: IMMUTABLE DECISION LEDGER */}
        {activeTab === 'ledger' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-white">Immutable AI Decision Ledger</h3>
                <p className="text-xs text-slate-400">
                  Cryptographically verifiable block log of every single agent action, policy evaluation, and explainability reasoning.
                </p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search ledger by Action ID, agent..."
                  value={ledgerSearch}
                  onChange={(e) => setLedgerSearch(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Ledger List */}
              <div className="lg:col-span-6 space-y-2 max-h-[65vh] overflow-y-auto pr-1">
                {filteredLedger.map((entry) => {
                  const isSelected = selectedLedgerEntry?.id === entry.id;
                  return (
                    <div
                      key={entry.id}
                      onClick={() => setSelectedLedgerEntry(entry)}
                      className={`cursor-pointer rounded-xl border p-3.5 transition-all text-xs space-y-1.5 ${
                        isSelected
                          ? 'border-blue-500 bg-blue-600/10 shadow-md'
                          : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-blue-400">{entry.actionId}</span>
                        <span className="text-[10px] text-slate-500">{entry.timestamp}</span>
                      </div>
                      <h4 className="font-semibold text-white">{entry.intent}</h4>
                      <p className="text-slate-400 text-[11px] line-clamp-1">{entry.actionTaken}</p>
                      <div className="flex items-center justify-between pt-1 border-t border-slate-800/80 text-[10px] text-slate-500">
                        <span>Agent: {entry.agentName}</span>
                        <span className="text-emerald-400 font-semibold">{entry.policyResult}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Ledger Deep Inspector */}
              {selectedLedgerEntry && (
                <div className="lg:col-span-6 rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-4 text-xs">
                  <div className="border-b border-slate-800 pb-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-bold text-blue-400">
                        {selectedLedgerEntry.actionId}
                      </span>
                      <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                        {selectedLedgerEntry.executionResult}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white mt-2">{selectedLedgerEntry.intent}</h4>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Autonomous Action Taken:
                    </span>
                    <p className="text-slate-200 bg-slate-900 p-3 rounded-xl border border-slate-800 leading-relaxed">
                      {selectedLedgerEntry.actionTaken}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 block">
                      Why Decisions Happened (Explainability):
                    </span>
                    <p className="text-slate-300 bg-purple-950/20 p-3 rounded-xl border border-purple-500/30 leading-relaxed">
                      {selectedLedgerEntry.explainabilityReason}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-800 text-[11px]">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Policy Gate Status:</span>
                      <span className="font-bold text-emerald-400">{selectedLedgerEntry.policyResult}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Risk Score:</span>
                      <span className="font-bold text-white">{selectedLedgerEntry.riskScore}/100</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: AI FAIRNESS CENTER */}
        {activeTab === 'fairness' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white">AI Fairness & Algorithmic Ethics Monitor</h3>
              <p className="text-xs text-slate-400">
                Audits recommendations and dynamic discounts to eliminate discriminatory pricing and demographic bias.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                <span className="text-slate-400 block text-[10px]">Overall Fairness Score</span>
                <div className="text-xl font-extrabold text-emerald-400 mt-1">
                  {fairnessReport.fairnessScore}%
                </div>
                <span className="text-[10px] text-emerald-400 font-semibold">Tier-1 Ethical Rating</span>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                <span className="text-slate-400 block text-[10px]">Premium Upsell Bias</span>
                <div className="text-xl font-extrabold text-blue-400 mt-1">
                  {fairnessReport.recommendationBias.premiumUpsellBias}%
                </div>
                <span className="text-[10px] text-slate-400">Below 5% threshold</span>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                <span className="text-slate-400 block text-[10px]">Discount Distribution</span>
                <div className="text-xl font-extrabold text-purple-400 mt-1">
                  {fairnessReport.recommendationBias.discountDistributionScore}%
                </div>
                <span className="text-[10px] text-emerald-400 font-semibold">Equitable Spread</span>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                <span className="text-slate-400 block text-[10px]">Suspicious Targeting</span>
                <div className="text-xl font-extrabold text-emerald-400 mt-1">
                  {fairnessReport.recommendationBias.suspiciousTargetingScore}%
                </div>
                <span className="text-[10px] text-slate-400">Zero Flags</span>
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                Detected Disparity Issues & Corrective Actions
              </span>
              {fairnessReport.detectedIssues.map((iss) => (
                <div
                  key={iss.id}
                  className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-400">Issue #{iss.id} ({iss.severity})</span>
                    <span className="text-slate-400">Segment: {iss.affectedSegment}</span>
                  </div>
                  <p className="text-slate-300">{iss.description}</p>
                  <div className="pt-2 border-t border-slate-800 text-[11px] text-emerald-400">
                    <strong>Recommended Correction:</strong> {iss.recommendedCorrection}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: SELF-HEALING ENGINE */}
        {activeTab === 'healing' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">Self-Healing Commerce Engine</h3>
                <p className="text-xs text-slate-400">
                  Automated Failure Detection → Diagnosis → Recovery Plan → Governance Check → Fallback Execution
                </p>
              </div>

              <button
                onClick={async () => {
                  await triggerSelfHealingFailure('PAYMENT_GATEWAY_TIMEOUT');
                }}
                className="flex items-center gap-2 rounded-xl bg-amber-500/20 px-4 py-2 text-xs font-bold text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 transition-all"
              >
                <Zap className="h-3.5 w-3.5" />
                <span>Simulate Gateway Latency Failure</span>
              </button>
            </div>

            <div className="space-y-4">
              {selfHealingEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="rounded-2xl border border-slate-800 bg-slate-950 p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-blue-400">{evt.id}</span>
                      <h4 className="text-sm font-bold text-white">
                        {evt.failureType.replace(/_/g, ' ')}
                      </h4>
                    </div>
                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-xs font-bold text-emerald-400">
                      {evt.resultStatus} ({evt.executionTimeMs}ms)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 space-y-1">
                      <span className="text-[10px] text-slate-400 block font-bold uppercase">Detection & Details</span>
                      <p className="text-slate-300 text-[11px]">{evt.detectionDetails}</p>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 space-y-1">
                      <span className="text-[10px] text-slate-400 block font-bold uppercase">Root-Cause Diagnosis</span>
                      <p className="text-slate-300 text-[11px]">{evt.diagnosis}</p>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 space-y-1">
                      <span className="text-[10px] text-emerald-400 block font-bold uppercase">Fallback Executed</span>
                      <p className="text-slate-300 text-[11px]">{evt.fallbackStrategyExecuted}</p>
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
