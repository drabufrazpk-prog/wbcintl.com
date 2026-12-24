import { useEffect, useState } from 'react';
import { CheckCircle2, RefreshCw, Star, Trash2, XCircle } from 'lucide-react';
import {
  deleteExhibitorAdmin,
  listAllExhibitorsForAdmin,
  listEnquiriesForAdmin,
  listMeetingsForAdmin,
  updateEnquiryStatusAdmin,
  updateExhibitorAdmin,
  updateMeetingStatusAdmin,
  type ExhibitionEnquiryRecord,
  type ExhibitionMeetingRecord,
  type ExhibitorRecord,
  type ExhibitorStatus,
} from '../data/liveExhibitionStore';

interface AdminExhibitionPanelProps {
  onExhibitorsChanged?: () => void;
}

export function AdminExhibitionPanel({ onExhibitorsChanged }: AdminExhibitionPanelProps) {
  const [subTab, setSubTab] = useState<'exhibitors' | 'enquiries' | 'meetings'>('exhibitors');
  const [exhibitors, setExhibitors] = useState<ExhibitorRecord[]>([]);
  const [enquiries, setEnquiries] = useState<ExhibitionEnquiryRecord[]>([]);
  const [meetings, setMeetings] = useState<ExhibitionMeetingRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | ExhibitorStatus>('all');

  const refresh = async () => {
    setLoading(true);
    setError('');
    try {
      const [ex, enq, mtg] = await Promise.all([
        listAllExhibitorsForAdmin(),
        listEnquiriesForAdmin(),
        listMeetingsForAdmin(),
      ]);
      setExhibitors(ex);
      setEnquiries(enq);
      setMeetings(mtg);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load exhibition records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleStatus = async (id: string, status: ExhibitorStatus) => {
    try {
      await updateExhibitorAdmin(id, { status });
      setExhibitors((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
      onExhibitorsChanged?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Status update failed.');
    }
  };

  const handleToggleFeatured = async (ex: ExhibitorRecord) => {
    const next = !ex.isFeatured;
    try {
      await updateExhibitorAdmin(ex.id, { isFeatured: next });
      setExhibitors((prev) => prev.map((e) => (e.id === ex.id ? { ...e, isFeatured: next } : e)));
      onExhibitorsChanged?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to toggle featured flag.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteExhibitorAdmin(id);
      setExhibitors((prev) => prev.filter((e) => e.id !== id));
      onExhibitorsChanged?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const filteredExhibitors =
    filterStatus === 'all' ? exhibitors : exhibitors.filter((e) => e.status === filterStatus);

  const stats = {
    total: exhibitors.length,
    pending: exhibitors.filter((e) => e.status === 'pending').length,
    approved: exhibitors.filter((e) => e.status === 'approved').length,
    enquiries: enquiries.length,
    meetings: meetings.length,
  };

  return (
    <div className="space-y-6">
      {/* KPI Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: 'Total Exhibitors', value: stats.total },
          { label: 'Pending Approval', value: stats.pending },
          { label: 'Approved Stalls', value: stats.approved },
          { label: 'Enquiries', value: stats.enquiries },
          { label: 'Meeting Requests', value: stats.meetings },
        ].map((k) => (
          <div key={k.label} className="p-4 bg-white border border-slate-200 rounded-lg">
            <div className="font-mono text-2xl font-bold text-[#0B1F3A] tabular-nums">
              {k.value}
            </div>
            <div className="text-[11px] text-slate-600 mt-0.5">{k.label}</div>
          </div>
        ))}
      </div>

      {/* Sub-Tabs & Refresh */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg">
          {[
            { id: 'exhibitors', label: `Exhibitors (${exhibitors.length})` },
            { id: 'enquiries', label: `Enquiries (${enquiries.length})` },
            { id: 'meetings', label: `Meetings (${meetings.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id as 'exhibitors' | 'enquiries' | 'meetings')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                subTab === t.id ? 'bg-[#0B1F3A] text-[#ebd189]' : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={refresh}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 bg-white text-xs font-semibold rounded-md cursor-pointer hover:border-[#C9A44C]"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {error && (
        <div className="p-3 rounded-md bg-rose-50 border border-rose-200 text-xs text-rose-800">
          {error}
        </div>
      )}

      {/* Exhibitors Management */}
      {subTab === 'exhibitors' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['all', 'pending', 'approved', 'rejected', 'suspended'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1 text-xs font-semibold rounded-md capitalize cursor-pointer border ${
                  filterStatus === st
                    ? 'bg-[#C9A44C] text-[#0B1F3A] border-[#C9A44C]'
                    : 'bg-white text-slate-600 border-slate-300'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {filteredExhibitors.length === 0 ? (
            <div className="p-8 bg-white border border-slate-200 rounded-lg text-center text-xs text-slate-500">
              No exhibitor registrations found for this filter.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredExhibitors.map((ex) => (
                <article
                  key={ex.id}
                  className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-[#0B1F3A] text-sm">{ex.companyName}</span>
                      <span className="text-slate-500">
                        · {ex.city}, {ex.country}
                      </span>
                      <span className="text-[#9f791e] font-semibold">· {ex.category}</span>
                      <span className="font-mono uppercase text-[10px] font-bold text-slate-700">
                        [{ex.status}]
                      </span>
                    </div>
                    <div className="text-xs text-slate-600">
                      Owner: {ex.ownerName} · {ex.email} {ex.whatsapp ? `· ${ex.whatsapp}` : ''}
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-2">{ex.description}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {ex.status !== 'approved' && (
                      <button
                        type="button"
                        onClick={() => handleStatus(ex.id, 'approved')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Approve</span>
                      </button>
                    )}
                    {ex.status !== 'rejected' && (
                      <button
                        type="button"
                        onClick={() => handleStatus(ex.id, 'rejected')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Reject</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleStatus(ex.id, 'suspended')}
                      className="px-2.5 py-1.5 border border-slate-300 text-slate-700 text-xs font-semibold rounded cursor-pointer hover:bg-slate-50"
                    >
                      Suspend
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleFeatured(ex)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 border text-xs font-semibold rounded cursor-pointer ${
                        ex.isFeatured
                          ? 'bg-[#C9A44C]/20 border-[#C9A44C] text-[#0B1F3A]'
                          : 'border-slate-300 text-slate-600'
                      }`}
                    >
                      <Star className="w-3.5 h-3.5" />
                      <span>{ex.isFeatured ? 'Featured' : 'Feature'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(ex.id)}
                      aria-label={`Delete ${ex.companyName}`}
                      className="p-1.5 text-rose-700 hover:bg-rose-50 border border-rose-200 rounded cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Enquiries Management */}
      {subTab === 'enquiries' && (
        <div className="space-y-3">
          {enquiries.length === 0 ? (
            <div className="p-8 bg-white border border-slate-200 rounded-lg text-center text-xs text-slate-500">
              No visitor enquiries received yet.
            </div>
          ) : (
            enquiries.map((enq) => (
              <article
                key={enq.id}
                className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="space-y-1 text-xs">
                  <div className="font-bold text-[#0B1F3A] text-sm">
                    {enq.subject} <span className="text-[#9f791e] font-medium">({enq.enquiryType})</span>
                  </div>
                  <div className="text-slate-600">
                    To: <strong>{enq.exhibitorName}</strong> · From: {enq.visitorName} ({enq.visitorEmail})
                  </div>
                  <p className="text-slate-700 pt-1">{enq.message}</p>
                </div>
                <select
                  value={enq.status}
                  onChange={async (e) => {
                    const status = e.target.value as 'new' | 'reviewed' | 'closed';
                    await updateEnquiryStatusAdmin(enq.id, status);
                    setEnquiries((prev) => prev.map((x) => (x.id === enq.id ? { ...x, status } : x)));
                  }}
                  className="px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white shrink-0"
                >
                  <option value="new">New</option>
                  <option value="reviewed">Reviewed</option>
                  <option value="closed">Closed</option>
                </select>
              </article>
            ))
          )}
        </div>
      )}

      {/* Meetings Management */}
      {subTab === 'meetings' && (
        <div className="space-y-3">
          {meetings.length === 0 ? (
            <div className="p-8 bg-white border border-slate-200 rounded-lg text-center text-xs text-slate-500">
              No B2B meeting requests received yet.
            </div>
          ) : (
            meetings.map((m) => (
              <article
                key={m.id}
                className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="space-y-1 text-xs">
                  <div className="font-bold text-[#0B1F3A] text-sm">{m.topic}</div>
                  <div className="text-slate-600">
                    With: <strong>{m.exhibitorName}</strong> · Requested by: {m.visitorName} ({m.visitorEmail})
                  </div>
                  <div className="text-[#9f791e] font-medium">Preferred: {m.preferredDate}</div>
                </div>
                <select
                  value={m.status}
                  onChange={async (e) => {
                    const status = e.target.value as
                      | 'pending'
                      | 'confirmed'
                      | 'completed'
                      | 'cancelled';
                    await updateMeetingStatusAdmin(m.id, status);
                    setMeetings((prev) => prev.map((x) => (x.id === m.id ? { ...x, status } : x)));
                  }}
                  className="px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white shrink-0"
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </article>
            ))
          )}
        </div>
      )}
    </div>
  );
}
