import { motion } from 'framer-motion';
import { brandStatement } from '../data/portfolio';

export default function PullQuote() {
  return (
    <section className="bg-ivory py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="block h-px w-14 bg-ink-soft/40 mx-auto mb-8" />
          <p className="font-display italic text-2xl md:text-3xl lg:text-4xl text-ink leading-snug mb-8 text-balance">
            {brandStatement}
          </p>
          <p className="font-body text-sm tracking-[0.25em] uppercase text-ink-soft">
            Komal Sheth
          </p>
        </motion.div>
      </div>
    </section>
  );
}
