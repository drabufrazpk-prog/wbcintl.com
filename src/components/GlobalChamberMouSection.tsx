import { useState } from 'react';
import { ArrowUpRight, Globe2 } from 'lucide-react';
import { portalLink } from '../data/wbcData';

const MOU_IMAGE_URL = '/src/assets/images/chamber_mou_collaboration_1797798872696.jpg';

const COLLABORATION_REGIONS = [
  'Pakistan',
  'United States (USA)',
  'Europe',
  'Australia',
  'Africa',
  'Arab & Middle East',
];

const INSTITUTION_PILLARS = [
  {
    index: '01',
    title: 'Chambers of Commerce & Business Councils',
    description:
      'Active MoUs and working collaborations with renowned chambers of commerce and bilateral business councils across Pakistan and major global markets.',
  },
  {
    index: '02',
    title: 'Women’s Chambers of Commerce',
    description:
      'Dedicated institutional partnerships supporting women entrepreneurs, female-led enterprises, leadership exchanges, and international trade representation.',
  },
  {
    index: '03',
    title: 'Business Departments & Trade Bodies',
    description:
      'Coordination with trade associations, industry departments, and export facilitation bodies to open credible B2B and cross-border channels.',
  },
  {
    index: '04',
    title: 'Business Delegations, Expos & Global Events',
    description:
      'Co-hosted outbound and inbound trade delegations, international exhibitions, and business summits designed to create direct commercial growth for members.',
  },
];

interface GlobalChamberMouSectionProps {
  onViewMembership?: () => void;
}

export function GlobalChamberMouSection({ onViewMembership }: GlobalChamberMouSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="chamber-mous"
      className="bg-slate-50 py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: High-fidelity MoU Signing Photograph */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] rounded-xl overflow-hidden border border-slate-200 bg-[#0a1b34]">
              {!imageFailed ? (
                <img
                  src={MOU_IMAGE_URL}
                  alt="International Chamber of Commerce, Business Council, and Women’s Chamber leaders signing a Memorandum of Understanding with WBC International"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#050f1e] via-[#0a1b34] to-[#132c52]">
                  <Globe2 className="w-12 h-12 text-[#fccd6f] mb-4" aria-hidden="true" />
                  <p className="text-lg font-bold text-white max-w-sm">
                    Global Chamber of Commerce &amp; Business Council MoUs
                  </p>
                  <p className="text-xs text-slate-300 mt-2 max-w-xs leading-relaxed">
                    Pakistan · USA · Europe · Australia · Africa · Arab &amp; Middle East
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050f1e]/92 via-[#050f1e]/55 to-transparent p-6 sm:p-7">
                <p className="text-xs font-medium text-[#fccd6f] tracking-wide">
                  International MoUs · Trade Delegations · Joint Expos &amp; Events
                </p>
                <p className="text-sm sm:text-base font-semibold text-white mt-1 leading-snug max-w-lg">
                  Building verified institutional bridges that directly strengthen and expand our members’ businesses worldwide.
                </p>
              </div>
            </div>

            {/* Clean unboxed region strip below image */}
            <div className="pt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-600">
              <span className="font-semibold text-[#0a1b34]">Collaboration Regions:</span>
              {COLLABORATION_REGIONS.map((region, idx) => (
                <span key={region} className="inline-flex items-center gap-2.5">
                  <span>{region}</span>
                  {idx < COLLABORATION_REGIONS.length - 1 && (
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Editorial Note, Member Benefit Statement & 4 Institutional Pillars */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-7">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#9f791e] tracking-wide">
                Global Institutional Note · Strategic MoUs &amp; Collaborations
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1b34] tracking-tight leading-tight text-balance">
                Partnering with Leading Chambers of Commerce &amp; Business Councils Worldwide
              </h2>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                WBC International is actively signing <strong>Memoranda of Understanding (MoUs)</strong> and entering into working collaborations with prominent <strong>Chambers of Commerce</strong>, <strong>Business Councils</strong>, <strong>Business Departments</strong>, and <strong>Women’s Chambers of Commerce</strong> across <strong>Pakistan, the USA, Europe, Australia, Africa, the Arab region, and beyond</strong>.
              </p>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Through these institutional partnerships for <strong>business delegations, international expos, and collaborative trade events</strong>, the direct benefits flow to our valued members — giving their companies stronger global credibility, faster cross-border introductions, and significant business growth.
              </p>
            </div>

            {/* Clean hairline-divided pillar list (no nested boxes, no thick left borders) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-6 border-t border-slate-200">
              {INSTITUTION_PILLARS.map((pillar) => (
                <div key={pillar.index} className="space-y-1.5">
                  <div className="text-xs font-mono font-semibold text-[#9f791e] tabular-nums">
                    {pillar.index}.
                  </div>
                  <h3 className="text-sm font-bold text-[#0a1b34] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Action row: single primary CTA + quiet secondary link */}
            <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-slate-200">
              <a
                href={portalLink('register')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0a1b34] hover:bg-[#11294b] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Join WBC Membership</span>
                <ArrowUpRight className="w-4 h-4 text-[#d9b65c]" />
              </a>

              {onViewMembership && (
                <button
                  type="button"
                  onClick={onViewMembership}
                  className="text-sm font-semibold text-[#0a1b34] hover:text-[#9f791e] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Membership Benefits
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
