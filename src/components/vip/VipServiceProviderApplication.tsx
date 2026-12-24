import { useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Crown,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import {
  SERVICE_DEPARTMENTS,
  type ServiceProviderAppRecord,
  type VipMembershipRecord,
} from '../../data/vipServiceProviderData';
import { submitServiceProviderApp } from '../../data/vipServiceProviderStore';

interface VipServiceProviderApplicationProps {
  user: User | null;
  vipMembership: VipMembershipRecord | null;
  onSignIn: () => void;
  onGoToVipTab: () => void;
  onSubmitted: (app: ServiceProviderAppRecord) => void;
}

const STEP_LABELS = [
  'VIP Check',
  'Applicant',
  'Company',
  'Services',
  'Documents',
  'Declaration',
  'Complete',
];

export function VipServiceProviderApplication({
  user,
  vipMembership,
  onSignIn,
  onGoToVipTab,
  onSubmitted,
}: VipServiceProviderApplicationProps) {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedApp, setSubmittedApp] = useState<ServiceProviderAppRecord | null>(null);

  const [form, setForm] = useState({
    fullName: vipMembership?.fullName || user?.displayName || '',
    designation: vipMembership?.designation || '',
    country: vipMembership?.country || 'Pakistan',
    city: vipMembership?.city || '',
    phone: vipMembership?.phone || '',
    whatsapp: vipMembership?.whatsapp || '',
    email: vipMembership?.email || user?.email || '',
    companyName: vipMembership?.companyName || '',
    businessRegNo: vipMembership?.businessRegNo || '',
    establishedYear: '',
    website: '',
    businessAddress: '',
    countryOfReg: vipMembership?.country || 'Pakistan',
    companyProfile: '',
    logoUrl: '',
    primaryCategory: 'Business Consultancy',
    additionalCategories: [] as string[],
    serviceDescription: '',
    experienceYears: '',
    countriesServed: '',
    targetMarkets: '',
    languagesSupported: 'English, Urdu',
    docRegCertUrl: '',
    docLicenseUrl: '',
    docTaxUrl: '',
    docProfilePdfUrl: '',
    docRepIdUrl: '',
    docSupportUrl: '',
    declarationAccepted: false,
  });

  // --- Mandatory VIP Gate ---
  if (!user) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4">
        <Lock className="w-10 h-10 text-[#9f791e] mx-auto" />
        <h3 className="text-xl font-bold text-[#0a1b34]">Sign In Required</h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Sign in with your WBC account first. Only active and approved Presidential VIP Members can access the Official Service Provider application.
        </p>
        <button
          type="button"
          onClick={onSignIn}
          className="px-6 py-2.5 rounded-lg bg-[#0a1b34] hover:bg-[#132f57] text-[#ebd189] text-sm font-semibold cursor-pointer"
        >
          Sign In with Google
        </button>
      </div>
    );
  }

  if (!vipMembership || vipMembership.status !== 'active') {
    return (
      <div className="bg-gradient-to-br from-[#0a1b34] to-[#050f1e] text-white rounded-2xl border border-[#c59b38]/60 p-6 sm:p-10 space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-semibold">
          <Lock className="w-3.5 h-3.5" />
          <span>Mandatory Presidential VIP Gate · Level 1 Required</span>
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Service Provider Registration Is Locked
        </h3>
        <p className="text-sm text-slate-200 leading-relaxed max-w-2xl">
          Every applicant seeking Official WBC Service Provider status must first hold an{' '}
          <strong className="text-[#fccd6f]">Active Presidential VIP Membership</strong> (verified by WBC Admin). Your current status is:{' '}
          <strong className="text-amber-300 uppercase">
            {vipMembership ? vipMembership.status.replace(/_/g, ' ') : 'Not Applied'}
          </strong>
          .
        </p>
        <p className="text-sm text-[#ebd189] leading-relaxed" dir="rtl">
          سرکاری WBC Service Provider بننے کے لیے فعال Presidential VIP Membership لازمی ہے۔ VIP ممبرشپ اور Service Provider کی منظوری دو الگ مراحل ہیں۔
        </p>
        <button
          type="button"
          onClick={onGoToVipTab}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-sm font-bold cursor-pointer"
        >
          <Crown className="w-4 h-4" />
          <span>{vipMembership ? 'View / Complete VIP Membership' : 'Apply for Presidential VIP Membership'}</span>
        </button>
      </div>
    );
  }

  const toggleAdditionalCategory = (cat: string) => {
    if (cat === form.primaryCategory) return;
    setForm((prev) => {
      if (prev.additionalCategories.includes(cat)) {
        return { ...prev, additionalCategories: prev.additionalCategories.filter((c) => c !== cat) };
      }
      if (prev.additionalCategories.length >= 15) return prev;
      return { ...prev, additionalCategories: [...prev.additionalCategories, cat] };
    });
  };

  const handleSubmit = async () => {
    setError('');
    if (!form.companyName.trim() || form.companyProfile.trim().length < 10) {
      setError('Please complete Company Name and Company Profile (minimum 10 characters).');
      return;
    }
    if (form.serviceDescription.trim().length < 10) {
      setError('Please provide a detailed service description (minimum 10 characters).');
      return;
    }
    if (!form.declarationAccepted) {
      setError('Please confirm the declaration to submit your application.');
      return;
    }
    setSubmitting(true);
    try {
      const created = await submitServiceProviderApp(
        user,
        vipMembership.membershipId || vipMembership.applicationRef,
        form
      );
      setSubmittedApp(created);
      onSubmitted(created);
      setStep(7);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed. Please check all fields.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-[#9f791e] uppercase tracking-wider">
            Level 2 Application · Independent Verification
          </p>
          <h3 className="text-xl sm:text-2xl font-bold text-[#0a1b34]">
            Official WBC Service Provider Registration
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>VIP Verified: {vipMembership.membershipId || 'Active'}</span>
        </span>
      </div>

      {/* Stepper */}
      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
        {STEP_LABELS.map((label, idx) => {
          const n = idx + 1;
          const active = step === n;
          const done = step > n;
          return (
            <button
              key={label}
              type="button"
              onClick={() => n < 7 && setStep(n)}
              className={`px-2 py-2 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0a1b34] text-[#ebd189] border-[#0a1b34]'
                  : done
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-slate-50 text-slate-500 border-slate-200'
              }`}
            >
              {n}. {label}
            </button>
          );
        })}
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
          {error}
        </div>
      )}

      {/* Step 1: Membership Verification */}
      {step === 1 && (
        <div className="space-y-4">
          <h4 className="font-bold text-[#0a1b34]">Step 1: Presidential VIP Membership Verification</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 text-sm">
            <div><span className="text-slate-500 block text-xs">Presidential VIP Membership ID</span><strong className="font-mono text-[#0a1b34]">{vipMembership.membershipId}</strong></div>
            <div><span className="text-slate-500 block text-xs">Applicant Full Name</span><strong className="text-[#0a1b34]">{vipMembership.fullName}</strong></div>
            <div><span className="text-slate-500 block text-xs">Registered Email</span><strong className="text-[#0a1b34]">{vipMembership.email}</strong></div>
            <div><span className="text-slate-500 block text-xs">Membership Status</span><strong className="text-emerald-700 uppercase">ACTIVE (Verified via Firebase)</strong></div>
          </div>
          <p className="text-xs text-slate-600">
            Your active Presidential VIP Membership authorizes you to submit this separate Official Service Provider application. Final provider approval is reviewed independently.
          </p>
        </div>
      )}

      {/* Step 2: Applicant Information */}
      {step === 2 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">Full Name *</span>
            <input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">Position / Designation *</span>
            <input value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} placeholder="CEO / Managing Director / Consultant" className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">Country *</span>
            <input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">City *</span>
            <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">Contact Number</span>
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">WhatsApp Number</span>
            <input value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1 sm:col-span-2">
            <span className="text-xs font-semibold text-slate-700">Email Address *</span>
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
        </div>
      )}

      {/* Step 3: Company Information */}
      {step === 3 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">Company / Agency Name *</span>
            <input value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">Business Registration Number</span>
            <input value={form.businessRegNo} onChange={(e) => setForm({ ...form, businessRegNo: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">Year of Establishment</span>
            <input value={form.establishedYear} onChange={(e) => setForm({ ...form, establishedYear: e.target.value })} placeholder="e.g. 2018" className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">Company Website (https://...)</span>
            <input value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} placeholder="https://example.com" className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">Country of Registration</span>
            <input value={form.countryOfReg} onChange={(e) => setForm({ ...form, countryOfReg: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-700">Company Logo URL (https://...)</span>
            <input value={form.logoUrl} onChange={(e) => setForm({ ...form, logoUrl: e.target.value })} placeholder="https://.../logo.png" className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1 sm:col-span-2">
            <span className="text-xs font-semibold text-slate-700">Business Address</span>
            <input value={form.businessAddress} onChange={(e) => setForm({ ...form, businessAddress: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <label className="space-y-1 sm:col-span-2">
            <span className="text-xs font-semibold text-slate-700">Company Profile (min 10 characters) *</span>
            <textarea rows={3} value={form.companyProfile} onChange={(e) => setForm({ ...form, companyProfile: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
        </div>
      )}

      {/* Step 4: Service Information (50 Official Categories) */}
      {step === 4 && (
        <div className="space-y-4 text-sm">
          <label className="space-y-1 block">
            <span className="text-xs font-semibold text-slate-700">Primary Service Category *</span>
            <select
              value={form.primaryCategory}
              onChange={(e) => setForm({ ...form, primaryCategory: e.target.value, additionalCategories: form.additionalCategories.filter((c) => c !== e.target.value) })}
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg bg-white"
            >
              {SERVICE_DEPARTMENTS.map((dept) => (
                <optgroup key={dept.code} label={`${dept.code}. ${dept.title}`}>
                  {dept.categories.map((cat) => (
                    <option key={cat.id} value={cat.title}>
                      {cat.id}. {cat.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>

          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-700 block">
              Additional Service Categories ({form.additionalCategories.length}/15 selected)
            </span>
            <div className="max-h-60 overflow-y-auto border border-slate-200 rounded-xl p-3 space-y-3 bg-slate-50">
              {SERVICE_DEPARTMENTS.map((dept) => (
                <div key={dept.code} className="space-y-1.5">
                  <div className="text-[11px] font-bold text-[#0a1b34] uppercase tracking-wider">
                    {dept.code}. {dept.title}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {dept.categories.map((cat) => {
                      const isPrimary = cat.title === form.primaryCategory;
                      const selected = form.additionalCategories.includes(cat.title);
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          disabled={isPrimary}
                          onClick={() => toggleAdditionalCategory(cat.title)}
                          className={`px-2.5 py-1 rounded-md text-xs border transition-colors cursor-pointer ${
                            isPrimary
                              ? 'bg-[#0a1b34] text-[#ebd189] border-[#0a1b34] opacity-80 cursor-not-allowed'
                              : selected
                              ? 'bg-[#c59b38] text-[#050f1e] border-[#9f791e] font-semibold'
                              : 'bg-white text-slate-700 border-slate-300 hover:border-[#c59b38]'
                          }`}
                        >
                          {cat.id}. {cat.title}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <label className="space-y-1 block">
            <span className="text-xs font-semibold text-slate-700">Detailed Service Description (min 10 characters) *</span>
            <textarea rows={3} value={form.serviceDescription} onChange={(e) => setForm({ ...form, serviceDescription: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-700">Professional Experience</span>
              <input value={form.experienceYears} onChange={(e) => setForm({ ...form, experienceYears: e.target.value })} placeholder="e.g. 10+ Years" className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-700">Languages Supported</span>
              <input value={form.languagesSupported} onChange={(e) => setForm({ ...form, languagesSupported: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-700">Countries Served</span>
              <input value={form.countriesServed} onChange={(e) => setForm({ ...form, countriesServed: e.target.value })} placeholder="Pakistan, UAE, UK, USA" className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-700">Target Markets</span>
              <input value={form.targetMarkets} onChange={(e) => setForm({ ...form, targetMarkets: e.target.value })} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </label>
          </div>
        </div>
      )}

      {/* Step 5: Documents */}
      {step === 5 && (
        <div className="space-y-4 text-sm">
          <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3">
            Provide secure HTTPS document links (e.g. Google Drive/company portal PDFs). Never submit bank card numbers, CVV codes, or passwords. Private documents are visible only to WBC Super Admin reviewers.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-700">Company Registration Certificate URL</span>
              <input value={form.docRegCertUrl} onChange={(e) => setForm({ ...form, docRegCertUrl: e.target.value })} placeholder="https://..." className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-700">Professional License URL (where applicable)</span>
              <input value={form.docLicenseUrl} onChange={(e) => setForm({ ...form, docLicenseUrl: e.target.value })} placeholder="https://..." className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-700">Tax Registration URL (where applicable)</span>
              <input value={form.docTaxUrl} onChange={(e) => setForm({ ...form, docTaxUrl: e.target.value })} placeholder="https://..." className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-700">Company Profile PDF URL</span>
              <input value={form.docProfilePdfUrl} onChange={(e) => setForm({ ...form, docProfilePdfUrl: e.target.value })} placeholder="https://..." className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-700">Authorized Representative ID URL</span>
              <input value={form.docRepIdUrl} onChange={(e) => setForm({ ...form, docRepIdUrl: e.target.value })} placeholder="https://..." className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-700">Supporting Documents URL</span>
              <input value={form.docSupportUrl} onChange={(e) => setForm({ ...form, docSupportUrl: e.target.value })} placeholder="https://..." className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </label>
          </div>
        </div>
      )}

      {/* Step 6: Declaration */}
      {step === 6 && (
        <div className="space-y-4 text-sm">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
            <h4 className="font-bold text-[#0a1b34]">Step 6: Applicant Declaration &amp; Policy Agreement</h4>
            <p className="text-xs text-slate-700 leading-relaxed">
              I confirm that all information provided in this application is accurate and truthful. I agree to WBC International policies, verification procedures, confidentiality requirements, Presidential VIP Membership terms, and applicable Service Provider written agreements. I understand that Presidential VIP Membership and Official Service Provider approval are two separate administrative decisions.
            </p>
            <label className="flex items-start gap-2.5 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={form.declarationAccepted}
                onChange={(e) => setForm({ ...form, declarationAccepted: e.target.checked })}
                className="mt-0.5 w-4 h-4 accent-[#0a1b34]"
              />
              <span className="text-xs font-semibold text-[#0a1b34]">
                I agree to all declarations, verification rules, and WBC International Service Provider terms.
              </span>
            </label>
          </div>
        </div>
      )}

      {/* Step 7: Success */}
      {step === 7 && submittedApp && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h4 className="text-xl font-bold text-emerald-900">
            Service Provider Application Submitted
          </h4>
          <p className="text-sm text-emerald-800">
            Unique Application Reference Number:{' '}
            <strong className="font-mono text-base">{submittedApp.applicationRef}</strong>
          </p>
          <p className="text-xs text-slate-700 max-w-lg mx-auto">
            Your application is now pending independent review by WBC International Super Admin. Your company will appear in the Global Service Provider Directory only after verification and approval.
          </p>
        </div>
      )}

      {/* Controls */}
      {step < 7 && (
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-200">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>

          {step < 6 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(6, s + 1))}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#0a1b34] hover:bg-[#132f57] text-[#ebd189] text-xs font-semibold cursor-pointer"
            >
              <span>Next Step</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting || !form.declarationAccepted}
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-lg bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-bold disabled:opacity-50 cursor-pointer"
            >
              <span>{submitting ? 'Submitting...' : 'Submit Application'}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
