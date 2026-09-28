import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { heroData } from '../data/portfolio';
import komal from '../assets/Komal Profile photo 2.jpeg';
import RotatingBadge from '../components/RotatingBadge';
import CurveDivider from '../components/CurveDivider';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-end overflow-hidden bg-forest">
      {/* Full-bleed background photo */}
      <div className="absolute inset-0">
        <img src={komal} alt="Komal Sheth" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/55 to-forest/10" />
        <div className="absolute inset-0 bg-forest/10" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 md:pb-24 pt-40">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-linen-200 text-xs sm:text-sm tracking-[0.3em] uppercase mb-5"
          >
            {heroData.roles}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="font-display text-6xl sm:text-7xl lg:text-8xl font-medium text-paper leading-[0.98] mb-6"
          >
            Komal <span className="italic">Sheth</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="font-display italic text-xl sm:text-2xl text-linen-100 leading-snug mb-6 max-w-xl"
          >
            {heroData.statement}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="font-body text-base sm:text-lg text-linen-100 leading-relaxed mb-8 max-w-xl"
          >
            {heroData.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => scrollTo('#presenting')}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-paper hover:bg-linen-50 text-forest font-body text-sm font-semibold tracking-wide rounded-full transition-colors duration-300"
            >
              <PlayCircle size={16} />
              {heroData.ctaPrimary}
            </button>
            <button
              onClick={() => scrollTo('#contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-paper/50 text-paper hover:bg-paper/10 font-body text-sm font-semibold tracking-wide rounded-full transition-colors duration-300"
            >
              {heroData.ctaSecondary}
              <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Rotating booking badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="hidden sm:block absolute bottom-10 right-8 lg:right-12 z-20"
      >
        <RotatingBadge onClick={() => scrollTo('#contact')} />
      </motion.div>

      <CurveDivider fill="#F7F2E4" />
    </section>
  );
}
