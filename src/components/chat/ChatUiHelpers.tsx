import {
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Presentation,
  File as GenericFile,
} from 'lucide-react';
import {
  getFileCategory,
  type AvailabilityStatus,
  type ChatUserPublic,
} from '../../data/chatTypes';

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'W';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getAvailabilityColor(status: AvailabilityStatus): string {
  switch (status) {
    case 'online':
      return 'bg-emerald-500';
    case 'away':
      return 'bg-amber-400';
    case 'busy':
      return 'bg-rose-500';
    default:
      return 'bg-slate-400';
  }
}

export function getAvailabilityLabel(status: AvailabilityStatus): string {
  switch (status) {
    case 'online':
      return 'Online';
    case 'away':
      return 'Away';
    case 'busy':
      return 'Busy';
    default:
      return 'Offline';
  }
}

export function UserAvatar({
  user,
  name,
  photoUrl,
  size = 'md',
  showStatus = false,
}: {
  user?: ChatUserPublic | null;
  name?: string;
  photoUrl?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showStatus?: boolean;
}) {
  const displayName = user?.displayName || name || 'WBC Member';
  const imgUrl = user?.photoUrl || photoUrl || '';
  const sizeClass =
    size === 'sm'
      ? 'w-8 h-8 text-xs'
      : size === 'lg'
        ? 'w-12 h-12 text-sm'
        : size === 'xl'
          ? 'w-16 h-16 text-lg'
          : 'w-10 h-10 text-xs';
  const dotSize = size === 'xl' || size === 'lg' ? 'w-3.5 h-3.5' : 'w-2.5 h-2.5';

  return (
    <div className={`relative shrink-0 ${sizeClass}`}>
      {imgUrl ? (
        <img
          src={imgUrl}
          alt={displayName}
          referrerPolicy="no-referrer"
          className="w-full h-full rounded-full object-cover border border-[#c59b38]/40 bg-[#0a1b34]"
        />
      ) : (
        <div className="w-full h-full rounded-full bg-[#0a1b34] text-[#fccd6f] border border-[#c59b38]/50 flex items-center justify-center font-bold tracking-wide select-none">
          {getInitials(displayName)}
        </div>
      )}
      {showStatus && user && (
        <span
          title={getAvailabilityLabel(user.availability)}
          className={`absolute bottom-0 right-0 rounded-full ring-2 ring-white ${dotSize} ${getAvailabilityColor(
            user.availability
          )}`}
        />
      )}
    </div>
  );
}

export function FileTypeBadgeIcon({
  mimeType,
  ext,
  className = 'w-5 h-5',
}: {
  mimeType: string;
  ext: string;
  className?: string;
}) {
  const cat = getFileCategory(mimeType, ext);
  switch (cat) {
    case 'pdf':
      return <FileText className={`${className} text-rose-600`} />;
    case 'word':
      return <FileText className={`${className} text-blue-600`} />;
    case 'excel':
      return <FileSpreadsheet className={`${className} text-emerald-600`} />;
    case 'ppt':
      return <Presentation className={`${className} text-orange-600`} />;
    case 'image':
      return <ImageIcon className={`${className} text-amber-600`} />;
    default:
      return <GenericFile className={`${className} text-slate-600`} />;
  }
}

export function getFileCategoryLabel(mimeType: string, ext: string): string {
  const cat = getFileCategory(mimeType, ext);
  switch (cat) {
    case 'pdf':
      return 'PDF';
    case 'word':
      return 'Word';
    case 'excel':
      return 'Excel';
    case 'ppt':
      return 'PowerPoint';
    case 'image':
      return 'Image';
    default:
      return ext.toUpperCase() || 'File';
  }
}
