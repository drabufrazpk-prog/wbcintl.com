import { ArrowUpRight, CalendarClock, Globe2 } from 'lucide-react';
import { portalLink } from '../data/wbcData';
import { WHATSAPP_URL, WhatsAppIcon } from './WhatsAppIcon';
import conferenceImg from '../assets/images/wbc_leadership_conference_1797959560059.jpg';
import expoImg from '../assets/images/wbc_international_expo_1797959558361.jpg';

export function EventsSection() {
  const events = [
    {
      id: 'leadership-conference',
      date: 'Under Process · Date Not Announced',
      venue: 'Europe · Asia · Americas · Africa · Pakistan · Qatar',
      title: 'World Business Leadership Competition & Conference',
      subtitle: 'Recognizing Excellence · Inspiring Global Leaders & CEOs',
      image: conferenceImg,
      details: [
        '10 Award Categories including Best Global Business Leader, Best CEO & Best International Entrepreneur',
        'Best Women Business Leader, Best Young Entrepreneur & Best Startup of the Year',
        'Best Innovative Company, Best Export/Trade Company, Best Investor & Best CSR Initiative',
      ],
      portalHref: portalLink('events', { event: 'leadership-conference' }),
      cta: 'Register & Nominate',
    },
    {
      id: 'wbc-international-expo',
      date: 'Under Process · Date Not Announced',
      venue: 'Europe · Asia · Americas · Africa · Pakistan · Qatar',
      title: 'WBC International – Global Expo',
      subtitle: '50 Global Industry Exhibition Categories · EXHIBIT • CONNECT • INNOVATE • TRADE • INVEST',
      image: expoImg,
      details: [
        'Health & Food: Pharmaceutical companies, nutrition, hospitals, food sectors & culinary trade',
        'Beauty & Textile: Cosmetics, personal care, garments, fashion & textile manufacturers',
        'Machinery & Robotics: Industrial equipment, automation, AI robotics & engineering solutions',
      ],
      portalHref: portalLink('events', { event: 'wbc-international-expo' }),
      cta: 'Book Stall via Portal',
    },
  ];

  return (
    <section id="events" className="bg-slate-50 py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-2">
            Official Flagship Events in the World
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1b34] tracking-tight">
            Upcoming Global Events
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Connect face-to-face with delegations, exhibitors, investors, and executives across Europe, Asia, the Americas, Africa, Pakistan, and Qatar. Dates are under process and will be announced officially.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {events.map((ev) => (
            <article
              key={ev.id}
              className="bg-white border border-slate-200 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-5 bg-[#050f1e] aspect-[16/10] lg:aspect-auto lg:min-h-[300px] overflow-hidden">
                <img
                  src={ev.image}
                  alt={ev.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center bg-[#061224]"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#9f791e] mb-2">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarClock className="w-3.5 h-3.5" />
                      {ev.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Globe2 className="w-3.5 h-3.5" />
                      {ev.venue}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#0a1b34] leading-snug">
                    {ev.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5">{ev.subtitle}</p>

                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    {ev.details.map((line) => (
                      <li key={line} className="leading-relaxed">
                        • {line}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
                  <a
                    href={ev.portalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0a1b34] hover:bg-[#11294b] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>{ev.cta}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#d9b65c]" />
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#25D366]/40 bg-[#25D366]/5 hover:bg-[#25D366]/10 hover:border-[#25D366] text-[#0a1b34] text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
