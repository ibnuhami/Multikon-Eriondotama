import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Calendar, MapPin, Layers } from 'lucide-react';

const projects = [
  {
    id: 'p1',
    title: 'The Grand Hyatt Kitchen',
    category: 'Luxury Hospitality',
    location: 'Jakarta, Indonesia',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop',
    stats: { time: '6 Months', units: '120+', area: '450 SQM' }
  },
  {
    id: 'p2',
    title: 'Bina Husada Medical Center',
    category: 'Clinical & Hospital',
    location: 'Surabaya, Indonesia',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop',
    stats: { time: '4 Months', units: '85+', area: '300 SQM' }
  },
  {
    id: 'p3',
    title: 'Central Park Food Hall',
    category: 'Food Court / Retail',
    location: 'Jakarta, Indonesia',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1590644310344-935dfd9f8263?q=80&w=2070&auto=format&fit=crop',
    stats: { time: '8 Months', units: '240+', area: '1200 SQM' }
  },
  {
    id: 'p4',
    title: 'Offshore Drilling Vessel',
    category: 'Marine Industrial',
    location: 'Natuna Sea',
    year: '2021',
    image: 'https://images.unsplash.com/photo-1558223181-51ad01273f1d?q=80&w=2070&auto=format&fit=crop',
    stats: { time: '3 Months', units: '45+', area: '150 SQM' }
  },
  {
    id: 'p5',
    title: 'State University Research Lab',
    category: 'Educational Lab',
    location: 'Bandung, Indonesia',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop',
    stats: { time: '5 Months', units: '60+', area: '200 SQM' }
  },
  {
    id: 'p6',
    title: 'Bakery Chain Headquarters',
    category: 'Bakery & Pastry',
    location: 'Bekasi, Indonesia',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?q=80&w=2070&auto=format&fit=crop',
    stats: { time: '4 Months', units: '90+', area: '350 SQM' }
  }
];

const Project = () => {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="pt-48 pb-20 bg-[#faf9fd]">
        <div className="container mx-auto px-4 md:px-8">
            <div className="flex flex-col md:flex-row items-end justify-between gap-8 border-b border-primary/10 pb-16">
                <div className="max-w-2xl">
                    <span className="text-accent font-bold text-sm uppercase tracking-widest mb-4 block">Our Portfolio</span>
                    <h1 className="text-5xl md:text-7xl font-black text-primary leading-tight">Masterpieces in <span className="text-secondary">Stainless Steel</span>.</h1>
                </div>
                <div className="flex flex-col items-end text-right">
                    <span className="text-6xl font-black text-primary/5">06+</span>
                    <span className="text-sm font-bold text-primary/40 uppercase tracking-widest">Active Sectors</span>
                </div>
            </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 bg-[#faf9fd]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {projects.map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 2) * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-[2.5rem] bg-gray-200 aspect-[16/10] mb-8">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-primary transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500 shadow-2xl">
                        <ExternalLink size={32} />
                    </div>
                  </div>
                  <div className="absolute bottom-8 left-8">
                    <span className="bg-white/90 backdrop-blur-md px-5 py-2 rounded-full text-xs font-black text-primary uppercase tracking-widest border border-white/20">
                        {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 px-4">
                    <div className="space-y-2">
                        <h3 className="text-3xl font-black text-primary group-hover:text-accent transition-colors">{project.title}</h3>
                        <div className="flex items-center space-x-6 text-gray-400 font-bold text-xs uppercase tracking-widest">
                            <span className="flex items-center"><MapPin size={14} className="mr-2 text-accent" /> {project.location}</span>
                            <span className="flex items-center"><Calendar size={14} className="mr-2 text-accent" /> {project.year}</span>
                        </div>
                    </div>
                    
                    <div className="flex gap-4">
                        {Object.entries(project.stats).map(([label, val], i) => (
                            <div key={i} className="flex flex-col border-l border-gray-200 pl-4">
                                <span className="text-secondary font-black text-lg leading-none mb-1">{val}</span>
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label}</span>
                            </div>
                        ))}
                    </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievement Banner */}
      <section className="py-24 bg-white border-y border-gray-100 overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
                <h2 className="text-4xl font-black text-primary">Trusted by Industrial Giants Across the <span className="text-accent underline decoration-accent/10 underline-offset-8">Archipelago</span>.</h2>
                <p className="text-gray-500 leading-relaxed">
                    Our footprint covers over 25 cities in Indonesia, serving diverse sectors from premium hospitality to sensitive pharmaceutical laboratories.
                </p>
                <div className="flex items-center space-x-8 pt-4">
                    <div>
                        <span className="text-4xl font-black text-primary block">500+</span>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Projects Delivered</span>
                    </div>
                    <div className="w-px h-10 bg-gray-200"></div>
                    <div>
                        <span className="text-4xl font-black text-primary block">150+</span>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Clients</span>
                    </div>
                </div>
            </div>
            <div className="flex-1 flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
               {/* Placeholders for partner logos */}
               {[1,2,3,4,5,6].map(i => (
                 <div key={i} className="w-24 h-24 bg-primary/5 rounded-2xl animate-pulse"></div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-8 text-center">
            <Layers className="text-accent mx-auto mb-8" size={64} />
            <h2 className="text-4xl md:text-5xl font-black mb-8 max-w-3xl mx-auto">Your Vision, Our Execution Excellence.</h2>
            <Link to="/contact" className="inline-block bg-accent hover:bg-orange-700 text-white px-12 py-5 rounded-2xl font-black text-xl transition-all shadow-2xl hover:-translate-y-1">
                Start Your Project
            </Link>
        </div>
      </section>
    </div>
  );
};

export default Project;
