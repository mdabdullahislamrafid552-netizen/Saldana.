import Portfolio from '../components/Portfolio';
import Contact from '../components/Contact';

export default function PortfolioPage() {
  return (
    <div className="pt-24 bg-[#0a0a0a]">
      <div className="bg-[#0a0a0a] text-white py-32 text-center border-b border-white/10">
        <span className="text-white/60 text-xs font-semibold tracking-[0.2em] uppercase block mb-4">Selected Works</span>
        <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6">
          Project <span className="font-serif italic text-white/90">Gallery.</span>
        </h1>
        <p className="text-xl text-white/70 font-light max-w-2xl mx-auto px-4">
          Explore our recent before & after transformations in landscaping and outdoor construction.
        </p>
      </div>
      <Portfolio />
      <Contact />
    </div>
  );
}
