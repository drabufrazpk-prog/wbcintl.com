import { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { RefreshCw, ShieldCheck } from 'lucide-react';
import {
  COMMISSION_CATEGORY_LABELS,
  type CommissionCategory,
  type CommissionStatus,
  type MembershipSettings,
  type OfficialProviderRecord,
  type ServiceProviderAppRecord,
  type VipAuditLogRecord,
  type VipCommissionRecord,
  type VipMembershipRecord,
  type VipMembershipStatus,
  type VipPaymentRecord,
} from '../../data/vipServiceProviderData';
import {
  adminCreateCommissionRecord,
  adminFetchAllVipData,
  adminReviewProviderApp,
  adminToggleProviderDirectoryStatus,
  adminUpdateVipMembership,
  adminVerifyPayment,
  saveMembershipSettings,
} from '../../data/vipServiceProviderStore';

interface VipSuperAdminPanelProps {
  adminUser: User;
  settings: MembershipSettings;
  onSettingsSaved: () => void;
}

const ADMIN_TABS = [
  'Fee & Config',
  'VIP Members',
  'Payments',
  'Provider Apps',
  'Directory',
  'Commissions',
  'Audit Logs',
] as const;

export function VipSuperAdminPanel({
  adminUser,
  settings,
  onSettingsSaved,
}: VipSuperAdminPanelProps) {
  const [tab, setTab] = useState<(typeof ADMIN_TABS)[number]>('Fee & Config');
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState('');

  const [memberships, setMemberships] = useState<VipMembershipRecord[]>([]);
  const [payments, setPayments] = useState<VipPaymentRecord[]>([]);
  const [providerApps, setProviderApps] = useState<ServiceProviderAppRecord[]>([]);
  const [providers, setProviders] = useState<OfficialProviderRecord[]>([]);
  const [commissions, setCommissions] = useState<VipCommissionRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<VipAuditLogRecord[]>([]);

  const [cfg, setCfg] = useState({
    currency: settings.currency,
    vipFeeAmount: settings.vipFeeAmount,
    vipRenewalAmount: settings.vipRenewalAmount,
    providerFeeAmount: settings.providerFeeAmount,
    renewalMonths: settings.renewalMonths,
    referralCommissionPct: settings.referralCommissionPct,
    projectCommissionPct: settings.projectCommissionPct,
    jvFacilitationPct: settings.jvFacilitationPct,
    paymentInstructions: settings.paymentInstructions,
    paymentMethodsText: settings.paymentMethods.join(', '),
    feesConfigured: settings.feesConfigured,
  });

  const [comForm, setComForm] = useState({
    providerUid: '',
    providerName: '',
    category: 'referral_commission' as CommissionCategory,
    amount: 0,
    currency: settings.currency || 'USD',
    percentage: settings.referralCommissionPct || 0,
    agreementRef: '',
    status: 'invoiced' as CommissionStatus,
    notes: '',
  });

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminFetchAllVipData();
      setMemberships(data.memberships);
      setPayments(data.payments);
      setProviderApps(data.providerApps);
      setProviders(data.providers);
      setCommissions(data.commissions);
      setAuditLogs(data.auditLogs);
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Unable to load admin records.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice('');
    try {
      await saveMembershipSettings(adminUser, {
        currency: cfg.currency,
        vipFeeAmount: Number(cfg.vipFeeAmount),
        vipRenewalAmount: Number(cfg.vipRenewalAmount),
        providerFeeAmount: Number(cfg.providerFeeAmount),
        renewalMonths: Number(cfg.renewalMonths),
        referralCommissionPct: Number(cfg.referralCommissionPct),
        projectCommissionPct: Number(cfg.projectCommissionPct),
        jvFacilitationPct: Number(cfg.jvFacilitationPct),
        paymentInstructions: cfg.paymentInstructions,
        paymentMethods: cfg.paymentMethodsText.split(',').map((s) => s.trim()).filter(Boolean),
        feesConfigured: cfg.feesConfigured,
      });
      setNotice('Official fee schedule, renewal terms, and commission rates saved.');
      onSettingsSaved();
      void loadAll();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to save configuration.');
    }
  };

  const handleVipAction = async (member: VipMembershipRecord, status: VipMembershipStatus, paid: boolean) => {
    setNotice('');
    await adminUpdateVipMembership(adminUser, member, {
      status,
      paymentVerified: paid,
      adminNote: `Updated by admin (${adminUser.email || 'admin'})`,
      renewalMonths: cfg.renewalMonths,
    });
    setNotice(`Updated VIP ${member.fullName} -> ${status}`);
    void loadAll();
  };

  const handleCreateCommission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comForm.providerUid.trim() || !comForm.providerName.trim()) {
      setNotice('Select or enter a valid Provider UID and Name.');
      return;
    }
    await adminCreateCommissionRecord(adminUser, comForm);
    setNotice('Commission / invoice record created and logged.');
    setComForm((p) => ({ ...p, amount: 0, agreementRef: '', notes: '' }));
    void loadAll();
  };

  return (
    <div className="bg-white border border-[#c59b38]/60 rounded-2xl p-5 sm:p-7 space-y-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-6 h-6 text-[#9f791e]" />
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[#0a1b34]">
              WBC Super Admin Control Panel
            </h3>
            <p className="text-xs text-slate-500">
              VIP Membership approvals, payment verification, Service Provider publishing, fee &amp; commission controls.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void loadAll()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {ADMIN_TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
              tab === t
                ? 'bg-[#0a1b34] text-[#ebd189] border-[#0a1b34]'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#c59b38]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {notice && (
        <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium">
          {notice}
        </div>
      )}

      {tab === 'Fee & Config' && (
        <form onSubmit={handleSaveSettings} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <label className="space-y-1">
            <span className="font-semibold text-slate-700">Currency (e.g. USD, PKR, EUR, GBP)</span>
            <input value={cfg.currency} onChange={(e) => setCfg({ ...cfg, currency: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-700">Presidential VIP Fee</span>
            <input type="number" min="0" step="0.01" value={cfg.vipFeeAmount} onChange={(e) => setCfg({ ...cfg, vipFeeAmount: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-700">VIP Renewal Fee</span>
            <input type="number" min="0" step="0.01" value={cfg.vipRenewalAmount} onChange={(e) => setCfg({ ...cfg, vipRenewalAmount: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-700">Service Provider Registration Fee</span>
            <input type="number" min="0" step="0.01" value={cfg.providerFeeAmount} onChange={(e) => setCfg({ ...cfg, providerFeeAmount: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-700">Renewal Period (Months)</span>
            <input type="number" min="1" max="120" value={cfg.renewalMonths} onChange={(e) => setCfg({ ...cfg, renewalMonths: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-700">Referral Commission %</span>
            <input type="number" min="0" max="100" step="0.1" value={cfg.referralCommissionPct} onChange={(e) => setCfg({ ...cfg, referralCommissionPct: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-700">Project Commission %</span>
            <input type="number" min="0" max="100" step="0.1" value={cfg.projectCommissionPct} onChange={(e) => setCfg({ ...cfg, projectCommissionPct: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-700">JV Facilitation Fee %</span>
            <input type="number" min="0" max="100" step="0.1" value={cfg.jvFacilitationPct} onChange={(e) => setCfg({ ...cfg, jvFacilitationPct: Number(e.target.value) })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-700">Payment Methods (comma-separated)</span>
            <input value={cfg.paymentMethodsText} onChange={(e) => setCfg({ ...cfg, paymentMethodsText: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1 sm:col-span-2 lg:col-span-3">
            <span className="font-semibold text-slate-700">Official Payment Instructions</span>
            <textarea rows={3} value={cfg.paymentInstructions} onChange={(e) => setCfg({ ...cfg, paymentInstructions: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="flex items-center gap-2 sm:col-span-2">
            <input type="checkbox" checked={cfg.feesConfigured} onChange={(e) => setCfg({ ...cfg, feesConfigured: e.target.checked })} className="w-4 h-4 accent-[#0a1b34]" />
            <span className="font-semibold text-[#0a1b34]">Publish configured fees publicly (feesConfigured)</span>
          </label>
          <div className="sm:col-span-2 lg:col-span-3">
            <button type="submit" className="px-6 py-2.5 rounded-lg bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] font-bold cursor-pointer">
              Save Official Configuration
            </button>
          </div>
        </form>
      )}

      {tab === 'VIP Members' && (
        <div className="space-y-3 text-xs">
          {memberships.length === 0 ? (
            <p className="text-slate-500">No Presidential VIP Membership applications found.</p>
          ) : (
            memberships.map((m) => (
              <div key={m.uid} className="p-4 border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="font-bold text-[#0a1b34] text-sm">{m.fullName} — {m.companyName || m.country}</div>
                  <div className="text-slate-500 font-mono">Ref: {m.applicationRef} · ID: {m.membershipId || 'Unassigned'} · Status: {m.status}</div>
                  <div className="text-slate-500">{m.email} · Paid Verified: {m.paymentVerified ? 'YES' : 'NO'}</div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button type="button" onClick={() => void handleVipAction(m, 'active', true)} className="px-3 py-1.5 rounded bg-emerald-600 text-white font-semibold cursor-pointer">Approve &amp; Activate</button>
                  <button type="button" onClick={() => void handleVipAction(m, 'under_verification', m.paymentVerified)} className="px-3 py-1.5 rounded bg-indigo-600 text-white font-semibold cursor-pointer">Verify</button>
                  <button type="button" onClick={() => void handleVipAction(m, 'suspended', m.paymentVerified)} className="px-3 py-1.5 rounded bg-amber-600 text-white font-semibold cursor-pointer">Suspend</button>
                  <button type="button" onClick={() => void handleVipAction(m, 'rejected', false)} className="px-3 py-1.5 rounded bg-red-600 text-white font-semibold cursor-pointer">Reject</button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'Payments' && (
        <div className="space-y-3 text-xs">
          {payments.length === 0 ? (
            <p className="text-slate-500">No payment submissions yet.</p>
          ) : (
            payments.map((p) => (
              <div key={p.id} className="p-4 border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="font-bold text-[#0a1b34]">{p.applicantName} · {p.currency} {p.amount}</div>
                  <div className="text-slate-500 font-mono">{p.paymentRef} · TXN: {p.transactionId} · {p.method}</div>
                  <div className="text-slate-500">Status: <strong className="uppercase">{p.verificationStatus}</strong></div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button type="button" onClick={async () => { await adminVerifyPayment(adminUser, p, 'verified', 'Payment verified by admin.'); void loadAll(); }} className="px-3 py-1.5 rounded bg-emerald-600 text-white font-semibold cursor-pointer">Verify Payment</button>
                  <button type="button" onClick={async () => { await adminVerifyPayment(adminUser, p, 'rejected', 'Payment could not be verified.'); void loadAll(); }} className="px-3 py-1.5 rounded bg-red-600 text-white font-semibold cursor-pointer">Reject</button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'Provider Apps' && (
        <div className="space-y-3 text-xs">
          {providerApps.length === 0 ? (
            <p className="text-slate-500">No Service Provider applications submitted yet.</p>
          ) : (
            providerApps.map((a) => (
              <div key={a.id} className="p-4 border border-slate-200 rounded-xl space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-[#0a1b34] text-sm">{a.companyName} ({a.applicationRef})</div>
                    <div className="text-slate-500">VIP: {a.vipMembershipId} · {a.primaryCategory} · {a.city}, {a.country}</div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 font-bold uppercase text-[10px]">{a.status}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button type="button" onClick={async () => { await adminReviewProviderApp(adminUser, a, 'active', 'Approved & published to Global Directory.', cfg.renewalMonths); void loadAll(); }} className="px-3 py-1.5 rounded bg-emerald-600 text-white font-semibold cursor-pointer">Approve &amp; Publish</button>
                  <button type="button" onClick={async () => { await adminReviewProviderApp(adminUser, a, 'documents_required', 'Please provide updated license/registration documentation.', cfg.renewalMonths); void loadAll(); }} className="px-3 py-1.5 rounded bg-amber-600 text-white font-semibold cursor-pointer">Request Docs</button>
                  <button type="button" onClick={async () => { await adminReviewProviderApp(adminUser, a, 'rejected', 'Application did not meet verification requirements.', cfg.renewalMonths); void loadAll(); }} className="px-3 py-1.5 rounded bg-red-600 text-white font-semibold cursor-pointer">Reject</button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'Directory' && (
        <div className="space-y-3 text-xs">
          {providers.length === 0 ? (
            <p className="text-slate-500">No published Official Service Providers yet.</p>
          ) : (
            providers.map((pr) => (
              <div key={pr.id} className="p-4 border border-slate-200 rounded-xl flex items-center justify-between gap-3">
                <div>
                  <div className="font-bold text-[#0a1b34]">{pr.companyName} · {pr.certificateCode}</div>
                  <div className="text-slate-500">{pr.primaryCategory} · {pr.city}, {pr.country} · Status: <strong>{pr.status}</strong></div>
                </div>
                <button
                  type="button"
                  onClick={async () => { await adminToggleProviderDirectoryStatus(adminUser, pr, pr.status === 'active' ? 'suspended' : 'active'); void loadAll(); }}
                  className="px-3 py-1.5 rounded bg-[#0a1b34] text-[#ebd189] font-semibold cursor-pointer"
                >
                  {pr.status === 'active' ? 'Suspend' : 'Restore'}
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'Commissions' && (
        <div className="space-y-5 text-xs">
          <form onSubmit={handleCreateCommission} className="p-4 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input placeholder="Provider Auth UID *" value={comForm.providerUid} onChange={(e) => setComForm({ ...comForm, providerUid: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg bg-white" />
            <input placeholder="Provider / Member Name *" value={comForm.providerName} onChange={(e) => setComForm({ ...comForm, providerName: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg bg-white" />
            <select value={comForm.category} onChange={(e) => setComForm({ ...comForm, category: e.target.value as CommissionCategory })} className="px-3 py-2 border border-slate-300 rounded-lg bg-white">
              {Object.entries(COMMISSION_CATEGORY_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
            <input type="number" min="0" step="0.01" placeholder="Amount" value={comForm.amount} onChange={(e) => setComForm({ ...comForm, amount: Number(e.target.value) })} className="px-3 py-2 border border-slate-300 rounded-lg bg-white" />
            <input type="number" min="0" max="100" step="0.1" placeholder="Percentage %" value={comForm.percentage} onChange={(e) => setComForm({ ...comForm, percentage: Number(e.target.value) })} className="px-3 py-2 border border-slate-300 rounded-lg bg-white" />
            <input placeholder="Written Agreement Ref" value={comForm.agreementRef} onChange={(e) => setComForm({ ...comForm, agreementRef: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg bg-white" />
            <input placeholder="Notes" value={comForm.notes} onChange={(e) => setComForm({ ...comForm, notes: e.target.value })} className="sm:col-span-2 px-3 py-2 border border-slate-300 rounded-lg bg-white" />
            <button type="submit" className="px-4 py-2 rounded-lg bg-[#0a1b34] text-[#ebd189] font-bold cursor-pointer">
              Add Ledger Entry
            </button>
          </form>

          <div className="divide-y divide-slate-200">
            {commissions.map((c) => (
              <div key={c.id} className="py-2.5 flex justify-between gap-2">
                <span><strong>{c.invoiceRef}</strong> · {c.providerName} ({COMMISSION_CATEGORY_LABELS[c.category]})</span>
                <span className="font-mono font-bold">{c.currency} {c.amount} · {c.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'Audit Logs' && (
        <div className="space-y-2 text-xs max-h-96 overflow-y-auto">
          {auditLogs.length === 0 ? (
            <p className="text-slate-500">No administrative audit entries yet.</p>
          ) : (
            auditLogs.map((l) => (
              <div key={l.id} className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="font-bold text-[#0a1b34]">{l.action} · {l.targetCollection}/{l.targetId}</div>
                <div className="text-slate-600">{l.summary} — by {l.actorEmail}</div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
