import { FadeIn } from './FadeIn';

export function Budget() {
  return (
    <section id="budget" className="py-24 px-4 bg-sand border-b border-sand-dark">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-teal-dark mb-4">Ground Budget</h2>
            <p className="font-sans text-lg text-teal-medium/80 max-w-xl mx-auto">
              Estimated costs <strong className="text-teal-dark">PER PERSON</strong> for 14 days, assuming you split room costs. Excludes international flights.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          <FadeIn delay={0.1}>
            <div className="bg-white rounded-2xl p-8 border border-sand-dark text-center h-full flex flex-col">
              <h3 className="font-mono text-sm uppercase tracking-widest text-teal-medium/60 mb-2">The Lean Run</h3>
              <div className="text-4xl font-serif text-teal-dark mb-6">~$900</div>
              <ul className="text-sm font-sans text-teal-dark/70 space-y-3 text-left mb-8 flex-grow">
                <li className="border-b border-sand-dark pb-2"><strong>$180</strong> — Basic AC Rooms (split)</li>
                <li className="border-b border-sand-dark pb-2"><strong>$280</strong> — Street food & local cafes</li>
                <li className="border-b border-sand-dark pb-2"><strong>$150</strong> — Grab/Bolt, ferrys</li>
                <li className="pb-2"><strong>$290</strong> — Group island boat tours, cheap beers</li>
              </ul>
              <p className="text-xs text-teal-medium/60 italic mt-auto">Strict budget, mostly street food, haggling.</p>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="bg-teal-dark rounded-2xl p-8 border-2 border-coral text-center h-full flex flex-col relative scale-[1.03] shadow-xl z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-coral text-white text-[10px] font-mono uppercase font-bold px-4 py-1.5 rounded-full">
                Realistic Target
              </div>
              <h3 className="font-mono text-sm uppercase tracking-widest text-sand/60 mb-2 mt-2">The Balanced Mix</h3>
              <div className="text-5xl font-serif text-sand mb-6">~$1,150</div>
              <ul className="text-sm font-sans text-sand/80 space-y-3 text-left mb-8 flex-grow">
                <li className="border-b border-white/10 pb-2"><strong className="text-white">$280</strong> — Nice 3* Boutique Hotels (split)</li>
                <li className="border-b border-white/10 pb-2"><strong className="text-white">$350</strong> — Mix of street food & nice dinners</li>
                <li className="border-b border-white/10 pb-2"><strong className="text-white">$170</strong> — Grab/Bolt, ferrys without stress</li>
                <li className="pb-2"><strong className="text-white">$350</strong> — Better boat tours, cocktails, entry fees</li>
              </ul>
              <p className="text-xs text-sand/60 italic mt-auto">Sleep comfortably, eat well, don't sweat taxis.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="bg-white rounded-2xl p-8 border border-sand-dark text-center h-full flex flex-col">
              <h3 className="font-mono text-sm uppercase tracking-widest text-teal-medium/60 mb-2">The Plush Trip</h3>
              <div className="text-4xl font-serif text-teal-dark mb-6">~$1,400+</div>
              <ul className="text-sm font-sans text-teal-dark/70 space-y-3 text-left mb-8 flex-grow">
                <li className="border-b border-sand-dark pb-2"><strong>$450</strong> — 4* Resorts with pools (split)</li>
                <li className="border-b border-sand-dark pb-2"><strong>$450</strong> — Restaurants, beach clubs, Western food</li>
                <li className="border-b border-sand-dark pb-2"><strong>$200</strong> — Private transfers, fast ferries</li>
                <li className="pb-2"><strong>$300</strong> — Semi-private boat charters, spa days</li>
              </ul>
              <p className="text-xs text-teal-medium/60 italic mt-auto">Resort living, beach club covers, private drivers.</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
