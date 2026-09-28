import { motion } from 'framer-motion';

interface Props {
  label?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  align?: 'center' | 'left';
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  light = false,
  align = 'center',
}: Props) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={`mb-12 md:mb-16 ${isCenter ? 'text-center mx-auto' : 'text-left'}`}
    >
      {label && (
        <div className={`flex items-center gap-3 mb-4 ${isCenter ? 'justify-center' : 'justify-start'}`}>
          <span className={`h-px w-8 ${light ? 'bg-linen-400' : 'bg-ink-soft/50'}`} />
          <span
            className={`font-body text-xs font-semibold tracking-[0.25em] uppercase ${
              light ? 'text-linen-300' : 'text-ink-soft'
            }`}
          >
            {label}
          </span>
          {isCenter && <span className={`h-px w-8 ${light ? 'bg-linen-400' : 'bg-ink-soft/50'}`} />}
        </div>
      )}
      <h2
        className={`font-display text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.1] ${
          subtitle ? 'mb-4' : ''
        } ${light ? 'text-paper' : 'text-ink'}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`font-body text-base md:text-lg leading-relaxed ${
            isCenter ? 'max-w-2xl mx-auto' : 'max-w-2xl'
          } ${light ? 'text-linen-200' : 'text-ink-soft'}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
