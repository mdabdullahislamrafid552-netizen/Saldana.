import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-[#0a0a0a] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-white/60 text-xs font-semibold tracking-[0.2em] uppercase block mb-4">Inquire</span>
            <h2 className="text-5xl md:text-7xl font-light tracking-tight mb-8 text-white">
              Start Your <span className="font-serif italic text-white/90">Project.</span>
            </h2>
            <p className="text-white/70 text-lg font-light mb-12 max-w-md">
              We take on a limited number of projects each year to ensure uncompromising quality. Contact us to discuss your vision.
            </p>
            
            <div className="space-y-8">
              <div>
                <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-2">Direct Line</h4>
                <a href="tel:7134542360" className="text-2xl font-light text-white hover:text-white/80 transition-colors">(713) 454-2360</a>
              </div>
              <div>
                <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-2">Location</h4>
                <p className="text-2xl font-light text-white">Houston, Texas</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="bg-[#0a0a0a] p-10 md:p-16 rounded-sm border border-white/10"
          >
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50">First Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-white transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50">Last Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-white transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-white transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50">Project Details</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-white transition-colors resize-none"></textarea>
              </div>
              <button type="button" className="group flex items-center justify-center gap-3 w-full bg-white text-[#0a0a0a] px-8 py-4 rounded-sm text-sm font-semibold tracking-widest uppercase transition-all hover:bg-white/90 mt-8">
                Submit Inquiry
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
