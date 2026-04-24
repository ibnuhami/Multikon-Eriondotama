import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Factory, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Background Image / Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop" 
            alt="Commercial Kitchen" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80 backdrop-blur-[2px]"></div>
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent font-bold text-xs uppercase tracking-widest mb-6">
                Premium Industrial Solutions
              </span>
              <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
                Architecting <span className="text-accent underline decoration-accent/30 decoration-4 underline-offset-8">Excellence</span> in Stainless Steel.
              </h1>
              <p className="text-lg md:text-xl text-white/70 mb-10 leading-relaxed font-light">
                Elevating commercial spaces with high-precision stainless steel fabrication, innovative kitchen designs, and robust furniture solutions tailored for performance.
              </p>
              <div className="flex flex-col sm:flex-row gap-5">
                <Link to="/project" className="bg-accent hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center transition-all shadow-xl hover:shadow-orange-950/20">
                  Explore Projects <ArrowRight className="ml-2" size={20} />
                </Link>
                <Link to="/shop" className="bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center transition-all">
                  Browse Shop
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-10 right-10 hidden lg:flex items-center space-x-6 text-white/40">
          <div className="flex flex-col items-end">
            <span className="text-3xl font-black tracking-tighter">01</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Innovation</span>
          </div>
          <div className="h-10 w-px bg-white/20"></div>
          <div className="flex flex-col items-end">
            <span className="text-3xl font-black tracking-tighter">02</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Precision</span>
          </div>
          <div className="h-10 w-px bg-white/20"></div>
          <div className="flex flex-col items-end text-accent">
            <span className="text-3xl font-black tracking-tighter">03</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Durability</span>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1 space-y-8">
              <div>
                <span className="text-secondary font-bold text-sm uppercase tracking-widest block mb-2">Why Multikon?</span>
                <h2 className="text-4xl md:text-5xl text-primary font-black">Forged with <span className="text-accent underline decoration-accent/10 underline-offset-8">Reliability</span> and Vision.</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                With over a decade of expertise, PT. Multikon Erindotama stands as a beacon of quality in the industrial fabrication landscape. We don't just build furniture; we create foundations for successful commercial operations.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex space-x-4">
                  <div className="w-12 h-12 shrink-0 bg-primary/5 rounded-xl flex items-center justify-center text-primary">
                    <ShieldCheck size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Superior Quality</h4>
                    <p className="text-sm text-gray-500">Grade 304/316 Stainless Steel standards applied to every piece.</p>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <div className="w-12 h-12 shrink-0 bg-primary/5 rounded-xl flex items-center justify-center text-primary">
                    <Zap size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Quick Delivery</h4>
                    <p className="text-sm text-gray-500">Optimized production cycles ensuring your project timeline is met.</p>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <div className="w-12 h-12 shrink-0 bg-primary/5 rounded-xl flex items-center justify-center text-primary">
                    <Factory size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Global Standard</h4>
                    <p className="text-sm text-gray-500">Infrastructure and designs built to international safety compliance.</p>
                  </div>
                </div>
                <div className="flex space-x-4">
                   <div className="w-12 h-12 shrink-0 bg-primary/5 rounded-xl flex items-center justify-center text-primary">
                    <CheckCircle2 size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Custom Built</h4>
                    <p className="text-sm text-gray-500">Bespoke dimensions and features designed for your specific space.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 relative">
              <div className="relative group">
                <div className="absolute -inset-4 bg-accent/20 rounded-2xl blur-2xl group-hover:bg-accent/30 transition-all"></div>
                <img 
                  src="https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?q=80&w=2070&auto=format&fit=crop" 
                  alt="Industrial Production"
                  className="relative rounded-2xl shadow-2xl z-10 object-cover aspect-[4/5] md:aspect-square"
                />
                
                {/* Floating Experience Badge */}
                <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-2xl shadow-xl z-20 border border-gray-100 hidden lg:block">
                  <div className="flex items-center space-x-4">
                    <span className="text-6xl font-black text-accent">15+</span>
                    <div className="flex flex-col">
                      <span className="text-primary font-bold text-lg uppercase leading-none">Years</span>
                      <span className="text-gray-400 font-medium text-sm tracking-wide">Expertise</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Snapshot (Quick Preview) */}
      <section className="py-24 bg-[#01142a] text-white">
         <div className="container mx-auto px-4 md:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-black mb-6">Our Core Specialties</h2>
              <p className="text-white/60">We provide end-to-end solutions for commercial kitchens, from design to installation.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              {[
                { title: 'Commercial Kitchens', desc: 'Custom fabrication for hotels, restaurants, and hospitals.', image: 'https://images.unsplash.com/photo-1590644310344-935dfd9f8263?q=80&w=2070&auto=format&fit=crop' },
                { title: 'Exhaust Systems', desc: 'High-performance ventilation and hood installations.', image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2070&auto=format&fit=crop' },
                { title: 'Custom Furniture', desc: 'Stainless steel tables, racks, and trolley solutions.', image: 'https://images.unsplash.com/photo-1558223181-51ad01273f1d?q=80&w=2070&auto=format&fit=crop' }
              ].map((service, i) => (
                <div key={i} className="group relative overflow-hidden rounded-2xl h-[400px]">
                  <img src={service.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40" alt={service.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                    <p className="text-white/60 text-sm mb-6">{service.desc}</p>
                    <Link to="/services" className="text-accent font-bold flex items-center group-hover:translate-x-2 transition-transform">
                      Learn More <ArrowRight size={16} className="ml-2" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;
