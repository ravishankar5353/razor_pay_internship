'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, ArrowRight, Trash2, Plus, Minus, ShieldCheck, Zap } from 'lucide-react';
import { useApp } from '@/lib/store';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, createOrder, showToast } = useApp();

  const handleCheckout = async () => {
    if (cart.items.length === 0) return;
    try {
      await createOrder('Razorpay UPI');
      showToast('🎉 Order confirmed and settled via Razorpay token!');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white">Shopping Cart</h1>
              <p className="text-xs text-slate-400">Review items and governed discounts.</p>
            </div>
          </div>

          <Link href="/store" className="text-xs font-bold text-blue-400 hover:underline">
            Back to AI Store →
          </Link>
        </div>

        {cart.items.length === 0 ? (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-12 text-center space-y-4">
            <ShoppingBag className="h-12 w-12 text-slate-600 mx-auto" />
            <h3 className="text-lg font-bold text-white">Your cart is empty</h3>
            <p className="text-xs text-slate-400">Browse 100+ items and build smart bundles in our AI Store.</p>
            <Link
              href="/store"
              className="inline-flex rounded-xl bg-blue-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-blue-500 font-mono"
            >
              Explore AI Store
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-3">
              {cart.items.map((item) => (
                <div
                  key={item.product.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative h-14 w-14 rounded-xl overflow-hidden bg-slate-950 shrink-0">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-xs sm:text-sm">{item.product.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-bold text-blue-400 font-mono text-sm">
                          ₹{item.negotiatedPrice || item.product.price}
                        </span>
                        {item.appliedDiscountPercent > 0 && (
                          <span className="rounded bg-emerald-500/20 px-1.5 py-0.2 text-[9px] font-bold text-emerald-400">
                            {item.appliedDiscountPercent}% OFF
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 rounded-xl bg-slate-950 px-2 py-1 border border-slate-800">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="text-slate-400 hover:text-white"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-xs font-bold text-white font-mono px-1">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="text-slate-400 hover:text-white"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-slate-500 hover:text-rose-400 p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4 rounded-3xl border border-blue-500/30 bg-slate-900/90 p-6 space-y-4 shadow-xl">
              <h3 className="font-bold text-white text-sm uppercase tracking-wider font-mono">
                Order Summary
              </h3>

              <div className="space-y-2 text-xs border-b border-slate-800 pb-3">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal:</span>
                  <span className="font-mono text-white">₹{cart.subtotal}</span>
                </div>
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Dynamic AI Savings:</span>
                  <span className="font-mono">-₹{cart.savings}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Estimated Tax:</span>
                  <span className="font-mono text-white">₹{cart.tax}</span>
                </div>
              </div>

              <div className="flex justify-between text-base font-extrabold text-white">
                <span>Total Amount:</span>
                <span className="text-emerald-400 font-mono text-xl">₹{cart.total}</span>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 transition-all font-mono"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
