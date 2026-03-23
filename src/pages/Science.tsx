import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, Star, Leaf, CheckCircle2, FlaskConical, Microscope, Beaker } from 'lucide-react';

export default function Science() {
  return (
    <div className="pt-32 pb-24 bg-beige/10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero */}
        <div className="text-center mb-32 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center text-gold mx-auto mb-8"
          >
            <Microscope size={40} />
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-serif text-forest mb-8 leading-tight">
            The <span className="text-gold italic">Science</span> of <br /> Natural Hub
          </h1>
          <p className="text-xl text-forest/60 leading-relaxed">
            We don't just believe in nature; we prove it. Our commitment to science ensures that every product we create is safe, effective, and bio-available.
          </p>
        </div>

        {/* Process */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-32">
          {[
            { icon: FlaskConical, title: "Formulation", text: "Our team of nutritionists and scientists spend months researching and developing the perfect ratios for maximum efficacy." },
            { icon: Beaker, title: "Sourcing", text: "We only partner with farms that meet our strict standards for organic, non-GMO, and sustainable practices." },
            { icon: ShieldCheck, title: "Testing", text: "Every single batch undergoes rigorous third-party lab testing for purity, potency, and safety." },
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-12 bg-white rounded-[3rem] shadow-sm border border-forest/5 hover:shadow-2xl hover:border-gold transition-all duration-500 group text-center"
            >
              <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center text-gold mx-auto mb-8 group-hover:scale-110 transition-transform duration-500">
                <step.icon size={32} />
              </div>
              <h3 className="text-2xl font-serif text-forest mb-4">{step.title}</h3>
              <p className="text-forest/60 leading-relaxed">{step.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Lab Results */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-5xl font-serif text-forest mb-8">Radical Transparency</h2>
              <p className="text-xl text-forest/60 leading-relaxed mb-8">
                We believe you have the right to know exactly what's in your supplements. That's why we provide full access to our third-party lab results for every batch.
              </p>
              <ul className="space-y-6">
                {[
                  "Tested for heavy metals and contaminants",
                  "Verified potency of active ingredients",
                  "No hidden fillers or synthetic additives",
                  "100% bio-available delivery systems"
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-4">
                    <CheckCircle2 size={24} className="text-gold flex-shrink-0" />
                    <span className="text-lg font-bold text-forest">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button className="bg-forest text-beige px-12 py-5 rounded-full font-bold text-lg uppercase tracking-widest hover:bg-gold transition-all duration-500 shadow-xl">
              View Latest Lab Reports
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[4rem] overflow-hidden shadow-2xl relative z-10 border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1579154235602-3c2c2aa59c1e?auto=format&fit=crop&q=80&w=1000" 
                alt="Science Lab" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-gold rounded-full opacity-10 blur-3xl" />
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-forest rounded-full opacity-10 blur-3xl" />
          </motion.div>
        </div>

        {/* Quality Standards */}
        <div className="bg-white p-16 md:p-24 rounded-[4rem] shadow-2xl border border-forest/5 text-center mb-32">
          <h2 className="text-5xl font-serif text-forest mb-16">Our Quality Standards</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { icon: Leaf, title: "Non-GMO", text: "Always natural" },
              { icon: ShieldCheck, title: "GMP Certified", text: "Highest standards" },
              { icon: Zap, title: "Gluten-Free", text: "Safe for all" },
              { icon: Star, title: "Vegan", text: "Plant-powered" },
            ].map((standard, i) => (
              <div key={i} className="space-y-4">
                <div className="w-16 h-16 bg-beige rounded-full flex items-center justify-center text-gold mx-auto mb-6">
                  <standard.icon size={24} />
                </div>
                <h4 className="text-xl font-bold uppercase tracking-widest text-forest">{standard.title}</h4>
                <p className="text-xs text-forest/40 font-bold uppercase tracking-widest">{standard.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="text-center">
          <h2 className="text-5xl font-serif text-forest mb-8">Ready to Feel the Difference?</h2>
          <p className="text-forest/60 mb-12 max-w-xl mx-auto">Experience the power of nature, backed by the rigor of science.</p>
          <button className="bg-gold text-white px-12 py-5 rounded-full font-bold text-lg uppercase tracking-widest hover:bg-forest transition-all duration-500 shadow-xl">
            Explore Our Products
          </button>
        </div>
      </div>
    </div>
  );
}
