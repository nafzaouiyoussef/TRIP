import { FadeIn } from './FadeIn';
import { CloudRain, Sun, MapPin, PlaneTakeoff, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

export function Overview() {
  const legs = [
    {
      title: 'Phuket Base',
      dates: 'Jun 29 – Jul 4',
      desc: 'Settle in, explore west-coast beaches, day trips to Racha/Coral and Phang Nga Bay.',
      icon: <MapPin className="text-coral" size={24} strokeWidth={2} />,
    },
    {
      title: 'Phi Phi Overnight',
      dates: 'Jul 4 – Jul 5',
      desc: 'Leave the big bags. Viewpoint hike, Loh Dalum night party, and sunrise Maya Bay.',
      icon: <Sun className="text-gold" size={24} strokeWidth={2} />,
    },
    {
      title: 'Phuket Return',
      dates: 'Jul 5 – Jul 7',
      desc: 'Southern tip farewells (Nai Harn, Promthep Cape) before morning flight out.',
      icon: <MapPin className="text-sea-green" size={24} strokeWidth={2} />,
    },
    {
      title: 'Kuala Lumpur',
      dates: 'Jul 7 – Jul 11',
      desc: 'City energy, Jalan Alor street food, Batu Caves, and skyline views. Fly out Jul 11 AM.',
      icon: <PlaneTakeoff className="text-teal-medium" size={24} strokeWidth={2} />,
    },
  ];

  return (
    <section id="overview" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <FadeIn>
        <div className="flex flex-col lg:flex-row gap-12 items-start mb-20">
          <div className="lg:w-1/3 space-y-4">
            <div className="inline-block bg-teal-medium/10 text-teal-medium font-mono text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full font-bold">
              The Journey Map
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-teal-dark font-black tracking-tight leading-tight">
              The Route Split
            </h2>
            <p className="font-sans text-lg text-teal-medium/80 font-normal leading-relaxed">
              A balanced split between the Andaman coast's dramatic limestone karsts and Malaysia's bustling, vibrant capital. 
            </p>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {legs.map((leg, idx) => (
              <motion.div 
                whileHover={{ y: -5, scale: 1.01 }}
                key={idx} 
                className="bg-white/40 border border-sand-dark/40 backdrop-blur-md p-7 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group card-shine cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-sand rounded-xl group-hover:bg-coral/10 group-hover:text-coral transition-colors duration-300">
                      {leg.icon}
                    </div>
                    <span className="font-mono text-xs text-teal-dark/45 font-bold">LEG 0{idx + 1}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-teal-dark font-extrabold mb-1">{leg.title}</h3>
                  <p className="font-mono text-xs text-coral uppercase tracking-wider font-bold mb-4">{leg.dates}</p>
                </div>
                <p className="font-sans text-sm text-teal-dark/75 leading-relaxed font-normal">{leg.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <div className="bg-sea-green/5 border border-sea-green/20 rounded-3xl p-6 md:p-10 flex flex-col md:flex-row gap-8 items-start md:items-center relative overflow-hidden glass-panel">
          <div className="absolute top-0 right-0 w-64 h-64 bg-sea-green/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          
          <div className="shrink-0 flex items-center justify-center w-16 h-16 bg-white border border-sea-green/10 rounded-2xl shadow-sm text-sea-green">
            <CloudRain size={32} strokeWidth={1.5} className="animate-bounce" />
          </div>
          
          <div className="space-y-3">
            <h3 className="font-serif text-2xl md:text-3xl text-teal-dark font-extrabold flex items-center gap-2">
              Green Season Caveat 
              <span className="text-xs font-mono uppercase bg-coral/10 text-coral px-2.5 py-1 rounded-full font-bold flex items-center gap-1 border border-coral/15">
                <ShieldAlert size={10} /> Weather Info
              </span>
            </h3>
            <p className="font-sans text-teal-dark/80 text-base md:text-lg leading-relaxed">
              Late June and July in Phuket is the "Green Season". Expect <span className="font-semibold text-teal-dark border-b border-coral/30">short, heavy afternoon showers</span> followed by sunny spells. The ocean can be rougher, but the trade-offs are significant: fewer crowds, highly discounted luxury hotels, and lush, vibrant landscapes. 
            </p>
            <div className="pt-2">
              <span className="font-mono text-[10px] uppercase bg-white border border-sand-dark/60 text-teal-medium px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 font-bold shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-coral animate-pulse" />
                Pro tip
              </span> 
              <span className="font-sans text-xs text-teal-medium/80 ml-2 italic">
                Book island boat tours refundable or wait until arrival to check marine weather. If open sea is rough, Phang Nga Bay is sheltered.
              </span>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
