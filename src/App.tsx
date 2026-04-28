/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  Search, 
  ShoppingCart, 
  User, 
  ArrowRight, 
  ChevronRight, 
  ChevronLeft,
  X,
  Plus,
  Minus,
  Trash2,
  Filter,
  CheckCircle2,
  Menu,
  Facebook,
  Twitter,
  Globe,
  Instagram,
  ArrowRightCircle,
  UtensilsCrossed,
  Wrench,
  Users,
  Hammer,
  ShoppingBasket,
  Settings,
  Award,
  Zap,
  ShieldCheck,
  Truck,
  Box,
  Cpu,
  BarChart3,
  Dna,
  HardHat,
  MonitorCheck,
  Wind,
  Thermometer,
  Clock,
  Cylinder
} from 'lucide-react';
import { cn } from './lib/utils';
import { 
  Category, 
  Product, 
  CartItem, 
  NAV_ITEMS, 
  INITIAL_PRODUCTS 
} from './types';

// Mock CRUD Service
const useProducts = () => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('multikon_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  useEffect(() => {
    localStorage.setItem('multikon_products', JSON.stringify(products));
  }, [products]);

  const addProduct = (product: Product) => setProducts([...products, product]);
  const updateProduct = (id: string, updated: Partial<Product>) => 
    setProducts(products.map(p => p.id === id ? { ...p, ...updated } : p));
  const deleteProduct = (id: string) => setProducts(products.filter(p => p.id !== id));

  return { products, addProduct, updateProduct, deleteProduct };
};

export default function App() {
  const [currentTab, setCurrentTab] = useState('beranda');
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('multikon_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { products, deleteProduct, addProduct } = useProducts();

  useEffect(() => {
    localStorage.setItem('multikon_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => setCart(prev => prev.filter(item => item.id !== id));
  
  const updateCartQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // Smooth scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMenuOpen(false);
  }, [currentTab]);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Top Bar */}
      <div className="bg-primary text-white py-2 px-4 hidden md:block border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[11px] font-bold tracking-widest uppercase">
          <div className="flex gap-8">
            <span className="flex items-center gap-2 hover:text-secondary transition-colors cursor-pointer">
              <Phone size={12} className="text-secondary" /> +62 21 5555 1234
            </span>
            <span className="flex items-center gap-2 hover:text-secondary transition-colors cursor-pointer">
              <Mail size={12} className="text-secondary" /> contact@multikon.com
            </span>
          </div>
          <div className="flex gap-6 items-center">
            <div className="flex gap-4 border-r border-white/10 pr-6 mr-2">
              <Facebook size={14} className="cursor-pointer hover:text-secondary transition-all" />
              <Instagram size={14} className="cursor-pointer hover:text-secondary transition-all" />
              <Twitter size={14} className="cursor-pointer hover:text-secondary transition-all" />
            </div>
            <span className="flex items-center gap-1 opacity-60"><Globe size={12} /> ID/EN</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
          <div 
            className="text-xl font-extrabold text-primary tracking-tighter uppercase cursor-pointer"
            onClick={() => setCurrentTab('beranda')}
          >
            Multikon Erindotama
          </div>

          <nav className="hidden lg:flex gap-8 text-sm font-semibold uppercase tracking-wider">
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={cn(
                  "relative py-1 transition-colors",
                  currentTab === item.id ? "text-secondary" : "text-slate-600 hover:text-primary"
                )}
              >
                {item.label}
                {currentTab === item.id && (
                  <motion.div 
                    layoutId="underline" 
                    className="absolute -bottom-1 left-0 w-full h-0.5 bg-secondary"
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-50 transition-all text-primary"><Search size={20} /></button>
            <button 
              className="p-2 hover:bg-slate-50 transition-all text-primary relative"
              onClick={() => setCurrentTab('keranjang')}
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="p-2 hover:bg-slate-50 transition-all text-primary hidden sm:block"><User size={20} /></button>
            <button 
              className="lg:hidden p-2 text-primary"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu size={24} />
            </button>
            <button className="hidden sm:block bg-secondary text-white px-5 py-2.5 rounded-full text-sm font-bold active:scale-95 transition-all">
              Belanja Sekarang
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              <div className="flex flex-col p-4 gap-4 text-sm font-semibold uppercase">
                {NAV_ITEMS.map(item => (
                  <button
                    key={item.id}
                    onClick={() => setCurrentTab(item.id)}
                    className={cn(
                      "text-left py-2",
                      currentTab === item.id ? "text-secondary" : "text-slate-600"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {currentTab === 'beranda' && (
            <HomeScreen 
              key="home" 
              onExplore={() => setCurrentTab('toko')} 
              onViewProduct={setSelectedProduct} 
            />
          )}
          {currentTab === 'toko' && (
            <ShopScreen 
              key="shop" 
              products={products} 
              onViewProduct={setSelectedProduct} 
              onAddToCart={addToCart} 
              onDelete={deleteProduct}
              onAddProduct={addProduct}
            />
          )}
          {currentTab === 'keranjang' && <CartScreen key="cart" cart={cart} onUpdate={updateCartQuantity} onRemove={removeFromCart} onShop={() => setCurrentTab('toko')} />}
          {currentTab === 'tentang' && <PlaceholderScreen key="about" title="Tentang Kami" />}
          {currentTab === 'layanan' && <PlaceholderScreen key="services" title="Layanan Kami" />}
          {currentTab === 'proyek' && <PlaceholderScreen key="projects" title="Proyek Selesai" />}
          {currentTab === 'kontak' && <PlaceholderScreen key="contact" title="Hubungi Kami" />}
        </AnimatePresence>
      </main>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
            onAddToCart={(p) => {
              addToCart(p);
              setSelectedProduct(null);
            }} 
          />
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-slate-50 text-slate-900 pt-20 pb-8 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="text-xl font-black text-primary uppercase tracking-tighter">
                Multikon Erindotama
              </div>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                Solusi Dapur & Furnitur Profesional untuk industri perhotelan dan komersial.
              </p>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer">
                  <Facebook size={14} />
                </div>
                <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer">
                  <Instagram size={14} />
                </div>
                <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer">
                  <Twitter size={14} />
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-primary mb-6 uppercase text-sm tracking-widest">Perusahaan</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li className="hover:text-secondary transition-colors cursor-pointer">Tentang Kami</li>
                <li className="hover:text-secondary transition-colors cursor-pointer">Proyek Kami</li>
                <li className="hover:text-secondary transition-colors cursor-pointer">Tim Kami</li>
                <li className="hover:text-secondary transition-colors cursor-pointer">Karir</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-primary mb-6 uppercase text-sm tracking-widest">Layanan</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li className="hover:text-secondary transition-colors cursor-pointer">Instalasi</li>
                <li className="hover:text-secondary transition-colors cursor-pointer">Konsultasi</li>
                <li className="hover:text-secondary transition-colors cursor-pointer">Pemeliharaan</li>
                <li className="hover:text-secondary transition-colors cursor-pointer">Toko</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-primary mb-6 uppercase text-sm tracking-widest">Buletin</h4>
              <p className="text-slate-500 text-sm mb-6">Berlangganan untuk mendapatkan pembaruan teknis terbaru.</p>
              <div className="flex border border-slate-200 p-1 bg-white">
                <input 
                  type="email" 
                  placeholder="Email Anda" 
                  className="bg-transparent border-none outline-none px-4 py-2 flex-grow text-sm" 
                />
                <button className="bg-primary text-white p-2 hover:bg-slate-800 transition-all">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <p>© 2024 MULTIKON ERINDOTAMA. SOLUSI DAPUR & FURNITUR PROFESIONAL.</p>
            <div className="flex gap-8 underline decoration-slate-200 underline-offset-4">
              <span className="hover:text-primary transition-colors cursor-pointer">Kebijakan Privasi</span>
              <span className="hover:text-primary transition-colors cursor-pointer">Ketentuan Layanan</span>
              <span className="hover:text-primary transition-colors cursor-pointer">FAQ</span>
              <span className="hover:text-primary transition-colors cursor-pointer">Distributor</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- Screens ---

interface ScreenProps {
  key?: string;
}

function HomeScreen({ onExplore, onViewProduct }: ScreenProps & { onExplore: () => void, onViewProduct: (p: Product) => void }) {
  const { products } = useProducts();
  const highlightProducts = products.slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-surface"
    >
      {/* Hero Section - Editorial Style */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=2600" 
            alt="Industrial Kitchen" 
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">
          <div className="lg:w-2/3">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6 text-secondary tracking-widest font-bold uppercase text-xs">
                <div className="w-12 h-[1px] bg-secondary" />
                DITETAPKAN SEJAK 1988
              </div>
              <h1 className="text-white text-6xl md:text-8xl font-extrabold uppercase mb-6 leading-[0.9] tracking-tighter">
                SOLUSI LENGKAP <br />
                <span className="text-secondary">UNTUK KEBUTUHAN</span> <br />
                DAPUR
              </h1>
              <p className="text-slate-300 text-lg md:text-xl mb-10 max-w-xl leading-relaxed italic border-l-2 border-secondary/30 pl-6">
                Rekayasa presisi berpadu dengan keunggulan estetika. Kami menyediakan solusi menyeluruh untuk dapur komersial dan interior rumah premium.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={onExplore}
                  className="bg-secondary text-white px-8 py-4 font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3 group"
                >
                  JELAJAHI PRODUK <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </button>
                <button className="bg-transparent border border-white/20 text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
                  PROYEK KAMI
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Decorative Grid Lines */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 border-l border-white/5 opacity-20 hidden lg:block" />
        <div className="absolute right-12 bottom-12 z-20 flex flex-col items-end gap-2 text-white/40 font-mono text-[10px] uppercase tracking-tighter hidden lg:flex">
          <span>COORDINATES: -6.2088° S, 106.8456° E</span>
          <span>EST. MCMLXXXVIII</span>
          <span>ISO 9001:2015 CERTIFIED</span>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-slate-100 relative z-20 -mt-12 hidden md:block max-w-5xl mx-auto shadow-xl">
        <div className="grid grid-cols-4 divide-x divide-slate-100">
          {[
            { val: "35+", label: "TAHUN PENGALAMAN", icon: Award },
            { val: "1.2k+", label: "PROYEK SELESAI", icon: BarChart3 },
            { val: "500+", label: "MITRA KOMERSIAL", icon: Users },
            { val: "24/7", label: "DUKUNGAN TEKNIS", icon: Zap }
          ].map((stat, i) => (
            <div key={i} className="p-8 flex flex-col items-center group hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <stat.icon size={16} className="text-secondary" />
                <span className="text-3xl font-black text-primary">{stat.val}</span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-extrabold text-primary mb-8 leading-tight uppercase">
              Menyediakan peralatan dapur berkualitas yang Anda butuhkan
            </h2>
            <p className="text-slate-600 leading-relaxed mb-8">
              Multikon Erindotama berdiri di garis depan industri peralatan dapur. Kami menggabungkan keahlian teknis bertahun-tahun dengan komitmen terhadap kualitas, memastikan setiap furnitur dan peralatan yang kami sediakan melampaui standar industri.
            </p>
            <div className="flex gap-12">
              <div>
                <div className="text-3xl font-black text-secondary mb-1">36+</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tahun Inovasi</div>
              </div>
              <div>
                <div className="text-3xl font-black text-secondary mb-1">1.2k+</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Proyek Selesai</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 relative">
            <div className="mt-12">
              <img 
                src="https://images.unsplash.com/photo-1556910110-ad503d57bd77?auto=format&fit=crop&q=80&w=800" 
                alt="Pro" 
                className="w-full h-full object-cover shadow-2xl rounded-sm"
              />
            </div>
            <div className="mb-12">
              <img 
                src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800" 
                alt="Kitchen Close Up" 
                className="w-full h-full object-cover shadow-2xl rounded-sm"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-secondary flex items-center justify-center text-white shadow-xl">
               <ShieldCheck size={40} />
            </div>
          </div>
        </div>
      </section>

      {/* Bento Featured Cards */}
      <section className="pb-24 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              icon: UtensilsCrossed, 
              title: "Produk Dapur", 
              desc: "Multikon Erindotama berdiri di garis depan industri peralatan dapur. Kami memastikan setiap furnitur dan peralatan yang kami sediakan melampaui standar industri dengan komitmen kualitas tinggi." 
            },
            { 
              icon: Wrench, 
              title: "Layanan Instalasi", 
              desc: "Tim ahli kami menyediakan layanan pemasangan yang presisi untuk semua sistem dapur berat, memastikan operasional Anda berjalan lancar sejak hari pertama." 
            },
            { 
              icon: Users, 
              title: "Staf Profesional", 
              desc: "Didukung oleh staf yang berpengalaman dan berdedikasi tinggi untuk memberikan konsultasi serta solusi terbaik bagi setiap proyek komersial maupun residensial Anda." 
            }
          ].map((item, i) => (
            <div key={i} className="bg-surface-container p-10 border border-slate-100 hover:shadow-xl transition-all group">
              <div className="w-16 h-16 bg-white flex items-center justify-center text-secondary mb-8 shadow-sm group-hover:scale-110 transition-transform">
                <item.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 uppercase">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section - Dark Technical */}
      <section className="bg-primary text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold uppercase mb-6 leading-tight">Layanan Terpercaya, Profesional & Berkualitas</h2>
            <p className="text-slate-400 text-lg">Pendekatan holistik kami memastikan operasional Anda berjalan lancar, mulai dari pemasangan awal hingga pemeliharaan rutin selama bertahun-tahun.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Instalasi & Pengaturan", desc: "Pemasangan mekanis dan elektrikal lengkap untuk semua sistem dapur industri berat.", icon: Hammer },
              { title: "Pengadaan Barang", desc: "Sumber strategis untuk komponen dan peralatan dari produsen global terkemuka.", icon: ShoppingBasket },
              { title: "Servis & Pemeliharaan", desc: "Program pemeliharaan terjadwal untuk mencegah hambatan dan memperpanjang usia peralatan.", icon: Settings }
            ].map((s, i) => (
              <div key={i} className="bg-primary-container p-12 hover:bg-slate-900 transition-colors group cursor-pointer border border-white/5">
                <div className="w-16 h-16 bg-secondary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform text-white">
                   <s.icon size={28} />
                </div>
                <h4 className="text-2xl font-bold mb-4 uppercase">{s.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">{s.desc}</p>
                <div className="text-secondary font-bold text-xs flex items-center gap-2 group-hover:gap-4 transition-all uppercase tracking-widest">
                  Lihat Selengkapnya <ArrowRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catalog Preview */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-extrabold text-primary mb-2 uppercase">Lengkapi Dapur Profesional Anda</h2>
            <p className="text-slate-500">Alat berperforma tinggi untuk hasil yang profesional.</p>
          </div>
          <button 
            onClick={onExplore}
            className="text-secondary font-bold text-xs uppercase tracking-widest border-b-2 border-secondary pb-1 hover:text-primary hover:border-primary transition-all"
          >
            Lihat Katalog
          </button>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {highlightProducts.map((p, i) => (
            <div 
              key={i} 
              className="bg-white border border-slate-100 group cursor-pointer"
              onClick={() => onViewProduct(p)}
            >
              <div className="relative aspect-square overflow-hidden bg-slate-50">
                <img 
                  src={p.image} 
                  alt={p.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <div className="inline-block bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-500 mb-2">
                  {p.category}
                </div>
                <h4 className="text-lg font-bold mb-1 uppercase line-clamp-1">{p.name}</h4>
                <p className="text-secondary font-black">Rp {p.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Showcase */}
      <section className="py-24 bg-surface-container">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-extrabold text-primary mb-16 text-center uppercase">Proyek yang Telah Selesai</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative group overflow-hidden rounded-sm shadow-2xl aspect-video">
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200" 
                alt="Hotel Project" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 p-10 text-white">
                <h4 className="text-3xl font-bold uppercase mb-2">Hotel Grand Palace</h4>
                <p className="text-slate-300 font-mono text-xs uppercase tracking-widest">Instalasi Ekosistem Dapur Lengkap</p>
              </div>
            </div>
            <div className="space-y-12">
              <div className="bg-white p-10 border-l-4 border-secondary italic relative shadow-sm">
                <div className="text-slate-300 absolute -top-4 -left-2 text-6xl opacity-30">"</div>
                <p className="text-slate-600 text-lg leading-relaxed relative z-10 font-medium">
                  "Multikon Erindotama mengubah operasional kuliner kami. Perhatian mereka terhadap detail dalam desain alur kerja dan kualitas furnitur yang diberikan tidak tertandingi di pasar Indonesia."
                </p>
                <div className="mt-8 not-italic flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-slate-100 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1583394838336-acd977730f90?auto=format&fit=crop&q=80&w=200" alt="Chef" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="font-bold text-primary uppercase">Chef Adrian Wijaya</div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Executive Chef, Grand Palace</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-16">
          <div className="md:col-span-2">
            <h2 className="text-4xl font-extrabold text-primary mb-2 uppercase tracking-tighter">Punya Ide Proyek? Mari Berdiskusi!</h2>
            <p className="text-slate-500 mb-12">Siap meningkatkan ruang komersial Anda? Isi formulir di bawah ini dan konsultan kami akan menghubungi Anda dalam waktu 24 jam.</p>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">Nama Lengkap</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-slate-50 border border-slate-200 px-6 py-4 outline-none focus:border-secondary transition-all" />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">Alamat Email</label>
                  <input type="email" placeholder="john@example.com" className="w-full bg-slate-50 border border-slate-200 px-6 py-4 outline-none focus:border-secondary transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">Subjek</label>
                <select className="w-full bg-slate-50 border border-slate-200 px-6 py-4 outline-none focus:border-secondary transition-all appearance-none cursor-pointer">
                  <option>Konsultasi Proyek Baru</option>
                  <option>Servis & Pemeliharaan</option>
                  <option>Informasi Produk</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">Pesan Anda</label>
                <textarea placeholder="Ceritakan tentang proyek Anda..." rows={4} className="w-full bg-slate-50 border border-slate-200 px-6 py-4 outline-none focus:border-secondary transition-all resize-none" />
              </div>
              <button className="bg-primary text-white px-12 py-5 font-extrabold uppercase tracking-widest hover:bg-slate-800 active:scale-95 transition-all shadow-xl">
                Kirim Pesan
              </button>
            </form>
          </div>
          <div className="bg-primary-container p-10 text-white flex flex-col justify-between border-l-8 border-secondary">
            <div>
              <h3 className="text-2xl font-bold uppercase mb-10 tracking-widest">Info Kontak</h3>
              <ul className="space-y-10">
                <li className="flex gap-4">
                  <div className="w-10 h-10 bg-secondary flex items-center justify-center flex-shrink-0"><Phone size={20} /></div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-secondary tracking-widest mb-1">Kontak</p>
                    <p className="font-bold text-lg">+62 21 5555 1234</p>
                    <p className="text-slate-400 text-sm">support@niatron.com</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-10 h-10 bg-secondary flex items-center justify-center flex-shrink-0"><Mail size={20} /></div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-secondary tracking-widest mb-1">Alamat</p>
                    <p className="font-bold text-sm leading-relaxed uppercase">Kawasan Industri BSD, Blok C-12, Tangerang, Banten 15310</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-10 h-10 bg-secondary flex items-center justify-center flex-shrink-0"><Clock size={20} /></div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-secondary tracking-widest mb-1">Jam Kerja</p>
                    <p className="font-bold text-sm">Senin - Jumat: 08:00 - 17:00</p>
                    <p className="text-slate-400 text-sm">Sabtu: 09:00 - 14:00</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="mt-12 pt-12 border-t border-white/5 opacity-40 italic text-xs">
              Membangun efisiensi sistemik sejak 1988.
            </div>
          </div>
        </div>
      </section>

      {/* Partners/Clients Banner */}
      <section className="py-12 bg-white border-b border-slate-50">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center md:justify-between items-center gap-12 opacity-30 grayscale contrast-125">
          {['HILTON', 'MARRIOTT', 'SHERATON', 'THE RITZ', 'HYATT', 'PULLMAN'].map(brand => (
            <span key={brand} className="text-2xl font-black tracking-tighter text-primary">{brand}</span>
          ))}
        </div>
      </section>
    </motion.div>
  );
}


function ShopScreen({ 
  products, 
  onViewProduct, 
  onAddToCart, 
  onDelete, 
  onAddProduct 
}: ScreenProps & { 
  products: Product[], 
  onViewProduct: (p: Product) => void, 
  onAddToCart: (p: Product) => void, 
  onDelete: (id: string) => void,
  onAddProduct: (p: Product) => void
}) {
  const [filter, setFilter] = useState<Category | 'Semua'>('Semua');
  const [search, setSearch] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchFilter = filter === 'Semua' || p.category === filter;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [products, filter, search]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 py-16"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8 border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-5xl font-extrabold uppercase mb-4 text-primary">Katalog<br /><span className="text-secondary">Peralatan Premium</span></h1>
          <p className="text-slate-500">Menampilkan {filteredProducts.length} produk rekayasa presisi</p>
        </div>
        <div className="flex flex-wrap gap-4 w-full md:w-auto">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari SKU atau nama..." 
              className="bg-white border border-slate-200 pl-10 pr-4 py-3 min-w-[280px] w-full focus:ring-2 focus:ring-secondary transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setIsAdding(true)}
            className="bg-primary text-white px-6 py-3 font-bold flex items-center gap-2 hover:bg-slate-800 transition-all uppercase text-xs tracking-widest"
          >
            <Plus size={18} /> Tambah Unit
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 space-y-8 flex-shrink-0">
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs text-slate-400 mb-6 flex items-center gap-2">
              <Filter size={14} /> Kategori
            </h4>
            <div className="flex flex-wrap lg:flex-col gap-2">
              {['Semua', ...Object.values(Category)].map(c => (
                <button
                  key={c}
                  onClick={() => setFilter(c as any)}
                  className={cn(
                    "text-left px-4 py-2 text-sm font-semibold transition-all border",
                    filter === c 
                      ? "bg-secondary text-white border-secondary" 
                      : "bg-white text-slate-600 border-slate-100 hover:border-slate-300"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          
          <div className="p-6 bg-primary-container text-white border-l-4 border-secondary">
            <h5 className="font-bold mb-2">Konsultasi Gratis?</h5>
            <p className="text-xs text-slate-400 mb-4">Hubungi insinyur kami untuk spesifikasi kustom.</p>
            <button className="text-secondary text-xs font-bold underline hover:text-white transition-colors">MULAI DISKUSI</button>
          </div>
        </aside>

        {/* Grid */}
        <div className="flex-grow grid sm:grid-cols-2 xl:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProducts.map(product => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white border border-slate-100 p-4 group hover:border-secondary transition-all flex flex-col"
              >
                <div 
                  className="relative aspect-square bg-slate-100 overflow-hidden mb-6 cursor-pointer"
                  onClick={() => onViewProduct(product)}
                >
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-2 left-2 flex gap-2">
                    {product.isNew && (
                      <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 uppercase">Baru</span>
                    )}
                    {product.isBestSeller && (
                      <span className="bg-secondary text-white text-[10px] font-bold px-2 py-1 uppercase">Terlaris</span>
                    )}
                  </div>
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewProduct(product);
                      }}
                      className="bg-white p-3 hover:bg-secondary hover:text-white transition-all shadow-sm"
                    >
                      <Search size={20} />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(product);
                      }}
                      className="bg-white p-3 hover:bg-secondary hover:text-white transition-all shadow-sm"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-extrabold text-secondary uppercase tracking-tighter">{product.category}</span>
                  <span className="text-[10px] font-medium text-slate-400">{product.sku}</span>
                </div>
                <h3 
                  className="text-lg font-bold mb-4 uppercase cursor-pointer hover:text-secondary transition-colors"
                  onClick={() => onViewProduct(product)}
                >
                  {product.name}
                </h3>
                
                <div className="mt-auto pt-4 border-t border-slate-50 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Harga</span>
                    <span className="text-xl font-extrabold text-primary">Rp {product.price.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => onViewProduct(product)}
                      className="text-secondary font-bold text-xs uppercase tracking-widest border-b border-transparent hover:border-secondary transition-all"
                    >
                      Detail
                    </button>
                    <button 
                      onClick={() => onDelete(product.id)}
                      className="text-slate-300 hover:text-red-500 transition-colors p-2"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Add Product Modal Overlay */}
      {isAdding && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white w-full max-w-lg p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold uppercase">Tambah Produk Baru</h2>
              <button onClick={() => setIsAdding(false)}><X size={24} /></button>
            </div>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              onAddProduct({
                id: Math.random().toString(36).substr(2, 9),
                name: formData.get('name') as string,
                sku: formData.get('sku') as string,
                category: formData.get('category') as Category,
                price: Number(formData.get('price')),
                image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800',
                description: 'Deskripsi produk baru yang difabrikasi khusus.',
                features: ['Kualitas Industri', 'Material Premium'],
                specs: { 'Status': 'Custom' }
              });
              setIsAdding(false);
            }} className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase text-slate-400 block mb-1">Nama Produk</label>
                <input name="name" required className="w-full border-slate-200 p-3" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 block mb-1">SKU</label>
                  <input name="sku" required className="w-full border-slate-200 p-3" />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 block mb-1">Harga (Rp)</label>
                  <input name="price" type="number" required className="w-full border-slate-200 p-3" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-slate-400 block mb-1">Kategori</label>
                <select name="category" className="w-full border-slate-200 p-3">
                  {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <button type="submit" className="w-full bg-secondary text-white p-4 font-bold uppercase tracking-widest mt-4">
                Simpan Produk
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}

function CartScreen({ 
  cart, 
  onUpdate, 
  onRemove, 
  onShop 
}: ScreenProps & { 
  cart: CartItem[], 
  onUpdate: (id: string, d: number) => void, 
  onRemove: (id: string) => void,
  onShop: () => void
}) {
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = total * 0.11;
  const shipping = 450000;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <ShoppingCart size={64} className="mx-auto text-slate-200 mb-8" />
        <h2 className="text-3xl font-bold uppercase mb-4">Keranjang Kosong</h2>
        <p className="text-slate-500 mb-12">Anda belum menambahkan peralatan industri ke daftar belanja.</p>
        <button 
          onClick={onShop}
          className="bg-primary text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-slate-800 transition-all"
        >
          Ke Toko Sekarang
        </button>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-7xl mx-auto px-4 py-16"
    >
      <div className="mb-12 border-l-8 border-secondary pl-8">
        <h1 className="text-5xl font-extrabold uppercase text-primary">Daftar<br /><span className="text-secondary">Pesanan Anda</span></h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => (
            <div key={item.id} className="bg-white border border-slate-100 p-6 flex flex-col sm:flex-row items-center gap-8 group">
              <div className="w-24 h-24 bg-slate-50 border border-slate-100 p-2 overflow-hidden flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow text-center sm:text-left">
                <h3 className="text-xl font-bold uppercase mb-1">{item.name}</h3>
                <p className="text-xs text-slate-400 font-bold uppercase mb-2">Pajak: PPN 11% Terhitung</p>
                <div className="text-secondary font-bold">Rp {item.price.toLocaleString()}</div>
              </div>
              <div className="flex items-center border border-slate-200">
                <button onClick={() => onUpdate(item.id, -1)} className="px-3 py-2 hover:bg-slate-50"><Minus size={14} /></button>
                <span className="px-6 font-bold">{item.quantity}</span>
                <button onClick={() => onUpdate(item.id, 1)} className="px-3 py-2 hover:bg-slate-50"><Plus size={14} /></button>
              </div>
              <div className="text-right min-w-[120px] hidden sm:block">
                <div className="text-xs font-bold text-slate-400 uppercase mb-1">Subtotal</div>
                <div className="text-lg font-extrabold">Rp {(item.price * item.quantity).toLocaleString()}</div>
              </div>
              <button 
                onClick={() => onRemove(item.id)}
                className="text-slate-300 hover:text-red-500 transition-colors p-2"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>

        <aside className="space-y-6">
          <div className="bg-primary-container text-white p-8 border-t-8 border-secondary">
            <h2 className="text-2xl font-bold uppercase mb-8 pb-4 border-b border-slate-800">Ringkasan</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span>Rp {total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Pajak (PPN 11%)</span>
                <span>Rp {tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Pengiriman</span>
                <span>Rp {shipping.toLocaleString()}</span>
              </div>
            </div>
            <div className="pt-8 border-t border-slate-700 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-secondary uppercase tracking-widest">Total Bayar</span>
                <span className="text-3xl font-extrabold text-white">Rp {(total + tax + shipping).toLocaleString()}</span>
              </div>
            </div>
            <button className="w-full bg-secondary text-white py-4 font-bold uppercase tracking-[0.2em] transform transition-all active:scale-95 shadow-xl flex items-center justify-center gap-2">
              BAYAR SEKARANG <ArrowRightCircle size={20} />
            </button>
          </div>
          
          <div className="p-6 border-2 border-slate-100 flex items-start gap-4">
            <CheckCircle2 size={24} className="text-secondary" />
            <div>
              <h5 className="font-bold text-sm uppercase">Jaminan Kualitas</h5>
              <p className="text-xs text-slate-500 mt-1">Setiap unit diperiksa secara presisi sebelum pengiriman.</p>
            </div>
          </div>
        </aside>
      </div>
    </motion.div>
  );
}

function ProductModal({ product, onClose, onAddToCart }: { product: Product, onClose: () => void, onAddToCart: (p: Product) => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        className="bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto"
      >
        <div className="grid lg:grid-cols-2">
          {/* Left: Gallery */}
          <div className="bg-slate-100 aspect-square lg:aspect-auto">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>

          {/* Right: Info */}
          <div className="p-12 relative">
            <button 
              onClick={onClose}
              className="absolute top-8 right-8 text-slate-400 hover:text-primary transition-colors"
            >
              <X size={32} />
            </button>

            <div className="mb-8 border-l-4 border-secondary pl-6">
              <span className="text-secondary font-bold uppercase text-xs tracking-widest mb-2 block">{product.category}</span>
              <h1 className="text-4xl font-extrabold uppercase text-primary leading-none mb-2">{product.name}</h1>
              <p className="text-slate-400 font-bold text-sm">SKU: {product.sku}</p>
            </div>

            <div className="text-3xl font-extrabold text-primary mb-8">
              Rp {product.price.toLocaleString()}
            </div>

            <p className="text-slate-500 leading-relaxed mb-10">
              {product.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Fitur Utama</h4>
                <ul className="space-y-2">
                  {product.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-secondary" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Spesifikasi</h4>
                <div className="space-y-2">
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key} className="flex justify-between border-b border-slate-50 py-1 text-sm">
                      <span className="text-slate-400">{key}</span>
                      <span className="font-bold">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => onAddToCart(product)}
                className="flex-grow bg-secondary text-white py-5 font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-lg flex items-center justify-center gap-3"
              >
                <ShoppingCart size={20} /> Masukkan Keranjang
              </button>
            </div>
            
            <div className="mt-8 flex items-center justify-center gap-8 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
              <div className="flex items-center gap-2"><Globe size={14} /> Logistik Nasional</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={14} /> 2 Tahun Garansi</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function PlaceholderScreen({ title }: ScreenProps & { title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="py-32 text-center bg-white"
    >
      <h1 className="text-6xl font-extrabold uppercase text-primary-container mb-6 opacity-10">{title}</h1>
      <div className="max-w-xl mx-auto px-4">
        <p className="text-xl text-slate-500 mb-12">Halaman "{title}" sedang dalam tahap pengembangan untuk versi mockup selanjutnya.</p>
        <div className="w-24 h-1 bg-secondary mx-auto"></div>
      </div>
    </motion.div>
  );
}

