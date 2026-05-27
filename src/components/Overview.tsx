import { FadeIn } from './FadeIn';
import { CloudRain, Sun, Calendar, MapPin, PlaneTakeoff } from 'lucide-react';

export function Overview() {
  const legs = [
    {
      title: 'Phuket Base',
      dates: 'Jun 29 – Jul 4',
      desc: 'Settle in, explore west-coast beaches, day trips to Racha/Coral and Phang Nga Bay.',
      icon: <MapPin className="text-coral mb-4" size={32} strokeWidth={1.5} />,
    },
    {
      title: 'Phi Phi Overnight',
      dates: 'Jul 4 – Jul 5',
      desc: 'Leave the big bags. Viewpoint hike, Loh Dalum night party, and sunrise Maya Bay.',
      icon: <Sun className="text-gold mb-4" size={32} strokeWidth={1.5} />,
    },
    {
      title: 'Phuket Return',
      dates: 'Jul 5 – Jul 7',
      desc: 'Southern tip farewells (Nai Harn, Promthep Cape) before morning flight out.',
      icon: <MapPin className="text-teal-medium mb-4" size={32} strokeWidth={1.5} />,
    },
    {
      title: 'Kuala Lumpur',
      dates: 'Jul 7 – Jul 11',
      desc: 'City energy, Jalan Alor street food, Batu Caves, and skyline views. Fly out Jul 11 AM.',
      icon: <PlaneTakeoff className="text-teal-dark mb-4" size={32} strokeWidth={1.5} />,
    },
  ];

  return (
    <section id="overview" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <FadeIn>
        <div className="flex flex-col md:flex-row gap-8 items-start mb-16">
          <div className="md:w-1/3">
            <h2 className="font-serif text-4xl md:text-5xl text-teal-dark mb-4">The Route</h2>
            <p className="font-sans text-lg text-teal-medium/80 mb-6 font-light">
              A balanced split between the Andaman coast's dramatic limestone karsts and Malaysia's bustling capital.
            </p>
          </div>
          
          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {legs.map((leg, idx) => (
              <div key={idx} className="bg-white/50 border border-sand-dark p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                {leg.icon}
                <h3 className="font-serif text-2xl text-teal-dark mb-1">{leg.title}</h3>
                <p className="font-mono text-sm text-coral font-medium mb-3">{leg.dates}</p>
                <p className="font-sans text-teal-medium/80">{leg.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <div className="bg-sea-green/10 border border-sea-green/20 rounded-3xl p-6 md:p-10 flex flex-col md:flex-row gap-8 items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-sea-green/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          
          <div className="shrink-0 flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-sm text-sea-green">
            <CloudRain size={40} strokeWidth={1.5} />
          </div>
          
          <div>
            <h3 className="font-serif text-2xl md:text-3xl text-teal-dark mb-3">Green Season Caveat</h3>
            <p className="font-sans text-teal-dark/80 text-lg leading-relaxed">
              Late June and July in Phuket is the "Green Season". Expect <span className="font-medium text-teal-dark">short, heavy afternoon showers</span> followed by sunny spells. The ocean can be rougher, but the trade-offs are significant: fewer crowds, highly discounted luxury hotels, and lush landscapes. 
              <br/><br/>
              <span className="font-mono text-xs uppercase bg-white/60 px-2 py-1 rounded inline-block font-semibold">Pro tip</span> Book your island boat tours refundable or wait until you arrive to check the marine weather forecast. If the open sea is rough, stick to Phang Nga Bay (sheltered).
            </p>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
