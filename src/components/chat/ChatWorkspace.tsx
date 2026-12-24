import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCheck,
  Download,
  Eye,
  Flag,
  Info,
  Loader2,
  Paperclip,
  Search,
  Send,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  addParticipantsToGroup,
  markConversationRead,
  sendTextMessage,
  softDeleteMessage,
  subscribeConversationMessages,
  subscribeReadStates,
  triggerChatFileDownload,
  uploadAndSendChatFile,
} from '../../data/chatStore';
import {
  FILE_INPUT_ACCEPT,
  formatFileSize,
  formatRelativeTime,
  isPreviewableImage,
  isPreviewablePdf,
  type ChatFileRecord,
  type ChatMessageRecord,
  type ChatReadStateRecord,
  type ChatUserPrivate,
  type ChatUserPublic,
  type ConversationRecord,
  type ReportTargetType,
} from '../../data/chatTypes';
import {
  FileTypeBadgeIcon,
  getAvailabilityLabel,
  getFileCategoryLabel,
  UserAvatar,
} from './ChatUiHelpers';

interface ChatWorkspaceProps {
  me: ChatUserPublic;
  myPrivate: ChatUserPrivate;
  isAdmin: boolean;
  usersMap: Map<string, ChatUserPublic>;
  allUsers: ChatUserPublic[];
  conversations: ConversationRecord[];
  allFiles: ChatFileRecord[];
  activeConvId: string | null;
  onSelectConv: (convId: string | null) => void;
  onPreviewFile: (file: { id: string; fileName: string; mimeType: string; sizeBytes: number }) => void;
  onOpenReport: (targetType: ReportTargetType, targetId: string, convId: string, label: string) => void;
  onStartNewChatTab: () => void;
  onStartNewGroupTab: () => void;
}

export function ChatWorkspace({
  me,
  myPrivate,
  isAdmin,
  usersMap,
  allUsers,
  conversations,
  allFiles,
  activeConvId,
  onSelectConv,
  onPreviewFile,
  onOpenReport,
  onStartNewChatTab,
  onStartNewGroupTab,
}: ChatWorkspaceProps) {
  const [listSearch, setListSearch] = useState('');
  const [listFilter, setListFilter] = useState<'all' | 'direct' | 'group'>('all');
  const [messages, setMessages] = useState<ChatMessageRecord[]>([]);
  const [readStates, setReadStates] = useState<Record<string, ChatReadStateRecord>>({});
  const [msgLoading, setMsgLoading] = useState(false);
  const [msgError, setMsgError] = useState<string | null>(null);
  const [msgSearchOpen, setMsgSearchOpen] = useState(false);
  const [msgSearch, setMsgSearch] = useState('');
  const [infoOpen, setInfoOpen] = useState(true);
  const [draftText, setDraftText] = useState('');
  const [sending, setSending] = useState(false);
  const [uploadPct, setUploadPct] = useState<number | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [addMemberOpen, setAddMemberOpen] = useState(false);
  const [addMemberSearch, setAddMemberSearch] = useState('');
  const [addingMember, setAddingMember] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const activeConv = useMemo(
    () => conversations.find((c) => c.id === activeConvId) ?? null,
    [conversations, activeConvId]
  );

  // Subscribe to messages for active conversation
  useEffect(() => {
    if (!activeConvId) {
      setMessages([]);
      setReadStates({});
      setMsgError(null);
      return undefined;
    }
    setMsgLoading(true);
    setMsgError(null);
    const unsubMsgs = subscribeConversationMessages(
      activeConvId,
      (list) => {
        setMessages(list);
        setMsgLoading(false);
      },
      (err) => {
        setMsgError(err);
        setMsgLoading(false);
      }
    );
    const unsubRead = subscribeReadStates(activeConvId, setReadStates);
    return () => {
      unsubMsgs();
      unsubRead();
    };
  }, [activeConvId]);

  // Mark messages read when conversation opens or receives new messages
  useEffect(() => {
    if (!activeConvId || messages.length === 0) return;
    const hasUnread = messages.some(
      (m) => m.senderUid !== me.uid && !m.readByUids.includes(me.uid) && !m.isDeleted
    );
    if (hasUnread) {
      void markConversationRead(activeConvId, me.uid, messages, myPrivate.showReadReceipts);
    }
  }, [activeConvId, me.uid, messages, myPrivate.showReadReceipts]);

  // Auto-scroll to bottom when new messages arrive (unless searching)
  useEffect(() => {
    if (!msgSearch) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages.length, activeConvId, msgSearch]);

  const getConvDisplayInfo = (conv: ConversationRecord) => {
    if (conv.type === 'group') {
      return {
        title: conv.name || 'Group Conversation',
        subtitle: `${conv.memberUids.length} members`,
        otherUser: null as ChatUserPublic | null,
      };
    }
    const otherUid = conv.memberUids.find((u) => u !== me.uid) ?? me.uid;
    const other = usersMap.get(otherUid) ?? null;
    return {
      title: other?.displayName || 'WBC Member',
      subtitle: other
        ? `${getAvailabilityLabel(other.availability)}${
            other.lastSeenAt ? ` · ${formatRelativeTime(other.lastSeenAt)}` : ''
          }`
        : 'Direct conversation',
      otherUser: other,
    };
  };

  const filteredConversations = useMemo(() => {
    const q = listSearch.trim().toLowerCase();
    return conversations.filter((c) => {
      if (listFilter !== 'all' && c.type !== listFilter) return false;
      if (!q) return true;
      const info = getConvDisplayInfo(c);
      return (
        info.title.toLowerCase().includes(q) ||
        c.lastMessageText.toLowerCase().includes(q)
      );
    });
  }, [conversations, listSearch, listFilter, usersMap, me.uid]);

  const displayedMessages = useMemo(() => {
    const q = msgSearch.trim().toLowerCase();
    if (!q) return messages;
    return messages.filter(
      (m) =>
        m.text.toLowerCase().includes(q) ||
        m.fileName.toLowerCase().includes(q) ||
        m.senderName.toLowerCase().includes(q)
    );
  }, [messages, msgSearch]);

  const activeConvFiles = useMemo(
    () =>
      activeConvId
        ? allFiles.filter((f) => f.conversationId === activeConvId)
        : [],
    [allFiles, activeConvId]
  );

  const canManageGroup =
    activeConv?.type === 'group' &&
    (activeConv.adminUids.includes(me.uid) || isAdmin);

  const availableMembersToAdd = useMemo(() => {
    if (!activeConv) return [];
    const q = addMemberSearch.trim().toLowerCase();
    return allUsers.filter((u) => {
      if (activeConv.memberUids.includes(u.uid)) return false;
      if (u.status === 'suspended') return false;
      if (!q) return true;
      return (
        u.displayName.toLowerCase().includes(q) ||
        u.country.toLowerCase().includes(q) ||
        u.companyName.toLowerCase().includes(q)
      );
    });
  }, [allUsers, activeConv, addMemberSearch]);

  const handleSendText = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!activeConv || !draftText.trim() || sending) return;
    setSending(true);
    setActionError(null);
    const text = draftText;
    setDraftText('');
    try {
      await sendTextMessage(activeConv, me, text);
    } catch (err) {
      setDraftText(text);
      setActionError(err instanceof Error ? err.message : 'Message could not be sent.');
    } finally {
      setSending(false);
    }
  };

  const handleFilePicked = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !activeConv) return;
    setActionError(null);
    setUploadPct(5);
    try {
      await uploadAndSendChatFile(activeConv, me, file, draftText, (pct) => setUploadPct(pct));
      setDraftText('');
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'File upload failed.');
    } finally {
      window.setTimeout(() => setUploadPct(null), 500);
    }
  };

  const handleDownload = async (file: { id: string; fileName: string; mimeType: string }) => {
    setDownloadingId(file.id);
    setActionError(null);
    try {
      await triggerChatFileDownload(file);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'File download failed.');
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDeleteMessage = async (msgId: string) => {
    if (!activeConv) return;
    try {
      await softDeleteMessage(activeConv.id, msgId);
    } catch {
      setActionError('Unable to delete message.');
    }
  };

  const handleAddMember = async (targetUid: string) => {
    if (!activeConv || addingMember) return;
    setAddingMember(true);
    setActionError(null);
    try {
      await addParticipantsToGroup(activeConv, me, [targetUid]);
      setAddMemberSearch('');
    } catch {
      setActionError('Could not add member to group.');
    } finally {
      setAddingMember(false);
    }
  };

  const activeInfo = activeConv ? getConvDisplayInfo(activeConv) : null;

  return (
    <div className="flex flex-1 min-h-0 h-full bg-slate-100 overflow-hidden">
      {/* LEFT COLUMN: Conversations List */}
      <aside
        className={`w-full md:w-80 lg:w-[320px] xl:w-[350px] shrink-0 bg-white border-r border-slate-200 flex flex-col min-h-0 ${
          activeConvId ? 'hidden md:flex' : 'flex'
        }`}
      >
        <div className="p-3.5 border-b border-slate-200 bg-[#071529] text-white space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold tracking-wide text-[#fccd6f]">
              Conversations
            </h2>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onStartNewChatTab}
                title="Start New Direct Chat"
                className="px-2 py-1 text-[11px] font-semibold rounded bg-white/10 hover:bg-[#c59b38] hover:text-[#050f1e] transition-colors cursor-pointer"
              >
                + Chat
              </button>
              <button
                type="button"
                onClick={onStartNewGroupTab}
                title="Create New Group"
                className="px-2 py-1 text-[11px] font-semibold rounded bg-[#c59b38]/25 text-[#fccd6f] hover:bg-[#c59b38] hover:text-[#050f1e] transition-colors cursor-pointer"
              >
                + Group
              </button>
            </div>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={listSearch}
              onChange={(e) => setListSearch(e.target.value)}
              placeholder="Search chats or messages..."
              className="w-full pl-9 pr-3 py-1.5 rounded-md bg-white/10 text-xs text-white placeholder:text-slate-400 border border-white/15 focus:outline-none focus:border-[#fccd6f]"
            />
          </div>

          <div className="flex items-center gap-1.5">
            {(['all', 'direct', 'group'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setListFilter(tab)}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold capitalize transition-colors cursor-pointer ${
                  listFilter === tab
                    ? 'bg-[#c59b38] text-[#050f1e]'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {tab === 'all' ? 'All' : tab === 'direct' ? 'Direct' : 'Groups'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
          {filteredConversations.length === 0 ? (
            <div className="p-8 text-center space-y-3">
              <p className="text-sm font-semibold text-slate-700">No conversations yet</p>
              <p className="text-xs text-slate-500">
                Browse the member directory to start a text chat or create a business group.
              </p>
              <button
                type="button"
                onClick={onStartNewChatTab}
                className="px-4 py-2 rounded-md bg-[#0a1b34] text-[#fccd6f] text-xs font-semibold hover:bg-[#10294d] cursor-pointer"
              >
                Browse Contacts
              </button>
            </div>
          ) : (
            filteredConversations.map((conv) => {
              const info = getConvDisplayInfo(conv);
              const isSelected = conv.id === activeConvId;
              const myReadMs = readStates[me.uid]?.lastReadAt?.toMillis() ?? 0;
              const isUnread =
                !isSelected &&
                conv.lastMessageSenderUid !== me.uid &&
                (conv.lastMessageAt?.toMillis() ?? 0) > myReadMs &&
                conv.id !== activeConvId;
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => onSelectConv(conv.id)}
                  className={`w-full text-left px-3.5 py-3 flex items-center gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#0a1b34]/10 border-l-4 border-[#c59b38]'
                      : 'hover:bg-slate-50 border-l-4 border-transparent'
                  }`}
                >
                  {conv.type === 'group' ? (
                    <div className="w-10 h-10 rounded-full bg-[#0a1b34] text-[#fccd6f] border border-[#c59b38]/40 flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                  ) : (
                    <UserAvatar user={info.otherUser} name={info.title} showStatus />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#0a1b34] truncate">
                        {info.title}
                      </span>
                      <span className="text-[10px] text-slate-400 shrink-0">
                        {formatRelativeTime(conv.lastMessageAt)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <p className="text-xs text-slate-500 truncate">
                        {conv.lastMessageText || 'No messages yet'}
                      </p>
                      {isUnread && (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#c59b38] shrink-0" />
                      )}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* CENTER COLUMN: Active Conversation Thread */}
      <section
        className={`flex-1 flex flex-col min-w-0 min-h-0 bg-[#eef2f6] ${
          !activeConvId ? 'hidden md:flex' : 'flex'
        }`}
      >
        {!activeConv || !activeInfo ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-[#0a1b34] text-[#fccd6f] flex items-center justify-center shadow-lg mb-4">
              <Send className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-[#0a1b34]">
              WBC International Chat
            </h3>
            <p className="text-sm text-slate-600 mt-1 max-w-md">
              Connect Globally. Collaborate Instantly. Select a conversation or start a new text chat or group with verified WBC members.
            </p>
            <p className="text-xs text-slate-500 mt-3 max-w-sm">
              Text messaging and approved document/image sharing only (PDF, Office Docs, Images up to 700 KB on free tier).
            </p>
          </div>
        ) : (
          <>
            {/* Conversation Header */}
            <header className="h-16 px-3 sm:px-4 bg-white border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => onSelectConv(null)}
                  className="md:hidden p-1.5 rounded-md text-slate-600 hover:bg-slate-100 cursor-pointer"
                  aria-label="Back to conversations"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                {activeConv.type === 'group' ? (
                  <div className="w-10 h-10 rounded-full bg-[#0a1b34] text-[#fccd6f] flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                ) : (
                  <UserAvatar user={activeInfo.otherUser} name={activeInfo.title} showStatus />
                )}
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#0a1b34] truncate">
                    {activeInfo.title}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">
                    {activeInfo.subtitle}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setMsgSearchOpen((v) => !v);
                    setMsgSearch('');
                  }}
                  title="Search messages"
                  className={`p-2 rounded-md transition-colors cursor-pointer ${
                    msgSearchOpen
                      ? 'bg-[#0a1b34] text-[#fccd6f]'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Search className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setInfoOpen((v) => !v)}
                  title="Toggle conversation details"
                  className={`p-2 rounded-md transition-colors cursor-pointer ${
                    infoOpen
                      ? 'bg-[#0a1b34] text-[#fccd6f]'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Info className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Message Search Bar */}
            {msgSearchOpen && (
              <div className="px-4 py-2 bg-white border-b border-slate-200 flex items-center gap-2">
                <Search className="w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={msgSearch}
                  onChange={(e) => setMsgSearch(e.target.value)}
                  placeholder="Search within this conversation..."
                  autoFocus
                  className="flex-1 text-xs focus:outline-none text-slate-800"
                />
                {msgSearch && (
                  <span className="text-[11px] text-slate-500">
                    {displayedMessages.length} found
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setMsgSearch('');
                    setMsgSearchOpen(false);
                  }}
                  className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Error Banner */}
            {(msgError || actionError) && (
              <div className="px-4 py-2 bg-rose-50 border-b border-rose-200 text-xs text-rose-700 flex items-center justify-between gap-2">
                <span>{msgError || actionError}</span>
                <button
                  type="button"
                  onClick={() => {
                    setMsgError(null);
                    setActionError(null);
                  }}
                  className="p-0.5 hover:bg-rose-100 rounded cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Messages Feed */}
            <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-4 space-y-3">
              {msgLoading ? (
                <div className="flex items-center justify-center py-12 text-slate-500 text-sm gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Loading messages...</span>
                </div>
              ) : displayedMessages.length === 0 ? (
                <div className="text-center py-12">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-white text-slate-500 text-xs shadow-sm border border-slate-200">
                    {msgSearch
                      ? 'No matching messages found.'
                      : 'Send your first text message or share an approved file.'}
                  </span>
                </div>
              ) : (
                displayedMessages.map((msg) => {
                  const isMine = msg.senderUid === me.uid;
                  const readByOther = msg.readByUids.some((u) => u !== msg.senderUid);
                  const isFile = msg.type === 'file' && !msg.isDeleted;
                  const canPreview =
                    isFile &&
                    (isPreviewableImage(msg.fileMime) || isPreviewablePdf(msg.fileMime));

                  return (
                    <div
                      key={msg.id}
                      className={`group flex ${isMine ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] sm:max-w-[72%] rounded-xl px-3.5 py-2.5 shadow-sm relative ${
                          isMine
                            ? 'bg-[#0a1b34] text-white rounded-br-sm'
                            : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'
                        }`}
                      >
                        {!isMine && activeConv.type === 'group' && (
                          <div className="text-[11px] font-bold text-[#9f791e] mb-0.5">
                            {msg.senderName}
                          </div>
                        )}

                        {msg.isDeleted ? (
                          <p className="text-xs italic opacity-65">
                            This message was removed.
                          </p>
                        ) : (
                          <>
                            {isFile && (
                              <div
                                className={`mb-2 p-2.5 rounded-lg border flex items-center gap-2.5 ${
                                  isMine
                                    ? 'bg-white/10 border-white/15'
                                    : 'bg-slate-50 border-slate-200'
                                }`}
                              >
                                <div className="w-9 h-9 rounded-md bg-white flex items-center justify-center shrink-0">
                                  <FileTypeBadgeIcon
                                    mimeType={msg.fileMime}
                                    ext={msg.fileName.split('.').pop() || ''}
                                  />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div
                                    className={`text-xs font-semibold truncate ${
                                      isMine ? 'text-white' : 'text-[#0a1b34]'
                                    }`}
                                  >
                                    {msg.fileName}
                                  </div>
                                  <div
                                    className={`text-[10px] ${
                                      isMine ? 'text-slate-300' : 'text-slate-500'
                                    }`}
                                  >
                                    {getFileCategoryLabel(
                                      msg.fileMime,
                                      msg.fileName.split('.').pop() || ''
                                    )}{' '}
                                    · {formatFileSize(msg.fileSize)}
                                  </div>
                                </div>
                                <div className="flex items-center gap-1 shrink-0">
                                  {canPreview && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onPreviewFile({
                                          id: msg.fileId,
                                          fileName: msg.fileName,
                                          mimeType: msg.fileMime,
                                          sizeBytes: msg.fileSize,
                                        })
                                      }
                                      title="Preview file"
                                      className={`p-1.5 rounded cursor-pointer ${
                                        isMine
                                          ? 'hover:bg-white/15 text-[#fccd6f]'
                                          : 'hover:bg-slate-200 text-[#0a1b34]'
                                      }`}
                                    >
                                      <Eye className="w-4 h-4" />
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    disabled={downloadingId === msg.fileId}
                                    onClick={() =>
                                      void handleDownload({
                                        id: msg.fileId,
                                        fileName: msg.fileName,
                                        mimeType: msg.fileMime,
                                      })
                                    }
                                    title="Download file"
                                    className={`p-1.5 rounded cursor-pointer ${
                                      isMine
                                        ? 'hover:bg-white/15 text-[#fccd6f]'
                                        : 'hover:bg-slate-200 text-[#0a1b34]'
                                    }`}
                                  >
                                    {downloadingId === msg.fileId ? (
                                      <Loader2 className="w-4 h-4 animate-spin" />
                                    ) : (
                                      <Download className="w-4 h-4" />
                                    )}
                                  </button>
                                </div>
                              </div>
                            )}

                            {msg.text && (
                              <p className="text-sm whitespace-pre-wrap break-words leading-relaxed">
                                {msg.text}
                              </p>
                            )}
                          </>
                        )}

                        <div
                          className={`mt-1 flex items-center justify-end gap-1.5 text-[10px] ${
                            isMine ? 'text-slate-300' : 'text-slate-400'
                          }`}
                        >
                          <span>{formatRelativeTime(msg.createdAt)}</span>
                          {isMine && !msg.isDeleted && (
                            <span title={readByOther ? 'Read' : msg.status === 'delivered' ? 'Delivered' : 'Sent'}>
                              {readByOther ? (
                                <CheckCheck className="w-3.5 h-3.5 text-[#fccd6f]" />
                              ) : msg.status === 'delivered' ? (
                                <CheckCheck className="w-3.5 h-3.5 text-slate-300" />
                              ) : (
                                <Check className="w-3.5 h-3.5 text-slate-300" />
                              )}
                            </span>
                          )}
                          {!msg.isDeleted && (isMine || isAdmin) && (
                            <button
                              type="button"
                              onClick={() => void handleDeleteMessage(msg.id)}
                              title="Delete message"
                              className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-rose-400 cursor-pointer ml-1"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                          {!msg.isDeleted && !isMine && (
                            <button
                              type="button"
                              onClick={() =>
                                onOpenReport(
                                  isFile ? 'file' : 'message',
                                  isFile ? msg.fileId : msg.id,
                                  activeConv.id,
                                  `${msg.senderName}'s ${isFile ? 'file' : 'message'}`
                                )
                              }
                              title="Report content"
                              className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-rose-500 cursor-pointer ml-1"
                            >
                              <Flag className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Upload Progress Bar */}
            {uploadPct !== null && (
              <div className="px-4 py-2 bg-[#0a1b34] text-white text-xs flex items-center gap-3">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#fccd6f]" />
                <span>Uploading file ({uploadPct}%)...</span>
                <div className="flex-1 h-1.5 rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full bg-[#fccd6f] transition-all"
                    style={{ width: `${uploadPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Message Input Bar (Text + File Attachment ONLY — NO voice/video/call controls) */}
            <form
              onSubmit={handleSendText}
              className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept={FILE_INPUT_ACCEPT}
                onChange={handleFilePicked}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploadPct !== null}
                onClick={() => fileInputRef.current?.click()}
                title="Attach file (PDF, Word, Excel, PowerPoint, Image · max 700 KB free tier)"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 hover:bg-[#fccd6f]/25 text-[#0a1b34] border border-slate-200 transition-colors cursor-pointer shrink-0"
              >
                <Paperclip className="w-5 h-5" />
              </button>
              <input
                type="text"
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                placeholder="Type a message or attach an approved file..."
                className="flex-1 px-4 py-2.5 rounded-full bg-slate-100 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:bg-white focus:border-[#c59b38]"
              />
              <button
                type="submit"
                disabled={!draftText.trim() || sending}
                title="Send message"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-[#0a1b34] hover:bg-[#132c52] disabled:opacity-40 text-[#fccd6f] transition-colors cursor-pointer shrink-0"
              >
                {sending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </form>
          </>
        )}
      </section>

      {/* RIGHT COLUMN: Contact / Group Info Panel (Desktop) */}
      {activeConv && activeInfo && infoOpen && (
        <aside className="hidden lg:flex w-72 xl:w-80 shrink-0 bg-white border-l border-slate-200 flex-col min-h-0 overflow-y-auto">
          <div className="p-5 border-b border-slate-200 flex flex-col items-center text-center">
            {activeConv.type === 'group' ? (
              <div className="w-16 h-16 rounded-full bg-[#0a1b34] text-[#fccd6f] border border-[#c59b38]/50 flex items-center justify-center mb-3">
                <Users className="w-8 h-8" />
              </div>
            ) : (
              <div className="mb-3">
                <UserAvatar
                  user={activeInfo.otherUser}
                  name={activeInfo.title}
                  size="xl"
                  showStatus
                />
              </div>
            )}
            <h3 className="text-base font-bold text-[#0a1b34]">{activeInfo.title}</h3>
            {activeConv.type === 'direct' && activeInfo.otherUser ? (
              <div className="mt-1 space-y-1 text-xs text-slate-600">
                <p className="font-medium text-[#9f791e]">
                  {activeInfo.otherUser.designation || 'WBC Member'}
                </p>
                {activeInfo.otherUser.companyName && (
                  <p>{activeInfo.otherUser.companyName}</p>
                )}
                {activeInfo.otherUser.country && (
                  <p className="text-slate-500">{activeInfo.otherUser.country}</p>
                )}
                <p className="pt-2 text-slate-500 italic">
                  {activeInfo.otherUser.about || 'Available on WBC International Chat.'}
                </p>
              </div>
            ) : (
              <div className="mt-1 space-y-1 text-xs text-slate-600">
                <p>{activeConv.memberUids.length} Members</p>
                {activeConv.description && (
                  <p className="text-slate-500">{activeConv.description}</p>
                )}
              </div>
            )}
          </div>

          {/* Group Members */}
          {activeConv.type === 'group' && (
            <div className="p-4 border-b border-slate-200 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Members ({activeConv.memberUids.length})
                </h4>
                {canManageGroup && (
                  <button
                    type="button"
                    onClick={() => setAddMemberOpen((v) => !v)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9f791e] hover:text-[#0a1b34] cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    Add
                  </button>
                )}
              </div>

              {addMemberOpen && canManageGroup && (
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                  <input
                    type="text"
                    value={addMemberSearch}
                    onChange={(e) => setAddMemberSearch(e.target.value)}
                    placeholder="Search member to add..."
                    className="w-full px-2.5 py-1.5 rounded bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#c59b38]"
                  />
                  <div className="max-h-36 overflow-y-auto space-y-1">
                    {availableMembersToAdd.length === 0 ? (
                      <p className="text-[11px] text-slate-400 text-center py-2">
                        No other members found.
                      </p>
                    ) : (
                      availableMembersToAdd.slice(0, 12).map((u) => (
                        <button
                          key={u.uid}
                          type="button"
                          disabled={addingMember}
                          onClick={() => void handleAddMember(u.uid)}
                          className="w-full flex items-center justify-between gap-2 p-1.5 rounded hover:bg-white text-left text-xs cursor-pointer"
                        >
                          <span className="truncate font-medium text-[#0a1b34]">
                            {u.displayName}
                          </span>
                          <span className="text-[10px] font-semibold text-[#9f791e]">
                            + Add
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}

              <div className="space-y-2 max-h-48 overflow-y-auto">
                {activeConv.memberUids.map((uid) => {
                  const u = usersMap.get(uid);
                  const isGrpAdmin = activeConv.adminUids.includes(uid);
                  return (
                    <div key={uid} className="flex items-center gap-2.5">
                      <UserAvatar user={u} name={u?.displayName || 'Member'} size="sm" showStatus />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold text-[#0a1b34] truncate">
                          {u?.displayName || 'WBC Member'}
                          {uid === me.uid ? ' (You)' : ''}
                        </div>
                        <div className="text-[10px] text-slate-500 truncate">
                          {isGrpAdmin ? 'Group Admin' : u?.designation || 'Member'}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Shared Files in Conversation */}
          <div className="p-4 border-b border-slate-200 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Shared Files ({activeConvFiles.length})
            </h4>
            {activeConvFiles.length === 0 ? (
              <p className="text-xs text-slate-400">No files shared here yet.</p>
            ) : (
              <div className="space-y-2 max-h-52 overflow-y-auto">
                {activeConvFiles.slice(0, 12).map((f) => (
                  <div
                    key={f.id}
                    className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200"
                  >
                    <FileTypeBadgeIcon mimeType={f.mimeType} ext={f.ext} className="w-4 h-4 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-[#0a1b34] truncate">
                        {f.fileName}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {formatFileSize(f.sizeBytes)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDownload(f)}
                      title="Download"
                      className="p-1 text-[#0a1b34] hover:text-[#9f791e] cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Safety & Report */}
          <div className="p-4 mt-auto">
            <button
              type="button"
              onClick={() =>
                onOpenReport(
                  activeConv.type === 'group' ? 'group' : 'user',
                  activeConv.type === 'group'
                    ? activeConv.id
                    : activeInfo.otherUser?.uid || activeConv.id,
                  activeConv.id,
                  activeInfo.title
                )
              }
              className="w-full py-2 px-3 rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Flag className="w-3.5 h-3.5" />
              <span>
                Report {activeConv.type === 'group' ? 'Group' : 'Account'}
              </span>
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}
