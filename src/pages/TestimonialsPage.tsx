import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

export default function TestimonialsPage() {
  return (
    <div className="pt-24 bg-[#0a0a0a]">
      <div className="bg-[#0a0a0a] text-white py-32 text-center border-b border-white/10">
        <span className="text-white/60 text-xs font-semibold tracking-[0.2em] uppercase block mb-4">Client Feedback</span>
        <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6">
          Our <span className="font-serif italic text-white/90">Reputation.</span>
        </h1>
        <p className="text-xl text-white/70 font-light max-w-2xl mx-auto px-4">
          Read what our satisfied clients have to say about our professional landscaping services.
        </p>
      </div>
      <Testimonials />
      <Contact />
    </div>
  );
}
