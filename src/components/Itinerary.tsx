import { FadeIn } from './FadeIn';
import { ExternalLink, CheckCircle } from 'lucide-react';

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

export function Itinerary() {
  return (
    <section id="itinerary" className="py-24 px-4 bg-white relative">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <h2 className="font-serif text-4xl md:text-5xl text-teal-dark mb-6 text-center">Day by Day</h2>
          <p className="text-center text-teal-medium/80 font-sans mb-12 max-w-2xl mx-auto">
            14 days optimized around real flight times and geographical logic. 
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
            <span className="font-mono text-xs uppercase text-teal-dark/50 mr-2">Coverage</span>
            {chips.map(chip => (
              <span key={chip} className="flex items-center gap-1 bg-sand px-3 py-1.5 rounded-full text-xs font-medium text-teal-dark border border-sand-dark">
                <CheckCircle size={12} className="text-sea-green" /> {chip}
              </span>
            ))}
          </div>
        </FadeIn>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-sand-dark -translate-x-1/2"></div>
          
          <div className="flex flex-col gap-12 md:gap-16">
            {itinerary.map((day, idx) => (
              <FadeIn key={idx} delay={idx > 3 ? 0 : idx * 0.1}>
                <div className={`relative flex flex-col md:flex-row items-start ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-coral -translate-x-1/2 mt-6 border-4 border-white shadow-sm z-10"></div>
                  
                  {/* Content Box */}
                  <div className={`w-full pl-20 md:pl-0 md:w-1/2 ${idx % 2 === 0 ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                    <div className="bg-sand/30 border border-sand-dark rounded-2xl p-6 hover:bg-sand/50 transition-colors">
                      <div className={`flex flex-col ${idx % 2 === 0 ? 'md:items-end' : 'md:items-start'} mb-4`}>
                        <span className="font-mono text-xs uppercase tracking-widest text-sea-green mb-1">{day.date} &bull; {day.day}</span>
                        <h3 className="font-serif text-2xl text-teal-dark">{day.title}</h3>
                      </div>
                      
                      <ul className={`flex flex-col gap-3 ${idx % 2 === 0 ? 'md:items-end' : 'md:items-start'}`}>
                        {day.stops.map((stop, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-2 max-w-sm group">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-dark/30 mt-2 shrink-0 group-hover:bg-coral transition-colors"></span>
                            <div className="text-sm font-sans text-teal-dark/80">
                              {stop.time && <span className="font-mono font-medium text-teal-dark mr-2">{stop.time}</span>}
                              {stop.link ? (
                                <a href={stop.link} target="_blank" rel="noopener noreferrer" className="hover:text-coral transition-colors border-b border-coral/20 hover:border-coral inline-flex items-center gap-1">
                                  {stop.desc}
                                  <ExternalLink size={10} />
                                </a>
                              ) : (
                                <span>{stop.desc}</span>
                              )}
                            </div>
                          </li>
                        ))}
                      </ul>
                      
                      {day.note && (
                        <div className="mt-5 p-3 bg-white/60 rounded-lg text-xs font-sans text-teal-medium flex items-start gap-2 border border-sand-dark/50">
                          <span className="text-coral shrink-0">↳</span>
                          <span className="italic">{day.note}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
