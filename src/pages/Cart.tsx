import React from 'react';
import { motion } from 'motion/react';
import { Trash2, ChevronLeft, CreditCard, ShieldCheck, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

const mockCartItems = [
  { id: '1', name: 'Premium Prep Table', category: 'Prep Stations', price: 1250, quantity: 2, image: 'https://images.unsplash.com/photo-1558223181-51ad01273f1d?q=80&w=2070&auto=format&fit=crop' },
  { id: '2', name: 'Stainless Steel Sink', category: 'Sanitation', price: 850, quantity: 1, image: 'https://images.unsplash.com/photo-1584622760230-0f2c41804797?q=80&w=2070&auto=format&fit=crop' },
];

const Cart = () => {
    const subtotal = mockCartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.11; // 11% Tax
    const total = subtotal + tax;

  return (
    <div className="flex flex-col min-h-screen bg-[#fafbfc]">
      {/* Header */}
      <section className="pt-48 pb-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-black text-primary flex items-center">
                Your Selection <ShoppingCart className="ml-4 text-accent" size={32} />
            </h1>
            <Link to="/shop" className="text-sm font-bold text-gray-400 hover:text-accent transition-colors flex items-center group uppercase tracking-widest">
                <ChevronLeft className="mr-2 group-hover:-translate-x-1 transition-transform" size={16} /> Continue Selection
            </Link>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* List */}
            <div className="lg:w-2/3 space-y-6">
                {mockCartItems.map((item) => (
                    <motion.div 
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col md:flex-row items-center gap-8 group"
                    >
                        <div className="w-32 h-32 shrink-0 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        
                        <div className="flex-grow space-y-1">
                            <span className="text-[10px] font-black text-accent uppercase tracking-widest">{item.category}</span>
                            <h3 className="text-xl font-bold text-primary">{item.name}</h3>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Model: MT-{item.id}2024</p>
                        </div>
                        
                        <div className="flex items-center space-x-12">
                            <div className="flex flex-col items-center">
                                <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest mb-2">Quantity</span>
                                <div className="flex items-center space-x-4 bg-gray-50 rounded-lg p-2 border border-gray-100">
                                    <button className="w-6 h-6 flex items-center justify-center font-bold font-mono hover:text-accent">-</button>
                                    <span className="font-bold text-sm min-w-[1.5rem] text-center">{item.quantity}</span>
                                    <button className="w-6 h-6 flex items-center justify-center font-bold font-mono hover:text-accent">+</button>
                                </div>
                            </div>
                            
                            <div className="text-right min-w-[100px]">
                                <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest block mb-1">Subtotal</span>
                                <span className="text-xl font-black text-primary">${(item.price * item.quantity).toLocaleString()}</span>
                            </div>
                            
                            <button className="text-gray-200 hover:text-red-500 transition-colors p-2">
                                <Trash2 size={20} />
                            </button>
                        </div>
                    </motion.div>
                ))}
                
                {mockCartItems.length === 0 && (
                    <div className="py-24 text-center bg-white rounded-[2rem] border-2 border-dashed border-gray-100">
                        <ShoppingCart size={48} className="mx-auto text-gray-100 mb-6" />
                        <h3 className="text-xl font-bold text-primary">Your cart is empty</h3>
                        <p className="text-gray-400 mb-8">Browse our hardware catalog to get started.</p>
                        <Link to="/shop" className="bg-primary text-white px-8 py-3 rounded-xl font-bold transition-all">Go to Shop</Link>
                    </div>
                )}
            </div>

            {/* Summary */}
            <div className="lg:w-1/3">
                <div className="bg-primary text-white p-10 rounded-[2.5rem] shadow-2xl sticky top-32 overflow-hidden">
                    {/* Decor */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent opacity-[0.05] rounded-full translate-x-1/2 -translate-y-1/2"></div>
                    
                    <h2 className="text-2xl font-black mb-10 pb-8 border-b border-white/10">Project Summary</h2>
                    
                    <div className="space-y-6 mb-10">
                        <div className="flex justify-between items-center text-sm font-bold text-white/60">
                            <span className="uppercase tracking-widest">Hardware Subtotal</span>
                            <span>${subtotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm font-bold text-white/60">
                            <span className="uppercase tracking-widest">Est. VAT (11%)</span>
                            <span>${tax.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm font-bold text-white/60 group cursor-help" title="Standard freight to Cikarang Area">
                            <span className="uppercase tracking-widest">Shipping & Handling</span>
                            <span className="text-accent">FREE</span>
                        </div>
                        <div className="pt-6 border-t border-white/10 flex justify-between items-end">
                            <div>
                                <span className="text-[10px] font-black text-accent uppercase tracking-[0.2em] block mb-1">Total Due (EST)</span>
                                <span className="text-4xl font-black">${total.toLocaleString()}</span>
                            </div>
                            <span className="text-xs text-white/30 uppercase tracking-widest">USD</span>
                        </div>
                    </div>
                    
                    <button className="w-full bg-accent hover:bg-orange-700 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-orange-950/40 hover:-translate-y-1 flex items-center justify-center gap-3">
                        Proceed to Checkout <CreditCard size={20} />
                    </button>
                    
                    <div className="mt-10 pt-10 border-t border-white/10 flex items-center gap-4">
                        <ShieldCheck className="text-accent" size={32} />
                        <div>
                            <span className="text-[10px] font-black uppercase tracking-widest block text-white/40 leading-none mb-1">Secure Transaction</span>
                            <span className="text-xs font-bold text-white/60 leading-none">Enterprise Protocol Active</span>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cart;
