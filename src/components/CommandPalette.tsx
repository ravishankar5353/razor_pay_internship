'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  TrendingUp,
  UserX,
  Megaphone,
  Sliders,
  Users,
  Activity,
  Scale,
  Truck,
  FileText,
  Bot,
  Handshake,
  ShieldAlert,
  ArrowRight,
  X,
} from 'lucide-react';
import { useApp } from '@/lib/store';

export function CommandPalette() {
  const router = useRouter();
  const {
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    triggerSelfHealingFailure,
    showToast,
  } = useApp();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const commands = [
    {
      id: 'cmd-rev',
      title: 'Analyze revenue',
      subtitle: 'Open Merchant Brain for real-time velocity & anomaly diagnosis',
      icon: TrendingUp,
      category: 'Merchant Intelligence',
      action: () => {
        router.push('/merchant');
        setIsCommandPaletteOpen(false);
      },
    },
    {
      id: 'cmd-churn',
      title: 'Find churn risks',
      subtitle: 'Identify at-risk customer cohorts and schedule retention actions',
      icon: UserX,
      category: 'Merchant Intelligence',
      action: () => {
        router.push('/merchant#insights');
        setIsCommandPaletteOpen(false);
      },
    },
    {
      id: 'cmd-camp',
      title: 'Create campaign',
      subtitle: 'Open AI Campaign Orchestrator to generate high-margin promotions',
      icon: Megaphone,
      category: 'Growth & Marketing',
      action: () => {
        router.push('/merchant#campaigns');
        setIsCommandPaletteOpen(false);
      },
    },
    {
      id: 'cmd-rev-sim',
      title: 'Run revenue simulation',
      subtitle: 'Tune price elasticity & discount sliders on the Revenue Digital Twin',
      icon: Sliders,
      category: 'Simulations',
      action: () => {
        router.push('/simulation-lab?tab=revenue-twin');
        setIsCommandPaletteOpen(false);
      },
    },
    {
      id: 'cmd-cust-sim',
      title: 'Run customer simulation',
      subtitle: 'Simulate campaign response across 10,000 synthetic buyer personas',
      icon: Users,
      category: 'Simulations',
      action: () => {
        router.push('/simulation-lab?tab=synthetic-customers');
        setIsCommandPaletteOpen(false);
      },
    },
    {
      id: 'cmd-agent-act',
      title: 'Show agent activity',
      subtitle: 'Inspect live multi-agent inter-communication in Agent Studio',
      icon: Activity,
      category: 'Agent Management',
      action: () => {
        router.push('/agent-studio');
        setIsCommandPaletteOpen(false);
      },
    },
    {
      id: 'cmd-fair',
      title: 'Run fairness check',
      subtitle: 'Audit recommendation bias & discount distribution across cohorts',
      icon: Scale,
      category: 'Trust & Governance',
      action: () => {
        router.push('/trust-center?tab=fairness');
        setIsCommandPaletteOpen(false);
      },
    },
    {
      id: 'cmd-supply',
      title: 'Show supply risks',
      subtitle: 'View Predictive Supply Chain stockout forecasts & safety reorders',
      icon: Truck,
      category: 'Supply Chain',
      action: () => {
        router.push('/trust-center?tab=supply');
        setIsCommandPaletteOpen(false);
      },
    },
    {
      id: 'cmd-ledger',
      title: 'Open audit ledger',
      subtitle: 'View immutable cryptographic decision logs and explainability',
      icon: FileText,
      category: 'Trust & Governance',
      action: () => {
        router.push('/trust-center?tab=ledger');
        setIsCommandPaletteOpen(false);
      },
    },
    {
      id: 'cmd-buyer',
      title: 'Start AI Buyer',
      subtitle: 'Open multimodal conversational shopping assistant with intent parsing',
      icon: Bot,
      category: 'Customer Commerce',
      action: () => {
        router.push('/ai-buyer');
        setIsCommandPaletteOpen(false);
      },
    },
    {
      id: 'cmd-nego',
      title: 'Start negotiation',
      subtitle: 'Trigger multi-turn dynamic price & bundle bargaining session',
      icon: Handshake,
      category: 'Customer Commerce',
      action: () => {
        router.push('/ai-buyer?tab=negotiate');
        setIsCommandPaletteOpen(false);
      },
    },
    {
      id: 'cmd-heal',
      title: 'Start failure recovery',
      subtitle: 'Simulate payment timeout and watch self-healing hot-failover',
      icon: ShieldAlert,
      category: 'Reliability & Self-Healing',
      action: async () => {
        setIsCommandPaletteOpen(false);
        await triggerSelfHealingFailure('PAYMENT_GATEWAY_TIMEOUT');
        router.push('/trust-center?tab=healing');
      },
    },
  ];

  // Filter commands by query
  const filtered = commands.filter(
    (c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      c.category.toLowerCase().includes(query.toLowerCase())
  );

  // Keyboard listeners for Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(!isCommandPaletteOpen);
      } else if (e.key === 'Escape' && isCommandPaletteOpen) {
        setIsCommandPaletteOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setIsCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-md pt-20 px-4">
      <div className="relative w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-900/95 shadow-2xl shadow-blue-500/10 overflow-hidden animate-in fade-in-0 zoom-in-95 duration-150">
        {/* Search Header */}
        <div className="flex items-center border-b border-slate-800 px-4 py-3.5 gap-3">
          <Search className="h-5 w-5 text-blue-400" />
          <input
            type="text"
            placeholder="Type a command or search action (e.g. 'analyze revenue', 'simulate')..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            autoFocus
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={() => setIsCommandPaletteOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-400">
              No matching commands found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((cmd, idx) => {
              const Icon = cmd.icon;
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  onClick={cmd.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-left transition-all ${
                    isSelected
                      ? 'bg-blue-600/20 text-white border border-blue-500/30'
                      : 'text-slate-300 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                        isSelected ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-white">{cmd.title}</span>
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[9px] font-medium text-slate-400">
                          {cmd.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-1">{cmd.subtitle}</p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform ${
                      isSelected ? 'text-blue-400 translate-x-1' : 'text-slate-600 opacity-0'
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="flex items-center justify-between border-t border-slate-800/80 bg-slate-950/60 px-4 py-2 text-[11px] text-slate-500">
          <div className="flex items-center gap-3">
            <span>Navigation: ↑ ↓</span>
            <span>Select: ↵ Enter</span>
            <span>Close: Esc</span>
          </div>
          <span className="font-mono text-blue-400/80">Commerce AI OS Engine v2.4</span>
        </div>
      </div>
    </div>
  );
}
