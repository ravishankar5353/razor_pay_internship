'use client';

import React, { useState } from 'react';
import {
  Cpu,
  ShieldCheck,
  Brain,
  Zap,
  Activity,
  Handshake,
  TrendingUp,
  Search,
  Scale,
  DollarSign,
  Truck,
  CreditCard,
  HeartHandshake,
  Crown,
  FileCheck,
  Radio,
  Share2,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Info,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '@/lib/store';
import { AIAgent, KnowledgeGraphNode } from '@/types';

export default function AgentStudioPage() {
  const {
    agents,
    updateAgentStatus,
    activeDebate,
    kgNodes,
    kgLinks,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'agents' | 'debate' | 'arena' | 'graph'>('agents');
  const [selectedAgent, setSelectedAgent] = useState<AIAgent | null>(agents[0]);
  const [selectedKgNode, setSelectedKgNode] = useState<KnowledgeGraphNode | null>(kgNodes[0]);
  const [agentSearch, setAgentSearch] = useState('');

  const filteredAgents = agents.filter(
    (a) =>
      a.name.toLowerCase().includes(agentSearch.toLowerCase()) ||
      a.role.toLowerCase().includes(agentSearch.toLowerCase()) ||
      a.description.toLowerCase().includes(agentSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25">
                <Cpu className="h-4 w-4" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Agent Studio & Simulation Arena
              </h1>
              <span className="rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-xs font-bold text-indigo-400 border border-indigo-500/30">
                18 SPECIALIZED AGENTS
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Inspect agent permissions, spending limits, multi-agent debate synthesis, and knowledge graph linkages.
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/80 p-1">
            <button
              onClick={() => setActiveTab('agents')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === 'agents'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Cpu className="h-3.5 w-3.5" />
              <span>18 Agent Registry</span>
            </button>
            <button
              onClick={() => setActiveTab('debate')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === 'debate'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Brain className="h-3.5 w-3.5" />
              <span>Multi-Agent Debate</span>
            </button>
            <button
              onClick={() => setActiveTab('arena')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === 'arena'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Activity className="h-3.5 w-3.5" />
              <span>Simulation Arena</span>
            </button>
            <button
              onClick={() => setActiveTab('graph')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === 'graph'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>Knowledge Graph</span>
            </button>
          </div>
        </div>

        {/* TAB 1: 18 AGENTS REGISTRY */}
        {activeTab === 'agents' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Agent List */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter 18 agents by name or role..."
                  value={agentSearch}
                  onChange={(e) => setAgentSearch(e.target.value)}
                  className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
                />
              </div>

              <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-1">
                {filteredAgents.map((agent) => {
                  const isSelected = selectedAgent?.id === agent.id;
                  return (
                    <div
                      key={agent.id}
                      onClick={() => setSelectedAgent(agent)}
                      className={`cursor-pointer rounded-xl border p-3.5 transition-all ${
                        isSelected
                          ? 'border-blue-500/50 bg-blue-600/10 shadow-md shadow-blue-500/10'
                          : 'border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-900'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400 font-bold text-xs">
                            {agent.name.charAt(0)}
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white">{agent.name}</h4>
                            <span className="text-[10px] text-slate-400">{agent.role}</span>
                          </div>
                        </div>
                        <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                          {agent.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                        {agent.description}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between pt-2 border-t border-slate-800/80 text-[10px] text-slate-500">
                        <span>Tasks: {agent.tasksCompleted}</span>
                        <span className="font-semibold text-blue-400">Rating: {agent.performanceRating}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Detailed Agent Inspector */}
            {selectedAgent && (
              <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-lg">
                      {selectedAgent.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-bold text-white">{selectedAgent.name}</h2>
                        <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-xs font-bold text-emerald-400">
                          {selectedAgent.status}
                        </span>
                      </div>
                      <p className="text-xs text-blue-400 font-medium">{selectedAgent.role}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      const next = selectedAgent.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
                      updateAgentStatus(selectedAgent.id, next);
                      setSelectedAgent((prev) => (prev ? { ...prev, status: next } : null));
                      showToast(`Agent ${selectedAgent.name} status set to ${next}`);
                    }}
                    className="rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700 transition-colors"
                  >
                    {selectedAgent.status === 'ACTIVE' ? 'Pause Agent' : 'Activate Agent'}
                  </button>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
                    <span className="text-[10px] text-slate-400 block">Performance Rating</span>
                    <span className="text-sm font-bold text-blue-400">{selectedAgent.performanceRating}%</span>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
                    <span className="text-[10px] text-slate-400 block">Success Rate</span>
                    <span className="text-sm font-bold text-emerald-400">{selectedAgent.successRate}%</span>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
                    <span className="text-[10px] text-slate-400 block">Revenue Impact</span>
                    <span className="text-sm font-bold text-white">₹{selectedAgent.revenueImpact.toLocaleString()}</span>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
                    <span className="text-[10px] text-slate-400 block">Avg Response Time</span>
                    <span className="text-sm font-bold text-purple-400">{selectedAgent.avgResponseTimeMs}ms</span>
                  </div>
                </div>

                {/* Governance & Policy Bounds */}
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2 text-xs">
                  <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-slate-300">
                    <ShieldCheck className="h-4 w-4 text-blue-400" />
                    <span>Governance & Spending Boundaries</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-2 text-slate-400">
                    <div>
                      <span>Max Spending Limit:</span>
                      <div className="font-bold text-white mt-0.5">₹{selectedAgent.spendingLimit.toLocaleString()}</div>
                    </div>
                    <div>
                      <span>Approval Requirement:</span>
                      <div className="font-bold text-white mt-0.5">{selectedAgent.approvalRequirement}</div>
                    </div>
                  </div>
                </div>

                {/* Allowed Actions & Permissions */}
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                    Granted Permissions & Allowed Actions
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedAgent.allowedActions.map((act) => (
                      <span
                        key={act}
                        className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1 text-xs text-slate-300 font-medium"
                      >
                        {act}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recent Actions Ledger */}
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                    Recent Verified Actions Ledger
                  </span>
                  <div className="space-y-1.5">
                    {selectedAgent.recentActions.map((act, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs"
                      >
                        <div>
                          <span className="font-semibold text-white block">{act.action}</span>
                          <span className="text-[10px] text-slate-400">Target: {act.target} • {act.timestamp}</span>
                        </div>
                        <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                          {act.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MULTI-AGENT DEBATE ARENA */}
        {activeTab === 'debate' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-400 block">
                Multi-Agent Conflict Resolution & Consensus
              </span>
              <h2 className="text-xl font-bold text-white mt-1">{activeDebate.topic}</h2>
              <p className="text-xs text-slate-400 mt-1">
                Growth, Pricing, Retention, and Supply Chain Agents generate competing proposals. The Orchestrator resolves consensus.
              </p>
            </div>

            {/* Competing Agent Proposals Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeDebate.proposals.map((prop) => (
                <div
                  key={prop.agentRole}
                  className="rounded-2xl border border-slate-800 bg-slate-950 p-5 space-y-3 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-blue-400">{prop.agentName}</span>
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-300">
                        {prop.agentRole}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-white mt-2">&ldquo;{prop.strategy}&rdquo;</h4>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                      <strong>Evidence:</strong> {prop.evidence}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-800 text-[11px]">
                    <div>
                      <span className="text-slate-400 text-[10px] block">Impact</span>
                      <span className="font-bold text-emerald-400">{prop.expectedImpact}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block">Confidence</span>
                      <span className="font-bold text-white">{prop.confidence}%</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block">Risk</span>
                      <span className="font-bold text-blue-400">{prop.risk}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Orchestrator Final Consensus Box */}
            <div className="rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-950 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-emerald-400" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Orchestrator Consensus Decision
                  </h3>
                </div>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-400 border border-emerald-500/30">
                  Consensus Score: {activeDebate.orchestratorSynthesis.consensusScore}%
                </span>
              </div>

              <h4 className="text-base font-extrabold text-white">
                {activeDebate.orchestratorSynthesis.selectedStrategy}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>Synthesis Rationale:</strong> {activeDebate.orchestratorSynthesis.rationale}
              </p>
            </div>
          </div>
        )}

        {/* TAB 3: SIMULATION ARENA FLOW */}
        {activeTab === 'arena' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h3 className="text-base font-bold text-white">Agent Simulation Arena</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Real-time event propagation and inter-agent message passing during autonomous checkout.
              </p>
            </div>

            <div className="space-y-4 max-w-2xl mx-auto">
              {[
                { from: 'AI Buyer', to: 'Shopping Agent', msg: 'Parse natural-language constraints for ₹2500 grocery pack' },
                { from: 'Shopping Agent', to: 'Negotiation Agent', msg: 'Initiate dynamic bundle concession session' },
                { from: 'Negotiation Agent', to: 'Pricing Agent', msg: 'Verify margin floor bounds for ₹1825 settlement' },
                { from: 'Pricing Agent', to: 'Policy Engine', msg: 'Validate spending cap and monthly allowance limit' },
                { from: 'Policy Engine', to: 'Autonomous Payment Agent', msg: 'Auto-approve transaction & execute token handshake' },
                { from: 'Payment Agent', to: 'Immutable Audit Ledger', msg: 'Commit cryptographic decision block to chain' },
              ].map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-blue-400 font-bold">0{idx + 1}</span>
                    <div>
                      <div className="flex items-center gap-2 font-bold text-white">
                        <span>{step.from}</span>
                        <ArrowRight className="h-3 w-3 text-slate-500" />
                        <span className="text-blue-400">{step.to}</span>
                      </div>
                      <p className="text-slate-400 text-[11px] mt-0.5">{step.msg}</p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold">
                    <CheckCircle2 className="h-3 w-3" />
                    DISPATCHED
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: INTERACTIVE KNOWLEDGE GRAPH */}
        {activeTab === 'graph' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-white">Commerce Knowledge Graph</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Click nodes to inspect semantic entity linkages across Customer ↔ Product ↔ Campaign ↔ Order ↔ Revenue ↔ Agent.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* SVG Node Canvas */}
              <div className="lg:col-span-8 rounded-2xl border border-slate-800 bg-slate-950 p-4 flex items-center justify-center min-h-[380px] relative overflow-hidden">
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 w-full">
                  {kgNodes.map((node) => {
                    const isSelected = selectedKgNode?.id === node.id;
                    return (
                      <button
                        key={node.id}
                        onClick={() => setSelectedKgNode(node)}
                        className={`rounded-xl border p-3 text-left transition-all ${
                          isSelected
                            ? 'border-blue-500 bg-blue-600/20 text-white shadow-lg shadow-blue-500/20 scale-105'
                            : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[9px] font-bold text-blue-400 block mb-1">
                          {node.type}
                        </span>
                        <h5 className="text-xs font-bold truncate">{node.label}</h5>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Node Inspector Panel */}
              <div className="lg:col-span-4 rounded-2xl border border-slate-800 bg-slate-950 p-5 space-y-4">
                {selectedKgNode ? (
                  <>
                    <div className="border-b border-slate-800 pb-3">
                      <span className="rounded-full bg-blue-500/20 px-2 py-0.5 text-[10px] font-bold text-blue-400 border border-blue-500/30">
                        {selectedKgNode.type} Node
                      </span>
                      <h4 className="text-sm font-bold text-white mt-2">{selectedKgNode.label}</h4>
                    </div>

                    {selectedKgNode.metrics && (
                      <div className="space-y-2 text-xs">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                          Associated Graph Attributes
                        </span>
                        <div className="space-y-1.5">
                          {Object.entries(selectedKgNode.metrics).map(([k, v]) => (
                            <div
                              key={k}
                              className="flex justify-between rounded-lg bg-slate-900 p-2 text-xs"
                            >
                              <span className="text-slate-400">{k}:</span>
                              <span className="font-bold text-white">{v}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="py-20 text-center text-xs text-slate-500">
                    Click any node in the Knowledge Graph to inspect its attributes.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
