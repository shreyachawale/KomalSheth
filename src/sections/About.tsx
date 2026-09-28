import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Award, Languages as LanguagesIcon } from 'lucide-react';
import { aboutData } from '../data/portfolio';

/** Highlights any `[...]` placeholder text inline so unverified copy is easy to spot. */
function renderConfirmable(text: string): ReactNode {
  const parts = text.split(/(\[[^\]]+\])/g);
  return parts.map((part, i) =>
    part.startsWith('[') && part.endsWith(']') ? (
      <span
        key={i}
        className="inline-block px-1.5 py-0.5 mx-0.5 rounded-md bg-gold-400/20 text-gold-500 text-[0.85em] font-semibold not-italic align-baseline"
      >
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="flex items-start gap-3 max-w-3xl mx-auto mb-14 rounded-2xl border border-gold-500/30 bg-gold-400/10 px-5 py-4"
        >
          <AlertCircle size={18} className="text-gold-500 flex-shrink-0 mt-0.5" />
          <p className="font-body text-sm text-ink-soft leading-relaxed">
            <span className="font-semibold text-ink">Draft content.</span> The bio, stats,
            milestones and languages below are placeholders — please confirm the exact details
            before this section goes live.
          </p>
        </motion.div>

        <div className="flex items-center gap-3 mb-4 justify-center">
          <span className="h-px w-8 bg-ink-soft/50" />
          <span className="font-body text-xs font-semibold tracking-[0.25em] uppercase text-ink-soft">
            {aboutData.eyebrow}
          </span>
          <span className="h-px w-8 bg-ink-soft/50" />
        </div>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-ink text-center mb-14 leading-[1.1]">
          {aboutData.title}
        </h2>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 mb-16">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-5"
          >
            {aboutData.bio.map((paragraph, i) => (
              <p key={i} className="font-body text-ink-soft text-base md:text-lg leading-relaxed">
                {renderConfirmable(paragraph)}
              </p>
            ))}

            <div className="pt-6">
              <div className="flex items-center gap-2 mb-4">
                <LanguagesIcon size={16} className="text-ink-soft" />
                <p className="font-body text-xs font-semibold uppercase tracking-widest text-ink-soft">
                  Languages
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                {aboutData.languages.map((lang) => (
                  <span
                    key={lang}
                    className="font-body text-sm px-4 py-1.5 rounded-full border border-forest/20 text-forest font-medium bg-forest/[0.04]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
              <p className="font-body text-sm text-ink-soft/80 leading-relaxed">
                {aboutData.languagesCaption}
              </p>
              <p className="font-body text-xs text-gold-500 mt-2 italic">{aboutData.languagesNote}</p>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="grid grid-cols-2 gap-4">
              {aboutData.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-linen-200 bg-paper px-5 py-6 text-center"
                >
                  <p className="font-display text-3xl text-ink font-medium mb-1">
                    {renderConfirmable(stat.value)}
                  </p>
                  <p className="font-body text-xs uppercase tracking-widest text-ink-soft">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <p className="font-body text-xs text-gold-500 mt-3 italic text-center">
              {aboutData.statsNote}
            </p>
          </motion.div>
        </div>

        {/* Milestones */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="flex items-center gap-2 mb-6 justify-center">
            <Award size={16} className="text-ink-soft" />
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-ink-soft">
              Milestones & Recognition
            </p>
          </div>
          <ul className="space-y-4">
            {aboutData.milestones.map((milestone, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-forest/50 flex-shrink-0" />
                <p className="font-body text-ink-soft leading-relaxed">
                  {renderConfirmable(milestone)}
                </p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
