import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Leaf, ShieldCheck, Zap, FlaskConical, Heart, Star } from 'lucide-react';
import HeroScene from '../components/HeroScene';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, INGREDIENTS } from '../constants';
import { Link } from 'react-router-dom';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-beige pt-20 md:pt-0">
        <HeroScene />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-2xl text-center md:text-left"
          >
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="inline-block text-gold font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs mb-4"
            >
              Nature's Finest Selection
            </motion.span>
            <h1 className="text-4xl sm:text-5xl md:text-8xl font-serif leading-[1.1] text-forest mb-6">
              Pure Wellness <br />
              <span className="italic">from Nature</span>
            </h1>
            <p className="text-sm md:text-lg text-forest/70 mb-8 md:10 max-w-md mx-auto md:mx-0 leading-relaxed">
              Premium natural supplements crafted for modern health. 
              Scientifically proven, ethically sourced, and designed for your vitality.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <Link to="/products" className="w-full sm:w-auto bg-forest text-beige px-10 py-4 rounded-full font-bold tracking-wide hover:bg-gold transition-all duration-300 flex items-center justify-center group min-h-[56px]">
                Shop Now
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </Link>
              <Link to="/science" className="w-full sm:w-auto border border-forest/20 text-forest px-10 py-4 rounded-full font-bold tracking-wide hover:bg-forest hover:text-beige transition-all duration-300 flex items-center justify-center min-h-[56px]">
                Explore Ingredients
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-1/4 right-1/4 opacity-20 hidden lg:block"
        >
          <Leaf size={120} className="text-forest rotate-45" />
        </motion.div>
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-1/4 left-1/4 opacity-20 hidden lg:block"
        >
          <Leaf size={80} className="text-forest -rotate-12" />
        </motion.div>
      </section>

      {/* Trust Bar */}
      <section className="bg-forest py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between gap-4 overflow-x-auto no-scrollbar md:grid md:grid-cols-5 md:gap-8">
            {[
              { icon: Leaf, text: "100% Natural" },
              { icon: ShieldCheck, text: "Lab Tested" },
              { icon: Zap, text: "No Chemicals" },
              { icon: FlaskConical, text: "Farm Sourced" },
              { icon: Heart, text: "Vegan Friendly" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-beige/80 group flex-shrink-0 min-w-[100px] md:min-w-0"
              >
                <item.icon size={20} className="mb-2 md:mb-3 group-hover:text-gold transition-colors" />
                <span className="text-[8px] md:text-[10px] uppercase tracking-[0.2em] font-bold text-center">
                  {item.text}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl mb-6">Curated for Your Vitality</h2>
              <p className="text-forest/60">
                Our best-selling blends are designed to support your body's natural rhythm. 
                Experience the power of potent botanical extracts.
              </p>
            </div>
            <Link to="/products" className="mt-8 md:mt-0 text-gold font-bold uppercase tracking-widest flex items-center hover:text-forest transition-colors">
              View All Products <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Ingredient Story */}
      <section className="relative py-32 overflow-hidden bg-beige">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <span className="text-gold font-bold tracking-[0.3em] uppercase text-xs mb-4 block">The Source</span>
            <h2 className="text-4xl md:text-6xl">Rooted in Ancient Wisdom</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {INGREDIENTS.map((ingredient, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -10 }}
                viewport={{ once: true }}
                className="relative group cursor-pointer"
              >
                <div className="aspect-square rounded-full overflow-hidden mb-8 border-4 border-white shadow-lg">
                  <img
                    src={ingredient.image}
                    alt={ingredient.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl mb-3">{ingredient.name}</h3>
                  <p className="text-sm text-forest/60 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {ingredient.benefit}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Parallax Background Herbs */}
        <motion.div 
          style={{ y: y2 }}
          className="absolute top-0 right-0 w-1/3 opacity-10 pointer-events-none"
        >
          <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800" alt="" className="w-full" />
        </motion.div>
      </section>

      {/* Science + Nature Section */}
      <section className="py-24 bg-forest text-beige overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=1200"
                  alt="Science and Nature"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-gold p-12 rounded-2xl hidden md:block">
                <div className="text-5xl font-serif mb-2">98%</div>
                <div className="text-xs uppercase tracking-widest font-bold">Bio-availability</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Proven Results</span>
              <h2 className="text-4xl md:text-5xl mb-8 leading-tight">Where Ancient Ayurveda <br />Meets Modern Science</h2>
              <p className="text-beige/70 mb-10 leading-relaxed text-lg">
                We don't just follow trends. Every ingredient in our blends is backed by clinical research 
                and traditional use. Our extraction process ensures maximum potency and absorption.
              </p>
              
              <div className="space-y-6">
                {[
                  "Clinically Studied Ingredients",
                  "Third-Party Lab Verified",
                  "Standardized Herbal Extracts",
                  "Zero Synthetic Fillers"
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <div className="w-6 h-6 rounded-full border border-gold flex items-center justify-center">
                      <div className="w-2 h-2 bg-gold rounded-full" />
                    </div>
                    <span className="font-medium tracking-wide">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Real Stories, Real Health</h2>
            <div className="flex justify-center items-center space-x-1 text-gold">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} className="fill-gold" />)}
              <span className="text-forest font-bold ml-2">4.9/5 Average Rating</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Jenkins",
                role: "Yoga Instructor",
                text: "The Ashwagandha Gold has completely changed my morning routine. I feel more centered and focused throughout my classes.",
                product: "Ashwagandha Gold"
              },
              {
                name: "David Chen",
                role: "Software Engineer",
                text: "Finally a protein powder that doesn't taste like chalk. The Moringa blend is refreshing and gives me a steady energy boost.",
                product: "Moringa Supergreen"
              },
              {
                name: "Elena Rodriguez",
                role: "Holistic Health Coach",
                text: "I recommend Natural Hub to all my clients. The quality of their sourcing is evident in the results we see.",
                product: "Zen Tea Blend"
              }
            ].map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-beige p-10 rounded-3xl"
              >
                <div className="flex items-center space-x-1 text-gold mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-gold" />)}
                </div>
                <p className="text-forest/80 mb-8 italic leading-relaxed">"{review.text}"</p>
                <div>
                  <div className="font-bold text-lg">{review.name}</div>
                  <div className="text-xs text-forest/50 uppercase tracking-widest">{review.role}</div>
                </div>
                <div className="mt-6 pt-6 border-t border-forest/10">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-gold">Purchased: {review.product}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1502332259344-223b7ad4e5a9?auto=format&fit=crop&q=80&w=1920"
            alt="Wellness Journey"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-forest/60 backdrop-blur-[2px]" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-beige">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl mb-8">Your Wellness Journey Starts Here</h2>
            <p className="text-xl text-beige/80 mb-12 max-w-2xl mx-auto">
              Join our community of over 50,000+ individuals who have transformed their lives with the power of nature.
            </p>
            <Link to="/products" className="bg-gold text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-forest transition-all duration-300 shadow-xl inline-block">
              Start Exploring
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
