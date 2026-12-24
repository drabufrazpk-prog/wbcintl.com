import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Award, CheckCircle2, Crown, Printer, Search, ShieldAlert, ShieldCheck } from 'lucide-react';
import { ASSETS } from '../../data/wbcData';
import type {
  OfficialProviderRecord,
  VipMembershipRecord,
  VipVerificationRecord,
} from '../../data/vipServiceProviderData';
import { fetchVerificationRecord } from '../../data/vipServiceProviderStore';

export function DigitalVipMembershipCard({ member }: { member: VipMembershipRecord }) {
  const verifyUrl = `https://www.wbcintl.com/vip-service-providers?verify=${encodeURIComponent(
    member.verificationCode || member.membershipId || member.applicationRef
  )}`;
  const isActive = member.status === 'active' || member.status === 'approved';

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#041024] via-[#0c2650] to-[#050f1e] border-2 border-[#c59b38] p-5 sm:p-7 text-white shadow-2xl max-w-xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#c59b38]/15 blur-2xl"
        />
        <div className="relative flex items-start justify-between gap-4 border-b border-[#c59b38]/35 pb-4">
          <div className="flex items-center gap-3">
            <img
              src={ASSETS.logo}
              alt="WBC International"
              referrerPolicy="no-referrer"
              className="h-10 sm:h-12 w-auto object-contain shrink-0"
            />
            <div className="leading-tight">
              <div className="text-[10px] font-bold tracking-[0.22em] text-[#ebd189] uppercase">
                WBC International (Pvt.) Ltd.
              </div>
              <div className="font-display text-base sm:text-lg font-bold text-white flex items-center gap-1.5">
                <Crown className="w-4 h-4 text-[#fccd6f]" />
                <span>Presidential VIP Membership</span>
              </div>
            </div>
          </div>
          <span
            className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
              isActive
                ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50'
                : 'bg-amber-500/20 text-amber-200 border-amber-400/50'
            }`}
          >
            {member.status.replace(/_/g, ' ')}
          </span>
        </div>

        <div className="relative mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="space-y-2.5 min-w-0">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-[#ebd189]/80">Member Name</div>
              <div className="text-lg sm:text-xl font-bold text-white truncate">{member.fullName}</div>
              {member.companyName && (
                <div className="text-xs text-slate-300 truncate">{member.companyName}</div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Membership ID</div>
                <div className="font-mono font-bold text-[#fccd6f]">
                  {member.membershipId || 'Pending Assignment'}
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Country</div>
                <div className="font-medium text-white truncate">{member.country}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Issue Date</div>
                <div className="font-mono text-slate-100">{member.issueDate || 'Pending'}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Expiry Date</div>
                <div className="font-mono text-slate-100">{member.expiryDate || 'Pending'}</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-2 rounded-lg shrink-0 self-start sm:self-end shadow-md">
            <QRCodeSVG value={verifyUrl} size={86} level="M" />
          </div>
        </div>

        <div className="relative mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-300">
          <span className="truncate">Verify: {member.verificationCode || member.applicationRef}</span>
          <span className="text-[#ebd189] font-semibold">Islamabad, Pakistan · www.wbcintl.com</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#0a1b34] cursor-pointer"
      >
        <Printer className="w-3.5 h-3.5" />
        <span>Print / Save Digital Card</span>
      </button>
    </div>
  );
}

export function OfficialProviderCertificate({ provider }: { provider: OfficialProviderRecord }) {
  const verifyUrl = `https://www.wbcintl.com/vip-service-providers?verify=${encodeURIComponent(
    provider.certificateCode
  )}`;

  return (
    <div className="space-y-3">
      <div className="relative rounded-2xl border-[3px] border-[#9f791e] bg-gradient-to-br from-[#fffdf7] via-white to-[#f6efe0] text-[#0a1b34] p-6 sm:p-9 shadow-xl max-w-2xl">
        <div className="border border-[#c59b38]/60 rounded-xl p-5 sm:p-7 space-y-5 text-center">
          <div className="flex items-center justify-center gap-3">
            <img
              src={ASSETS.logo}
              alt="WBC International"
              referrerPolicy="no-referrer"
              className="h-12 w-auto object-contain"
            />
          </div>

          <div className="space-y-1">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[#9f791e] uppercase">
              Official Recognition Certificate
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0a1b34]">
              Official WBC Service Provider
            </h3>
            <p className="text-xs text-slate-600">
              Issued by WBC International (Pvt.) Ltd. · World Business Collaboration · Islamabad, Pakistan
            </p>
          </div>

          <div className="py-3 border-y border-[#c59b38]/35 space-y-1.5">
            <p className="text-xs uppercase tracking-widest text-slate-500">This certifies that</p>
            <div className="font-display text-xl sm:text-2xl font-bold text-[#0b2545]">
              {provider.companyName}
            </div>
            <p className="text-xs text-slate-600">
              {provider.city}, {provider.country} · Primary Category: <strong>{provider.primaryCategory}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {provider.approvedCategories.slice(0, 6).map((cat) => (
              <span
                key={cat}
                className="px-2.5 py-0.5 rounded-full bg-[#0a1b34]/5 border border-[#c59b38]/40 text-[11px] font-medium text-[#0a1b34]"
              >
                {cat}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 text-left text-xs">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-emerald-700">
                <Award className="w-4 h-4" />
                <span>Verified Active Status</span>
              </div>
              <div className="text-slate-600">
                Certificate Code: <span className="font-mono font-bold text-[#0a1b34]">{provider.certificateCode}</span>
              </div>
              <div className="text-slate-600">
                Presidential VIP ID: <span className="font-mono font-bold text-[#0a1b34]">{provider.vipMembershipId}</span>
              </div>
              <div className="text-slate-600">
                Valid: <span className="font-mono">{provider.issueDate}</span> to{' '}
                <span className="font-mono">{provider.expiryDate}</span>
              </div>
            </div>

            <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-sm">
              <QRCodeSVG value={verifyUrl} size={78} level="M" />
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#0a1b34] cursor-pointer"
      >
        <Printer className="w-3.5 h-3.5" />
        <span>Print / Save Certificate</span>
      </button>
    </div>
  );
}

export function CredentialVerificationLookup({ initialCode = '' }: { initialCode?: string }) {
  const [code, setCode] = useState(initialCode);
  const [loading, setLoading] = useState(false);
  const [checked, setChecked] = useState(false);
  const [record, setRecord] = useState<VipVerificationRecord | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    setChecked(false);
    try {
      const res = await fetchVerificationRecord(code.trim());
      setRecord(res);
    } finally {
      setLoading(false);
      setChecked(true);
    }
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
      <div className="flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#9f791e] shrink-0 mt-0.5" />
        <div>
          <h4 className="font-bold text-[#0a1b34] text-sm sm:text-base">
            Official QR &amp; Credential Verification
          </h4>
          <p className="text-xs text-slate-600 mt-0.5">
            Verify a Presidential VIP Membership ID code or Official Service Provider Certificate Code (public non-PII record only).
          </p>
        </div>
      </div>

      <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-2.5">
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter verification code (e.g. V-VIP-... or SP-WBC-SP-...)"
          className="flex-1 px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#0b2545]"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#0a1b34] hover:bg-[#132f57] text-[#ebd189] text-sm font-semibold cursor-pointer disabled:opacity-60"
        >
          <Search className="w-4 h-4" />
          <span>{loading ? 'Verifying...' : 'Verify'}</span>
        </button>
      </form>

      {checked && !record && (
        <div className="flex items-center gap-2 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <span>No matching active verification record found for "{code.trim()}".</span>
        </div>
      )}

      {record && (
        <div className="bg-white border border-emerald-200 rounded-lg p-4 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-bold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              {record.kind === 'vip' ? 'Presidential VIP Membership' : 'Official WBC Service Provider'}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold uppercase text-[10px]">
              {record.status}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
            <div>Holder: <strong>{record.holderName}</strong></div>
            {record.companyName && <div>Company: <strong>{record.companyName}</strong></div>}
            <div>Country: <strong>{record.country}</strong></div>
            <div>Code: <span className="font-mono font-semibold">{record.code}</span></div>
            <div>Issued: <span className="font-mono">{record.issueDate || '—'}</span></div>
            <div>Expires: <span className="font-mono">{record.expiryDate || '—'}</span></div>
          </div>
        </div>
      )}
    </div>
  );
}
