import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    { num: "01", title: "Landscape Architecture", desc: "Bespoke design and planning for luxury estates." },
    { num: "02", title: "Premium Hardscaping", desc: "Custom stone, pavers, and architectural concrete." },
    { num: "03", title: "Pool Integration", desc: "Seamless integration of aquatic features and decking." },
    { num: "04", title: "Outdoor Living", desc: "Custom kitchens, fire features, and pergolas." }
  ];

  return (
    <section id="services" className="py-32 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <span className="text-white/60 text-xs font-semibold tracking-[0.2em] uppercase block mb-4">Our Expertise</span>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white">
              Mastery in <span className="font-serif italic text-white/90">Motion.</span>
            </h2>
          </div>
          <Link to="/services" className="hidden md:flex items-center gap-2 text-sm tracking-widest uppercase text-white hover:text-white/80 transition-colors mt-8 md:mt-0">
            View All Services <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="group border-t border-white/10 pt-8"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="text-white/80 font-serif text-2xl italic">{service.num}</span>
                <ArrowRight className="text-white/30 group-hover:text-white group-hover:-rotate-45 transition-all duration-300" />
              </div>
              <h3 className="text-2xl font-light mb-4 text-white">{service.title}</h3>
              <p className="text-white/70 font-light">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
