import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import GalleryModal from '../components/GalleryModal';
import ArrowButton from '../components/ArrowButton';
import Grain from '../components/Grain';
import { onCameraIntro, onCameraCategories } from '../data/portfolio';

/** "On Camera" — screen and media work: interviews, digital & TV hosting. */
export default function OnCamera() {
  const [activeGallery, setActiveGallery] = useState<string | null>(null);
  const active = onCameraCategories.find((c) => c.id === activeGallery);

  return (
    <section id="on-camera" className="relative py-20 md:py-28 bg-forest overflow-hidden">
      <Grain />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          label={onCameraIntro.eyebrow}
          title={onCameraIntro.title}
          subtitle={onCameraIntro.subtitle}
          light
        />

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {onCameraCategories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => setActiveGallery(cat.id)}
              className="group cursor-pointer relative rounded-[28px] overflow-hidden aspect-[4/3]"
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
              <div className="absolute inset-0 p-6 flex items-end justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl md:text-2xl text-paper leading-snug mb-1">
                    {cat.title}
                  </h3>
                  <p className="font-body text-xs tracking-wide uppercase text-linen-200">
                    {cat.gallery.length} items
                  </p>
                </div>
                <ArrowButton variant="onImage" onClick={() => setActiveGallery(cat.id)} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {active && (
        <GalleryModal
          title={active.title}
          items={active.gallery}
          isOpen={!!activeGallery}
          onClose={() => setActiveGallery(null)}
        />
      )}
    </section>
  );
}
