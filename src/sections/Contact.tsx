import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Send, CalendarCheck } from 'lucide-react';
import { contactData, contactCopy, heroData } from '../data/portfolio';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: '', email: '', message: '' });
  };

  const socialLinks = [
    { icon: <Mail size={20} />, label: 'Email', href: `mailto:${contactData.email}` },
    { icon: <Linkedin size={20} />, label: 'LinkedIn', href: contactData.linkedin },
  ];

  const inputClasses =
    'w-full bg-paper border border-linen-200 rounded-xl px-5 py-3.5 text-ink font-body text-sm placeholder:text-ink-soft/60 focus:outline-none focus:border-forest/60 focus:ring-1 focus:ring-forest/20 transition-colors';

  return (
    <section id="contact" className="py-20 md:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-ink-soft/50" />
            <span className="font-body text-xs font-semibold tracking-[0.25em] uppercase text-ink-soft">
              {contactCopy.eyebrow}
            </span>
            <span className="h-px w-8 bg-ink-soft/50" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-ink mb-4">
            {contactCopy.title}
          </h2>
          <p className="font-body text-ink-soft text-base md:text-lg max-w-xl mx-auto">
            {contactCopy.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Contact panel */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 bg-forest rounded-[24px] p-8 flex flex-col"
          >
            <div className="mb-8">
              <h3 className="font-display text-2xl text-paper font-medium mb-2">Komal Sheth</h3>
              <p className="font-body text-linen-200 text-sm">{heroData.roles}</p>
            </div>

            <div className="space-y-4 mb-8">
              <a
                href={`mailto:${contactData.email}`}
                className="flex items-center gap-3 text-linen-100 hover:text-paper transition-colors font-body text-sm"
              >
                <Mail size={16} />
                {contactData.email}
              </a>
            </div>

            <a
              href={`mailto:${contactData.email}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-paper hover:bg-linen-50 text-forest font-body text-sm font-semibold tracking-wide rounded-full transition-colors duration-300 mb-8 w-full sm:w-auto"
            >
              <CalendarCheck size={16} />
              {contactCopy.ctaPrimary}
            </a>

            <div className="flex gap-3 mt-auto">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border border-linen-500/40 flex items-center justify-center text-linen-100 hover:bg-paper hover:text-forest hover:border-paper transition-all duration-300"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClasses}
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClasses}
                  required
                />
              </div>
              <textarea
                placeholder="Your Message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputClasses} resize-none`}
                required
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-8 py-4 bg-forest hover:bg-forest-600 text-paper font-body font-semibold rounded-full transition-colors duration-300 w-full sm:w-auto justify-center"
              >
                <Send size={16} />
                {submitted ? 'Message Sent!' : contactCopy.ctaSecondary}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
