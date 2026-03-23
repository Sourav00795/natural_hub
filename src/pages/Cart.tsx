import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, removeFromCart, updateQuantity, clearCart } from '../store';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

export default function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.app.cart);
  
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    toast.success('Checkout successful! Thank you for your order.');
    dispatch(clearCart());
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
            <ShoppingBag size={32} />
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-serif text-forest mb-4">Your Cart</h1>
          <p className="text-forest/60">Ready to start your wellness journey?</p>
        </div>

        {cartItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16 items-start">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4 md:space-y-6">
              <AnimatePresence mode="popLayout">
                {cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="bg-white p-4 md:p-6 rounded-3xl shadow-sm border border-forest/5 flex items-center gap-4 md:gap-6 group"
                  >
                    <div className="w-20 h-20 md:w-32 md:h-32 rounded-2xl overflow-hidden bg-beige flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex justify-between items-start mb-1 md:mb-2">
                        <div className="min-w-0">
                          <h3 className="text-base md:text-xl font-serif text-forest mb-0.5 md:mb-1 truncate">{item.name}</h3>
                          <p className="text-[10px] text-forest/40 uppercase tracking-widest font-bold">{item.category}</p>
                        </div>
                        <button 
                          onClick={() => dispatch(removeFromCart(item.id))}
                          className="p-2 text-forest/20 hover:text-red-500 transition-colors flex-shrink-0 min-h-[44px] min-w-[44px] flex items-center justify-center"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <div className="flex justify-between items-center mt-2 md:mt-4">
                        <div className="flex items-center bg-beige rounded-full px-2 py-1">
                          <button 
                            onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                            className="p-2 hover:text-gold transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 md:w-10 text-center font-bold text-xs md:text-sm">{item.quantity}</span>
                          <button 
                            onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                            className="p-2 hover:text-gold transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <span className="text-sm md:text-lg font-bold text-forest">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              <div className="pt-6 md:pt-8 border-t border-forest/10 flex flex-col sm:flex-row justify-between items-center gap-4">
                <Link to="/products" className="text-forest/40 hover:text-forest font-bold text-xs md:text-sm flex items-center transition-colors min-h-[44px]">
                  <ArrowRight size={16} className="mr-2 rotate-180" />
                  Continue Shopping
                </Link>
                <button 
                  onClick={() => dispatch(clearCart())}
                  className="text-red-500/60 hover:text-red-500 font-bold text-xs md:text-sm transition-colors min-h-[44px]"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-forest text-beige p-6 md:p-10 rounded-[2.5rem] md:rounded-[3rem] shadow-2xl sticky top-24 md:top-32"
            >
              <h2 className="text-2xl md:text-3xl font-serif mb-6 md:mb-8">Order Summary</h2>
              <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                <div className="flex justify-between text-beige/60 text-sm md:text-base">
                  <span>Subtotal</span>
                  <span className="font-bold text-beige">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-beige/60 text-sm md:text-base">
                  <span>Shipping</span>
                  <span className="font-bold text-beige">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-[10px] text-gold font-bold uppercase tracking-widest">
                    Add ${(50 - subtotal).toFixed(2)} more for FREE shipping
                  </p>
                )}
                <div className="pt-4 border-t border-beige/10 flex justify-between text-lg md:text-xl">
                  <span>Total</span>
                  <span className="font-bold text-gold">${total.toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                className="w-full bg-gold text-white py-4 md:py-5 rounded-full font-bold text-base md:text-lg uppercase tracking-widest hover:bg-white hover:text-forest transition-all duration-500 shadow-xl mb-6 md:mb-8 min-h-[56px]"
              >
                Checkout Now
              </button>

              <div className="space-y-3 md:space-y-4">
                {[
                  { icon: Truck, text: "Free shipping over $50" },
                  { icon: ShieldCheck, text: "Secure checkout guaranteed" },
                  { icon: RotateCcw, text: "30-day money back guarantee" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3 text-beige/40">
                    <item.icon size={16} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-32 bg-white rounded-[3rem] border border-dashed border-forest/10"
          >
            <div className="max-w-xs mx-auto">
              <ShoppingBag size={48} className="mx-auto text-forest/10 mb-6" />
              <h3 className="text-2xl font-serif mb-2">Your cart is empty</h3>
              <p className="text-forest/50 text-sm mb-8">Looks like you haven't added anything to your cart yet.</p>
              <Link 
                to="/products" 
                className="bg-forest text-beige px-8 py-3 rounded-full font-bold text-sm inline-block"
              >
                Start Shopping
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
