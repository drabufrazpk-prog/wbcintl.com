import { useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  ArrowLeft,
  Bell,
  Download,
  ExternalLink,
  Flag,
  FolderDown,
  HelpCircle,
  Home,
  Loader2,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  Shield,
  ShieldAlert,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { auth } from '../../firebase';
import {
  checkIsChatAdmin,
  ensureUserChatProfile,
  fetchChatFileBlob,
  isBootstrappedAdminEmail,
  signInWithGoogleForChat,
  signOutFromChat,
  submitChatReport,
  subscribeDirectoryUsers,
  subscribeMyConversations,
  subscribeMyFiles,
  subscribeMyNotifications,
  triggerChatFileDownload,
  updateMyPresence,
} from '../../data/chatStore';
import {
  formatFileSize,
  formatRelativeTime,
  isPreviewableImage,
  isPreviewablePdf,
  type ChatFileRecord,
  type ChatNotificationRecord,
  type ChatTab,
  type ChatUserPrivate,
  type ChatUserPublic,
  type ConversationRecord,
  type ReportTargetType,
} from '../../data/chatTypes';
import { ChatWorkspace } from './ChatWorkspace';
import { ChatContactsPanel, ChatGroupsPanel } from './ChatContactsAndGroups';
import { ChatDownloadsPanel } from './ChatDownloadsPanel';
import { ChatNotificationsPanel } from './ChatNotificationsPanel';
import {
  ChatHelpSupportPanel,
  ChatProfilePanel,
  ChatSettingsPanel,
} from './ChatProfileSettingsHelp';
import { ChatAdminDashboard } from './ChatAdminDashboard';
import { UserAvatar } from './ChatUiHelpers';

const WBC_CHAT_GOLD_LOGO = '/assets/aistudio/beautful_logo_35b5849b.png';

interface WbcChatAppProps {
  onExitToSite: () => void;
}

interface PreviewTarget {
  id: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
}

interface ReportTarget {
  targetType: ReportTargetType;
  targetId: string;
  conversationId: string;
  label: string;
}

function playSoftChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  } catch {
    // Ignore autoplay restriction
  }
}

export function WbcChatApp({ onExitToSite }: WbcChatAppProps) {
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [me, setMe] = useState<ChatUserPublic | null>(null);
  const [myPrivate, setMyPrivate] = useState<ChatUserPrivate | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<ChatTab>('home');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);

  const [allUsers, setAllUsers] = useState<ChatUserPublic[]>([]);
  const [conversations, setConversations] = useState<ConversationRecord[]>([]);
  const [files, setFiles] = useState<ChatFileRecord[]>([]);
  const [notifications, setNotifications] = useState<ChatNotificationRecord[]>([]);
  const [toastNotif, setToastNotif] = useState<ChatNotificationRecord | null>(null);
  const lastSeenNotifIdRef = useRef<string | null>(null);
  const initNotifsLoadedRef = useRef(false);

  // Preview Modal
  const [previewTarget, setPreviewTarget] = useState<PreviewTarget | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState<string | null>(null);

  // Report Modal
  const [reportTarget, setReportTarget] = useState<ReportTarget | null>(null);
  const [reportReason, setReportReason] = useState('Unprofessional or abusive behavior');
  const [reportDetails, setReportDetails] = useState('');
  const [reportBusy, setReportBusy] = useState(false);
  const [reportFeedback, setReportFeedback] = useState<string | null>(null);

  // 1. Auth Gate
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (!user) {
        setMe(null);
        setMyPrivate(null);
        setIsAdmin(false);
        setAllUsers([]);
        setConversations([]);
        setFiles([]);
        setNotifications([]);
        setActiveConvId(null);
        initNotifsLoadedRef.current = false;
        lastSeenNotifIdRef.current = null;
      }
    });
    return () => unsub();
  }, []);

  const refreshProfile = async (user?: User | null) => {
    const target = user ?? firebaseUser;
    if (!target) return;
    setProfileLoading(true);
    setAuthError(null);
    try {
      const [{ publicProfile, privateProfile }, adminFlag] = await Promise.all([
        ensureUserChatProfile(target),
        checkIsChatAdmin(target),
      ]);
      setMe(publicProfile);
      setMyPrivate(privateProfile);
      setIsAdmin(adminFlag);
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? 'Could not initialize your chat profile. Ensure your Google account email is verified.'
          : 'Unable to load chat profile.'
      );
    } finally {
      setProfileLoading(false);
    }
  };

  useEffect(() => {
    if (authReady && firebaseUser) {
      void refreshProfile(firebaseUser);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, firebaseUser?.uid]);

  // 2. Real-time Firestore Subscriptions (gated on authReady + active profile)
  useEffect(() => {
    if (!authReady || !firebaseUser || !me) return undefined;
    const unsubUsers = subscribeDirectoryUsers(setAllUsers, (msg) =>
      console.warn('Directory warning:', msg)
    );
    const unsubConvs = subscribeMyConversations(firebaseUser.uid, setConversations, (msg) =>
      console.warn('Conversations warning:', msg)
    );
    const unsubFiles = subscribeMyFiles(firebaseUser.uid, setFiles, (msg) =>
      console.warn('Files warning:', msg)
    );
    const unsubNotifs = subscribeMyNotifications(
      firebaseUser.uid,
      (list) => {
        setNotifications(list);
        if (!initNotifsLoadedRef.current) {
          initNotifsLoadedRef.current = true;
          lastSeenNotifIdRef.current = list[0]?.id ?? null;
          return;
        }
        const newest = list[0];
        if (newest && !newest.isRead && newest.id !== lastSeenNotifIdRef.current) {
          lastSeenNotifIdRef.current = newest.id;
          if (myPrivate?.notifyInApp !== false) {
            setToastNotif(newest);
            if (myPrivate?.notifySound) {
              playSoftChime();
            }
            window.setTimeout(() => {
              setToastNotif((prev) => (prev?.id === newest.id ? null : prev));
            }, 5500);
          }
        }
      },
      (msg) => console.warn('Notifications warning:', msg)
    );

    // Throttled presence heartbeat every 2 minutes while tab visible
    const presenceInterval = window.setInterval(() => {
      if (document.visibilityState === 'visible' && me.status === 'active') {
        void updateMyPresence(firebaseUser.uid, me.availability === 'offline' ? 'online' : me.availability);
      }
    }, 120_000);

    return () => {
      unsubUsers();
      unsubConvs();
      unsubFiles();
      unsubNotifs();
      window.clearInterval(presenceInterval);
    };
  }, [authReady, firebaseUser, me?.uid, me?.status, me?.availability, myPrivate?.notifyInApp, myPrivate?.notifySound]);

  // 3. File Preview Blob URL Lifecycle (always revoke on close/change)
  useEffect(() => {
    if (!previewTarget) {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
      setPreviewError(null);
      return undefined;
    }
    let active = true;
    let objectUrl: string | null = null;
    setPreviewLoading(true);
    setPreviewError(null);
    fetchChatFileBlob(previewTarget)
      .then((blob) => {
        if (!active) return;
        objectUrl = URL.createObjectURL(blob);
        setPreviewUrl(objectUrl);
      })
      .catch((err) => {
        if (!active) return;
        setPreviewError(err instanceof Error ? err.message : 'Unable to preview file.');
      })
      .finally(() => {
        if (active) setPreviewLoading(false);
      });

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [previewTarget?.id]);

  const usersMap = useMemo(() => {
    const map = new Map<string, ChatUserPublic>();
    allUsers.forEach((u) => map.set(u.uid, u));
    if (me) map.set(me.uid, me);
    return map;
  }, [allUsers, me]);

  const unreadNotifCount = useMemo(
    () => notifications.filter((n) => !n.isRead).length,
    [notifications]
  );

  const isBootstrappedAdmin = isBootstrappedAdminEmail(
    firebaseUser?.email,
    firebaseUser?.emailVerified
  );

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithGoogleForChat();
    } catch (err) {
      setAuthError(
        err instanceof Error && err.message.includes('popup-closed')
          ? 'Sign-in cancelled. Please try again.'
          : 'Google sign-in failed. Please ensure popups are allowed and try again.'
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    setMobileNavOpen(false);
    await signOutFromChat();
    setActiveTab('home');
  };

  const handleSelectNav = (tab: ChatTab) => {
    setActiveTab(tab);
    setMobileNavOpen(false);
  };

  const openConversation = (convId: string) => {
    setActiveConvId(convId);
    setActiveTab('chats');
    setMobileNavOpen(false);
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!me || !reportTarget) return;
    setReportBusy(true);
    setReportFeedback(null);
    try {
      await submitChatReport(
        me,
        reportTarget.targetType,
        reportTarget.targetId,
        reportTarget.conversationId,
        reportReason,
        reportDetails
      );
      setReportFeedback('Report submitted securely for administrator review.');
      setReportDetails('');
      window.setTimeout(() => {
        setReportTarget(null);
        setReportFeedback(null);
      }, 1400);
    } catch {
      setReportFeedback('Could not submit report. Please try again.');
    } finally {
      setReportBusy(false);
    }
  };

  // --- Nav Items (ALL 10 required clickable items + Admin when verified admin) ---
  const navItems: { id: ChatTab; label: string; badge?: number; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Home className="w-3.5 h-3.5" /> },
    { id: 'chats', label: 'Chats', icon: <MessageSquare className="w-3.5 h-3.5" /> },
    { id: 'contacts', label: 'Contacts', icon: <UserCheck className="w-3.5 h-3.5" /> },
    { id: 'groups', label: 'Groups', icon: <Users className="w-3.5 h-3.5" /> },
    { id: 'downloads', label: 'Downloads', icon: <FolderDown className="w-3.5 h-3.5" /> },
    {
      id: 'notifications',
      label: 'Notifications',
      badge: unreadNotifCount,
      icon: <Bell className="w-3.5 h-3.5" />,
    },
    { id: 'profile', label: 'My Profile', icon: <UserCheck className="w-3.5 h-3.5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-3.5 h-3.5" /> },
    { id: 'help', label: 'Help & Support', icon: <HelpCircle className="w-3.5 h-3.5" /> },
  ];

  // --- Reusable Brand Header (always visible on desktop & mobile) ---
  const renderBrand = () => (
    <button
      type="button"
      onClick={() => handleSelectNav('home')}
      className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer group"
      title="Return to WBC International Chat Dashboard"
    >
      <span className="w-[52px] h-[52px] rounded-full p-[2.5px] bg-white shadow-[0_0_12px_rgba(255,255,255,0.38)] flex items-center justify-center shrink-0">
        <span className="w-full h-full rounded-full bg-[radial-gradient(circle_at_30%_22%,#1f1850_0%,#070c29_60%,#020410_100%)] flex items-center justify-center p-1 overflow-hidden">
          <img
            src={WBC_CHAT_GOLD_LOGO}
            alt="WBC International"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain"
          />
        </span>
      </span>
      <div className="leading-tight">
        <div className="text-sm font-bold text-white group-hover:text-[#fccd6f] transition-colors whitespace-nowrap">
          WBC International
        </div>
        <div className="text-[10px] text-[#fccd6f] font-medium whitespace-nowrap">
          Connect Globally. Collaborate Instantly.
        </div>
      </div>
    </button>
  );

  // --- Loading Gate ---
  if (!authReady || (firebaseUser && profileLoading && !me)) {
    return (
      <div className="min-h-screen bg-[#050f1e] text-white flex flex-col items-center justify-center gap-3 p-6">
        <div className="w-[116px] h-[116px] rounded-full p-[3.5px] bg-white shadow-[0_0_24px_rgba(255,255,255,0.4)] flex items-center justify-center">
          <div className="w-full h-full rounded-full bg-[radial-gradient(circle_at_30%_22%,#1f1850_0%,#070c29_60%,#020410_100%)] flex items-center justify-center p-2 overflow-hidden">
            <img
              src={WBC_CHAT_GOLD_LOGO}
              alt="WBC International"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
        <Loader2 className="w-6 h-6 animate-spin text-[#fccd6f]" />
        <p className="text-sm text-slate-300">Loading WBC International Chat...</p>
      </div>
    );
  }

  // --- Unauthenticated Sign-In Screen ---
  if (!firebaseUser || !me || !myPrivate) {
    return (
      <div className="min-h-screen bg-[#050f1e] text-white flex flex-col">
        <header className="h-16 px-4 sm:px-6 border-b border-white/10 flex items-center justify-between">
          {renderBrand()}
          <button
            type="button"
            onClick={onExitToSite}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-[#fccd6f] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to www.wbcintl.com</span>
          </button>
        </header>

        <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
          <div className="max-w-lg w-full bg-[#0a1b34] border border-[#c59b38]/40 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="text-center space-y-3">
              <div className="w-[116px] h-[116px] rounded-full p-[3.5px] bg-white shadow-[0_0_24px_rgba(255,255,255,0.4)] flex items-center justify-center mx-auto">
                <div className="w-full h-full rounded-full bg-[radial-gradient(circle_at_30%_22%,#1f1850_0%,#070c29_60%,#020410_100%)] flex items-center justify-center p-2 overflow-hidden">
                  <img
                    src={WBC_CHAT_GOLD_LOGO}
                    alt="WBC International"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
              <h1 className="text-2xl font-bold text-[#fccd6f]">
                WBC International Chat
              </h1>
              <p className="text-xs sm:text-sm text-slate-200">
                Connect Globally. Collaborate Instantly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-200">
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <div className="font-bold text-[#fccd6f] mb-0.5">Direct &amp; Group Text</div>
                Real-time private and group business messaging with read receipts.
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <div className="font-bold text-[#fccd6f] mb-0.5">Secure File Sharing</div>
                Share PDF, Word, Excel, PowerPoint &amp; images (up to 700 KB free tier).
              </div>
            </div>

            {authError && (
              <div className="p-3 rounded-lg bg-rose-500/15 border border-rose-400/40 text-xs text-rose-200">
                {authError}
              </div>
            )}

            <button
              type="button"
              disabled={signingIn}
              onClick={() => void handleGoogleSignIn()}
              className="w-full py-3 rounded-lg bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {signingIn && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>Sign In with Google to Enter Chat</span>
            </button>

            <p className="text-[11px] text-center text-slate-400 leading-relaxed">
              WBC International Chat supports text messaging and approved document/image sharing only. Voice calls, video calls, and audio/video messages are not enabled.
            </p>
          </div>
        </main>
      </div>
    );
  }

  // --- Suspended Account Notice ---
  if (me.status === 'suspended' && !isAdmin) {
    return (
      <div className="min-h-screen bg-[#050f1e] text-white flex flex-col">
        <header className="h-16 px-4 sm:px-6 border-b border-white/10 flex items-center justify-between">
          {renderBrand()}
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-300 hover:text-white cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </header>
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#0a1b34] border border-rose-400/40 rounded-2xl p-8 text-center space-y-4">
            <ShieldAlert className="w-12 h-12 text-rose-400 mx-auto" />
            <h1 className="text-xl font-bold text-white">Account Suspended</h1>
            <p className="text-sm text-slate-300">
              Your WBC International Chat account has been suspended by an administrator. If you believe this is an error, please contact{' '}
              <a href="mailto:wbcintlworld@gmail.com" className="text-[#fccd6f] underline">
                wbcintlworld@gmail.com
              </a>.
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex flex-col bg-slate-100 overflow-hidden">
      {/* Top Corporate Navigation Bar (Brand + 10 Clickable Items) */}
      <header className="h-16 bg-[#050f1e] border-b border-[#c59b38]/30 text-white px-3 sm:px-4 flex items-center justify-between gap-2 shrink-0 z-30">
        {renderBrand()}

        {/* Desktop Nav — all 10 required clickable items */}
        <nav
          aria-label="WBC Chat navigation"
          className="hidden xl:flex items-center gap-1 text-xs font-medium"
        >
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                className={`relative px-2.5 py-2 rounded-md inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#c59b38] text-[#050f1e] font-bold'
                    : 'text-slate-200 hover:bg-white/10 hover:text-[#fccd6f]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span
                    className={`ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                      active ? 'bg-[#050f1e] text-[#fccd6f]' : 'bg-rose-600 text-white'
                    }`}
                  >
                    {item.badge > 99 ? '99+' : item.badge}
                  </span>
                )}
              </button>
            );
          })}
          {isAdmin && (
            <button
              type="button"
              onClick={() => handleSelectNav('admin')}
              className={`px-2.5 py-2 rounded-md inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'admin'
                  ? 'bg-[#fccd6f] text-[#050f1e] font-bold'
                  : 'border border-[#fccd6f]/40 text-[#fccd6f] hover:bg-[#fccd6f]/15'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="ml-1 px-2.5 py-2 rounded-md inline-flex items-center gap-1.5 whitespace-nowrap text-rose-300 hover:bg-rose-500/15 hover:text-rose-200 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </nav>

        {/* Mobile / Compact Nav Trigger */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => handleSelectNav('notifications')}
            className="relative p-2 rounded-md text-slate-200 hover:bg-white/10 cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadNotifCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 px-1 min-w-[16px] h-4 rounded-full bg-rose-600 text-white text-[9px] font-bold flex items-center justify-center">
                {unreadNotifCount > 99 ? '99+' : unreadNotifCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileNavOpen((v) => !v)}
            className="p-2 rounded-md border border-white/20 text-white hover:bg-white/10 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileNavOpen && (
        <div className="xl:hidden bg-[#071529] border-b border-white/15 px-3 py-3 space-y-1 z-30 shadow-xl overflow-y-auto max-h-[75vh]">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                className={`w-full px-3 py-2.5 rounded-lg text-sm flex items-center justify-between cursor-pointer ${
                  active
                    ? 'bg-[#c59b38] text-[#050f1e] font-bold'
                    : 'text-slate-100 hover:bg-white/10'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
          {isAdmin && (
            <button
              type="button"
              onClick={() => handleSelectNav('admin')}
              className={`w-full px-3 py-2.5 rounded-lg text-sm flex items-center gap-2 cursor-pointer ${
                activeTab === 'admin'
                  ? 'bg-[#fccd6f] text-[#050f1e] font-bold'
                  : 'text-[#fccd6f] hover:bg-white/10'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Admin Dashboard</span>
            </button>
          )}
          <div className="pt-2 mt-2 border-t border-white/10 flex flex-col gap-1">
            <button
              type="button"
              onClick={onExitToSite}
              className="w-full px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-white/10 flex items-center gap-2 cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Return to www.wbcintl.com</span>
            </button>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="w-full px-3 py-2.5 rounded-lg text-sm text-rose-300 hover:bg-rose-500/15 flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 min-h-0 flex flex-col overflow-hidden">
        {activeTab === 'chats' ? (
          <ChatWorkspace
            me={me}
            myPrivate={myPrivate}
            isAdmin={isAdmin}
            usersMap={usersMap}
            allUsers={allUsers}
            conversations={conversations}
            allFiles={files}
            activeConvId={activeConvId}
            onSelectConv={setActiveConvId}
            onPreviewFile={setPreviewTarget}
            onOpenReport={(targetType, targetId, conversationId, label) => {
              setReportTarget({ targetType, targetId, conversationId, label });
              setReportFeedback(null);
            }}
            onStartNewChatTab={() => handleSelectNav('contacts')}
            onStartNewGroupTab={() => handleSelectNav('groups')}
          />
        ) : (
          <div className="flex-1 overflow-y-auto">
            {activeTab === 'home' && (
              <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
                {/* Welcome Banner */}
                <div className="rounded-2xl bg-[#071529] text-white p-6 sm:p-8 border border-[#c59b38]/40 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <UserAvatar user={me} size="xl" showStatus />
                    <div>
                      <p className="text-xs font-semibold text-[#fccd6f] uppercase tracking-wider">
                        WBC International Chat Dashboard
                      </p>
                      <h1 className="text-2xl sm:text-3xl font-bold mt-1">
                        Welcome, {me.displayName}
                      </h1>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1">
                        {me.designation || 'WBC Member'}
                        {me.companyName ? ` · ${me.companyName}` : ''}
                        {me.country ? ` · ${me.country}` : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectNav('chats')}
                      className="px-4 py-2.5 rounded-lg bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-bold cursor-pointer"
                    >
                      Open Chats
                    </button>
                    <button
                      type="button"
                      onClick={onExitToSite}
                      className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Main Website</span>
                    </button>
                  </div>
                </div>

                {/* Dashboard Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Active Chats', value: conversations.length, tab: 'chats' as ChatTab },
                    { label: 'Directory Members', value: Math.max(0, allUsers.length - 1), tab: 'contacts' as ChatTab },
                    { label: 'Shared Files', value: files.length, tab: 'downloads' as ChatTab },
                    { label: 'Unread Alerts', value: unreadNotifCount, tab: 'notifications' as ChatTab },
                  ].map((card) => (
                    <button
                      key={card.label}
                      type="button"
                      onClick={() => handleSelectNav(card.tab)}
                      className="bg-white rounded-xl border border-slate-200 hover:border-[#c59b38] p-5 text-left shadow-sm transition-colors cursor-pointer"
                    >
                      <div className="text-xs font-semibold text-slate-500">{card.label}</div>
                      <div className="text-3xl font-bold text-[#0a1b34] mt-2">{card.value}</div>
                      <div className="text-[11px] font-semibold text-[#9f791e] mt-2">
                        View {card.label.split(' ')[1] || 'Section'} →
                      </div>
                    </button>
                  ))}
                </div>

                {/* Recent Conversations + Quick Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-bold text-[#0a1b34]">Recent Conversations</h2>
                      <button
                        type="button"
                        onClick={() => handleSelectNav('chats')}
                        className="text-xs font-semibold text-[#9f791e] hover:underline cursor-pointer"
                      >
                        View all →
                      </button>
                    </div>
                    {conversations.length === 0 ? (
                      <div className="py-8 text-center text-xs text-slate-500 space-y-2">
                        <p>No conversations started yet.</p>
                        <button
                          type="button"
                          onClick={() => handleSelectNav('contacts')}
                          className="px-4 py-2 rounded-lg bg-[#0a1b34] text-[#fccd6f] font-semibold cursor-pointer"
                        >
                          Browse Contacts
                        </button>
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-100">
                        {conversations.slice(0, 6).map((c) => {
                          const otherUid = c.memberUids.find((u) => u !== me.uid) ?? me.uid;
                          const other = c.type === 'direct' ? usersMap.get(otherUid) : null;
                          const title = c.type === 'group' ? c.name : other?.displayName || 'WBC Member';
                          return (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => openConversation(c.id)}
                              className="w-full py-3 flex items-center gap-3 text-left hover:bg-slate-50 rounded-lg px-2 cursor-pointer"
                            >
                              {c.type === 'group' ? (
                                <div className="w-10 h-10 rounded-full bg-[#0a1b34] text-[#fccd6f] flex items-center justify-center shrink-0">
                                  <Users className="w-5 h-5" />
                                </div>
                              ) : (
                                <UserAvatar user={other} name={title} showStatus />
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-sm font-semibold text-[#0a1b34] truncate">
                                    {title}
                                  </span>
                                  <span className="text-[10px] text-slate-400">
                                    {formatRelativeTime(c.lastMessageAt)}
                                  </span>
                                </div>
                                <p className="text-xs text-slate-500 truncate">{c.lastMessageText}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
                    <h2 className="text-base font-bold text-[#0a1b34]">Quick Actions</h2>
                    <div className="space-y-2">
                      {[
                        { label: 'Find a WBC Member', tab: 'contacts' as ChatTab, desc: 'Start a direct text conversation' },
                        { label: 'Create a Business Group', tab: 'groups' as ChatTab, desc: 'Collaborate in text-based groups' },
                        { label: 'Downloads Center', tab: 'downloads' as ChatTab, desc: 'Preview & download shared files' },
                        { label: 'Update My Profile', tab: 'profile' as ChatTab, desc: 'Edit company, country & availability' },
                        { label: 'Help & Support', tab: 'help' as ChatTab, desc: 'File rules, security & contact' },
                      ].map((a) => (
                        <button
                          key={a.label}
                          type="button"
                          onClick={() => handleSelectNav(a.tab)}
                          className="w-full p-3 rounded-lg bg-slate-50 hover:bg-[#0a1b34] hover:text-white border border-slate-200 text-left transition-colors group cursor-pointer"
                        >
                          <div className="text-xs font-bold text-[#0a1b34] group-hover:text-[#fccd6f]">
                            {a.label}
                          </div>
                          <div className="text-[11px] text-slate-500 group-hover:text-slate-300">
                            {a.desc}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'contacts' && (
              <ChatContactsPanel
                me={me}
                allUsers={allUsers}
                onOpenConversation={openConversation}
              />
            )}

            {activeTab === 'groups' && (
              <ChatGroupsPanel
                me={me}
                allUsers={allUsers}
                usersMap={usersMap}
                conversations={conversations}
                onOpenConversation={openConversation}
              />
            )}

            {activeTab === 'downloads' && (
              <ChatDownloadsPanel
                me={me}
                isAdmin={isAdmin}
                files={files}
                onPreviewFile={setPreviewTarget}
                onOpenConversation={openConversation}
              />
            )}

            {activeTab === 'notifications' && (
              <ChatNotificationsPanel
                notifications={notifications}
                onOpenConversation={openConversation}
                onOpenSettings={() => handleSelectNav('settings')}
              />
            )}

            {activeTab === 'profile' && (
              <ChatProfilePanel
                me={me}
                myPrivate={myPrivate}
                onProfileSaved={() => refreshProfile()}
              />
            )}

            {activeTab === 'settings' && (
              <ChatSettingsPanel
                me={me}
                myPrivate={myPrivate}
                onSettingsSaved={() => refreshProfile()}
              />
            )}

            {activeTab === 'help' && <ChatHelpSupportPanel />}

            {activeTab === 'admin' && isAdmin && (
              <ChatAdminDashboard me={me} isBootstrappedAdmin={isBootstrappedAdmin} />
            )}
          </div>
        )}
      </main>

      {/* Live In-App Toast Notification */}
      {toastNotif && (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm w-[calc(100%-2rem)] bg-[#071529] text-white border border-[#fccd6f]/60 rounded-xl shadow-2xl p-3.5 flex items-start gap-3">
          <Bell className="w-5 h-5 text-[#fccd6f] shrink-0 mt-0.5" />
          <button
            type="button"
            onClick={() => {
              const cid = toastNotif.conversationId;
              setToastNotif(null);
              if (cid) openConversation(cid);
            }}
            className="min-w-0 flex-1 text-left cursor-pointer"
          >
            <div className="text-xs font-bold text-[#fccd6f] truncate">
              {toastNotif.title}
            </div>
            <p className="text-xs text-slate-200 truncate mt-0.5">
              {myPrivate.notifyPreview ? toastNotif.body : 'New message received.'}
            </p>
          </button>
          <button
            type="button"
            onClick={() => setToastNotif(null)}
            className="p-0.5 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* File Preview Modal (Images & PDFs) */}
      {previewTarget && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-4 py-3 bg-[#071529] text-white flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#fccd6f] truncate">
                  {previewTarget.fileName}
                </div>
                <div className="text-[11px] text-slate-300">
                  {formatFileSize(previewTarget.sizeBytes)}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => void triggerChatFileDownload(previewTarget)}
                  className="px-3 py-1.5 rounded bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTarget(null)}
                  className="p-1.5 rounded hover:bg-white/10 text-white cursor-pointer"
                  aria-label="Close preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 min-h-[300px] bg-slate-100 flex items-center justify-center p-4 overflow-auto">
              {previewLoading ? (
                <div className="flex items-center gap-2 text-slate-600 text-sm">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Loading secure preview...</span>
                </div>
              ) : previewError ? (
                <p className="text-sm text-rose-600">{previewError}</p>
              ) : previewUrl && isPreviewableImage(previewTarget.mimeType) ? (
                <img
                  src={previewUrl}
                  alt={previewTarget.fileName}
                  className="max-h-[70vh] max-w-full rounded shadow"
                />
              ) : previewUrl && isPreviewablePdf(previewTarget.mimeType) ? (
                <iframe
                  title={previewTarget.fileName}
                  src={previewUrl}
                  className="w-full h-[70vh] rounded border border-slate-300 bg-white"
                />
              ) : (
                <p className="text-sm text-slate-600">
                  Inline preview is supported for images and PDF documents. Click Download to open this file.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {reportTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmitReport}
            className="bg-white rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 text-[#0a1b34]">
                <Flag className="w-5 h-5 text-rose-600" />
                <h2 className="text-base font-bold">Report {reportTarget.targetType}</h2>
              </div>
              <button
                type="button"
                onClick={() => setReportTarget(null)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600">
              Submitting report for <strong>{reportTarget.label}</strong>. Reports are reviewed confidentially by verified WBC administrators.
            </p>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Reason
              </label>
              <select
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:border-[#c59b38]"
              >
                <option>Unprofessional or abusive behavior</option>
                <option>Spam or unsolicited promotion</option>
                <option>Fraud or impersonation</option>
                <option>Inappropriate or unsafe file</option>
                <option>Other policy violation</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Details (optional)
              </label>
              <textarea
                rows={3}
                maxLength={1000}
                value={reportDetails}
                onChange={(e) => setReportDetails(e.target.value)}
                placeholder="Provide brief context for the administrator..."
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#c59b38]"
              />
            </div>
            {reportFeedback && (
              <p className="text-xs font-semibold text-emerald-700">{reportFeedback}</p>
            )}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReportTarget(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={reportBusy}
                className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                {reportBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Submit Report</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
