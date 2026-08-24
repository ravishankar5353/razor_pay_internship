'use client';

import React, { useState } from 'react';
import { FileText, Search, ShieldCheck, ArrowRight, Lock } from 'lucide-react';
import { useApp } from '@/lib/store';
import { AccessDenied } from '@/components/AccessDenied';

export default function AdminAuditPage() {
  const { currentUser, decisionLedger } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  if (currentUser && currentUser.role !== 'admin') {
    return <AccessDenied requiredRole="admin" />;
  }

  const filteredLedger = decisionLedger.filter(
    (entry) =>
      entry.actionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.agentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.intent.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.actionTaken.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg">
                <FileText className="h-4 w-4" />
              </span>
              <h1 className="text-2xl font-extrabold text-white font-mono uppercase tracking-tight">
                Immutable Cryptographic Audit Ledger
              </h1>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Verifiable audit trail of every autonomous agent decision, policy evaluation, and financial settlement.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search action ID, agent, intent..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none font-mono"
            />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 space-y-4 shadow-2xl">
          <div className="space-y-3">
            {filteredLedger.map((entry) => (
              <div
                key={entry.id}
                className="rounded-2xl border border-slate-800 bg-slate-950 p-5 space-y-2 text-xs hover:border-slate-700 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-900 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-blue-400">{entry.actionId}</span>
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-300">
                      {entry.agentName}
                    </span>
                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                      {entry.policyResult}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">{entry.timestamp}</span>
                </div>

                <div className="space-y-1 pt-1">
                  <h4 className="font-bold text-white text-sm">{entry.intent}</h4>
                  <p className="text-slate-300 text-xs leading-relaxed">{entry.actionTaken}</p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 mt-2 text-[11px] text-slate-400 space-y-1">
                  <span className="font-bold text-blue-400 block font-mono">Explainability Trace:</span>
                  <p>{entry.explainabilityReason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
