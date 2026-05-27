import { FadeIn } from './FadeIn';
import { AlertOctagon, Star, Sparkles } from 'lucide-react';

export function RealTalk() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="mb-12">
            <h2 className="font-serif text-4xl md:text-5xl text-teal-dark mb-4">Traveler Real Talk</h2>
            <p className="font-sans text-lg text-teal-medium/80 max-w-2xl">
              Cutting through the Instagram filters. What's actually worth your time and money.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8">
          <FadeIn delay={0.1}>
            <div className="h-full p-8 bg-coral/5 border border-coral/20 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <AlertOctagon className="text-coral" size={24} />
                <h3 className="font-serif text-2xl text-teal-dark">Overrated / Skippable</h3>
              </div>
              <ul className="space-y-4">
                <li className="font-sans text-sm text-teal-dark/80 shrink-0">
                  <strong className="text-teal-dark block text-base mb-1">Midday Maya Bay</strong>
                  Absolutely stunning geography ruined by hundreds of speedboats and thousands of tourists elbowing for photos. If you don't go at 6:30 AM, temper expectations.
                </li>
                <li className="font-sans text-sm text-teal-dark/80">
                  <strong className="text-teal-dark block text-base mb-1">Patong's Beach Sand</strong>
                  Go for Bangla Road nightlife at 11 PM. Don't go for the beach itself—it's crowded and the water is muddy compared to Kata, Karon, or Nai Harn.
                </li>
                <li className="font-sans text-sm text-teal-dark/80">
                  <strong className="text-teal-dark block text-base mb-1">James Bond Island (Koh Tapu)</strong>
                  You will wait in a long line on a tiny, crowded concrete wedge just to take a photo of the rock, then leave 20 mins later. 
                </li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="h-full p-8 bg-sea-green/5 border border-sea-green/20 rounded-2xl">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="text-sea-green" size={24} />
                <h3 className="font-serif text-2xl text-teal-dark">Worth It / Gems</h3>
              </div>
              <ul className="space-y-4">
                <li className="font-sans text-sm text-teal-dark/80">
                  <strong className="text-teal-dark block text-base mb-1">Sunrise Phi Phi Viewpoint</strong>
                  Yes, it's a sweaty hike. But watching the light hit that double-bay is what you traveled halfway across the globe for.
                </li>
                <li className="font-sans text-sm text-teal-dark/80">
                  <strong className="text-teal-dark block text-base mb-1">Sea-canoeing in Phang Nga</strong>
                  Paddling quietly through the limestone caves (Hongs) is magical and completely accessible regardless of fitness level.
                </li>
                <li className="font-sans text-sm text-teal-dark/80">
                  <strong className="text-teal-dark block text-base mb-1">Ya Nui & Laem Singh Beaches</strong>
                  Tucked away coves that lack the massive infrastructure of the big beaches. Peak tropical vibes.
                </li>
              </ul>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.3}>
          <div className="mt-8 p-6 bg-sand border border-sand-dark rounded-xl flex items-start gap-4">
            <Star className="text-gold shrink-0 mt-1" size={20} />
            <div>
              <h4 className="font-serif text-xl text-teal-dark mb-2">Note on The Full Moon Party</h4>
              <p className="text-sm font-sans text-teal-dark/80">
                The actual Full Moon Party is on <strong>Koh Phangan</strong>, which is on the opposite (Gulf) coast and requires a flight or long bus/ferry journey. 2026 dates surrounding this trip are 29 Jun and 31 Jul. They do not line up well with your fixed flights. 
                <br/><br/>
                <strong className="text-teal-dark">The Solution:</strong> Your overnight on Koh Phi Phi and the Loh Dalum Bay beach party is the built-in, logistics-friendly substitute for that massive neon bucket-party vibe.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
