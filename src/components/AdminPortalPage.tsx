import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  Film,
  ImageIcon,
  KeyRound,
  LogOut,
  Mail,
  Pencil,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Upload,
  UserPlus,
  Users,
} from 'lucide-react';
import { AdminExhibitionPanel } from './AdminExhibitionPanel';
import { auth, googleProvider } from '../firebase';
import { extractYouTubeId, type AdSlotId } from '../data/adSlotsData';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  MEDIA_CONSTRAINTS,
  SLOT_MEDIA_OPTIONS,
  addAdminUser,
  checkUserIsAdmin,
  createMediaItem,
  deleteMediaItem,
  getSlotMediaType,
  isBootstrappedAdminUser,
  listAdminUsers,
  listAllAdminMedia,
  removeAdminUser,
  toggleMediaActive,
  updateMediaItem,
  uploadMediaFileToStorage,
  type AdminUserDoc,
  type CloudMediaItem,
} from '../data/adminMediaStore';

interface AdminPortalPageProps {
  onBack: () => void;
  onMediaChanged: () => void;
  onExhibitorsChanged?: () => void;
}

type AdminTab = 'upload' | 'manage' | 'exhibition' | 'admins';

export function AdminPortalPage({ onBack, onMediaChanged, onExhibitorsChanged }: AdminPortalPageProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [loginEmail, setLoginEmail] = useState(BOOTSTRAPPED_ADMIN_EMAIL);
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [sendingVerification, setSendingVerification] = useState(false);

  const [tab, setTab] = useState<AdminTab>('upload');
  const [items, setItems] = useState<CloudMediaItem[]>([]);
  const [loadingItems, setLoadingItems] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'flyer' | 'video'>('all');

  // Upload / Edit Form State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [slotId, setSlotId] = useState<AdSlotId>('flyer');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const [advertiserName, setAdvertiserName] = useState('');
  const [displayOrder, setDisplayOrder] = useState('1');
  const [isActive, setIsActive] = useState(true);

  const [uploadingFile, setUploadingFile] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  // Admin Access Tab State
  const [adminUsers, setAdminUsers] = useState<AdminUserDoc[]>([]);
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [adminMsg, setAdminMsg] = useState('');

  const isPrimaryAdmin = isBootstrappedAdminUser(user);
  const mediaType = getSlotMediaType(slotId);
  const previewYoutubeId = mediaType === 'video' ? extractYouTubeId(mediaUrl) : null;

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthError('');
      if (!nextUser) {
        setIsAdmin(false);
        setItems([]);
        setAuthReady(true);
        return;
      }
      setCheckingRole(true);
      try {
        const ok = await checkUserIsAdmin(nextUser);
        setIsAdmin(ok);
      } catch {
        setIsAdmin(false);
      } finally {
        setCheckingRole(false);
        setAuthReady(true);
      }
    });
    return unsub;
  }, []);

  const refreshItems = async () => {
    setLoadingItems(true);
    setFormError('');
    try {
      const list = await listAllAdminMedia();
      setItems(list);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to load media items.');
    } finally {
      setLoadingItems(false);
    }
  };

  const refreshAdmins = async () => {
    if (!isPrimaryAdmin) return;
    try {
      const list = await listAdminUsers();
      setAdminUsers(list);
    } catch (err) {
      setAdminMsg(err instanceof Error ? err.message : 'Unable to load admin list.');
    }
  };

  useEffect(() => {
    if (authReady && isAdmin) {
      refreshItems();
      if (isPrimaryAdmin) {
        refreshAdmins();
      }
    }
  }, [authReady, isAdmin, isPrimaryAdmin]);

  const mapAuthError = (err: unknown): string => {
    const code = (err as { code?: string })?.code || '';
    const msg = err instanceof Error ? err.message : 'Sign-in failed.';
    if (code === 'auth/operation-not-allowed' || msg.includes('operation-not-allowed')) {
      return 'Email/Password login is not enabled yet in Firebase Console (Authentication → Sign-in method → Email/Password). Use "Continue with Google" below with wbcisd@gmail.com to sign in immediately with your Gmail password.';
    }
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      return 'Incorrect email or password. Please check your details, click "Forgot Password?", or choose "First time? Set Password".';
    }
    if (code === 'auth/email-already-in-use') {
      return 'An account already exists for this email. Switch to Sign In or click "Forgot Password?".';
    }
    if (code === 'auth/weak-password') {
      return 'Please choose a stronger password (at least 6 characters).';
    }
    if (code === 'auth/invalid-email') {
      return 'Please enter a valid email address.';
    }
    if (code === 'auth/too-many-requests') {
      return 'Too many failed attempts. Please wait a minute and try again.';
    }
    if (msg.includes('popup-closed')) {
      return 'Sign-in window was closed. Please try again.';
    }
    return msg;
  };

  const handleSignInWithGoogle = async () => {
    setAuthError('');
    setAuthSuccess('');
    setAuthSubmitting(true);
    try {
      googleProvider.setCustomParameters({
        login_hint: BOOTSTRAPPED_ADMIN_EMAIL,
        prompt: 'select_account',
      });
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(mapAuthError(err));
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleEmailAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    const email = loginEmail.trim().toLowerCase();
    const password = loginPassword;
    if (!email || !password) {
      setAuthError('Please enter both your email address and password.');
      return;
    }
    setAuthSubmitting(true);
    try {
      if (authMode === 'signin') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        if (!cred.user.emailVerified) {
          await sendEmailVerification(cred.user);
          setAuthSuccess(`Verification email sent to ${email}. Open your inbox, click the link, then press "I've Verified — Refresh Access".`);
        }
      }
    } catch (err) {
      setAuthError(mapAuthError(err));
    } finally {
      setLoginPassword('');
      setAuthSubmitting(false);
    }
  };

  const handleForgotPassword = async () => {
    setAuthError('');
    setAuthSuccess('');
    const email = loginEmail.trim().toLowerCase();
    if (!email) {
      setAuthError('Enter your admin email address first, then click Forgot Password.');
      return;
    }
    setAuthSubmitting(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setAuthSuccess(`Password reset link sent to ${email}. Please check your inbox.`);
    } catch (err) {
      setAuthError(mapAuthError(err));
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSendVerification = async () => {
    if (!auth.currentUser) return;
    setSendingVerification(true);
    setAuthError('');
    setAuthSuccess('');
    try {
      await sendEmailVerification(auth.currentUser);
      setAuthSuccess(`Verification link sent to ${auth.currentUser.email}. Click the link in your email, then press Refresh Access.`);
    } catch (err) {
      setAuthError(mapAuthError(err));
    } finally {
      setSendingVerification(false);
    }
  };

  const handleRefreshVerification = async () => {
    if (!auth.currentUser) return;
    setCheckingRole(true);
    setAuthError('');
    try {
      await auth.currentUser.reload();
      const refreshed = auth.currentUser;
      setUser(refreshed);
      const ok = await checkUserIsAdmin(refreshed);
      setIsAdmin(ok);
      if (!ok && !refreshed.emailVerified) {
        setAuthError('Email is not verified yet. Please click the verification link in your inbox, then try again.');
      }
    } catch (err) {
      setAuthError(mapAuthError(err));
    } finally {
      setCheckingRole(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setIsAdmin(false);
    setItems([]);
    setLoginPassword('');
    setAuthError('');
    setAuthSuccess('');
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setSubtitle('');
    setMediaUrl('');
    setTargetUrl('');
    setAdvertiserName('');
    setDisplayOrder('1');
    setIsActive(true);
    setFormError('');
    setUploadProgress(0);
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setFormError('');
    setFormSuccess('');

    if (mediaType === 'flyer' && !file.type.startsWith('image/')) {
      setFormError('Please select a JPG, PNG, or WebP image file for a flyer slot.');
      return;
    }
    if (mediaType === 'video' && !file.type.startsWith('video/')) {
      setFormError('Please select an MP4 or WebM video file for a video slot.');
      return;
    }

    setUploadingFile(true);
    setUploadProgress(0);
    try {
      const url = await uploadMediaFileToStorage(file, slotId, (pct) => setUploadProgress(pct));
      setMediaUrl(url);
      if (!title.trim()) {
        setTitle(file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 120));
      }
      setFormSuccess('File uploaded successfully. Review details below and click Publish to Homepage.');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('storage/unauthorized') || msg.includes('storage/unknown') || msg.includes('403') || msg.includes('bucket')) {
        setFormError(
          'Direct file storage is not active yet in Firebase Console. Enable Firebase Storage OR paste a direct HTTPS image, YouTube, or MP4 link in the URL field below.'
        );
      } else {
        setFormError(`Upload failed: ${msg}. You can also paste a hosted HTTPS image, YouTube, or MP4 link below.`);
      }
    } finally {
      setUploadingFile(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');
    setSaving(true);
    try {
      const payload = {
        slotId,
        mediaType,
        title: title.trim(),
        subtitle: subtitle.trim(),
        mediaUrl: mediaUrl.trim(),
        targetUrl: targetUrl.trim(),
        advertiserName: advertiserName.trim(),
        isActive,
        displayOrder: Math.max(0, Math.min(999, Math.round(Number(displayOrder) || 0))),
      };
      if (editingId) {
        await updateMediaItem(editingId, payload);
        setFormSuccess('Media item updated and synced to the website.');
      } else {
        await createMediaItem(payload);
        setFormSuccess(
          isActive
            ? 'Published live! Your flyer/video is now displayed on the homepage.'
            : 'Saved as hidden draft. Toggle Show Live anytime from Manage Media.'
        );
      }
      resetForm();
      await refreshItems();
      onMediaChanged();
    } catch (err) {
      let friendly = err instanceof Error ? err.message : 'Unable to save media item.';
      try {
        const parsed = JSON.parse(friendly);
        if (parsed?.error) friendly = parsed.error;
      } catch {
        // plain message
      }
      setFormError(friendly);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item: CloudMediaItem) => {
    setEditingId(item.id);
    setSlotId(item.slotId);
    setTitle(item.title);
    setSubtitle(item.subtitle);
    setMediaUrl(item.mediaUrl);
    setTargetUrl(item.targetUrl);
    setAdvertiserName(item.advertiserName);
    setDisplayOrder(String(item.displayOrder));
    setIsActive(item.isActive);
    setFormError('');
    setFormSuccess('');
    setTab('upload');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleActive = async (item: CloudMediaItem) => {
    setFormError('');
    try {
      await toggleMediaActive(item);
      await refreshItems();
      onMediaChanged();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Failed to toggle visibility.');
    }
  };

  const handleDelete = async (id: string) => {
    setFormError('');
    try {
      await deleteMediaItem(id);
      setPendingDeleteId(null);
      await refreshItems();
      onMediaChanged();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Failed to delete item.');
    }
  };

  const handleAddAdmin = async (e: FormEvent) => {
    e.preventDefault();
    setAdminMsg('');
    try {
      await addAdminUser(newAdminUid, newAdminName);
      setNewAdminUid('');
      setNewAdminName('');
      setAdminMsg('Admin access granted.');
      await refreshAdmins();
    } catch (err) {
      setAdminMsg(err instanceof Error ? err.message : 'Could not add admin.');
    }
  };

  const handleRemoveAdmin = async (uid: string) => {
    setAdminMsg('');
    try {
      await removeAdminUser(uid);
      setAdminMsg('Admin access removed.');
      await refreshAdmins();
    } catch (err) {
      setAdminMsg(err instanceof Error ? err.message : 'Could not remove admin.');
    }
  };

  const filteredItems =
    filterType === 'all' ? items : items.filter((item) => item.mediaType === filterType);

  const activeFlyersCount = items.filter((i) => i.mediaType === 'flyer' && i.isActive).length;
  const activeVideosCount = items.filter((i) => i.mediaType === 'video' && i.isActive).length;

  return (
    <div className="bg-slate-50 min-h-[85vh]">
      {/* Dark Navy Hero Header */}
      <section className="bg-[#050f1e] text-white border-b border-white/10 py-8 lg:py-10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#ebd189] hover:text-white mb-4 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Website</span>
          </button>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ebd189] tracking-wide mb-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>WBC International · Admin Media Portal</span>
              </p>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                Upload &amp; Manage Homepage Flyers &amp; Videos
              </h1>
            </div>

            {user && (
              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right text-xs">
                  <div className="font-semibold text-white">{user.displayName || 'Admin User'}</div>
                  <div className="text-slate-400 font-mono text-[11px]">{user.email}</div>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-white/20 hover:border-[#ebd189] text-white hover:text-[#ebd189] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        {/* Loading Auth State */}
        {!authReady || checkingRole ? (
          <div className="max-w-lg mx-auto bg-white border border-slate-200 rounded-lg p-10 text-center space-y-3">
            <RefreshCw className="w-7 h-7 text-[#c59b38] animate-spin mx-auto" />
            <p className="text-sm font-medium text-slate-700">Verifying secure admin session...</p>
          </div>
        ) : !user ? (
          /* Signed Out: Email/Password + Google Sign-In Gate */
          <div className="max-w-lg mx-auto bg-white border border-slate-200 rounded-xl p-7 sm:p-9 space-y-6 shadow-sm">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-full bg-black text-[#ebd189] flex items-center justify-center mx-auto border border-[#C9A44C]/50">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold text-[#0a1b34]">Admin Login</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sign in with <strong className="text-[#0a1b34]">{BOOTSTRAPPED_ADMIN_EMAIL}</strong> to upload flyers and videos directly to the website.
              </p>
            </div>

            {authError && (
              <div className="p-3.5 bg-red-50 border border-red-200 rounded-md text-xs text-red-700 font-medium leading-relaxed">
                {authError}
              </div>
            )}

            {authSuccess && (
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-md text-xs text-emerald-800 font-medium leading-relaxed">
                {authSuccess}
              </div>
            )}

            {/* Recommended: One-Click Google Sign-In (uses Gmail password directly) */}
            <div className="space-y-2">
              <button
                type="button"
                disabled={authSubmitting}
                onClick={handleSignInWithGoogle}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-black hover:bg-neutral-900 disabled:opacity-60 text-[#ebd189] border border-[#C9A44C]/60 text-sm font-semibold rounded-md transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>Continue with Google ({BOOTSTRAPPED_ADMIN_EMAIL})</span>
              </button>
              <p className="text-[11px] text-center text-slate-500">
                Recommended: Opens instantly with your Gmail password (already verified).
              </p>
            </div>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-slate-200" />
              <span className="shrink-0 mx-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Or Email &amp; Password
              </span>
              <div className="flex-grow border-t border-slate-200" />
            </div>

            {/* Email & Password Login Form */}
            <form onSubmit={handleEmailAuthSubmit} className="space-y-4">
              <div>
                <label htmlFor="admin-login-email" className="block text-xs font-semibold text-slate-700 mb-1">
                  Admin Email / Username
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="admin-login-email"
                    type="email"
                    required
                    autoComplete="username"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder={BOOTSTRAPPED_ADMIN_EMAIL}
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:border-[#c59b38] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="admin-login-password" className="block text-xs font-semibold text-slate-700">
                    Password
                  </label>
                  {authMode === 'signin' && (
                    <button
                      type="button"
                      disabled={authSubmitting}
                      onClick={handleForgotPassword}
                      className="text-[11px] font-semibold text-[#9f791e] hover:text-[#0a1b34] cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="admin-login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    autoComplete={authMode === 'signin' ? 'current-password' : 'new-password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder={authMode === 'signin' ? 'Enter password' : 'Create password (min 6 chars)'}
                    className="w-full pl-9 pr-10 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:border-[#c59b38] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0a1b34] hover:bg-[#11294b] disabled:opacity-60 text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
              >
                <span>
                  {authSubmitting
                    ? 'Please wait...'
                    : authMode === 'signin'
                    ? 'Sign In with Email & Password'
                    : 'Set Password & Create Admin Login'}
                </span>
              </button>

              <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                <span>
                  {authMode === 'signin' ? 'First time using password login?' : 'Already have a password?'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode((m) => (m === 'signin' ? 'signup' : 'signin'));
                    setAuthError('');
                    setAuthSuccess('');
                  }}
                  className="font-semibold text-[#9f791e] hover:text-[#0a1b34] underline underline-offset-2 cursor-pointer"
                >
                  {authMode === 'signin' ? 'Set Password' : 'Back to Sign In'}
                </button>
              </div>
            </form>

            <p className="text-[11px] text-center text-slate-500 pt-2 border-t border-slate-100">
              Restricted to verified WBC International administrators.
            </p>
          </div>
        ) : !isAdmin && user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase() && !user.emailVerified ? (
          /* Signed In as Primary Admin Email but Verification Needed */
          <div className="max-w-lg mx-auto bg-white border border-amber-200 rounded-xl p-8 sm:p-10 text-center space-y-5 shadow-sm">
            <div className="w-14 h-14 rounded-full bg-amber-50 text-[#9f791e] flex items-center justify-center mx-auto">
              <Mail className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-[#0a1b34]">Verify Your Admin Email</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                You are signed in as <strong>{user.email}</strong>. Click the verification link sent to your Gmail inbox to unlock Flyer &amp; Video uploads.
              </p>
            </div>
            {authError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-md text-xs text-red-700 font-medium">
                {authError}
              </div>
            )}
            {authSuccess && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-md text-xs text-emerald-800 font-medium">
                {authSuccess}
              </div>
            )}
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <button
                type="button"
                disabled={sendingVerification}
                onClick={handleSendVerification}
                className="px-5 py-2.5 border border-[#c59b38] text-[#0a1b34] hover:bg-amber-50 text-xs font-semibold rounded-md cursor-pointer"
              >
                {sendingVerification ? 'Sending...' : 'Send Verification Email'}
              </button>
              <button
                type="button"
                onClick={handleRefreshVerification}
                className="px-5 py-2.5 bg-[#0a1b34] hover:bg-[#11294b] text-white text-xs font-semibold rounded-md cursor-pointer"
              >
                I&apos;ve Verified — Refresh Access
              </button>
            </div>
            <button
              type="button"
              onClick={handleSignInWithGoogle}
              className="text-xs font-semibold text-[#9f791e] hover:text-[#0a1b34] underline underline-offset-2 cursor-pointer"
            >
              Or Sign In with Google instead (instant)
            </button>
          </div>
        ) : !isAdmin ? (
          /* Signed In But Not Authorized Admin */
          <div className="max-w-lg mx-auto bg-white border border-slate-200 rounded-lg p-8 sm:p-10 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-red-50 text-red-700 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-[#0a1b34]">Admin Access Required</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Your account (<strong>{user.email}</strong>) is signed in, but does not have admin permission to publish flyers or videos.
              </p>
              <p className="text-xs text-slate-500">
                Primary Admin: <strong>{BOOTSTRAPPED_ADMIN_EMAIL}</strong>. To request access, share your UID:
              </p>
              <div className="font-mono text-xs bg-slate-100 border border-slate-200 rounded px-3 py-2 text-[#0a1b34] select-all break-all">
                {user.uid}
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleSignOut}
                className="px-5 py-2.5 bg-[#0a1b34] hover:bg-[#11294b] text-white text-xs font-semibold rounded-md cursor-pointer"
              >
                Sign Out &amp; Switch Account
              </button>
              <button
                type="button"
                onClick={onBack}
                className="px-5 py-2.5 border border-slate-300 text-[#0a1b34] text-xs font-semibold rounded-md cursor-pointer"
              >
                Return Home
              </button>
            </div>
          </div>
        ) : (
          /* Authorized Admin Dashboard */
          <div className="space-y-8">
            {/* Summary Metrics + Navigation Tabs */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div role="tablist" className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-md self-start">
                {[
                  { id: 'upload', label: editingId ? 'Edit Media Item' : 'Upload Flyer / Video', icon: Upload },
                  { id: 'manage', label: `Manage Live Media (${items.length})`, icon: Film },
                  { id: 'exhibition', label: 'Live Exhibition', icon: Building2 },
                  ...(isPrimaryAdmin ? [{ id: 'admins', label: 'Admin Access', icon: Users }] : []),
                ].map((t) => {
                  const Icon = t.icon;
                  const active = tab === t.id;
                  return (
                    <button
                      key={t.id}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setTab(t.id as AdminTab)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#0a1b34] text-white'
                          : 'text-slate-700 hover:text-[#0a1b34]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                <span>
                  Live Flyers: <strong className="font-mono text-[#0a1b34]">{activeFlyersCount}</strong>
                </span>
                <span>
                  Live Videos: <strong className="font-mono text-[#0a1b34]">{activeVideosCount}</strong>
                </span>
                <button
                  type="button"
                  onClick={refreshItems}
                  className="inline-flex items-center gap-1 font-semibold text-[#0a1b34] hover:text-[#9f791e] cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingItems ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
              </div>
            </div>

            {/* Tab 1: Upload / Edit Form */}
            {tab === 'upload' && (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200">
                    <div>
                      <h2 className="text-xl font-bold text-[#0a1b34]">
                        {editingId ? 'Edit Published Flyer or Video' : 'Add New Flyer or Video'}
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Select a homepage slot, upload a file or paste a URL, and publish directly.
                      </p>
                    </div>
                    {editingId && (
                      <button
                        type="button"
                        onClick={resetForm}
                        className="text-xs font-semibold text-slate-600 hover:text-[#0a1b34] underline underline-offset-4 cursor-pointer"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>

                  {formError && (
                    <div className="p-3.5 bg-red-50 border border-red-200 rounded-md text-xs font-medium text-red-800 leading-relaxed">
                      {formError}
                    </div>
                  )}

                  {formSuccess && (
                    <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-md text-xs font-medium text-emerald-800 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{formSuccess}</span>
                    </div>
                  )}

                  {/* Quick 1-Click Flyer / Video Type Switch */}
                  {!editingId && (
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setSlotId('flyer');
                          setFormError('');
                        }}
                        className={`flex items-center justify-center gap-2.5 p-3.5 rounded-lg border text-sm font-bold transition-colors cursor-pointer ${
                          mediaType === 'flyer'
                            ? 'bg-black text-[#ebd189] border-[#C9A44C]'
                            : 'bg-slate-50 text-[#0a1b34] border-slate-200 hover:border-[#c59b38]'
                        }`}
                      >
                        <ImageIcon className="w-4 h-4 shrink-0" />
                        <span>Upload Flyer</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSlotId('executive-10s');
                          setFormError('');
                        }}
                        className={`flex items-center justify-center gap-2.5 p-3.5 rounded-lg border text-sm font-bold transition-colors cursor-pointer ${
                          mediaType === 'video'
                            ? 'bg-black text-[#ebd189] border-[#C9A44C]'
                            : 'bg-slate-50 text-[#0a1b34] border-slate-200 hover:border-[#c59b38]'
                        }`}
                      >
                        <Film className="w-4 h-4 shrink-0" />
                        <span>Upload Video</span>
                      </button>
                    </div>
                  )}

                  {/* Target Slot Selector */}
                  <div>
                    <label htmlFor="admin-slot" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Target Homepage Slot *
                    </label>
                    <select
                      id="admin-slot"
                      value={slotId}
                      onChange={(e) => {
                        setSlotId(e.target.value as AdSlotId);
                        setFormError('');
                      }}
                      className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:border-[#c59b38] focus:outline-none"
                    >
                      <optgroup label="Flyer Ad Slots (50+ Flyers · 10-Sec Auto Rotation)">
                        {SLOT_MEDIA_OPTIONS.filter((s) => s.mediaType === 'flyer').map((s) => {
                          const count = items.filter((i) => i.slotId === s.id).length;
                          return (
                            <option key={s.id} value={s.id}>
                              {s.label} — {count}/50+ uploaded ({s.rateLabel})
                            </option>
                          );
                        })}
                      </optgroup>
                      <optgroup label="10-Second Video Slots (Business & Executive Class)">
                        {SLOT_MEDIA_OPTIONS.filter((s) => s.mediaType === 'video').map((s) => {
                          const count = items.filter((i) => i.slotId === s.id).length;
                          return (
                            <option key={s.id} value={s.id}>
                              {s.label} — {count} uploaded ({s.rateLabel})
                            </option>
                          );
                        })}
                      </optgroup>
                    </select>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Each flyer slot supports 50+ uploaded flyers rotating automatically every 10 seconds on the homepage.
                    </p>
                  </div>

                  {/* Direct File Upload Dropzone */}
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-slate-700">
                      Option A: Upload {mediaType === 'flyer' ? 'Flyer Image (JPG / PNG / WebP)' : 'Video File (MP4 / WebM)'}
                    </div>
                    <label
                      htmlFor="admin-file-upload"
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-md border border-dashed border-[#c59b38]/70 bg-slate-50 hover:bg-amber-50/40 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        {mediaType === 'flyer' ? (
                          <ImageIcon className="w-5 h-5 text-[#9f791e] shrink-0" />
                        ) : (
                          <Film className="w-5 h-5 text-[#9f791e] shrink-0" />
                        )}
                        <div>
                          <div className="text-sm font-semibold text-[#0a1b34]">
                            {uploadingFile
                              ? `Uploading... ${uploadProgress}%`
                              : `Choose ${mediaType === 'flyer' ? 'Flyer Image' : 'MP4 Video'} from Computer`}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            Uploads to cloud storage and fills the live URL below automatically.
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0a1b34] text-white text-xs font-semibold rounded whitespace-nowrap shrink-0">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Browse File</span>
                      </span>
                      <input
                        id="admin-file-upload"
                        type="file"
                        accept={mediaType === 'flyer' ? 'image/*' : 'video/mp4,video/webm,video/*'}
                        disabled={uploadingFile}
                        onChange={handleFileUpload}
                        className="sr-only"
                      />
                    </label>
                    {uploadingFile && (
                      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#c59b38] transition-all"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Direct URL Input */}
                  <div>
                    <label htmlFor="admin-media-url" className="block text-xs font-semibold text-slate-700 mb-1">
                      Option B: Direct {mediaType === 'flyer' ? 'Image URL' : 'YouTube or MP4 Video URL'} *
                    </label>
                    <input
                      id="admin-media-url"
                      type="url"
                      required
                      maxLength={MEDIA_CONSTRAINTS.MEDIA_URL_MAX}
                      value={mediaUrl}
                      onChange={(e) => setMediaUrl(e.target.value)}
                      placeholder={
                        mediaType === 'flyer'
                          ? 'https://example.com/flyer-banner.jpg'
                          : 'https://youtu.be/... or https://example.com/promo.mp4'
                      }
                      className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:border-[#c59b38] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="admin-title" className="block text-xs font-semibold text-slate-700 mb-1">
                        Title / Campaign Headline *
                      </label>
                      <input
                        id="admin-title"
                        type="text"
                        required
                        maxLength={MEDIA_CONSTRAINTS.TITLE_MAX}
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Global Trade Expo Promo"
                        className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:border-[#c59b38] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="admin-advertiser" className="block text-xs font-semibold text-slate-700 mb-1">
                        Company / Advertiser Name
                      </label>
                      <input
                        id="admin-advertiser"
                        type="text"
                        maxLength={MEDIA_CONSTRAINTS.ADVERTISER_MAX}
                        value={advertiserName}
                        onChange={(e) => setAdvertiserName(e.target.value)}
                        placeholder="Optional advertiser name"
                        className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:border-[#c59b38] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="admin-subtitle" className="block text-xs font-semibold text-slate-700 mb-1">
                      Short Description / Caption
                    </label>
                    <input
                      id="admin-subtitle"
                      type="text"
                      maxLength={MEDIA_CONSTRAINTS.SUBTITLE_MAX}
                      value={subtitle}
                      onChange={(e) => setSubtitle(e.target.value)}
                      placeholder="Optional caption shown beneath the flyer or video"
                      className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:border-[#c59b38] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="admin-target-url" className="block text-xs font-semibold text-slate-700 mb-1">
                        Click-Through Link (Optional)
                      </label>
                      <input
                        id="admin-target-url"
                        type="url"
                        maxLength={MEDIA_CONSTRAINTS.TARGET_URL_MAX}
                        value={targetUrl}
                        onChange={(e) => setTargetUrl(e.target.value)}
                        placeholder="https://advertiser-website.com"
                        className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:border-[#c59b38] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="admin-order" className="block text-xs font-semibold text-slate-700 mb-1">
                        Display Order
                      </label>
                      <input
                        id="admin-order"
                        type="number"
                        min={0}
                        max={999}
                        value={displayOrder}
                        onChange={(e) => setDisplayOrder(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:border-[#c59b38] focus:outline-none font-mono tabular-nums"
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={(e) => setIsActive(e.target.checked)}
                      className="w-4 h-4 accent-[#c59b38]"
                    />
                    <span className="text-xs font-semibold text-[#0a1b34]">
                      Publish live on homepage immediately
                    </span>
                  </label>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={saving || uploadingFile}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#c59b38] hover:bg-[#d9b65c] disabled:opacity-60 text-[#050f1e] text-sm font-semibold rounded-md transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>
                        {saving
                          ? 'Saving...'
                          : editingId
                          ? 'Save Changes'
                          : isActive
                          ? 'Publish to Homepage'
                          : 'Save as Draft'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-4 py-3 border border-slate-300 bg-white hover:border-[#c59b38] text-[#0a1b34] text-xs font-semibold rounded-md cursor-pointer"
                    >
                      Reset Form
                    </button>
                  </div>
                </div>

                {/* Right Live Preview Card */}
                <aside className="lg:col-span-5 bg-[#050f1e] text-white rounded-lg border border-[#1c3b67] p-6 space-y-4 lg:sticky lg:top-24">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#ebd189]">Live Slot Preview</span>
                    <span className="text-slate-300">
                      {SLOT_MEDIA_OPTIONS.find((s) => s.id === slotId)?.label}
                    </span>
                  </div>

                  <div className="aspect-video bg-[#0a1b34] border border-dashed border-[#c59b38]/50 rounded-md overflow-hidden flex items-center justify-center">
                    {!mediaUrl.trim() ? (
                      <div className="text-center p-4 space-y-1.5 text-slate-400">
                        {mediaType === 'flyer' ? (
                          <ImageIcon className="w-8 h-8 mx-auto text-[#c59b38]/70" />
                        ) : (
                          <Film className="w-8 h-8 mx-auto text-[#c59b38]/70" />
                        )}
                        <div className="text-xs">Upload a file or paste a URL to preview</div>
                      </div>
                    ) : mediaType === 'flyer' ? (
                      <img
                        src={mediaUrl.trim()}
                        alt="Flyer live preview"
                        className="w-full h-full object-contain bg-black/40"
                      />
                    ) : previewYoutubeId ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${previewYoutubeId}?rel=0`}
                        title="Video live preview"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    ) : (
                      <video
                        src={mediaUrl.trim()}
                        controls
                        muted
                        playsInline
                        className="w-full h-full object-contain bg-black"
                      />
                    )}
                  </div>

                  <div className="space-y-1 pt-1">
                    <div className="text-sm font-bold text-white leading-snug">
                      {title.trim() || 'Headline preview appears here'}
                    </div>
                    {subtitle.trim() && (
                      <div className="text-xs text-slate-300 leading-snug">{subtitle.trim()}</div>
                    )}
                    {advertiserName.trim() && (
                      <div className="text-[11px] text-[#ebd189] font-medium pt-0.5">
                        {advertiserName.trim()}
                      </div>
                    )}
                  </div>
                </aside>
              </form>
            )}

            {/* Tab 2: Manage Uploaded Flyers & Videos */}
            {tab === 'manage' && (
              <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
                  <h2 className="text-xl font-bold text-[#0a1b34]">Uploaded Flyers &amp; Videos</h2>
                  <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-md">
                    {[
                      { id: 'all', label: 'All' },
                      { id: 'flyer', label: 'Flyers' },
                      { id: 'video', label: 'Videos' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFilterType(f.id as 'all' | 'flyer' | 'video')}
                        className={`px-3 py-1 text-xs font-semibold rounded cursor-pointer ${
                          filterType === f.id
                            ? 'bg-[#0a1b34] text-white'
                            : 'text-slate-600 hover:text-[#0a1b34]'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {formError && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-md text-xs text-red-700 font-medium">
                    {formError}
                  </div>
                )}

                {filteredItems.length === 0 ? (
                  <div className="py-12 text-center space-y-3">
                    <p className="text-sm text-slate-600">No media items uploaded in this category yet.</p>
                    <button
                      type="button"
                      onClick={() => setTab('upload')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-semibold rounded-md cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Upload First Item</span>
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredItems.map((item) => {
                      const slotMeta = SLOT_MEDIA_OPTIONS.find((s) => s.id === item.slotId);
                      const ytId = item.mediaType === 'video' ? extractYouTubeId(item.mediaUrl) : null;
                      return (
                        <article
                          key={item.id}
                          className="border border-slate-200 rounded-lg overflow-hidden bg-slate-50 flex flex-col justify-between"
                        >
                          <div>
                            <div className="aspect-video bg-[#0a1b34] overflow-hidden flex items-center justify-center">
                              {item.mediaType === 'flyer' ? (
                                <img
                                  src={item.mediaUrl}
                                  alt={item.title}
                                  className="w-full h-full object-cover"
                                />
                              ) : ytId ? (
                                <img
                                  src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                                  alt={item.title}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <Film className="w-8 h-8 text-[#ebd189]" />
                              )}
                            </div>
                            <div className="p-4 space-y-1.5">
                              <div className="flex items-center justify-between gap-2 text-[11px]">
                                <span className="font-semibold text-[#9f791e]">
                                  {slotMeta?.label || item.slotId}
                                </span>
                                <span
                                  className={`font-semibold ${
                                    item.isActive ? 'text-emerald-700' : 'text-slate-500'
                                  }`}
                                >
                                  {item.isActive ? 'Live' : 'Hidden'}
                                </span>
                              </div>
                              <h3 className="text-sm font-bold text-[#0a1b34] line-clamp-2">
                                {item.title}
                              </h3>
                              {item.advertiserName && (
                                <p className="text-xs text-slate-500">{item.advertiserName}</p>
                              )}
                            </div>
                          </div>

                          <div className="px-4 py-3 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2 text-xs">
                            <button
                              type="button"
                              onClick={() => handleToggleActive(item)}
                              className="inline-flex items-center gap-1 font-semibold text-[#0a1b34] hover:text-[#9f791e] cursor-pointer"
                            >
                              {item.isActive ? (
                                <>
                                  <EyeOff className="w-3.5 h-3.5" />
                                  <span>Hide</span>
                                </>
                              ) : (
                                <>
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>Publish</span>
                                </>
                              )}
                            </button>

                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => handleEdit(item)}
                                className="inline-flex items-center gap-1 font-semibold text-[#0a1b34] hover:text-[#9f791e] cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                                <span>Edit</span>
                              </button>

                              {pendingDeleteId === item.id ? (
                                <button
                                  type="button"
                                  onClick={() => handleDelete(item.id)}
                                  className="font-semibold text-red-700 hover:underline cursor-pointer"
                                >
                                  Confirm Delete
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setPendingDeleteId(item.id)}
                                  className="inline-flex items-center gap-1 text-red-600 hover:text-red-800 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>Delete</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: Admin Access Registry (Primary Admin Only) */}
            {tab === 'admins' && isPrimaryAdmin && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <form
                  onSubmit={handleAddAdmin}
                  className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6 space-y-4"
                >
                  <div className="flex items-center gap-2">
                    <UserPlus className="w-5 h-5 text-[#9f791e]" />
                    <h2 className="text-lg font-bold text-[#0a1b34]">Grant Admin Access</h2>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Add another verified team member by their Firebase User UID (shown when they sign in to this page).
                  </p>
                  {adminMsg && (
                    <div className="p-2.5 bg-slate-100 border border-slate-200 rounded text-xs text-[#0a1b34]">
                      {adminMsg}
                    </div>
                  )}
                  <div>
                    <label htmlFor="admin-uid" className="block text-xs font-semibold text-slate-700 mb-1">
                      Firebase User UID *
                    </label>
                    <input
                      id="admin-uid"
                      type="text"
                      required
                      value={newAdminUid}
                      onChange={(e) => setNewAdminUid(e.target.value)}
                      placeholder="Paste user UID"
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-md font-mono"
                    />
                  </div>
                  <div>
                    <label htmlFor="admin-name" className="block text-xs font-semibold text-slate-700 mb-1">
                      Admin Display Name *
                    </label>
                    <input
                      id="admin-name"
                      type="text"
                      required
                      value={newAdminName}
                      onChange={(e) => setNewAdminName(e.target.value)}
                      placeholder="e.g. Media Manager"
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#0a1b34] hover:bg-[#11294b] text-white text-xs font-semibold rounded-md cursor-pointer"
                  >
                    Add Authorized Admin
                  </button>
                </form>

                <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 space-y-4">
                  <h3 className="text-lg font-bold text-[#0a1b34]">Authorized Administrators</h3>
                  <div className="divide-y divide-slate-200 text-xs">
                    <div className="py-3 flex items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-[#0a1b34]">Primary Owner ({BOOTSTRAPPED_ADMIN_EMAIL})</div>
                        <div className="text-slate-500">Bootstrapped verified administrator</div>
                      </div>
                      <span className="font-semibold text-[#9f791e]">Super Admin</span>
                    </div>
                    {adminUsers.map((adm) => (
                      <div key={adm.uid} className="py-3 flex items-center justify-between gap-3">
                        <div>
                          <div className="font-bold text-[#0a1b34]">{adm.displayName}</div>
                          <div className="font-mono text-[11px] text-slate-500">{adm.uid}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveAdmin(adm.uid)}
                          className="text-red-600 hover:underline font-semibold cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                    {adminUsers.length === 0 && (
                      <div className="py-4 text-slate-500">No additional admins added yet.</div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {tab === 'exhibition' && (
              <AdminExhibitionPanel onExhibitorsChanged={onExhibitorsChanged} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
