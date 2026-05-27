import { useState } from 'react';
import { FadeIn } from './FadeIn';
import { Home, Bed, Sparkles, Check, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Hotels() {
  const [activeRegionIdx, setActiveRegionIdx] = useState(0);

  const regions = [
    {
      name: "Phuket Base",
      area: "Kata/Karon focus",
      note: "Green Season rates shown. Expect huge discounts on luxury.",
      hotels: [
        { type: "BUDGET PICK", name: "Karon Sino House", price: "$28", split: "$14", tag: "RECOMMENDED", color: "border-coral", bg: "bg-coral/5" },
        { type: "STRETCH", name: "OZO Phuket (Kata)", price: "$55", split: "$27", color: "border-sand-dark", bg: "bg-white" },
        { type: "SPLURGE", name: "Katathani Resort", price: "$90", split: "$45", color: "border-sand-dark", bg: "bg-white" }
      ]
    },
    {
      name: "Koh Phi Phi",
      area: "Tonsai/Loh Dalum",
      note: "You're only here one night to see the karsts and party. Book central.",
      hotels: [
        { type: "BUDGET PICK", name: "Phi Phi Sand Sea View", price: "$35", split: "$17.50", tag: "RECOMMENDED", color: "border-coral", bg: "bg-coral/5" },
        { type: "STRETCH", name: "PP Charlie Beach Resort", price: "$65", split: "$32.50", color: "border-sand-dark", bg: "bg-white" },
        { type: "SPLURGE", name: "Phi Phi Cliff Beach", price: "$110", split: "$55", color: "border-sand-dark", bg: "bg-white" }
      ]
    },
    {
      name: "Kuala Lumpur",
      area: "Bukit Bintang",
      note: "Bukit Bintang is the heart. Walk to Pavilion and Jalan Alor.",
      hotels: [
        { type: "BUDGET PICK", name: "Gold3 Boutique Hotel", price: "$32", split: "$16", tag: "RECOMMENDED", color: "border-coral", bg: "bg-coral/5" },
        { type: "STRETCH", name: "CitizenM KL Bukit Bintang", price: "$60", split: "$30", color: "border-sand-dark", bg: "bg-white" },
        { type: "SPLURGE", name: "WOLO Kuala Lumpur", price: "$85", split: "$42.50", color: "border-sand-dark", bg: "bg-white" }
      ]
    }
  ];

  return (
    <section id="hotels" className="py-32 px-6 md:px-12 bg-sand/35 relative">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="mb-12 flex flex-col items-center space-y-4">
            <div className="p-3.5 bg-teal-medium/10 text-teal-dark rounded-2xl">
              <Home size={32} />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-teal-dark font-black text-center tracking-tight">
              Hotel Strategy
            </h2>
            <p className="font-sans text-lg text-teal-medium/80 max-w-2xl text-center font-normal leading-relaxed">
              Targeting £20-40 (~$25-50) <span className="font-semibold text-teal-dark border-b border-coral/30">per room</span>, dividing the cost between 2 friends.
            </p>
          </div>
        </FadeIn>

        {/* Region selector tabs */}
        <div className="flex justify-center mb-12 bg-sand/65 border border-sand-dark/60 p-1.5 rounded-2xl max-w-lg mx-auto shadow-sm">
          {regions.map((region, idx) => (
            <button
              key={idx}
              onClick={() => setActiveRegionIdx(idx)}
              className={`flex-1 px-4 py-2.5 rounded-xl font-sans text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                activeRegionIdx === idx 
                  ? 'bg-teal-dark text-white shadow-sm' 
                  : 'text-teal-dark/60 hover:text-teal-dark'
              }`}
            >
              {region.name}
            </button>
          ))}
        </div>

        {/* Selected Region Hotels */}
        <div className="min-h-[350px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRegionIdx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="text-center md:text-left bg-white/40 border border-sand-dark/40 rounded-2xl p-5 md:px-7 flex flex-col sm:flex-row items-center gap-4 glass-panel max-w-3xl mx-auto">
                <div className="p-2 bg-coral/10 text-coral rounded-lg shrink-0">
                  <Info size={18} />
                </div>
                <div className="text-sm font-sans text-teal-dark/75 leading-relaxed font-normal">
                  <span className="font-bold text-teal-dark">{regions[activeRegionIdx].name} ({regions[activeRegionIdx].area}): </span> 
                  {regions[activeRegionIdx].note}
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {regions[activeRegionIdx].hotels.map((hotel, hIdx) => {
                  const isRecommended = hotel.tag === 'RECOMMENDED';
                  return (
                    <motion.div 
                      whileHover={{ y: -5, scale: 1.01 }}
                      key={hIdx} 
                      className={`rounded-2xl border-2 p-6 relative overflow-hidden flex flex-col justify-between group shadow-sm bg-white/80 cursor-pointer ${
                        isRecommended ? 'border-coral bg-coral-light/20' : 'border-sand-dark/40'
                      }`}
                    >
                      {isRecommended && (
                         <div className="absolute top-0 right-0 bg-coral text-white text-[8px] font-mono uppercase font-black px-3 py-1.5 rounded-bl-xl tracking-wider flex items-center gap-1 shadow-sm">
                           <Sparkles size={8} /> {hotel.tag}
                         </div>
                      )}
                      
                      <div>
                        <p className={`font-mono text-[9px] uppercase tracking-wider font-bold mb-3 ${isRecommended ? 'text-coral' : 'text-teal-dark/50'}`}>
                          {hotel.type}
                        </p>
                        <h4 className="font-serif text-2xl text-teal-dark font-black tracking-tight leading-tight mb-6 group-hover:text-coral transition-colors">
                          {hotel.name}
                        </h4>
                      </div>
                      
                      <div className="flex items-end justify-between border-t border-sand-dark/50 pt-5 mt-auto">
                        <div className="space-y-0.5">
                          <span className="block text-xl font-black text-teal-dark">{hotel.price}</span>
                          <span className="block text-[10px] font-mono uppercase text-teal-dark/50 font-bold">Per Room</span>
                        </div>
                        <div className="text-right space-y-0.5">
                          <span className="block text-2xl font-black text-coral">{hotel.split}</span>
                          <span className="block text-[10px] font-mono uppercase text-coral/80 font-bold">Split Cost</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
