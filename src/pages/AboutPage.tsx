import About from '../components/About';
import { motion } from 'motion/react';
import { Award, Shield, FileText, CheckCircle } from 'lucide-react';
import Contact from '../components/Contact';

export default function AboutPage() {
  const credentials = [
    {
      icon: <Shield className="w-8 h-8 text-white" />,
      title: 'Fully Licensed & Insured',
      description: 'We carry comprehensive liability insurance and all necessary local licenses to protect you and your property during every project.'
    },
    {
      icon: <Award className="w-8 h-8 text-white" />,
      title: 'Certified Professionals',
      description: 'Our team includes certified landscape designers and concrete specialists with years of hands-on experience.'
    },
    {
      icon: <FileText className="w-8 h-8 text-white" />,
      title: 'Permit Assistance',
      description: 'We handle all necessary permits and HOA approvals for your outdoor construction projects, ensuring full compliance.'
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-white" />,
      title: 'Satisfaction Guarantee',
      description: 'We stand behind our work with a comprehensive warranty on all hardscaping and concrete installations.'
    }
  ];

  return (
    <div className="pt-24 bg-[#0a0a0a]">
      <div className="bg-[#0a0a0a] text-white py-32 text-center border-b border-white/10">
        <span className="text-white/60 text-xs font-semibold tracking-[0.2em] uppercase block mb-4">Our Story</span>
        <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6">
          About <span className="font-serif italic text-white/90">Saldana.</span>
        </h1>
        <p className="text-xl text-white/70 font-light max-w-2xl mx-auto px-4">
          Building long-lasting relationships through uncompromising quality and integrity.
        </p>
      </div>

      <About />

      <section className="py-32 bg-[#0a0a0a] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="text-white/60 text-xs font-semibold tracking-[0.2em] uppercase block mb-4">Trust & Safety</span>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
              Credentials & <span className="font-serif italic text-white/90">Licenses</span>
            </h2>
            <p className="text-lg text-white/70 font-light max-w-3xl mx-auto">
              When you choose Saldana Services, you're working with qualified professionals who prioritize safety and compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {credentials.map((cred, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#0a0a0a] p-10 rounded-sm border border-white/10 flex flex-col sm:flex-row gap-8"
              >
                <div className="flex-shrink-0">
                  {cred.icon}
                </div>
                <div>
                  <h3 className="text-xl font-light text-white mb-3">{cred.title}</h3>
                  <p className="text-white/70 font-light leading-relaxed">{cred.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Contact />
    </div>
  );
}
