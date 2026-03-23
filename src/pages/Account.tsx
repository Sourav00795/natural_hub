import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Package, Settings, LogOut, ChevronRight, Star, MapPin, CreditCard, Bell } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, setUser } from '../store';
import { cn } from '../constants';
import { toast } from 'sonner';

export default function Account() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.app.user);
  const [activeTab, setActiveTab] = useState('profile');

  const handleLogout = () => {
    dispatch(setUser(null));
    toast.success('Logged out successfully');
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  if (!user) {
    return (
      <div className="pt-32 pb-24 bg-beige/10 min-h-screen flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white p-12 rounded-[3rem] shadow-2xl text-center"
        >
          <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center text-gold mx-auto mb-8">
            <User size={40} />
          </div>
          <h1 className="text-4xl font-serif text-forest mb-4">Welcome Back</h1>
          <p className="text-forest/50 mb-10">Sign in to access your orders, wishlist, and personalized recommendations.</p>
          <button 
            onClick={() => dispatch(setUser({ uid: '1', displayName: 'John Doe', email: 'john@example.com', role: 'customer', orders: [] }))}
            className="w-full bg-forest text-beige py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-gold transition-all duration-500 shadow-xl"
          >
            Sign In with Google
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-beige/10 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-forest/5 text-center">
              <div className="w-24 h-24 bg-beige rounded-full flex items-center justify-center text-gold mx-auto mb-6 border-4 border-white shadow-lg overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.displayName}`} alt={user.displayName || ''} className="w-full h-full object-cover" />
              </div>
              <h2 className="text-2xl font-serif text-forest mb-1">{user.displayName}</h2>
              <p className="text-xs text-forest/40 font-bold uppercase tracking-widest mb-6">{user.email}</p>
              <button 
                onClick={handleLogout}
                className="flex items-center justify-center space-x-2 text-red-500/60 hover:text-red-500 transition-colors w-full py-3 rounded-xl border border-red-500/10 hover:bg-red-500/5"
              >
                <LogOut size={16} />
                <span className="text-xs font-bold uppercase tracking-widest">Logout</span>
              </button>
            </div>

            <nav className="bg-white p-4 rounded-[2.5rem] shadow-sm border border-forest/5 space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "w-full flex items-center justify-between p-4 rounded-2xl transition-all group",
                    activeTab === tab.id ? "bg-forest text-beige" : "hover:bg-beige text-forest/60"
                  )}
                >
                  <div className="flex items-center space-x-4">
                    <tab.icon size={20} className={cn(activeTab === tab.id ? "text-gold" : "text-forest/20 group-hover:text-gold")} />
                    <span className="text-sm font-bold uppercase tracking-widest">{tab.label}</span>
                  </div>
                  <ChevronRight size={16} className={cn(activeTab === tab.id ? "opacity-100" : "opacity-0 group-hover:opacity-100")} />
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white p-12 rounded-[3rem] shadow-sm border border-forest/5 min-h-[600px]"
              >
                {activeTab === 'profile' && (
                  <div className="space-y-12">
                    <div className="flex justify-between items-end">
                      <div>
                        <h3 className="text-4xl font-serif text-forest mb-2">My Profile</h3>
                        <p className="text-forest/40">Manage your personal information and preferences.</p>
                      </div>
                      <button className="text-xs font-bold uppercase tracking-widest text-gold hover:text-forest transition-colors">Edit Profile</button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {[
                        { icon: MapPin, label: "Default Address", value: "123 Wellness Way, Nature City, NC 12345" },
                        { icon: CreditCard, label: "Payment Method", value: "Visa ending in 4242" },
                        { icon: Bell, label: "Notifications", value: "Email & Push Enabled" },
                        { icon: Star, label: "Rewards Points", value: "1,250 Points" },
                      ].map((item, i) => (
                        <div key={i} className="p-8 bg-beige/30 rounded-3xl border border-forest/5 group hover:border-gold transition-colors">
                          <item.icon size={24} className="text-gold mb-4" />
                          <div className="text-[10px] font-bold uppercase tracking-widest text-forest/30 mb-1">{item.label}</div>
                          <div className="text-forest font-bold">{item.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'orders' && (
                  <div className="space-y-12">
                    <div>
                      <h3 className="text-4xl font-serif text-forest mb-2">Order History</h3>
                      <p className="text-forest/40">Track your current orders and view past purchases.</p>
                    </div>

                    <div className="space-y-6">
                      {[
                        { id: "#NH-8291", date: "Oct 12, 2023", status: "Delivered", total: "$124.00" },
                        { id: "#NH-7421", date: "Sep 28, 2023", status: "Delivered", total: "$89.50" },
                        { id: "#NH-6102", date: "Aug 15, 2023", status: "Delivered", total: "$210.00" },
                      ].map((order, i) => (
                        <div key={i} className="flex items-center justify-between p-8 bg-white border border-forest/5 rounded-3xl hover:shadow-xl hover:border-gold transition-all duration-500 group">
                          <div className="flex items-center space-x-8">
                            <div className="w-16 h-16 bg-beige rounded-2xl flex items-center justify-center text-gold">
                              <Package size={24} />
                            </div>
                            <div>
                              <div className="text-lg font-bold text-forest mb-1">{order.id}</div>
                              <div className="text-xs text-forest/40 font-bold uppercase tracking-widest">{order.date}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-forest mb-1">{order.total}</div>
                            <div className="text-[10px] font-bold uppercase tracking-widest text-green-600 bg-green-50 px-3 py-1 rounded-full">{order.status}</div>
                          </div>
                          <button className="p-4 text-forest/20 hover:text-gold transition-colors">
                            <ChevronRight size={20} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'settings' && (
                  <div className="space-y-12">
                    <div>
                      <h3 className="text-4xl font-serif text-forest mb-2">Settings</h3>
                      <p className="text-forest/40">Customize your experience and account security.</p>
                    </div>

                    <div className="space-y-4">
                      {[
                        "Email Notifications",
                        "Marketing Preferences",
                        "Two-Factor Authentication",
                        "Data Privacy & Security",
                        "Language & Region"
                      ].map((setting, i) => (
                        <div key={i} className="flex items-center justify-between p-6 bg-white border border-forest/5 rounded-2xl hover:border-gold transition-colors cursor-pointer group">
                          <span className="font-bold text-forest">{setting}</span>
                          <div className="w-12 h-6 bg-beige rounded-full relative p-1 group-hover:bg-gold/20 transition-colors">
                            <div className="w-4 h-4 bg-forest rounded-full" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
