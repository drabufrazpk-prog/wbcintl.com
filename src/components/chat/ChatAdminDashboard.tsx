import { useEffect, useMemo, useState } from 'react';
import {
  Ban,
  CheckCircle2,
  FileWarning,
  Loader2,
  RefreshCw,
  Search,
  Shield,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  adminGrantAdminAccess,
  adminListAllChatUsers,
  adminListAuthorizedAdmins,
  adminListReports,
  adminRevokeAdminAccess,
  adminSetUserStatus,
  adminUpdateReportStatus,
  fetchChatPlatformStats,
  softDeleteChatFile,
  softDeleteMessage,
} from '../../data/chatStore';
import {
  formatFullDateTime,
  type AdminRegistryRecord,
  type ChatPlatformStats,
  type ChatReportRecord,
  type ChatUserPublic,
  type ReportStatus,
} from '../../data/chatTypes';
import { UserAvatar } from './ChatUiHelpers';

interface ChatAdminDashboardProps {
  me: ChatUserPublic;
  isBootstrappedAdmin: boolean;
}

export function ChatAdminDashboard({
  me,
  isBootstrappedAdmin,
}: ChatAdminDashboardProps) {
  const [subTab, setSubTab] = useState<'overview' | 'users' | 'reports' | 'admins'>('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<ChatPlatformStats | null>(null);
  const [users, setUsers] = useState<ChatUserPublic[]>([]);
  const [reports, setReports] = useState<ChatReportRecord[]>([]);
  const [admins, setAdmins] = useState<AdminRegistryRecord[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [reportNotes, setReportNotes] = useState<Record<string, string>>({});

  const loadAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const [s, u, r, a] = await Promise.all([
        fetchChatPlatformStats(),
        adminListAllChatUsers(),
        adminListReports(),
        adminListAuthorizedAdmins(),
      ]);
      setStats(s);
      setUsers(u);
      setReports(r);
      setAdmins(a);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load admin dashboard data. Ensure you are signed in with a verified administrator account.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadAll();
  }, []);

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.displayName.toLowerCase().includes(q) ||
        u.uid.toLowerCase().includes(q) ||
        u.country.toLowerCase().includes(q) ||
        u.companyName.toLowerCase().includes(q)
    );
  }, [users, userSearch]);

  const handleToggleUserStatus = async (target: ChatUserPublic) => {
    const next = target.status === 'active' ? 'suspended' : 'active';
    setBusyId(target.uid);
    setError(null);
    try {
      await adminSetUserStatus(target.uid, next);
      await loadAll();
    } catch {
      setError(`Could not update status for ${target.displayName}.`);
    } finally {
      setBusyId(null);
    }
  };

  const handleUpdateReport = async (report: ChatReportRecord, status: ReportStatus) => {
    setBusyId(report.id);
    setError(null);
    try {
      await adminUpdateReportStatus(
        report.id,
        status,
        reportNotes[report.id] ?? report.adminNote
      );
      await loadAll();
    } catch {
      setError('Could not update report status.');
    } finally {
      setBusyId(null);
    }
  };

  const handleRemoveReportedContent = async (report: ChatReportRecord) => {
    setBusyId(report.id);
    setError(null);
    try {
      if (report.targetType === 'message' && report.conversationId) {
        await softDeleteMessage(report.conversationId, report.targetId);
      } else if (report.targetType === 'file') {
        await softDeleteChatFile(report.targetId);
      } else if (report.targetType === 'user') {
        await adminSetUserStatus(report.targetId, 'suspended');
      }
      await adminUpdateReportStatus(
        report.id,
        'resolved',
        reportNotes[report.id] || 'Content/account action taken by admin.'
      );
      await loadAll();
    } catch {
      setError('Action failed. Check permissions or item status.');
    } finally {
      setBusyId(null);
    }
  };

  const handleGrantAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminUid.trim()) return;
    setBusyId('grant-admin');
    setError(null);
    try {
      await adminGrantAdminAccess(newAdminUid.trim(), newAdminName.trim() || 'WBC Admin', me.uid);
      setNewAdminUid('');
      setNewAdminName('');
      await loadAll();
    } catch {
      setError('Only primary bootstrapped administrators can grant admin access.');
    } finally {
      setBusyId(null);
    }
  };

  const handleRevokeAdmin = async (uid: string) => {
    setBusyId(uid);
    setError(null);
    try {
      await adminRevokeAdminAccess(uid);
      await loadAll();
    } catch {
      setError('Could not revoke administrator access.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-5">
      <div className="bg-[#071529] text-white rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-[#c59b38]/20 border border-[#fccd6f]/40 flex items-center justify-center text-[#fccd6f]">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-[#fccd6f]">
              WBC Chat Admin Dashboard
            </h1>
            <p className="text-xs text-slate-300">
              Secure moderation console protected by server-verified Firebase rules.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void loadAll()}
          disabled={loading}
          className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 self-start cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['overview', 'Overview Stats'],
            ['users', `Users (${users.length})`],
            ['reports', `Reports (${reports.filter((r) => r.status === 'open').length} open)`],
            ['admins', `Administrators (${admins.length})`],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSubTab(key)}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              subTab === key
                ? 'bg-[#0a1b34] text-[#fccd6f]'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-[#c59b38]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
          {error}
        </div>
      )}

      {loading && !stats ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 flex items-center justify-center gap-2 text-slate-500 text-sm">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Loading admin console...</span>
        </div>
      ) : (
        <>
          {subTab === 'overview' && stats && (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { label: 'Registered Users', value: stats.totalUsers, tone: 'text-[#0a1b34]' },
                { label: 'Active Accounts', value: stats.activeUsers, tone: 'text-emerald-700' },
                { label: 'Suspended Accounts', value: stats.suspendedUsers, tone: 'text-rose-700' },
                { label: 'Total Conversations', value: stats.totalConversations, tone: 'text-[#0a1b34]' },
                { label: 'Shared Active Files', value: stats.totalFiles, tone: 'text-[#9f791e]' },
                { label: 'Open Reports', value: stats.openReports, tone: 'text-rose-700' },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm"
                >
                  <div className="text-xs font-semibold text-slate-500">{kpi.label}</div>
                  <div className={`text-3xl font-bold mt-2 ${kpi.tone}`}>{kpi.value}</div>
                </div>
              ))}
            </div>
          )}

          {subTab === 'users' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex items-center gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Search users by name, country, company, or UID..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#c59b38]"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#071529] text-[#fccd6f]">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Member</th>
                      <th className="px-4 py-3 font-semibold">Country</th>
                      <th className="px-4 py-3 font-semibold">Company / Role</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 font-semibold">Last Seen</th>
                      <th className="px-4 py-3 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredUsers.map((u) => (
                      <tr key={u.uid} className="hover:bg-slate-50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <UserAvatar user={u} size="sm" showStatus />
                            <div>
                              <div className="font-semibold text-[#0a1b34]">{u.displayName}</div>
                              <div className="text-[10px] text-slate-400 font-mono">
                                {u.uid.slice(0, 14)}…
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-600">{u.country || '—'}</td>
                        <td className="px-4 py-3 text-slate-600">
                          <div>{u.companyName || '—'}</div>
                          <div className="text-[10px] text-slate-400">{u.designation}</div>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              u.status === 'active'
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-rose-100 text-rose-700'
                            }`}
                          >
                            {u.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                          {formatFullDateTime(u.lastSeenAt)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          {u.uid === me.uid ? (
                            <span className="text-[10px] text-slate-400">Current Admin</span>
                          ) : (
                            <button
                              type="button"
                              disabled={busyId === u.uid}
                              onClick={() => void handleToggleUserStatus(u)}
                              className={`px-3 py-1.5 rounded text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                                u.status === 'active'
                                  ? 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                              }`}
                            >
                              {busyId === u.uid ? (
                                <Loader2 className="w-3 h-3 animate-spin" />
                              ) : u.status === 'active' ? (
                                <Ban className="w-3 h-3" />
                              ) : (
                                <UserCheck className="w-3 h-3" />
                              )}
                              <span>{u.status === 'active' ? 'Suspend' : 'Restore'}</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {subTab === 'reports' && (
            <div className="space-y-3">
              {reports.length === 0 ? (
                <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-2">
                  <FileWarning className="w-10 h-10 text-slate-300 mx-auto" />
                  <p className="text-sm font-semibold text-[#0a1b34]">No reports submitted</p>
                </div>
              ) : (
                reports.map((rpt) => (
                  <div
                    key={rpt.id}
                    className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-[#0a1b34] text-[#fccd6f] text-[10px] font-bold uppercase">
                            {rpt.targetType}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              rpt.status === 'open'
                                ? 'bg-rose-100 text-rose-700'
                                : rpt.status === 'resolved'
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {rpt.status}
                          </span>
                          <span className="text-xs font-bold text-[#0a1b34]">{rpt.reason}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">
                          Reported by <strong>{rpt.reporterName}</strong> · Target ID:{' '}
                          <span className="font-mono text-[11px]">{rpt.targetId}</span>
                        </p>
                        {rpt.details && (
                          <p className="text-xs text-slate-700 mt-1.5 bg-slate-50 p-2 rounded border border-slate-100">
                            {rpt.details}
                          </p>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400">
                        {formatFullDateTime(rpt.createdAt)}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={reportNotes[rpt.id] ?? rpt.adminNote}
                        onChange={(e) =>
                          setReportNotes((prev) => ({ ...prev, [rpt.id]: e.target.value }))
                        }
                        placeholder="Admin resolution note..."
                        className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#c59b38]"
                      />
                      <div className="flex flex-wrap gap-1.5">
                        {rpt.targetType !== 'group' && rpt.status !== 'resolved' && (
                          <button
                            type="button"
                            disabled={busyId === rpt.id}
                            onClick={() => void handleRemoveReportedContent(rpt)}
                            className="px-3 py-1.5 rounded bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>
                              {rpt.targetType === 'user' ? 'Suspend User' : 'Remove Content'}
                            </span>
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={busyId === rpt.id}
                          onClick={() => void handleUpdateReport(rpt, 'resolved')}
                          className="px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Resolve</span>
                        </button>
                        <button
                          type="button"
                          disabled={busyId === rpt.id}
                          onClick={() => void handleUpdateReport(rpt, 'dismissed')}
                          className="px-3 py-1.5 rounded bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold cursor-pointer"
                        >
                          Dismiss
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {subTab === 'admins' && (
            <div className="space-y-4">
              {isBootstrappedAdmin ? (
                <form
                  onSubmit={handleGrantAdmin}
                  className="bg-white rounded-xl border border-[#c59b38]/60 p-5 space-y-3"
                >
                  <h2 className="text-sm font-bold text-[#0a1b34] flex items-center gap-2">
                    <UserPlus className="w-4 h-4 text-[#c59b38]" />
                    <span>Authorize New Administrator</span>
                  </h2>
                  <p className="text-xs text-slate-500">
                    Only primary server-bootstrapped administrators can grant or revoke administrator permissions. Users can never self-assign admin status.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      value={newAdminUid}
                      onChange={(e) => setNewAdminUid(e.target.value)}
                      placeholder="Firebase Auth UID"
                      className="px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#c59b38]"
                    />
                    <input
                      type="text"
                      required
                      value={newAdminName}
                      onChange={(e) => setNewAdminName(e.target.value)}
                      placeholder="Admin Display Name"
                      className="px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#c59b38]"
                    />
                    <button
                      type="submit"
                      disabled={busyId === 'grant-admin'}
                      className="px-4 py-2 rounded-lg bg-[#0a1b34] hover:bg-[#132c52] text-[#fccd6f] text-xs font-bold cursor-pointer"
                    >
                      Grant Admin Access
                    </button>
                  </div>
                </form>
              ) : (
                <div className="p-3 rounded-lg bg-slate-100 text-xs text-slate-600">
                  Admin role grants and revocations are locked to primary bootstrapped administrators.
                </div>
              )}

              <div className="bg-white rounded-xl border border-slate-200 shadow-sm divide-y divide-slate-100">
                <div className="px-4 py-3 bg-[#071529] text-[#fccd6f] text-xs font-bold rounded-t-xl flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>Granted Administrators Registry</span>
                </div>
                {admins.length === 0 ? (
                  <p className="p-6 text-xs text-slate-500 text-center">
                    No additional delegated administrators configured yet. Primary bootstrapped administrators remain active.
                  </p>
                ) : (
                  admins.map((adm) => (
                    <div
                      key={adm.uid}
                      className="p-4 flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="font-bold text-[#0a1b34]">{adm.displayName}</div>
                        <div className="font-mono text-[11px] text-slate-500">{adm.uid}</div>
                      </div>
                      {isBootstrappedAdmin && adm.uid !== me.uid && (
                        <button
                          type="button"
                          disabled={busyId === adm.uid}
                          onClick={() => void handleRevokeAdmin(adm.uid)}
                          className="px-3 py-1.5 rounded bg-rose-50 text-rose-700 hover:bg-rose-100 font-semibold cursor-pointer"
                        >
                          Revoke
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
