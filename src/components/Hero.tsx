import { motion } from 'motion/react';

export function Hero() {
  return (
    <section className="relative w-full h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=2678&auto=format&fit=crop" 
          alt="Tropical island in Thailand" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-teal-dark/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-sand via-transparent to-transparent opacity-90" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <p className="font-mono text-sand uppercase tracking-[0.2em] mb-4 text-sm md:text-base text-shadow-sm">
            14 Days &bull; 2 Friends &bull; Thailand & Malaysia
          </p>
          <h1 className="font-serif text-5xl md:text-8xl text-sand font-black leading-none italic mb-6 drop-shadow-lg">
            Andaman <span className="pl-4 text-coral">&rarr;</span> <br className="md:hidden" />Lumpur
          </h1>
          <p className="font-sans text-xl md:text-3xl text-sand/90 font-light mb-10 max-w-2xl mx-auto drop-shadow-md">
            28 Jun &nbsp;&mdash;&nbsp; 12 Jul 2026
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
            <div className="bg-sand/10 backdrop-blur-md border border-sand/20 rounded-xl px-6 py-4 text-sand text-left min-w-[200px]">
              <p className="font-mono text-xs uppercase tracking-wider text-sand/70 mb-1">Budget Setup</p>
              <p className="font-sans font-medium text-lg">~$900 – $1,400</p>
              <p className="font-sans text-sm text-sand/80">per person on ground</p>
            </div>
            <div className="bg-sand/10 backdrop-blur-md border border-sand/20 rounded-xl px-6 py-4 text-sand text-left min-w-[200px]">
              <p className="font-mono text-xs uppercase tracking-wider text-sand/70 mb-1">Accommodation</p>
              <p className="font-sans font-medium text-lg">$25 – $50 / night</p>
              <p className="font-sans text-sm text-sand/80">per room, shared</p>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-teal-dark flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <span className="font-mono text-xs uppercase tracking-widest text-teal-dark/60 font-semibold">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-teal-dark/30" />
      </motion.div>
    </section>
  );
}
