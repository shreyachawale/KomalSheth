import { motion } from 'framer-motion';
import ArrowButton from '../components/ArrowButton';
import {
  heroData,
  presentingCategories,
  eventsWorkshops,
  publishingClients,
  onCameraCategories,
} from '../data/portfolio';

const tiles = [
  {
    id: 'presenting',
    title: 'Presenting',
    image: presentingCategories[0]?.coverImage,
    video: presentingCategories[0]?.video,
  },
  {
    id: 'events',
    title: 'Events',
    image: eventsWorkshops[0]?.coverImage,
    video: eventsWorkshops[0]?.video,
  },
  {
    id: 'publishing',
    title: 'Publishing',
    image: publishingClients[0]?.image,
    video: publishingClients[0]?.video,
  },
  {
    id: 'on-camera',
    title: 'On Camera',
    image: onCameraCategories[0]?.coverImage,
    video: onCameraCategories[0]?.video,
  },
];

export default function Highlights() {
  const scrollTo = (id: string) => {
    document.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-end mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-ink-soft/50" />
              <span className="font-body text-xs font-semibold tracking-[0.25em] uppercase text-ink-soft">
                What I Do
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-ink leading-[1.1]">
              Four stages. <span className="italic">One presence.</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-body text-ink-soft text-base md:text-lg leading-relaxed"
          >
            {heroData.intro}
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tiles.map((tile, i) => (
            <motion.div
              key={tile.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => scrollTo(tile.id)}
              className="group cursor-pointer relative rounded-[28px] overflow-hidden aspect-[4/5]"
            >
              {tile.video ? (
                <video
                  src={tile.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <img
                  src={tile.image}
                  alt={tile.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/10 to-transparent" />
              <span className="absolute top-4 left-5 font-display italic text-4xl text-paper/50">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="absolute inset-0 p-5 flex items-end justify-between gap-3">
                <h3 className="font-display text-lg text-paper leading-snug">{tile.title}</h3>
                <ArrowButton variant="onImage" onClick={() => scrollTo(tile.id)} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
