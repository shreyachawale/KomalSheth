import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import GalleryModal from '../components/GalleryModal';
import CaseStudyModal from '../components/CaseStudyModal';
import CategoryExplorer from '../components/CategoryExplorer';
import { eventsIntro, eventsWorkshops, eventsFeaturedClient, eventsClients } from '../data/portfolio';
import { eventsExplorerCategories } from '../data/eventsCategories';

/** "Events" — event curation, workshops, experiential & brand activations. */
export default function CreativeWorkshops() {
  const [activeGallery, setActiveGallery] = useState<string | null>(null);
  const [caseStudy, setCaseStudy] = useState<{ name: string; study: string } | null>(null);
  const active = eventsWorkshops.find((c) => c.id === activeGallery);

  return (
    <section id="events" className="py-20 md:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          label={eventsIntro.eyebrow}
          title={eventsIntro.title}
          subtitle={eventsIntro.subtitle}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {eventsWorkshops.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group cursor-pointer relative rounded-[28px] overflow-hidden aspect-[3/4]"
            >
              {cat.video ? (
                <video
                  src={cat.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <img
                  src={cat.coverImage}
                  alt={cat.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/10 to-transparent" />
              <div className="absolute inset-0 p-5 flex items-end justify-between gap-2">
                <h3 className="font-display text-lg text-paper leading-snug">{cat.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Brand & event portfolio explorer */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <CategoryExplorer categories={eventsExplorerCategories} embedded />
        </motion.div>
      </div>

      {active && (
        <GalleryModal
          title={active.title}
          items={active.gallery}
          isOpen={!!activeGallery}
          onClose={() => setActiveGallery(null)}
        />
      )}

      {caseStudy && (
        <CaseStudyModal
          clientName={caseStudy.name}
          caseStudy={caseStudy.study}
          isOpen={!!caseStudy}
          onClose={() => setCaseStudy(null)}
        />
      )}
    </section>
  );
}
