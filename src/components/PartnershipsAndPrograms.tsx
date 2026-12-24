import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { USA_FRANCHISE_REGIONS } from '../data/globalNetwork';
import { portalLink } from '../data/wbcData';

type ProgramTab = 'jv' | 'ambassador' | 'coordinator' | 'providers' | 'women-youth' | 'trade';

export function PartnershipsAndPrograms() {
  const [tab, setTab] = useState<ProgramTab>('jv');

  const tabs: { id: ProgramTab; label: string }[] = [
    { id: 'jv', label: 'Joint Ventures & USA Franchise' },
    { id: 'ambassador', label: 'Global Ambassadors' },
    { id: 'coordinator', label: 'City Coordinators' },
    { id: 'providers', label: 'Service Providers' },
    { id: 'women-youth', label: 'Women & Youth Programs' },
    { id: 'trade', label: 'Brokers & Sell Franchise' },
  ];

  return (
    <section id="partnerships" className="bg-white py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-2">
            Global Expansion & Leadership Ecosystem
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1b34] tracking-tight">
            Partnerships, Representatives & Specialized Programs
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Every partnership, joint venture, ambassador appointment, coordinator registration, and service provider onboarding is managed centrally through <strong>www.wbcportal.com</strong> under written agreements.
          </p>
        </div>

        {/* Clean segmented tabs */}
        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-slate-200 mb-10">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                tab === item.id
                  ? 'bg-[#0a1b34] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Joint Venture & USA Franchise */}
        {tab === 'jv' && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-[#0a1b34]">
                    Country & City Joint Venture Program
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    Chambers of commerce, corporate groups, consultancy firms, and established business leaders can apply to lead WBC International’s national or city-level network. Revenue sharing applies to eligible collected membership and approved project revenue under signed written agreements.
                  </p>
                </div>

                {/* Revenue-Sharing Model */}
                <div className="grid grid-cols-3 gap-4 border border-slate-200 rounded-lg p-5 bg-slate-50">
                  <div>
                    <div className="font-mono text-2xl sm:text-3xl font-bold text-[#0a1b34] tabular-nums">10%</div>
                    <div className="text-xs font-semibold text-slate-700 mt-1">Country JV Partner</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">National attribution</div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl sm:text-3xl font-bold text-[#9f791e] tabular-nums">15%</div>
                    <div className="text-xs font-semibold text-slate-700 mt-1">City JV Partner</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">City-level attribution</div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl sm:text-3xl font-bold text-[#0a1b34] tabular-nums">75%</div>
                    <div className="text-xs font-semibold text-slate-700 mt-1">WBC International</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Global platform & ops</div>
                  </div>
                </div>

                {/* Proposed Country JV Fees */}
                <div>
                  <h4 className="text-sm font-bold text-[#0a1b34] mb-3">
                    Proposed Country Joint Venture Appointment Fees
                  </h4>
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
                        <tr>
                          <th className="py-2.5 px-4 font-semibold">Region / Market</th>
                          <th className="py-2.5 px-4 font-semibold">Initial JV Fee</th>
                          <th className="py-2.5 px-4 font-semibold">Terms</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        <tr>
                          <td className="py-2.5 px-4 text-slate-700">United States / USD-designated markets</td>
                          <td className="py-2.5 px-4 font-mono font-semibold text-[#0a1b34] tabular-nums">US$5,000</td>
                          <td className="py-2.5 px-4 text-slate-500 text-xs">Written JV Agreement</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 text-slate-700">Europe (Eurozone)</td>
                          <td className="py-2.5 px-4 font-mono font-semibold text-[#0a1b34] tabular-nums">€5,000</td>
                          <td className="py-2.5 px-4 text-slate-500 text-xs">Written JV Agreement</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 text-slate-700">United Kingdom</td>
                          <td className="py-2.5 px-4 font-mono font-semibold text-[#0a1b34] tabular-nums">£5,000</td>
                          <td className="py-2.5 px-4 text-slate-500 text-xs">Written JV Agreement</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={portalLink('country-jv')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0a1b34] hover:bg-[#11294b] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>Country JV Form</span>
                    <ArrowUpRight className="w-4 h-4 text-[#d9b65c]" />
                  </a>
                  <a
                    href={portalLink('city-jv')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>City JV Form</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right Column: Implementation Phases & Docs */}
              <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-6 space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-[#0a1b34] mb-3">4-Phase Implementation Plan</h4>
                  <ol className="space-y-3 text-sm text-slate-700">
                    <li className="flex gap-3">
                      <span className="font-mono text-xs font-semibold text-[#9f791e] pt-0.5">01</span>
                      <span><strong>Application & Evaluation</strong> — Review legal registration, credentials, and experience.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono text-xs font-semibold text-[#9f791e] pt-0.5">02</span>
                      <span><strong>Partnership Approval</strong> — Negotiate terms, sign formal JV Agreement, issue appointment docs.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono text-xs font-semibold text-[#9f791e] pt-0.5">03</span>
                      <span><strong>Country & City Operations</strong> — Appoint Directors, City Partners, launch membership growth.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono text-xs font-semibold text-[#9f791e] pt-0.5">04</span>
                      <span><strong>Global Networking</strong> — Integrate with WBC Portal, B2B trade, and international summits.</span>
                    </li>
                  </ol>
                </div>

                <div className="pt-5 border-t border-slate-200">
                  <h4 className="text-sm font-bold text-[#0a1b34] mb-2.5">Required Application Documents</h4>
                  <ul className="grid grid-cols-1 gap-1.5 text-xs text-slate-600">
                    <li>• Company Registration Certificate & legal documents</li>
                    <li>• Company Profile & existing business activities</li>
                    <li>• Director / authorized representative ID</li>
                    <li>• Proposed Country or City Business Development Plan</li>
                    <li>• References & proposed operational management structure</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* USA 5-Region Franchise Territories */}
            <div className="pt-10 border-t border-slate-200">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-[#0a1b34]">
                    United States Regional Franchise Opportunity (5 Regions)
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 max-w-3xl">
                    Covering all <strong>50 U.S. States</strong> and <strong>250 major business cities</strong> (5 cities per state) organized across five regional franchise territories.
                  </p>
                </div>
                <a
                  href={portalLink('usa-franchise')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9f791e] hover:text-[#7f5f12] underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  <span>Apply for USA Region</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {USA_FRANCHISE_REGIONS.map((region) => (
                  <div
                    key={region.number}
                    className="p-4 border border-slate-200 rounded-lg bg-white hover:border-[#c59b38] transition-colors"
                  >
                    <div className="font-mono text-xs font-semibold text-[#9f791e]">{region.number}</div>
                    <h4 className="font-bold text-sm text-[#0a1b34] mt-1">{region.name}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2.5">
                      {region.states.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Global Ambassadors */}
        {tab === 'ambassador' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-2xl font-bold text-[#0a1b34]">Global Business Ambassador Program</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Represent WBC International at the national level, promote trade delegations, build chamber alliances, and earn tracked referral commissions on eligible collected revenue inside www.wbcportal.com.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Country-level Ambassador selection & territory representation',
                  'Referral tracking & transparent commission reports on WBC Portal',
                  'Digital Ambassador ID card & QR verification credential',
                  'Direct invitation to WBC International Expo',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#9f791e] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-4">
                <a
                  href={portalLink('ambassador')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0a1b34] hover:bg-[#11294b] text-white text-sm font-semibold rounded-md transition-colors"
                >
                  <span>Become a Global Ambassador</span>
                  <ArrowUpRight className="w-4 h-4 text-[#d9b65c]" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 bg-[#0a1b34] text-white rounded-lg p-6 sm:p-8">
              <p className="text-xs font-medium text-[#ebd189]">Draft Country Ambassador Fee</p>
              <div className="font-mono text-4xl font-bold text-white mt-2 tabular-nums">US$1,000</div>
              <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                Subject to verification, due diligence, and execution of the written WBC Ambassador Agreement via www.wbcportal.com.
              </p>
            </div>
          </div>
        )}

        {/* City Coordinators */}
        {tab === 'coordinator' && (
          <div className="space-y-8">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-bold text-[#0a1b34]">Global City Coordinators Program</h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                Expanding grassroots representation across <strong>100 Countries</strong>, <strong>1,000 Major Business Cities</strong>, and a target network of <strong>20,000 Coordinators</strong> worldwide.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { title: 'Student Coordinators', desc: 'Campus outreach, student memberships, and 3/6-month internship referrals.' },
                { title: 'Women Business Coordinators', desc: 'Mobilizing women entrepreneurs, startups, and 2027 leadership nominees.' },
                { title: 'Business Coordinators', desc: 'Connecting local SMEs, traders, exporters, and service providers.' },
                { title: 'Elite Executive Coordinators', desc: 'Senior liaisons engaging CEOs, investors, and corporate chambers.' },
              ].map((card, i) => (
                <div key={card.title} className="p-5 border border-slate-200 rounded-lg bg-slate-50">
                  <div className="font-mono text-xs text-[#9f791e] font-semibold">0{i + 1}</div>
                  <h4 className="font-bold text-base text-[#0a1b34] mt-2">{card.title}</h4>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
            <a
              href={portalLink('coordinator')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0a1b34] hover:bg-[#11294b] text-white text-sm font-semibold rounded-md transition-colors"
            >
              <span>Become a Global Coordinator</span>
              <ArrowUpRight className="w-4 h-4 text-[#d9b65c]" />
            </a>
          </div>
        )}

        {/* Service Providers */}
        {tab === 'providers' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-2xl font-bold text-[#0a1b34]">
                Become an Official WBC Service Provider
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                WBC International invites qualified organizations to serve as official Call Center, Marketing Center, Legal, Accounting, Logistics, and IT Services Providers supporting business operations across 100+ countries.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700 pt-2">
                {[
                  'International Call Center Services',
                  'Marketing & Business Development',
                  'Appointment Setting & Lead Generation',
                  'Digital, Software & IT Services',
                  'Virtual Staff Training & HR Support',
                  'Legal, Accounting & Taxation Advisory',
                  'Import–Export & Logistics Support',
                  'Event & Delegation Coordination',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#9f791e] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-4">
                <a
                  href={portalLink('service-provider')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0a1b34] hover:bg-[#11294b] text-white text-sm font-semibold rounded-md transition-colors"
                >
                  <span>Service Provider Registration</span>
                  <ArrowUpRight className="w-4 h-4 text-[#d9b65c]" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-6">
              <h4 className="font-bold text-base text-[#0a1b34]">Why Register as an Official Provider?</h4>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Reach 500+ member companies and expanding country/city hubs requiring trusted local and remote delivery partners across trade, technology, branding, and compliance.
              </p>
              <a
                href={portalLink('investor')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9f791e] hover:text-[#7f5f12] underline underline-offset-4"
              >
                <span>Also explore Investor Registration</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {/* Women & Youth */}
        {tab === 'women-youth' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 sm:p-8 border border-slate-200 rounded-lg bg-slate-50 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold text-[#9f791e]">2027 Global Leader Program</p>
                <h3 className="text-2xl font-bold text-[#0a1b34] mt-1">Women Empowerment & Awards</h3>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  Empowering, recognizing, and connecting women entrepreneurs and executives worldwide. Includes dedicated Women Business Directory access, mentorship, investor introductions, and the 2027 Business Women Global Leader Awards.
                </p>
              </div>
              <a
                href={portalLink('women-empowerment')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0a1b34] hover:bg-[#11294b] text-white text-sm font-semibold rounded-md transition-colors self-start"
              >
                <span>Apply via WBC Portal</span>
                <ArrowUpRight className="w-4 h-4 text-[#d9b65c]" />
              </a>
            </div>

            <div className="p-6 sm:p-8 border border-slate-200 rounded-lg bg-slate-50 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold text-[#9f791e]">3-Month & 6-Month Tracks</p>
                <h3 className="text-2xl font-bold text-[#0a1b34] mt-1">Global Student Internship Program</h3>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  Practical online, hybrid, and onsite internships for university students, recent graduates, and degree holders in IT, Business, Finance, Marketing, HR, and Management — with certificates and digital student ID cards.
                </p>
              </div>
              <a
                href={portalLink('student-internship')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-sm font-semibold rounded-md transition-colors self-start"
              >
                <span>Apply for Internship</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {/* Commission Agent / Indenter / Broker / Franchise */}
        {tab === 'trade' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 sm:p-8 border border-slate-200 rounded-lg bg-white flex flex-col justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold text-[#0a1b34]">Commission Agent, Indenter & Broker Services</h3>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  Facilitate commercial buying, selling, industrial indenting, import–export sourcing, and cross-border B2B introductions through structured written agreements managed in www.wbcportal.com.
                </p>
              </div>
              <a
                href={portalLink('broker-indenter')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0a1b34] hover:bg-[#11294b] text-white text-sm font-semibold rounded-md transition-colors self-start"
              >
                <span>Register as Agent / Broker</span>
                <ArrowUpRight className="w-4 h-4 text-[#d9b65c]" />
              </a>
            </div>

            <div className="p-6 sm:p-8 border border-slate-200 rounded-lg bg-white flex flex-col justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold text-[#0a1b34]">Sell Your Company Franchise Globally</h3>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  Package, market, and expand your established brand or franchise across Pakistan and international territories with direct access to verified investors and regional joint venture operators.
                </p>
              </div>
              <a
                href={portalLink('sell-franchise')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-sm font-semibold rounded-md transition-colors self-start"
              >
                <span>Submit Business Proposal</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
