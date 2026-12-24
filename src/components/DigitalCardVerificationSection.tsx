import { useMemo, useState, type FormEvent } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Lock,
  QrCode,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { PORTAL_BASE_URL } from '../data/wbcData';

interface PublicCredential {
  status: 'Active' | 'Pending';
  displayName: string;
  role: string;
  sector: string;
  idNumber: string;
  regNumber: string;
  jurisdiction: string;
  issueDate: string;
  expiryDate: string;
  isSample: boolean;
}

const SAMPLE_CREDENTIAL: PublicCredential = {
  status: 'Active',
  displayName: 'Executive Sample Credential',
  role: 'Country Ambassador',
  sector: 'Export, Import & Trade Logistics',
  idNumber: 'WBC-AMB-PKX-260101',
  regNumber: 'WBC-AMB-2026-000100',
  jurisdiction: 'Islamabad, Pakistan',
  issueDate: '2026-01-15',
  expiryDate: '2027-01-15',
  isSample: true,
};

const SAMPLE_TOKEN = SAMPLE_CREDENTIAL.regNumber;

// Standard Code 128B patterns (bar/space widths summing to 11; stop pattern has 13)
const CODE128_PATTERNS: string[] = [
  '212222', '222122', '222221', '121223', '121322', '131222', '122213', '122312', '132212', '221213',
  '221312', '231212', '112232', '122132', '122231', '113222', '123122', '123221', '223211', '221132',
  '221231', '213212', '223112', '312131', '311222', '321122', '321221', '312212', '322112', '322211',
  '212123', '212321', '232121', '111323', '131123', '131321', '112313', '132113', '132311', '211313',
  '231113', '231311', '112133', '112331', '132131', '113123', '113321', '133121', '313121', '211331',
  '231131', '213113', '213311', '213131', '311123', '311321', '331121', '312113', '312311', '332111',
  '314111', '221411', '431111', '111224', '111422', '121124', '121421', '141122', '141221', '112214',
  '112412', '122114', '122411', '142112', '142211', '241211', '221114', '413111', '241112', '134111',
  '111242', '121142', '121241', '114212', '124112', '124211', '411212', '421112', '421211', '212141',
  '214121', '412121', '111143', '111341', '131141', '114113', '114311', '411113', '411311', '113141',
  '114131', '311141', '411131', '211412', '211214', '211232', '2331112',
];

function Code128Barcode({ value }: { value: string }) {
  const { rects, totalWidth } = useMemo(() => {
    const startCode = 104; // Code 128B start
    const stopCode = 106;
    const codes: number[] = [startCode];
    let checksum = startCode;

    for (let i = 0; i < value.length; i++) {
      const charCode = value.charCodeAt(i);
      const val = charCode >= 32 && charCode <= 126 ? charCode - 32 : 0;
      codes.push(val);
      checksum += val * (i + 1);
    }

    codes.push(checksum % 103);
    codes.push(stopCode);

    const bars: { x: number; w: number }[] = [];
    let x = 8;
    for (const code of codes) {
      const pattern = CODE128_PATTERNS[code] ?? CODE128_PATTERNS[0];
      for (let j = 0; j < pattern.length; j++) {
        const w = Number(pattern[j]);
        if (j % 2 === 0) {
          bars.push({ x, w });
        }
        x += w;
      }
    }

    return { rects: bars, totalWidth: x + 8 };
  }, [value]);

  return (
    <div className="bg-white rounded px-2 py-1 flex flex-col items-center gap-0.5">
      <svg
        role="img"
        aria-label={`Code 128 barcode for ${value}`}
        viewBox={`0 0 ${totalWidth} 32`}
        className="w-full max-w-[190px] h-5"
        preserveAspectRatio="none"
      >
        <rect x={0} y={0} width={totalWidth} height={32} fill="#ffffff" />
        {rects.map((bar, idx) => (
          <rect key={idx} x={bar.x} y={0} width={bar.w} height={32} fill="#050f1e" />
        ))}
      </svg>
      <span className="font-mono text-[9px] font-bold tracking-[0.12em] text-[#050f1e] tabular-nums leading-none">
        {value}
      </span>
    </div>
  );
}

function buildVerifyPortalUrl(token: string): string {
  const clean = token.trim().slice(0, 128);
  return `${PORTAL_BASE_URL}/verify?token=${encodeURIComponent(clean)}`;
}

export function DigitalCardVerificationSection() {
  const [tokenInput, setTokenInput] = useState('');
  const [checkedToken, setCheckedToken] = useState<string | null>(null);
  const [result, setResult] = useState<'sample' | 'portal' | null>(null);

  const qrVerifyUrl = buildVerifyPortalUrl(SAMPLE_TOKEN);

  const runVerification = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    setCheckedToken(clean);
    const upper = clean.toUpperCase();
    if (
      upper === SAMPLE_CREDENTIAL.regNumber.toUpperCase() ||
      upper === SAMPLE_CREDENTIAL.idNumber.toUpperCase()
    ) {
      setResult('sample');
    } else {
      setResult('portal');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runVerification(tokenInput);
  };

  const handleTrySample = () => {
    setTokenInput(SAMPLE_TOKEN);
    runVerification(SAMPLE_TOKEN);
  };

  return (
    <section
      id="digital-card-verification"
      aria-labelledby="digital-card-verification-heading"
      className="bg-black text-white py-8 lg:py-10 border-y border-[#C9A44C]/30"
    >
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 space-y-5">
        {/* Compact Centered Header */}
        <div className="max-w-2xl mx-auto text-center space-y-1.5">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#ebd189] tracking-wide">
            <QrCode className="w-3 h-3" aria-hidden="true" />
            <span>Permanent ID · Code 128 Barcode · Random-Token QR</span>
          </p>
          <h2
            id="digital-card-verification-heading"
            className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight"
          >
            Automatic Digital Cards &amp; QR Verification
          </h2>
          <p className="text-xs text-slate-300 leading-snug">
            Every approved member, Ambassador, and Coordinator receives a unique permanent ID, Code 128 barcode, and random-token QR code. Scanning opens live verification showing only public credential fields — never private addresses or identity documents.
          </p>
        </div>

        {/* Compact Interactive Token Verification Bar */}
        <div className="max-w-2xl mx-auto bg-[#111111] border border-[#C9A44C]/40 rounded-lg p-3 sm:p-3.5 space-y-2">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="text"
                value={tokenInput}
                maxLength={128}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="Enter verification token from QR code"
                aria-label="Enter verification token from QR code"
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-black text-white placeholder:text-slate-400 border border-white/15 rounded-md focus:border-[#ebd189] focus:outline-none font-mono"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Verify Status</span>
            </button>
          </form>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-[11px] text-slate-400 leading-tight">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#ebd189] shrink-0" aria-hidden="true" />
              <span>
                Cards remain <strong className="text-white">Pending</strong> until an authorized WBC administrator approves the record and Finance confirms payment settlement.
              </span>
            </span>
            <button
              type="button"
              onClick={handleTrySample}
              className="text-left sm:text-right font-semibold text-[#ebd189] hover:text-white underline underline-offset-2 whitespace-nowrap cursor-pointer shrink-0"
            >
              Try Sample Token
            </button>
          </div>

          {/* Verification Result */}
          {result === 'sample' && (
            <div className="mt-1 p-2.5 rounded-md bg-emerald-950/50 border border-emerald-500/40 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div className="inline-flex items-center gap-1.5 text-emerald-300 text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Active — Public Credential Verified (Sample Format Only)</span>
                </div>
                <span className="font-mono text-[10px] text-emerald-200">
                  {SAMPLE_CREDENTIAL.regNumber}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] pt-1.5 border-t border-emerald-500/20">
                <div>
                  <div className="text-[10px] text-slate-400">Credential</div>
                  <div className="font-semibold text-white">{SAMPLE_CREDENTIAL.displayName}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">Role</div>
                  <div className="font-semibold text-white">{SAMPLE_CREDENTIAL.role}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">Jurisdiction</div>
                  <div className="font-semibold text-white">{SAMPLE_CREDENTIAL.jurisdiction}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">Valid Through</div>
                  <div className="font-mono font-semibold text-white tabular-nums">
                    {SAMPLE_CREDENTIAL.expiryDate}
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-slate-300 flex items-center gap-1">
                <Lock className="w-2.5 h-2.5 text-[#ebd189] shrink-0" />
                <span>Public fields only. Private addresses and identity documents are never displayed.</span>
              </p>
            </div>
          )}

          {result === 'portal' && checkedToken && (
            <div className="mt-1 p-2.5 rounded-md bg-amber-950/40 border border-[#C9A44C]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="space-y-0.5 text-[11px]">
                <div className="font-bold text-[#ebd189]">
                  Live Verification Required on www.wbcportal.com
                </div>
                <p className="text-slate-300 leading-snug">
                  Token <span className="font-mono text-white">{checkedToken}</span> is not a local sample credential. Open the central registry to confirm live status and payment settlement.
                </p>
              </div>
              <a
                href={buildVerifyPortalUrl(checkedToken)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 px-3 py-1.5 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#050f1e] text-[11px] font-bold rounded-md whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Verify on Portal</span>
                <ArrowUpRight className="w-3 h-3 shrink-0" />
              </a>
            </div>
          )}
        </div>

        {/* Compact Front & Back Official Credential Cards */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
          {/* FRONT CARD */}
          <article className="relative bg-gradient-to-br from-[#17140d] via-[#0b0b0b] to-[#1a150b] border border-[#C9A44C]/60 rounded-xl p-4 flex flex-col justify-between gap-2.5 shadow-lg overflow-hidden">
            <div className="flex items-start justify-between gap-2">
              <div className="leading-tight">
                <div className="text-[10px] font-bold tracking-[0.18em] text-[#ebd189]">
                  WBC INTERNATIONAL
                </div>
                <div className="text-[10px] text-slate-300">
                  Official Ambassador &amp; Coordinator Credential
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-[10px] font-bold shrink-0">
                <BadgeCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{SAMPLE_CREDENTIAL.status}</span>
              </span>
            </div>

            <div className="space-y-0.5 py-1.5 border-y border-[#C9A44C]/25">
              <h3 className="font-display text-base sm:text-lg font-bold text-white tracking-tight leading-tight">
                {SAMPLE_CREDENTIAL.displayName}
              </h3>
              <div className="text-xs font-semibold text-[#ebd189] leading-snug">
                {SAMPLE_CREDENTIAL.role}
              </div>
              <div className="text-[10px] text-slate-300 leading-snug">
                {SAMPLE_CREDENTIAL.sector}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px]">
              <div>
                <div className="text-[9px] font-semibold tracking-wider text-slate-400 uppercase leading-none">
                  ID Number
                </div>
                <div className="font-mono font-bold text-white mt-0.5 tabular-nums leading-tight">
                  {SAMPLE_CREDENTIAL.idNumber}
                </div>
              </div>
              <div>
                <div className="text-[9px] font-semibold tracking-wider text-slate-400 uppercase leading-none">
                  Reg No.
                </div>
                <div className="font-mono font-bold text-white mt-0.5 tabular-nums leading-tight">
                  {SAMPLE_CREDENTIAL.regNumber}
                </div>
              </div>
              <div className="col-span-2">
                <div className="text-[9px] font-semibold tracking-wider text-slate-400 uppercase leading-none">
                  Jurisdiction
                </div>
                <div className="font-semibold text-white mt-0.5 leading-tight">
                  {SAMPLE_CREDENTIAL.jurisdiction}
                </div>
              </div>
              <div>
                <div className="text-[9px] font-semibold tracking-wider text-slate-400 uppercase leading-none">
                  Issue Date
                </div>
                <div className="font-mono font-semibold text-slate-100 mt-0.5 tabular-nums leading-tight">
                  {SAMPLE_CREDENTIAL.issueDate}
                </div>
              </div>
              <div>
                <div className="text-[9px] font-semibold tracking-wider text-slate-400 uppercase leading-none">
                  Expiry Date
                </div>
                <div className="font-mono font-semibold text-slate-100 mt-0.5 tabular-nums leading-tight">
                  {SAMPLE_CREDENTIAL.expiryDate}
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2 text-[10px]">
              <span className="font-mono font-semibold text-[#ebd189]">
                www.wbcportal.com
              </span>
              <span className="text-slate-400 uppercase tracking-wider font-semibold">
                Sample Format Only
              </span>
            </div>
          </article>

          {/* BACK CARD */}
          <article className="relative bg-gradient-to-br from-[#0b0b0b] via-[#121212] to-[#17140d] border border-[#C9A44C]/60 rounded-xl p-4 flex flex-col justify-between gap-2.5 shadow-lg">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="text-[10px] font-bold tracking-[0.18em] text-[#ebd189]">
                  WBC INTERNATIONAL
                </span>
                <span className="text-[9px] font-bold tracking-[0.14em] text-slate-300 uppercase">
                  Verify at wbcportal.com
                </span>
              </div>
              <p className="text-[10px] text-slate-300 leading-snug pt-1.5 border-t border-[#C9A44C]/25">
                This credential remains the property of WBC International (Private) Limited. Scan the QR code to confirm live status. No private identity data is stored in the QR code.
              </p>
            </div>

            <div className="flex items-center gap-3 bg-white/[0.03] border border-white/10 rounded-lg p-2.5">
              <div className="bg-white p-1.5 rounded shrink-0">
                <QRCodeSVG
                  value={qrVerifyUrl}
                  size={62}
                  level="M"
                  includeMargin={false}
                  fgColor="#050f1e"
                  bgColor="#ffffff"
                />
              </div>
              <div className="space-y-0.5 text-left">
                <div className="text-xs font-bold text-white leading-tight">
                  Secure Verification QR
                </div>
                <div className="text-[10px] font-semibold text-[#ebd189] leading-tight">
                  Scan to Verify
                </div>
                <p className="text-[10px] text-slate-400 leading-snug">
                  Encodes a public verification token only — redirects safely to the live WBC International credential status check.
                </p>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[9px] font-semibold tracking-wider text-slate-400 uppercase text-center leading-none">
                Code 128 Verification Barcode
              </div>
              <Code128Barcode value={SAMPLE_CREDENTIAL.regNumber} />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
