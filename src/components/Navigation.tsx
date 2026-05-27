import { useState, useEffect } from 'react';
import { Menu, X, Share2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Overview', href: '#overview' },
  { name: 'Itinerary', href: '#itinerary' },
  { name: 'Areas', href: '#areas' },
  { name: 'Hotels', href: '#hotels' },
  { name: 'Logistics', href: '#logistics' },
  { name: 'Budget', href: '#budget' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Simple active link detection based on section visibility
      const scrollPosition = window.scrollY + 200;
      for (const link of navLinks) {
        const el = document.querySelector(link.href);
        if (el) {
          const top = (el as HTMLElement).offsetTop;
          const height = (el as HTMLElement).offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.href);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial call to set active section
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled 
          ? 'bg-sand/75 backdrop-blur-xl border-b border-sand-dark/30 py-3.5 shadow-sm' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="font-serif text-2xl font-black text-teal-dark tracking-tight flex items-center gap-1 group">
          Andaman 
          <span className="text-coral transform group-hover:translate-x-1.5 transition-transform duration-300">&rarr;</span> 
          Lumpur
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.name} className="relative">
                  <a
                    href={link.href}
                    className={`font-sans text-sm font-semibold tracking-wide transition-colors py-1 ${
                      isActive ? 'text-coral' : 'text-teal-dark/70 hover:text-teal-dark'
                    }`}
                  >
                    {link.name}
                  </a>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavLine"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-coral rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </li>
              );
            })}
          </ul>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleCopyLink}
            className="flex items-center gap-2 px-5 py-2.5 bg-teal-dark text-sand rounded-full font-sans text-xs font-bold tracking-wider uppercase hover:bg-teal-medium transition-colors shadow-sm cursor-pointer"
          >
            {copied ? <Check size={14} className="text-sand" /> : <Share2 size={14} className="text-sand" />}
            {copied ? 'Copied!' : 'Share Trip'}
          </motion.button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-teal-dark p-1 cursor-pointer"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-teal-dark/30 backdrop-blur-lg z-50 flex justify-end"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-4/5 max-w-sm bg-sand h-full shadow-2xl p-8 flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex justify-between items-center mb-16">
                  <span className="font-serif text-xl font-bold text-teal-dark">Menu</span>
                  <button
                    className="text-teal-dark p-1 cursor-pointer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-label="Close menu"
                  >
                    <X size={28} />
                  </button>
                </div>
                
                <ul className="flex flex-col gap-6">
                  {navLinks.map((link) => {
                    const isActive = activeSection === link.href;
                    return (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`font-serif text-3xl font-bold flex items-center justify-between ${
                            isActive ? 'text-coral' : 'text-teal-dark/70 hover:text-teal-dark'
                          }`}
                        >
                          {link.name}
                          {isActive && <span className="text-coral font-sans text-xl">&bull;</span>}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-auto">
                <button
                  onClick={handleCopyLink}
                  className="w-full flex items-center justify-center gap-2.5 px-6 py-4 bg-teal-dark text-sand rounded-2xl font-sans text-sm font-bold tracking-wider uppercase shadow-md active:bg-teal-medium"
                >
                  {copied ? <Check size={18} /> : <Share2 size={18} />}
                  {copied ? 'Link Copied!' : 'Copy Trip Link'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
