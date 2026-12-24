import { AlertCircle, RefreshCw, RotateCcw, X } from 'lucide-react';
import { getLanguageByCode, type LocaleCode } from '../data/languagesData';

export type TranslationIssueReason = 'blocked' | 'unsupported';

interface TranslationStatusBannerProps {
  locale: LocaleCode;
  reason: TranslationIssueReason;
  onRetry: () => void;
  onResetEnglish: () => void;
  onDismiss: () => void;
}

export function TranslationStatusBanner({
  locale,
  reason,
  onRetry,
  onResetEnglish,
  onDismiss,
}: TranslationStatusBannerProps) {
  const option = getLanguageByCode(locale);

  const message =
    reason === 'unsupported'
      ? `Automatic translation for ${option.label} (${option.code}) is not available from the free translator service in this browser. The page remains in original English without fake translations — you can use your browser's built-in Translate menu (right-click → Translate) or switch back to English.`
      : `Automatic translation for ${option.label} (${option.code}) could not load right now (often caused by a network restriction, offline connection, or ad blocker). Core navigation and layout direction have been updated; to translate the full page, retry below or use your browser's built-in Translate option (right-click → Translate).`;

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-[#fef3c7] border-b border-[#d9b24c]/70 text-[#0a1b34] notranslate"
      translate="no"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <AlertCircle className="w-4 h-4 text-[#9f791e] shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-[#0a1b34]">
            <strong className="font-semibold">
              {option.label} ({option.code}):
            </strong>{' '}
            {message}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {reason === 'blocked' && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0a1b34] hover:bg-[#11294b] text-white text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-3 h-3 shrink-0" />
              <span>Retry</span>
            </button>
          )}
          <button
            type="button"
            onClick={onResetEnglish}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white hover:bg-slate-100 border border-[#d9b24c] text-[#0a1b34] text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3 h-3 shrink-0" />
            <span>English (US)</span>
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss translation notice"
            className="p-1.5 rounded-md text-[#0a1b34]/70 hover:text-[#0a1b34] hover:bg-black/5 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
