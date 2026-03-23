import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, ChevronDown, Search, X, SlidersHorizontal, Check } from 'lucide-react';
import { PRODUCTS, cn } from '../constants';
import ProductCard from '../components/ProductCard';
import { useSearchParams } from 'react-router-dom';
import { ProductSkeleton } from '../components/Skeleton';

const CATEGORIES = ['All', 'Adaptogens', 'Superfoods', 'Herbal', 'Teas'];
const BENEFITS = ['All', 'Stress Relief', 'Immunity', 'Joint Health', 'Sleep', 'Energy'];
const SORT_OPTIONS = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Rating', value: 'rating' },
];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 100]);
  
  const activeCategory = searchParams.get('category') || 'All';
  const activeBenefit = searchParams.get('benefit') || 'All';
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    // Simulate loading state
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [searchParams, sortBy, priceRange]);

  // Scroll Lock for mobile filter
  useEffect(() => {
    if (isFilterOpen && window.innerWidth < 1024) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isFilterOpen]);

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (activeBenefit !== 'All') {
      result = result.filter(p => p.benefit.toLowerCase().includes(activeBenefit.toLowerCase()));
    }

    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.benefit.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return result;
  }, [activeCategory, activeBenefit, searchQuery, priceRange, sortBy]);

  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === 'All') {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  const FilterContent = () => (
    <div className="space-y-8">
      {/* Search in filters */}
      <div>
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-gold mb-4">Search</h3>
        <div className="relative">
          <input 
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => updateFilter('search', e.target.value)}
            className="w-full bg-beige/30 border border-forest/5 rounded-xl py-3 px-4 focus:outline-none focus:border-gold transition-colors"
          />
          {searchQuery && (
            <button 
              onClick={() => updateFilter('search', 'All')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-forest/20 hover:text-forest"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-gold mb-4">Category</h3>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => updateFilter('category', cat)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-bold transition-all border",
                activeCategory === cat ? "bg-forest text-white border-forest" : "bg-white text-forest border-forest/5 hover:border-gold"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Benefits */}
      <div>
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-gold mb-4">Benefits</h3>
        <div className="grid grid-cols-2 gap-2">
          {BENEFITS.map(benefit => (
            <button
              key={benefit}
              onClick={() => updateFilter('benefit', benefit)}
              className={cn(
                "flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all border",
                activeBenefit === benefit ? "bg-gold text-white border-gold" : "bg-white text-forest border-forest/5 hover:border-gold"
              )}
            >
              <span>{benefit}</span>
              {activeBenefit === benefit && <Check size={14} />}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-gold mb-4">Price Range</h3>
        <div className="px-2">
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
            className="w-full h-1.5 bg-forest/10 rounded-lg appearance-none cursor-pointer accent-gold"
          />
          <div className="flex justify-between mt-3 text-[10px] font-bold uppercase tracking-widest text-forest/40">
            <span>$0</span>
            <span className="text-forest">Up to ${priceRange[1]}</span>
          </div>
        </div>
      </div>

      <button 
        onClick={() => {
          setSearchParams({});
          setPriceRange([0, 100]);
          setSortBy('featured');
          setIsFilterOpen(false);
        }}
        className="w-full py-4 rounded-xl border border-forest/10 text-[10px] font-bold uppercase tracking-widest text-forest/40 hover:text-forest hover:border-forest transition-all"
      >
        Clear All Filters
      </button>
    </div>
  );

  return (
    <div className="pt-24 md:pt-32 pb-24 bg-beige/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-8 md:mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif text-forest mb-4"
          >
            Our Collection
          </motion.h1>
          <p className="text-sm md:text-base text-forest/60 max-w-2xl leading-relaxed">
            Discover our range of premium natural supplements, ethically sourced and scientifically formulated for your optimal health.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 md:mb-12 sticky top-20 md:static z-40 bg-white/80 backdrop-blur-md md:bg-white p-3 md:p-4 rounded-2xl shadow-sm border border-forest/5">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
            <button 
              onClick={() => setIsFilterOpen(true)}
              className={cn(
                "flex items-center space-x-2 px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all min-h-[44px] flex-shrink-0",
                isFilterOpen ? "bg-forest text-white" : "bg-beige text-forest hover:bg-forest/5"
              )}
            >
              <Filter size={16} />
              <span>Filters</span>
              { (activeCategory !== 'All' || activeBenefit !== 'All' || searchQuery) && (
                <span className="w-2 h-2 bg-gold rounded-full" />
              )}
            </button>

            <div className="hidden lg:flex items-center space-x-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => updateFilter('category', cat)}
                  className={cn(
                    "px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all",
                    activeCategory === cat ? "bg-gold text-white" : "text-forest/40 hover:text-forest"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative flex-grow md:flex-grow-0">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-beige text-forest px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-widest focus:outline-none cursor-pointer pr-10 w-full min-h-[44px]"
              >
                {SORT_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40" />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <FilterContent />
          </aside>

          {/* Mobile Filter Drawer */}
          <AnimatePresence>
            {isFilterOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsFilterOpen(false)}
                  className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] lg:hidden"
                />
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="fixed bottom-0 left-0 right-0 glass-drawer z-[110] p-8 rounded-t-[3rem] shadow-2xl lg:hidden max-h-[90vh] overflow-y-auto"
                >
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-serif text-forest">Filters</h2>
                    <button onClick={() => setIsFilterOpen(false)} className="p-2 -mr-2 min-h-[44px] min-w-[44px] flex items-center justify-center">
                      <X size={24} />
                    </button>
                  </div>
                  <FilterContent />
                  <div className="mt-8">
                    <button 
                      onClick={() => setIsFilterOpen(false)}
                      className="w-full bg-forest text-white py-5 rounded-full font-bold text-sm uppercase tracking-widest shadow-xl"
                    >
                      Apply Filters
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Product Grid */}
          <div className="flex-grow">
            <div className="flex items-center justify-between mb-6 md:mb-8">
              <span className="text-[10px] font-bold uppercase tracking-widest text-forest/40">
                {isLoading ? "Loading..." : `Showing ${filteredProducts.length} Products`}
              </span>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
                {[...Array(6)].map((_, i) => (
                  <ProductSkeleton key={i} />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <motion.div 
                layout
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 md:py-32 bg-white rounded-[3rem] border border-dashed border-forest/10"
              >
                <div className="max-w-xs mx-auto px-4">
                  <SlidersHorizontal size={48} className="mx-auto text-forest/10 mb-6" />
                  <h3 className="text-2xl font-serif mb-2 text-forest">No matches found</h3>
                  <p className="text-forest/50 text-sm mb-8">Try adjusting your filters or search query to find what you're looking for.</p>
                  <button 
                    onClick={() => setSearchParams({})}
                    className="w-full bg-forest text-beige py-4 rounded-full font-bold text-xs uppercase tracking-widest shadow-lg"
                  >
                    Clear All Filters
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
