import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin, ArrowUpRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <div>
              <span className="text-2xl font-black tracking-tighter leading-none block">MULTIKON</span>
              <span className="text-[10px] font-bold tracking-[0.2em] font-headline text-accent block">ERINDOTAMA</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Specialized in high-end stainless steel fabrication and comprehensive kitchen solutions for commercial excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 flex items-center">
              Quick Links <ArrowUpRight size={16} className="ml-2 text-accent" />
            </h4>
            <ul className="space-y-4 text-white/70 text-sm">
              <li><Link to="/about" className="hover:text-accent transition-colors">About Company</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Our Services</Link></li>
              <li><Link to="/shop" className="hover:text-accent transition-colors">Commercial Shop</Link></li>
              <li><Link to="/project" className="hover:text-accent transition-colors">Past Projects</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-5 text-white/70 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="text-accent shrink-0 mt-0.5" size={18} />
                <span>Kawasan Industri Jababeka II, Jl. Industri Selatan Blok JJ No. 1, Bekasi, Indonesia</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-accent shrink-0" size={18} />
                <span>+62 21 893 1234 / +62 812 3456 789</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-accent shrink-0" size={18} />
                <span>info@multikonerindotama.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6">Stay Updated</h4>
            <p className="text-white/60 text-sm mb-4">Subscribe to receive our latest updates and industrial news.</p>
            <form className="relative group">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-accent transition-colors"
              />
              <button 
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-4 bg-accent hover:bg-orange-700 rounded-md text-sm font-bold transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs tracking-wide">
            © 2024 PT. Multikon Erindotama. All Rights Reserved.
          </p>
          <div className="flex space-x-8 text-white/40 text-[10px] font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
