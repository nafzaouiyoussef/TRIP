import { Plane } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-teal-dark py-16 px-4 text-center border-t border-white/10 relative overflow-hidden">
      {/* Noise texture */}
      <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")'}}></div>
      
      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
        <Plane size={32} className="text-gold mb-6 stroke-1 rotate-45" />
        <h2 className="font-serif text-3xl md:text-4xl text-sand mb-8">Andaman &rarr; Lumpur 2026</h2>
        
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-sand/70 font-mono text-xs uppercase tracking-widest mb-12">
          <div className="flex flex-col items-center">
            <span className="text-white text-xl font-sans font-medium mb-1 drop-shadow">14</span>
            Days Total
          </div>
          <div className="flex flex-col items-center">
            <span className="text-white text-xl font-sans font-medium mb-1 drop-shadow">44h+</span>
            Total Flight Time
          </div>
          <div className="flex flex-col items-center">
            <span className="text-white text-xl font-sans font-medium mb-1 drop-shadow">2</span>
            Countries
          </div>
          <div className="flex flex-col items-center">
            <span className="text-white text-xl font-sans font-medium mb-1 drop-shadow">2</span>
            Friends
          </div>
        </div>
        
        <p className="font-sans text-xs text-sand/40">
          Design & itinerary assembled for the Jun 28 - Jul 12 flight block.<br/>
          Book refundable tours in Green Season. Safe travels.
        </p>
      </div>
    </footer>
  );
}
