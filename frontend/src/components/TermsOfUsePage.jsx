import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, FileText } from 'lucide-react';
import { navigateToSection } from '../utils/navigation';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

const SECTIONS = [
  {
    id: 'acceptance',
    title: 'Acceptance of terms',
    body: 'Accessing or using the Ola Electric application, scooter and related services means you accept these Terms of Use and agree to be bound by them. If you do not agree, you may not use the application or services. These terms may be amended from time to time and continued use constitutes acceptance of the updated terms.',
  },
  {
    id: 'eligibility',
    title: 'Eligibility and account',
    body: 'You must be at least 18 years old and competent to enter into a contract under applicable law. Registration requires accurate, current and complete information. You are responsible for maintaining the confidentiality of your account and passcode, and for all activity that occurs through your account.',
  },
  {
    id: 'services',
    title: 'Services and vehicle features',
    body: 'The services include placing an order, scheduling a test drive, exploring offerings and using app-enabled vehicle features such as lock/unlock, trunk access, Bluetooth pairing, notifications, music controls, status checks and online support. Only one mobile number can be linked to a scooter and one device can be logged in at a time.',
  },
  {
    id: 'permissions',
    title: 'Permissions and safety',
    body: 'Some features require push notifications, Bluetooth and location permissions. You may choose to deny permissions, but certain features may then be unavailable. Keep your passcode secret and change it immediately if you suspect it is known to someone else. Avoid using the default passcode.',
  },
  {
    id: 'warranties',
    title: 'Warranties and acceptable use',
    body: 'Use the services only for personal, lawful purposes. Do not resell, modify, reverse engineer, distribute or misuse the application or services, or introduce harmful code. Services are provided on an “as is” basis and the company is not liable for indirect, incidental or consequential damages arising from use or non-use.',
  },
  {
    id: 'ip',
    title: 'Intellectual property',
    body: 'All rights in the application, content, trademarks, logos, software and related materials remain with Ola Electric or its licensors. These terms do not grant you ownership of any intellectual property. Third-party trademarks remain the property of their respective owners.',
  },
  {
    id: 'refunds',
    title: 'Cancellation and refunds',
    body: 'You may cancel a purchase any time before the scooter is shipped and receive a refund of the advance and reservation amount. Refunds are credited to the original payment source within 7–10 business days, depending on the payment method.',
  },
  {
    id: 'legal',
    title: 'Governing law and contact',
    body: 'These terms are governed by the laws of India, with courts at Bengaluru having exclusive jurisdiction. For notices, queries or grievances, contact support@olaelectric.com or call 080-6896 4071. Privacy practices are described in the separate Privacy Policy.',
  },
];

export default function TermsOfUsePage() {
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
            <FileText size={16} className="text-white/80" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-neutral-300">
              Legal · Terms
            </span>
          </div>
          <h1 className="section-title mt-5">Terms of Use</h1>
          <p className="mt-5 text-[15px] leading-relaxed text-white/60 sm:text-base">
            The terms that govern your use of the Ola Electric companion app, scooter services and
            related offerings.
          </p>
          <p className="mt-4 rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-3 text-[12px] leading-relaxed text-white/50">
            This page summarises Ola Electric&apos;s official Terms of Use for your convenience.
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
            href="https://www.olaelectric.com/tnc"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <span>Read official terms</span>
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
