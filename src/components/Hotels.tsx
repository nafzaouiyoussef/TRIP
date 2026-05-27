import { FadeIn } from './FadeIn';
import { Home } from 'lucide-react';

export function Hotels() {
  const regions = [
    {
      name: "Phuket (Kata/Karon focus)",
      note: "Green Season rates shown. Expect huge discounts on luxury.",
      hotels: [
        { type: "BUDGET PICK", name: "Karon Sino House", price: "$28", split: "$14", tag: "RECOMMENDED", color: "border-coral", bg: "bg-coral/5" },
        { type: "STRETCH", name: "OZO Phuket (Kata)", price: "$55", split: "$27", color: "border-sand-dark", bg: "bg-white" },
        { type: "SPLURGE", name: "Katathani Resort", price: "$90", split: "$45", color: "border-sand-dark", bg: "bg-white" }
      ]
    },
    {
      name: "Koh Phi Phi (Tonsai/Loh Dalum)",
      note: "You're only here one night to see the karsts and party. Book central.",
      hotels: [
        { type: "BUDGET PICK", name: "Phi Phi Sand Sea View", price: "$35", split: "$17.50", tag: "RECOMMENDED", color: "border-coral", bg: "bg-coral/5" },
        { type: "STRETCH", name: "PP Charlie Beach Resort", price: "$65", split: "$32.50", color: "border-sand-dark", bg: "bg-white" },
        { type: "SPLURGE", name: "Phi Phi Cliff Beach", price: "$110", split: "$55", color: "border-sand-dark", bg: "bg-white" }
      ]
    },
    {
      name: "Kuala Lumpur (Bukit Bintang)",
      note: "Bukit Bintang is the heart. Walk to Pavilion and Jalan Alor.",
      hotels: [
        { type: "BUDGET PICK", name: "Gold3 Boutique Hotel", price: "$32", split: "$16", tag: "RECOMMENDED", color: "border-coral", bg: "bg-coral/5" },
        { type: "STRETCH", name: "CitizenM KL Bukit Bintang", price: "$60", split: "$30", color: "border-sand-dark", bg: "bg-white" },
        { type: "SPLURGE", name: "WOLO Kuala Lumpur", price: "$85", split: "$42.50", color: "border-sand-dark", bg: "bg-white" }
      ]
    }
  ];

  return (
    <section id="hotels" className="py-24 px-4 bg-white relative">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="mb-16 flex flex-col items-center">
            <div className="p-3 bg-sand rounded-xl mb-6">
              <Home size={32} className="text-teal-dark" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-teal-dark mb-4 text-center">Hotel Strategy</h2>
            <p className="font-sans text-lg text-teal-medium/80 max-w-2xl text-center">
              Targeting £20-40 (~$25-50) <span className="font-semibold text-teal-dark">per room</span>, dividing the cost between 2 friends.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-8">
          {regions.map((region, rIdx) => (
            <div key={rIdx} className="space-y-6">
              <FadeIn delay={rIdx * 0.1}>
                <h3 className="font-serif text-3xl text-teal-dark mb-1">{region.name}</h3>
                <p className="font-sans text-sm text-teal-medium/70 italic mb-6">{region.note}</p>
                
                <div className="flex flex-col gap-4">
                  {region.hotels.map((hotel, hIdx) => (
                    <div key={hIdx} className={`rounded-xl border ${hotel.color} ${hotel.bg} p-5 relative overflow-hidden group`}>
                      {hotel.tag && (
                         <div className="absolute top-0 right-0 bg-coral text-white text-[9px] font-mono uppercase font-bold px-3 py-1 rounded-bl-lg">
                           {hotel.tag}
                         </div>
                      )}
                      <p className="font-mono text-xs uppercase text-teal-dark/50 tracking-wider mb-2">{hotel.type}</p>
                      <h4 className="font-serif text-xl text-teal-dark mb-3">{hotel.name}</h4>
                      
                      <div className="flex items-end justify-between border-t border-teal-dark/10 pt-3">
                        <div>
                          <span className="block text-xl font-medium text-teal-dark">{hotel.price}</span>
                          <span className="text-xs font-sans text-teal-dark/60">Total per night</span>
                        </div>
                        <div className="text-right">
                          <span className="block text-lg font-medium text-coral">{hotel.split}</span>
                          <span className="text-xs font-sans text-coral/80">Per person / night</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
