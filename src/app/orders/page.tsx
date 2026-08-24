'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Package, ShoppingBag, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { useApp } from '@/lib/store';

export default function CustomerOrdersPage() {
  const { orders } = useApp();

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white tracking-tight">Your Orders</h1>
              <p className="text-xs text-slate-400">Track and view previous AI-governed transactions.</p>
            </div>
          </div>

          <Link
            href="/store"
            className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-500 transition-all font-mono"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Continue Shopping</span>
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-12 text-center space-y-4">
            <Package className="h-12 w-12 text-slate-600 mx-auto" />
            <h3 className="text-lg font-bold text-white">No orders yet</h3>
            <p className="text-xs text-slate-400">Discover tailored products and complete your first checkout!</p>
            <Link
              href="/store"
              className="inline-flex rounded-xl bg-blue-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-blue-500"
            >
              Explore AI Store
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 space-y-4 shadow-xl"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3 text-xs">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-blue-400 text-sm">{order.id}</span>
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                      {order.status}
                    </span>
                  </div>
                  <div className="text-slate-400 font-mono text-[11px]">
                    Settlement: <strong>{order.paymentMethod}</strong> • Policy:{' '}
                    <strong className="text-emerald-400">{order.policyValidationStatus}</strong>
                  </div>
                </div>

                <div className="space-y-2">
                  {order.items.map((item) => (
                    <div
                      key={item.productId}
                      className="flex items-center justify-between rounded-xl bg-slate-950 p-3 text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative h-10 w-10 rounded-lg overflow-hidden bg-slate-900 shrink-0">
                          <Image
                            src={item.image}
                            alt={item.productName}
                            fill
                            className="object-cover"
                            sizes="40px"
                          />
                        </div>
                        <div>
                          <h4 className="font-bold text-white text-xs">{item.productName}</h4>
                          <span className="text-[10px] text-slate-500">Qty: {item.quantity}</span>
                        </div>
                      </div>
                      <span className="font-mono font-bold text-white text-sm">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs">
                  <span className="text-slate-400">Total Paid:</span>
                  <span className="text-lg font-extrabold text-emerald-400 font-mono">
                    ₹{order.totalAmount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
