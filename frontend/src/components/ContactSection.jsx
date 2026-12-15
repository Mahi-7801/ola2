import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  MapPin,
  Mail,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { STUDIO_CONTACT, WHATSAPP_URL, whatsappUrlFor } from '../data/scooterData';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

const CONTACT_METHODS = [
  {
    icon: MapPin,
    label: 'Flagship Studio',
    primary: STUDIO_CONTACT.city,
    secondary: STUDIO_CONTACT.address,
  },
  {
    icon: Mail,
    label: 'Direct Concierge',
    primary: STUDIO_CONTACT.email,
    secondary: STUDIO_CONTACT.phone,
  },
  {
    icon: Clock,
    label: 'Viewing Hours',
    primary: STUDIO_CONTACT.hours,
    secondary: 'Walk-ins welcome · Booking preferred',
  },
];

const EMAIL_TYPO_FIXES = {
  gamil: 'gmail',
  gmial: 'gmail',
  gmaill: 'gmail',
  gnail: 'gmail',
  gmailm: 'gmail',
  hotmial: 'hotmail',
  hotmai: 'hotmail',
  yaho: 'yahoo',
  yahoocom: 'yahoo',
  outlok: 'outlook',
  rediffmial: 'rediffmail',
};

export function validateField(name, value) {
  const v = (value || '').trim();

  switch (name) {
    case 'name':
      return v.length < 2 ? 'Enter your full name (at least 2 characters).' : '';
    case 'email': {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        return v.length > 3 ? 'Enter a valid email address (example: name@domain.com).' : '';
      }
      const domainPart = v.split('@')[1]?.split('.')[0]?.toLowerCase();
      if (domainPart && EMAIL_TYPO_FIXES[domainPart]) {
        return `Check your email domain - did you mean ${EMAIL_TYPO_FIXES[domainPart]}.com?`;
      }
      return '';
    }
    case 'phone': {
      if (!v) return '';
      const digits = v.replace(/\D/g, '');
      const local = digits.startsWith('91') && digits.length === 12 ? digits.slice(2) : digits;
      return /^[6-9]\d{9}$/.test(local)
        ? ''
        : 'Enter a valid 10-digit mobile number (example: 9247989125).';
    }
    case 'edition':
      return v.length < 2 ? 'Enter your preferred edition or colour.' : '';
    case 'city':
      return v.length < 2 ? 'Enter your city or preferred studio.' : '';
    case 'notes':
      return v.length < 5 ? 'Add a short message or your preferred time.' : '';
    default:
      return '';
  }
}

export default function ContactSection({ selectedEdition }) {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    edition: selectedEdition || '',
    city: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (selectedEdition) {
      setFormData((prev) => ({ ...prev, edition: selectedEdition }));
    }
  }, [selectedEdition]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    if (error) setError('');
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setFieldErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const fieldNames = ['name', 'email', 'phone', 'edition', 'city', 'notes'];
    const nextErrors = {};
    fieldNames.forEach((key) => {
      nextErrors[key] = validateField(key, formData[key]);
      if (!formData[key].trim()) {
        nextErrors[key] = 'This field is required.';
      }
    });
    setFieldErrors(nextErrors);

    const firstError = fieldNames.map((key) => nextErrors[key]).find(Boolean);
    if (firstError) {
      setError('Please check the highlighted fields before sending.');
      return;
    }
    const fields = [
      ['Name', formData.name],
      ['Email', formData.email],
      ['Phone', formData.phone],
      ['Preferred Edition', formData.edition],
      ['City / Studio', formData.city],
      ['Message / Preferred Time', formData.notes],
    ];

    const lines = [
      'Hi! I would like to book a test ride at Vinayaka OLA Electric Studio.',
      '',
      ...fields.map(([label, value]) => `${label}: ${value.trim() || '-'}`),
      '',
      'Sent from the Vinayaka OLA Electric Studio website.',
    ];

    const url = whatsappUrlFor(lines.join('\n'));
    let opened = false;

    try {
      const popup = window.open(url, '_blank', 'noopener,noreferrer');
      opened = Boolean(popup);
    } catch {
      opened = false;
    }

    if (!opened) {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener,noreferrer';
      document.body.appendChild(link);
      link.click();
      link.remove();
    }

    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.07] bg-gradient-to-b from-[#080808] to-black py-20 md:py-36"
    >
      <div className="ambient-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left Column: Studio Concierge Details */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <span className="eyebrow">04 / Contact & private reservation</span>
            <h2 className="section-title mt-6">Arrange your private ride.</h2>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-white/60">
              Experience the OLA Electric flagship in person. Request a one-on-one studio
              walkthrough, finish consultation, or city test ride at your preferred time.
            </p>

            <div className="mt-10 flex flex-col gap-3">
              {CONTACT_METHODS.map(({ icon: Icon, label, primary, secondary }) => (
                <div
                  key={label}
                  className="group card flex items-start gap-4 p-5 transition-all duration-500 hover:border-white/40"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/25 bg-white/10 text-white transition-colors duration-500 group-hover:bg-white group-hover:text-black">
                    <Icon size={17} strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                      {label}
                    </p>
                    {label === 'Direct Concierge' ? (
                      <a
                        href={`mailto:${STUDIO_CONTACT.email}`}
                        className="mt-1.5 block break-words text-[15px] font-medium text-white transition-colors hover:text-white/80"
                      >
                        {primary}
                      </a>
                    ) : (
                      <p className="mt-1.5 break-words text-[15px] font-medium text-white">
                        {primary}
                      </p>
                    )}
                    {label === 'Direct Concierge' ? (
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block break-words text-[14px] leading-relaxed text-white/50 transition-colors hover:text-white"
                      >
                        {secondary} (Call / WhatsApp)
                      </a>
                    ) : (
                      <p className="mt-1 break-words text-[14px] leading-relaxed text-white/50">
                        {secondary}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 lg:col-start-7"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                className="card p-5 sm:p-10"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-black shadow-glow-white">
                  <CheckCircle2 size={26} strokeWidth={2} />
                </span>
                <p className="eyebrow mt-7">Reservation recorded</p>
                <h3 className="mt-4 break-words font-display text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                  Thank you, {formData.name}.
                </h3>
                <p className="mt-4 break-words text-[15px] leading-relaxed text-white/65">
                  Your request for the{' '}
                  <span className="font-medium text-white">
                    {formData.edition.trim() || 'OLA Flagship'}
                  </span>{' '}
                  is ready. We opened WhatsApp with your booking details pre-filled —
                  just press send and our team will confirm your test ride.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6 w-fit"
                >
                  Open WhatsApp
                  <ArrowUpRight size={14} strokeWidth={2.4} />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-ghost mt-8"
                >
                  <RotateCcw size={14} />
                  Modify request
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="card p-4 sm:p-9"
              >
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5 sm:mb-7">
                  <h3 className="font-display text-lg font-semibold text-white">
                    Reserve your session
                  </h3>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/50">
                    No obligation
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="field-label">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      aria-required="true"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Aarav Mehta"
                      className="field"
                    />
                    {fieldErrors.name && (
                      <p role="alert" className="mt-1.5 flex items-start gap-1.5 text-[11.5px] leading-relaxed text-red-300">
                        <span aria-hidden="true">!</span>
                        <span>{fieldErrors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="field-label">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      aria-required="true"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="name@domain.com"
                      className="field"
                    />
                    {fieldErrors.email && (
                      <p role="alert" className="mt-1.5 flex items-start gap-1.5 text-[11.5px] leading-relaxed text-red-300">
                        <span aria-hidden="true">!</span>
                        <span>{fieldErrors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="field-label">
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      aria-required="true"
                      inputMode="numeric"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="+91 92479 89125"
                      className="field"
                    />
                    {fieldErrors.phone && (
                      <p role="alert" className="mt-1.5 flex items-start gap-1.5 text-[11.5px] leading-relaxed text-red-300">
                        <span aria-hidden="true">!</span>
                        <span>{fieldErrors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-edition" className="field-label">
                      Preferred Studio Edition *
                    </label>
                    <input
                      id="contact-edition"
                      name="edition"
                      type="text"
                      required
                      aria-required="true"
                      value={formData.edition}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Industrial Silver · Passion Red · Jet Black · Midnight Blue"
                      className="field"
                    />
                    {fieldErrors.edition && (
                      <p role="alert" className="mt-1.5 flex items-start gap-1.5 text-[11.5px] leading-relaxed text-red-300">
                        <span aria-hidden="true">!</span>
                        <span>{fieldErrors.edition}</span>
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="contact-city" className="field-label">
                      City / Preferred Studio *
                    </label>
                    <input
                      id="contact-city"
                      name="city"
                      type="text"
                      required
                      aria-required="true"
                      value={formData.city}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Bengaluru · Mumbai · New Delhi"
                      className="field"
                    />
                    {fieldErrors.city && (
                      <p role="alert" className="mt-1.5 flex items-start gap-1.5 text-[11.5px] leading-relaxed text-red-300">
                        <span aria-hidden="true">!</span>
                        <span>{fieldErrors.city}</span>
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="contact-notes" className="field-label">
                      Message or Preferred Time *
                    </label>
                    <textarea
                      id="contact-notes"
                      name="notes"
                      rows={3}
                      required
                      aria-required="true"
                      value={formData.notes}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Share any questions regarding charging setup, range, or delivery timelines."
                      className="field resize-none"
                    />
                    {fieldErrors.notes && (
                      <p role="alert" className="mt-1.5 flex items-start gap-1.5 text-[11.5px] leading-relaxed text-red-300">
                        <span aria-hidden="true">!</span>
                        <span>{fieldErrors.notes}</span>
                      </p>
                    )}
                  </div>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="mt-5 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-[14px] text-red-200"
                  >
                    {error}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/45">
                    Response within 24h
                  </span>
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-black shadow-glow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-200 hover:shadow-glow-white"
                  >
                    <span>Request Ride</span>
                    <ArrowUpRight size={14} strokeWidth={2.4} />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
