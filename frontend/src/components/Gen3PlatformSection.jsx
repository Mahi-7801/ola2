import { motion, useReducedMotion } from 'framer-motion';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

const CARD_SURFACE_STYLE = {
  background:
    'linear-gradient(145deg, #0B0E13 0%, #07090C 55%, #040507 100%)',
  boxShadow:
    'inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 24px 60px rgba(0, 0, 0, 0.88)',
};

export default function Gen3PlatformSection() {
  const prefersReducedMotion = useReducedMotion();

  const cardMotion = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.16 },
          transition: { duration: 0.75, delay, ease: EDITORIAL_EASE },
        };

  return (
    <section
      id="gen3"
      className="relative overflow-hidden bg-black py-16 sm:py-20 md:py-24"
    >
      {/* Subtle Monochrome Rim Glow on Pure Black Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(58% 46% at 50% 44%, rgba(255, 255, 255, 0.045), transparent 76%)',
        }}
      />

      <div className="relative mx-auto max-w-[960px] px-4 sm:px-6">
        {/* Section Header */}
        <motion.div {...cardMotion(0)} className="mb-7 sm:mb-9">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-white/75" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-neutral-300">
              Next-Generation Hardware
            </span>
          </div>
          <h2 className="mt-3 font-display text-[clamp(1.7rem,4vw,3.1rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-white">
            The all-new <span className="gradient-text">Gen-3 platform</span>
          </h2>
        </motion.div>

        {/* 5-Card Staggered Bento Grid (100%, 60/40, 40/60) in Black Theme */}
        <div className="grid grid-cols-1 gap-3.5 sm:gap-4 lg:grid-cols-5">
          {/* Card 1: Full Width Hero Banner — Mid-drive Motor with integrated MCU */}
          <motion.article
            {...cardMotion(0.04)}
            data-zoom="/images/gen3/gen3-motor.jpg"
            data-zoom-title="Mid-drive Motor with integrated MCU"
            data-zoom-caption="Efficient. Reliable. Durable — the heart of the Gen-3 platform."
            className="group relative min-h-[260px] overflow-hidden rounded-[14px] border border-white/[0.11] transition-colors duration-500 hover:border-white/30 sm:min-h-[305px] sm:rounded-[16px] lg:col-span-5 lg:min-h-[330px]"
            style={CARD_SURFACE_STYLE}
          >
            <img
              src="/images/gen3/gen3-motor.jpg"
              alt="Gen-3 Mid-drive Motor with integrated MCU cutaway"
              loading="lazy"
              className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover object-[88%_center] mix-blend-lighten contrast-[1.06] brightness-[1.03] transition-transform duration-1000 ease-editorial group-hover:scale-[1.02] sm:w-[86%]"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to left, #000 62%, rgba(0,0,0,0.52) 84%, transparent 99%)',
                maskImage:
                  'linear-gradient(to left, #000 62%, rgba(0,0,0,0.52) 84%, transparent 99%)',
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-[50%] bg-gradient-to-r from-[#07090C] via-[#07090C]/75 to-transparent"
            />

            <div className="relative z-10 max-w-[330px] p-6 sm:p-8 lg:p-9">
              <h3 className="font-display text-[22px] font-medium leading-[1.16] tracking-[-0.025em] text-white sm:text-[26px]">
                Mid-drive Motor with
                <br />
                integrated MCU
              </h3>
              <p className="mt-2.5 text-[12.5px] font-normal text-white/60 sm:text-[13.5px]">
                Efficient. Reliable. Durable
              </p>
            </div>
          </motion.article>

          {/* Card 2: Middle Left (60% width) — ABS */}
          <motion.article
            {...cardMotion(0.08)}
            data-zoom="/images/gen3/gen3-abs.jpg"
            data-zoom-title="ABS"
            data-zoom-caption="Advanced electronics and software-led anti-lock braking for better safety."
            className="group relative min-h-[270px] overflow-hidden rounded-[14px] border border-white/[0.11] transition-colors duration-500 hover:border-white/30 sm:min-h-[310px] sm:rounded-[16px] lg:col-span-3 lg:min-h-[330px]"
            style={CARD_SURFACE_STYLE}
          >
            <img
              src="/images/gen3/gen3-abs.jpg"
              alt="Dual-channel ABS cutaway"
              loading="lazy"
              className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover object-[100%_62%] mix-blend-lighten contrast-[1.06] brightness-[1.03] transition-transform duration-1000 ease-editorial group-hover:scale-[1.02] sm:w-[90%]"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to left, #000 58%, rgba(0,0,0,0.5) 82%, transparent 99%)',
                maskImage:
                  'linear-gradient(to left, #000 58%, rgba(0,0,0,0.5) 82%, transparent 99%)',
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-[54%] bg-gradient-to-r from-[#07090C] via-[#07090C]/78 to-transparent"
            />

            <div className="relative z-10 max-w-[235px] p-6 sm:p-8">
              <h3 className="font-display text-[22px] font-medium leading-[1.15] tracking-[-0.025em] text-white sm:text-[26px]">
                ABS
              </h3>
              <p className="mt-2.5 text-[12px] leading-[1.46] text-white/60 sm:text-[13px]">
                Advanced electronics and software-led anti-lock braking for better safety
              </p>
            </div>
          </motion.article>

          {/* Card 3: Middle Right (40% width) — Brake-by-Wire */}
          <motion.article
            {...cardMotion(0.12)}
            data-zoom="/images/gen3/gen3-brake-by-wire.jpg"
            data-zoom-title="Brake-by-Wire"
            data-zoom-caption="Patented sensors for higher range and improved safety."
            className="group relative min-h-[270px] overflow-hidden rounded-[14px] border border-white/[0.11] transition-colors duration-500 hover:border-white/30 sm:min-h-[310px] sm:rounded-[16px] lg:col-span-2 lg:min-h-[330px]"
            style={CARD_SURFACE_STYLE}
          >
            <img
              src="/images/gen3/gen3-brake-by-wire.jpg"
              alt="Brake-by-Wire patented sensor harness cutaway"
              loading="lazy"
              className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover object-right mix-blend-lighten contrast-[1.06] brightness-[1.04] transition-transform duration-1000 ease-editorial group-hover:scale-[1.02]"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to left, #000 52%, rgba(0,0,0,0.42) 78%, transparent 96%)',
                maskImage:
                  'linear-gradient(to left, #000 52%, rgba(0,0,0,0.42) 78%, transparent 96%)',
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-[56%] bg-gradient-to-r from-[#07090C] via-[#07090C]/80 to-transparent"
            />

            <div className="relative z-10 max-w-[215px] p-6 sm:p-8">
              <h3 className="font-display text-[20px] font-medium leading-[1.16] tracking-[-0.025em] text-white sm:text-[23px]">
                Brake-by-Wire
                <br />
                technology with
                <br />
                patented sensors
              </h3>
              <p className="mt-2.5 max-w-[175px] text-[12px] leading-[1.45] text-white/60 sm:text-[13px]">
                For higher range and
                <br />
                improved safety
              </p>
            </div>
          </motion.article>

          {/* Card 4: Bottom Left (40% width) — MoveOS5 Sculpted Cockpit */}
          <motion.article
            {...cardMotion(0.16)}
            data-zoom="/images/gen3/gen3-moveos.jpg"
            data-zoom-title="MoveOS5 Cockpit"
            data-zoom-caption="Road Trip Mode, Live Location Sharing, Easy Park, Smartwatch App, Vacation Mode and Bharat Mood."
            className="group relative flex min-h-[330px] flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.11] transition-colors duration-500 hover:border-white/30 sm:min-h-[365px] sm:rounded-[16px] lg:col-span-2 lg:min-h-[380px]"
            style={CARD_SURFACE_STYLE}
          >
            <div className="relative z-10 p-6 pb-2 sm:p-8 sm:pb-2">
              <h3 className="font-display text-[22px] font-medium leading-[1.15] tracking-[-0.025em] text-white sm:text-[25px]">
                MoveOS5
              </h3>
              <p className="mt-2.5 text-[12px] leading-[1.48] text-white/60 sm:text-[12.5px]">
                Your ride comes with the latest MoveOS5 upgrade and features like Road Trip Mode,
                Live Location Sharing, Easy Park, Smartwatch App, Vacation Mode, Bharat Mood and much more
              </p>
            </div>

            <div className="relative mt-auto h-[215px] w-full overflow-hidden sm:h-[245px]">
              <img
                src="/images/gen3/gen3-moveos.jpg"
                alt="MoveOS 5 7-inch Bharat Mood digital cockpit display"
                loading="lazy"
                className="pointer-events-none h-full w-full object-cover object-bottom mix-blend-lighten contrast-[1.06] brightness-[1.04] transition-transform duration-1000 ease-editorial group-hover:scale-[1.03]"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.75) 18%, #000 34%)',
                  maskImage:
                    'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.75) 18%, #000 34%)',
                }}
              />
            </div>
          </motion.article>

          {/* Card 5: Bottom Right (60% width) — New and improved Design */}
          <motion.article
            {...cardMotion(0.2)}
            data-zoom="/images/gen3/gen3-design.jpg"
            data-zoom-title="New and improved Design"
            data-zoom-caption="Improved seat ergonomics, sporty decals, new colours and a 34L boot that fits 2 helmets."
            className="group relative flex min-h-[330px] flex-col justify-between overflow-hidden rounded-[14px] border border-white/[0.11] transition-colors duration-500 hover:border-white/30 sm:min-h-[365px] sm:rounded-[16px] lg:col-span-3 lg:min-h-[380px]"
            style={CARD_SURFACE_STYLE}
          >
            <div className="relative z-10 max-w-[400px] p-6 pb-0 sm:p-8 sm:pb-0">
              <h3 className="font-display text-[22px] font-medium leading-[1.16] tracking-[-0.025em] text-white sm:text-[25px]">
                New and improved Design
              </h3>
              <p className="mt-2.5 text-[12px] leading-[1.48] text-white/60 sm:text-[13px]">
                Improved seat ergonomics, front reflex reflectors, rim decals, sporty body decals and
                brand new colours - plus a 34L boot that fits 2 helmets for everyday practicality.
              </p>
            </div>

            <div className="relative mt-auto flex h-[230px] w-full items-end justify-center overflow-hidden sm:h-[255px]">
              <img
                src="/images/gen3/gen3-design.jpg"
                alt="New and improved Passion Red OLA S1 scooter design"
                loading="lazy"
                className="pointer-events-none h-full w-auto max-w-none origin-[50%_82%] scale-[1.14] object-contain object-bottom mix-blend-lighten contrast-[1.05] saturate-[1.04] transition-transform duration-1000 ease-editorial group-hover:scale-[1.17]"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 68% 76% at 50% 58%, #000 58%, rgba(0,0,0,0.45) 82%, transparent 98%)',
                  maskImage:
                    'radial-gradient(ellipse 68% 76% at 50% 58%, #000 58%, rgba(0,0,0,0.45) 82%, transparent 98%)',
                }}
              />
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
