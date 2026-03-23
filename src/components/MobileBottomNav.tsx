import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ShoppingBag, Heart, User, Search } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { cn } from '../constants';

interface MobileBottomNavProps {
  onSearchOpen: () => void;
}

export default function MobileBottomNav({ onSearchOpen }: MobileBottomNavProps) {
  const cartItems = useSelector((state: RootState) => state.app.cart);
  const wishlist = useSelector((state: RootState) => state.app.wishlist);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const navItems = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: ShoppingBag, label: 'Shop', href: '/products' },
    { icon: Search, label: 'Search', onClick: onSearchOpen },
    { icon: Heart, label: 'Wishlist', href: '/wishlist', badge: wishlist.length },
    { icon: User, label: 'Account', href: '/account' },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-[100] bg-white/80 backdrop-blur-xl border-t border-forest/5 pb-safe pt-2 px-4 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)]">
      <div className="max-w-md mx-auto flex items-center justify-between">
        {navItems.map((item, i) => {
          if (item.onClick) {
            return (
              <button
                key={i}
                onClick={item.onClick}
                className="flex flex-col items-center justify-center space-y-1 p-2 min-w-[64px] group"
              >
                <item.icon size={20} className="text-forest/40 group-active:scale-90 transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-forest/40">{item.label}</span>
              </button>
            );
          }

          return (
            <NavLink
              key={i}
              to={item.href!}
              className={({ isActive }) => cn(
                "flex flex-col items-center justify-center space-y-1 p-2 min-w-[64px] transition-all relative",
                isActive ? "text-gold" : "text-forest/40"
              )}
            >
              <item.icon size={20} className={cn("transition-transform", "group-active:scale-90")} />
              <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute top-1 right-3 bg-gold text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}
