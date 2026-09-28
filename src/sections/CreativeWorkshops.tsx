import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import GalleryModal from '../components/GalleryModal';
import ArrowButton from '../components/ArrowButton';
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
              onClick={() => setActiveGallery(cat.id)}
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
                <ArrowButton variant="onImage" size={38} onClick={() => setActiveGallery(cat.id)} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured client */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="bg-paper rounded-[28px] overflow-hidden border border-linen-200 mb-16"
        >
          <div className="grid md:grid-cols-2 items-center">
            <div className="aspect-video md:aspect-auto md:h-full">
              <img
                src={eventsFeaturedClient.logo}
                alt={eventsFeaturedClient.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-8 md:p-12">
              <span className="font-body text-xs font-semibold tracking-[0.25em] uppercase text-ink-soft mb-3 block">
                Featured Client
              </span>
              <h3 className="font-display text-3xl text-ink font-medium mb-4">
                {eventsFeaturedClient.name}
              </h3>
              <p className="font-body text-ink-soft leading-relaxed">
                {eventsFeaturedClient.description}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Client showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="font-display text-2xl text-center text-ink font-medium mb-10">
            Client Showcase
          </h3>
          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {eventsClients.map((client, i) => (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-paper rounded-[24px] overflow-hidden border border-linen-200/60 group"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  {client.video ? (
                    <video
                      src={client.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <img
                      src={client.image}
                      alt={client.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
                <div className="p-6">
                  <h4 className="font-display text-lg text-ink font-medium mb-2">{client.name}</h4>
                  <p className="font-body text-sm text-ink-soft leading-relaxed mb-4">
                    {client.description}
                  </p>
                  {client.caseStudy && (
                    <button
                      onClick={() => setCaseStudy({ name: client.name, study: client.caseStudy! })}
                      className="inline-flex items-center gap-1.5 text-sm font-body font-medium text-ink hover:text-ink-soft transition-colors"
                    >
                      View Case Study
                      <ArrowUpRight size={14} />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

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
