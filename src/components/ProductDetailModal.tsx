'use client';

import React from 'react';
import Image from 'next/image';
import {
  X,
  Star,
  Sparkles,
  ShoppingBag,
  Heart,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Package,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { Product } from '@/types';
import { useApp } from '@/lib/store';

interface ProductDetailModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductDetailModal({ product, isOpen, onClose }: ProductDetailModalProps) {
  const { addToCart, showToast } = useApp();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-3xl rounded-2xl border border-slate-700 bg-slate-900/95 p-6 shadow-2xl shadow-blue-500/10 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Product Image & Badges */}
          <div>
            <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-slate-950 border border-slate-800">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {product.isAIRecommended && (
                <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-1 text-xs font-bold text-white shadow-lg">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>AI Recommended</span>
                </span>
              )}
            </div>

            {/* AI Autonomous Margin & Sustainability Signals */}
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
                <span className="text-[10px] text-slate-400 block">Merchant Margin</span>
                <span className="font-mono font-bold text-emerald-400">{product.margin}%</span>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
                <span className="text-[10px] text-slate-400 block">Sustainability</span>
                <span className="font-mono font-bold text-blue-400">{product.aiMetadata.sustainabilityScore}/100</span>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
                <span className="text-[10px] text-slate-400 block">Price Sensitivity</span>
                <span className="font-mono font-bold text-purple-400">{product.priceSensitivity}</span>
              </div>
            </div>
          </div>

          {/* Product Info & Reason */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="font-semibold text-blue-400">{product.category}</span>
                <span>•</span>
                <div className="flex items-center gap-1 text-amber-400 font-semibold">
                  <Star className="h-3.5 w-3.5 fill-amber-400" />
                  <span>{product.rating}</span>
                  <span className="text-slate-500">({product.reviewsCount} reviews)</span>
                </div>
              </div>

              <h2 className="text-lg font-bold text-white mt-1">{product.name}</h2>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">{product.description}</p>

              {/* WHY THIS WAS RECOMMENDED (Observable Reasons) */}
              <div className="mt-4 rounded-xl border border-blue-500/30 bg-blue-950/30 p-3.5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-400 uppercase tracking-wider">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Why This Was Recommended</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {product.aiMetadata.recommendedReason}
                </p>
                <div className="text-[10px] text-slate-400 flex items-center gap-2 pt-1 border-t border-slate-800">
                  <span>Organic Rank: {product.aiMetadata.organicRank}%</span>
                  <span>•</span>
                  <span>Seasonal Relevance: {product.aiMetadata.seasonalRelevance}%</span>
                </div>
              </div>

              {/* Use Cases & Bundle Opportunities */}
              <div className="mt-4 space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  Best Use Cases
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.useCases.map((useCase) => (
                    <span
                      key={useCase}
                      className="rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                    >
                      {useCase}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Price & Add to Cart */}
            <div className="mt-6 border-t border-slate-800 pt-4 flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-extrabold text-white">₹{product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-slate-500 line-through">
                      ₹{product.originalPrice}
                    </span>
                  )}
                  {product.discountPercent && (
                    <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs font-bold text-emerald-400">
                      {product.discountPercent}% OFF
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-slate-400">
                  In Stock: {product.stock} units available
                </span>
              </div>

              <button
                onClick={() => {
                  addToCart(product, 1);
                  onClose();
                }}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 transition-all"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
