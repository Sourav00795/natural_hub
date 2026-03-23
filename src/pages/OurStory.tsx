import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Heart, ShieldCheck, Zap, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function OurStory() {
  return (
    <div className="pt-32 pb-24 bg-beige/10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <span className="inline-block bg-gold text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full mb-6">
                Our Story
              </span>
              <h1 className="text-6xl md:text-8xl font-serif text-forest mb-8 leading-tight">
                Rooted in <br /> <span className="text-gold italic">Nature</span>, <br /> Refined by <span className="text-gold italic">Science</span>
              </h1>
              <p className="text-xl text-forest/60 leading-relaxed max-w-xl">
                Natural Hub was founded on a simple belief: that true wellness comes from the perfect harmony between the earth's most potent ingredients and modern scientific rigor.
              </p>
            </div>
            <div className="flex items-center space-x-8">
              <div className="flex -space-x-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden shadow-lg">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div>
                <div className="text-lg font-bold text-forest">50,000+</div>
                <div className="text-xs text-forest/40 font-bold uppercase tracking-widest">Lives Transformed</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1000" 
                alt="Our Story" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-gold rounded-full opacity-10 blur-3xl" />
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-forest rounded-full opacity-10 blur-3xl" />
          </motion.div>
        </div>

        {/* Values */}
        <div className="mb-32">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-serif text-forest mb-6">Our Core Values</h2>
            <p className="text-forest/40 max-w-xl mx-auto">The principles that guide every decision we make, from sourcing to shipping.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Leaf, title: "Purity First", text: "We source only the highest quality, non-GMO, and organic ingredients directly from sustainable farms." },
              { icon: ShieldCheck, title: "Radical Transparency", text: "Every batch is third-party lab tested, and we share those results openly with our community." },
              { icon: Heart, title: "Community Driven", text: "Your feedback and wellness journey are at the heart of our product development process." },
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-12 bg-white rounded-[3rem] shadow-sm border border-forest/5 hover:shadow-2xl hover:border-gold transition-all duration-500 group text-center"
              >
                <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center text-gold mx-auto mb-8 group-hover:scale-110 transition-transform duration-500">
                  <value.icon size={32} />
                </div>
                <h3 className="text-2xl font-serif text-forest mb-4">{value.title}</h3>
                <p className="text-forest/60 leading-relaxed">{value.text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-32 bg-forest text-beige p-16 md:p-24 rounded-[4rem] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-24 opacity-5">
            <Leaf size={400} />
          </div>
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-5xl font-serif mb-16">The Journey So Far</h2>
            <div className="space-y-16">
              {[
                { year: "2018", title: "The Spark", text: "Founded in a small kitchen with a single goal: to find a natural solution for chronic fatigue." },
                { year: "2020", title: "Science First", text: "Partnered with leading nutritionists to refine our formulas and launch our first product line." },
                { year: "2022", title: "Global Reach", text: "Expanded our shipping to 50+ countries and reached 10,000+ active subscribers." },
                { year: "2024", title: "The Future", text: "Launching our most innovative range yet, focused on cognitive health and longevity." },
              ].map((milestone, i) => (
                <div key={i} className="flex items-start space-x-12 group">
                  <div className="text-3xl font-serif text-gold group-hover:scale-110 transition-transform">{milestone.year}</div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold uppercase tracking-widest">{milestone.title}</h4>
                    <p className="text-beige/60 leading-relaxed">{milestone.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-5xl font-serif text-forest mb-8">Join Our Journey</h2>
          <p className="text-forest/60 mb-12 max-w-xl mx-auto">Experience the difference that purity and science can make in your life.</p>
          <Link 
            to="/products" 
            className="inline-flex items-center space-x-4 bg-gold text-white px-12 py-5 rounded-full font-bold text-lg uppercase tracking-widest hover:bg-forest transition-all duration-500 shadow-xl"
          >
            <span>Shop the Collection</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}
