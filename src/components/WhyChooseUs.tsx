import {BadgeIndianRupee, Layers, ShieldCheck, Wrench} from 'lucide-react';

const REASONS = [
  {
    icon: ShieldCheck,
    title: '100% Genuine Material',
    description:
      'Long-lasting CPVC/UPVC pipes, solid brass valves, and trusted sanitaryware built for daily use.',
  },
  {
    icon: Wrench,
    title: 'Fast Local Plumber Support',
    description:
      'Quick doorstep repair and new installation service across Mubarikpur, Punhana & nearby villages.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Fair & Transparent Retail Pricing',
    description:
      'Honest retail counter rates on every pipe, tap, and tank with clear service estimates upfront.',
  },
  {
    icon: Layers,
    title: 'Complete Range in One Store',
    description:
      'Pipes, elbows, mixers, showers, basins, commodes, water tanks, tools, and repair support together.',
  },
];

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="py-10 sm:py-14 lg:py-16 bg-[#E6F0FA] border-b border-[#CBD5E1]"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6">
        <div className="max-w-2xl mb-6 sm:mb-8">
          <p className="text-xs font-semibold text-[#0284C7] mb-1">Local Reliability</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F2942] text-balance">
            Why Choose Fauji Hardware &amp; Sanitary
          </h2>
        </div>

        {/* 2x2 Mobile Grid / 4-Column Desktop Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="bg-[#F7FAFC] rounded-xl border border-[#CBD5E1] p-3.5 sm:p-5 flex flex-col"
              >
                <span className="h-10 w-10 rounded-lg bg-[#E6F0FA] border border-[#CBD5E1]/70 text-[#0284C7] flex items-center justify-center mb-3 shrink-0">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-[13px] sm:text-base font-bold text-[#0F2942] leading-snug mb-1.5">
                  {reason.title}
                </h3>
                <p className="text-[12px] sm:text-sm text-slate-600 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
