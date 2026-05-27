import { useState } from 'react';
import { FadeIn } from './FadeIn';
import { motion, AnimatePresence } from 'motion/react';
import { DollarSign, Percent, RefreshCw, Calculator, HelpCircle, Sparkles } from 'lucide-react';

export function Budget() {
  // Slider states
  const [phuketDays, setPhuketDays] = useState(9);
  const [klDays, setKlDays] = useState(5);
  const [people, setPeople] = useState(2);

  // Selections
  const [hotelTier, setHotelTier] = useState<'lean' | 'balanced' | 'plush'>('balanced');
  const [foodTier, setFoodTier] = useState<'lean' | 'balanced' | 'plush'>('balanced');
  const [transportTier, setTransportTier] = useState<'lean' | 'balanced' | 'plush'>('balanced');
  
  // Custom activities counts
  const [islandTours, setIslandTours] = useState(2);
  const [spaDays, setSpaDays] = useState(1);
  const [partyNights, setPartyNights] = useState(1);

  // Tier pricing variables (ground split prices)
  const hotelPrices = { lean: 15, balanced: 28, plush: 48 };
  const foodPrices = { lean: 20, balanced: 30, plush: 45 };
  const transportPrices = { lean: 10, balanced: 15, plush: 25 };

  // Activity prices
  const tourPrice = 35;
  const spaPrice = 25;
  const partyPrice = 20;

  // Calculators
  const totalDays = phuketDays + klDays;
  const hotelCost = hotelPrices[hotelTier] * totalDays;
  const foodCost = foodPrices[foodTier] * totalDays;
  const transportCost = transportPrices[transportTier] * totalDays;
  const activityCost = (islandTours * tourPrice) + (spaDays * spaPrice) + (partyNights * partyPrice);
  
  const grandTotal = hotelCost + foodCost + transportCost + activityCost;
  const perDayAverage = Math.round(grandTotal / totalDays);

  // Percentages for chart breakdown
  const hotelPct = Math.round((hotelCost / grandTotal) * 100) || 0;
  const foodPct = Math.round((foodCost / grandTotal) * 100) || 0;
  const transportPct = Math.round((transportCost / grandTotal) * 100) || 0;
  const activityPct = 100 - hotelPct - foodPct - transportPct; // remaining

  const resetCalculator = () => {
    setPhuketDays(9);
    setKlDays(5);
    setPeople(2);
    setHotelTier('balanced');
    setFoodTier('balanced');
    setTransportTier('balanced');
    setIslandTours(2);
    setSpaDays(1);
    setPartyNights(1);
  };

  return (
    <section id="budget" className="py-32 px-6 bg-sand border-b border-sand-dark/40">
      <div className="max-w-5xl mx-auto space-y-20">
        <FadeIn>
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-teal-medium/10 text-teal-dark font-mono text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full font-bold">
              <DollarSign size={12} /> Ground Finances
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-teal-dark font-black tracking-tight">
              Estimated Ground Budget
            </h2>
            <p className="font-sans text-lg text-teal-medium/80 max-w-2xl mx-auto font-normal leading-relaxed">
              Estimated costs <strong className="text-teal-dark font-extrabold">PER PERSON</strong> assuming a 14-day trip with shared room costs. Excludes international flights.
            </p>
          </div>
        </FadeIn>

        {/* Dynamic Static Cards Comparison */}
        <div className="grid md:grid-cols-3 gap-6">
          <FadeIn delay={0.08}>
            <div className="bg-white rounded-3xl p-8 border border-sand-dark/50 text-center h-full flex flex-col justify-between shadow-sm card-shine hover:shadow-md transition-all duration-300">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-teal-medium/60 font-bold mb-2">The Lean Run</h3>
                <div className="text-4xl font-serif text-teal-dark font-black mb-6">~$900</div>
                <ul className="text-sm font-sans text-teal-dark/75 space-y-3.5 text-left border-t border-sand-dark/45 pt-6">
                  <li className="flex justify-between"><span>AC Rooms (split)</span><strong>$180</strong></li>
                  <li className="flex justify-between"><span>Street Food & Cafe</span><strong>$280</strong></li>
                  <li className="flex justify-between"><span>Grab & Ferrys</span><strong>$150</strong></li>
                  <li className="flex justify-between"><span>Basic Tours & Beers</span><strong>$290</strong></li>
                </ul>
              </div>
              <p className="text-xs text-teal-medium/60 italic border-t border-sand-dark/30 pt-6 mt-8 font-medium">Strict budget, local food stalls, minimal extras.</p>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.16}>
            <div className="bg-teal-dark rounded-3xl p-8 border-2 border-coral text-center h-full flex flex-col justify-between relative scale-[1.03] shadow-xl z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-coral text-white text-[9px] font-mono uppercase font-black px-4 py-1.5 rounded-full tracking-wider shadow-sm flex items-center gap-1">
                <Sparkles size={8} /> Realistic Target
              </div>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-sand/60 font-bold mb-2 mt-2">The Balanced Mix</h3>
                <div className="text-5xl font-serif text-sand font-black mb-6">~$1,150</div>
                <ul className="text-sm font-sans text-sand/80 space-y-3.5 text-left border-t border-white/10 pt-6">
                  <li className="flex justify-between"><span className="text-sand/70">3★ Boutique Hotels (split)</span><strong className="text-white">$280</strong></li>
                  <li className="flex justify-between"><span className="text-sand/70">Mix: Street & Sit-down</span><strong className="text-white">$350</strong></li>
                  <li className="flex justify-between"><span className="text-sand/70">Seamless Grab & Ferry</span><strong className="text-white">$170</strong></li>
                  <li className="flex justify-between"><span className="text-sand/70">Good Island Tours & Drinks</span><strong className="text-white">$350</strong></li>
                </ul>
              </div>
              <p className="text-xs text-sand/60 italic border-t border-white/10 pt-6 mt-8 font-medium">Comfortable accommodation, great dining split, stress-free transit.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.24}>
            <div className="bg-white rounded-3xl p-8 border border-sand-dark/50 text-center h-full flex flex-col justify-between shadow-sm card-shine hover:shadow-md transition-all duration-300">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-teal-medium/60 font-bold mb-2">The Plush Trip</h3>
                <div className="text-4xl font-serif text-teal-dark font-black mb-6">~$1,400+</div>
                <ul className="text-sm font-sans text-teal-dark/75 space-y-3.5 text-left border-t border-sand-dark/45 pt-6">
                  <li className="flex justify-between"><span>4★ Resorts & Pools (split)</span><strong>$450</strong></li>
                  <li className="flex justify-between"><span>Beach Clubs & Fine Dining</span><strong>$450</strong></li>
                  <li className="flex justify-between"><span>Private Transfers & Fast Ferry</span><strong>$200</strong></li>
                  <li className="flex justify-between"><span>Private Charter & Spa Days</span><strong>$300</strong></li>
                </ul>
              </div>
              <p className="text-xs text-teal-medium/60 italic border-t border-sand-dark/30 pt-6 mt-8 font-medium">Resort luxury, private tour packages, fine dining clubs.</p>
            </div>
          </FadeIn>
        </div>

        {/* Fully Interactive Budget Calculator Panel */}
        <FadeIn delay={0.3}>
          <div className="bg-white rounded-3xl border border-sand-dark/50 p-6 md:p-10 shadow-lg relative overflow-hidden">
            <div className="flex flex-col lg:flex-row gap-10 items-stretch">
              
              {/* Sliders and selection options */}
              <div className="flex-1 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-sand-dark/50">
                  <h3 className="font-serif text-2xl text-teal-dark font-black flex items-center gap-2">
                    <Calculator size={20} className="text-coral" /> Interactive Budget Planner
                  </h3>
                  <button 
                    onClick={resetCalculator} 
                    className="flex items-center gap-1 text-[10px] font-mono font-bold text-teal-dark/50 hover:text-coral transition-colors uppercase tracking-wider cursor-pointer"
                  >
                    <RefreshCw size={10} /> Reset
                  </button>
                </div>

                {/* Day configurations sliders */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2 bg-sand/35 border border-sand-dark/40 rounded-2xl p-4">
                    <div className="flex justify-between text-xs font-mono font-bold text-teal-dark/70 uppercase tracking-wider">
                      <span>Phuket Days</span>
                      <span className="text-coral font-bold">{phuketDays} Days</span>
                    </div>
                    <input 
                      type="range" min="1" max="14" 
                      value={phuketDays} 
                      onChange={(e) => setPhuketDays(parseInt(e.target.value))}
                      className="w-full accent-coral cursor-pointer h-1 bg-sand rounded-lg"
                    />
                  </div>

                  <div className="space-y-2 bg-sand/35 border border-sand-dark/40 rounded-2xl p-4">
                    <div className="flex justify-between text-xs font-mono font-bold text-teal-dark/70 uppercase tracking-wider">
                      <span>KL Days</span>
                      <span className="text-coral font-bold">{klDays} Days</span>
                    </div>
                    <input 
                      type="range" min="1" max="14" 
                      value={klDays} 
                      onChange={(e) => setKlDays(parseInt(e.target.value))}
                      className="w-full accent-coral cursor-pointer h-1 bg-sand rounded-lg"
                    />
                  </div>
                </div>

                {/* Tier buttons configurations */}
                <div className="space-y-4">
                  {/* Hotels Tiers selector */}
                  <div className="space-y-2">
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-widest text-teal-dark/50">Accommodation Style</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['lean', 'balanced', 'plush'].map((tier) => (
                        <button
                          key={tier}
                          onClick={() => setHotelTier(tier as any)}
                          className={`py-2 px-3 rounded-xl border text-xs font-bold font-sans tracking-wide capitalize cursor-pointer transition-all ${
                            hotelTier === tier 
                              ? 'bg-teal-dark text-white border-teal-dark shadow-sm' 
                              : 'bg-white text-teal-dark/60 border-sand-dark hover:border-teal-dark/30'
                          }`}
                        >
                          {tier} (${hotelPrices[tier]}/n)
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Food Tiers selector */}
                  <div className="space-y-2">
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-widest text-teal-dark/50">Food & Dining Style</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['lean', 'balanced', 'plush'].map((tier) => (
                        <button
                          key={tier}
                          onClick={() => setFoodTier(tier as any)}
                          className={`py-2 px-3 rounded-xl border text-xs font-bold font-sans tracking-wide capitalize cursor-pointer transition-all ${
                            foodTier === tier 
                              ? 'bg-teal-dark text-white border-teal-dark shadow-sm' 
                              : 'bg-white text-teal-dark/60 border-sand-dark hover:border-teal-dark/30'
                          }`}
                        >
                          {tier} (${foodPrices[tier]}/d)
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Transit Tiers selector */}
                  <div className="space-y-2">
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-widest text-teal-dark/50">Transit Preference</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['lean', 'balanced', 'plush'].map((tier) => (
                        <button
                          key={tier}
                          onClick={() => setTransportTier(tier as any)}
                          className={`py-2 px-3 rounded-xl border text-xs font-bold font-sans tracking-wide capitalize cursor-pointer transition-all ${
                            transportTier === tier 
                              ? 'bg-teal-dark text-white border-teal-dark shadow-sm' 
                              : 'bg-white text-teal-dark/60 border-sand-dark hover:border-teal-dark/30'
                          }`}
                        >
                          {tier} (${transportPrices[tier]}/d)
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Extra Activity Counters */}
                <div className="space-y-2">
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-widest text-teal-dark/50">Extra Excursions & Activities</label>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-sand/30 border border-sand-dark/40 rounded-2xl p-3 flex flex-col justify-between items-center text-center">
                      <span className="font-sans text-[10px] text-teal-dark/70 font-semibold mb-1">Island Tours (${tourPrice})</span>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setIslandTours(Math.max(0, islandTours - 1))}
                          className="w-6 h-6 rounded-lg bg-white border border-sand-dark text-xs font-bold font-mono hover:bg-sand cursor-pointer"
                        >-</button>
                        <span className="font-mono text-sm font-bold text-teal-dark">{islandTours}</span>
                        <button 
                          onClick={() => setIslandTours(islandTours + 1)}
                          className="w-6 h-6 rounded-lg bg-white border border-sand-dark text-xs font-bold font-mono hover:bg-sand cursor-pointer"
                        >+</button>
                      </div>
                    </div>

                    <div className="bg-sand/30 border border-sand-dark/40 rounded-2xl p-3 flex flex-col justify-between items-center text-center">
                      <span className="font-sans text-[10px] text-teal-dark/70 font-semibold mb-1">Spa Days (${spaPrice})</span>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setSpaDays(Math.max(0, spaDays - 1))}
                          className="w-6 h-6 rounded-lg bg-white border border-sand-dark text-xs font-bold font-mono hover:bg-sand cursor-pointer"
                        >-</button>
                        <span className="font-mono text-sm font-bold text-teal-dark">{spaDays}</span>
                        <button 
                          onClick={() => setSpaDays(spaDays + 1)}
                          className="w-6 h-6 rounded-lg bg-white border border-sand-dark text-xs font-bold font-mono hover:bg-sand cursor-pointer"
                        >+</button>
                      </div>
                    </div>

                    <div className="bg-sand/30 border border-sand-dark/40 rounded-2xl p-3 flex flex-col justify-between items-center text-center">
                      <span className="font-sans text-[10px] text-teal-dark/70 font-semibold mb-1">Party Nights (${partyPrice})</span>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setPartyNights(Math.max(0, partyNights - 1))}
                          className="w-6 h-6 rounded-lg bg-white border border-sand-dark text-xs font-bold font-mono hover:bg-sand cursor-pointer"
                        >-</button>
                        <span className="font-mono text-sm font-bold text-teal-dark">{partyNights}</span>
                        <button 
                          onClick={() => setPartyNights(partyNights + 1)}
                          className="w-6 h-6 rounded-lg bg-white border border-sand-dark text-xs font-bold font-mono hover:bg-sand cursor-pointer"
                        >+</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Real-time calculated results card panel */}
              <div className="w-full lg:w-80 bg-teal-dark rounded-3xl p-6 md:p-8 text-white flex flex-col justify-between shadow-md">
                <div className="space-y-6">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-sand/60 font-bold block">Grand Total Per Person</span>
                    <div className="text-5xl font-serif font-black text-white flex items-baseline tracking-tight">
                      ${grandTotal}
                    </div>
                    <span className="text-xs font-sans text-sand/70 block mt-1">For {totalDays} days on ground</span>
                  </div>

                  {/* Calculations Split progress bars */}
                  <div className="space-y-3.5 border-t border-white/10 pt-5">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-sand/60 font-semibold uppercase tracking-wider">
                        <span>Hotels ({hotelPrices[hotelTier]}/n)</span>
                        <span className="text-white">${hotelCost}</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-coral rounded-full" style={{ width: `${hotelPct}%` }} />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-sand/60 font-semibold uppercase tracking-wider">
                        <span>Dining ({foodPrices[foodTier]}/d)</span>
                        <span className="text-white">${foodCost}</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-gold rounded-full" style={{ width: `${foodPct}%` }} />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-sand/60 font-semibold uppercase tracking-wider">
                        <span>Transit ({transportPrices[transportTier]}/d)</span>
                        <span className="text-white">${transportCost}</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-teal-medium rounded-full" style={{ width: `${transportPct}%` }} />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-sand/60 font-semibold uppercase tracking-wider">
                        <span>Activities (Spa, Tours)</span>
                        <span className="text-white">${activityCost}</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-400 rounded-full" style={{ width: `${activityPct}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-5 mt-8 space-y-2">
                  <div className="flex justify-between items-center text-xs font-sans">
                    <span className="text-sand/70">Average cost per day:</span>
                    <span className="font-mono font-bold text-white">${perDayAverage}/day</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-sans">
                    <span className="text-sand/70">Split between:</span>
                    <span className="font-mono font-bold text-white">{people} Friends</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
