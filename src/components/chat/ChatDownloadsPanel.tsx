import { useMemo, useState } from 'react';
import {
  Download,
  Eye,
  FolderDown,
  Info,
  Loader2,
  Search,
  Trash2,
} from 'lucide-react';
import {
  softDeleteChatFile,
  triggerChatFileDownload,
} from '../../data/chatStore';
import {
  formatFileSize,
  formatFullDateTime,
  getFileCategory,
  isPreviewableImage,
  isPreviewablePdf,
  type ChatFileRecord,
  type ChatUserPublic,
} from '../../data/chatTypes';
import { FileTypeBadgeIcon, getFileCategoryLabel } from './ChatUiHelpers';

interface ChatDownloadsPanelProps {
  me: ChatUserPublic;
  isAdmin: boolean;
  files: ChatFileRecord[];
  onPreviewFile: (file: { id: string; fileName: string; mimeType: string; sizeBytes: number }) => void;
  onOpenConversation: (convId: string) => void;
}

export function ChatDownloadsPanel({
  me,
  isAdmin,
  files,
  onPreviewFile,
  onOpenConversation,
}: ChatDownloadsPanelProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'pdf' | 'image' | 'word' | 'excel' | 'ppt'>('all');
  const [scopeFilter, setScopeFilter] = useState<'all' | 'received' | 'sent'>('all');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return files.filter((f) => {
      if (scopeFilter === 'received' && f.uploaderUid === me.uid) return false;
      if (scopeFilter === 'sent' && f.uploaderUid !== me.uid) return false;
      if (categoryFilter !== 'all' && getFileCategory(f.mimeType, f.ext) !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        f.fileName.toLowerCase().includes(q) ||
        f.uploaderName.toLowerCase().includes(q) ||
        f.ext.toLowerCase().includes(q)
      );
    });
  }, [files, me.uid, search, categoryFilter, scopeFilter]);

  const handleDownload = async (file: ChatFileRecord) => {
    setDownloadingId(file.id);
    setError(null);
    try {
      await triggerChatFileDownload(file);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Download failed.');
    } finally {
      setDownloadingId(null);
    }
  };

  const handleRemove = async (fileId: string) => {
    setError(null);
    try {
      await softDeleteChatFile(fileId);
    } catch {
      setError('Could not remove file.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0a1b34]">
            Downloads &amp; Shared Files
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Access, preview, and download approved documents and images from your conversations.
          </p>
        </div>
        <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#0a1b34] text-[#fccd6f] self-start">
          {files.length} Authorized Files
        </span>
      </div>

      {/* Free-tier note */}
      <div className="p-3.5 rounded-xl bg-[#0a1b34]/5 border border-[#c59b38]/40 flex items-start gap-2.5 text-xs text-slate-700">
        <Info className="w-4 h-4 text-[#9f791e] shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-[#0a1b34]">Free-Tier Secure File Sharing: </span>
          Files are stored using access-controlled Firestore chunks (no paid Firebase Storage billing upgrade required). Approved types: PDF, Word, Excel, PowerPoint, JPG, PNG, WebP, GIF · max <strong>700 KB</strong> per file. Only conversation participants and admins can view or download these files.
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by file name, extension, or sender..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#c59b38]"
            />
          </div>
          <select
            value={scopeFilter}
            onChange={(e) => setScopeFilter(e.target.value as 'all' | 'received' | 'sent')}
            className="px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white text-slate-800 focus:outline-none focus:border-[#c59b38]"
          >
            <option value="all">All Files (Sent &amp; Received)</option>
            <option value="received">Received Files</option>
            <option value="sent">My Shared Files</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['all', 'All Types'],
              ['pdf', 'PDF'],
              ['word', 'Word'],
              ['excel', 'Excel'],
              ['ppt', 'PowerPoint'],
              ['image', 'Images'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setCategoryFilter(key)}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                categoryFilter === key
                  ? 'bg-[#0a1b34] text-[#fccd6f]'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
          {error}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-2">
          <FolderDown className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="text-sm font-semibold text-[#0a1b34]">No shared files found</p>
          <p className="text-xs text-slate-500">
            Use the paperclip icon inside any chat to share PDF, Office, or image files.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#071529] text-[#fccd6f]">
                <tr>
                  <th className="px-4 py-3 font-semibold">File Name</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-4 py-3 font-semibold">Size</th>
                  <th className="px-4 py-3 font-semibold">Shared By</th>
                  <th className="px-4 py-3 font-semibold">Upload Date</th>
                  <th className="px-4 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((file) => {
                  const canPreview =
                    isPreviewableImage(file.mimeType) || isPreviewablePdf(file.mimeType);
                  const canRemove = file.uploaderUid === me.uid || isAdmin;
                  return (
                    <tr key={file.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5 max-w-xs">
                          <FileTypeBadgeIcon mimeType={file.mimeType} ext={file.ext} className="w-5 h-5 shrink-0" />
                          <div className="min-w-0">
                            <div className="font-semibold text-[#0a1b34] truncate">
                              {file.fileName}
                            </div>
                            <button
                              type="button"
                              onClick={() => onOpenConversation(file.conversationId)}
                              className="text-[10px] text-[#9f791e] hover:underline cursor-pointer"
                            >
                              Open chat →
                            </button>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                        {getFileCategoryLabel(file.mimeType, file.ext)} (.{file.ext})
                      </td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                        {formatFileSize(file.sizeBytes)}
                      </td>
                      <td className="px-4 py-3 text-slate-700 whitespace-nowrap">
                        {file.uploaderName}
                        {file.uploaderUid === me.uid ? ' (You)' : ''}
                      </td>
                      <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                        {formatFullDateTime(file.createdAt)}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          {canPreview && (
                            <button
                              type="button"
                              onClick={() =>
                                onPreviewFile({
                                  id: file.id,
                                  fileName: file.fileName,
                                  mimeType: file.mimeType,
                                  sizeBytes: file.sizeBytes,
                                })
                              }
                              className="px-2.5 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-[#0a1b34] font-semibold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Preview</span>
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={downloadingId === file.id}
                            onClick={() => void handleDownload(file)}
                            className="px-2.5 py-1.5 rounded bg-[#0a1b34] hover:bg-[#132c52] text-[#fccd6f] font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            {downloadingId === file.id ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Download className="w-3.5 h-3.5" />
                            )}
                            <span>Download</span>
                          </button>
                          {canRemove && (
                            <button
                              type="button"
                              onClick={() => void handleRemove(file.id)}
                              title="Remove file"
                              className="p-1.5 rounded text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
