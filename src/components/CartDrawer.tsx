'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Sparkles,
  ShieldCheck,
  CreditCard,
  Handshake,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '@/lib/store';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    createOrder,
    applyNegotiatedPrice,
    policy,
    showToast,
  } = useApp();

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [isNegotiating, setIsNegotiating] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<'Razorpay UPI' | 'Razorpay Card' | 'Autonomous AI Wallet'>('Razorpay UPI');

  if (!isOpen) return null;

  const totalItemsCount = cart.items.reduce((acc, i) => acc + i.quantity, 0);

  // Policy calculation
  const newProjectedMonthlySpend = policy.currentMonthAISpend + cart.total;
  const isWithinSpendLimit = newProjectedMonthlySpend <= policy.monthlyAISpendLimit;
  const isAutoApproved = cart.total <= policy.perTransactionAutoApprovalLimit;

  const handleCheckout = async () => {
    if (cart.items.length === 0) return;
    setIsCheckingOut(true);
    try {
      const order = await createOrder(selectedPayment);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });
      showToast(`🎉 Order #${order.id} placed successfully!`);
      onClose();
    } catch (err) {
      console.error(err);
      showToast('Checkout failed. Please try again.');
    } finally {
      setIsCheckingOut(false);
    }
  };

  const handleNegotiateBundle = () => {
    setIsNegotiating(true);
    setTimeout(() => {
      // Apply 12% additional bundle discount across items
      cart.items.forEach((item) => {
        const discounted = Math.round(item.product.price * 0.88);
        applyNegotiatedPrice(item.product.id, discounted);
      });
      setIsNegotiating(false);
      showToast('🎉 BargainBot Negotiation Agent approved ₹1,825 bundle compromise (Saved 18%)!');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col justify-between">
          {/* Cart Header */}
          <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Your Shopping Cart</h2>
                <p className="text-xs text-slate-400">{totalItemsCount} items selected</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {cart.items.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800/80 text-slate-500 mb-3">
                  <ShoppingBag className="h-8 w-8" />
                </div>
                <h3 className="text-sm font-semibold text-white">Your cart is empty</h3>
                <p className="text-xs text-slate-400 mt-1 max-w-xs">
                  Discover items in the AI Store or tell the AI Buyer what you need.
                </p>
              </div>
            ) : (
              <>
                {/* AI Bundle Optimization Banner */}
                <div className="rounded-xl border border-blue-500/30 bg-gradient-to-r from-blue-950/40 via-indigo-950/40 to-slate-900 p-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white">Smart Bundle Attached</span>
                      <p className="text-[11px] text-blue-300">
                        {cart.negotiationActive ? 'Dynamic negotiation discount locked!' : 'Unlocked multi-item bundle savings'}
                      </p>
                    </div>
                  </div>
                  {!cart.negotiationActive && (
                    <button
                      onClick={handleNegotiateBundle}
                      disabled={isNegotiating}
                      className="flex items-center gap-1 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-2.5 py-1 text-xs font-semibold text-white hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50"
                    >
                      <Handshake className="h-3 w-3" />
                      <span>{isNegotiating ? 'Negotiating...' : 'Negotiate'}</span>
                    </button>
                  )}
                </div>

                {/* Items */}
                <div className="space-y-3">
                  {cart.items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-slate-800">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-white line-clamp-1">
                            {item.product.name}
                          </h4>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs font-bold text-blue-400">
                              ₹{item.negotiatedPrice || item.product.price}
                            </span>
                            {item.product.originalPrice > item.product.price && (
                              <span className="text-[10px] text-slate-500 line-through">
                                ₹{item.product.originalPrice}
                              </span>
                            )}
                            {item.appliedDiscountPercent > 0 && (
                              <span className="rounded bg-emerald-500/10 px-1 py-0.2 text-[9px] font-bold text-emerald-400">
                                {item.appliedDiscountPercent}% OFF
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="h-5 w-5 flex items-center justify-center text-slate-400 hover:text-white"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-5 text-center text-xs font-semibold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="h-5 w-5 flex items-center justify-center text-slate-400 hover:text-white"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Cart Footer & Governed Policy Checkout */}
          {cart.items.length > 0 && (
            <div className="border-t border-slate-800 bg-slate-950/90 p-6 space-y-4">
              {/* Spending Policy Gauge */}
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <ShieldCheck className="h-3.5 w-3.5 text-blue-400" />
                    <span>Monthly AI Spend Limit</span>
                  </div>
                  <span className="font-mono font-bold text-slate-200">
                    ₹{newProjectedMonthlySpend} / ₹{policy.monthlyAISpendLimit}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isWithinSpendLimit ? 'bg-blue-500' : 'bg-red-500'
                    }`}
                    style={{
                      width: `${Math.min(100, (newProjectedMonthlySpend / policy.monthlyAISpendLimit) * 100)}%`,
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span>
                    Auto-Approval: {isAutoApproved ? '✅ Instant (≤ ₹500)' : '⚠️ Governed (Threshold Check)'}
                  </span>
                  <span className="text-emerald-400 font-semibold">
                    Policy Result: {isWithinSpendLimit ? 'PASS' : 'FLAGGED'}
                  </span>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Razorpay UPI', 'Razorpay Card', 'Autonomous AI Wallet'] as const).map((method) => (
                    <button
                      key={method}
                      onClick={() => setSelectedPayment(method)}
                      className={`rounded-lg border p-2 text-left text-[11px] font-medium transition-all ${
                        selectedPayment === method
                          ? 'border-blue-500 bg-blue-500/10 text-white'
                          : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="font-semibold line-clamp-1">{method}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1 text-xs text-slate-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-slate-200">₹{cart.subtotal}</span>
                </div>
                <div className="flex justify-between text-emerald-400 font-medium">
                  <span>AI Bundle & Negotiation Savings</span>
                  <span>-₹{cart.discountTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (GST)</span>
                  <span className="text-slate-200">₹{cart.tax}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-slate-800">
                  <span>Total Amount</span>
                  <span className="text-blue-400 text-base">₹{cart.total}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                disabled={isCheckingOut || !isWithinSpendLimit}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/30 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 transition-all"
              >
                <CreditCard className="h-4 w-4" />
                <span>
                  {isCheckingOut
                    ? 'Processing Governed Payment...'
                    : `Pay ₹${cart.total} via ${selectedPayment}`}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
