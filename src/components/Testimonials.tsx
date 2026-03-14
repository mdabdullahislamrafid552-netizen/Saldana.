import { motion } from 'motion/react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-white/60 text-xs font-semibold tracking-[0.2em] uppercase block mb-12">Client Testimonials</span>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <span className="absolute -top-16 left-1/2 -translate-x-1/2 text-[12rem] text-white/5 font-serif leading-none">"</span>
          <p className="text-2xl md:text-4xl font-light leading-relaxed mb-12 relative z-10 text-white">
            "Saldana Services transformed our estate into a breathtaking sanctuary. Their attention to detail, architectural precision, and uncompromising quality are simply unmatched in Houston."
          </p>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border border-white/20">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Client" referrerPolicy="no-referrer" />
            </div>
            <h4 className="text-lg font-medium tracking-wide text-white">Jonathan Harrison</h4>
            <p className="text-white/60 text-sm tracking-widest uppercase mt-1">River Oaks Resident</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
