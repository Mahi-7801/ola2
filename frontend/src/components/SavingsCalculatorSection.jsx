import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Gauge } from 'lucide-react';
import InstrumentDial from './InstrumentDial';
import { navigateToSection } from '../utils/navigation';

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

const ACTIVE_MODEL = {
  id: 's1-pro-plus',
  label: 'S1 Pro+',
  evFixedMonthly: 2680,
  kwhPerKm: 0.0275,
};

const ACTIVE_STATE = {
  id: 'karnataka',
  label: 'Karnataka',
  petrolPerLitre: 105,
  gridPerKwh: 8.0,
};

const PETROL_KMPL = 42;
const ICE_FIXED_MONTHLY = 2020;
const ICE_MAINT_MONTHLY = 310;

function formatINR(num) {
  return `₹${Math.round(num).toLocaleString('en-IN')}`;
}

export default function SavingsCalculatorSection() {
  const prefersReducedMotion = useReducedMotion();
  const [dailyKm, setDailyKm] = useState(30);

  const calc = useMemo(() => {
    const monthlyKm = dailyKm * 30;
    const iceRunning = Math.round((monthlyKm / PETROL_KMPL) * ACTIVE_STATE.petrolPerLitre);
    const iceTotal = ICE_FIXED_MONTHLY + ICE_MAINT_MONTHLY + iceRunning;

    const evRunning = Math.round(
      monthlyKm * ACTIVE_MODEL.kwhPerKm * ACTIVE_STATE.gridPerKwh
    );
    const evTotal = ACTIVE_MODEL.evFixedMonthly + evRunning;

    const monthlySavings = Math.max(0, iceTotal - evTotal);
    const annualSavings = monthlySavings * 12;
    const petrolLitersSaved = Math.round((monthlyKm * 12) / PETROL_KMPL);
    const co2SavedKg = Math.round(petrolLitersSaved * 2.31);

    const petrolPerKm = ACTIVE_STATE.petrolPerLitre / PETROL_KMPL;
    const evPerKm = ACTIVE_MODEL.kwhPerKm * ACTIVE_STATE.gridPerKwh;
    const energySavedPct = Math.round(((petrolPerKm - evPerKm) / petrolPerKm) * 100);

    const peakValue = Math.max(iceTotal, evTotal + monthlySavings, 4600);
    const chartMax = Math.ceil(peakValue / 1000) * 1000;

    return {
      iceFixed: ICE_FIXED_MONTHLY,
      iceMaint: ICE_MAINT_MONTHLY,
      iceRunning,
      iceTotal,
      evFixed: ACTIVE_MODEL.evFixedMonthly,
      evRunning,
      evTotal,
      monthlySavings,
      annualSavings,
      petrolLitersSaved,
      co2SavedKg,
      petrolPerKm: petrolPerKm.toFixed(2),
      evPerKm: evPerKm.toFixed(2),
      energySavedPct,
      chartMax,
    };
  }, [ACTIVE_MODEL, ACTIVE_STATE, dailyKm]);

  const yTicks = useMemo(() => {
    const steps = 5;
    return Array.from({ length: steps + 1 }, (_, idx) => {
      const val = Math.round((calc.chartMax / steps) * idx);
      return {
        val,
        pct: (idx / steps) * 100,
        label: val === 0 ? '₹0' : `₹${(val / 1000).toFixed(val % 1000 === 0 ? 0 : 1)}k`,
      };
    });
  }, [calc.chartMax]);

  const pct = (value) =>
    `${Math.max(0, Math.min(100, (value / calc.chartMax) * 100))}%`;

  const sliderFraction = (dailyKm - 15) / (100 - 15);
  const sliderPct = Math.max(0, Math.min(100, sliderFraction * 100));

  return (
    <section
      id="savings"
      className="relative overflow-hidden bg-black py-24 md:py-32"
    >
      {/* Subtle Monochrome Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(48% 50% at 72% 52%, rgba(255, 255, 255, 0.065), transparent 74%), radial-gradient(45% 45% at 22% 45%, rgba(255, 255, 255, 0.045), transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        {/* Main Calculator Stage matching reference two-column structure in Black Theme */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          className="card cursor-pointer p-5 sm:p-8 lg:p-12"
          data-zoom=""
          data-zoom-title="EV Savings Calculator"
          data-zoom-caption="See how much you save every month by switching to an OLA Electric scooter."
          data-zoom-details={`Annual Savings: ${formatINR(calc.annualSavings)}|Monthly Savings: ${formatINR(calc.monthlySavings)}|3-Year Projection: ${formatINR(calc.annualSavings * 3)}|5-Year Projection: ${formatINR(calc.annualSavings * 5)}|Daily Distance: ${dailyKm} km`}
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* LEFT COLUMN: Selectors, Headline, Annual & Monthly Savings, CTA */}
            <div className="lg:col-span-5">
              <h2 className="mt-1 font-display text-[clamp(1.7rem,3.8vw,3.15rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-white">
                Buying an EV is <span className="gradient-text">money in the bank.</span>
              </h2>

              <p className="mt-3.5 text-[14.5px] leading-relaxed text-white/55 sm:text-[15px]">
                Don&apos;t believe us? Calculate for yourself.
              </p>

              {/* Side-by-Side Annual & Monthly Savings */}
              <div className="mt-9 grid max-w-[360px] grid-cols-2 border-y border-white/10 py-6">
                <div className="border-r border-white/15 pr-5">
                  <p className="font-display text-[26px] font-semibold leading-none tabular-nums tracking-[-0.03em] text-white sm:text-[32px]">
                    {formatINR(calc.annualSavings)}
                  </p>
                  <p className="mt-2 text-[12.5px] font-medium text-white/55">
                    Annual Savings
                  </p>
                </div>

                <div className="pl-6">
                  <p className="font-display text-[26px] font-semibold leading-none tabular-nums tracking-[-0.03em] text-white sm:text-[32px]">
                    {formatINR(calc.monthlySavings)}
                  </p>
                  <p className="mt-2 text-[12.5px] font-medium text-white/55">
                    Monthly Savings
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[12px] text-white/45 tabular-nums">
                3-Year projection: <span className="text-white/80">{formatINR(calc.annualSavings * 3)}</span> · 5-Year: <span className="text-white/80">{formatINR(calc.annualSavings * 5)}</span>
              </p>

              <div className="mt-8">
                <a
                  href="/contact"
                  onClick={(e) => navigateToSection('contact', e)}
                  className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-white transition-colors hover:text-neutral-300"
                >
                  <span>Talk to our Experts</span>
                  <ArrowUpRight size={15} strokeWidth={2.2} />
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN: Thick Capsule Daily Distance Slider & Stacked TCO Chart */}
            <div className="lg:col-span-7">
              {/* Daily Distance Capsule Slider */}
              <div className="mx-auto max-w-[520px]">
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="daily-distance-slider"
                    className="text-[13px] font-medium text-white/75"
                  >
                    Daily distance:{' '}
                    <span className="font-semibold tabular-nums text-white">
                      {dailyKm}km
                    </span>
                  </label>
                  <span className="text-[11px] tabular-nums text-white/45">
                    {(dailyKm * 30).toLocaleString('en-IN')} km/mo
                  </span>
                </div>

                {/* Custom Capsule Track matching Reference Slider */}
                <div className="relative mt-3 h-8 w-full select-none rounded-full border border-white/15 bg-white/[0.08] p-[3px] shadow-inner">
                  {/* Filled Active Capsule Bar */}
                  <div
                    aria-hidden="true"
                    className="relative h-full rounded-full bg-gradient-to-r from-neutral-400 to-white transition-[width] duration-75"
                    style={{
                      width: `calc(${sliderPct}% + ${(1 - sliderFraction) * 26}px)`,
                      minWidth: '26px',
                      maxWidth: '100%',
                    }}
                  >
                    {/* Circular Thumb Knob tucked cleanly inside the filled bar */}
                    <span className="absolute right-[2px] top-1/2 h-[22px] w-[22px] -translate-y-1/2 rounded-full border border-black/25 bg-black shadow-md ring-2 ring-white" />
                  </div>

                  {/* Native Accessible Range Input Overlay */}
                  <input
                    id="daily-distance-slider"
                    type="range"
                    min={15}
                    max={100}
                    step={1}
                    value={dailyKm}
                    onChange={(e) => setDailyKm(Number(e.target.value))}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  />
                </div>

                <div className="mt-2 flex justify-between text-[11.5px] font-medium text-white/50">
                  <span>15 Km</span>
                  <span>100 Km</span>
                </div>
              </div>

              {/* Stacked Monthly Total Cost of Ownership Bar Chart */}
              <div className="mx-auto mt-8 max-w-[540px]">
                <div className="relative flex">
                  <div className="hidden items-center pr-2 sm:flex">
                    <span className="-rotate-90 whitespace-nowrap text-[10.5px] tracking-[0.04em] text-white/40">
                      Total cost of ownership (monthly)
                    </span>
                  </div>

                  <div className="relative flex-1 pt-7">
                    <div className="relative h-60 w-full sm:h-64">
                      {/* Horizontal Dashed Grid Lines + Y-Axis Values */}
                      <div className="pointer-events-none absolute inset-0">
                        {yTicks.map((tick) => (
                          <div
                            key={tick.val}
                            style={{ bottom: `${tick.pct}%` }}
                            className="absolute inset-x-0 flex translate-y-1/2 items-center gap-3"
                          >
                            <span className="w-9 text-right text-[10.5px] tabular-nums text-white/45">
                              {tick.label}
                            </span>
                            <span className="flex-1 border-b border-dashed border-white/[0.1]" />
                          </div>
                        ))}
                      </div>

                      {/* Two Equal-Height Stacked Columns */}
                      <div className="relative z-10 flex h-full items-end justify-around pl-10 pr-2 sm:pl-12 sm:pr-4">
                        {/* Column 1: ICE Scooter */}
                        <div className="group relative flex h-full w-20 flex-col justify-end sm:w-28">
                          <div
                            style={{ bottom: `calc(${pct(calc.iceTotal)} + 7px)` }}
                            className="pointer-events-none absolute inset-x-0 text-center text-[11px] font-semibold tabular-nums text-white/75 transition-all duration-300"
                          >
                            {formatINR(calc.iceTotal)}
                          </div>

                          <div
                            className="w-full rounded-t-[4px] bg-neutral-400 transition-all duration-300 ease-editorial"
                            style={{ height: pct(calc.iceRunning) }}
                            title={`Petrol Running Cost: ${formatINR(calc.iceRunning)}`}
                          />
                          <div
                            className="w-full bg-neutral-600 transition-all duration-300 ease-editorial"
                            style={{ height: pct(calc.iceMaint) }}
                            title={`Maintenance Cost: ${formatINR(calc.iceMaint)}`}
                          />
                          <div
                            className="w-full border-t border-white/10 bg-[#181A20] transition-all duration-300 ease-editorial"
                            style={{ height: pct(calc.iceFixed) }}
                            title={`Fixed Cost: ${formatINR(calc.iceFixed)}`}
                          />
                        </div>

                        {/* Column 2: Selected Ola Scooter + Savings */}
                        <div className="group relative flex h-full w-20 flex-col justify-end sm:w-28">
                          <div
                            style={{
                              bottom: `calc(${pct(calc.evTotal + calc.monthlySavings)} + 7px)`,
                            }}
                            className="pointer-events-none absolute inset-x-0 text-center transition-all duration-300"
                          >
                            <span className="inline-block whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold tabular-nums text-black">
                              Save {formatINR(calc.monthlySavings)}
                            </span>
                          </div>

                          <div
                            className="w-full rounded-t-[4px] bg-white shadow-[0_0_24px_-6px_rgba(255,255,255,0.45)] transition-all duration-300 ease-editorial"
                            style={{ height: pct(calc.monthlySavings) }}
                            title={`Monthly Savings: ${formatINR(calc.monthlySavings)}`}
                          />
                          <div
                            className="w-full bg-neutral-400 transition-all duration-300 ease-editorial"
                            style={{ height: pct(calc.evRunning) }}
                            title={`Electricity Running Cost: ${formatINR(calc.evRunning)}`}
                          />
                          <div
                            className="w-full border-t border-white/10 bg-[#181A20] transition-all duration-300 ease-editorial"
                            style={{ height: pct(calc.evFixed) }}
                            title={`Fixed Cost: ${formatINR(calc.evFixed)}`}
                          />
                        </div>
                      </div>
                    </div>

                    {/* X-Axis Labels */}
                    <div className="mt-3.5 flex justify-around pl-10 pr-2 text-center sm:pl-12 sm:pr-4">
                      <div className="w-24 sm:w-28">
                        <p className="text-[13px] font-medium text-white/80">
                          ICE Scooter
                        </p>
                      </div>
                      <div className="w-24 sm:w-28">
                        <p className="text-[13px] font-semibold text-white">
                          Ola {ACTIVE_MODEL.label}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4-Item Legend matching Reference */}
                <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-[11.5px] text-white/65 sm:gap-x-7">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full border border-white/25 bg-[#181A20]" />
                    Fixed cost
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-neutral-600" />
                    Maintenance
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-neutral-400" />
                    Running cost
                  </span>
                  <span className="inline-flex items-center gap-2 font-medium text-white">
                    <span className="h-2.5 w-2.5 rounded-full bg-white" />
                    Savings
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Mechanical Hairline Instrument Dial Telemetry Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.14, ease: EDITORIAL_EASE }}
          className="card mt-6 cursor-pointer p-4 sm:p-6 lg:p-8"
          data-zoom=""
          data-zoom-title="Live Commute Instrument Cluster"
          data-zoom-caption="Real-time running cost, power cost drop, petrol avoided and CO₂ saved."
          data-zoom-details={`EV Running: ${formatINR(calc.evRunning)}/mo|Power Cost Drop: ${calc.energySavedPct}%|Petrol Avoided: ${calc.petrolLitersSaved} L/yr|CO₂ Avoided: ${calc.co2SavedKg} kg/yr`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
            <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-white">
              <Gauge size={13} />
              Live Commute Instrument Cluster
            </span>
            <span className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] tabular-nums text-white/60">
              {ACTIVE_MODEL.label} · {ACTIVE_STATE.label} · {dailyKm} km/day
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
            <InstrumentDial
              prefix="₹"
              value={calc.evRunning}
              unit="/mo"
              formatLocale
              label="EV Running Power"
              sublabel={`vs ₹${calc.iceRunning.toLocaleString('en-IN')}/mo petrol`}
              ratio={Math.min(0.96, Math.max(0.14, calc.evRunning / 650))}
              delay={0}
            />
            <InstrumentDial
              value={calc.energySavedPct}
              unit="%"
              label="Power Cost Drop"
              sublabel={`₹${calc.evPerKm}/km vs ₹${calc.petrolPerKm}/km`}
              ratio={calc.energySavedPct / 100}
              delay={0.08}
            />
            <InstrumentDial
              value={calc.petrolLitersSaved}
              unit="L"
              formatLocale
              label="Petrol Avoided / Yr"
              sublabel="12-month cumulative"
              ratio={Math.min(0.98, Math.max(0.08, calc.petrolLitersSaved / 900))}
              delay={0.16}
            />
            <InstrumentDial
              value={calc.co2SavedKg}
              unit="kg"
              formatLocale
              accent="silver"
              label="CO₂ Avoided / Yr"
              sublabel="Tailpipe emissions saved"
              ratio={Math.min(0.98, Math.max(0.08, calc.co2SavedKg / 2100))}
              delay={0.24}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
