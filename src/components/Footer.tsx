import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <span className="text-2xl font-bold tracking-[0.2em] uppercase block mb-6">
              Saldana<span className="text-white/50">.</span>
            </span>
            <p className="text-white/70 font-light max-w-sm leading-relaxed">
              Elevating outdoor living through bespoke landscaping and architectural hardscaping in Houston, Texas.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-white/70 hover:text-white transition-colors text-sm font-light">Home</Link></li>
              <li><Link to="/about" className="text-white/70 hover:text-white transition-colors text-sm font-light">About</Link></li>
              <li><Link to="/services" className="text-white/70 hover:text-white transition-colors text-sm font-light">Services</Link></li>
              <li><Link to="/portfolio" className="text-white/70 hover:text-white transition-colors text-sm font-light">Portfolio</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="text-white/70 text-sm font-light">Houston, Texas</li>
              <li><a href="tel:7134542360" className="text-white/70 hover:text-white transition-colors text-sm font-light">(713) 454-2360</a></li>
              <li><a href="mailto:info@saldanaservices.com" className="text-white/70 hover:text-white transition-colors text-sm font-light">info@saldanaservices.com</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-xs tracking-wider">© {new Date().getFullYear()} Saldana Services. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-white/50 hover:text-white text-xs tracking-wider uppercase transition-colors">Instagram</a>
            <a href="#" className="text-white/50 hover:text-white text-xs tracking-wider uppercase transition-colors">Houzz</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
