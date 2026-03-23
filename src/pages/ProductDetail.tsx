import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShoppingBag, Heart, ShieldCheck, Leaf, Zap, ArrowLeft, ChevronRight, Minus, Plus, Share2 } from 'lucide-react';
import { PRODUCTS, cn } from '../constants';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, toggleWishlist, RootState } from '../store';
import { toast } from 'sonner';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = PRODUCTS.find(p => p.id === id);
  const wishlist = useSelector((state: RootState) => state.app.wishlist);
  const isWishlisted = wishlist.includes(product?.id || '');
  
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isAdding, setIsAdding] = useState(false);
  const [isStickyVisible, setIsStickyVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsStickyVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!product) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h1 className="text-4xl font-serif mb-8">Product Not Found</h1>
        <Link to="/products" className="bg-forest text-beige px-8 py-3 rounded-full font-bold">
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    setIsAdding(true);
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart(product));
    }
    toast.success(`${quantity} x ${product.name} added to cart`);
    setTimeout(() => setIsAdding(false), 1500);
  };

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="pt-32 pb-24 bg-beige/10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumbs */}
        <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-forest/40 mb-12">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link to="/products" className="hover:text-gold transition-colors">Shop</Link>
          <ChevronRight size={12} />
          <span className="text-forest">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-32">
          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-white shadow-xl border border-forest/5 group">
              <motion.img 
                layoutId={`product-image-${product.id}`}
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden bg-white border border-forest/5 cursor-pointer hover:border-gold transition-colors">
                  <img src={product.image} alt="" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="mb-8">
              <span className="inline-block bg-gold text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full mb-6">
                {product.category}
              </span>
              <h1 className="text-5xl md:text-6xl font-serif text-forest mb-4 leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-1 text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className={i < Math.floor(product.rating) ? 'fill-gold' : 'text-gray-200'} />
                  ))}
                  <span className="text-forest font-bold ml-2">{product.rating}</span>
                </div>
                <span className="text-forest/30">|</span>
                <span className="text-xs font-bold uppercase tracking-widest text-forest/40">{product.reviews} Reviews</span>
              </div>
              <div className="text-3xl font-bold text-forest mb-8">${product.price}</div>
              <p className="text-lg text-forest/60 leading-relaxed mb-10">
                {product.description}
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-6 mb-12">
              <div className="flex items-center space-x-6">
                <div className="flex items-center bg-white border border-forest/10 rounded-full px-4 py-2">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:text-gold transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:text-gold transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>
                <button 
                  onClick={() => dispatch(toggleWishlist(product.id))}
                  className={cn(
                    "p-4 rounded-full border transition-all duration-300",
                    isWishlisted ? "bg-gold border-gold text-white" : "border-forest/10 hover:border-gold hover:text-gold"
                  )}
                >
                  <Heart size={24} className={isWishlisted ? "fill-current" : ""} />
                </button>
                <button className="p-4 rounded-full border border-forest/10 hover:border-gold hover:text-gold transition-all duration-300">
                  <Share2 size={24} />
                </button>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                disabled={isAdding}
                className={cn(
                  "w-full py-5 rounded-full font-bold text-lg uppercase tracking-widest transition-all duration-500 shadow-xl flex items-center justify-center space-x-3",
                  isAdding ? "bg-forest text-white" : "bg-gold text-white hover:bg-forest"
                )}
              >
                <AnimatePresence mode="wait">
                  {isAdding ? (
                    <motion.span
                      key="added"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      Added to Cart ✓
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center"
                    >
                      <ShoppingBag size={20} className="mr-3" />
                      Add to Cart — ${product.price * quantity}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-12 border-t border-forest/10">
              {[
                { icon: Leaf, text: "100% Natural" },
                { icon: ShieldCheck, text: "Lab Tested" },
                { icon: Zap, text: "No Fillers" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-beige flex items-center justify-center text-gold">
                    <item.icon size={20} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-forest/40">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mb-20 md:mb-32">
          <div className="flex border-b border-forest/10 mb-8 md:mb-12 overflow-x-auto no-scrollbar">
            {['description', 'ingredients', 'benefits', 'reviews'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-6 md:px-8 py-4 text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all relative whitespace-nowrap",
                  activeTab === tab ? "text-gold" : "text-forest/40 hover:text-forest"
                )}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold" />
                )}
              </button>
            ))}
          </div>

          <div className="max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-forest/70 leading-relaxed text-base md:text-lg"
              >
                {activeTab === 'description' && (
                  <div className="space-y-4 md:space-y-6">
                    <p>{product.description}</p>
                    <p>Our {product.name} is meticulously crafted to provide the highest quality support for your wellness journey. Each batch undergoes rigorous testing to ensure purity, potency, and safety.</p>
                  </div>
                )}
                {activeTab === 'ingredients' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    {product.ingredients.map((ing, i) => (
                      <div key={i} className="flex items-center space-x-4 p-4 bg-white rounded-2xl border border-forest/5 shadow-sm">
                        <div className="w-2 h-2 bg-gold rounded-full" />
                        <span className="font-bold text-forest text-sm md:text-base">{ing}</span>
                      </div>
                    ))}
                  </div>
                )}
                {activeTab === 'benefits' && (
                  <div className="space-y-4 md:space-y-6">
                    <p>Experience a range of benefits with regular use of {product.name}:</p>
                    <ul className="space-y-3 md:space-y-4">
                      {[
                        "Supports natural energy levels without the crash",
                        "Promotes mental clarity and cognitive function",
                        "Enhances the body's natural defense mechanisms",
                        "Crafted with 100% bio-available ingredients"
                      ].map((benefit, i) => (
                        <li key={i} className="flex items-start space-x-3 text-sm md:text-base">
                          <Zap size={18} className="text-gold mt-1 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {activeTab === 'reviews' && (
                  <div className="space-y-6 md:space-y-8">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="p-6 md:p-8 bg-white rounded-3xl border border-forest/5 shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <div className="flex items-center space-x-1 text-gold mb-2">
                              {[...Array(5)].map((_, i) => <Star key={i} size={12} className="fill-gold" />)}
                            </div>
                            <h4 className="font-bold text-forest text-sm md:text-base">Verified Customer</h4>
                          </div>
                          <span className="text-[10px] text-forest/30 uppercase tracking-widest font-bold">2 weeks ago</span>
                        </div>
                        <p className="text-forest/60 italic text-sm md:text-base leading-relaxed">"I've been using this for about a month now and I can definitely feel the difference. My energy levels are much more stable throughout the day."</p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl md:text-4xl font-serif mb-8 md:mb-12">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky Add to Cart */}
      <AnimatePresence>
        {isStickyVisible && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-[72px] left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-forest/10 p-4 z-40 lg:hidden shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)]"
          >
            <div className="flex items-center justify-between gap-4 max-w-7xl mx-auto">
              <div className="flex-shrink-0">
                <div className="font-bold text-forest text-lg">${product.price}</div>
                <div className="text-[10px] uppercase tracking-widest text-forest/40 truncate max-w-[120px]">{product.name}</div>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-grow bg-gold text-white py-4 rounded-full font-bold text-xs uppercase tracking-widest shadow-lg min-h-[48px]"
              >
                Add to Cart
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
