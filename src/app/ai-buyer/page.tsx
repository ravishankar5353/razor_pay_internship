'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Bot,
  Mic,
  MicOff,
  Image as ImageIcon,
  Send,
  Sparkles,
  CheckCircle2,
  Cpu,
  ArrowRight,
  Handshake,
  ShieldCheck,
  CreditCard,
  Zap,
  Layers,
  RefreshCw,
  ShoppingBag,
} from 'lucide-react';
import { useApp } from '@/lib/store';
import { runCommerceOrchestrator, PipelineStageEvent, OrchestrationResult } from '@/lib/ai-orchestrator';

export default function AIBuyerPage() {
  const {
    currentCustomer,
    policy,
    addToCart,
    applyNegotiatedPrice,
    createOrder,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'console' | 'negotiate' | 'vision'>('console');
  const [query, setQuery] = useState('I need groceries for a family of four under ₹2500.');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [pipelineStages, setPipelineStages] = useState<PipelineStageEvent[]>([]);
  const [result, setResult] = useState<OrchestrationResult | null>(null);

  // Negotiation interactive state
  const [negotiationStep, setNegotiationStep] = useState(0);

  const samplePrompts = [
    'I need groceries for a family of four under ₹2500.',
    'Give me healthy breakfast products under ₹500.',
    'Find the cheapest combination that satisfies my requirements.',
    'Build a monthly grocery bundle for me.',
  ];

  const handleRunPipeline = async (searchQuery: string) => {
    if (!searchQuery.trim() || isProcessing) return;
    setIsProcessing(true);
    setPipelineStages([]);
    setResult(null);

    try {
      const orchestratorResult = await runCommerceOrchestrator(
        searchQuery,
        currentCustomer,
        policy,
        (stageEvent) => {
          setPipelineStages((prev) => [...prev, stageEvent]);
        }
      );

      setResult(orchestratorResult);

      // Auto-sync products to cart
      orchestratorResult.selectedProducts.forEach((p) => {
        addToCart(p, 1, orchestratorResult.appliedBundleDiscountPercent);
        applyNegotiatedPrice(
          p.id,
          Math.round(p.price * (1 - orchestratorResult.appliedBundleDiscountPercent / 100))
        );
      });

      showToast(`Pipeline complete! Added ${orchestratorResult.selectedProducts.length} items to cart.`);
    } catch (err) {
      console.error(err);
      showToast('Error during orchestration run.');
    } finally {
      setIsProcessing(false);
    }
  };

  const toggleVoiceInput = () => {
    if (isListening) {
      setIsListening(false);
    } else {
      setIsListening(true);
      showToast('🎙️ Simulated Speech-to-Text active: "I need groceries for a family of four under ₹2500"');
      setTimeout(() => {
        setQuery('I need groceries for a family of four under ₹2500.');
        setIsListening(false);
        handleRunPipeline('I need groceries for a family of four under ₹2500.');
      }, 1500);
    }
  };

  const handleVisionSelect = (type: string) => {
    showToast(`📸 Computer Vision analyzing uploaded sample: ${type}`);
    setTimeout(() => {
      const q = `Find products matching ${type} image`;
      setQuery(q);
      handleRunPipeline(q);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25">
                <Bot className="h-4 w-4" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                AI Buyer — Hero Shopping Agent
              </h1>
              <span className="rounded-full bg-blue-500/20 px-2.5 py-0.5 text-xs font-bold text-blue-400 border border-blue-500/30">
                MULTIMODAL PIPELINE
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Conversational & multimodal agent reasoning over structured catalog, dynamic bundle negotiation, and governed spend policies.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/80 p-1">
            <button
              onClick={() => setActiveTab('console')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === 'console'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Cpu className="h-3.5 w-3.5" />
              <span>Full Pipeline</span>
            </button>
            <button
              onClick={() => setActiveTab('negotiate')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === 'negotiate'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Handshake className="h-3.5 w-3.5" />
              <span>Dynamic Negotiation</span>
            </button>
            <button
              onClick={() => setActiveTab('vision')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === 'vision'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" />
              <span>Multimodal Vision</span>
            </button>
          </div>
        </div>

        {/* TAB 1: FULL PIPELINE CONSOLE */}
        {activeTab === 'console' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Console Input & Prompts */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                    Natural Language Intent Input
                  </span>
                  <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                </div>

                <div className="relative">
                  <textarea
                    rows={3}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Tell the AI what you need (e.g. 'I need groceries for a family of four under ₹2500')..."
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none leading-relaxed resize-none"
                  />
                </div>

                {/* Multimodal input triggers */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={toggleVoiceInput}
                      className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                        isListening
                          ? 'border-red-500 bg-red-500/20 text-red-400 animate-pulse'
                          : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      {isListening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5 text-blue-400" />}
                      <span>{isListening ? 'Listening...' : 'Voice Input'}</span>
                    </button>

                    <label className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:border-slate-700 cursor-pointer transition-all">
                      <ImageIcon className="h-3.5 w-3.5 text-purple-400" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            showToast(`Uploaded ${f.name}. Running visual attribute classifier...`);
                            setQuery(`Find products matching uploaded image: ${f.name}`);
                            handleRunPipeline(`Find products matching uploaded image: ${f.name}`);
                          }
                        }}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <button
                    onClick={() => handleRunPipeline(query)}
                    disabled={isProcessing || !query.trim()}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-lg shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 transition-all"
                  >
                    <span>{isProcessing ? 'Reasoning...' : 'Run Pipeline'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Sample Prompt Chips */}
                <div className="pt-3 border-t border-slate-800 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Benchmark Test Prompts
                  </span>
                  <div className="space-y-1.5">
                    {samplePrompts.map((p) => (
                      <button
                        key={p}
                        onClick={() => {
                          setQuery(p);
                          handleRunPipeline(p);
                        }}
                        className="w-full text-left rounded-xl border border-slate-800/80 bg-slate-950/60 p-2.5 text-xs text-slate-300 hover:border-blue-500/40 hover:bg-blue-500/5 transition-all line-clamp-1"
                      >
                        &ldquo;{p}&rdquo;
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Digital Twin Context Card */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-2 text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Active Customer Digital Twin Context
                </span>
                <div className="flex items-center justify-between text-slate-300">
                  <span>Customer: {currentCustomer.name}</span>
                  <span className="text-amber-400 font-semibold">{currentCustomer.loyaltyTier} Tier</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>Monthly Spend: ₹{currentCustomer.currentMonthSpend} / ₹{currentCustomer.budgetMonthly}</span>
                  <span className="text-emerald-400 font-semibold">Risk: 0.04 (Low)</span>
                </div>
              </div>
            </div>

            {/* Right Pipeline Stages Visualizer & Output */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-blue-400" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                      Live 12-Stage Agentic Pipeline
                    </h3>
                  </div>
                  {isProcessing && (
                    <span className="flex items-center gap-1.5 text-xs text-blue-400 animate-pulse font-semibold">
                      <RefreshCw className="h-3 w-3 animate-spin" />
                      Executing Pipeline...
                    </span>
                  )}
                </div>

                {/* Pipeline Flow Stages */}
                <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                  {pipelineStages.length === 0 ? (
                    <div className="py-12 text-center text-xs text-slate-500">
                      Click &ldquo;Run Pipeline&rdquo; or choose a benchmark prompt to watch real-time multi-agent execution.
                    </div>
                  ) : (
                    pipelineStages.map((stg, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-xs space-y-1 animate-in fade-in slide-in-from-left-2"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] font-bold text-blue-400">
                              0{idx + 1}. {stg.stage}
                            </span>
                            <span className="rounded bg-slate-800 px-1.5 py-0.2 text-[9px] font-medium text-slate-400">
                              {stg.agent}
                            </span>
                          </div>
                          <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold">
                            <CheckCircle2 className="h-3 w-3" />
                            {stg.status}
                          </span>
                        </div>
                        <p className="text-slate-300 text-[11px] leading-relaxed">{stg.details}</p>
                      </div>
                    ))
                  )}
                </div>

                {/* Output Bundle Box */}
                {result && (
                  <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-emerald-400 block">
                          Optimized Bundle Settled: ₹{result.negotiatedPriceTotal}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          Original: ₹{result.originalPriceTotal} (Saved ₹{result.savings} • {result.appliedBundleDiscountPercent}% OFF)
                        </span>
                      </div>

                      <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/40">
                        {result.policyCheckResult.status}
                      </span>
                    </div>

                    <p className="text-xs text-slate-200 leading-relaxed bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                      <strong>Why this was recommended:</strong> {result.whyRecommended}
                    </p>

                    {/* Matched Products Pill row */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Included Products in Bundle ({result.selectedProducts.length} Items):
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {result.selectedProducts.map((prod) => (
                          <div
                            key={prod.id}
                            className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 p-2 text-xs"
                          >
                            <div className="relative h-8 w-8 shrink-0 rounded overflow-hidden">
                              <Image
                                src={prod.image}
                                alt={prod.name}
                                fill
                                className="object-cover"
                                sizes="32px"
                              />
                            </div>
                            <div className="flex-1 truncate">
                              <span className="font-semibold text-white block truncate">{prod.name}</span>
                              <span className="text-blue-400 text-[10px]">₹{prod.price}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DYNAMIC MULTI-AGENT NEGOTIATION */}
        {activeTab === 'negotiate' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-6">
            <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">Dynamic Multi-Agent Negotiation Simulation</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Demonstrates real-time bargaining exchange between Customer AI and Merchant Pricing/Growth Agents under configured floor limits.
                </p>
              </div>
              <button
                onClick={() => setNegotiationStep(0)}
                className="flex items-center gap-1 text-xs text-blue-400 hover:text-white"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Replay Negotiation</span>
              </button>
            </div>

            {/* Conversation Flow */}
            <div className="space-y-3 max-w-3xl mx-auto">
              {/* Step 1: Customer AI */}
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white font-bold text-xs">
                  AI
                </div>
                <div className="rounded-2xl rounded-tl-none bg-blue-600/20 border border-blue-500/30 p-3.5 max-w-md text-xs">
                  <span className="font-bold text-blue-400 block mb-0.5">Customer AI</span>
                  &ldquo;Target budget ₹1800 for selected monthly grocery bundle.&rdquo;
                </div>
              </div>

              {/* Step 2: Pricing Agent */}
              <div className="flex items-start gap-3 justify-end">
                <div className="rounded-2xl rounded-tr-none bg-slate-800 border border-slate-700 p-3.5 max-w-md text-xs text-right">
                  <span className="font-bold text-purple-400 block mb-0.5">Pricing Agent</span>
                  &ldquo;Current list bundle price is ₹1950 (Base margin 28%).&rdquo;
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-600 text-white font-bold text-xs">
                  PA
                </div>
              </div>

              {/* Step 3: Growth Agent */}
              <div className="flex items-start gap-3 justify-end">
                <div className="rounded-2xl rounded-tr-none bg-indigo-950/80 border border-indigo-500/30 p-3.5 max-w-md text-xs text-right">
                  <span className="font-bold text-indigo-400 block mb-0.5">Growth Agent</span>
                  &ldquo;Bundle discount of 6.4% will improve conversion by +48% and maximize customer retention.&rdquo;
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold text-xs">
                  GA
                </div>
              </div>

              {/* Step 4: Negotiation Agent */}
              <div className="flex items-start gap-3 justify-end">
                <div className="rounded-2xl rounded-tr-none bg-amber-950/80 border border-amber-500/30 p-3.5 max-w-md text-xs text-right">
                  <span className="font-bold text-amber-400 block mb-0.5">Negotiation Agent</span>
                  &ldquo;Counteroffer: Proposes ₹1825 with guaranteed 18.4% merchant floor margin retained.&rdquo;
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-600 text-white font-bold text-xs">
                  NA
                </div>
              </div>

              {/* Step 5: Policy Engine */}
              <div className="flex items-start gap-3 justify-end">
                <div className="rounded-2xl rounded-tr-none bg-emerald-950/80 border border-emerald-500/30 p-3.5 max-w-md text-xs text-right">
                  <span className="font-bold text-emerald-400 block mb-0.5">Policy Engine</span>
                  &ldquo;Discount permitted (₹1825 ≤ ₹5000 spend cap; discount 17% ≤ 25% max allowed).&rdquo;
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold text-xs">
                  PE
                </div>
              </div>

              {/* Step 6: Customer AI Accept */}
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white font-bold text-xs">
                  AI
                </div>
                <div className="rounded-2xl rounded-tl-none bg-blue-600/20 border border-blue-500/30 p-3.5 max-w-md text-xs">
                  <span className="font-bold text-blue-400 block mb-0.5">Customer AI</span>
                  &ldquo;Accept offer at ₹1825. Lock price and proceed to checkout.&rdquo;
                </div>
              </div>

              {/* Final Summary Settlement */}
              <div className="rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-emerald-950/40 to-slate-950 p-4 text-center">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block">
                  Final Settlement Locked
                </span>
                <div className="text-2xl font-extrabold text-white mt-1">₹1,825</div>
                <p className="text-xs text-slate-300 mt-1">
                  Customer saved ₹372 (17% OFF). Merchant preserved 18.4% net margin floor.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MULTIMODAL VISION */}
        {activeTab === 'vision' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h3 className="text-base font-bold text-white">Multimodal Computer Vision Commerce</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Upload or select an image to extract visual product attributes, search the 100+ catalog, and recommend matching items.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div
                onClick={() => handleVisionSelect('Coffee & Gourmet Beans')}
                className="rounded-2xl border border-slate-800 bg-slate-950 p-4 text-center cursor-pointer hover:border-blue-500/50 hover:bg-blue-500/5 transition-all group"
              >
                <div className="relative h-36 w-full rounded-xl overflow-hidden mb-3">
                  <Image
                    src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&auto=format&fit=crop&q=80"
                    alt="Coffee sample"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <h4 className="text-xs font-bold text-white">Arabica Dark Roast Coffee</h4>
                <span className="text-[11px] text-blue-400 mt-1 block">Click to scan attributes</span>
              </div>

              <div
                onClick={() => handleVisionSelect('ANC Headphones')}
                className="rounded-2xl border border-slate-800 bg-slate-950 p-4 text-center cursor-pointer hover:border-blue-500/50 hover:bg-blue-500/5 transition-all group"
              >
                <div className="relative h-36 w-full rounded-xl overflow-hidden mb-3">
                  <Image
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80"
                    alt="Headphones sample"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <h4 className="text-xs font-bold text-white">Wireless ANC Headphones</h4>
                <span className="text-[11px] text-blue-400 mt-1 block">Click to scan attributes</span>
              </div>

              <div
                onClick={() => handleVisionSelect('Extra Virgin Olive Oil')}
                className="rounded-2xl border border-slate-800 bg-slate-950 p-4 text-center cursor-pointer hover:border-blue-500/50 hover:bg-blue-500/5 transition-all group"
              >
                <div className="relative h-36 w-full rounded-xl overflow-hidden mb-3">
                  <Image
                    src="https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=80"
                    alt="Olive oil sample"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <h4 className="text-xs font-bold text-white">Cold-Pressed Olive Oil</h4>
                <span className="text-[11px] text-blue-400 mt-1 block">Click to scan attributes</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
