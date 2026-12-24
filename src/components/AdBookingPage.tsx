import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  Film,
  ImageIcon,
  Landmark,
  Mail,
  QrCode,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { ASSETS, portalLink } from '../data/wbcData';
import {
  AD_PAYMENT_METHODS,
  AD_SLOT_OPTIONS,
  CURRENCY_META,
  type AdCurrency,
  type AdPaymentMethodId,
  type AdSlotId,
  buildAdPortalBookingUrl,
  formatAdPrice,
} from '../data/adSlotsData';
import { WHATSAPP_DISPLAY, WHATSAPP_URL, WhatsAppIcon } from './WhatsAppIcon';

interface AdBookingPageProps {
  initialSlot?: AdSlotId;
  onBack: () => void;
  onOpenAdvertising?: () => void;
}

const MONTH_OPTIONS = [1, 3, 6, 12];

function getPaymentIcon(methodId: AdPaymentMethodId) {
  switch (methodId) {
    case 'wbc-portal':
      return <CreditCard className="w-4 h-4 shrink-0" />;
    case 'bank-transfer':
      return <Landmark className="w-4 h-4 shrink-0" />;
    case 'mobile-wallet':
      return <Smartphone className="w-4 h-4 shrink-0" />;
    case 'qr-pay':
      return <QrCode className="w-4 h-4 shrink-0" />;
  }
}

export function AdBookingPage({ initialSlot = 'flyer', onBack, onOpenAdvertising }: AdBookingPageProps) {
  const [slotId, setSlotId] = useState<AdSlotId>(initialSlot);
  const [currency, setCurrency] = useState<AdCurrency>('USD');
  const [months, setMonths] = useState<number>(1);
  const [paymentMethod, setPaymentMethod] = useState<AdPaymentMethodId>('wbc-portal');

  useEffect(() => {
    setSlotId(initialSlot);
  }, [initialSlot]);

  const selectedSlot = AD_SLOT_OPTIONS.find((s) => s.id === slotId) || AD_SLOT_OPTIONS[0];
  const selectedPayment =
    AD_PAYMENT_METHODS.find((m) => m.id === paymentMethod) || AD_PAYMENT_METHODS[0];
  const unitPrice = selectedSlot.pricing[currency];
  const totalPrice = unitPrice * months;

  const livePortalUrl = buildAdPortalBookingUrl({
    slot: slotId,
    currency,
    months,
    paymentMethod,
  });

  return (
    <div className="bg-slate-50 min-h-[80vh]">
      {/* Compact Dark Navy Page Hero */}
      <section className="bg-[#050f1e] text-white border-b border-white/10 py-6 lg:py-8">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#ebd189] hover:text-white mb-3 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home Page</span>
          </button>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold text-[#ebd189] tracking-wide mb-1">
                TO LET Advertising Booking Links · Exclusively via www.wbcportal.com
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
                Book Homepage Flyer &amp; 10-Second Video Ad Slots
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                Preview slot rates in USD, GBP, EUR, or PKR below and open <strong>www.wbcportal.com</strong> directly to complete your booking, flyer upload, and payment.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start sm:self-auto">
              {onOpenAdvertising && (
                <button
                  type="button"
                  onClick={onOpenAdvertising}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-white/25 hover:border-[#ebd189] text-white hover:text-[#ebd189] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Full Rate Card</span>
                </button>
              )}
              <a
                href={livePortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#fccd6f] hover:bg-[#f2be56] text-[#050f1e] text-xs font-bold rounded-md transition-colors whitespace-nowrap"
              >
                <span>Book on www.wbcportal.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Slot Selection, Rates & Direct Portal Links */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
                <strong>Direct Portal Booking Only:</strong> All advertising registrations, creative uploads, invoices, and payments are completed securely on <strong>www.wbcportal.com/advertise</strong>.
              </p>
              <a
                href={portalLink('advertise')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0a1b34] hover:bg-[#11294b] text-white text-xs font-bold rounded-md whitespace-nowrap shrink-0"
              >
                <span>Open Portal</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#fccd6f]" />
              </a>
            </div>

            {/* Step 1: Slot, Currency & Duration Selector */}
            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#9f791e] mb-1">Rate Preview &amp; Direct Booking Link</p>
                <h2 className="text-xl font-bold text-[#0a1b34]">
                  Select Advertising Slot, Currency &amp; Duration
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-2">
                    <span>Flyer Ad Slots (6) · 50+ Flyers · 10-Sec Rotation</span>
                    <span className="font-mono tabular-nums text-[#9f791e]">Single $100 · Double $200 / 30 Days</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {AD_SLOT_OPTIONS.filter((s) => s.type === 'flyer').map((option) => {
                      const active = option.id === slotId;
                      const isWide = option.id === 'flyer-double' || option.id === 'public-announcement';
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setSlotId(option.id)}
                          className={`text-left p-3 rounded-md border transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                            isWide ? 'col-span-2 sm:flex-row sm:items-center' : ''
                          } ${
                            active
                              ? 'bg-[#0a1b34] text-white border-[#0a1b34]'
                              : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-[#c59b38]'
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-1.5 text-[11px] mb-1">
                              <ImageIcon className="w-3.5 h-3.5 shrink-0 text-[#c59b38]" />
                              <span className={active ? 'text-[#ebd189] font-semibold' : 'text-[#9f791e] font-semibold'}>
                                {option.slotTag}
                              </span>
                            </div>
                            <div className="text-xs font-bold leading-snug">{option.shortLabel}</div>
                          </div>

                          <div className={`font-mono text-sm font-bold tabular-nums ${isWide ? 'sm:text-right' : `pt-2 border-t ${active ? 'border-white/15' : 'border-slate-200'}`} ${active ? 'text-[#ebd189]' : 'text-[#0a1b34]'}`}>
                            {formatAdPrice(option.pricing[currency], currency)}
                            <span className={`text-[10px] font-sans font-normal ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                              {' '}
                              / 30 Days
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-2">
                    <span>Video Ad Slots (5)</span>
                    <span className="font-mono tabular-nums text-[#9f791e]">Business Class $200 · Executive Class $500 / 30 Days</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {AD_SLOT_OPTIONS.filter((s) => s.type === 'video').map((option) => {
                      const active = option.id === slotId;
                      const isWide = option.id === 'executive-10s';
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setSlotId(option.id)}
                          className={`text-left p-3 rounded-md border transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                            isWide ? 'col-span-2 sm:flex-row sm:items-center' : ''
                          } ${
                            active
                              ? 'bg-[#0a1b34] text-white border-[#0a1b34]'
                              : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-[#c59b38]'
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-1.5 text-[11px] mb-1">
                              <Film className="w-3.5 h-3.5 shrink-0 text-[#c59b38]" />
                              <span className={active ? 'text-[#ebd189] font-semibold' : 'text-[#9f791e] font-semibold'}>
                                {option.slotTag}
                              </span>
                            </div>
                            <div className="text-xs font-bold leading-snug">{option.shortLabel}</div>
                          </div>

                          <div className={`font-mono text-sm font-bold tabular-nums ${isWide ? 'sm:text-right' : `pt-2 border-t ${active ? 'border-white/15' : 'border-slate-200'}`} ${active ? 'text-[#ebd189]' : 'text-[#0a1b34]'}`}>
                            {formatAdPrice(option.pricing[currency], currency)}
                            <span className={`text-[10px] font-sans font-normal ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                              {' '}
                              / 30 Days
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Complete Cost Details Table */}
              <div className="overflow-x-auto border border-slate-200 rounded-md">
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-slate-100 text-[#0a1b34] border-b border-slate-200">
                    <tr>
                      <th className="py-2 px-3 font-semibold">Slot Tier</th>
                      <th className="py-2 px-3 font-semibold text-right whitespace-nowrap">Intl (USD/GBP/EUR)</th>
                      <th className="py-2 px-3 font-semibold text-right whitespace-nowrap">Pakistan (PKR)</th>
                      <th className="py-2 px-3 font-semibold text-right whitespace-nowrap">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white font-mono tabular-nums">
                    <tr>
                      <td className="py-2 px-3 font-sans font-medium text-slate-800">Single Size Flyer Slot (Front Page)</td>
                      <td className="py-2 px-3 text-right text-[#0a1b34] font-semibold">$100 / £100 / €100</td>
                      <td className="py-2 px-3 text-right text-[#0a1b34] font-semibold">PKR 25,000</td>
                      <td className="py-2 px-3 text-right font-sans text-slate-500">30 Days</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-sans font-medium text-slate-800">Double Size Flyer Slot</td>
                      <td className="py-2 px-3 text-right text-[#0a1b34] font-semibold">$200 / £200 / €200</td>
                      <td className="py-2 px-3 text-right text-[#0a1b34] font-semibold">PKR 50,000</td>
                      <td className="py-2 px-3 text-right font-sans text-slate-500">30 Days</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-sans font-medium text-slate-800">Business Class Video</td>
                      <td className="py-2 px-3 text-right text-[#0a1b34] font-semibold">$200 / £200 / €200</td>
                      <td className="py-2 px-3 text-right text-[#0a1b34] font-semibold">PKR 50,000</td>
                      <td className="py-2 px-3 text-right font-sans text-slate-500">30 Days</td>
                    </tr>
                    <tr className="bg-amber-50/40">
                      <td className="py-2 px-3 font-sans font-semibold text-[#9f791e]">Executive Class Video</td>
                      <td className="py-2 px-3 text-right text-[#0a1b34] font-bold">$500 / £500 / €500</td>
                      <td className="py-2 px-3 text-right text-[#0a1b34] font-bold">PKR 100,000</td>
                      <td className="py-2 px-3 text-right font-sans text-slate-500">30 Days</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Currency & Duration selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div>
                  <div className="text-xs font-semibold text-slate-700 mb-2">Billing Currency</div>
                  <div
                    role="group"
                    aria-label="Select billing currency"
                    className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-md"
                  >
                    {(Object.keys(CURRENCY_META) as AdCurrency[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setCurrency(code)}
                        className={`py-2 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                          currency === code
                            ? 'bg-[#0a1b34] text-white'
                            : 'text-slate-600 hover:text-[#0a1b34]'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold text-slate-700 mb-2">Campaign Duration</div>
                  <div
                    role="group"
                    aria-label="Select campaign duration"
                    className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-md"
                  >
                    {MONTH_OPTIONS.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMonths(m)}
                        className={`py-2 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                          months === m
                            ? 'bg-[#0a1b34] text-white'
                            : 'text-slate-600 hover:text-[#0a1b34]'
                        }`}
                      >
                        {m} {m === 1 ? 'Mo' : 'Mos'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Options Available on www.wbcportal.com */}
            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#9f791e] mb-1">Handled Inside www.wbcportal.com</p>
                <h2 className="text-xl font-bold text-[#0a1b34]">
                  Accepted Payment Methods on the Portal
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {AD_PAYMENT_METHODS.map((method) => {
                  const active = method.id === paymentMethod;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`text-left p-4 rounded-md border transition-colors cursor-pointer space-y-1.5 ${
                        active
                          ? 'bg-[#0a1b34] text-white border-[#0a1b34]'
                          : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-[#c59b38]'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-sm font-bold">
                        <span className={active ? 'text-[#fccd6f]' : 'text-[#9f791e]'}>
                          {getPaymentIcon(method.id)}
                        </span>
                        <span>{method.label}</span>
                      </div>
                      <p className={`text-xs leading-relaxed ${active ? 'text-slate-300' : 'text-slate-600'}`}>
                        {method.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 border border-slate-200 rounded-md p-3.5">
                {selectedPayment.instructions}
              </p>
            </div>
          </div>

          {/* Right: Sticky Portal Booking Summary */}
          <aside className="lg:col-span-4 bg-[#050f1e] text-white border border-[#1c3b67] rounded-lg p-6 sm:p-7 space-y-6 lg:sticky lg:top-24">
            <div className="space-y-1 border-b border-white/10 pb-4">
              <div className="text-[11px] font-semibold text-[#ebd189] uppercase tracking-wide">
                Selected Slot Summary
              </div>
              <h3 className="text-lg font-bold text-white leading-snug">{selectedSlot.title}</h3>
              <p className="text-xs text-slate-300">{selectedSlot.durationLabel}</p>
            </div>

            <ul className="space-y-2 text-xs text-slate-200">
              {selectedSlot.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#fccd6f] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-white/10 pt-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Monthly Rate ({currency})</span>
                <span className="font-mono tabular-nums text-white">{formatAdPrice(unitPrice, currency)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Duration</span>
                <span className="font-mono tabular-nums text-white">
                  {months} {months === 1 ? 'month' : 'months'}
                </span>
              </div>
              <div className="flex items-end justify-between gap-2 pt-2 border-t border-white/10">
                <span className="text-sm text-slate-300">Estimated Total</span>
                <span className="font-mono text-3xl font-bold text-[#fccd6f] tabular-nums">
                  {formatAdPrice(totalPrice, currency)}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={livePortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#fccd6f] hover:bg-[#f2be56] text-[#050f1e] text-sm font-bold rounded-md transition-colors"
              >
                <span>Apply &amp; Book on www.wbcportal.com</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-semibold rounded-md transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp Desk ({WHATSAPP_DISPLAY})</span>
              </a>
              <a
                href="mailto:wbcintlworld@gmail.com"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-white/25 hover:border-[#fccd6f] text-white hover:text-[#fccd6f] text-xs font-semibold rounded-md transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>wbcintlworld@gmail.com</span>
              </a>
            </div>

            <div className="p-3 bg-white/5 border border-white/10 rounded-md flex items-center gap-3">
              <img
                src={ASSETS.qr}
                alt="WBC International Official QR Code"
                referrerPolicy="no-referrer"
                className="w-14 h-14 object-contain bg-white p-1 rounded shrink-0"
              />
              <p className="text-[11px] text-slate-300 leading-snug">
                Scan to open <strong className="text-white">www.wbcportal.com</strong> on your phone.
              </p>
            </div>

            <div className="flex items-start gap-2 text-[11px] text-slate-300 pt-2 border-t border-white/10">
              <ShieldCheck className="w-4 h-4 text-[#fccd6f] shrink-0 mt-0.5" />
              <span>
                All creative uploads, booking forms, invoices, and payments are completed exclusively on <strong>www.wbcportal.com</strong>.
              </span>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
