import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, ShoppingCart, Eye, Star, SlidersHorizontal } from 'lucide-react';
import { cn } from '../lib/utils';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  rating: number;
  isCustomizable: boolean;
}

const mockProducts: Product[] = [
  { id: '1', name: 'Premium Prep Table', category: 'Prep Stations', price: 1250, image: 'https://images.unsplash.com/photo-1558223181-51ad01273f1d?q=80&w=2070&auto=format&fit=crop', rating: 4.8, isCustomizable: true },
  { id: '2', name: 'Industrial Exhaust Hood', category: 'Ventilation', price: 3400, image: 'https://images.unsplash.com/photo-1590644310344-935dfd9f8263?q=80&w=2070&auto=format&fit=crop', rating: 4.9, isCustomizable: true },
  { id: '3', name: 'Walk-in Chiller Unit', category: 'Refrigeration', price: 8900, image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop', rating: 4.7, isCustomizable: false },
  { id: '4', name: 'Heavy Duty Range (4 Burner)', category: 'Cooking Equipment', price: 4200, image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop', rating: 5.0, isCustomizable: true },
  { id: '5', name: 'Stock Pot Rack', category: 'Storage', price: 450, image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=2070&auto=format&fit=crop', rating: 4.5, isCustomizable: false },
  { id: '6', name: 'Stainless Steel Sink Unit', category: 'Sanitation', price: 850, image: 'https://images.unsplash.com/photo-1584622760230-0f2c41804797?q=80&w=2070&auto=format&fit=crop', rating: 4.6, isCustomizable: true },
];

const categories = ['All', 'Prep Stations', 'Ventilation', 'Refrigeration', 'Cooking Equipment', 'Storage', 'Sanitation'];

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = mockProducts.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col">
      {/* Shop Header */}
      <section className="pt-48 pb-16 bg-primary text-white relative">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-xl">
              <span className="text-accent font-bold text-sm uppercase tracking-widest mb-4 block">Commercial Catalog</span>
              <h1 className="text-4xl md:text-6xl font-black mb-6">Expert <span className="text-accent">Hardware</span>.</h1>
              <p className="text-white/60">Professional-grade equipment, engineered for lifespan and efficiency.</p>
            </div>
            
            {/* Search Bar */}
            <div className="relative w-full md:w-96 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-accent transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search equipment..." 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-accent focus:bg-white/10 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-20 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 py-4 shadow-sm">
        <div className="container mx-auto px-4 md:px-8 overflow-x-auto no-scrollbar">
          <div className="flex items-center space-x-2 min-w-max">
            <div className="flex items-center px-4 py-2 bg-gray-50 rounded-lg text-primary mr-4 border border-gray-100">
                <SlidersHorizontal size={14} className="mr-2" />
                <span className="text-xs font-bold uppercase tracking-widest">Filter</span>
            </div>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all",
                  activeCategory === cat 
                    ? "bg-accent text-white shadow-md shadow-orange-950/20" 
                    : "text-gray-400 hover:text-primary hover:bg-gray-50"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between mb-8">
             <p className="text-sm text-gray-500 font-medium">Showing <span className="text-primary font-bold">{filteredProducts.length}</span> high-performance units</p>
             <div className="flex items-center space-x-4">
                <select className="bg-transparent text-sm font-bold text-primary focus:outline-none cursor-pointer">
                    <option>Sort by: Popularity</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                </select>
             </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={product.id}
                  className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-accent/30 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500"
                >
                  <div className="aspect-[4/5] relative overflow-hidden bg-gray-100">
                    <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                        <span className="bg-white/90 backdrop-blur-md text-primary text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-gray-100">
                            {product.category}
                        </span>
                    </div>
                    {product.isCustomizable && (
                       <div className="absolute top-4 right-4">
                        <div className="w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-help" title="Fully Customizable">
                            <Star size={14} fill="currentColor" />
                        </div>
                       </div>
                    )}
                    
                    {/* Hover Actions */}
                    <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/60 to-transparent flex gap-3">
                        <button className="flex-1 bg-white text-primary font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-accent hover:text-white transition-colors">
                            <ShoppingCart size={18} />
                            Add to Cart
                        </button>
                        <button className="w-12 h-12 bg-white/20 backdrop-blur-md text-white rounded-xl flex items-center justify-center hover:bg-white hover:text-primary transition-all">
                            <Eye size={18} />
                        </button>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center text-accent mb-2">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={12} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} stroke="currentColor" className="mr-0.5" />
                        ))}
                        <span className="text-[10px] font-bold text-gray-400 ml-2">({product.rating})</span>
                    </div>
                    <h3 className="text-lg font-bold text-primary mb-1 group-hover:text-accent transition-colors truncate">{product.name}</h3>
                    <div className="flex items-baseline space-x-2">
                        <span className="text-xl font-black text-primary">${product.price.toLocaleString()}</span>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">USD (MSRP)</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="py-32 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
                    <Search size={32} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">No units found</h3>
                <p className="text-gray-500">Try adjusting your filters or search query.</p>
                <button 
                  onClick={() => {setActiveCategory('All'); setSearchQuery('')}}
                  className="mt-6 text-accent font-bold underline underline-offset-4"
                >
                    Clear all filters
                </button>
            </div>
          )}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Secure Payment', desc: 'Enterprise Encryption' },
              { label: 'Global Shipping', desc: 'Freight Optimized' },
              { label: 'Warranty Policy', desc: '24 Month Coverage' },
              { label: 'Technical Support', desc: 'Expert Consult' }
            ].map((badge, i) => (
              <div key={i} className="text-center group">
                <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1 group-hover:text-accent transition-colors">{badge.label}</h4>
                <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Shop;
