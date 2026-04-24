import React from 'react';
import { motion } from 'motion/react';
import { Target, Users, History, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="flex flex-col">
      {/* Header Section */}
      <section className="relative pt-48 pb-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" 
            alt="Factory Blueprint" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-bold text-sm uppercase tracking-widest mb-4 block">Our Legacy</span>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">Built on <span className="text-accent">Precision</span>.</h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              Since 2008, Multikon Erindotama has been the trusted partner for commercial kitchen and industrial fabrication in Southeast Asia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <img 
                src="https://images.unsplash.com/photo-1504310578167-435ac09e69f3?q=80&w=2070&auto=format&fit=crop" 
                alt="Our Workshop" 
                className="rounded-2xl shadow-2xl relative z-10 aspect-video object-cover"
              />
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-accent/10 rounded-2xl -z-0"></div>
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-black text-primary">Crafting the Future of <span className="text-accent underline decoration-accent/10 underline-offset-8">Industrial Workspaces</span>.</h2>
              <p className="text-gray-600 leading-relaxed">
                At Multikon, we believe that the backbone of every great culinary and industrial achievement is the environment it's built in. Our mission is to engineer spaces that are not only functional but inspirational.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="p-6 bg-primary/5 rounded-xl border border-primary/10">
                  <Target className="text-accent mb-3" size={28} />
                  <h4 className="font-bold text-primary mb-1 text-sm uppercase tracking-wide">Our Mission</h4>
                  <p className="text-xs text-gray-500">To deliver world-class stainless steel solutions that redefine efficiency.</p>
                </div>
                <div className="p-6 bg-primary/5 rounded-xl border border-primary/10">
                  <Award className="text-accent mb-3" size={28} />
                  <h4 className="font-bold text-primary mb-1 text-sm uppercase tracking-wide">Our Quality</h4>
                  <p className="text-xs text-gray-500">Adhering to the strictest global standards in metallurgy and design.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-primary mb-4">The Pillars of Our Success</h2>
            <div className="w-24 h-1 bg-accent mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <History />, title: 'Deep Experience', desc: 'Over 15 years of navigating the complexities of industrial fabrication and design.' },
              { icon: <Users />, title: 'Client Centricity', desc: 'We don\'t just sell products; we solve operational challenges for our partners.' },
              { icon: <Award />, title: 'Unmatched Precision', desc: 'Every millimeter counts. Our fabrication process utilizes state-of-the-art CNC technology.' }
            ].map((value, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 bg-white shadow-lg rounded-2xl flex items-center justify-center text-accent mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300 transform group-hover:-translate-y-2">
                  {React.cloneElement(value.icon as React.ReactElement, { size: 36 })}
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <h2 className="text-4xl font-black text-white mb-8">Ready to Build Something Extraordinary?</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="/contact" className="px-10 py-4 bg-accent hover:bg-orange-700 text-white font-bold rounded-lg transition-all shadow-lg">
              Speak to Our Experts
            </a>
            <a href="/services" className="px-10 py-4 border border-white/20 text-white font-bold rounded-lg hover:bg-white/10 transition-all">
              Our Capabilities
            </a>
          </div>
        </div>
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-[0.03] rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent opacity-[0.03] rounded-full -translate-x-1/2 translate-y-1/2"></div>
      </section>
    </div>
  );
};

export default About;
