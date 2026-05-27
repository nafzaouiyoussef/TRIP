import { FadeIn } from './FadeIn';
import { Car, Ship, Train, Bike } from 'lucide-react';

export function Logistics() {
  return (
    <section id="logistics" className="py-24 px-4 bg-teal-dark text-sand relative overflow-hidden">
      {/* Background graphic */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-teal-medium/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <FadeIn>
          <h2 className="font-serif text-4xl md:text-5xl mb-12 text-center text-white">Movement & Logistics</h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          <FadeIn delay={0.1} className="space-y-8">
            <div>
              <h3 className="font-serif text-2xl text-gold mb-6 flex items-center gap-3">
                <Car size={24} /> Transport on the Ground
              </h3>
              <div className="space-y-4">
                <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
                  <h4 className="font-sans font-medium text-white mb-2">Apps over Taxis</h4>
                  <p className="text-sand/70 text-sm">Download <strong className="text-sand">Grab</strong> and <strong className="text-sand">Bolt</strong> (often cheaper in Phuket). Never negotiate with street tuk-tuks if you are on a budget. Use the apps for fair, fixed pricing.</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
                  <h4 className="font-sans font-medium text-white flex items-center gap-2 mb-2">
                    <Train size={16} /> KLIA Ekspres
                  </h4>
                  <p className="text-sand/70 text-sm">For your early departure on Jul 11, take the KLIA Ekspres train from KL Sentral or a pre-booked Grab. It takes ~35 mins and costs ~RM55 ($12).</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
                  <h4 className="font-sans font-medium text-white flex items-center gap-2 mb-2">
                    <Bike size={16} /> Scooters (Warning)
                  </h4>
                  <p className="text-sand/70 text-sm">Renting in Phuket is $5-10/day, but the roads are steep and dangerous, especially in the rain. Only do this if you have an international motorcycle license and experience.</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="space-y-8">
            <div>
              <h3 className="font-serif text-2xl text-coral mb-6 flex items-center gap-3">
                <Ship size={24} /> The Island Strategy
              </h3>
              
              <div className="bg-coral/10 border border-coral/20 p-6 rounded-2xl relative">
                <div className="absolute top-0 right-0 w-16 h-16 bg-coral/20 rounded-bl-full rounded-tr-2xl" />
                <h4 className="font-serif text-xl text-white mb-3">The "Leave Your Bag" Move</h4>
                <p className="text-sand/80 text-sm leading-relaxed mb-4">
                  Do not drag a 20kg suitcase on and off ferries to Koh Phi Phi for a single night. 
                  <strong className="text-white block mt-2">The Hack:</strong>
                  Ask your Phuket hotel to store your main luggage in their secure room (usually free or ~$2). 
                </p>
                <ul className="space-y-2 text-sm text-sand/80 font-medium">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-coral rounded-full"></div> Travel to Phi Phi with a Daypack only.</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-coral rounded-full"></div> Bring a Dry Bag for the boat tours.</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-coral rounded-full"></div> Use local laundry (1kg = $1.50, ready next day).</li>
                </ul>
              </div>

              <div className="mt-6 p-5 border border-white/10 rounded-xl">
                <h4 className="font-sans font-medium text-white mb-2">Phi Phi Ferries</h4>
                <p className="text-sand/70 text-sm">Ferries leave Phuket from Rassada Pier. Book online a few days ahead (~$15-20). The speedboat takes 1h, large ferry takes 2h.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
