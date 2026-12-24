import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { LEGAL_DOCS } from '../data/wbcData';
import { LEGAL_STATUS_PARAGRAPHS, LEGAL_STATUS_REGISTRATIONS } from '../data/legalAndTermsData';

interface LegalModalProps {
  open: boolean;
  onClose: () => void;
  onOpenTermsPage?: () => void;
}

export function LegalModal({ open, onClose, onOpenTermsPage }: LegalModalProps) {
  const [activeId, setActiveId] = useState('official-notice');

  if (!open) return null;

  const activeDoc = LEGAL_DOCS.find((d) => d.id === activeId);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050f1e]/80 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg max-w-4xl w-full max-h-[85vh] flex flex-col border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 border-b border-slate-200 flex items-center justify-between gap-4">
          <h3 id="legal-modal-title" className="text-xl font-bold text-[#0a1b34]">
            Legal Status, Official Notice &amp; Corporate Policies
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notices"
            className="w-9 h-9 rounded-md hover:bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
          <nav className="md:col-span-4 border-b md:border-b-0 md:border-r border-slate-200 bg-slate-50 p-3 flex md:flex-col gap-1 overflow-x-auto md:overflow-y-auto">
            <button
              type="button"
              onClick={() => setActiveId('official-notice')}
              className={`text-left px-3 py-2.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap md:whitespace-normal shrink-0 ${
                activeId === 'official-notice'
                  ? 'bg-[#0a1b34] text-white'
                  : 'text-slate-700 hover:bg-slate-200'
              }`}
            >
              Legal Status &amp; Official Notice
            </button>
            {LEGAL_DOCS.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => setActiveId(doc.id)}
                className={`text-left px-3 py-2.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap md:whitespace-normal shrink-0 ${
                  doc.id === activeId
                    ? 'bg-[#0a1b34] text-white'
                    : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                {doc.title}
              </button>
            ))}
          </nav>

          <div className="md:col-span-8 p-6 overflow-y-auto wbc-scroll space-y-4">
            {activeId === 'official-notice' ? (
              <>
                <h4 className="text-lg font-bold text-[#0a1b34]">
                  Legal Status &amp; Official Notice
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm font-semibold text-[#0a1b34] bg-slate-50 border border-slate-200 rounded-md p-4">
                  {LEGAL_STATUS_REGISTRATIONS.map((reg) => (
                    <li key={reg}>• {reg}</li>
                  ))}
                </ul>
                <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  {LEGAL_STATUS_PARAGRAPHS.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </>
            ) : activeDoc ? (
              <>
                <h4 className="text-lg font-bold text-[#0a1b34]">{activeDoc.title}</h4>
                <p className="text-sm text-slate-600">{activeDoc.summary}</p>
                <ul className="space-y-3 pt-2 border-t border-slate-200 text-sm text-slate-700 leading-relaxed">
                  {activeDoc.clauses.map((clause, i) => (
                    <li key={clause} className="flex gap-3">
                      <span className="font-mono text-xs text-[#9f791e] font-semibold pt-0.5">
                        0{i + 1}
                      </span>
                      <span>{clause}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </div>

        {onOpenTermsPage && (
          <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenTermsPage();
              }}
              className="inline-flex items-center gap-2 px-5 py-2 bg-[#0a1b34] hover:bg-[#11294b] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
            >
              <span>Open Full 24-Clause Terms Page</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#fccd6f]" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
