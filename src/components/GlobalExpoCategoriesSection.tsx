import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import { GLOBAL_EXPO_50_CATEGORIES, GLOBAL_EXPO_META } from '../data/expoCategoriesData';
import { portalLink } from '../data/wbcData';

interface GlobalExpoCategoriesSectionProps {
  variant?: 'home' | 'page';
  onOpenEvents?: () => void;
}

export function GlobalExpoCategoriesSection({
  variant = 'home',
  onOpenEvents,
}: GlobalExpoCategoriesSectionProps) {
  const [query, setQuery] = useState('');
  const portalUrl = portalLink('events', { event: 'wbc-international-expo' });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOBAL_EXPO_50_CATEGORIES;
    return GLOBAL_EXPO_50_CATEGORIES.filter(
      (cat) =>
        cat.num.includes(q) ||
        cat.title.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q),
    );
  }, [query]);

  const isHome = variant === 'home';

  return (
    <div
      id={isHome ? 'global-expo-50' : 'expo-50-categories'}
      className={
        isHome
          ? 'mt-8 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm'
          : 'bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm'
      }
    >
      {/* Corporate Navy Banner Header */}
      <div className="bg-[#0B1F3A] text-white px-5 py-6 sm:px-8 sm:py-7 border-b border-[#C9A44C]/40">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <p className="text-[11px] sm:text-xs font-semibold text-[#ebd189] tracking-[0.12em] uppercase">
              {GLOBAL_EXPO_META.subtitle}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight tracking-tight">
              {GLOBAL_EXPO_META.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 italic leading-relaxed">
              {GLOBAL_EXPO_META.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-xs font-bold rounded-md transition-colors whitespace-nowrap"
            >
              <span>Exhibit &amp; Book Stall</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            {isHome && onOpenEvents && (
              <button
                type="button"
                onClick={onOpenEvents}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Open Full Expo Page</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#ebd189]" />
              </button>
            )}
          </div>
        </div>

        {/* Motto + Search Toolbar */}
        <div className="mt-5 pt-4 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="text-[11px] sm:text-xs font-bold tracking-[0.16em] text-[#ebd189] uppercase">
            {GLOBAL_EXPO_META.motto}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-3.5 h-3.5 text-slate-300 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 50 expo categories..."
              aria-label="Search 50 Global Industry Exhibition Categories"
              className="w-full pl-9 pr-8 py-2 text-xs bg-white/10 border border-white/25 rounded-md text-white placeholder:text-slate-300 focus:outline-none focus:border-[#ebd189]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 50 Global Industry Exhibition Categories Grid */}
      <div className="p-4 sm:p-6 lg:p-8 bg-slate-50">
        {filtered.length === 0 ? (
          <div className="py-10 text-center space-y-2">
            <p className="text-sm font-semibold text-[#0B1F3A]">
              No exhibition category matches &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-semibold text-[#9f791e] underline underline-offset-4 cursor-pointer"
            >
              Show all 50 categories
            </button>
          </div>
        ) : (
          <div
            className={
              isHome
                ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5'
                : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2.5'
            }
          >
            {filtered.map((cat) => (
              <article
                key={cat.num}
                title={`${cat.num}. ${cat.title} — ${cat.description}`}
                className="group bg-white border border-slate-200 hover:border-[#C9A44C] rounded-lg p-3 flex flex-col justify-between gap-2 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-[#9f791e] bg-[#C9A44C]/12 border border-[#C9A44C]/30 rounded px-1.5 py-0.5 shrink-0 leading-none">
                      {cat.num}
                    </span>
                    <h4 className="text-[11px] font-bold text-[#0B1F3A] group-hover:text-[#9f791e] leading-snug line-clamp-1 transition-colors">
                      {cat.title.replace(/ EXPO$/i, '')}
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-600 line-clamp-1">
                    {cat.description}
                  </p>
                </div>

                <a
                  href={portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#9f791e] hover:text-[#0B1F3A] pt-1 border-t border-slate-100 whitespace-nowrap w-fit"
                >
                  <span>Book Stall</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </article>
            ))}
          </div>
        )}

        {/* Footer Motto Strip */}
        <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-center sm:text-left">
          <div>
            <p className="text-xs font-bold text-[#0B1F3A]">
              {GLOBAL_EXPO_META.title}
            </p>
            <p className="text-[11px] text-slate-600 italic">
              {GLOBAL_EXPO_META.tagline}
            </p>
          </div>
          <div className="text-[11px] font-bold tracking-[0.14em] text-[#9f791e] uppercase">
            {GLOBAL_EXPO_META.motto}
          </div>
        </div>
      </div>
    </div>
  );
}
