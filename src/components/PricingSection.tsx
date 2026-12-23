import { useState } from 'react';
import { Check, Pause, Play } from 'lucide-react';
import { buildWhatsAppUrl, PLAN_TIERS } from '@/data/siteData';
import { useMotion } from './MotionContext';

type DeviceCount = 1 | 2 | 3 | 4 | 5;

export function PricingSection({
  variant = 'home',
  id = 'pricing',
}: {
  variant?: 'home' | 'pricing';
  id?: string;
}) {
  const [devices, setDevices] = useState<DeviceCount>(1);
  const { paused, togglePaused } = useMotion();

  const deviceOptions: DeviceCount[] = [1, 2, 3, 4, 5];

  return (
    <section
      id={id}
      className="relative overflow-hidden bg-[#07090d] py-[48px] md:py-[76px] border-t border-[#182233]"
    >
      {/* Subtle sweeping cinema light */}
      <div
        aria-hidden="true"
        className="animate-cinema-light pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#1769f5]/10 to-transparent"
      />

      <div className="wrap relative z-10">
        {/* Header row: Title left, Device Segmented Selector right */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[580px]">
            <h2 className="text-[30px] md:text-[44px] font-extrabold leading-[1.14] tracking-[-0.02em] text-white">
              An IPTV plan for the way you watch.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#a8b0bf]">
              Choose how many screens will play at the same time, then your duration. Every price is
              the full USD total for that selection, not a monthly instalment.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#72a9ff]">
                Simultaneous devices
              </span>
              <button
                type="button"
                onClick={togglePaused}
                aria-label={paused ? 'Resume background motion' : 'Pause motion'}
                title={paused ? 'Resume motion' : 'Pause motion'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#303948] bg-[#0d1016] text-[#a8b0bf] transition hover:border-[#72a9ff] hover:text-white"
              >
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
            </div>

            {/* Segmented 1-5 Device Selector with sliding pill */}
            <div
              role="radiogroup"
              aria-label="Simultaneous devices"
              className="relative grid grid-cols-5 rounded-[7px] border border-[#253145] bg-[#0b1018] p-1 w-full sm:w-[310px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-[5px] transition-transform duration-300 ease-[cubic-bezier(.22,.8,.22,1)]"
                style={{
                  width: 'calc((100% - 8px) / 5)',
                  transform: `translateX(${(devices - 1) * 100}%)`,
                  background: 'linear-gradient(145deg, #378aff, #1459e1)',
                  boxShadow: '0 4px 14px rgba(20, 89, 225, 0.45)',
                }}
              />
              {deviceOptions.map((count) => {
                const active = devices === count;
                return (
                  <button
                    key={count}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    id={`device-count-${count}`}
                    onClick={() => setDevices(count)}
                    className={`relative z-10 py-2.5 text-center text-[15px] font-extrabold transition-colors ${
                      active ? 'text-white' : 'text-[#a8b0bf] hover:text-white'
                    }`}
                  >
                    {count}
                  </button>
                );
              })}
            </div>

            <p className="text-[12px] font-semibold text-[#b6c5d9]" aria-live="polite">
              {devices} simultaneous {devices === 1 ? 'device' : 'devices'} selected. All prices are
              USD totals.
            </p>
          </div>
        </div>

        {/* 4 Plan Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLAN_TIERS.map((tier) => {
            const price = tier.prices[devices];
            const refCode = variant === 'home' ? tier.refHome : tier.refPricing;
            const deviceWord = devices === 1 ? 'simultaneous device' : 'simultaneous devices';
            const monthWord = tier.months === 1 ? '1 month' : `${tier.months} months`;
            const waText = `Hi, I would like a ${tier.months}-month subscription for ${devices} ${deviceWord} at $${price} USD total. Please help me get started.\n\nRef: ${refCode}`;

            return (
              <article
                key={tier.months}
                className={`group relative flex flex-col justify-between rounded-[8px] p-6 transition-all duration-200 hover:-translate-y-1 hover:scale-[1.025] ${
                  tier.featured
                    ? 'border border-[#448aff] hover:border-[#70acff] shadow-[0_18px_40px_rgba(20,89,225,0.22)]'
                    : 'border border-[#334053] hover:border-[#70acff]'
                }`}
                style={{
                  background: tier.featured
                    ? 'linear-gradient(155deg, #163668 0%, #0f1b2e 52%, #0c1523 100%)'
                    : 'linear-gradient(155deg, #151d2a 0%, #0c1017 48%, #0c111b 100%)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#83b4ff]">
                      {tier.label}
                    </span>
                    {tier.featured && (
                      <span className="rounded-[4px] bg-[#7bb8ff] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#041126]">
                        BEST VALUE
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span
                      key={`${tier.months}-${devices}`}
                      className="animate-price-refresh text-[54px] md:text-[60px] font-bold leading-none tracking-[-0.03em] text-white tabular-nums"
                    >
                      ${price}
                    </span>
                  </div>
                  <p className="mt-2 text-[12px] font-semibold text-[#a1b5d0]">
                    USD total / {monthWord}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[#253145] pt-5 text-[14px] text-[#dce5f4]">
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#4ea1ff]" />
                      <span>International channel options</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#4ea1ff]" />
                      <span>Movies &amp; Series</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#4ea1ff]" />
                      <span>HD &amp; 4K Options</span>
                    </li>
                    <li className="flex items-center gap-2.5 font-semibold text-white">
                      <Check className="h-4 w-4 shrink-0 text-[#4ea1ff]" />
                      <span>
                        {devices} {deviceWord}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#4ea1ff]" />
                      <span>WhatsApp Setup Support</span>
                    </li>
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(waText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={`plan-cta-${tier.months}m`}
                  className={`btn-sheen mt-7 inline-flex w-full items-center justify-center rounded-[7px] px-4 py-3.5 text-[14px] font-bold text-white ${
                    tier.featured
                      ? 'bg-gradient-to-r from-[#0862f5] to-[#258cff]'
                      : 'bg-[#1263e8] hover:bg-[#1769f5]'
                  }`}
                >
                  Get Access Now
                </a>
              </article>
            );
          })}
        </div>

        {/* Full 5x4 USD Price Comparison Table */}
        <div className="mt-12 overflow-hidden rounded-[8px] border border-[#253145] bg-[#0b0f17]">
          <div className="border-b border-[#253145] px-5 py-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[15px] font-bold text-white">
              Full USD Price Comparison (1–5 Simultaneous Devices)
            </h3>
            <span className="text-[12px] text-[#a8b0bf]">
              All prices are full USD totals for the selected term
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-[14px]">
              <thead>
                <tr className="border-b border-[#253145] bg-[#0e1420] text-[12px] font-bold uppercase tracking-wider text-[#83b4ff]">
                  <th className="px-5 py-3.5">Simultaneous Devices</th>
                  <th className="px-5 py-3.5">1 Month</th>
                  <th className="px-5 py-3.5">3 Months</th>
                  <th className="px-5 py-3.5">6 Months</th>
                  <th className="px-5 py-3.5">12 Months (Best Value)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1b2434] tabular-nums">
                {deviceOptions.map((d) => {
                  const isSelected = d === devices;
                  return (
                    <tr
                      key={d}
                      onClick={() => setDevices(d)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[#132645]/60 text-white font-semibold'
                          : 'text-[#b6c5d9] hover:bg-[#101827]'
                      }`}
                    >
                      <td className="px-5 py-3.5">
                        {d} {d === 1 ? 'device' : 'devices'}
                      </td>
                      <td className="px-5 py-3.5">${PLAN_TIERS[0].prices[d]}</td>
                      <td className="px-5 py-3.5">${PLAN_TIERS[1].prices[d]}</td>
                      <td className="px-5 py-3.5">${PLAN_TIERS[2].prices[d]}</td>
                      <td className="px-5 py-3.5 text-[#7bb8ff] font-bold">
                        ${PLAN_TIERS[3].prices[d]}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
