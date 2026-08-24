'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Sparkles,
  Plus,
  Star,
  Heart,
  Layers,
  Info,
  Check,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';
import { Product } from '@/types';
import { useApp } from '@/lib/store';
import { ProductDetailModal } from './ProductDetailModal';

interface ProductCardProps {
  product: Product;
  onCompare?: (p: Product) => void;
  isCompared?: boolean;
}

export function ProductCard({ product, onCompare, isCompared }: ProductCardProps) {
  const { addToCart, showToast } = useApp();
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const toggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    showToast(isWishlisted ? `Removed ${product.name} from wishlist` : `Saved ${product.name} to wishlist`);
  };

  return (
    <>
      <div
        onClick={() => setIsDetailOpen(true)}
        className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10 cursor-pointer"
      >
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-1 mb-3 z-10">
          <div className="flex flex-wrap items-center gap-1.5">
            {product.isAIRecommended && (
              <span className="flex items-center gap-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm shadow-blue-500/30">
                <Sparkles className="h-3 w-3" />
                <span>AI Recommended</span>
              </span>
            )}
            {product.isTrending && (
              <span className="flex items-center gap-1 rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-400 border border-amber-500/30">
                <TrendingUp className="h-3 w-3" />
                <span>Trending</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            {onCompare && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onCompare(product);
                }}
                className={`rounded-lg p-1.5 text-xs transition-colors ${
                  isCompared
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800/80 text-slate-400 hover:text-white'
                }`}
                title="Compare Product"
              >
                <Layers className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              onClick={toggleWishlist}
              className={`rounded-lg p-1.5 text-xs transition-colors ${
                isWishlisted
                  ? 'bg-rose-500/20 text-rose-400'
                  : 'bg-slate-800/80 text-slate-400 hover:text-rose-400'
              }`}
              title="Save to Wishlist"
            >
              <Heart className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-rose-400' : ''}`} />
            </button>
          </div>
        </div>

        {/* Product Image */}
        <div className="relative mb-3 h-44 w-full overflow-hidden rounded-xl bg-slate-950">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {product.discountPercent && product.discountPercent > 0 && (
            <span className="absolute bottom-2 left-2 rounded-md bg-rose-600/90 px-2 py-0.5 text-[10px] font-bold text-white shadow-md">
              {product.discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Content Body */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
              <span>{product.category}</span>
              <div className="flex items-center gap-1 text-amber-400 font-semibold">
                <Star className="h-3 w-3 fill-amber-400" />
                <span>{product.rating}</span>
                <span className="text-slate-500">({product.reviewsCount})</span>
              </div>
            </div>

            <h3 className="text-sm font-bold text-white line-clamp-1 group-hover:text-blue-400 transition-colors">
              {product.name}
            </h3>

            <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* AI Observable Reason Snippet */}
          <div className="mt-2.5 rounded-lg border border-slate-800/80 bg-slate-950/60 p-2 text-[11px] text-slate-300">
            <span className="text-[9px] font-bold uppercase tracking-wider text-blue-400 block">
              AI Match: {product.aiMetadata.organicRank}%
            </span>
            <p className="line-clamp-1 text-[10px] text-slate-400 mt-0.5">
              {product.aiMetadata.recommendedReason}
            </p>
          </div>

          {/* Pricing & Quick Add Action */}
          <div className="mt-3.5 flex items-center justify-between border-t border-slate-800/80 pt-3">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-extrabold text-white">₹{product.price}</span>
                {product.originalPrice > product.price && (
                  <span className="text-xs text-slate-500 line-through">
                    ₹{product.originalPrice}
                  </span>
                )}
              </div>
              <span className="text-[10px] text-slate-500 block">
                Stock: {product.stock} units
              </span>
            </div>

            <button
              onClick={handleQuickAdd}
              className={`flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold transition-all shadow-md ${
                isAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-blue-600 text-white hover:bg-blue-500 shadow-blue-600/20'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  <span>Quick Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={product}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
      />
    </>
  );
}
