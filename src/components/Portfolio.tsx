import { motion } from 'motion/react';

export default function Portfolio() {
  const projects = [
    { 
      title: "Limestone Grid Driveway", 
      category: "Hardscaping", 
      beforeImg: "https://i.imgur.com/1NiZ7tK.jpg", 
      afterImg: "https://i.imgur.com/wDm7aYC.jpg" 
    },
    { 
      title: "Fence Door and Lattice", 
      category: "Fencing", 
      beforeImg: "https://i.imgur.com/smZYlmf.jpg", 
      afterImg: "https://i.imgur.com/BafZleG.jpg" 
    },
    { 
      title: "Fence Redecking", 
      category: "Decking", 
      beforeImg: "https://i.imgur.com/8MaIhiZ.jpg", 
      afterImg: "https://images.unsplash.com/photo-1525081905268-fc0b46e9d786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
    }
  ];

  return (
    <section id="portfolio" className="py-32 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 text-center">
        <span className="text-white/60 text-xs font-semibold tracking-[0.2em] uppercase block mb-4">Selected Works</span>
        <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white">
          A Gallery of <span className="font-serif italic text-white/90">Perfection.</span>
        </h2>
        <p className="mt-6 text-white/50 text-sm tracking-widest uppercase">Hover over images to see the transformation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 sm:px-6 lg:px-8 max-w-[100rem] mx-auto">
        {projects.map((project, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: idx * 0.2 }}
            className="group relative aspect-[3/4] md:aspect-[4/5] overflow-hidden rounded-sm cursor-pointer border border-white/10"
          >
            {/* Before Image */}
            <img 
              src={project.beforeImg} 
              alt={`${project.title} Before`} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-70 group-hover:opacity-0"
              referrerPolicy="no-referrer"
            />
            
            {/* After Image */}
            <img 
              src={project.afterImg} 
              alt={`${project.title} After`} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-0 group-hover:opacity-100"
              referrerPolicy="no-referrer"
            />

            {/* Badges */}
            <div className="absolute top-6 left-6 z-20 flex flex-col gap-2">
              <span className="bg-black/60 backdrop-blur-md text-white px-3 py-1.5 text-xs font-semibold tracking-widest uppercase rounded-sm border border-white/20 transition-opacity duration-500 group-hover:opacity-0">
                Before
              </span>
              <span className="bg-white/90 backdrop-blur-md text-black px-3 py-1.5 text-xs font-semibold tracking-widest uppercase rounded-sm border border-black/10 transition-opacity duration-500 opacity-0 group-hover:opacity-100 absolute top-0 left-0">
                After
              </span>
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-[#0a0a0a]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500 z-10 pointer-events-none" />
            
            <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full flex justify-between items-end z-20 pointer-events-none">
              <div>
                <span className="text-white/70 text-xs font-semibold tracking-[0.2em] uppercase block mb-2">{project.category}</span>
                <h3 className="text-2xl md:text-3xl font-light text-white">{project.title}</h3>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
