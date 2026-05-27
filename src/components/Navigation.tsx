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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-sand/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        <a href="#" className="font-serif text-2xl font-bold text-teal-dark tracking-tight">
          Andaman <span className="text-coral italic">&rarr;</span> Lumpur
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="font-sans text-sm font-medium text-teal-dark hover:text-coral transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={handleCopyLink}
            className="flex items-center gap-2 px-4 py-2 bg-teal-dark text-sand rounded-full font-sans text-sm hover:bg-teal-medium transition-colors"
          >
            {copied ? <Check size={16} /> : <Share2 size={16} />}
            {copied ? 'Copied' : 'Share Trip'}
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-teal-dark"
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
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-sand z-50 flex flex-col p-6"
          >
            <div className="flex justify-end mb-12">
              <button
                className="text-teal-dark"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={32} />
              </button>
            </div>
            <ul className="flex flex-col gap-6 items-center">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-serif text-3xl text-teal-dark hover:text-coral"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="mt-8">
                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-2 px-6 py-3 bg-teal-dark text-sand rounded-full font-sans text-lg"
                >
                  {copied ? <Check size={20} /> : <Share2 size={20} />}
                  {copied ? 'Link Copied!' : 'Copy Trip Link'}
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
