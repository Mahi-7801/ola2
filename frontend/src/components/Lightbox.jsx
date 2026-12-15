import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Maximize2, Sparkles, X } from 'lucide-react';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];
const LightboxContext = createContext(null);

export function useLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error('useLightbox must be used inside LightboxProvider');
  return ctx;
}

function splitDetail(detail) {
  const idx = detail.indexOf(':');
  if (idx === -1) return { label: 'Detail', value: detail };
  return {
    label: detail.slice(0, idx).trim(),
    value: detail.slice(idx + 1).trim(),
  };
}

export default function LightboxProvider({ children }) {
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState(null);

  const open = useCallback((payload) => setActive(payload), []);
  const close = useCallback(() => setActive(null), []);

  // Any element with data-zoom opens the preview with its image / title / caption.
  useEffect(() => {
    const handleClick = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const zoomEl = target.closest('[data-zoom]');
      if (!zoomEl) return;

      const interactive = target.closest('a, button, select, input, textarea');
      if (interactive && interactive !== zoomEl && !zoomEl.hasAttribute('data-zoom-force')) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      setActive({
        image: zoomEl.getAttribute('data-zoom'),
        title:
          zoomEl.getAttribute('data-zoom-title') ||
          zoomEl.getAttribute('aria-label') ||
          'Preview',
        caption: zoomEl.getAttribute('data-zoom-caption') || '',
        details: (zoomEl.getAttribute('data-zoom-details') || '')
          .split('|')
          .map((item) => item.trim())
          .filter(Boolean)
          .map(splitDetail),
        link: zoomEl.getAttribute('data-zoom-link') || '',
        linkLabel: zoomEl.getAttribute('data-zoom-link-label') || 'Open link',
      });
    };

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, []);

  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  const cardIn = (index = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14, scale: 0.96 },
          animate: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.45, delay: 0.12 + index * 0.07, ease: EDITORIAL_EASE },
        };

  return (
    <LightboxContext.Provider value={{ open, close }}>
      {children}

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${active.title} preview`}
            onClick={close}
            className="fixed inset-0 z-[100] grid place-items-center bg-black/88 p-3 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.86, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.92, opacity: 0, y: 14 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[18px] border border-white/20 bg-[#090B0F] shadow-[0_40px_120px_rgba(0,0,0,0.95)] sm:rounded-[22px]"
            >
              {/* Animated accent hairline */}
              <motion.div
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                className="absolute inset-x-0 top-0 z-20 h-[2px] origin-left bg-gradient-to-r from-white via-white/60 to-transparent"
              />

              <button
                type="button"
                onClick={close}
                aria-label="Close preview"
                className="absolute right-3 top-3 z-30 grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-black/70 text-white backdrop-blur-md transition-all duration-300 hover:rotate-90 hover:bg-white hover:text-black"
              >
                <X size={17} strokeWidth={2} />
              </button>

              {active.image ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black sm:aspect-[16/9]">
                  <motion.img
                    src={active.image}
                    alt={active.title}
                    initial={prefersReducedMotion ? false : { scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/95"
                  />
                  <div className="absolute inset-x-6 bottom-6 text-left sm:inset-x-8 sm:bottom-8">
                    <p className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 backdrop-blur-md">
                      <Maximize2 size={12} /> Zoom preview
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
                      {active.title}
                    </h3>
                    {active.caption && (
                      <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-white/70 sm:text-[14px]">
                        {active.caption}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="relative overflow-hidden p-5 pb-6 sm:p-9 sm:pb-9">
                  {/* Soft moving glow orbs */}
                  <motion.div
                    aria-hidden="true"
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: EDITORIAL_EASE }}
                    className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-white/[0.07] blur-3xl"
                  />
                  <motion.div
                    aria-hidden="true"
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.15, ease: EDITORIAL_EASE }}
                    className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-white/[0.05] blur-3xl"
                  />

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">
                        <Sparkles size={11} /> Quick view
                      </span>
                      <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/35">
                        Interactive preview
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[clamp(1.35rem,4vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
                      {active.title}
                    </h3>

                    {active.details.length > 0 && (
                      <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5">
                        {active.details.map((detail, index) => (
                          <motion.div
                            key={`${detail.label}-${detail.value}`}
                            {...cardIn(index)}
                            className="group relative overflow-hidden rounded-xl border border-white/[0.12] bg-gradient-to-br from-white/[0.09] to-white/[0.02] px-3 py-2.5 transition-colors duration-300 hover:border-white/35 sm:px-4 sm:py-3.5"
                          >
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 top-0 h-[1px] origin-left scale-x-0 bg-gradient-to-r from-white/70 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                            />
                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                              {detail.label}
                            </p>
                            <p className="mt-1.5 font-display text-[1.05rem] font-semibold leading-tight tabular-nums tracking-[-0.02em] text-white sm:text-[1.4rem]">
                              {detail.value}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    )}

                    {active.caption && (
                      <p className="mt-5 max-w-xl text-[13.5px] leading-relaxed text-white/60 sm:text-[14px]">
                        {active.caption}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/40 px-4 py-3 sm:px-7 sm:py-4">
                <span className="inline-flex items-center gap-2 text-[11px] text-white/40">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
                  Tap anywhere or press Esc to close
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={close}
                    className="rounded-full border border-white/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75 transition-colors hover:border-white/50 hover:text-white"
                  >
                    Close
                  </button>
                  {active.link && (
                    <a
                      href={active.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-black transition-colors hover:bg-neutral-200"
                    >
                      <span>{active.linkLabel}</span>
                      <ArrowUpRight size={13} strokeWidth={2.2} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
}
