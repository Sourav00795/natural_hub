import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, toggleWishlist, addToCart } from '../store';
import { PRODUCTS } from '../constants';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

export default function Wishlist() {
  const dispatch = useDispatch();
  const wishlistIds = useSelector((state: RootState) => state.app.wishlist);
  const wishlistProducts = PRODUCTS.filter(p => wishlistIds.includes(p.id));

  const handleMoveToCart = (product: any) => {
    dispatch(addToCart(product));
    dispatch(toggleWishlist(product.id));
    toast.success(`${product.name} moved to cart`);
  };

  return (
    <div className="pt-32 pb-24 bg-beige/10 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center text-gold mx-auto mb-6"
          >
            <Heart size={32} className="fill-current" />
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-serif text-forest mb-4">My Wishlist</h1>
          <p className="text-forest/60">Your curated selection of wellness essentials.</p>
        </div>

        {wishlistProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {wishlistProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <button 
                      onClick={() => dispatch(toggleWishlist(product.id))}
                      className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur-sm rounded-full text-forest hover:text-red-500 transition-colors shadow-lg"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-serif text-forest mb-1">{product.name}</h3>
                        <p className="text-xs text-forest/40 uppercase tracking-widest font-bold">{product.category}</p>
                      </div>
                      <span className="text-xl font-bold text-forest">${product.price}</span>
                    </div>
                    <p className="text-sm text-forest/60 mb-8 line-clamp-2 leading-relaxed">{product.benefit}</p>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => handleMoveToCart(product)}
                        className="flex-grow bg-gold text-white py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-forest transition-all flex items-center justify-center shadow-lg"
                      >
                        <ShoppingBag size={16} className="mr-2" />
                        Move to Cart
                      </button>
                      <Link 
                        to={`/product/${product.id}`}
                        className="p-4 bg-beige text-forest rounded-xl hover:bg-forest hover:text-white transition-all shadow-lg"
                      >
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-32 bg-white rounded-[3rem] border border-dashed border-forest/10"
          >
            <div className="max-w-xs mx-auto">
              <Heart size={48} className="mx-auto text-forest/10 mb-6" />
              <h3 className="text-2xl font-serif mb-2">Your wishlist is empty</h3>
              <p className="text-forest/50 text-sm mb-8">Start adding your favorite wellness products to keep track of them.</p>
              <Link 
                to="/products" 
                className="bg-forest text-beige px-8 py-3 rounded-full font-bold text-sm inline-block"
              >
                Explore Products
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
