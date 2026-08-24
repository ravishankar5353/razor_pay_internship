'use client';

import React, { useState } from 'react';
import {
  Bot,
  Mic,
  MicOff,
  Image as ImageIcon,
  Send,
  Sparkles,
  ChevronDown,
  ChevronUp,
  X,
  CheckCircle2,
  Cpu,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '@/lib/store';
import { runCommerceOrchestrator, PipelineStageEvent } from '@/lib/ai-orchestrator';

export function AIShoppingWidget() {
  const {
    currentCustomer,
    policy,
    addToCart,
    applyNegotiatedPrice,
    showToast,
  } = useApp();

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [currentStages, setCurrentStages] = useState<PipelineStageEvent[]>([]);
  const [orchestrationResult, setOrchestrationResult] = useState<any>(null);

  const samplePrompts = [
    'I need groceries for a family of four under ₹2500.',
    'Give me healthy breakfast products under ₹500.',
    'Find the cheapest combination that satisfies my requirements.',
    'Build a monthly grocery bundle for me.',
  ];

  const handleExecute = async (inputQuery: string) => {
    if (!inputQuery.trim() || isProcessing) return;
    setIsProcessing(true);
    setCurrentStages([]);
    setOrchestrationResult(null);

    try {
      const result = await runCommerceOrchestrator(
        inputQuery,
        currentCustomer,
        policy,
        (stageEvent) => {
          setCurrentStages((prev) => [...prev, stageEvent]);
        }
      );

      setOrchestrationResult(result);

      // Auto-populate cart with negotiated bundle
      result.selectedProducts.forEach((prod) => {
        const itemDiscount = result.appliedBundleDiscountPercent;
        const discountedPrice = Math.round(prod.price * (1 - itemDiscount / 100));
        addToCart(prod, 1, itemDiscount);
        applyNegotiatedPrice(prod.id, discountedPrice);
      });

      showToast(`Aura Shopping Agent synced ${result.selectedProducts.length} items to your cart!`);
    } catch (err) {
      console.error(err);
      showToast('Orchestration error. Using fallback bundle.');
    } finally {
      setIsProcessing(false);
    }
  };

  const toggleVoice = () => {
    if (isListening) {
      setIsListening(false);
    } else {
      setIsListening(true);
      showToast('🎙️ Simulated Speech-to-Text active: "I need groceries for a family of four under ₹2500"');
      setTimeout(() => {
        setQuery('I need groceries for a family of four under ₹2500');
        setIsListening(false);
        handleExecute('I need groceries for a family of four under ₹2500');
      }, 2000);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      showToast(`📸 Scanning image "${file.name}" for product visual attributes...`);
      setTimeout(() => {
        setQuery(`Find products matching uploaded image: ${file.name}`);
        handleExecute(`Find products matching uploaded image: ${file.name}`);
      }, 1200);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-4 py-3 text-sm font-bold text-white shadow-2xl shadow-blue-500/30 hover:scale-105 transition-all duration-200"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-white/20">
            <Bot className="h-4 w-4 text-white animate-pulse" />
          </div>
          <span>AI Shopping Assistant</span>
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
        </button>
      ) : (
        <div className="w-[92vw] sm:w-96 rounded-2xl border border-slate-700 bg-slate-900/95 shadow-2xl shadow-blue-500/20 backdrop-blur-xl overflow-hidden animate-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Aura AI Buyer</h4>
                <p className="text-[10px] text-emerald-400 font-medium">● 18 Agents Ready</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
            {/* Sample Prompts */}
            {!orchestrationResult && currentStages.length === 0 && (
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Quick Shopping Prompts
                </span>
                <div className="space-y-1.5">
                  {samplePrompts.map((p) => (
                    <button
                      key={p}
                      onClick={() => {
                        setQuery(p);
                        handleExecute(p);
                      }}
                      className="w-full text-left rounded-xl border border-slate-800 bg-slate-950/60 p-2.5 text-xs text-slate-300 hover:border-blue-500/40 hover:bg-blue-500/5 transition-all line-clamp-1"
                    >
                      &ldquo;{p}&rdquo;
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Live Pipeline Execution Display */}
            {currentStages.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-white">
                  <span>AI Commerce Pipeline</span>
                  {isProcessing && (
                    <span className="text-[10px] text-blue-400 animate-pulse">Running...</span>
                  )}
                </div>

                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  {currentStages.map((stage, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-slate-800 bg-slate-950/80 p-2 text-[11px] animate-in fade-in"
                    >
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span className="font-bold text-blue-400">Stage: {stage.stage}</span>
                        <span>{stage.agent}</span>
                      </div>
                      <p className="text-slate-300 mt-0.5">{stage.details}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Orchestration Summary */}
            {orchestrationResult && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400">
                    Negotiation Settled: ₹{orchestrationResult.negotiatedPriceTotal}
                  </span>
                  <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                    Saved ₹{orchestrationResult.savings}
                  </span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {orchestrationResult.whyRecommended}
                </p>
                <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-800">
                  {orchestrationResult.policyCheckResult.ruleEvaluated} (Auto-Approved)
                </div>
              </div>
            )}
          </div>

          {/* Input Footer */}
          <div className="border-t border-slate-800 bg-slate-950/90 p-3 space-y-2">
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleExecute(query)}
                placeholder="Ask Aura (e.g. 'groceries under ₹2500')..."
                className="flex-1 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />

              {/* Voice button */}
              <button
                onClick={toggleVoice}
                className={`rounded-xl p-2 text-xs transition-colors ${
                  isListening
                    ? 'bg-rose-600 text-white animate-pulse'
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
                title="Voice Input (STT)"
              >
                {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </button>

              {/* Image upload button */}
              <label
                className="cursor-pointer rounded-xl bg-slate-800 p-2 text-slate-400 hover:text-white transition-colors"
                title="Multimodal Image Search"
              >
                <ImageIcon className="h-4 w-4" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>

              {/* Send Button */}
              <button
                onClick={() => handleExecute(query)}
                disabled={!query.trim() || isProcessing}
                className="rounded-xl bg-blue-600 p-2 text-white hover:bg-blue-500 disabled:opacity-40 transition-colors"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
