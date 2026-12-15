import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { navigateToSection } from '../utils/navigation';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

const SECTIONS = [
  {
    id: 'scope',
    title: 'Scope and purpose',
    body: 'This policy applies to the processing of customers’ personal data across the Ola Group. It explains what information we collect, why we collect it, how we handle it, who is responsible for it, and how you can exercise your rights.',
  },
  {
    id: 'collect',
    title: 'Information we collect',
    body: 'Depending on whether you create an account, book a test ride, place an order or use your scooter, we may collect your name, email address, phone number, date of birth, address and location (including GPS), photographs, emergency contact details, billing and shipping information, login credentials, IP address, order and vehicle details, driving licence or other ID proof, telematics and usage data, payment history and insurance documents.',
  },
  {
    id: 'use',
    title: 'How we use your information',
    body: 'We use your information to create and manage your account, provide product information, arrange test rides, process orders and deliveries, offer support and servicing, improve vehicle performance and safety, inform you about updates and offers, conduct research and analytics, and comply with legal obligations. Where required, we ask for your consent and you may withdraw it at any time.',
  },
  {
    id: 'sharing',
    title: 'Sharing and transfers',
    body: 'We may share information with dealers, service providers, analytics partners, corporate affiliates and, where required, government or public authorities. International transfers are made only with appropriate safeguards as required by law. We do not sell your personal data.',
  },
  {
    id: 'cookies',
    title: 'Cookies and tracking',
    body: 'We use cookies and similar technologies for security, analytics and personalisation. You can accept, reject or withdraw cookie consent at any time through your browser or app settings. Disabling cookies may affect some features of the website or app.',
  },
  {
    id: 'rights',
    title: 'Your rights',
    body: 'You may access a copy of your information, verify and rectify it, withdraw consent, object to certain processing, request erasure, and ask for your data to be ported. To exercise these rights, write to the Data Protection Officer at dpo@olaelectric.com. We aim to respond within 30 days.',
  },
  {
    id: 'retention',
    title: 'Retention and complaints',
    body: 'We retain personal data only as long as necessary for the purposes described in this policy, including the duration of the customer relationship and warranty period, or as required by law. If you have a concern about how we handle your data, contact dpo@olaelectric.com or legal@olaelectric.com. You may also lodge a complaint with the relevant supervisory authority.',
  },
];

export default function PrivacyPolicyPage() {
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.7, delay, ease: EDITORIAL_EASE },
        };

  return (
    <main className="relative overflow-hidden bg-black pt-32 pb-20 md:pt-40 md:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 42% at 50% 0%, rgba(255,255,255,0.06), transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8 md:px-12">
        <motion.div {...reveal(0)}>
          <div className="inline-flex items-center gap-3">
            <ShieldCheck size={16} className="text-white/80" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-neutral-300">
              Legal · Privacy
            </span>
          </div>
          <h1 className="section-title mt-5">Privacy Policy</h1>
          <p className="mt-5 text-[15px] leading-relaxed text-white/60 sm:text-base">
            How information is collected, used and protected when you interact with Ola Electric —
            whether you browse this studio, book a test ride or use an Ola scooter.
          </p>
          <p className="mt-4 rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-3 text-[12px] leading-relaxed text-white/50">
            This page summarises Ola Electric&apos;s official privacy policy for your convenience.
            The official document linked below is the governing version.
          </p>
        </motion.div>

        <div className="mt-10 space-y-4">
          {SECTIONS.map((section, idx) => (
            <motion.article
              key={section.id}
              {...reveal(0.04 + idx * 0.03)}
              className="card p-6 sm:p-8"
            >
              <div className="flex items-baseline gap-4">
                <span className="text-[11px] tabular-nums text-white/30">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                  {section.title}
                </h2>
              </div>
              <p className="mt-3 pl-[30px] text-[14px] leading-relaxed text-white/62 sm:text-[15px]">
                {section.body}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div {...reveal(0.2)} className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="https://www.olaelectric.com/policy"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <span>Read official policy</span>
            <ArrowUpRight size={14} strokeWidth={2.3} />
          </a>
          <a
            href="/"
            onClick={(e) => navigateToSection('home', e)}
            className="btn-ghost"
          >
            Back to home
          </a>
        </motion.div>
      </div>
    </main>
  );
}
