import { FadeIn } from './FadeIn';
import { AlertOctagon, Star, Sparkles, XCircle, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export function RealTalk() {
  return (
    <section className="py-32 px-6 md:px-12 bg-white">
      <div className="max-w-5xl mx-auto space-y-16">
        <FadeIn>
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-coral/10 text-coral font-mono text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full font-bold">
              <Star size={12} className="text-gold fill-gold" /> Filter-Free
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-teal-dark font-black tracking-tight">
              Traveler Real Talk
            </h2>
            <p className="font-sans text-lg text-teal-medium/80 max-w-2xl font-normal leading-relaxed">
              Cutting through the Instagram filters. What is actually worth your time, sweat, and money on the ground.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8">
          <FadeIn delay={0.1}>
            <motion.div 
              whileHover={{ y: -4 }}
              className="h-full p-8 bg-coral/5 border border-coral/25 rounded-3xl space-y-6 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex items-center gap-3 pb-4 border-b border-coral/25">
                <div className="p-2.5 bg-coral text-white rounded-xl shadow-sm">
                  <AlertOctagon size={20} />
                </div>
                <h3 className="font-serif text-2xl text-teal-dark font-black tracking-tight">Overrated / Skippable</h3>
              </div>
              <ul className="space-y-5">
                <li className="font-sans text-sm text-teal-dark/80 leading-relaxed font-normal flex gap-3">
                  <XCircle size={16} className="text-coral shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-teal-dark block text-base font-bold mb-1">Midday Maya Bay</strong>
                    Absolutely stunning geography completely ruined by hundreds of roaring speedboats and thousands of tourists elbowing for photos. If you do not go at 6:30 AM, temper your expectations.
                  </div>
                </li>
                <li className="font-sans text-sm text-teal-dark/80 leading-relaxed font-normal flex gap-3">
                  <XCircle size={16} className="text-coral shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-teal-dark block text-base font-bold mb-1">Patong's Beach Sand</strong>
                    Go for Bangla Road nightlife at 11 PM. Do not go for the beach itself—it is crowded, over-commercialized, and the water is muddy compared to Kata, Karon, or Nai Harn.
                  </div>
                </li>
                <li className="font-sans text-sm text-teal-dark/80 leading-relaxed font-normal flex gap-3">
                  <XCircle size={16} className="text-coral shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-teal-dark block text-base font-bold mb-1">James Bond Island (Koh Tapu)</strong>
                    You will wait in a long queue on a tiny, crowded concrete wedge just to snap a photo of the famous rock, then leave 20 mins later. The canoeing tours around the bay are far superior.
                  </div>
                </li>
              </ul>
            </motion.div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <motion.div 
              whileHover={{ y: -4 }}
              className="h-full p-8 bg-sea-green/5 border border-sea-green/25 rounded-3xl space-y-6 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex items-center gap-3 pb-4 border-b border-sea-green/25">
                <div className="p-2.5 bg-sea-green text-white rounded-xl shadow-sm">
                  <Sparkles size={20} />
                </div>
                <h3 className="font-serif text-2xl text-teal-dark font-black tracking-tight">Worth It / Local Gems</h3>
              </div>
              <ul className="space-y-5">
                <li className="font-sans text-sm text-teal-dark/80 leading-relaxed font-normal flex gap-3">
                  <CheckCircle2 size={16} className="text-sea-green shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-teal-dark block text-base font-bold mb-1">Sunrise Phi Phi Viewpoint</strong>
                    Yes, it is a steep, sweaty hike. But watching the morning light hit that perfect double-bay is what you traveled halfway across the globe for.
                  </div>
                </li>
                <li className="font-sans text-sm text-teal-dark/80 leading-relaxed font-normal flex gap-3">
                  <CheckCircle2 size={16} className="text-sea-green shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-teal-dark block text-base font-bold mb-1">Sea-canoeing in Phang Nga</strong>
                    Paddling quietly through the limestone caves (Hongs) is magical, quiet, and completely accessible regardless of fitness level.
                  </div>
                </li>
                <li className="font-sans text-sm text-teal-dark/80 leading-relaxed font-normal flex gap-3">
                  <CheckCircle2 size={16} className="text-sea-green shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-teal-dark block text-base font-bold mb-1">Ya Nui & Laem Singh Beaches</strong>
                    Tucked away, secluded coves that lack the massive commercial infrastructure of the big beaches. Peak tropical paradise vibes.
                  </div>
                </li>
              </ul>
            </motion.div>
          </FadeIn>
        </div>

        <FadeIn delay={0.3}>
          <div className="bg-sand border border-sand-dark/65 rounded-3xl p-6 md:p-8 flex flex-col sm:flex-row items-start gap-5 relative overflow-hidden glass-panel shadow-sm">
            <div className="p-3 bg-white border border-sand-dark/40 text-gold rounded-2xl shrink-0 shadow-xs">
              <Star size={24} className="fill-gold" />
            </div>
            <div className="space-y-2">
              <h4 className="font-serif text-2xl text-teal-dark font-black tracking-tight">Note on The Full Moon Party</h4>
              <p className="text-sm font-sans text-teal-dark/80 leading-relaxed font-normal">
                The actual Full Moon Party is on <strong>Koh Phangan</strong>, which is on the opposite (Gulf) coast and requires a flight or long bus/ferry journey. 2026 dates surrounding this trip are 29 Jun and 31 Jul. They do not line up well with your fixed flights. 
                <br/><br/>
                <strong className="text-teal-dark font-bold">The Solution:</strong> Your overnight on Koh Phi Phi and the Loh Dalum Bay beach party is the built-in, logistics-friendly substitute for that massive neon bucket-party vibe.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
