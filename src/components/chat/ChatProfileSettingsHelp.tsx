import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Loader2,
  Mail,
  Save,
  ShieldCheck,
} from 'lucide-react';
import { GLOBAL_COUNTRY_NAMES } from '../../data/globalNetwork';
import {
  updateMyPrivateAccount,
  updateMyPublicProfile,
} from '../../data/chatStore';
import {
  type AvailabilityStatus,
  type ChatUserPrivate,
  type ChatUserPublic,
} from '../../data/chatTypes';
import { PORTAL_BASE_URL } from '../../data/wbcData';
import { UserAvatar } from './ChatUiHelpers';

interface ChatProfilePanelProps {
  me: ChatUserPublic;
  myPrivate: ChatUserPrivate;
  onProfileSaved: () => Promise<void>;
}

export function ChatProfilePanel({
  me,
  myPrivate,
  onProfileSaved,
}: ChatProfilePanelProps) {
  const [displayName, setDisplayName] = useState(me.displayName);
  const [photoUrl, setPhotoUrl] = useState(me.photoUrl);
  const [email, setEmail] = useState(myPrivate.email);
  const [country, setCountry] = useState(me.country || 'Pakistan');
  const [companyName, setCompanyName] = useState(me.companyName);
  const [designation, setDesignation] = useState(me.designation);
  const [about, setAbout] = useState(me.about);
  const [availability, setAvailability] = useState<AvailabilityStatus>(me.availability);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg(null);
    setError(null);
    try {
      await updateMyPublicProfile(me.uid, {
        displayName,
        photoUrl,
        country,
        companyName,
        designation,
        about,
        availability,
      });
      await updateMyPrivateAccount(me.uid, {
        ...myPrivate,
        email,
      });
      await onProfileSaved();
      setSavedMsg('Your profile has been updated successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save profile changes.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6 space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#0a1b34]">My Profile</h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Keep your WBC International Chat business card up to date. Your email stays private and is never shown publicly in the directory.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-col sm:flex-row items-center gap-4 pb-5 border-b border-slate-200">
          <UserAvatar
            name={displayName}
            photoUrl={photoUrl}
            size="xl"
            user={{ ...me, displayName, photoUrl, availability }}
            showStatus
          />
          <div className="flex-1 w-full">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Profile Picture URL (HTTPS)
            </label>
            <input
              type="url"
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder="https://example.com/your-photo.jpg"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#c59b38]"
            />
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
            {error}
          </div>
        )}
        {savedMsg && (
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-700 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{savedMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              maxLength={120}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#c59b38]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Email Address (Private) *
            </label>
            <input
              type="email"
              required
              maxLength={140}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#c59b38]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Country
            </label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#c59b38]"
            >
              {GLOBAL_COUNTRY_NAMES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Online Availability
            </label>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value as AvailabilityStatus)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#c59b38]"
            >
              <option value="online">Online</option>
              <option value="away">Away</option>
              <option value="busy">Busy</option>
              <option value="offline">Appear Offline</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Company Name
            </label>
            <input
              type="text"
              maxLength={140}
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Your company or organization"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#c59b38]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Business Designation
            </label>
            <input
              type="text"
              maxLength={120}
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              placeholder="e.g., Managing Director"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#c59b38]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            About / Status
          </label>
          <textarea
            rows={3}
            maxLength={400}
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            placeholder="Short introduction for business contacts..."
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#c59b38]"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-lg bg-[#0a1b34] hover:bg-[#132c52] text-[#fccd6f] text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save Profile</span>
          </button>
        </div>
      </form>
    </div>
  );
}

interface ChatSettingsPanelProps {
  me: ChatUserPublic;
  myPrivate: ChatUserPrivate;
  onSettingsSaved: () => Promise<void>;
}

export function ChatSettingsPanel({
  me,
  myPrivate,
  onSettingsSaved,
}: ChatSettingsPanelProps) {
  const [prefs, setPrefs] = useState({
    notifyInApp: myPrivate.notifyInApp,
    notifySound: myPrivate.notifySound,
    notifyPreview: myPrivate.notifyPreview,
    showReadReceipts: myPrivate.showReadReceipts,
    showOnlineStatus: myPrivate.showOnlineStatus,
  });
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const toggle = (key: keyof typeof prefs) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
    setSavedMsg(null);
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    setSavedMsg(null);
    try {
      await updateMyPrivateAccount(me.uid, {
        email: myPrivate.email,
        ...prefs,
      });
      await onSettingsSaved();
      setSavedMsg('Notification and privacy settings saved.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save settings.');
    } finally {
      setSaving(false);
    }
  };

  const rows: { key: keyof typeof prefs; title: string; desc: string }[] = [
    {
      key: 'notifyInApp',
      title: 'In-App New Message Banners',
      desc: 'Show toast alerts inside WBC International Chat when new messages arrive.',
    },
    {
      key: 'notifySound',
      title: 'Notification Sound Cue',
      desc: 'Play a gentle browser tone for incoming messages while the tab is active.',
    },
    {
      key: 'notifyPreview',
      title: 'Message Content Preview',
      desc: 'Display message text snippet inside in-app alert banners.',
    },
    {
      key: 'showReadReceipts',
      title: 'Read Receipts (Double Gold Ticks)',
      desc: 'Allow conversation partners to see when you have read their messages.',
    },
    {
      key: 'showOnlineStatus',
      title: 'Show Online Availability',
      desc: 'Display your current online/away/busy status dot to other members.',
    },
  ];

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6 space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#0a1b34]">Settings</h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Manage your notification preferences and privacy controls. No paid notification services required.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm divide-y divide-slate-100">
        {rows.map((row) => (
          <div
            key={row.key}
            className="p-4 sm:p-5 flex items-center justify-between gap-4"
          >
            <div>
              <h3 className="text-sm font-bold text-[#0a1b34]">{row.title}</h3>
              <p className="text-xs text-slate-500 mt-0.5">{row.desc}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={prefs[row.key]}
              onClick={() => toggle(row.key)}
              className={`w-12 h-6 rounded-full transition-colors relative shrink-0 cursor-pointer ${
                prefs[row.key] ? 'bg-[#c59b38]' : 'bg-slate-300'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white shadow transform transition-transform absolute top-0.5 ${
                  prefs[row.key] ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        ))}
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
          {error}
        </div>
      )}
      {savedMsg && (
        <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-700 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{savedMsg}</span>
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          disabled={saving}
          onClick={() => void handleSave()}
          className="px-5 py-2.5 rounded-lg bg-[#0a1b34] hover:bg-[#132c52] text-[#fccd6f] text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>Save Settings</span>
        </button>
      </div>
    </div>
  );
}

export function ChatHelpSupportPanel() {
  const faqs = [
    {
      q: 'What communication features are supported?',
      a: 'WBC International Chat is focused strictly on fast, secure text messaging, group text conversations, and approved document/image sharing. Voice calls, video calls, audio notes, and video messaging are intentionally not included.',
    },
    {
      q: 'Which file types and sizes can I share?',
      a: 'You can share PDF, Word (.doc, .docx), Excel (.xls, .xlsx), PowerPoint (.ppt, .pptx), and images (JPG, PNG, WebP, GIF) up to 700 KB per file on our free-tier Firestore storage engine — no paid Firebase Storage upgrade required.',
    },
    {
      q: 'Who can see my shared files?',
      a: 'Every uploaded file is strictly restricted by security rules to the conversation participants, uploader, and verified WBC administrators. Files are never exposed publicly.',
    },
    {
      q: 'How do I report suspicious messages or accounts?',
      a: 'Open the right-hand Contact/Group Info panel to report an account or group, or hover over any message and click the flag icon. Our Admin Team reviews reports directly inside the WBC Admin Dashboard.',
    },
    {
      q: 'Where do I complete official memberships or registrations?',
      a: 'All official memberships, trade registrations, and portal bookings are handled exclusively at www.wbcportal.com.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#0a1b34]">
          Help &amp; Support
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Guidelines, security policies, and official WBC International (Pvt.) Ltd. support channels.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a
          href="mailto:wbcintlworld@gmail.com"
          className="bg-white rounded-xl border border-slate-200 hover:border-[#c59b38] p-5 flex items-start gap-3 shadow-sm"
        >
          <div className="w-10 h-10 rounded-lg bg-[#0a1b34] text-[#fccd6f] flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#0a1b34]">Email Support</h3>
            <p className="text-xs text-[#9f791e] font-medium mt-0.5">
              wbcintlworld@gmail.com
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Account inquiries, technical assistance, and compliance escalations.
            </p>
          </div>
        </a>

        <a
          href={PORTAL_BASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white rounded-xl border border-slate-200 hover:border-[#c59b38] p-5 flex items-start gap-3 shadow-sm"
        >
          <div className="w-10 h-10 rounded-lg bg-[#0a1b34] text-[#fccd6f] flex items-center justify-center shrink-0">
            <ExternalLink className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#0a1b34]">Official WBC Portal</h3>
            <p className="text-xs text-[#9f791e] font-medium mt-0.5">
              www.wbcportal.com
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Memberships, Expo bookings, and verified company services.
            </p>
          </div>
        </a>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
        <div className="flex items-center gap-2 text-[#0a1b34]">
          <HelpCircle className="w-5 h-5 text-[#c59b38]" />
          <h2 className="text-base font-bold">Frequently Asked Questions</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {faqs.map((item) => (
            <div key={item.q} className="py-3.5 first:pt-1 last:pb-1">
              <h3 className="text-sm font-bold text-[#0a1b34]">{item.q}</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-xl bg-[#0a1b34] text-white flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#fccd6f] shrink-0 mt-0.5" />
        <p className="text-xs text-slate-200 leading-relaxed">
          <strong className="text-[#fccd6f]">Corporate Security Notice:</strong> Never share passwords, banking PINs, or private identity documents inside chat messages. Only verified administrators can moderate accounts via secure server-enforced access rules.
        </p>
      </div>
    </div>
  );
}
