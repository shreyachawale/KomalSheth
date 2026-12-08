import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, BookOpen, Newspaper, ArrowUpRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import CaseStudyModal from '../components/CaseStudyModal';
import CategoryExplorer from '../components/CategoryExplorer';
import Grain from '../components/Grain';
import { publishingIntro, publishingServices, publishingClients } from '../data/portfolio';
import { publishingExplorerCategories } from '../data/publishingCategories';

const serviceIcons = [TrendingUp, BookOpen, Newspaper];

/** "Publishing" — content, PR, branding & editorial work. */
export default function BusinessConsultant() {
  const [caseStudy, setCaseStudy] = useState<{ name: string; study: string } | null>(null);

  return (
    <section id="publishing" className="relative py-20 md:py-28 bg-forest overflow-hidden">
      <Grain />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          label={publishingIntro.eyebrow}
          title={publishingIntro.title}
          subtitle={publishingIntro.subtitle}
          light
        />

        {/* Services */}
        <div className="grid sm:grid-cols-3 gap-8 mb-20">
          {publishingServices.map((service, i) => {
            const Icon = serviceIcons[i];
            return (
              <motion.div
                key={service}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center gap-4"
              >
                <div className="w-16 h-16 rounded-full border border-linen-500/40 flex items-center justify-center text-linen-100">
                  <Icon size={26} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-lg text-paper font-medium">{service}</h3>
              </motion.div>
            );
          })}
        </div>

        {/* Client showcase */}
        {/* {publishingClients.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h3 className="font-display text-2xl text-center text-paper font-medium mb-10">
              Client Showcase
            </h3>
            <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {publishingClients.map((client, i) => (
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
        )} */}

        {/* Brand & publishing portfolio explorer */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <CategoryExplorer categories={publishingExplorerCategories} />
        </motion.div>
      </div>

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
