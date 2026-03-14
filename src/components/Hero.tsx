import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Background Image with Parallax effect */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-[#0a0a0a]/60 to-[#0a0a0a]" />
      </motion.div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <span className="block text-white/70 text-xs font-semibold tracking-[0.2em] uppercase mb-8">
            Houston, Texas • Premier Outdoor Architecture
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter text-white mb-8 leading-[1.1]">
            Elevating <br/><span className="font-serif italic text-white/90">Outdoor</span> Living.
          </h1>
          <p className="text-lg md:text-xl text-white/70 font-light max-w-2xl mx-auto mb-12 tracking-wide leading-relaxed">
            Bespoke landscaping and architectural hardscaping for the most discerning properties.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              to="/contact"
              className="group flex items-center justify-center gap-3 bg-white text-[#0a0a0a] px-8 py-4 rounded-full text-sm font-semibold tracking-widest uppercase transition-all hover:bg-white/90"
            >
              Request a Consultation
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/portfolio"
              className="flex items-center justify-center gap-3 text-white px-8 py-4 rounded-full text-sm font-semibold tracking-widest uppercase border border-white/20 hover:bg-white/10 transition-all"
            >
              View Portfolio
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
