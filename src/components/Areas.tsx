import { FadeIn } from './FadeIn';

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
      name: "Koh Phi Phi (Tonsai/Loh Dalum)", 
      verdict: "MANDATORY OVERNIGHT", 
      desc: "No cars, massive backpacker party energy on the sand, unparalleled karst scenery.",
      bars: { beach: 80, nightlife: 95, quiet: 10 },
      color: "bg-sea-green"
    }
  ];

  return (
    <section id="areas" className="py-24 px-4 bg-sand">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-teal-dark mb-4">Where to Stay</h2>
            <p className="font-sans text-lg text-teal-medium/80 max-w-2xl mx-auto">
              Phuket is massive (an hour drive tip-to-tip). Your base defines your trip. Here is the traveler consensus.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map((area, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="bg-white rounded-2xl p-6 h-full flex flex-col shadow-sm border border-sand-dark">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-serif text-2xl text-teal-dark font-medium leading-tight">{area.name}</h3>
                  <span className={`text-[10px] uppercase font-mono px-2 py-1 select-none rounded font-bold tracking-wider ${
                    area.verdict.includes('PICK') || area.verdict.includes('MANDATORY') ? 'bg-sea-green/10 text-sea-green' : 
                    area.verdict.includes('SKIP') ? 'bg-coral/10 text-coral' : 'bg-gold/10 text-gold-dark'
                  }`}>
                    {area.verdict}
                  </span>
                </div>
                
                <p className="text-sm font-sans text-teal-dark/70 mb-6 flex-grow">{area.desc}</p>
                
                <div className="space-y-3 mt-auto">
                  <div className="flex items-center text-xs font-mono text-teal-dark/60">
                    <span className="w-20">Beach</span>
                    <div className="flex-grow h-1.5 bg-sand rounded-full ml-2 overflow-hidden">
                      <div className={`h-full ${area.color} rounded-full`} style={{ width: `${area.bars.beach}%` }}></div>
                    </div>
                  </div>
                  <div className="flex items-center text-xs font-mono text-teal-dark/60">
                    <span className="w-20">Nightlife</span>
                    <div className="flex-grow h-1.5 bg-sand rounded-full ml-2 overflow-hidden">
                      <div className={`h-full ${area.color} rounded-full`} style={{ width: `${area.bars.nightlife}%` }}></div>
                    </div>
                  </div>
                  <div className="flex items-center text-xs font-mono text-teal-dark/60">
                    <span className="w-20">Quiet</span>
                    <div className="flex-grow h-1.5 bg-sand rounded-full ml-2 overflow-hidden">
                      <div className={`h-full ${area.color} rounded-full`} style={{ width: `${area.bars.quiet}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
