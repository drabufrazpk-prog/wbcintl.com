import { useMemo, useState } from 'react';
import {
  Building2,
  Globe,
  Loader2,
  MessageSquare,
  Plus,
  Search,
  Users,
  X,
} from 'lucide-react';
import { GLOBAL_COUNTRY_NAMES } from '../../data/globalNetwork';
import { createGroupConversation, startOrOpenDirectChat } from '../../data/chatStore';
import {
  formatRelativeTime,
  type ChatUserPublic,
  type ConversationRecord,
} from '../../data/chatTypes';
import { getAvailabilityLabel, UserAvatar } from './ChatUiHelpers';

interface ChatContactsPanelProps {
  me: ChatUserPublic;
  allUsers: ChatUserPublic[];
  onOpenConversation: (convId: string) => void;
}

export function ChatContactsPanel({
  me,
  allUsers,
  onOpenConversation,
}: ChatContactsPanelProps) {
  const [search, setSearch] = useState('');
  const [countryFilter, setCountryFilter] = useState('All');
  const [openingUid, setOpeningUid] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const directory = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allUsers.filter((u) => {
      if (u.uid === me.uid) return false;
      if (u.status === 'suspended') return false;
      if (countryFilter !== 'All' && u.country !== countryFilter) return false;
      if (!q) return true;
      return (
        u.displayName.toLowerCase().includes(q) ||
        u.companyName.toLowerCase().includes(q) ||
        u.designation.toLowerCase().includes(q) ||
        u.country.toLowerCase().includes(q)
      );
    });
  }, [allUsers, me.uid, search, countryFilter]);

  const handleStartChat = async (otherUid: string) => {
    setOpeningUid(otherUid);
    setError(null);
    try {
      const convId = await startOrOpenDirectChat(me.uid, otherUid);
      onOpenConversation(convId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to start conversation.');
    } finally {
      setOpeningUid(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0a1b34]">
            WBC Member Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Search registered WBC International Chat members and start a direct text conversation.
          </p>
        </div>
        <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#0a1b34] text-[#fccd6f] self-start">
          {directory.length} Members Available
        </span>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, company, designation, or country..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#c59b38]"
          />
        </div>
        <select
          value={countryFilter}
          onChange={(e) => setCountryFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white text-slate-800 focus:outline-none focus:border-[#c59b38] sm:w-56"
        >
          <option value="All">All Countries</option>
          {GLOBAL_COUNTRY_NAMES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
          {error}
        </div>
      )}

      {directory.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-2">
          <p className="text-sm font-semibold text-[#0a1b34]">No matching members found</p>
          <p className="text-xs text-slate-500">
            Invite colleagues to sign in to WBC International Chat to connect directly.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {directory.map((user) => (
            <div
              key={user.uid}
              className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:border-[#c59b38] transition-colors flex flex-col gap-3"
            >
              <div className="flex items-start gap-3">
                <UserAvatar user={user} size="lg" showStatus />
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-[#0a1b34] truncate">
                    {user.displayName}
                  </h3>
                  <p className="text-xs font-medium text-[#9f791e] truncate">
                    {user.designation || 'WBC Member'}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {getAvailabilityLabel(user.availability)}
                    {user.lastSeenAt ? ` · ${formatRelativeTime(user.lastSeenAt)}` : ''}
                  </p>
                </div>
              </div>

              <div className="space-y-1 text-xs text-slate-600">
                {user.companyName && (
                  <div className="flex items-center gap-1.5 truncate">
                    <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{user.companyName}</span>
                  </div>
                )}
                {user.country && (
                  <div className="flex items-center gap-1.5 truncate">
                    <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{user.country}</span>
                  </div>
                )}
                {user.about && (
                  <p className="text-[11px] text-slate-500 line-clamp-2 pt-1">
                    {user.about}
                  </p>
                )}
              </div>

              <button
                type="button"
                disabled={openingUid === user.uid}
                onClick={() => void handleStartChat(user.uid)}
                className="mt-auto w-full py-2 rounded-lg bg-[#0a1b34] hover:bg-[#132c52] text-[#fccd6f] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {openingUid === user.uid ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <MessageSquare className="w-3.5 h-3.5" />
                )}
                <span>Start Chat</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface ChatGroupsPanelProps {
  me: ChatUserPublic;
  allUsers: ChatUserPublic[];
  usersMap: Map<string, ChatUserPublic>;
  conversations: ConversationRecord[];
  onOpenConversation: (convId: string) => void;
}

export function ChatGroupsPanel({
  me,
  allUsers,
  usersMap,
  conversations,
  onOpenConversation,
}: ChatGroupsPanelProps) {
  const [showCreate, setShowCreate] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [groupDesc, setGroupDesc] = useState('');
  const [memberSearch, setMemberSearch] = useState('');
  const [selectedUids, setSelectedUids] = useState<string[]>([]);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const groups = useMemo(
    () => conversations.filter((c) => c.type === 'group'),
    [conversations]
  );

  const candidateUsers = useMemo(() => {
    const q = memberSearch.trim().toLowerCase();
    return allUsers.filter((u) => {
      if (u.uid === me.uid || u.status === 'suspended') return false;
      if (!q) return true;
      return (
        u.displayName.toLowerCase().includes(q) ||
        u.country.toLowerCase().includes(q) ||
        u.companyName.toLowerCase().includes(q)
      );
    });
  }, [allUsers, me.uid, memberSearch]);

  const toggleMember = (uid: string) => {
    setSelectedUids((prev) =>
      prev.includes(uid) ? prev.filter((id) => id !== uid) : [...prev, uid]
    );
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCreating(true);
    try {
      const convId = await createGroupConversation(me, groupName, groupDesc, selectedUids);
      setGroupName('');
      setGroupDesc('');
      setSelectedUids([]);
      setShowCreate(false);
      onOpenConversation(convId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create group.');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0a1b34]">
            Business Groups
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Create and manage text-based collaboration groups for trade chapters, teams, and committees.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreate((v) => !v)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-bold cursor-pointer self-start"
        >
          {showCreate ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          <span>{showCreate ? 'Close Form' : 'Create Group'}</span>
        </button>
      </div>

      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="bg-white rounded-xl border border-[#c59b38]/60 shadow-sm p-5 space-y-4"
        >
          <h2 className="text-base font-bold text-[#0a1b34]">New Text Group</h2>
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
              {error}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Group Name *
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={120}
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                placeholder="e.g., Pakistan–UAE Trade Desk"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#c59b38]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Description
              </label>
              <input
                type="text"
                maxLength={300}
                value={groupDesc}
                onChange={(e) => setGroupDesc(e.target.value)}
                placeholder="Purpose of this group..."
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#c59b38]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-semibold text-slate-700">
                Add Members ({selectedUids.length} selected)
              </label>
              <input
                type="text"
                value={memberSearch}
                onChange={(e) => setMemberSearch(e.target.value)}
                placeholder="Filter members..."
                className="px-3 py-1 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#c59b38]"
              />
            </div>
            <div className="max-h-48 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200">
              {candidateUsers.length === 0 ? (
                <p className="text-xs text-slate-400 col-span-full text-center py-4">
                  No other registered members available yet.
                </p>
              ) : (
                candidateUsers.map((u) => {
                  const checked = selectedUids.includes(u.uid);
                  return (
                    <button
                      key={u.uid}
                      type="button"
                      onClick={() => toggleMember(u.uid)}
                      className={`flex items-center gap-2 p-2 rounded-lg border text-left transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#0a1b34] text-white border-[#0a1b34]'
                          : 'bg-white text-slate-800 border-slate-200 hover:border-[#c59b38]'
                      }`}
                    >
                      <UserAvatar user={u} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold truncate">{u.displayName}</div>
                        <div
                          className={`text-[10px] truncate ${
                            checked ? 'text-[#fccd6f]' : 'text-slate-500'
                          }`}
                        >
                          {u.country || u.designation || 'Member'}
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creating || selectedUids.length === 0 || groupName.trim().length < 2}
              className="px-5 py-2 rounded-lg bg-[#0a1b34] hover:bg-[#132c52] disabled:opacity-40 text-[#fccd6f] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {creating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Create Group</span>
            </button>
          </div>
        </form>
      )}

      {groups.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-2">
          <Users className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="text-sm font-semibold text-[#0a1b34]">No groups yet</p>
          <p className="text-xs text-slate-500">
            Click &ldquo;Create Group&rdquo; above to launch a text-based group conversation.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groups.map((grp) => (
            <div
              key={grp.id}
              className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:border-[#c59b38] transition-colors flex flex-col gap-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-full bg-[#0a1b34] text-[#fccd6f] flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-[#0a1b34] truncate">{grp.name}</h3>
                  <p className="text-[11px] text-slate-500">
                    {grp.memberUids.length} members · Updated {formatRelativeTime(grp.lastMessageAt)}
                  </p>
                </div>
              </div>
              {grp.description && (
                <p className="text-xs text-slate-600 line-clamp-2">{grp.description}</p>
              )}
              <div className="flex flex-wrap gap-1.5">
                {grp.memberUids.slice(0, 4).map((uid) => (
                  <span
                    key={uid}
                    className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-medium text-slate-700"
                  >
                    {usersMap.get(uid)?.displayName || 'Member'}
                  </span>
                ))}
                {grp.memberUids.length > 4 && (
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-medium text-slate-500">
                    +{grp.memberUids.length - 4} more
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => onOpenConversation(grp.id)}
                className="mt-auto w-full py-2 rounded-lg bg-[#0a1b34] hover:bg-[#132c52] text-[#fccd6f] text-xs font-semibold cursor-pointer"
              >
                Open Group Chat
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
