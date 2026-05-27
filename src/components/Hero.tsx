import { motion } from 'motion/react';
import { Compass, Calendar, DollarSign, Users } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative w-full h-[95vh] min-h-[650px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          src="https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=2678&auto=format&fit=crop" 
          alt="Tropical island in Thailand" 
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        <div className="absolute inset-0 bg-teal-dark/35 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-sand via-teal-dark/10 to-teal-dark/45 opacity-100" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-16 md:mt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-coral/25 border border-coral/30 backdrop-blur-md text-coral-light font-mono text-xs uppercase tracking-[0.25em] mb-6 shadow-sm">
            <Compass size={12} className="animate-spin-slow" />
            Casablanca &bull; Thailand &bull; Malaysia
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl md:text-9xl text-white font-extrabold leading-none italic mb-6 drop-shadow-2xl text-shadow-md select-none tracking-tight">
            Andaman <span className="pl-2 pr-4 text-coral inline-block font-sans not-italic font-light hover:translate-x-3 transition-transform duration-500">&rarr;</span> <br className="md:hidden" />Lumpur
          </h1>

          <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 backdrop-blur-md rounded-full px-5 py-2 text-white font-sans text-base md:text-lg font-light mb-12 drop-shadow-sm">
            <Calendar size={16} className="text-coral" />
            28 Jun &nbsp;&mdash;&nbsp; 12 Jul 2026
            <span className="w-1.5 h-1.5 rounded-full bg-coral animate-ping ml-1" />
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-6 max-w-3xl mx-auto">
            <motion.div 
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl px-6 py-5 text-white text-left min-w-[220px] flex-1 shadow-lg glass-panel"
            >
              <div className="flex items-start justify-between mb-3">
                <p className="font-mono text-xs uppercase tracking-wider text-sand/80">Est. Ground Budget</p>
                <div className="p-1.5 bg-coral/20 rounded-lg text-coral"><DollarSign size={14} /></div>
              </div>
              <p className="font-sans font-bold text-2xl text-white">~$900 – $1,400</p>
              <p className="font-sans text-xs text-sand/70 mt-1">per person on ground</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl px-6 py-5 text-white text-left min-w-[220px] flex-1 shadow-lg glass-panel"
            >
              <div className="flex items-start justify-between mb-3">
                <p className="font-mono text-xs uppercase tracking-wider text-sand/80">Accommodation</p>
                <div className="p-1.5 bg-gold/20 rounded-lg text-gold"><Users size={14} /></div>
              </div>
              <p className="font-sans font-bold text-2xl text-white">$25 – $50 / night</p>
              <p className="font-sans text-xs text-sand/70 mt-1">per room (shared split)</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-teal-dark flex flex-col items-center gap-2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <span className="font-mono text-[10px] uppercase tracking-widest text-teal-medium font-bold opacity-80">Scroll to explore</span>
        <div className="w-[1px] h-10 bg-teal-medium/40" />
      </motion.div>
    </section>
  );
}
