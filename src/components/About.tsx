import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-32 bg-[#0a0a0a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Luxury Landscaping" 
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-white p-10 hidden md:block">
              <p className="text-[#0a0a0a] text-6xl font-light mb-2">15+</p>
              <p className="text-[#0a0a0a] text-sm font-bold tracking-widest uppercase">Years of<br/>Excellence</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <span className="text-white/60 text-xs font-semibold tracking-[0.2em] uppercase">The Saldana Standard</span>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-tight">
              We don't just build landscapes. We craft <span className="font-serif italic text-white/90">legacies.</span>
            </h2>
            <p className="text-white/70 text-lg font-light leading-relaxed">
              For over a decade, Saldana Services has been the premier choice for luxury outdoor construction in Houston. We blend architectural precision with natural beauty to create spaces that inspire and endure.
            </p>
            <p className="text-white/70 text-lg font-light leading-relaxed">
              Our approach is uncompromising. From the initial design consultation to the final stone laid, we demand perfection in every detail, ensuring your outdoor sanctuary is nothing short of extraordinary.
            </p>
            
            <div className="pt-8 border-t border-white/10">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Stylized_signature_sample.svg/1200px-Stylized_signature_sample.svg.png" alt="Signature" className="h-12 opacity-50" style={{ filter: 'invert(1)' }} />
              <p className="mt-4 text-sm tracking-widest uppercase text-white/50">Founder & Master Builder</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
