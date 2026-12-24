import { useMemo, useState } from 'react';
import {
  Bell,
  CheckCheck,
  FileText,
  MessageSquare,
  Settings,
  Trash2,
  Users,
} from 'lucide-react';
import {
  deleteNotification,
  markAllNotificationsRead,
  markNotificationRead,
} from '../../data/chatStore';
import {
  formatFullDateTime,
  type ChatNotificationRecord,
} from '../../data/chatTypes';

interface ChatNotificationsPanelProps {
  notifications: ChatNotificationRecord[];
  onOpenConversation: (convId: string) => void;
  onOpenSettings: () => void;
}

export function ChatNotificationsPanel({
  notifications,
  onOpenConversation,
  onOpenSettings,
}: ChatNotificationsPanelProps) {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.isRead).length,
    [notifications]
  );

  const visible = useMemo(
    () => (filter === 'unread' ? notifications.filter((n) => !n.isRead) : notifications),
    [notifications, filter]
  );

  const handleOpen = async (n: ChatNotificationRecord) => {
    if (!n.isRead) {
      await markNotificationRead(n.id);
    }
    if (n.conversationId) {
      onOpenConversation(n.conversationId);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0a1b34]">
            Notifications
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            In-app alerts for new messages, shared files, and group invitations.
          </p>
        </div>
        <div className="flex items-center gap-2 self-start">
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={() => void markAllNotificationsRead(notifications)}
              className="px-3 py-2 rounded-lg bg-[#0a1b34] text-[#fccd6f] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#132c52] cursor-pointer"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>Mark All Read</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenSettings}
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-50 cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Preferences</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            filter === 'all'
              ? 'bg-[#0a1b34] text-[#fccd6f]'
              : 'bg-white border border-slate-200 text-slate-700'
          }`}
        >
          All ({notifications.length})
        </button>
        <button
          type="button"
          onClick={() => setFilter('unread')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            filter === 'unread'
              ? 'bg-[#0a1b34] text-[#fccd6f]'
              : 'bg-white border border-slate-200 text-slate-700'
          }`}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {visible.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-2">
          <Bell className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="text-sm font-semibold text-[#0a1b34]">
            {filter === 'unread' ? 'All caught up!' : 'No notifications yet'}
          </p>
          <p className="text-xs text-slate-500">
            New messages, file shares, and group updates will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {visible.map((n) => (
            <div
              key={n.id}
              className={`rounded-xl border p-4 flex items-start gap-3 transition-colors ${
                n.isRead
                  ? 'bg-white border-slate-200'
                  : 'bg-[#0a1b34]/5 border-[#c59b38]/60'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                  n.isRead ? 'bg-slate-100 text-slate-600' : 'bg-[#0a1b34] text-[#fccd6f]'
                }`}
              >
                {n.type === 'file' ? (
                  <FileText className="w-4 h-4" />
                ) : n.type === 'group_add' ? (
                  <Users className="w-4 h-4" />
                ) : (
                  <MessageSquare className="w-4 h-4" />
                )}
              </div>

              <button
                type="button"
                onClick={() => void handleOpen(n)}
                className="min-w-0 flex-1 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#0a1b34] truncate">
                    {n.title}
                  </span>
                  {!n.isRead && (
                    <span className="w-2 h-2 rounded-full bg-[#c59b38] shrink-0" />
                  )}
                </div>
                <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{n.body}</p>
                <p className="text-[10px] text-slate-400 mt-1">
                  {formatFullDateTime(n.createdAt)}
                </p>
              </button>

              <div className="flex items-center gap-1 shrink-0">
                {!n.isRead && (
                  <button
                    type="button"
                    onClick={() => void markNotificationRead(n.id)}
                    title="Mark as read"
                    className="p-1.5 rounded hover:bg-white text-[#9f791e] cursor-pointer"
                  >
                    <CheckCheck className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => void deleteNotification(n.id)}
                  title="Delete notification"
                  className="p-1.5 rounded hover:bg-rose-50 text-slate-400 hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
