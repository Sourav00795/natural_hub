import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-forest text-beige pt-24 pb-32 lg:pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="flex flex-col mb-8">
              <span className="font-serif text-3xl font-bold tracking-tighter">NATURAL HUB</span>
              <span className="text-[10px] tracking-[0.3em] uppercase opacity-60">Pure Wellness</span>
            </Link>
            <p className="text-beige/60 leading-relaxed mb-8">
              Crafting premium natural supplements for the modern health seeker. 
              Rooted in tradition, proven by science.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 rounded-full border border-beige/20 flex items-center justify-center hover:bg-gold hover:border-gold transition-all cursor-pointer">
                <span className="text-xs font-bold">IG</span>
              </div>
              <div className="w-10 h-10 rounded-full border border-beige/20 flex items-center justify-center hover:bg-gold hover:border-gold transition-all cursor-pointer">
                <span className="text-xs font-bold">FB</span>
              </div>
              <div className="w-10 h-10 rounded-full border border-beige/20 flex items-center justify-center hover:bg-gold hover:border-gold transition-all cursor-pointer">
                <span className="text-xs font-bold">TW</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-8">Shop</h4>
            <ul className="space-y-4 text-beige/60">
              <li><Link to="/products" className="hover:text-gold transition-colors">All Products</Link></li>
              <li><Link to="/products?category=Adaptogens" className="hover:text-gold transition-colors">Adaptogens</Link></li>
              <li><Link to="/products?category=Superfoods" className="hover:text-gold transition-colors">Superfoods</Link></li>
              <li><Link to="/products?category=Herbal" className="hover:text-gold transition-colors">Herbal</Link></li>
              <li><Link to="/products?category=Teas" className="hover:text-gold transition-colors">Teas</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-8">Company</h4>
            <ul className="space-y-4 text-beige/60">
              <li><Link to="/our-story" className="hover:text-gold transition-colors">Our Story</Link></li>
              <li><Link to="/science" className="hover:text-gold transition-colors">Science & Quality</Link></li>
              <li><Link to="/sustainability" className="hover:text-gold transition-colors">Sustainability</Link></li>
              <li><Link to="/blog" className="hover:text-gold transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-8">Join the Hub</h4>
            <p className="text-beige/60 mb-6">Subscribe for wellness tips and early access to new launches.</p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 focus:outline-none focus:border-gold transition-colors"
              />
              <button className="absolute right-2 top-2 bg-gold text-white px-6 py-2 rounded-full font-bold text-xs hover:bg-white hover:text-forest transition-all">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-beige/10 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-beige/40">
          <div className="mb-4 md:mb-0">© 2026 Natural Hub. All Rights Reserved.</div>
          <div className="flex space-x-8">
            <Link to="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gold transition-colors">Terms of Service</Link>
            <Link to="/shipping" className="hover:text-gold transition-colors">Shipping & Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
