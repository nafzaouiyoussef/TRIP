import { useState } from 'react';
import { FadeIn } from './FadeIn';
import { ExternalLink, CheckCircle, ChevronDown, ChevronUp, MapPin, Calendar, Compass, Grid } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const chips = [
  'Kata', 'Karon', 'Kamala', 'Laem Singh', 'Surin', 'Nai Thon', 
  'Patong', 'Racha', 'Coral Island', 'James Bond', 'Phang Nga Bay', 
  'Koh Yao Noi', 'Phi Phi', 'Tonsai'
];

type DayPlan = {
  date: string;
  day: string;
  title: string;
  category: 'travel' | 'beach' | 'island' | 'culture' | 'party' | 'city';
  stops: { time?: string; desc: string; link?: string }[];
  note?: string;
}

const itinerary: DayPlan[] = [
  {
    date: 'Jun 28', day: 'Sunday', title: 'Departure', category: 'travel',
    stops: [
      { time: '09:25', desc: 'Depart Casablanca (CMN) Terminal 2', link: 'https://www.google.com/maps/search/Casablanca+Mohammed+V+International+Airport' },
      { desc: '15h15m journey (1 stop) through the night.' }
    ]
  },
  {
    date: 'Jun 29', day: 'Monday', title: 'Soft Arrival in Phuket', category: 'travel',
    stops: [
      { time: '06:40', desc: 'Land at Phuket (HKT) Terminal 1', link: 'https://www.google.com/maps/search/Phuket+International+Airport' },
      { time: '~08:00', desc: 'Grab/Bolt to hotel, drop bags (check-in is likely 14:00)' },
      { time: 'Morning', desc: 'Gentle breakfast, easy beach stroll, nap. Do not over-schedule today.' }
    ],
    note: 'You will be exhausted. Keep it simple.'
  },
  {
    date: 'Jun 30', day: 'Tuesday', title: 'West Coast Beach Crawl', category: 'beach',
    stops: [
      { desc: 'Kata & Karon Beaches', link: 'https://www.google.com/maps/search/Kata+Beach+Phuket' },
      { desc: 'Kamala Beach', link: 'https://www.google.com/maps/search/Kamala+Beach+Phuket' },
      { desc: 'Laem Singh (Hidden Gem)', link: 'https://www.google.com/maps/search/Laem+Singh+Beach' },
      { desc: 'Surin & Nai Thon (Quieter north)', link: 'https://www.google.com/maps/search/Nai+Thon+Beach' }
    ]
  },
  {
    date: 'Jul 1', day: 'Wednesday', title: 'Islands 1: Speedboat Day', category: 'island',
    stops: [
      { time: '08:30', desc: 'Depart for Racha (Raya) Island', link: 'https://www.google.com/maps/search/Racha+Island+Phuket' },
      { time: '13:00', desc: 'Coral Island for snorkeling', link: 'https://www.google.com/maps/search/Coral+Island+Phuket' }
    ],
    note: 'SPEEDBOAT is highly recommended over the slow catamaran that travelers complain is cramped.'
  },
  {
    date: 'Jul 2', day: 'Thursday', title: 'Islands 2: The Limestone Karsts', category: 'island',
    stops: [
      { desc: 'Phang Nga Bay Sea Canoeing', link: 'https://www.google.com/maps/search/Phang+Nga+Bay' },
      { desc: 'James Bond Island (Photo stop)', link: 'https://www.google.com/maps/search/James+Bond+Island' },
      { desc: 'Koh Yao Noi (Sheltered & beautiful)', link: 'https://www.google.com/maps/search/Koh+Yao+Noi' }
    ],
    note: 'Sheltered bay = Excellent choice for green season if open sea is rough.'
  },
  {
    date: 'Jul 3', day: 'Friday', title: 'Culture to Neon Lights', category: 'culture',
    stops: [
      { time: 'Morning', desc: 'Big Buddha & Wat Chalong', link: 'https://www.google.com/maps/search/Big+Buddha+Phuket' },
      { time: 'Midday', desc: 'Phuket Old Town (Sino-Portuguese charm)', link: 'https://www.google.com/maps/search/Phuket+Old+Town' },
      { time: 'Late', desc: 'Patong / Bangla Road (The big wild night)', link: 'https://www.google.com/maps/search/Bangla+Road+Patong' }
    ]
  },
  {
    date: 'Jul 4', day: 'Saturday', title: 'Ferry to Phi Phi & Party', category: 'party',
    stops: [
      { time: 'Morning', desc: 'Ferry to Koh Phi Phi (Leave big bags at Phuket hotel)', link: 'https://www.google.com/maps/search/Tonsai+Pier+Phi+Phi' },
      { time: '16:00', desc: 'Phi Phi Viewpoint Hike for sunset', link: 'https://www.google.com/maps/search/Phi+Phi+Viewpoint' },
      { time: 'Night', desc: 'Loh Dalum Bay Beach Party (Fire shows & buckets)', link: 'https://www.google.com/maps/search/Loh+Dalum+Beach' }
    ]
  },
  {
    date: 'Jul 5', day: 'Sunday', title: 'The Early Bird Lagoon', category: 'island',
    stops: [
      { time: '06:30', desc: 'Private longtail to Maya Bay (beat the crowds)', link: 'https://www.google.com/maps/search/Maya+Bay' },
      { time: '09:00', desc: 'Pileh Lagoon swim', link: 'https://www.google.com/maps/search/Pileh+Lagoon' },
      { time: 'Afternoon', desc: 'Ferry back to Phuket hotel base' }
    ]
  },
  {
    date: 'Jul 6', day: 'Monday', title: 'Southern Tip Farewell', category: 'beach',
    stops: [
      { desc: 'Nai Harn & Ya Nui beaches (Hidden gems)', link: 'https://www.google.com/maps/search/Ya+Nui+Beach' },
      { time: '18:00', desc: 'Promthep Cape for the final Phuket sunset', link: 'https://www.google.com/maps/search/Promthep+Cape' },
      { time: 'Night', desc: 'Pack bags for early departure' }
    ]
  },
  {
    date: 'Jul 7', day: 'Tuesday', title: 'Travel: HKT → KUL', category: 'travel',
    stops: [
      { time: '08:00', desc: 'Leave Phuket hotel for airport' },
      { time: '11:10', desc: 'AirAsia AK833 departs Phuket' },
      { time: '13:45', desc: 'Land at Kuala Lumpur (KUL) T2' },
      { time: 'Night', desc: 'Jalan Alor Street Food for first KL dinner', link: 'https://www.google.com/maps/search/Jalan+Alor+KL' }
    ]
  },
  {
    date: 'Jul 8', day: 'Wednesday', title: 'KL Classics', category: 'city',
    stops: [
      { desc: 'Petronas Twin Towers & KLCC Park', link: 'https://www.google.com/maps/search/Petronas+Twin+Towers' },
      { desc: 'KL Tower', link: 'https://www.google.com/maps/search/KL+Tower' },
      { time: 'Night', desc: 'Changkat Bukit Bintang nightlife', link: 'https://www.google.com/maps/search/Changkat+Bukit+Bintang' }
    ]
  },
  {
    date: 'Jul 9', day: 'Thursday', title: 'Culture & Heritage', category: 'city',
    stops: [
      { time: 'Early', desc: 'Batu Caves (beat the heat/stairs)', link: 'https://www.google.com/maps/search/Batu+Caves' },
      { desc: 'Chinatown (Petaling Street)', link: 'https://www.google.com/maps/search/Petaling+Street' },
      { desc: 'Merdeka Square', link: 'https://www.google.com/maps/search/Merdeka+Square+KL' }
    ]
  },
  {
    date: 'Jul 10', day: 'Friday', title: 'True Last Day', category: 'city',
    stops: [
      { desc: 'Genting Highlands day-trip OR Malls/Bangsar/Spa day' },
      { desc: 'Last minute souvenirs and packing' }
    ],
    note: 'No buffer left. Flight is dawn tomorrow. Go to bed early.'
  },
  {
    date: 'Jul 11', day: 'Saturday', title: 'Departure Logistics', category: 'travel',
    stops: [
      { time: '~06:00', desc: 'Leave Bukit Bintang area for KLIA Ekspres' },
      { time: '09:50', desc: 'Depart KL (KUL) Terminal 1', link: 'https://www.google.com/maps/search/KLIA+Terminal+1' }
    ],
    note: 'This is NOT a usable day.'
  },
  {
    date: 'Jul 12', day: 'Sunday', title: 'Home', category: 'travel',
    stops: [
      { time: '07:20', desc: 'Arrive in Casablanca (CMN)' }
    ],
    note: 'Note your 28h30m return flight overlay details — check visa rules for the stopover city.'
  }
];

const categoryMeta = {
  travel: { label: 'Travel', color: 'bg-teal-dark/10 text-teal-dark border-teal-dark/20' },
  beach: { label: 'Beach Crawl', color: 'bg-coral/10 text-coral border-coral/20' },
  island: { label: 'Island Tour', color: 'bg-gold/10 text-gold-dark border-gold/20' },
  culture: { label: 'Culture & Sights', color: 'bg-purple-600/10 text-purple-600 border-purple-600/20' },
  party: { label: 'Night Party', color: 'bg-rose-500/10 text-rose-500 border-rose-500/20' },
  city: { label: 'City Hub', color: 'bg-emerald-600/10 text-emerald-600 border-emerald-600/20' }
};

export function Itinerary() {
  const [activeTab, setActiveTab] = useState<'all' | 'week1' | 'week2'>('all');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedDays, setExpandedDays] = useState<Record<number, boolean>>({
    0: true, 1: true, 2: true // expand first few days by default
  });

  const toggleDay = (idx: number) => {
    setExpandedDays(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const expandAll = () => {
    const allExpanded: Record<number, boolean> = {};
    itinerary.forEach((_, idx) => {
      allExpanded[idx] = true;
    });
    setExpandedDays(allExpanded);
  };

  const collapseAll = () => {
    setExpandedDays({});
  };

  const filterDays = () => {
    return itinerary.filter((day, idx) => {
      // Week filtering
      if (activeTab === 'week1' && idx > 8) return false;
      if (activeTab === 'week2' && idx <= 8) return false;

      // Category filtering
      if (activeCategory !== 'all' && day.category !== activeCategory) return false;

      return true;
    });
  };

  const filteredItinerary = filterDays();

  return (
    <section id="itinerary" className="py-32 px-6 md:px-12 bg-white relative">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="text-center mb-10 space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-coral/10 text-coral font-mono text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full font-bold">
              <Calendar size={12} /> Live Timeline
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-teal-dark font-black tracking-tight">
              Day by Day Dashboard
            </h2>
            <p className="text-teal-medium/80 font-sans text-lg max-w-xl mx-auto font-normal">
              14 days optimized around real flight schedules, connections, and geographical logic.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-16 max-w-4xl mx-auto border-b border-sand-dark pb-8">
            {chips.map(chip => (
              <span key={chip} className="flex items-center gap-1 bg-sand/60 px-3 py-1.5 rounded-full text-xs font-semibold text-teal-dark border border-sand-dark/50 hover:bg-sand transition-colors">
                <CheckCircle size={12} className="text-sea-green" /> {chip}
              </span>
            ))}
          </div>
        </FadeIn>

        {/* Dashboard Navigation Controls */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-12 bg-sand/40 border border-sand-dark/50 rounded-2xl p-4">
          {/* Week Tabs */}
          <div className="flex bg-white/80 border border-sand-dark/50 rounded-xl p-1 shadow-sm w-full md:w-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`flex-1 md:flex-none px-5 py-2 rounded-lg font-sans text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                activeTab === 'all' ? 'bg-teal-dark text-white shadow-sm' : 'text-teal-dark/70 hover:text-teal-dark'
              }`}
            >
              All Days
            </button>
            <button
              onClick={() => setActiveTab('week1')}
              className={`flex-1 md:flex-none px-5 py-2 rounded-lg font-sans text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                activeTab === 'week1' ? 'bg-teal-dark text-white shadow-sm' : 'text-teal-dark/70 hover:text-teal-dark'
              }`}
            >
              Week 1: Beaches
            </button>
            <button
              onClick={() => setActiveTab('week2')}
              className={`flex-1 md:flex-none px-5 py-2 rounded-lg font-sans text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                activeTab === 'week2' ? 'bg-teal-dark text-white shadow-sm' : 'text-teal-dark/70 hover:text-teal-dark'
              }`}
            >
              Week 2: City
            </button>
          </div>

          {/* Quick Category Filter Dropdown / Row */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3 py-1.5 rounded-lg border font-mono text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                activeCategory === 'all' ? 'bg-coral text-white border-coral' : 'bg-white text-teal-dark/70 border-sand-dark hover:border-teal-dark/30'
              }`}
            >
              All Types
            </button>
            {Object.entries(categoryMeta).map(([key, meta]) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`px-3 py-1.5 rounded-lg border font-mono text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                  activeCategory === key ? 'bg-coral text-white border-coral' : 'bg-white text-teal-dark/70 border-sand-dark hover:border-teal-dark/30'
                }`}
              >
                {meta.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion Global Controls */}
        <div className="flex justify-between items-center mb-6">
          <span className="font-mono text-xs text-teal-dark/50 font-bold">
            Showing {filteredItinerary.length} days matching filters
          </span>
          <div className="flex gap-4">
            <button 
              onClick={expandAll} 
              className="text-xs font-mono font-bold text-sea-green hover:text-teal-dark transition-colors cursor-pointer"
            >
              Expand All
            </button>
            <span className="text-teal-dark/20 font-mono text-xs">|</span>
            <button 
              onClick={collapseAll} 
              className="text-xs font-mono font-bold text-teal-dark/50 hover:text-coral transition-colors cursor-pointer"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Timelines Cards Container */}
        <div className="relative">
          {/* Vertical Timeline Bar Line */}
          <div className="absolute left-6 md:left-8 top-2 bottom-8 w-[2px] bg-sand-dark/60"></div>
          
          <div className="flex flex-col gap-6">
            <AnimatePresence mode="popLayout">
              {filteredItinerary.map((day) => {
                const globalIndex = itinerary.indexOf(day);
                const isExpanded = !!expandedDays[globalIndex];
                const meta = categoryMeta[day.category];

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                    key={globalIndex}
                    className="relative pl-14 md:pl-20"
                  >
                    {/* Timeline Dot Indicator */}
                    <div 
                      onClick={() => toggleDay(globalIndex)}
                      className={`absolute left-6 md:left-8 w-5 h-5 rounded-full -translate-x-1/2 mt-5 border-4 border-white shadow-sm z-10 cursor-pointer transition-colors duration-300 ${
                        isExpanded ? 'bg-coral scale-110' : 'bg-teal-medium hover:bg-coral'
                      }`}
                    />

                    {/* Day Panel Card */}
                    <div className="bg-sand/25 border border-sand-dark/60 rounded-2xl overflow-hidden hover:border-sand-dark transition-colors shadow-sm">
                      {/* Accordion Toggle Banner header */}
                      <div 
                        onClick={() => toggleDay(globalIndex)}
                        className="p-5 md:p-6 flex items-center justify-between gap-4 cursor-pointer select-none hover:bg-sand/45 transition-colors"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 flex-grow">
                          <div className="flex items-baseline gap-2">
                            <span className="font-mono text-xs uppercase tracking-widest text-sea-green font-bold shrink-0">{day.date}</span>
                            <span className="font-mono text-[10px] text-teal-dark/40 font-semibold hidden sm:inline">&bull;</span>
                            <span className="font-sans text-xs text-teal-dark/60 font-semibold">{day.day}</span>
                          </div>
                          <h3 className="font-serif text-xl sm:text-2xl text-teal-dark font-black tracking-tight">{day.title}</h3>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className={`text-[9px] uppercase font-mono px-2 py-1 rounded border font-bold ${meta.color}`}>
                            {meta.label}
                          </span>
                          {isExpanded ? <ChevronUp size={16} className="text-teal-dark/60" /> : <ChevronDown size={16} className="text-teal-dark/60" />}
                        </div>
                      </div>

                      {/* Expandable detailed content section */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                          >
                            <div className="px-5 pb-6 md:px-6 md:pb-8 pt-1 border-t border-sand-dark/30 bg-white/60 space-y-4">
                              <ul className="flex flex-col gap-3.5">
                                {day.stops.map((stop, sIdx) => (
                                  <li key={sIdx} className="flex items-start gap-3.5 group">
                                    <div className="p-1 bg-sand rounded-lg mt-0.5 group-hover:bg-coral/10 group-hover:text-coral transition-colors duration-300">
                                      <MapPin size={12} className="text-teal-dark/50 group-hover:text-inherit" />
                                    </div>
                                    <div className="text-sm font-sans text-teal-dark/85 leading-relaxed flex-grow">
                                      {stop.time && (
                                        <span className="font-mono font-bold text-teal-dark bg-sand px-1.5 py-0.5 rounded text-[11px] mr-2">
                                          {stop.time}
                                        </span>
                                      )}
                                      {stop.link ? (
                                        <a 
                                          href={stop.link} 
                                          target="_blank" 
                                          rel="noopener noreferrer" 
                                          className="hover:text-coral font-medium transition-colors border-b border-coral/20 hover:border-coral inline-flex items-center gap-1 cursor-pointer"
                                        >
                                          {stop.desc}
                                          <ExternalLink size={10} className="opacity-70" />
                                        </a>
                                      ) : (
                                        <span>{stop.desc}</span>
                                      )}
                                    </div>
                                  </li>
                                ))}
                              </ul>
                              
                              {day.note && (
                                <div className="p-4 bg-coral-light/60 rounded-xl text-xs font-sans text-teal-dark/80 flex items-start gap-2.5 border border-coral/10">
                                  <span className="text-coral font-bold text-sm shrink-0 leading-none">💡</span>
                                  <span className="italic leading-relaxed">{day.note}</span>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
