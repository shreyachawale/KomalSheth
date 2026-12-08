import { motion } from 'framer-motion';
import {
  Mic2,  Tv,
  Heart,
  TrendingUp,
  Newspaper,
  Users,
  Star,
} from 'lucide-react';
import Grain from '../components/Grain';

const capabilities = [
  { icon: Mic2, label: 'Live Event Hosting', tone: 'paper' },
  { icon: Tv, label: 'Digital & TV Shows', tone: 'gold' },
  { icon: Heart, label: 'Wedding Emceeing', tone: 'linen' },
  { icon: TrendingUp, label: 'Business Development', tone: 'paper' },
  { icon: Newspaper, label: 'Publishing Services', tone: 'linen' },
  { icon: Users, label: 'Workshop Facilitation', tone: 'gold' },
  { icon: Star, label: 'Celebrity & HNI Events', tone: 'paper' },
  { icon: Mic2, label: 'Voiceover/Dubbing', tone: 'gold' },
] as const;

const TONE_CLASSES: Record<string, string> = {
  paper: 'bg-paper text-forest',
  gold: 'bg-gold-400 text-forest-700',
  linen: 'bg-linen-100 text-forest',
};

const ORBIT_DURATION = 42; // seconds for one full lap around the envelope

export default function Capabilities() {
  return (
    <section className="relative bg-forest py-20 md:py-28 overflow-hidden">
      <Grain />

      {/* Giant watermark word for depth */}
      <p
        aria-hidden="true"
        className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display italic text-[16rem] text-paper/[0.035] whitespace-nowrap select-none pointer-events-none leading-none"
      >
        Range
      </p>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-linen-400" />
            <p className="font-body text-xs font-semibold tracking-[0.25em] uppercase text-linen-300">
              Capabilities
            </p>
            <span className="h-px w-8 bg-linen-400" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-paper leading-[1.1] max-w-2xl mx-auto mb-4">
            What Komal brings to <span className="italic">every</span> stage
          </h2>
          <p className="font-body text-linen-200 text-base max-w-lg mx-auto">
            A toolkit gathered across a decade on stage and off it.
          </p>
        </motion.div>

        {/* Orbit stage: tags circling continuously around the envelope */}
        <div className="relative mx-auto h-[380px] sm:h-[420px] md:h-[480px] lg:h-[820px]">
          {capabilities.map(({ icon: Icon, label, tone }, i) => {
            const startAngle = -90 + i * (360 / capabilities.length);
            return (
              // Zero-size anchor pinned exactly at the orbit's centre — every rotation
              // below pivots around this single point, not around any element's own box.
              <div key={label} className="absolute left-1/2 top-1/2 z-30" style={{ width: 0, height: 0 }}>
                <motion.div
                  initial={{ rotate: startAngle }}
                  animate={{ rotate: startAngle + 360 }}
                  transition={{ duration: ORBIT_DURATION, repeat: Infinity, ease: 'linear' }}
                  style={{ transformOrigin: '0 0', width: 'max-content' }}
                >
                  <div className="translate-x-[105px] sm:translate-x-[150px] md:translate-x-[200px] lg:translate-x-[330px]">
                    <motion.div
                      initial={{ rotate: -startAngle }}
                      animate={{ rotate: -startAngle - 360 }}
                      transition={{ duration: ORBIT_DURATION, repeat: Infinity, ease: 'linear' }}
                      style={{ transformOrigin: '0 0', x: '-50%', y: '-50%', width: 'max-content' }}
                    >
                      <motion.div
                        initial={{ opacity: 0, scale: 0.4 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{
                          duration: 0.5,
                          delay: 0.1 + i * 0.06,
                          type: 'spring',
                          stiffness: 180,
                          damping: 14,
                        }}
                        whileHover={{ scale: 1.15 }}
                        className={`flex items-center justify-center gap-0 lg:gap-2 p-2.5 lg:px-4 lg:py-2.5 rounded-full lg:rounded-2xl shadow-lg ring-1 ring-black/5 z-20 cursor-default ${TONE_CLASSES[tone]}`}
                      >
                        <Icon size={15} strokeWidth={1.75} className="flex-shrink-0 lg:w-[13px] lg:h-[13px]" />
                        <span className="sr-only lg:not-sr-only font-body text-xs font-semibold tracking-wide whitespace-nowrap">
                          {label}
                        </span>
                      </motion.div>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            );
          })}

          {/* Envelope, centered at the hub of the orbit */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[170px] sm:w-[260px] md:w-[420px]">
            {/* Grounding shadow beneath the envelope */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-2 w-[78%] h-6 md:h-8 bg-black/35 blur-2xl rounded-full" />

            {/* Flap, standing open behind the envelope body */}
            <svg
              viewBox="0 0 200 100"
              preserveAspectRatio="none"
              className="absolute left-1/2 -translate-x-1/2 bottom-[58%] w-[94%] aspect-[2/1] drop-shadow-[0_6px_10px_rgba(20,28,17,0.3)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F2EEDD" />
                  <stop offset="100%" stopColor="#D7DEC8" />
                </linearGradient>
              </defs>
              <polygon
                points="100,3 197,97 3,97"
                fill="url(#flapGrad)"
                stroke="#20291B"
                strokeOpacity="0.18"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>

            {/* Envelope body */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="relative z-10 aspect-[3/2] rounded-2xl shadow-[0_35px_60px_-25px_rgba(10,15,8,0.55)]"
            >
              {/* Clipped inner face: gradient, seam, texture, stamp, caption */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden bg-gradient-to-br from-paper via-paper to-linen-50 border border-forest/10">
                {/* soft top-left sheen */}
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/40 rounded-full blur-2xl" />

                {/* pocket seam, echoing the flap's fold */}
                <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
                  <polygon points="0,0 150,110 300,0" fill="#20291B" fillOpacity="0.03" />
                  <path d="M0,0 L150,110 L300,0" fill="none" stroke="#20291B" strokeOpacity="0.14" strokeWidth="1.5" />
                </svg>

                {/* postage-stamp corner detail, tucked in the empty lower corner */}
                <div className="absolute bottom-4 right-4 md:bottom-5 md:right-5 w-9 h-11 md:w-11 md:h-14 rounded-[3px] border-[1.5px] border-dashed border-forest/25 bg-paper/70 flex items-center justify-center rotate-[7deg] shadow-sm">
                  <Star size={14} className="text-forest/35" strokeWidth={1.5} />
                </div>

                {/* caption */}
                <div className="absolute inset-x-0 bottom-5 md:bottom-7 flex flex-col items-center gap-2">
                  <span className="h-px w-10 bg-gold-500/40" />
                  <span className="font-display italic text-base md:text-xl text-ink-soft/70">
                    Skills &amp; Software
                  </span>
                </div>
              </div>

              {/* Wax-seal monogram, sitting on the seam where the flap meets the body */}
              <div className="absolute left-1/2 -translate-x-1/2 -top-6 md:-top-7 w-12 h-12 md:w-14 md:h-14 rounded-full bg-gold-400 ring-[3px] ring-paper shadow-[0_6px_14px_rgba(20,28,17,0.35)] flex items-center justify-center">
                <span className="font-display italic text-base md:text-lg text-forest-700">KS</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
