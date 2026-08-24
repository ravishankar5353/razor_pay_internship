'use client';

import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  Sparkles,
  SlidersHorizontal,
  Layers,
  ArrowUpDown,
  ShoppingBag,
  TrendingUp,
  Tag,
  CheckCircle2,
  X,
} from 'lucide-react';
import { useApp } from '@/lib/store';
import { ProductCard } from '@/components/ProductCard';
import { Product, ProductCategory } from '@/types';

export default function AIStorePage() {
  const {
    products,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    addToCart,
    showToast,
  } = useApp();

  const [sortBy, setSortBy] = useState<'ai' | 'price-asc' | 'price-desc' | 'rating'>('ai');
  const [minRating, setMinRating] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [onlyAIRecommended, setOnlyAIRecommended] = useState<boolean>(false);
  const [comparedProducts, setComparedProducts] = useState<Product[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState<boolean>(false);

  const categories = [
    'All',
    'Groceries',
    'Electronics',
    'Smart Home',
    'Wellness & Fitness',
    'Gourmet Pantry',
    'Fashion',
  ];

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
        if (searchQuery.trim() && !p.name.toLowerCase().includes(searchQuery.toLowerCase()) && !p.description.toLowerCase().includes(searchQuery.toLowerCase())) {
          return false;
        }
        if (p.price > maxPrice) return false;
        if (p.rating < minRating) return false;
        if (onlyAIRecommended && !p.isAIRecommended) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'ai') return b.aiMetadata.organicRank - a.aiMetadata.organicRank;
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
      });
  }, [products, selectedCategory, searchQuery, maxPrice, minRating, onlyAIRecommended, sortBy]);

  const handleToggleCompare = (product: Product) => {
    if (comparedProducts.some((p) => p.id === product.id)) {
      setComparedProducts((prev) => prev.filter((p) => p.id !== product.id));
    } else {
      if (comparedProducts.length >= 4) {
        showToast('You can compare a maximum of 4 products at once.');
        return;
      }
      setComparedProducts((prev) => [...prev, product]);
      setIsCompareOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400">
                <ShoppingBag className="h-3.5 w-3.5" />
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                AI Store Catalog
              </h1>
              <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs font-semibold text-blue-400 border border-blue-500/20">
                {filteredProducts.length} Products
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Autonomous catalog with structured AI metadata, margin optimizations, and dynamic bundle opportunities.
            </p>
          </div>

          {/* Search & Compare Controls */}
          <div className="flex items-center gap-2.5">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search 100+ products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-800 bg-slate-900/80 pl-9 pr-8 py-2 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {comparedProducts.length > 0 && (
              <button
                onClick={() => setIsCompareOpen(true)}
                className="flex items-center gap-1.5 rounded-xl bg-blue-600/20 px-3 py-2 text-xs font-bold text-blue-400 border border-blue-500/30 hover:bg-blue-600/30 transition-all"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Compare ({comparedProducts.length})</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Filter & Sort Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            {/* AI Recommended Toggle */}
            <label className="flex items-center gap-2 cursor-pointer text-slate-300">
              <input
                type="checkbox"
                checked={onlyAIRecommended}
                onChange={(e) => setOnlyAIRecommended(e.target.checked)}
                className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-0"
              />
              <span className="flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                <span>AI Recommended Only</span>
              </span>
            </label>

            {/* Price Filter */}
            <div className="flex items-center gap-2 text-slate-400">
              <span>Max Price:</span>
              <input
                type="range"
                min="200"
                max="5000"
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="h-1.5 w-24 sm:w-32 bg-slate-800 accent-blue-500 rounded-lg cursor-pointer"
              />
              <span className="font-mono font-bold text-white">₹{maxPrice}</span>
            </div>

            {/* Min Rating */}
            <div className="flex items-center gap-1.5 text-slate-400">
              <span>Min Rating:</span>
              <select
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="rounded-lg border border-slate-800 bg-slate-900 px-2 py-1 text-xs text-white focus:outline-none"
              >
                <option value={0}>All Ratings</option>
                <option value={4.0}>4.0+ Stars</option>
                <option value={4.5}>4.5+ Stars</option>
                <option value={4.8}>4.8+ Stars</option>
              </select>
            </div>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs text-white font-medium focus:border-blue-500 focus:outline-none"
            >
              <option value="ai">AI Rank & Margin Score</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center">
            <h3 className="text-base font-semibold text-white">No products found</h3>
            <p className="text-xs text-slate-400 mt-1">
              Try adjusting your search query, price slider, or category filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onCompare={handleToggleCompare}
                isCompared={comparedProducts.some((p) => p.id === product.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Comparison Drawer / Modal */}
      {isCompareOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="relative w-full max-w-4xl rounded-2xl border border-slate-700 bg-slate-900/95 p-6 shadow-2xl overflow-y-auto max-h-[85vh]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-blue-400" />
                <h3 className="text-base font-bold text-white">Product Side-by-Side Comparison</h3>
              </div>
              <button
                onClick={() => setIsCompareOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {comparedProducts.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3"
                >
                  <h4 className="text-xs font-bold text-white line-clamp-1">{p.name}</h4>
                  <div className="text-base font-extrabold text-blue-400">₹{p.price}</div>
                  <div className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Rating:</span>
                      <span className="font-semibold text-amber-400">{p.rating} ★</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Margin:</span>
                      <span className="font-semibold text-emerald-400">{p.margin}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Stock:</span>
                      <span>{p.stock} units</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">AI Rank:</span>
                      <span className="font-semibold text-blue-400">{p.aiMetadata.organicRank}%</span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      addToCart(p, 1);
                      showToast(`Added ${p.name} to cart`);
                    }}
                    className="w-full rounded-lg bg-blue-600 py-1.5 text-xs font-bold text-white hover:bg-blue-500 transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
