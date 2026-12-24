import { useState } from 'react';
import {
  Bell,
  Building2,
  CheckCircle2,
  Crown,
  FileText,
  Globe2,
  Receipt,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import {
  COMMISSION_CATEGORY_LABELS,
  PROVIDER_STATUS_LABELS,
  VIP_STATUS_LABELS,
  type MembershipSettings,
  type OfficialProviderRecord,
  type ServiceProviderAppRecord,
  type VipCommissionRecord,
  type VipMembershipRecord,
  type VipNotificationRecord,
  type VipPaymentRecord,
} from '../../data/vipServiceProviderData';
import {
  markVipNotificationRead,
  resubmitProviderDocs,
  updateMyPublicProviderProfile,
} from '../../data/vipServiceProviderStore';
import {
  DigitalVipMembershipCard,
  OfficialProviderCertificate,
} from './VipCardsAndCertificates';

interface VipMemberAndProviderDashboardProps {
  vipMembership: VipMembershipRecord | null;
  providerApps: ServiceProviderAppRecord[];
  officialProvider: OfficialProviderRecord | null;
  payments: VipPaymentRecord[];
  commissions: VipCommissionRecord[];
  notifications: VipNotificationRecord[];
  settings: MembershipSettings;
  onRefresh: () => void;
  onGoToTab: (tab: 'vip' | 'apply' | 'directory') => void;
}

const SECTIONS = [
  'Overview',
  'VIP Membership',
  'Digital Card & Cert',
  'Provider Profile',
  'Applications',
  'Commissions & Invoices',
  'Payments',
  'Documents',
  'Renewal & Alerts',
] as const;

export function VipMemberAndProviderDashboard({
  vipMembership,
  providerApps,
  officialProvider,
  payments,
  commissions,
  notifications,
  settings,
  onRefresh,
  onGoToTab,
}: VipMemberAndProviderDashboardProps) {
  const [section, setSection] = useState<(typeof SECTIONS)[number]>('Overview');
  const [msg, setMsg] = useState('');
  const [saving, setSaving] = useState(false);

  const [profileForm, setProfileForm] = useState({
    logoUrl: officialProvider?.logoUrl || '',
    introduction: officialProvider?.introduction || '',
    servicesOffered: officialProvider?.servicesOffered || '',
    website: officialProvider?.website || '',
    businessContact: officialProvider?.businessContact || '',
    whatsapp: officialProvider?.whatsapp || '',
    languagesSupported: officialProvider?.languagesSupported || '',
    targetMarkets: officialProvider?.targetMarkets || '',
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleSavePublicProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!officialProvider) return;
    setSaving(true);
    setMsg('');
    try {
      await updateMyPublicProviderProfile(officialProvider.id, profileForm);
      setMsg('Public directory profile updated successfully.');
      onRefresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleMarkRead = async (id: string) => {
    await markVipNotificationRead(id);
    onRefresh();
  };

  const handleQuickResubmit = async (app: ServiceProviderAppRecord) => {
    setSaving(true);
    setMsg('');
    try {
      await resubmitProviderDocs(app.id, {
        companyProfile: app.companyProfile,
        serviceDescription: app.serviceDescription,
        website: app.website,
        logoUrl: app.logoUrl,
        docRegCertUrl: app.docRegCertUrl,
        docLicenseUrl: app.docLicenseUrl,
        docTaxUrl: app.docTaxUrl,
        docProfilePdfUrl: app.docProfilePdfUrl,
        docRepIdUrl: app.docRepIdUrl,
        docSupportUrl: app.docSupportUrl,
      });
      setMsg(`Application ${app.applicationRef} resubmitted for admin review.`);
      onRefresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Sidebar */}
      <aside className="lg:col-span-3 space-y-1.5 bg-white border border-slate-200 rounded-xl p-3 h-fit">
        {SECTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSection(s)}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
              section === s
                ? 'bg-[#0a1b34] text-[#ebd189]'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <span>{s}</span>
            {s === 'Renewal & Alerts' && unreadCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px]">
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </aside>

      {/* Content */}
      <div className="lg:col-span-9 space-y-5">
        {msg && (
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800">
            {msg}
          </div>
        )}

        {section === 'Overview' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-[#0a1b34] text-white space-y-1">
                <Crown className="w-5 h-5 text-[#fccd6f]" />
                <div className="text-[11px] text-slate-300">Presidential VIP</div>
                <div className="font-bold text-sm uppercase">
                  {vipMembership ? VIP_STATUS_LABELS[vipMembership.status].label : 'Not Applied'}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <div className="text-[11px] text-slate-500">Service Provider</div>
                <div className="font-bold text-sm text-[#0a1b34]">
                  {officialProvider ? 'Active Listed' : providerApps[0] ? PROVIDER_STATUS_LABELS[providerApps[0].status].label : 'Not Applied'}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                <Receipt className="w-5 h-5 text-[#9f791e]" />
                <div className="text-[11px] text-slate-500">Payments Submitted</div>
                <div className="font-bold text-sm text-[#0a1b34]">{payments.length}</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                <Bell className="w-5 h-5 text-blue-600" />
                <div className="text-[11px] text-slate-500">Unread Alerts</div>
                <div className="font-bold text-sm text-[#0a1b34]">{unreadCount}</div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <button type="button" onClick={() => onGoToTab('vip')} className="p-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 font-semibold text-[#0a1b34] text-left cursor-pointer">
                Presidential VIP Details →
              </button>
              <button type="button" onClick={() => onGoToTab('apply')} className="p-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 font-semibold text-[#0a1b34] text-left cursor-pointer">
                Service Provider Application →
              </button>
              <button type="button" onClick={() => onGoToTab('directory')} className="p-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 font-semibold text-[#0a1b34] text-left cursor-pointer">
                Global Provider Directory →
              </button>
            </div>
          </div>
        )}

        {section === 'VIP Membership' && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3 text-sm">
            <h3 className="font-bold text-[#0a1b34] text-lg">Presidential VIP Membership Details</h3>
            {vipMembership ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>Application Ref: <strong className="font-mono">{vipMembership.applicationRef}</strong></div>
                <div>Membership ID: <strong className="font-mono">{vipMembership.membershipId || 'Pending'}</strong></div>
                <div>Status: <strong>{VIP_STATUS_LABELS[vipMembership.status].label}</strong></div>
                <div>Payment Verified: <strong>{vipMembership.paymentVerified ? 'Yes' : 'Pending Review'}</strong></div>
                <div>Issue Date: <strong className="font-mono">{vipMembership.issueDate || 'Pending'}</strong></div>
                <div>Expiry Date: <strong className="font-mono">{vipMembership.expiryDate || 'Pending'}</strong></div>
                {vipMembership.adminNote && (
                  <div className="sm:col-span-2 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900">
                    Admin Note: {vipMembership.adminNote}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-slate-600">No Presidential VIP Membership application submitted yet.</p>
            )}
          </div>
        )}

        {section === 'Digital Card & Cert' && (
          <div className="space-y-6">
            {vipMembership ? (
              <DigitalVipMembershipCard member={vipMembership} />
            ) : (
              <div className="p-6 bg-white border border-slate-200 rounded-xl text-xs text-slate-600">
                Apply for Presidential VIP Membership to generate your Digital Membership Card.
              </div>
            )}
            {officialProvider && <OfficialProviderCertificate provider={officialProvider} />}
          </div>
        )}

        {section === 'Provider Profile' && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="font-bold text-[#0a1b34] text-lg flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#9f791e]" />
              <span>Approved Public Directory Profile</span>
            </h3>
            {officialProvider ? (
              <form onSubmit={handleSavePublicProfile} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Logo URL (https://...)</span>
                  <input value={profileForm.logoUrl} onChange={(e) => setProfileForm({ ...profileForm, logoUrl: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Official Website</span>
                  <input value={profileForm.website} onChange={(e) => setProfileForm({ ...profileForm, website: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Business Contact</span>
                  <input value={profileForm.businessContact} onChange={(e) => setProfileForm({ ...profileForm, businessContact: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">WhatsApp</span>
                  <input value={profileForm.whatsapp} onChange={(e) => setProfileForm({ ...profileForm, whatsapp: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Languages</span>
                  <input value={profileForm.languagesSupported} onChange={(e) => setProfileForm({ ...profileForm, languagesSupported: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Target Markets</span>
                  <input value={profileForm.targetMarkets} onChange={(e) => setProfileForm({ ...profileForm, targetMarkets: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                </label>
                <label className="space-y-1 sm:col-span-2">
                  <span className="font-semibold text-slate-700">Company Introduction</span>
                  <textarea rows={3} value={profileForm.introduction} onChange={(e) => setProfileForm({ ...profileForm, introduction: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                </label>
                <label className="space-y-1 sm:col-span-2">
                  <span className="font-semibold text-slate-700">Services Offered</span>
                  <textarea rows={3} value={profileForm.servicesOffered} onChange={(e) => setProfileForm({ ...profileForm, servicesOffered: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                </label>
                <div className="sm:col-span-2">
                  <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-lg bg-[#0a1b34] text-[#ebd189] font-semibold cursor-pointer disabled:opacity-50">
                    {saving ? 'Saving...' : 'Update Public Profile'}
                  </button>
                </div>
              </form>
            ) : (
              <p className="text-xs text-slate-600">Your public Service Provider profile unlocks once WBC Admin approves your Service Provider application.</p>
            )}
          </div>
        )}

        {section === 'Applications' && (
          <div className="space-y-3">
            {providerApps.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-xs text-slate-600">
                No Service Provider applications submitted yet.
              </div>
            ) : (
              providerApps.map((app) => (
                <div key={app.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-bold text-[#0a1b34] text-sm">
                      {app.companyName} <span className="font-mono text-xs text-slate-500">({app.applicationRef})</span>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full border font-semibold ${PROVIDER_STATUS_LABELS[app.status].color}`}>
                      {PROVIDER_STATUS_LABELS[app.status].label}
                    </span>
                  </div>
                  <div className="text-slate-600">Primary Category: <strong>{app.primaryCategory}</strong> · {app.additionalCategories.length} additional</div>
                  {app.adminNote && (
                    <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900">
                      Reviewer Note: {app.adminNote}
                    </div>
                  )}
                  {app.status === 'documents_required' && (
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => handleQuickResubmit(app)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#c59b38] text-[#050f1e] font-bold cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Resubmit for Review</span>
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {section === 'Commissions & Invoices' && (
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <h3 className="font-bold text-[#0a1b34] text-base">Commission Records &amp; Invoices</h3>
            <p className="text-slate-600">
              Configured platform rates: Referral {settings.referralCommissionPct}% · Project {settings.projectCommissionPct}% · JV Facilitation {settings.jvFacilitationPct}%. Commissions are recorded strictly under written agreement prior to transactions.
            </p>
            {commissions.length === 0 ? (
              <p className="text-slate-500">No commission or invoice records issued yet.</p>
            ) : (
              <div className="divide-y divide-slate-200">
                {commissions.map((c) => (
                  <div key={c.id} className="py-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-bold text-[#0a1b34]">{COMMISSION_CATEGORY_LABELS[c.category]} · {c.invoiceRef}</div>
                      <div className="text-slate-500">Agreement: {c.agreementRef || 'N/A'} · {c.notes}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono font-bold text-[#0a1b34]">{c.currency} {c.amount}</div>
                      <span className="uppercase text-[10px] font-semibold text-slate-600">{c.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {section === 'Payments' && (
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <h3 className="font-bold text-[#0a1b34] text-base">Submitted Payment Records</h3>
            {payments.length === 0 ? (
              <p className="text-slate-500">No payments submitted yet.</p>
            ) : (
              <div className="divide-y divide-slate-200">
                {payments.map((p) => (
                  <div key={p.id} className="py-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-bold text-[#0a1b34] font-mono">{p.paymentRef} · {p.purpose.replace(/_/g, ' ')}</div>
                      <div className="text-slate-500">{p.method} · TXN: {p.transactionId} · {p.paymentDate}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono font-bold">{p.currency} {p.amount}</div>
                      <span className="uppercase text-[10px] font-bold text-amber-700">{p.verificationStatus.replace(/_/g, ' ')}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {section === 'Documents' && (
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <h3 className="font-bold text-[#0a1b34] text-base flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#9f791e]" />
              <span>Submitted Verification Documents (Private)</span>
            </h3>
            {providerApps.length === 0 ? (
              <p className="text-slate-500">Documents attached to your Service Provider applications will appear here privately.</p>
            ) : (
              providerApps.map((a) => (
                <div key={a.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1">
                  <div className="font-bold text-[#0a1b34]">{a.applicationRef}</div>
                  <div>Registration Cert: {a.docRegCertUrl ? 'Provided' : 'Not provided'}</div>
                  <div>Professional License: {a.docLicenseUrl ? 'Provided' : 'Not provided'}</div>
                  <div>Tax Registration: {a.docTaxUrl ? 'Provided' : 'Not provided'}</div>
                  <div>Company Profile PDF: {a.docProfilePdfUrl ? 'Provided' : 'Not provided'}</div>
                  <div>Representative ID: {a.docRepIdUrl ? 'Provided (Confidential)' : 'Not provided'}</div>
                </div>
              ))
            )}
          </div>
        )}

        {section === 'Renewal & Alerts' && (
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[#0a1b34] text-base">Notifications &amp; Renewal Reminders</h3>
              <Globe2 className="w-4 h-4 text-[#9f791e]" />
            </div>
            {notifications.length === 0 ? (
              <p className="text-slate-500">No notifications yet.</p>
            ) : (
              <div className="divide-y divide-slate-200">
                {notifications.map((n) => (
                  <div key={n.id} className={`py-3 flex items-start justify-between gap-3 ${n.isRead ? 'opacity-70' : ''}`}>
                    <div>
                      <div className="font-bold text-[#0a1b34]">{n.title}</div>
                      <p className="text-slate-600 mt-0.5">{n.body}</p>
                    </div>
                    {!n.isRead && (
                      <button
                        type="button"
                        onClick={() => handleMarkRead(n.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-[#0a1b34] font-semibold shrink-0 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Read</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
