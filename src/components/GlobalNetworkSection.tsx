import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Globe2, Search, X } from 'lucide-react';
import {
  GLOBAL_CITIES,
  GLOBAL_COUNTRIES,
  GLOBAL_REGIONS,
  TOTAL_COUNTRIES,
  US_STATES_AND_CITIES,
  getCitiesForCountry,
  type GlobalRegion,
} from '../data/globalNetwork';
import { ASSETS, portalLink } from '../data/wbcData';
import { CountryFlag } from './CountryFlag';

interface GlobalNetworkSectionProps {
  selectedCountryCode: string | null;
  onClearCountry: () => void;
}

const PAGE_SIZE = 30;

export function GlobalNetworkSection({
  selectedCountryCode,
  onClearCountry,
}: GlobalNetworkSectionProps) {
  const [region, setRegion] = useState<'All' | GlobalRegion>('All');
  const [countryCode, setCountryCode] = useState<string>('ALL');
  const [usState, setUsState] = useState<string>('ALL');
  const [selectedCity, setSelectedCity] = useState<string>('ALL');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<'countries' | 'cities'>('countries');

  useEffect(() => {
    if (selectedCountryCode) {
      setCountryCode(selectedCountryCode);
      setUsState('ALL');
      setSelectedCity('ALL');
      setRegion('All');
      setViewMode('cities');
      setPage(1);
    }
  }, [selectedCountryCode]);

  const availableCountries = useMemo(() => {
    if (region === 'All') return GLOBAL_COUNTRIES;
    return GLOBAL_COUNTRIES.filter((c) => c.region === region);
  }, [region]);

  const dependentCities = useMemo(() => {
    if (countryCode === 'ALL') return [];
    return getCitiesForCountry(countryCode, countryCode === 'US' ? usState : undefined);
  }, [countryCode, usState]);

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOBAL_COUNTRIES.filter((c) => {
      if (region !== 'All' && c.region !== region) return false;
      if (q) {
        return (
          c.name.toLowerCase().includes(q) ||
          c.region.toLowerCase().includes(q) ||
          c.cities.some((city) => city.toLowerCase().includes(q)) ||
          (c.code === 'US' &&
            US_STATES_AND_CITIES.some((st) => st.state.toLowerCase().includes(q)))
        );
      }
      return true;
    });
  }, [region, query]);

  const filteredCities = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOBAL_CITIES.filter((c) => {
      if (region !== 'All' && c.region !== region) return false;
      if (countryCode !== 'ALL' && c.countryCode !== countryCode) return false;
      if (countryCode === 'US' && usState !== 'ALL' && c.state !== usState) return false;
      if (selectedCity !== 'ALL' && c.city !== selectedCity) return false;
      if (q) {
        return (
          c.city.toLowerCase().includes(q) ||
          c.country.toLowerCase().includes(q) ||
          c.region.toLowerCase().includes(q) ||
          (c.state ? c.state.toLowerCase().includes(q) : false)
        );
      }
      return true;
    });
  }, [region, countryCode, usState, selectedCity, query]);

  const totalPages = Math.max(1, Math.ceil(filteredCities.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedCities = filteredCities.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const resetFilters = () => {
    setRegion('All');
    setCountryCode('ALL');
    setUsState('ALL');
    setSelectedCity('ALL');
    setQuery('');
    setPage(1);
    onClearCountry();
  };

  return (
    <section id="network" className="bg-[#071529] text-white py-20 lg:py-24">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro split with Gold World Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-14">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#ebd189] tracking-wide mb-2">
                Global Network Directory · Master Database
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {TOTAL_COUNTRIES} Countries. 1,000 Major Business Cities. One Global Network.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                Explore our official master expansion directory covering {TOTAL_COUNTRIES} target countries (including all 50 U.S. states) and 1,000 major business cities across six world regions. Apply through www.wbcportal.com to represent any country or city.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/15">
              <a
                href={portalLink('country-jv')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                <span>Country JV Application</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={portalLink('city-coordinator')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                <span>City Coordinator Application</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-lg overflow-hidden border border-white/15 bg-[#050f1e] min-h-[260px]">
            <img
              src={ASSETS.worldMap}
              alt="WBC International global business presence gold world map"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Explorer Toolbar */}
        <div className="bg-white text-slate-900 rounded-lg overflow-hidden border border-slate-200">
          <div className="p-4 sm:p-6 border-b border-slate-200 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* View mode switch */}
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('countries');
                    setPage(1);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'countries'
                      ? 'bg-[#0a1b34] text-white'
                      : 'text-slate-600 hover:text-[#0a1b34]'
                  }`}
                >
                  {TOTAL_COUNTRIES} Countries ({filteredCountries.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('cities');
                    setPage(1);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'cities'
                      ? 'bg-[#0a1b34] text-white'
                      : 'text-slate-600 hover:text-[#0a1b34]'
                  }`}
                >
                  1,000 Cities
                </button>
              </div>

              {/* Search & Dependent Country / State / City Filters */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 flex-1 lg:justify-end">
                <div className="relative flex-1 min-w-[200px] sm:max-w-xs">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setPage(1);
                    }}
                    placeholder="Search country, state or city..."
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-md focus:border-[#c59b38] focus:outline-none"
                  />
                </div>

                {viewMode === 'cities' && (
                  <>
                    <select
                      aria-label="Filter by country"
                      value={countryCode}
                      onChange={(e) => {
                        setCountryCode(e.target.value);
                        setUsState('ALL');
                        setSelectedCity('ALL');
                        setPage(1);
                      }}
                      className="px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:border-[#c59b38] focus:outline-none"
                    >
                      <option value="ALL">
                        {region === 'All' ? `All ${TOTAL_COUNTRIES} Countries` : `All in ${region} (${availableCountries.length})`}
                      </option>
                      {availableCountries.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.name} ({c.cities.length})
                        </option>
                      ))}
                    </select>

                    {countryCode === 'US' && (
                      <select
                        aria-label="Filter by U.S. state"
                        value={usState}
                        onChange={(e) => {
                          setUsState(e.target.value);
                          setSelectedCity('ALL');
                          setPage(1);
                        }}
                        className="px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:border-[#c59b38] focus:outline-none"
                      >
                        <option value="ALL">All 50 U.S. States</option>
                        {US_STATES_AND_CITIES.map((st) => (
                          <option key={st.state} value={st.state}>
                            {st.state}
                          </option>
                        ))}
                      </select>
                    )}

                    {countryCode !== 'ALL' && (
                      <select
                        aria-label="Filter by city"
                        value={selectedCity}
                        onChange={(e) => {
                          setSelectedCity(e.target.value);
                          setPage(1);
                        }}
                        className="px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:border-[#c59b38] focus:outline-none"
                      >
                        <option value="ALL">All Cities ({dependentCities.length})</option>
                        {dependentCities.map((ct) => (
                          <option key={ct} value={ct}>
                            {ct}
                          </option>
                        ))}
                      </select>
                    )}
                  </>
                )}

                {(region !== 'All' || countryCode !== 'ALL' || usState !== 'ALL' || selectedCity !== 'ALL' || query) && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-[#0a1b34] border border-slate-200 rounded-md cursor-pointer whitespace-nowrap"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                )}
              </div>
            </div>

            {/* Region filters */}
            <div className="flex flex-wrap items-center gap-2">
              {GLOBAL_REGIONS.map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => {
                    setRegion(reg);
                    setCountryCode('ALL');
                    setUsState('ALL');
                    setSelectedCity('ALL');
                    setPage(1);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    region === reg
                      ? 'bg-[#c59b38] text-[#050f1e] font-semibold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          {/* Body: Countries Grid or Cities Table */}
          {viewMode === 'countries' ? (
            <div className="p-4 sm:p-6">
              {filteredCountries.length === 0 ? (
                <div className="py-12 text-center text-sm text-slate-500">
                  No matching countries found. Try clearing your search.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-h-[520px] overflow-y-auto wbc-scroll pr-1">
                  {filteredCountries.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => {
                        setCountryCode(c.code);
                        setUsState('ALL');
                        setSelectedCity('ALL');
                        setViewMode('cities');
                        setPage(1);
                      }}
                      className="text-left p-3 rounded-md border border-slate-200 hover:border-[#c59b38] hover:bg-slate-50 transition-colors cursor-pointer flex items-center gap-2.5"
                    >
                      <CountryFlag code={c.code} label={c.name} className="w-7 h-5 rounded-[2px] shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#0a1b34] truncate">{c.name}</div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {c.hub ? `Hub · ${c.cities.length} cities` : `${c.cities.length} cities`}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4 font-semibold w-16">#</th>
                      <th className="py-3 px-4 font-semibold">City</th>
                      <th className="py-3 px-4 font-semibold">Country</th>
                      <th className="py-3 px-4 font-semibold hidden md:table-cell">Region / State</th>
                      <th className="py-3 px-4 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {pagedCities.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-sm text-slate-500">
                          No matching cities found. Try another keyword.
                        </td>
                      </tr>
                    ) : (
                      pagedCities.map((row) => (
                        <tr key={row.serial} className="hover:bg-slate-50 transition-colors">
                          <td className="py-2.5 px-4 font-mono text-xs text-slate-500 tabular-nums">
                            {String(row.serial).padStart(4, '0')}
                          </td>
                          <td className="py-2.5 px-4 font-semibold text-[#0a1b34]">{row.city}</td>
                          <td className="py-2.5 px-4">
                            <div className="flex items-center gap-2">
                              <CountryFlag code={row.countryCode} label={row.country} className="w-5 h-3.5 rounded-[1px]" />
                              <span className="text-slate-700">{row.country}</span>
                            </div>
                          </td>
                          <td className="py-2.5 px-4 text-slate-600 hidden md:table-cell">
                            {row.state ? `${row.state} · USA` : row.region}
                          </td>
                          <td className="py-2.5 px-4 text-right">
                            <a
                              href={portalLink('city-partner', {
                                country: row.countryCode,
                                ...(row.state ? { state: row.state } : {}),
                                city: row.city,
                              })}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#9f791e] hover:text-[#7f5f12] whitespace-nowrap"
                            >
                              <span>Apply</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="px-4 sm:px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-2 text-slate-600">
                  <Globe2 className="w-4 h-4 text-[#9f791e]" />
                  <span className="font-mono tabular-nums">
                    Showing {filteredCities.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–
                    {Math.min(safePage * PAGE_SIZE, filteredCities.length)} of {filteredCities.length} cities
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-slate-300 bg-white text-slate-700 disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Prev</span>
                  </button>
                  <span className="font-mono tabular-nums text-slate-700 px-2">
                    {safePage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-slate-300 bg-white text-slate-700 disabled:opacity-40 cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
