import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import type { Testimonial } from '../data/portfolio';

interface Props {
  testimonial: Testimonial;
  index: number;
}

export default function TestimonialCard({ testimonial, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-paper rounded-[24px] p-8 border border-linen-200/50"
    >
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={14} className="fill-gold-500 text-gold-500" />
        ))}
      </div>
      <p className="font-body text-ink-soft leading-relaxed mb-6 italic">
        &ldquo;{testimonial.review}&rdquo;
      </p>
      <div className="flex items-center gap-4">
        <img
          src={testimonial.photo}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover"
          loading="lazy"
        />
        <div>
          <p className="font-body font-semibold text-ink">{testimonial.name}</p>
          <p className="font-body text-sm text-ink-soft">{testimonial.designation}</p>
        </div>
      </div>
    </motion.div>
  );
}
