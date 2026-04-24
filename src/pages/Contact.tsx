import React from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Linkedin, Instagram } from 'lucide-react';
import { motion } from 'motion/react';

const Contact = () => {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="pt-48 pb-20 bg-primary overflow-hidden relative">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-2xl">
            <span className="text-accent font-bold text-sm uppercase tracking-widest mb-4 block">Get In Touch</span>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">Let's Talk <span className="text-secondary">Industrial</span>.</h1>
            <p className="text-white/60 text-lg">
                Whether you're planning a new facility or upgrading an existing kitchen, our experts are ready to assist with technical insights and quotations.
            </p>
          </div>
        </div>
        
        {/* Decorative Grid */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <div className="grid grid-cols-10 h-full">
                {[...Array(50)].map((_, i) => (
                    <div key={i} className="border-r border-b border-white"></div>
                ))}
            </div>
        </div>
      </section>

      {/* Main Contact Content */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-20">
            {/* Left: Contact Info */}
            <div className="lg:w-1/3 space-y-12">
               <div>
                  <h2 className="text-2xl font-black text-primary mb-6">Contact Information</h2>
                  <div className="space-y-8">
                     <div className="flex items-start space-x-5 group cursor-pointer">
                        <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-all">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <span className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Corporate HQ</span>
                            <p className="text-primary font-bold leading-relaxed">
                                Kawasan Industri Jababeka II,<br />
                                Jl. Industri Selatan Blok JJ No. 1,<br />
                                Cikarang Baru, Bekasi, 17530
                            </p>
                        </div>
                     </div>

                     <div className="flex items-start space-x-5 group cursor-pointer">
                        <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-all">
                            <Phone size={24} />
                        </div>
                        <div>
                            <span className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Direct Lines</span>
                            <p className="text-primary font-bold leading-relaxed">+62 21 893 1234</p>
                            <p className="text-primary font-bold leading-relaxed">+62 812 3456 789 (WhatsApp)</p>
                        </div>
                     </div>

                     <div className="flex items-start space-x-5 group cursor-pointer">
                        <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-all">
                            <Mail size={24} />
                        </div>
                        <div>
                            <span className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Electronic Mail</span>
                            <p className="text-primary font-bold leading-relaxed">info@multikonerindotama.com</p>
                            <p className="text-primary font-bold leading-relaxed">sales@multikonerindotama.com</p>
                        </div>
                     </div>

                     <div className="flex items-start space-x-5 group cursor-pointer">
                        <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-all">
                            <Clock size={24} />
                        </div>
                        <div>
                            <span className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Operational Hours</span>
                            <p className="text-primary font-bold leading-relaxed">Mon - Fri: 08:30 - 17:30</p>
                            <p className="text-primary font-bold leading-relaxed">Sat: 08:30 - 12:30</p>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="pt-8 border-t border-gray-100">
                  <h3 className="text-sm font-black text-primary uppercase tracking-widest mb-6">Connect Socially</h3>
                  <div className="flex space-x-4">
                      <a href="#" className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-all">
                          <Linkedin size={20} />
                      </a>
                      <a href="#" className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-all">
                          <Instagram size={20} />
                      </a>
                      <a href="#" className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-all">
                          <MessageSquare size={20} />
                      </a>
                  </div>
               </div>
            </div>

            {/* Right: Form */}
            <div className="lg:w-2/3">
                 <div className="bg-gray-50 rounded-[2.5rem] p-8 md:p-12 border border-gray-100 shadow-sm relative overflow-hidden">
                    {/* Background decor */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent opacity-[0.03] rotate-45 translate-x-32 -translate-y-32"></div>
                    
                    <div className="relative z-10">
                        <h2 className="text-3xl font-black text-primary mb-8 flex items-center ring-accent/20">
                            Submit Inquiry <Send className="ml-4 text-accent" size={24} />
                        </h2>
                        
                        <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Full Name</label>
                                <input 
                                    type="text" 
                                    placeholder="e.g. John Doe"
                                    className="w-full bg-white border border-gray-200 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-accent transition-colors"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Company / Organization</label>
                                <input 
                                    type="text" 
                                    placeholder="e.g. Grand Hyatt Hotels"
                                    className="w-full bg-white border border-gray-200 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-accent transition-colors"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Work Email</label>
                                <input 
                                    type="email" 
                                    placeholder="john@company.com"
                                    className="w-full bg-white border border-gray-200 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-accent transition-colors"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Phone Number</label>
                                <input 
                                    type="tel" 
                                    placeholder="+62 812..."
                                    className="w-full bg-white border border-gray-200 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-accent transition-colors"
                                />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Reason for Contact</label>
                                <select className="w-full bg-white border border-gray-200 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-accent transition-colors appearance-none">
                                    <option>New Project Quotation</option>
                                    <option>Maintenance & After-Sales</option>
                                    <option>Technical Consultation</option>
                                    <option>Partner / Supplier Inquiry</option>
                                    <option>Others</option>
                                </select>
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Case Description</label>
                                <textarea 
                                    rows={5}
                                    placeholder="Briefly describe your requirements or spatial constraints..."
                                    className="w-full bg-white border border-gray-200 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-accent transition-colors resize-none"
                                ></textarea>
                            </div>
                            <div className="md:col-span-2 pt-4">
                                <button className="w-full bg-accent hover:bg-orange-700 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-orange-950/20 hover:-translate-y-1 flex items-center justify-center">
                                    Send Technical Inquiry <Send className="ml-3" size={20} />
                                </button>
                            </div>
                        </form>
                    </div>
                 </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[500px] w-full bg-gray-200 relative grayscale hover:grayscale-0 transition-all duration-1000">
          <div className="absolute inset-0 flex items-center justify-center bg-primary/5">
              <div className="text-center p-12 bg-white rounded-[2rem] shadow-2xl relative z-10 border border-gray-100 max-w-sm mx-4">
                  <MapPin className="text-accent mx-auto mb-6" size={48} />
                  <h4 className="text-xl font-black text-primary mb-2">Visit Our Workshop</h4>
                  <p className="text-gray-400 text-sm mb-8 leading-relaxed">Our fabrication facility is located at the heart of Cikarang Industry.</p>
                  <a href="https://maps.google.com" target="_blank" className="font-black text-accent border-b-2 border-accent/20 hover:border-accent transition-all">Get Directions</a>
              </div>
          </div>
          {/* Faking a map background with a photo */}
          <img src="https://images.unsplash.com/photo-1526778545894-da23a8d7a3d7?q=80&w=2068&auto=format&fit=crop" className="w-full h-full object-cover" alt="Map Location" />
      </section>
    </div>
  );
};

export default Contact;
