'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  Bot,
  Sliders,
  DollarSign,
  Users,
  Megaphone,
  ShieldCheck,
  Zap,
  Activity,
  HeartHandshake,
  Scale,
  Truck,
  FileText,
  Handshake,
  X,
} from 'lucide-react';
import { useApp } from '@/lib/store';

export function CommandPalette() {
  const router = useRouter();
  const {
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    showToast,
    triggerSelfHealingFailure,
  } = useApp();

  const [search, setSearch] = useState('');

  // Keyboard shortcut listener (Ctrl+K / Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(!isCommandPaletteOpen);
      }
      if (e.key === 'Escape' && isCommandPaletteOpen) {
        setIsCommandPaletteOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setIsCommandPaletteOpen]);

  const commands = [
    {
      id: 'cmd-analyze-rev',
      name: 'Analyze Revenue',
      category: 'Analytics',
      icon: DollarSign,
      action: () => {
        router.push('/merchant');
        showToast('Opening Revenue Intelligence diagnosis...');
      },
    },
    {
      id: 'cmd-churn-risks',
      name: 'Find Churn Risks',
      category: 'Retention',
      icon: Users,
      action: () => {
        router.push('/merchant');
        showToast('Retention Guardian filtered 142 at-risk customer profiles.');
      },
    },
    {
      id: 'cmd-create-campaign',
      name: 'Create Campaign',
      category: 'Growth',
      icon: Megaphone,
      action: () => {
        router.push('/merchant');
        showToast('Opened AI Campaign Orchestrator.');
      },
    },
    {
      id: 'cmd-run-sim',
      name: 'Run Simulation',
      category: 'Digital Twin',
      icon: Sliders,
      action: () => {
        router.push('/simulation-lab?tab=revenue-twin');
        showToast('Opened Revenue Digital Twin with elasticity controls.');
      },
    },
    {
      id: 'cmd-agent-activity',
      name: 'Show Agent Activity',
      category: 'Network',
      icon: Activity,
      action: () => {
        router.push('/agent-studio');
        showToast('Navigated to 18-Agent Galaxy network.');
      },
    },
    {
      id: 'cmd-fairness',
      name: 'Run Fairness Check',
      category: 'Trust',
      icon: Scale,
      action: () => {
        router.push('/trust-center?tab=fairness');
        showToast('Auditing algorithmic recommendation and discount bias...');
      },
    },
    {
      id: 'cmd-supply-risks',
      name: 'Show Supply Risks',
      category: 'Supply Chain',
      icon: Truck,
      action: () => {
        router.push('/trust-center?tab=resilience');
        showToast('Checked predictive warehouse inventory thresholds.');
      },
    },
    {
      id: 'cmd-audit-ledger',
      name: 'Open Audit Ledger',
      category: 'Governance',
      icon: FileText,
      action: () => {
        router.push('/trust-center?tab=ledger');
        showToast('Loaded immutable cryptographic decision records.');
      },
    },
    {
      id: 'cmd-start-ai-buyer',
      name: 'Start AI Buyer',
      category: 'Shopping',
      icon: Bot,
      action: () => {
        router.push('/ai-buyer');
        showToast('Launched AI Buyer omni-terminal.');
      },
    },
    {
      id: 'cmd-start-negotiation',
      name: 'Start Negotiation',
      category: 'Agent Commerce',
      icon: Handshake,
      action: () => {
        router.push('/ai-buyer');
        showToast('Switched to dynamic multi-agent negotiation console.');
      },
    },
    {
      id: 'cmd-start-recovery',
      name: 'Start Recovery',
      category: 'Resilience',
      icon: Zap,
      action: () => {
        router.push('/trust-center?tab=resilience');
        triggerSelfHealingFailure('PAYMENT_GATEWAY_TIMEOUT');
        showToast('Triggered self-healing hot-failover simulation.');
      },
    },
  ];

  const filteredCommands = commands.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase())
  );

  if (!isCommandPaletteOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/80 p-4 pt-20 backdrop-blur-md animate-in fade-in">
      <div
        className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl overflow-hidden animate-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center border-b border-slate-800 px-4 py-3 bg-slate-950">
          <Search className="h-4 w-4 text-slate-400 mr-2 shrink-0" />
          <input
            type="text"
            placeholder="Type a command or search actions (e.g. 'Analyze Revenue', 'Start Negotiation')..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none font-mono"
          />
          <button
            onClick={() => setIsCommandPaletteOpen(false)}
            className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Commands List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filteredCommands.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500 font-mono">
              No matching autonomous commands found.
            </div>
          ) : (
            filteredCommands.map((cmd) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.id}
                  onClick={() => {
                    cmd.action();
                    setIsCommandPaletteOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs text-slate-200 hover:bg-blue-600 hover:text-white transition-colors group text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-blue-400 group-hover:text-white" />
                    <span className="font-semibold">{cmd.name}</span>
                  </div>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-mono text-slate-400 group-hover:bg-blue-700 group-hover:text-blue-100">
                    {cmd.category}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-800 bg-slate-950 px-4 py-2 text-[10px] text-slate-500 font-mono">
          <span>Navigate with ↑ ↓ • Press Enter to run</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
