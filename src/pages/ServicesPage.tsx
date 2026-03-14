import { motion } from 'motion/react';
import { Leaf, Hammer, Droplet, Fence, Waves, Wrench } from 'lucide-react';
import Contact from '../components/Contact';

export default function ServicesPage() {
  const services = [
    {
      title: 'Landscape Designing',
      description: 'Together, we create natural landscape solutions that beautify your surroundings while matching your style and budget. Our expert designers work closely with you to understand your vision and turn it into reality. From plant selection to layout planning, we ensure every detail is perfect.',
      icon: <Leaf className="w-10 h-10 text-white" />,
      image: 'https://i.imgur.com/RStBggf.jpg'
    },
    {
      title: 'Hardscaping',
      description: 'Stone, pavers, concrete, gravel, and other materials are carefully selected to complement your home and create stunning outdoor spaces. We specialize in building retaining walls, walkways, and custom stone features that add both beauty and functionality to your property.',
      icon: <Hammer className="w-10 h-10 text-white" />,
      image: 'https://i.imgur.com/LfY0O8E.jpg'
    },
    {
      title: 'Concrete Work',
      description: 'Concrete is versatile, durable, and easy to maintain. Driveways, sidewalks, and patios built with quality concrete create a strong first impression. Our concrete services include pouring, stamping, and finishing to ensure a long-lasting and attractive result.',
      icon: <Wrench className="w-10 h-10 text-white" />,
      image: 'https://i.imgur.com/Sq23WAM.jpg'
    },
    {
      title: 'Pool Construction Partnerships',
      description: 'Transform your backyard into a relaxing getaway with a luxurious inground pool. We work with trusted pool builders to deliver outstanding results. We handle the surrounding landscaping and hardscaping to seamlessly integrate your new pool into your outdoor living space.',
      icon: <Waves className="w-10 h-10 text-white" />,
      image: 'https://i.imgur.com/Lhg7H31.jpg'
    },
    {
      title: 'Decking & Fencing',
      description: 'Professionally installed decks and fences add value to your property while providing durability and long-term performance. Whether you need a custom wood deck for entertaining or a secure privacy fence, our team uses premium materials and expert craftsmanship.',
      icon: <Fence className="w-10 h-10 text-white" />,
      image: 'https://i.imgur.com/9r59fha.jpg'
    },
    {
      title: 'Power Washing',
      description: 'Pressure washing removes dirt, mildew, and grime from your home, driveway, patio, and sidewalks, helping maintain and protect your investment. Regular power washing not only improves curb appeal but also extends the life of your exterior surfaces.',
      icon: <Droplet className="w-10 h-10 text-white" />,
      image: 'https://i.imgur.com/KqFrqc5.jpg'
    },
  ];

  return (
    <div className="pt-24 bg-[#0a0a0a]">
      <div className="bg-[#0a0a0a] text-white py-32 text-center border-b border-white/10">
        <span className="text-white/60 text-xs font-semibold tracking-[0.2em] uppercase block mb-4">Expertise</span>
        <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6">
          Our <span className="font-serif italic text-white/90">Services.</span>
        </h1>
        <p className="text-xl text-white/70 font-light max-w-2xl mx-auto px-4">
          Comprehensive landscaping and outdoor construction solutions tailored to your needs.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 space-y-32">
        {services.map((service, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-16 items-center`}
          >
            <div className="w-full md:w-1/2">
              <div className="rounded-sm overflow-hidden aspect-[4/3] border border-white/10">
                <img src={service.image} alt={service.title} className="object-cover w-full h-full" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="w-full md:w-1/2 space-y-8">
              <div className="w-16 h-16 border border-white/20 rounded-full flex items-center justify-center mb-8">
                {service.icon}
              </div>
              <h2 className="text-3xl md:text-4xl font-light text-white">{service.title}</h2>
              <p className="text-lg text-white/70 font-light leading-relaxed">
                {service.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
      <Contact />
    </div>
  );
}
