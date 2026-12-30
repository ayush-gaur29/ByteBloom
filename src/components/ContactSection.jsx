import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, MessageSquare, Send } from 'lucide-react';
import { fadeInUp, VIEWPORT_CONFIG } from '../animations/variants';
import { STUDIO_INFO } from '../data/navigation';
import { SERVICES } from '../data/services';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { Button } from './ui/Button';
import { SectionLabel } from './ui/SectionLabel';

const INITIAL_FORM = {
  name: '',
  email: '',
  company: '',
  service: SERVICES[0].title,
  details: '',
};

export function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.details.trim() || formData.details.trim().length < 10) {
      nextErrors.details = 'Please share a brief overview (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError('');

    if (!isSupabaseConfigured || !supabase) {
      setSubmitError('Supabase is not configured. Check your environment variables.');
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('project_inquiries').insert([
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim() || null,
          service: formData.service,
          details: formData.details.trim(),
        },
      ]);

      if (error) {
        setSubmitError(error.message || 'Unable to submit inquiry. Please try again.');
        return;
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(err?.message || 'Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#ECF0E6] py-24 text-[#0B1912] sm:py-32"
    >
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl border border-[#0B1912]/12 bg-white shadow-[0_24px_60px_rgba(11,25,18,0.08)] lg:grid-cols-12">
          {/* Left Neon-Lime Creative Panel */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="flex flex-col justify-between bg-[#C8FF00] p-8 text-[#0B1912] sm:p-12 lg:col-span-5"
          >
            <div>
              <SectionLabel tone="lime">START A CONVERSATION</SectionLabel>
              <h2 className="mt-6 font-display text-3xl font-bold leading-[1.06] tracking-tight text-[#0B1912] sm:text-5xl">
                Have an idea?
                <br />
                Let&apos;s make it bloom.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#0B1912]/80">
                Whether you need a website, a web application or a complete
                digital solution, let&apos;s build something meaningful together.
              </p>
            </div>

            <div className="mt-10 space-y-4 border-t border-[#0B1912]/15 pt-8">
              <a
                href={`mailto:${STUDIO_INFO.emailPlaceholder}`}
                className="group flex items-center gap-3.5 transition-opacity hover:opacity-80"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1912] text-[#C8FF00]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0B1912]/65">
                    Email
                  </p>
                  <p className="font-display text-sm font-bold text-[#0B1912]">
                    {STUDIO_INFO.emailPlaceholder}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${STUDIO_INFO.whatsappPlaceholder.replace(/\s+/g, '')}`}
                className="group flex items-center gap-3.5 transition-opacity hover:opacity-80"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1912] text-[#C8FF00]">
                  <MessageSquare className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0B1912]/65">
                    Phone / WhatsApp
                  </p>
                  <p className="font-display text-sm font-bold text-[#0B1912]">
                    {STUDIO_INFO.whatsappPlaceholder}
                  </p>
                </div>
              </a>

              <div className="flex flex-wrap items-center gap-2.5 pt-3">
                {STUDIO_INFO.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0B1912]/20 bg-[#0B1912]/8 text-[#0B1912] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B1912] hover:text-[#C8FF00]"
                  >
                    {social.id === 'instagram' && (
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    )}
                    {social.id === 'linkedin' && (
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect width="4" height="12" x="2" y="9" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    )}
                    {social.id === 'whatsapp' && (
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                      </svg>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Light Form Card */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="bg-white p-8 sm:p-12 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center py-8">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B1912] text-[#C8FF00]">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold text-[#0B1912] sm:text-3xl">
                  Project brief submitted.
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#42594D] sm:text-base">
                  Thank you, <span className="font-semibold text-[#0B1912]">{formData.name}</span>.
                  Your inquiry for{' '}
                  <span className="font-semibold text-[#185A38]">{formData.service}</span>{' '}
                  has been saved to our database and we will get back to you shortly.
                </p>
                <div className="mt-8">
                  <Button
                    variant="forest"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData(INITIAL_FORM);
                    }}
                  >
                    Send Another Brief
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#42594D]"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange('name')}
                      placeholder="Your full name"
                      className="mt-2 w-full rounded-xl border border-[#0B1912]/15 bg-[#F5F7F2] px-4 py-3 text-sm text-[#0B1912] placeholder-[#42594D]/55 focus:border-[#185A38] focus:bg-white focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-[#185A38]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#42594D]"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange('email')}
                      placeholder="you@company.com"
                      className="mt-2 w-full rounded-xl border border-[#0B1912]/15 bg-[#F5F7F2] px-4 py-3 text-sm text-[#0B1912] placeholder-[#42594D]/55 focus:border-[#185A38] focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-[#185A38]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#42594D]"
                    >
                      Company
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange('company')}
                      placeholder="Business or organization"
                      className="mt-2 w-full rounded-xl border border-[#0B1912]/15 bg-[#F5F7F2] px-4 py-3 text-sm text-[#0B1912] placeholder-[#42594D]/55 focus:border-[#185A38] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#42594D]"
                    >
                      Required Service
                    </label>
                    <select
                      id="contact-service"
                      value={formData.service}
                      onChange={handleChange('service')}
                      className="mt-2 w-full rounded-xl border border-[#0B1912]/15 bg-[#F5F7F2] px-4 py-3 text-sm text-[#0B1912] focus:border-[#185A38] focus:bg-white focus:outline-none"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#42594D]"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="contact-details"
                    rows={4}
                    value={formData.details}
                    onChange={handleChange('details')}
                    placeholder="Tell us about your goals, timeline, and what you're looking to build..."
                    className="mt-2 w-full rounded-xl border border-[#0B1912]/15 bg-[#F5F7F2] px-4 py-3 text-sm text-[#0B1912] placeholder-[#42594D]/55 focus:border-[#185A38] focus:bg-white focus:outline-none"
                  />
                  {errors.details && (
                    <p className="mt-1.5 text-xs font-medium text-[#185A38]">
                      {errors.details}
                    </p>
                  )}
                </div>

                {submitError && (
                  <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                    {submitError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <Button
                    type="submit"
                    variant="forest"
                    showArrow={false}
                    disabled={isSubmitting}
                  >
                    <span className="inline-flex items-center gap-2">
                      <span>{isSubmitting ? 'Sending...' : 'Start a Project'}</span>
                      <Send className="h-4 w-4" />
                    </span>
                  </Button>
                  <span className="text-xs text-[#42594D]">
                    By submitting, you agree to our{' '}
                    <Link
                      to="/privacy-policy"
                      className="font-semibold text-[#185A38] underline underline-offset-4 hover:text-[#0B1912]"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
