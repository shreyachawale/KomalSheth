import { motion } from 'framer-motion';
import { Sparkles, Calendar } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { tarotData } from '../data/portfolio';

export default function TarotReading() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="tarot" className="py-20 md:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="rounded-[28px] overflow-hidden"
          >
            <img
              src={tarotData.image}
              alt="Tarot Card Reading"
              className="w-full aspect-[4/3] object-cover"
              loading="lazy"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <SectionHeader
              label="Tarot"
              title={tarotData.title}
              subtitle={tarotData.description}
              align="left"
            />

            <div className="flex flex-col items-start gap-5">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-paper border border-linen-200 rounded-full text-sm font-body font-medium text-ink-soft">
                <Sparkles size={14} />
                {tarotData.badge}
              </span>

              <button
                onClick={() => scrollTo('#contact')}
                className="inline-flex items-center gap-2 px-8 py-4 bg-forest hover:bg-forest-600 text-paper font-body font-semibold rounded-full transition-colors duration-300 text-base"
              >
                <Calendar size={18} />
                {tarotData.cta}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
