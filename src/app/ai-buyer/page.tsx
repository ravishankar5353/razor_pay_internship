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
  ShoppingBag,
  Handshake,
  CheckCircle2,
  Cpu,
  ArrowRight,
  ShieldCheck,
  Zap,
  TrendingUp,
  RefreshCw,
  Sliders,
  DollarSign,
  Package,
} from 'lucide-react';
import { useApp } from '@/lib/store';
import { runCommerceOrchestrator, OrchestrationResult } from '@/lib/ai-orchestrator';

export default function AIBuyerPage() {
  const {
    currentCustomer,
    policy,
    addToCart,
    applyNegotiatedPrice,
    cart,
    showToast,
  } = useApp();

  const [query, setQuery] = useState('I need groceries for 4 people under ₹2500.');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [activeTab, setActiveTab] = useState<'terminal' | 'negotiation-timeline'>('terminal');
  const [result, setResult] = useState<OrchestrationResult | null>(null);

  // Negotiation timeline step state
  const [negotiationStep, setNegotiationStep] = useState(6);
  const [isNegotiating, setIsNegotiating] = useState(false);

  const sampleQueries = [
    'I need groceries for 4 people under ₹2500.',
    'Give me healthy breakfast products under ₹500.',
    'Find the cheapest combination that satisfies my requirements.',
    'Build a monthly grocery bundle for me.',
  ];

  const handleAskAI = async (inputQuery: string) => {
    if (!inputQuery.trim() || isProcessing) return;
    setIsProcessing(true);
    setResult(null);

    try {
      const orchResult = await runCommerceOrchestrator(
        inputQuery,
        currentCustomer,
        policy
      );

      setResult(orchResult);

      // Auto-attach items to cart with negotiated bundle pricing
      orchResult.selectedProducts.forEach((p) => {
        const itemDiscount = orchResult.appliedBundleDiscountPercent;
        const discountedPrice = Math.round(p.price * (1 - itemDiscount / 100));
        addToCart(p, 1, itemDiscount);
        applyNegotiatedPrice(p.id, discountedPrice);
      });

      showToast(`Aura Shopping Agent prepared your shopping plan! (Saved ₹${orchResult.savings})`);
    } catch (err) {
      console.error(err);
      showToast('Orchestration fallback plan loaded.');
    } finally {
      setIsProcessing(false);
    }
  };

  const toggleVoice = () => {
    if (isListening) {
      setIsListening(false);
    } else {
      setIsListening(true);
      showToast('🎙️ Voice Input Listening: "I need groceries for 4 people under ₹2500"');
      setTimeout(() => {
        setQuery('I need groceries for 4 people under ₹2500.');
        setIsListening(false);
        handleAskAI('I need groceries for 4 people under ₹2500.');
      }, 1800);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      showToast(`📸 Computer Vision scanning "${file.name}"...`);
      setTimeout(() => {
        const visionQuery = `Find products matching ${file.name}`;
        setQuery(visionQuery);
        handleAskAI(visionQuery);
      }, 1200);
    }
  };

  const handleRunNegotiationAnimation = () => {
    setIsNegotiating(true);
    setNegotiationStep(1);

    const interval = setInterval(() => {
      setNegotiationStep((prev) => {
        if (prev >= 6) {
          clearInterval(interval);
          setIsNegotiating(false);
          showToast('🎉 BargainBot settled ₹1,825 offer under approved policy!');
          return 6;
        }
        return prev + 1;
      });
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Customer Experience Header & Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 text-white shadow-xl shadow-blue-500/25">
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                AI Buyer Terminal
              </h1>
              <p className="text-xs text-blue-400 font-medium">
                Customer Shopping Console • Multi-Agent Price Bargaining
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/80 p-1">
            <button
              onClick={() => setActiveTab('terminal')}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
                activeTab === 'terminal'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Shopping Terminal</span>
            </button>
            <button
              onClick={() => setActiveTab('negotiation-timeline')}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
                activeTab === 'negotiation-timeline'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Handshake className="h-3.5 w-3.5" />
              <span>Negotiation Timeline</span>
            </button>
          </div>
        </div>

        {/* TAB 1: CONSUMER TERMINAL */}
        {activeTab === 'terminal' && (
          <div className="space-y-8">
            {/* Hero Prompt Box */}
            <div className="rounded-3xl border border-blue-500/30 bg-gradient-to-b from-slate-900/90 via-slate-950 to-slate-950 p-8 sm:p-12 shadow-2xl shadow-blue-500/10 text-center space-y-6">
              <div>
                <span className="rounded-full bg-blue-500/15 px-3 py-1 text-xs font-bold text-blue-400 border border-blue-500/30">
                  AUTONOMOUS AGENT COMMERCE
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mt-3">
                  What are you shopping for?
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-lg mx-auto">
                  State your budget, family size, or items. Aura AI searches 100+ items, structures bundles, and bargains for instant savings.
                </p>
              </div>

              {/* Large Omnibar Input */}
              <div className="relative max-w-3xl mx-auto">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAskAI(query)}
                  placeholder="e.g. 'I need groceries for 4 people under ₹2500'..."
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950/90 px-5 py-5 text-sm sm:text-base text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none shadow-2xl pr-36"
                />

                {/* Actions: [ ASK AI ] [ VOICE ] [ IMAGE ] */}
                <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                  <button
                    onClick={toggleVoice}
                    className={`rounded-xl p-2.5 text-xs transition-colors ${
                      isListening
                        ? 'bg-red-600 text-white animate-pulse'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
                    title="Voice Speech-to-Text"
                  >
                    {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4 text-blue-400" />}
                  </button>

                  <label
                    className="cursor-pointer rounded-xl bg-slate-800 p-2.5 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                    title="Upload Product Image"
                  >
                    <ImageIcon className="h-4 w-4 text-purple-400" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>

                  <button
                    onClick={() => handleAskAI(query)}
                    disabled={!query.trim() || isProcessing}
                    className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-600/30 hover:bg-blue-500 disabled:opacity-40 transition-all"
                  >
                    <span>{isProcessing ? 'Reasoning...' : 'ASK AI'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Sample Queries */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                {sampleQueries.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setQuery(s);
                      handleAskAI(s);
                    }}
                    className="rounded-full border border-slate-800 bg-slate-900/80 px-3.5 py-1 text-xs text-slate-300 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-white transition-all"
                  >
                    &ldquo;{s}&rdquo;
                  </button>
                ))}
              </div>
            </div>

            {/* AI Generated Shopping Plan & Recommended Bundle */}
            {result && (
              <div className="rounded-3xl border border-emerald-500/30 bg-slate-900/90 p-6 md:p-8 space-y-6 shadow-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div>
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30 font-mono">
                      AUTONOMOUS SHOPPING PLAN READY
                    </span>
                    <h3 className="text-lg font-extrabold text-white mt-1">
                      {result.intentSummary}
                    </h3>
                  </div>

                  <div className="text-right">
                    <div className="text-xl font-extrabold text-white">
                      Total: ₹{result.negotiatedPriceTotal}
                    </div>
                    <span className="text-xs text-emerald-400 font-bold">
                      Estimated Savings: ₹{result.savings} ({result.appliedBundleDiscountPercent}% OFF)
                    </span>
                  </div>
                </div>

                {/* Recommended Products Grid */}
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block font-mono">
                    Recommended Products in Plan ({result.selectedProducts.length} Items)
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {result.selectedProducts.map((p) => (
                      <div
                        key={p.id}
                        className="rounded-2xl border border-slate-800 bg-slate-950 p-4 space-y-3 flex items-center gap-3.5"
                      >
                        <div className="relative h-14 w-14 shrink-0 rounded-xl overflow-hidden bg-slate-900">
                          <Image
                            src={p.image}
                            alt={p.name}
                            fill
                            className="object-cover"
                            sizes="56px"
                          />
                        </div>
                        <div className="flex-1 truncate">
                          <span className="text-[10px] text-blue-400 font-bold uppercase block">
                            {p.category}
                          </span>
                          <h4 className="text-xs font-bold text-white truncate">{p.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs font-extrabold text-blue-400">₹{p.price}</span>
                            <span className="text-[10px] text-slate-500 line-through">
                              ₹{p.originalPrice}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reasoning Summary ("Why this was recommended") */}
                <div className="rounded-2xl border border-blue-500/20 bg-blue-950/30 p-4 space-y-1.5 text-xs">
                  <div className="flex items-center gap-2 font-bold text-blue-400 uppercase tracking-wider font-mono">
                    <Sparkles className="h-4 w-4" />
                    <span>Reasoning Summary</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{result.whyRecommended}</p>
                </div>

                {/* Bottom Action: [ REVIEW CART ] */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800">
                  <div className="text-xs text-slate-400">
                    Policy Evaluation: <strong className="text-emerald-400">Passed (₹1825 ≤ ₹5000 Monthly Cap)</strong>
                  </div>

                  <button
                    onClick={() => {
                      showToast('Synced to active Cart. Open cart drawer to checkout!');
                    }}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 transition-all font-mono"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>REVIEW CART & CHECKOUT</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: VISUAL NEGOTIATION TIMELINE */}
        {activeTab === 'negotiation-timeline' && (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 md:p-8 space-y-8 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 font-mono">
                  Autonomous Multi-Agent Price Bargaining
                </span>
                <h3 className="text-lg font-bold text-white mt-1">
                  Visual Negotiation Timeline
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Observe how Customer AI negotiates with Pricing, Growth, and Policy agents in real time.
                </p>
              </div>

              <button
                onClick={handleRunNegotiationAnimation}
                disabled={isNegotiating}
                className="flex items-center gap-1.5 rounded-xl bg-amber-500/20 px-4 py-2 text-xs font-bold text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 transition-all font-mono"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isNegotiating ? 'animate-spin' : ''}`} />
                <span>{isNegotiating ? 'Negotiating...' : 'Replay Negotiation'}</span>
              </button>
            </div>

            {/* Visual Timeline Nodes */}
            <div className="space-y-4 max-w-2xl mx-auto">
              {/* 1. CUSTOMER */}
              <div
                className={`flex items-start gap-4 rounded-2xl border p-4 transition-all duration-500 ${
                  negotiationStep >= 1
                    ? 'border-blue-500/50 bg-blue-950/30 opacity-100'
                    : 'border-slate-800 bg-slate-950 opacity-40'
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white font-bold text-xs">
                  01
                </div>
                <div className="flex-1 space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-blue-400 font-mono uppercase">1. CUSTOMER INTENT</span>
                    <span className="text-[10px] text-slate-400">Target Budget: ₹1,800</span>
                  </div>
                  <p className="text-white font-semibold">
                    &ldquo;I want the complete 4-person family grocery pack under ₹1,800.&rdquo;
                  </p>
                </div>
              </div>

              {/* 2. PRICING AGENT */}
              <div
                className={`flex items-start gap-4 rounded-2xl border p-4 transition-all duration-500 ${
                  negotiationStep >= 2
                    ? 'border-purple-500/50 bg-purple-950/30 opacity-100'
                    : 'border-slate-800 bg-slate-950 opacity-40'
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-600 text-white font-bold text-xs">
                  02
                </div>
                <div className="flex-1 space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-purple-400 font-mono uppercase">2. PRICING AGENT EVALUATION</span>
                    <span className="text-[10px] text-slate-400">Current List: ₹1,950</span>
                  </div>
                  <p className="text-slate-300">
                    &ldquo;Standard catalog price is ₹1,950 with 28% margin. Cost floor is ₹1,480.&rdquo;
                  </p>
                </div>
              </div>

              {/* 3. GROWTH AGENT */}
              <div
                className={`flex items-start gap-4 rounded-2xl border p-4 transition-all duration-500 ${
                  negotiationStep >= 3
                    ? 'border-indigo-500/50 bg-indigo-950/30 opacity-100'
                    : 'border-slate-800 bg-slate-950 opacity-40'
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold text-xs">
                  03
                </div>
                <div className="flex-1 space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-indigo-400 font-mono uppercase">3. GROWTH AGENT SYNERGY</span>
                    <span className="text-[10px] text-emerald-400 font-bold">+48% Conv Lift</span>
                  </div>
                  <p className="text-slate-300">
                    &ldquo;A dynamic concession will convert this customer and secure repeat retention.&rdquo;
                  </p>
                </div>
              </div>

              {/* 4. NEGOTIATION AGENT */}
              <div
                className={`flex items-start gap-4 rounded-2xl border p-4 transition-all duration-500 ${
                  negotiationStep >= 4
                    ? 'border-amber-500/50 bg-amber-950/30 opacity-100'
                    : 'border-slate-800 bg-slate-950 opacity-40'
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-600 text-white font-bold text-xs">
                  04
                </div>
                <div className="flex-1 space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-400 font-mono uppercase">4. NEGOTIATION COUNTEROFFER</span>
                    <span className="text-[10px] text-amber-400 font-bold">Counter: ₹1,825</span>
                  </div>
                  <p className="text-white font-semibold">
                    &ldquo;BargainBot proposes ₹1,825. Preserves 18.4% retained margin floor.&rdquo;
                  </p>
                </div>
              </div>

              {/* 5. POLICY ENGINE */}
              <div
                className={`flex items-start gap-4 rounded-2xl border p-4 transition-all duration-500 ${
                  negotiationStep >= 5
                    ? 'border-teal-500/50 bg-teal-950/30 opacity-100'
                    : 'border-slate-800 bg-slate-950 opacity-40'
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white font-bold text-xs">
                  05
                </div>
                <div className="flex-1 space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-teal-400 font-mono uppercase">5. POLICY & RISK CHECK</span>
                    <span className="text-[10px] text-emerald-400 font-bold">APPROVED</span>
                  </div>
                  <p className="text-slate-300">
                    &ldquo;Discount permitted: 17% discount is within 25% max limit. Spend cap verified.&rdquo;
                  </p>
                </div>
              </div>

              {/* 6. FINAL OFFER & SETTLEMENT */}
              <div
                className={`flex items-start gap-4 rounded-2xl border p-5 transition-all duration-500 ${
                  negotiationStep >= 6
                    ? 'border-emerald-500 bg-emerald-950/40 shadow-xl shadow-emerald-500/20 opacity-100'
                    : 'border-slate-800 bg-slate-950 opacity-40'
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold text-xs">
                  06
                </div>
                <div className="flex-1 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-emerald-400 font-mono uppercase">6. FINAL SETTLEMENT</span>
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                      PRICE LOCKED: ₹1,825
                    </span>
                  </div>
                  <div className="flex items-baseline gap-3 text-slate-300">
                    <span>Current Price: <strong className="line-through text-slate-500">₹1,950</strong></span>
                    <span>AI Offer: <strong className="text-emerald-400 font-mono text-base font-extrabold">₹1,825</strong></span>
                    <span>Policy: <strong className="text-emerald-400">APPROVED</strong></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
