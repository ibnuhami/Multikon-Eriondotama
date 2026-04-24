import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, Search, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Shop', path: '/shop' },
  { name: 'Project', path: '/project' },
  { name: 'Contact', path: '/contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col">
            <span className={cn(
              "text-2xl font-black tracking-tighter leading-none",
              isScrolled ? "text-primary" : "text-white"
            )}>
              MULTIKON
            </span>
            <span className={cn(
              "text-[10px] font-bold tracking-[0.2em] font-headline",
              isScrolled ? "text-accent" : "text-accent"
            )}>
              ERINDOTAMA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm font-semibold transition-colors relative py-1",
                  location.pathname === link.path 
                    ? "text-accent" 
                    : isScrolled ? "text-gray-700 hover:text-accent" : "text-white/90 hover:text-white"
                )}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div 
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Icons & CTA */}
          <div className="hidden md:flex items-center space-x-6">
            <button className={cn(
              "transition-colors",
              isScrolled ? "text-gray-700 hover:text-accent" : "text-white/90 hover:text-white"
            )}>
              <Search size={20} />
            </button>
            <Link to="/cart" className={cn(
              "relative transition-colors",
              isScrolled ? "text-gray-700 hover:text-accent" : "text-white/90 hover:text-white"
            )}>
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-accent text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                0
              </span>
            </Link>
            <a 
              href="tel:+62812345678" 
              className="flex items-center space-x-2 bg-accent hover:bg-orange-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-all shadow-lg hover:shadow-orange-900/20"
            >
              <Phone size={16} />
              <span>Free Consultation</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className={cn(
              "md:hidden p-2",
              isScrolled ? "text-primary" : "text-white"
            )}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "block text-lg font-bold py-2 border-b border-gray-50",
                    location.pathname === link.path ? "text-accent" : "text-gray-800"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex items-center justify-between pt-4">
                <Link to="/cart" className="flex items-center space-x-2 text-gray-800 font-bold">
                  <ShoppingCart size={20} strokeWidth={2.5} />
                  <span>Cart (0)</span>
                </Link>
                <button className="text-gray-800">
                  <Search size={22} strokeWidth={2.5} />
                </button>
              </div>
              <a 
                href="tel:+62812345678" 
                className="block text-center bg-primary text-white py-4 rounded-xl font-bold text-lg"
              >
                Call for Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
