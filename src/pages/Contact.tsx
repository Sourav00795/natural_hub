import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      toast.success('Message sent! We will get back to you soon.');
    }, 2000);
  };

  return (
    <div className="pt-32 pb-24 bg-beige/10 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-16"
          >
            <div>
              <span className="inline-block bg-gold text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full mb-6">
                Contact Us
              </span>
              <h1 className="text-6xl md:text-7xl font-serif text-forest mb-6 leading-tight">
                Let's Start a <br /> <span className="text-gold italic">Conversation</span>
              </h1>
              <p className="text-xl text-forest/60 leading-relaxed max-w-lg">
                Have questions about our products, ingredients, or science? Our team of experts is here to help you on your wellness journey.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
              {[
                { icon: Mail, label: "Email Us", value: "hello@naturalhub.com", sub: "Response within 24h" },
                { icon: Phone, label: "Call Us", value: "+1 (888) 123-4567", sub: "Mon-Fri, 9am-6pm EST" },
                { icon: MapPin, label: "Visit Us", value: "123 Wellness Way", sub: "Nature City, NC 12345" },
                { icon: Clock, label: "Support Hours", value: "24/7 Support", sub: "For urgent inquiries" },
              ].map((item, i) => (
                <div key={i} className="space-y-4">
                  <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center text-gold">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-forest/30 mb-1">{item.label}</div>
                    <div className="text-lg font-bold text-forest mb-1">{item.value}</div>
                    <div className="text-xs text-forest/40">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 bg-forest text-beige rounded-[3rem] shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <MessageSquare size={120} />
              </div>
              <h3 className="text-2xl font-serif mb-4 relative z-10">Wholesale Inquiries</h3>
              <p className="text-beige/60 mb-8 relative z-10">Interested in carrying Natural Hub products in your store or clinic?</p>
              <button className="bg-gold text-white px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-forest transition-all duration-500 relative z-10">
                Partner with Us
              </button>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-12 md:p-16 rounded-[4rem] shadow-2xl border border-forest/5 relative"
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-forest/40 ml-4">Full Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="John Doe"
                        className="w-full bg-beige/30 border border-forest/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-forest/40 ml-4">Email Address</label>
                      <input 
                        required
                        type="email" 
                        placeholder="john@example.com"
                        className="w-full bg-beige/30 border border-forest/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-forest/40 ml-4">Subject</label>
                    <select className="w-full bg-beige/30 border border-forest/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold transition-colors appearance-none">
                      <option>Product Inquiry</option>
                      <option>Order Support</option>
                      <option>Wholesale</option>
                      <option>Press & Media</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-forest/40 ml-4">Message</label>
                    <textarea 
                      required
                      rows={6}
                      placeholder="How can we help you?"
                      className="w-full bg-beige/30 border border-forest/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold transition-colors resize-none"
                    />
                  </div>
                  <button 
                    disabled={isSubmitting}
                    className="w-full bg-gold text-white py-5 rounded-full font-bold text-lg uppercase tracking-widest hover:bg-forest transition-all duration-500 shadow-xl flex items-center justify-center space-x-3 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      <>
                        <Send size={20} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20"
                >
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-4xl font-serif text-forest mb-4">Message Sent!</h3>
                  <p className="text-forest/50 mb-10 max-w-xs mx-auto">Thank you for reaching out. Our team will review your message and get back to you within 24 hours.</p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-gold font-bold uppercase tracking-widest text-xs hover:text-forest transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
