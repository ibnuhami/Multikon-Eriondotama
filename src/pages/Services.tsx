import React from 'react';
import { motion } from 'motion/react';
import { ChefHat, Wind, Snowflake, ShoppingBag, Settings, PenTool, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 'kitchen',
    icon: <ChefHat />,
    title: 'Commercial Kitchen Solutions',
    description: 'Complete custom fabrication for restaurants, hotels, and hospitals. From prep tables to heavy-duty cooking ranges.',
    features: ['High-Grade 304 Stainless', 'HACCP Compliant Design', 'Modular Installation'],
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'exhaust',
    icon: <Wind />,
    title: 'Exhaust & Ventilation',
    description: 'High-performance canopy hoods and ducting systems designed for optimal airflow and grease filtration.',
    features: ['Fire Suppression Integration', 'Low-Noise Fans', 'Grease Filter Systems'],
    image: 'https://images.unsplash.com/photo-1590644310344-935dfd9f8263?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'cold',
    icon: <Snowflake />,
    title: 'Refrigeration Systems',
    description: 'Precision-engineered cold rooms, reach-in chillers, and under-counter refrigeration for fresh storage.',
    features: ['Digital Temp Control', 'Energy Efficient Compressors', 'Airlock Sealing'],
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'furniture',
    icon: <ShoppingBag />,
    title: 'Industrial Furniture',
    description: 'Heavy-duty racks, trolleys, and worktables built to withstand the rigors of industrial operations.',
    features: ['Impact Resilience', 'Anti-Corrosive Coating', 'High Load Capacity'],
    image: 'https://images.unsplash.com/photo-1558223181-51ad01273f1d?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'planning',
    icon: <PenTool />,
    title: 'Consultation & Planning',
    description: 'Expert spatial planning and 3D modeling for kitchen workflows to maximize productivity.',
    features: ['CAD/BIM Modeling', 'Workflow Optimization', 'Compliance Audits'],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'maintenance',
    icon: <Settings />,
    title: 'After-Sales & Maintenance',
    description: 'Dedicated support team for emergency repairs and regular preventive maintenance contracts.',
    features: ['24/7 Crisis Support', 'Regular Calibration', 'Genuine Spare Parts'],
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=2070&auto=format&fit=crop'
  }
];

const Services = () => {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="pt-48 pb-24 bg-[#f8f9fc] relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-secondary font-bold text-sm uppercase tracking-widest mb-4 block">Our Expertise</span>
            <h1 className="text-5xl md:text-6xl font-black text-primary mb-6">Industrial Grade <span className="text-accent underline decoration-accent/10 underline-offset-8">Solutions</span>.</h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              We specialize in turning complex spatial requirements into efficient, high-performance commercial environments through meticulous engineering.
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-20"></div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden"
              >
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-12 translate-x-12 group-hover:scale-150 transition-transform duration-700"></div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mb-8 group-hover:bg-accent transition-colors shadow-lg">
                    {React.cloneElement(service.icon as React.ReactElement, { size: 32 })}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">{service.title}</h3>
                  <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-3 mb-10">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-xs font-bold text-primary/70 uppercase tracking-wide">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button className="flex items-center text-primary font-bold text-sm hover:text-accent transition-colors group-hover:translate-x-2 transition-transform">
                    View Details <ArrowRight size={16} className="ml-2" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="text-accent font-bold text-sm uppercase tracking-widest mb-4 block">Workflow</span>
              <h2 className="text-4xl md:text-5xl font-black">Our Execution Excellence</h2>
            </div>
            <p className="text-white/50 max-w-sm mb-2 text-sm italic">"Precision at every touchpoint, from the first draft to the final weld."</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { num: '01', title: 'Consultation', desc: 'Understanding your operational needs and spatial constraints.' },
              { num: '02', title: 'Spatial Design', desc: 'Detailed blueprints and workflow optimization modeling.' },
              { num: '03', title: 'Fabrication', desc: 'Precision manufacturing in our high-tech industrial workshop.' },
              { num: '04', title: 'Installation', desc: 'White-glove delivery and expert setup by our technician team.' }
            ].map((step, i) => (
              <div key={i} className="relative p-10 bg-white/5 rounded-3xl border border-white/10 group hover:bg-white/10 transition-all">
                <span className="text-6xl font-black text-accent/20 absolute top-4 right-6 group-hover:text-accent/40 transition-colors">{step.num}</span>
                <h4 className="text-xl font-bold mb-4 relative z-10">{step.title}</h4>
                <p className="text-white/60 text-sm leading-relaxed relative z-10">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8 lg:px-24">
          <div className="bg-accent rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-8">Need a Custom Fabrication?</h2>
              <p className="text-white/80 max-w-2xl mx-auto mb-10 text-lg">
                Upload your blueprints or share your requirements. Our engineers are ready to provide a detailed feasibility study and quotation.
              </p>
              <Link to="/contact" className="inline-flex bg-primary text-white px-12 py-5 rounded-2xl font-black text-lg hover:bg-primary-light transition-all shadow-xl hover:-translate-y-1">
                Start Consultation
              </Link>
            </div>
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full translate-x-1/3 translate-y-1/3"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
