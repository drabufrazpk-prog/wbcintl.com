import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GLOBAL_SERVICES, portalLink, type ServiceCategory } from '../data/wbcData';

const CATEGORIES: ServiceCategory[] = [
  'All',
  'Trade & Networking',
  'Corporate & Finance',
  'Digital & IT',
  'Programs & Events',
  'Advisory & Legal',
];

export function ServicesSection() {
  const [category, setCategory] = useState<ServiceCategory>('All');

  const filtered =
    category === 'All'
      ? GLOBAL_SERVICES
      : GLOBAL_SERVICES.filter((s) => s.category === category);

  return (
    <section id="services" className="bg-slate-50 py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-2">
              One Member · 25 Global Services
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1b34] tracking-tight">
              Our 25 Professional Services
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              From cross-border trade matchmaking and business taxation to digital transformation, leadership competitions, and legal compliance referrals.
            </p>
          </div>

          <a
            href={portalLink('services')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0a1b34] hover:text-[#9f791e] underline underline-offset-4 whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>Access Services on WBC Portal</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Interactive Filter Controls */}
        <div className="flex flex-wrap items-center gap-2 mb-8 pb-6 border-b border-slate-200">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-[#0a1b34] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-[#c59b38] hover:text-[#0a1b34]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editorial numbered service grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0 border-t border-slate-200">
          {filtered.map((service) => (
            <div
              key={service.number}
              className="py-6 border-b border-slate-200 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <span className="font-mono text-xs font-semibold text-[#9f791e] tabular-nums">
                    {service.number}
                  </span>
                  <span className="text-[11px] text-slate-500">{service.category}</span>
                </div>
                <h3 className="text-base font-bold text-[#0a1b34] leading-snug">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
