import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BadgeCheck, MapPin, Wallet } from 'lucide-react';
import { EVERYDAY_HIGHLIGHTS, HYPERCARE_PILLARS } from '../data/scooterData';
import { navigateToSection } from '../utils/navigation';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

const ICONS = {
  hyperservice: BadgeCheck,
  hyperchargers: MapPin,
  'smart-payments': Wallet,
};

export default function HyperCareSection() {
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.18 },
          transition: { duration: 0.75, delay, ease: EDITORIAL_EASE },
        };

  return (
    <section id="ownership" className="relative overflow-hidden bg-black py-20 sm:py-24 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 45% at 50% 0%, rgba(255,255,255,0.05), transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8 md:px-12">
        <motion.div {...reveal(0)} className="max-w-3xl">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-white/75" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-neutral-300">
              05 — HyperCare & Ownership
            </span>
          </div>
          <h2 className="mt-5 font-display text-[clamp(1.75rem,4.8vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-white">
            India&apos;s most transparent
            <span className="gradient-text"> ownership experience.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/60 sm:text-base">
            From service to charging to payments, every part of owning an Ola is designed to feel
            simple, open, and built around you.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-12 lg:grid-cols-3">
          {HYPERCARE_PILLARS.map((pillar, index) => {
            const Icon = ICONS[pillar.id] || BadgeCheck;
            return (
              <motion.article
                key={pillar.id}
                {...reveal(0.06 + index * 0.06)}
                data-zoom=""
                data-zoom-title={pillar.title}
                data-zoom-caption={pillar.description}
                className="group relative flex h-full flex-col overflow-hidden rounded-[18px] border border-white/[0.1] bg-[linear-gradient(160deg,#0d1015_0%,#080a0d_55%,#050607_100%)] p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/30 hover:shadow-[0_28px_70px_rgba(0,0,0,0.9)] sm:p-7"
                style={{
                  boxShadow:
                    'inset 0 1px 0 rgba(255,255,255,0.08), 0 20px 50px rgba(0,0,0,0.75)',
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(70% 55% at 50% 0%, rgba(255,255,255,0.10), transparent 72%)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-white/70 via-white/30 to-transparent transition-transform duration-500 ease-editorial group-hover:scale-x-100"
                />
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/85 transition-all duration-500 group-hover:scale-110 group-hover:border-white/35 group-hover:bg-white/[0.1] group-hover:text-white">
                    <Icon size={18} strokeWidth={1.8} className="transition-transform duration-500 group-hover:-rotate-6" />
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45 transition-colors duration-500 group-hover:text-white/70">
                    {pillar.eyebrow}
                  </span>
                </div>

                <h3 className="relative z-10 mt-6 font-display text-[1.45rem] font-medium leading-[1.18] tracking-[-0.02em] text-white sm:text-[1.6rem]">
                  {pillar.title}
                </h3>
                <p className="relative z-10 mt-3 text-[13px] leading-relaxed text-white/60 transition-colors duration-500 group-hover:text-white/72 sm:text-[14px]">
                  {pillar.description}
                </p>

                <ul className="relative z-10 mt-6 space-y-2.5">
                  {pillar.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[13px] text-white/78">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-white/70 transition-all duration-500 group-hover:scale-125 group-hover:bg-white" />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>

                {pillar.footnote ? (
                  <p className="relative z-10 mt-5 text-[11px] leading-relaxed text-white/40">{pillar.footnote}</p>
                ) : (
                  <div className="relative z-10 mt-5" />
                )}
              </motion.article>
            );
          })}
        </div>

        <motion.div
          {...reveal(0.24)}
          className="mt-6 rounded-[18px] border border-white/[0.1] bg-white/[0.03] p-6 sm:p-7 md:mt-8"
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/50">
                Every detail, considered
              </p>
              <h3 className="mt-3 font-display text-[1.5rem] font-medium leading-[1.15] tracking-[-0.02em] text-white sm:text-[1.85rem]">
                Built for the ride. Ready for everyday life.
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed text-white/58 sm:text-[14px]">
                Thoughtful touches across design, comfort, and convenience make every Ola feel easy
                to live with from the moment you get on.
              </p>
            </div>
            <a
              href="/contact"
              onClick={(e) => navigateToSection('contact', e)}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition-all hover:bg-neutral-200"
            >
              <span>Plan your purchase</span>
              <ArrowUpRight size={14} strokeWidth={2.2} />
            </a>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EVERYDAY_HIGHLIGHTS.map((item) => (
              <div
                key={item.id}
                data-zoom=""
                data-zoom-title={item.label}
                data-zoom-caption={item.detail}
                className="group relative cursor-pointer overflow-hidden rounded-[14px] border border-white/[0.08] bg-black/30 px-4 py-4 transition-all duration-400 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1px] origin-left scale-x-0 bg-gradient-to-r from-white/60 to-transparent transition-transform duration-500 ease-editorial group-hover:scale-x-100"
                />
                <p className="text-[13px] font-medium text-white transition-transform duration-400 group-hover:translate-x-0.5">
                  {item.label}
                </p>
                <p className="mt-1.5 text-[12px] leading-relaxed text-white/55 transition-colors duration-400 group-hover:text-white/72">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
