import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Instagram,
  Play,
  X,
} from 'lucide-react';
import { INSTAGRAM_URL } from '../data/scooterData';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];
const INSTAGRAM_PROFILE_URL = INSTAGRAM_URL;
const INSTAGRAM_REELS_URL = `${INSTAGRAM_URL}reels/`;

const REELS = [
  {
    id: 'reel-1',
    badge: 'REEL 1',
    duration: '0:14',
    category: 'Vinayaka Studio',
    title: 'Crimson Red lacquer sculpted under warm rim lighting',
    image: '/images/reels/reel-1.jpg',
    href: INSTAGRAM_REELS_URL,
  },
  {
    id: 'reel-2',
    badge: 'REEL 2',
    duration: '0:18',
    category: 'Night Optics',
    title: 'Twin-beam Pearl White DRL in studio motion',
    image: '/images/reels/reel-2.jpg',
    href: INSTAGRAM_REELS_URL,
  },
  {
    id: 'reel-3',
    badge: 'REEL 3',
    duration: '0:12',
    category: 'MoveOS Cockpit',
    title: '7-inch touch telemetry cluster ready before sunrise',
    image: '/images/reels/reel-3.jpg',
    href: INSTAGRAM_REELS_URL,
  },
  {
    id: 'reel-4',
    badge: 'REEL 4',
    duration: '0:21',
    category: 'Gen-3 Drivetrain',
    title: 'Mid-drive MCU & cast-alloy swingarm in motion',
    image: '/images/reels/reel-4.jpg',
    href: INSTAGRAM_REELS_URL,
  },
];

export default function InstagramReelsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeReel, setActiveReel] = useState(null);

  return (
    <section
      id="community"
      aria-label="Vinayaka OLA Electric on Instagram"
      className="relative overflow-hidden bg-black py-16 md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 45% at 50% 20%, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.02) 48%, transparent 78%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          className="card p-4 sm:p-8 lg:p-10"
        >
          {/* Instagram Profile Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6 sm:gap-5 sm:pb-7">
            <a
              href={INSTAGRAM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-0 items-center gap-3.5 focus-visible:outline-none sm:gap-4"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-tr from-white via-neutral-300 to-neutral-500 p-[2px] shadow-glow-soft transition-transform duration-300 group-hover:scale-105">
                <span className="grid h-full w-full place-items-center rounded-full border border-black bg-black font-display text-sm font-bold tracking-[0.06em] text-white">
                  OLA
                </span>
              </span>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-lg font-semibold tracking-[-0.02em] text-white transition-colors group-hover:text-neutral-300 sm:text-xl">
                    vinayaka_ola
                  </span>
                  <BadgeCheck
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-white"
                  />
                </div>
                <p className="text-[12px] font-medium text-white/45">
                  @vinayaka_ola · Instagram
                </p>
                <p className="mt-1 text-[13px] leading-snug text-white/65">
                  Vinayaka OLA Electric stories, test ride highlights &amp; rider reels from Vijayawada.
                </p>
              </div>
            </a>

            {/* Primary Instagram Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={INSTAGRAM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[12px] font-semibold tracking-[0.06em] text-black shadow-glow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-200 hover:shadow-glow-white"
              >
                <Instagram size={15} strokeWidth={2.2} />
                <span>Follow</span>
              </a>

              <a
                href={INSTAGRAM_REELS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-[12px] font-semibold tracking-[0.06em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/[0.09]"
              >
                <Play size={12} className="fill-current" />
                <span>View Reels</span>
              </a>
            </div>
          </div>

          {/* 4-Column Vertical Reels Showcase — click a box to open the light zoom preview */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REELS.map((reel, idx) => (
              <motion.button
                key={reel.id}
                type="button"
                onClick={() => setActiveReel(reel)}
                aria-label={`${reel.title} — open preview`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.06, ease: EDITORIAL_EASE }}
                className="group relative mx-auto block aspect-[4/5] w-full max-w-[340px] cursor-pointer overflow-hidden rounded-2xl border border-white/[0.1] bg-[#080808] text-left transition-all duration-500 ease-editorial hover:-translate-y-1 hover:border-white/50 hover:shadow-glow-soft active:scale-[0.98] sm:aspect-[9/13] sm:max-w-none"
              >
                <img
                  src={reel.image}
                  alt={reel.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-110"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/95"
                />

                <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                    <Play size={9} className="fill-current text-white" />
                    {reel.badge}
                  </span>
                  <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[10px] font-semibold tabular-nums text-white/90 backdrop-blur-md">
                    {reel.duration}
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 grid place-items-center"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-black shadow-[0_14px_34px_rgba(0,0,0,0.65)] transition-all duration-300 group-hover:scale-110 group-hover:bg-neutral-200">
                    <Play size={18} className="ml-0.5 fill-current" />
                  </span>
                </div>

                <div className="absolute inset-x-4 bottom-4 text-left">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-300">
                    {reel.category}
                  </p>
                  <h3 className="mt-1 font-display text-[15px] font-semibold leading-snug text-white">
                    {reel.title}
                  </h3>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span>View Preview</span>
                    <ArrowUpRight size={12} />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Bottom Community Note & Primary Profile Button */}
          <div className="mt-8 flex flex-col items-center gap-4 border-t border-white/[0.08] pt-7 text-center">
            <p className="inline-flex flex-wrap items-center justify-center gap-2 text-[13px] text-white/55">
              <Instagram size={14} className="shrink-0 text-white" />
              <span>
                Enjoying our showcase? Follow{' '}
                <a
                  href={INSTAGRAM_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-neutral-300 hover:decoration-white"
                >
                  @vinayaka_ola
                </a>{' '}
                for test ride highlights, city rides &amp; Gen-3 stories.
              </span>
            </p>

            <a
              href={INSTAGRAM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <span>Visit Our Profile</span>
              <ArrowRight size={15} strokeWidth={2.3} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Light Zoom Preview Modal */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeReel.title} preview`}
            onClick={() => setActiveReel(null)}
            className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.88, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.92, opacity: 0, y: 12 }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/20 bg-[#0A0A0A] shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
            >
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label="Close preview"
                className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black"
              >
                <X size={17} strokeWidth={2} />
              </button>

              <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[9/13]">
                <img
                  src={activeReel.image}
                  alt={activeReel.title}
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/95"
                />
                <div className="absolute inset-x-5 bottom-5 text-left">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="rounded-full border border-white/20 bg-black/65 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                      {activeReel.badge}
                    </span>
                    <span className="rounded-full border border-white/20 bg-black/65 px-2.5 py-1 text-[10px] font-semibold tabular-nums text-white/90 backdrop-blur-md">
                      {activeReel.duration}
                    </span>
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-300">
                    {activeReel.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-white sm:text-xl">
                    {activeReel.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-white/10 p-4 sm:p-5">
                <p className="text-[12px] text-white/55">
                  See more on{' '}
                  <span className="font-medium text-white">@vinayaka_ola</span>
                </p>
                <a
                  href={activeReel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-black transition-colors hover:bg-neutral-200"
                >
                  <Instagram size={14} />
                  <span>Watch Reel</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
