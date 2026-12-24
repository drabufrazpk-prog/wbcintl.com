import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, RotateCcw, Search, X } from 'lucide-react';
import {
  DEFAULT_LOCALE,
  LANGUAGES,
  getLanguageByCode,
  type LocaleCode,
} from '../data/languagesData';
import { CountryFlag } from './CountryFlag';

interface LanguageSelectorProps {
  value: LocaleCode;
  onChange: (next: LocaleCode) => void;
  variant?: 'header' | 'mobile-drawer' | 'footer';
  onAfterSelect?: () => void;
}

export function LanguageSelector({
  value,
  onChange,
  variant = 'header',
  onAfterSelect,
}: LanguageSelectorProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const current = getLanguageByCode(value);
  const isNonDefault = value !== DEFAULT_LOCALE;

  const filteredLanguages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LANGUAGES;
    return LANGUAGES.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.nativeName.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.shortCode.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 40);

    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const handleSelect = (code: LocaleCode) => {
    onChange(code);
    setOpen(false);
    setQuery('');
    onAfterSelect?.();
  };

  const triggerClass =
    variant === 'header'
      ? 'inline-flex items-center gap-1.5 h-9 px-2 sm:px-2.5 rounded-md bg-white/10 hover:bg-white/16 border border-white/25 hover:border-[#fccd6f]/70 text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0'
      : 'w-full inline-flex items-center justify-between gap-2 h-10 px-3 rounded-md bg-white/10 hover:bg-white/16 border border-white/25 hover:border-[#fccd6f]/70 text-white text-xs font-medium transition-colors cursor-pointer';

  const panelPositionClass =
    variant === 'footer'
      ? 'bottom-full mb-2 end-0 w-[min(92vw,320px)]'
      : variant === 'mobile-drawer'
      ? 'top-full mt-2 start-0 end-0 w-full'
      : 'top-full mt-2 end-0 w-[min(92vw,320px)]';

  return (
    <div ref={containerRef} className="relative notranslate" translate="no">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Select website language (current: ${current.label})`}
        className={triggerClass}
      >
        <span className="inline-flex items-center gap-1.5 min-w-0">
          <Globe className="w-3.5 h-3.5 text-[#fccd6f] shrink-0" />
          <CountryFlag
            code={current.countryCode}
            label={current.label}
            className="w-4 h-3 rounded-[2px] shrink-0 shadow-xs"
          />
          {variant === 'header' ? (
            <>
              <span className="sm:hidden font-semibold tracking-tight text-[11px] uppercase">
                {current.shortCode}
              </span>
              <span className="hidden sm:inline max-w-[112px] truncate">
                {current.label}
              </span>
            </>
          ) : (
            <span className="truncate">{current.label}</span>
          )}
          {current.dir === 'rtl' && (
            <span className="hidden md:inline text-[9px] font-bold px-1 py-0.5 rounded bg-[#fccd6f]/20 text-[#fccd6f] uppercase leading-none shrink-0">
              RTL
            </span>
          )}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-300 shrink-0 transition-transform ${
            open ? 'rotate-180 text-[#fccd6f]' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Language selector (50 languages)"
          className={`absolute z-50 ${panelPositionClass} bg-[#071529] border border-[#fccd6f]/35 rounded-lg shadow-2xl overflow-hidden text-white`}
        >
          <div className="p-2.5 border-b border-white/10 space-y-2">
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="text-[11px] font-semibold text-[#fccd6f] tracking-wide">
                Select Language (50)
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close language selector"
                className="p-0.5 text-slate-400 hover:text-white rounded cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute start-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 50 languages..."
                aria-label="Search languages"
                className="w-full h-8 ps-8 pe-7 rounded-md bg-white/10 border border-white/15 focus:border-[#fccd6f] focus:outline-none text-xs text-white placeholder:text-slate-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute end-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {isNonDefault && (
              <button
                type="button"
                onClick={() => handleSelect(DEFAULT_LOCALE)}
                className="w-full flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#fccd6f]/15 hover:bg-[#fccd6f]/25 border border-[#fccd6f]/40 text-[#fccd6f] text-[11px] font-semibold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3 shrink-0" />
                <span>Return to English (United States)</span>
              </button>
            )}
          </div>

          <ul
            role="listbox"
            aria-label="Available languages"
            className="max-h-72 overflow-y-auto py-1 wbc-scroll"
          >
            {filteredLanguages.length === 0 ? (
              <li className="px-3 py-6 text-center text-xs text-slate-400">
                No matching language found.
              </li>
            ) : (
              filteredLanguages.map((item) => {
                const isActive = item.code === value;
                return (
                  <li key={item.code} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item.code)}
                      className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 text-start text-xs transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#c59b38]/25 text-[#fccd6f] font-semibold'
                          : 'text-slate-100 hover:bg-white/10'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <CountryFlag
                          code={item.countryCode}
                          label={item.label}
                          className="w-5 h-3.5 rounded-[2px] shrink-0 shadow-xs"
                        />
                        <span className="min-w-0 flex flex-col leading-tight">
                          <span className="truncate">{item.label}</span>
                          <span className="text-[10px] text-slate-400 truncate">
                            {item.nativeName} ·{' '}
                            <span className="font-mono">{item.code}</span>
                          </span>
                        </span>
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        {item.dir === 'rtl' && (
                          <span className="text-[9px] font-bold px-1 py-0.5 rounded bg-white/10 text-[#fccd6f] uppercase leading-none">
                            RTL
                          </span>
                        )}
                        {isActive && (
                          <Check className="w-3.5 h-3.5 text-[#fccd6f] shrink-0" />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
