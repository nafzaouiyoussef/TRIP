import { FadeIn } from './FadeIn';
import { motion } from 'motion/react';
import { Map, Star, AlertCircle, Compass } from 'lucide-react';

export function Areas() {
  const areas = [
    { 
      name: "Kata / Karon", 
      verdict: "PICK", 
      desc: "The recommended base. Long, beautiful beaches, plenty of restaurants, busy but not chaotic. Good balance of chill and activities.",
      bars: { beach: 90, nightlife: 60, quiet: 50 },
      color: "bg-sea-green"
    },
    { 
      name: "Patong", 
      verdict: "SKIP (unless purely partying)", 
      desc: "The epicenter of nightlife and Bangla Road. The beach is mediocre, extremely crowded, and aggressive.",
      bars: { beach: 30, nightlife: 100, quiet: 0 },
      color: "bg-coral"
    },
    { 
      name: "Bang Tao / Surin", 
      verdict: "MAYBE", 
      desc: "High-end, luxury resorts and expensive beach clubs. Beautiful, but tough on a $25-50/night budget.",
      bars: { beach: 85, nightlife: 40, quiet: 70 },
      color: "bg-gold"
    },
    { 
      name: "Nai Harn", 
      verdict: "PICK (for chill)", 
      desc: "Deep south. Stunning beach, very relaxed, expat vibe. Downside: far from northern excursion pick-ups.",
      bars: { beach: 95, nightlife: 20, quiet: 85 },
      color: "bg-sea-green"
    },
    { 
      name: "Phuket Old Town", 
      verdict: "DAY TRIP", 
      desc: "Great culture, food, and architecture, but no beach. Awesome for a half-day, but don't base here.",
      bars: { beach: 0, nightlife: 50, quiet: 40 },
      color: "bg-teal-medium"
    },
    { 
      name: "Koh Phi Phi", 
      verdict: "MANDATORY OVERNIGHT", 
      desc: "No cars, massive backpacker party energy on the sand, unparalleled karst scenery.",
      bars: { beach: 80, nightlife: 95, quiet: 10 },
      color: "bg-sea-green"
    }
  ];

  return (
    <section id="areas" className="py-32 px-6 md:px-12 bg-sand">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-20 space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-teal-medium/10 text-teal-dark font-mono text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full font-bold">
              <Map size={12} /> Regional Explorer
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-teal-dark font-black tracking-tight leading-tight">
              Where to Stay
            </h2>
            <p className="font-sans text-lg text-teal-medium/80 max-w-2xl mx-auto font-normal leading-relaxed">
              Phuket is massive (an hour drive tip-to-tip). Your base defines your trip. Here is the traveler consensus.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map((area, idx) => {
            const isPick = area.verdict.includes('PICK') || area.verdict.includes('MANDATORY');
            const isSkip = area.verdict.includes('SKIP');

            return (
              <FadeIn key={idx} delay={idx * 0.08}>
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-3xl p-7 h-full flex flex-col justify-between shadow-sm border border-sand-dark/40 hover:shadow-md transition-all duration-300 relative overflow-hidden group cursor-pointer"
                >
                  <div>
                    <div className="flex justify-between items-start gap-4 mb-5">
                      <h3 className="font-serif text-2xl text-teal-dark font-black leading-none group-hover:text-coral transition-colors duration-300">
                        {area.name}
                      </h3>
                      <span className={`text-[9px] uppercase font-mono px-2.5 py-1 rounded-lg border font-black tracking-wider select-none shrink-0 ${
                        isPick ? 'bg-sea-green/10 text-sea-green border-sea-green/20' : 
                        isSkip ? 'bg-coral/10 text-coral border-coral/20' : 'bg-gold/10 text-gold-dark border-gold/20'
                      }`}>
                        {area.verdict}
                      </span>
                    </div>
                    
                    <p className="text-sm font-sans text-teal-dark/75 leading-relaxed font-normal mb-8">
                      {area.desc}
                    </p>
                  </div>
                  
                  <div className="space-y-4 pt-4 border-t border-sand-dark/40 mt-auto">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-teal-dark/50">
                        <span>Beach Rating</span>
                        <span>{area.bars.beach}%</span>
                      </div>
                      <div className="h-2 bg-sand rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${area.bars.beach}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                          className={`h-full ${area.color} rounded-full`}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-teal-dark/50">
                        <span>Nightlife</span>
                        <span>{area.bars.nightlife}%</span>
                      </div>
                      <div className="h-2 bg-sand rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${area.bars.nightlife}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                          className={`h-full ${area.color} rounded-full`}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-teal-dark/50">
                        <span>Quiet & Calm</span>
                        <span>{area.bars.quiet}%</span>
                      </div>
                      <div className="h-2 bg-sand rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${area.bars.quiet}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                          className={`h-full ${area.color} rounded-full`}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
