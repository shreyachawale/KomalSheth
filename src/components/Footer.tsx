import { Mail, MessageCircle, Linkedin } from 'lucide-react';
import { contactData, navLinks } from '../data/portfolio';
import Grain from './Grain';

export default function Footer() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: <Mail size={18} />, href: `mailto:${contactData.email}`, label: 'Email' },
    { icon: <MessageCircle size={18} />, href: contactData.whatsapp, label: 'WhatsApp' },
    { icon: <Linkedin size={18} />, href: contactData.linkedin, label: 'LinkedIn' },
  ];

  return (
    <footer className="relative bg-forest overflow-hidden">
      <Grain />
      <p
        aria-hidden="true"
        className="hidden md:block absolute -bottom-8 left-1/2 -translate-x-1/2 font-display italic text-[7rem] lg:text-[9rem] text-paper/[0.04] whitespace-nowrap leading-none select-none"
      >
        Komal Sheth
      </p>
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl text-paper font-medium mb-3">
              Komal <span className="italic">Sheth</span>
            </h3>
            <p className="font-body text-sm text-linen-200 leading-relaxed max-w-sm">
              Presenter, Emcee, Workshop Facilitator bringing expertise and elegance to every
              engagement.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-body font-semibold text-paper mb-4 text-xs tracking-[0.2em] uppercase">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-left font-body text-sm text-linen-200 hover:text-paper transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-body font-semibold text-paper mb-4 text-xs tracking-[0.2em] uppercase">
              Connect
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-linen-500/40 flex items-center justify-center text-linen-100 hover:bg-paper hover:text-forest hover:border-paper transition-all duration-300"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-linen-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-linen-300">
            &copy; {new Date().getFullYear()} Komal Sheth. All rights reserved.
          </p>
          <p className="font-body text-xs text-linen-300">Crafted with care</p>
        </div>
      </div>
    </footer>
  );
}
