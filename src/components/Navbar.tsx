import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navLinks } from '../data/portfolio';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-paper/95 backdrop-blur-sm shadow-[0_1px_0_0_rgba(32,41,27,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20 md:h-24">
          <button
            onClick={() => handleClick('#hero')}
            className={`font-display text-lg md:text-xl tracking-wide transition-colors ${
              scrolled ? 'text-ink' : 'text-paper'
            }`}
          >
            Komal <span className="italic">Sheth</span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleClick(link.href)}
                className={`font-body text-[13px] font-medium tracking-[0.08em] uppercase transition-colors relative group ${
                  scrolled ? 'text-ink-soft hover:text-ink' : 'text-linen-100 hover:text-paper'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300 ${
                    scrolled ? 'bg-ink' : 'bg-paper'
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            onClick={() => handleClick('#contact')}
            className={`hidden md:inline-flex items-center px-5 py-2.5 rounded-full text-[13px] font-body font-medium tracking-wide transition-colors duration-300 ${
              scrolled
                ? 'bg-forest text-paper hover:bg-forest-600'
                : 'bg-paper/95 text-forest hover:bg-paper'
            }`}
          >
            Enquire
          </button>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 transition-colors ${scrolled ? 'text-ink' : 'text-paper'}`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-paper border-t border-linen-200"
          >
            <div className="px-5 py-6 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleClick(link.href)}
                  className="block w-full text-left text-base font-body text-ink-soft hover:text-ink transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
