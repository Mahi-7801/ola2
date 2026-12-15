import { useCallback, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Disc3,
  Gauge,
} from 'lucide-react';
import {
  BHARAT_CELL_HIGHLIGHTS,
  GEN3_COLOURS,
  GEN3_VARIANTS,
  MOVEOS_TIERS,
  SPEC_GROUPS,
  WHATSAPP_URL,
} from '../data/scooterData';
import InstrumentDial from './InstrumentDial';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

const SYSTEMS = [
  {
    id: 'powertrain',
    shortName: 'Powertrain',
    icon: Gauge,
    stat: '13',
    unit: 'kW',
    statLabel: 'Mid Drive IPM Peak',
    image: '/frames/frame-0115.jpg',
    aura: 'rgba(255, 255, 255, 0.08)',
    caption:
      'Mid Drive IPM motor with integrated MCU delivering instant launch torque across Hyper, Sport, Normal & Eco.',
    dials: [
      { value: '13', unit: 'kW', label: 'Peak Output', ratio: 0.95 },
      { value: '2.1', unit: 's', label: '0–40 Launch', ratio: 0.96 },
      { value: '141', unit: 'km/h', label: 'Top Speed', ratio: 0.92 },
    ],
  },
  {
    id: 'battery',
    shortName: 'Battery',
    icon: BatteryCharging,
    stat: '320',
    unit: 'km',
    statLabel: 'Certified IDC Range',
    image: '/frames/frame-0045.jpg',
    aura: 'rgba(255, 255, 255, 0.1)',
    caption:
      'Made in India 4680 Bharat Cell architecture engineered for 25% higher energy density and 30% extra range**.',
    dials: [
      { value: '320', unit: 'km', label: 'IDC Range', ratio: 0.96 },
      { value: '5.2', unit: 'kWh', label: '4680 Bharat Cell', ratio: 0.94 },
      { value: '15', unit: 'min', label: '60% Charge*', ratio: 0.88 },
    ],
  },
  {
    id: 'chassis',
    shortName: 'Chassis',
    icon: Disc3,
    stat: 'ABS',
    unit: '+ BbW',
    statLabel: 'Patented Sensor Braking',
    image: '/frames/frame-0155.jpg',
    aura: 'rgba(255, 255, 255, 0.08)',
    caption:
      'Tubular & sheet metal frame with twin telescopic front forks, mono-shock rear suspension, and Alloy wheels.',
    dials: [
      { value: '34', unit: 'L', label: 'Boot (2 Helmets)', ratio: 0.88 },
      { value: '100', unit: '%', label: 'Brake-by-Wire', ratio: 0.96 },
      { value: 'ABS', unit: 'Disc', label: 'S1 Pro+ Safety', ratio: 0.94 },
    ],
  },
  {
    id: 'cockpit',
    shortName: 'Cockpit',
    icon: Cpu,
    stat: '7"',
    unit: 'Touch',
    statLabel: 'MoveOS+ Display Suite',
    image: '/frames/frame-0212.jpg',
    aura: 'rgba(255, 255, 255, 0.1)',
    caption:
      '17.78 cm (7") Touch Screen on S1 Pro/Pro+ and 4.3" colour LCD on S1 X/X+, powered by MoveOS+ intelligence.',
    dials: [
      { value: '7"', unit: 'Touch', label: 'Pro / Pro+ Screen', ratio: 0.94 },
      { value: '4.3"', unit: 'LCD', label: 'X / X+ Cluster', ratio: 0.84 },
      { value: '50k', unit: 'km', label: '3-Yr Battery Cover', ratio: 0.92 },
    ],
  },
];

export default function SpecsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [{ index: activeIndex, direction }, setState] = useState({
    index: 0,
    direction: 1,
  });
  const [selectedOsTier, setSelectedOsTier] = useState('moveos-plus');
  const activeOsTier =
    MOVEOS_TIERS.find((tier) => tier.id === selectedOsTier) ?? MOVEOS_TIERS[1];

  const activeGroup = SPEC_GROUPS[activeIndex];
  const activeSystem = SYSTEMS[activeIndex];
  const ActiveIcon = activeSystem.icon;

  const select = useCallback((nextIdx) => {
    setState((prev) => {
      const normalized = (nextIdx + SYSTEMS.length) % SYSTEMS.length;
      if (normalized === prev.index) return prev;
      return {
        index: normalized,
        direction: normalized > prev.index ? 1 : -1,
      };
    });
  }, []);

  const imageSlideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 48 : -48,
      opacity: 0,
      scale: 1.02,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? -48 : 48,
      opacity: 0,
      scale: 0.99,
    }),
  };

  return (
    <section
      id="specs"
      className="relative overflow-hidden bg-black py-20 md:py-28"
    >
      {/* Dynamic Ambient Aura synced to selected system */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(50% 48% at 26% 58%, ${activeSystem.aura}, rgba(255, 255, 255, 0.02) 55%, transparent 78%)`,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        {/* Centered Editorial Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[1px] w-8 bg-gradient-to-r from-transparent to-white/75"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-neutral-300">
              02 · Technical Specifications
            </span>
            <span
              aria-hidden="true"
              className="h-[1px] w-8 bg-gradient-to-l from-transparent to-white/75"
            />
          </div>

          <h2 className="mt-4 font-display text-[clamp(1.85rem,4.8vw,4rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-white">
            Measured <span className="gradient-text">engineering.</span>
          </h2>

          <p className="mx-auto mt-3.5 max-w-xl text-[15px] leading-relaxed text-white/55 sm:text-base">
            Explore each core system—every mechanical and software subsystem calibrated
            as one architecture.
          </p>
        </motion.div>

        {/* Top 4 Selector Grid Tabs */}
        <div
          role="tablist"
          aria-label="Specification systems"
          className="mt-10 grid grid-cols-2 gap-2.5 sm:mt-12 sm:gap-3 lg:grid-cols-4 lg:gap-4"
        >
          {SYSTEMS.map((system, idx) => {
            const Icon = system.icon;
            const isActive = idx === activeIndex;
            return (
              <button
                key={system.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => select(idx)}
                className={`group relative overflow-hidden rounded-2xl border p-3.5 text-left transition-all duration-500 ease-editorial sm:p-5 ${isActive
                    ? 'border-white/60 bg-gradient-to-b from-white/[0.12] via-white/[0.03] to-transparent shadow-glow-soft'
                    : 'border-white/[0.08] bg-white/[0.025] hover:border-white/25 hover:bg-white/[0.05]'
                  }`}
              >
                {isActive && !prefersReducedMotion && (
                  <motion.span
                    layoutId="specs-grid-topbar"
                    transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                    className="absolute inset-x-0 top-0 h-[2px] bg-white"
                  />
                )}

                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-xl border transition-colors duration-300 ${isActive
                        ? 'border-white bg-white text-black'
                        : 'border-white/15 bg-white/[0.04] text-neutral-300 group-hover:border-white/40 group-hover:text-white'
                      }`}
                  >
                    <Icon size={16} strokeWidth={1.9} />
                  </span>
                  <span
                    className={`text-[10px] font-semibold tabular-nums tracking-[0.2em] ${isActive ? 'text-white' : 'text-white/30'
                      }`}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <p className="mt-4 font-display text-base font-semibold text-white sm:text-lg">
                  {system.shortName}
                </p>
                <p className="mt-0.5 text-[12px] font-medium tabular-nums text-white/50">
                  {system.stat} {system.unit} · {system.statLabel}
                </p>
              </button>
            );
          })}
        </div>

        {/* Equal-Height Split Stage: Left Uncropped Bike | Right Sweeping Instrument Dials & Specs */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT SIDE: Uncropped Studio Showcase */}
          <div className="lg:col-span-6">
            <div className="card flex h-full flex-col justify-between overflow-hidden bg-black">
              {/* Top Studio Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-3.5 sm:px-6 sm:py-4">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                  <ActiveIcon size={14} />
                  <span>
                    0{activeIndex + 1} · {activeSystem.shortName}
                  </span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">
                  Full HD Studio View
                </span>
              </div>

              {/* Flex-1 Seamless Uncropped 16:9 Scooter Viewport */}
              <div
                className="relative flex min-h-[260px] flex-1 cursor-pointer items-center justify-center overflow-hidden bg-black sm:min-h-[340px]"
                data-zoom={activeSystem.image}
                data-zoom-title={`${activeGroup.category} — Studio View`}
                data-zoom-caption="Tap to zoom in on the Gen-3 flagship." 
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-all duration-700"
                  style={{
                    background: `radial-gradient(65% 65% at 50% 50%, ${activeSystem.aura}, transparent 76%)`,
                  }}
                />

                <AnimatePresence initial={false} custom={direction} mode="sync">
                  <motion.div
                    key={activeSystem.id}
                    custom={direction}
                    variants={prefersReducedMotion ? undefined : imageSlideVariants}
                    initial={prefersReducedMotion ? { opacity: 1 } : 'enter'}
                    animate={prefersReducedMotion ? { opacity: 1 } : 'center'}
                    exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
                    transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div
                      className="relative aspect-[16/9] w-full overflow-hidden"
                      style={{
                        WebkitMaskImage:
                          'radial-gradient(ellipse 76% 86% at 50% 50%, #000 58%, rgba(0,0,0,0.65) 78%, transparent 98%)',
                        maskImage:
                          'radial-gradient(ellipse 76% 86% at 50% 50%, #000 58%, rgba(0,0,0,0.65) 78%, transparent 98%)',
                      }}
                    >
                      <img
                        src={activeSystem.image}
                        alt={`${activeGroup.category} studio view`}
                        className="h-full w-full object-contain object-center contrast-[1.07] saturate-[1.06]"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>

                {!prefersReducedMotion && (
                  <motion.div
                    key={`sweep-${activeSystem.id}`}
                    aria-hidden="true"
                    initial={{ left: '-12%', opacity: 0 }}
                    animate={{ left: '108%', opacity: [0, 0.7, 0] }}
                    transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                    className="pointer-events-none absolute inset-y-0 z-10 w-24 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                  />
                )}
              </div>

              {/* Bottom Studio Controls Bar */}
              <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] px-4 py-3.5 sm:px-6 sm:py-4">
                <p className="min-w-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55 sm:tracking-[0.16em]">
                  <span className="text-white">
                    {activeSystem.stat} {activeSystem.unit}
                  </span>{' '}
                  · {activeSystem.statLabel}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous system"
                    onClick={() => select(activeIndex - 1)}
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-white/[0.03] text-white/75 transition-colors hover:border-white/70 hover:text-white"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next system"
                    onClick={() => select(activeIndex + 1)}
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-white/[0.03] text-white/75 transition-colors hover:border-white/70 hover:text-white"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Hairline Sweeping Instrument Dials & Spec Grid */}
          <div className="card flex h-full flex-col justify-between p-4 sm:p-6 md:p-8 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSystem.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-400">
                        System 0{activeIndex + 1} · {activeSystem.shortName}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.025em] text-white">
                        {activeGroup.category}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-3.5 text-[14px] leading-relaxed text-white/60">
                    {activeSystem.caption}
                  </p>

                  {/* 3 Sweeping Hairline Mechanical Instrument Dials */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                    {activeSystem.dials.map((dial, idx) => (
                      <div
                        key={`${activeSystem.id}-${dial.label}`}
                        className={
                          idx === 2
                            ? 'col-span-2 mx-auto w-full max-w-[180px] sm:col-span-1 sm:max-w-none'
                            : ''
                        }
                      >
                        <InstrumentDial
                          value={dial.value}
                          unit={dial.unit}
                          label={dial.label}
                          ratio={dial.ratio}
                          delay={idx * 0.08}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Staggered 2x2 Spec Rows */}
                  <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeGroup.items.map((item, idx) => (
                      <motion.div
                        key={item.label}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.08 + idx * 0.05,
                          ease: EDITORIAL_EASE,
                        }}
                        className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5 transition-colors duration-300 hover:border-white/35 hover:bg-white/[0.05]"
                      >
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
                          {item.label}
                        </dt>
                        <dd className="mt-1 font-display text-[14px] font-semibold leading-snug text-white">
                          {item.value}
                        </dd>
                      </motion.div>
                    ))}
                  </dl>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
                    {GEN3_COLOURS.ownership.dimensions}
                  </span>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-neutral-300"
                  >
                    <span>Book Studio Walkthrough</span>
                    <ArrowUpRight size={13} strokeWidth={2.2} />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 4680 Bharat Cell Highlights */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {BHARAT_CELL_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="card flex items-center justify-between gap-4 px-5 py-4"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                  {item.label}
                </p>
                <p className="mt-1 text-[12px] text-white/45">{item.note}</p>
              </div>
              <span className="font-display text-3xl font-bold tabular-nums text-white">
                {item.metric}
              </span>
            </div>
          ))}
        </div>

        {/* Full Gen-3 Variant Comparison Matrix */}
        <div className="card mt-8 overflow-hidden p-5 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-400">
                Gen-3 Lineup Matrix
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.025em] text-white">
                S1 Pro+, S1 Pro, S1 X+ &amp; S1 X compared
              </h3>
            </div>
            <p className="text-[11px] text-white/50">
              Official brochure specifications across battery configurations
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {GEN3_VARIANTS.map((variant) => (
              <div
                key={variant.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.04]"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 border-b border-white/10 pb-3">
                    <h4 className="font-display text-xl font-semibold text-white">
                      {variant.name}
                    </h4>
                    <span className="text-[11px] font-semibold tabular-nums text-white/75">
                      {variant.priceNote}
                    </span>
                  </div>
                  <p className="mt-2 text-[11.5px] text-white/50">{variant.tagline}</p>

                  <dl className="mt-4 space-y-2.5 text-[12px]">
                    {[
                      ['Battery', variant.battery],
                      ['IDC Range', variant.rangeIdc],
                      ['Motor / Peak', variant.peakPower],
                      ['Top Speed', variant.topSpeed],
                      ['0–40 km/h', variant.sprint040],
                      ['0–80% Charge', variant.charge080],
                      ['Braking', variant.braking],
                      ['Display', variant.screen],
                      ['Suspension', variant.suspension],
                      ['Warranty', variant.warranty],
                    ].map(([label, val]) => (
                      <div key={label} className="border-b border-white/[0.06] pb-1.5 last:border-b-0">
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/40">
                          {label}
                        </dt>
                        <dd className="mt-0.5 font-medium text-white/90">{val}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MoveOS vs MoveOS+ Feature Breakdown & Ownership */}
        <div className="card mt-8 p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-400">
                Operating System Suite
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.025em] text-white">
                {activeOsTier.name} — {activeOsTier.subtitle}
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="MoveOS Feature Tiers"
              className="inline-flex rounded-full border border-white/15 bg-white/[0.04] p-1"
            >
              {MOVEOS_TIERS.map((tier) => {
                const isActive = tier.id === activeOsTier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedOsTier(tier.id)}
                    className={`rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      isActive ? 'bg-white text-black' : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {tier.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeOsTier.groups.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
              >
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/55">
                  {group.title}
                </p>
                <ul className="mt-2.5 space-y-1.5 text-[13px] text-white/85">
                  {group.items.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/60" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 text-[12px] text-white/60 md:grid-cols-3">
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-white/40">
                Brochure Colourways
              </span>
              <span className="mt-1 block text-white/80">
                Pro / Pro+: {GEN3_COLOURS.proLine.join(', ')} · X / X+: {GEN3_COLOURS.xLine.join(', ')}
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-white/40">
                Service &amp; Infrastructure
              </span>
              <span className="mt-1 block text-white/80">
                {GEN3_COLOURS.ownership.hyperService}
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-white/40">
                Flexible Financing
              </span>
              <span className="mt-1 block text-white/80">
                {GEN3_COLOURS.ownership.finance}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
