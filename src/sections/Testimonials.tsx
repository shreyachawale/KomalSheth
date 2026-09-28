import SectionHeader from '../components/SectionHeader';
import TestimonialCard from '../components/TestimonialCard';
import Grain from '../components/Grain';
import { testimonials } from '../data/portfolio';

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 md:py-28 bg-forest overflow-hidden">
      <Grain />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          label="Testimonials"
          title="What Clients Say"
          subtitle="Trusted by brands, loved by audiences — hear what people have to say about working with Komal."
          light
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
