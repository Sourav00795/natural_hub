import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Search, User, Menu, X, Heart, ChevronRight, Instagram, Twitter, Facebook } from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { cn, PRODUCTS } from '../constants';
import MobileBottomNav from './MobileBottomNav';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>(
    JSON.parse(localStorage.getItem('recentSearches') || '[]')
  );

  const location = useLocation();
  const navigate = useNavigate();
  const cartItems = useSelector((state: RootState) => state.app.cart);
  const wishlist = useSelector((state: RootState) => state.app.wishlist);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll Lock
  useEffect(() => {
    if (isMobileMenuOpen || isSearchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen, isSearchOpen]);

  // Focus search input
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 300);
    }
  }, [isSearchOpen]);

  const navLinks = [
    { name: 'Shop All', href: '/products' },
    { name: 'Our Story', href: '/our-story' },
    { name: 'Science', href: '/science' },
    { name: 'Contact', href: '/contact' },
  ];

  const filteredProducts = PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.benefit.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5);

  const handleSearch = (query: string) => {
    if (!query.trim()) return;
    const newRecent = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
    setRecentSearches(newRecent);
    localStorage.setItem('recentSearches', JSON.stringify(newRecent));
    navigate(`/products?search=${encodeURIComponent(query)}`);
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 md:px-6 py-4',
          isScrolled || isMobileMenuOpen || isSearchOpen ? 'bg-white/90 backdrop-blur-lg shadow-sm py-3' : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-forest p-2 -ml-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open Menu"
          >
            <Menu size={24} />
          </button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.slice(0, 2).map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                className={({ isActive }) => cn(
                  "text-sm font-medium tracking-wide transition-all relative group",
                  isActive ? "text-gold" : "text-forest hover:text-gold"
                )}
              >
                {link.name}
                <span className={cn(
                  "absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all group-hover:w-full",
                  location.pathname === link.href && "w-full"
                )} />
              </NavLink>
            ))}
          </div>

          {/* Logo */}
          <Link to="/" className="flex flex-col items-center">
            <span className="font-serif text-xl md:text-2xl font-bold tracking-tighter text-forest">
              NATURAL HUB
            </span>
            <span className="text-[7px] md:text-[8px] tracking-[0.3em] uppercase opacity-60 -mt-1">
              Pure Wellness
            </span>
          </Link>

          {/* Icons */}
          <div className="flex items-center space-x-2 md:space-x-6">
            <div className="hidden lg:flex items-center space-x-8 mr-4">
              {navLinks.slice(2).map((link) => (
                <NavLink
                  key={link.name}
                  to={link.href}
                  className={({ isActive }) => cn(
                    "text-sm font-medium tracking-wide transition-all relative group",
                    isActive ? "text-gold" : "text-forest hover:text-gold"
                  )}
                >
                  {link.name}
                  <span className={cn(
                    "absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all group-hover:w-full",
                    location.pathname === link.href && "w-full"
                  )} />
                </NavLink>
              ))}
            </div>
            
            <div className="flex items-center space-x-1 md:space-x-4">
              <button 
                className="hover:text-gold transition-colors p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <Link 
                to="/wishlist" 
                className="hidden md:flex hover:text-gold transition-colors p-2 relative min-h-[44px] min-w-[44px] items-center justify-center"
                aria-label="Wishlist"
              >
                <Heart size={20} className={wishlist.length > 0 ? "fill-gold text-gold" : ""} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 bg-gold text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <Link 
                to="/cart" 
                className="hover:text-gold transition-colors p-2 relative min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Cart"
              >
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-1 right-1 bg-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </Link>
              <Link 
                to="/account" 
                className="hidden md:flex hover:text-gold transition-colors p-2 min-h-[44px] min-w-[44px] items-center justify-center"
                aria-label="Account"
              >
                <User size={20} />
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="fixed inset-0 bg-forest/20 backdrop-blur-sm z-[55]"
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 left-0 bottom-0 w-[85%] max-w-sm bg-white z-[60] p-8 flex flex-col shadow-2xl"
              >
                <div className="flex justify-between items-center mb-12">
                  <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="flex flex-col items-start">
                    <span className="font-serif text-xl font-bold tracking-tighter text-forest">
                      NATURAL HUB
                    </span>
                    <span className="text-[7px] tracking-[0.3em] uppercase opacity-60 -mt-1 text-forest">
                      Pure Wellness
                    </span>
                  </Link>
                  <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 -mr-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-forest">
                    <X size={24} />
                  </button>
                </div>

                <div className="flex flex-col space-y-2">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.name}
                      to={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={({ isActive }) => cn(
                        "flex items-center justify-between py-4 border-b border-forest/10 group",
                        isActive ? "text-gold" : "text-forest"
                      )}
                    >
                      <span className="font-serif text-2xl group-hover:translate-x-2 transition-transform">{link.name}</span>
                      <ChevronRight size={20} className="text-forest/30" />
                    </NavLink>
                  ))}
                  <Link
                    to="/wishlist"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between py-4 border-b border-forest/10 text-forest"
                  >
                    <span className="font-serif text-2xl">Wishlist</span>
                    <div className="flex items-center space-x-2">
                      {wishlist.length > 0 && <span className="bg-gold text-white text-[10px] px-2 py-0.5 rounded-full">{wishlist.length}</span>}
                      <ChevronRight size={20} className="text-forest/30" />
                    </div>
                  </Link>
                  <Link
                    to="/account"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between py-4 border-b border-forest/10 text-forest"
                  >
                    <span className="font-serif text-2xl">Account</span>
                    <ChevronRight size={20} className="text-forest/30" />
                  </Link>
                </div>

                <div className="mt-auto pt-8">
                  <div className="flex space-x-6 mb-8">
                    <a href="#" className="text-forest/60 hover:text-gold transition-colors"><Instagram size={20} /></a>
                    <a href="#" className="text-forest/60 hover:text-gold transition-colors"><Twitter size={20} /></a>
                    <a href="#" className="text-forest/60 hover:text-gold transition-colors"><Facebook size={20} /></a>
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-forest/40">
                    &copy; 2024 Natural Hub. <br /> All Rights Reserved.
                  </p>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Search Overlay */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed inset-0 bg-white z-[70] p-6 md:p-12 overflow-y-auto"
            >
              <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8 md:mb-12">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gold">Search Our Collection</span>
                  <button onClick={() => setIsSearchOpen(false)} className="p-2 -mr-2 hover:rotate-90 transition-transform min-h-[44px] min-w-[44px] flex items-center justify-center">
                    <X size={32} />
                  </button>
                </div>
                
                <div className="relative mb-12">
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search products, ingredients, benefits..."
                    className="w-full text-2xl md:text-5xl font-serif border-b-2 border-forest/10 py-4 focus:outline-none focus:border-gold transition-colors placeholder:text-forest/10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
                  />
                  <Search className="absolute right-0 top-1/2 -translate-y-1/2 text-forest/20" size={32} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-gold mb-6">Recent Searches</h3>
                    <div className="flex flex-wrap gap-3">
                      {recentSearches.length > 0 ? (
                        recentSearches.map((s, i) => (
                          <button 
                            key={i} 
                            onClick={() => handleSearch(s)}
                            className="px-4 py-2 bg-beige rounded-full text-sm hover:bg-gold hover:text-white transition-all"
                          >
                            {s}
                          </button>
                        ))
                      ) : (
                        <p className="text-forest/40 text-sm italic">No recent searches</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-gold mb-6">Suggestions</h3>
                    <div className="space-y-4">
                      {searchQuery.length > 0 ? (
                        filteredProducts.length > 0 ? (
                          filteredProducts.map(p => (
                            <Link 
                              key={p.id} 
                              to={`/product/${p.id}`}
                              onClick={() => setIsSearchOpen(false)}
                              className="flex items-center space-x-4 group"
                            >
                              <div className="w-16 h-16 rounded-lg overflow-hidden bg-beige flex-shrink-0">
                                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                              </div>
                              <div>
                                <h4 className="font-bold group-hover:text-gold transition-colors">{p.name}</h4>
                                <p className="text-xs text-forest/50">{p.benefit}</p>
                              </div>
                            </Link>
                          ))
                        ) : (
                          <p className="text-forest/40 text-sm italic">No products found for "{searchQuery}"</p>
                        )
                      ) : (
                        ['Ashwagandha', 'Immunity', 'Stress', 'Sleep'].map(s => (
                          <button 
                            key={s} 
                            onClick={() => setSearchQuery(s)}
                            className="block text-xl font-serif hover:text-gold transition-colors"
                          >
                            {s}
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      <MobileBottomNav onSearchOpen={() => setIsSearchOpen(true)} />
    </>
  );
}
