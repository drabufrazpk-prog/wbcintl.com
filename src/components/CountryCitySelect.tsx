import {
  GLOBAL_COUNTRIES,
  GLOBAL_REGIONS,
  US_STATES_AND_CITIES,
  getCitiesForCountry,
  type GlobalRegion,
} from '../data/globalNetwork';

interface CountryCitySelectProps {
  country: string;
  city: string;
  usState?: string;
  onCountryChange: (country: string) => void;
  onCityChange: (city: string) => void;
  onUsStateChange?: (state: string) => void;
  countryLabel?: string;
  cityLabel?: string;
  stateLabel?: string;
  countryPlaceholder?: string;
  cityPlaceholder?: string;
  required?: boolean;
  showRegionGroups?: boolean;
  showUsStateSelect?: boolean;
  regionFilter?: 'All' | GlobalRegion;
  layout?: 'grid-2' | 'grid-3' | 'inline';
  className?: string;
  selectClassName?: string;
  labelClassName?: string;
  idPrefix?: string;
}

export function CountryCitySelect({
  country,
  city,
  usState = '',
  onCountryChange,
  onCityChange,
  onUsStateChange,
  countryLabel = 'Country',
  cityLabel = 'City',
  stateLabel = 'U.S. State',
  countryPlaceholder = 'Select Country (100 Countries)',
  cityPlaceholder = 'Select City',
  required = false,
  showRegionGroups = true,
  showUsStateSelect = true,
  regionFilter = 'All',
  layout = 'grid-2',
  className = '',
  selectClassName = 'w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:border-[#c59b38] focus:outline-none',
  labelClassName = 'block text-xs font-semibold text-slate-700 mb-1',
  idPrefix = 'wbc-loc',
}: CountryCitySelectProps) {
  const isUsa = country === 'United States' || country === 'US';
  const showState = showUsStateSelect && isUsa;

  const availableCountries =
    regionFilter === 'All'
      ? GLOBAL_COUNTRIES
      : GLOBAL_COUNTRIES.filter((c) => c.region === regionFilter);

  const cities = getCitiesForCountry(country, showState ? usState : undefined);

  const handleCountry = (nextCountry: string) => {
    onCountryChange(nextCountry);
    onUsStateChange?.('');
    onCityChange('');
  };

  const handleUsState = (nextState: string) => {
    onUsStateChange?.(nextState);
    onCityChange('');
  };

  const containerClass =
    layout === 'inline'
      ? 'flex flex-col sm:flex-row gap-3'
      : showState
        ? 'grid grid-cols-1 sm:grid-cols-3 gap-3'
        : layout === 'grid-3'
          ? 'grid grid-cols-1 sm:grid-cols-3 gap-3'
          : 'grid grid-cols-1 sm:grid-cols-2 gap-3';

  const regionOrder = GLOBAL_REGIONS.filter((r): r is GlobalRegion => r !== 'All');

  return (
    <div className={`${containerClass} ${className}`}>
      <div className="min-w-0 flex-1">
        {countryLabel && (
          <label htmlFor={`${idPrefix}-country`} className={labelClassName}>
            {countryLabel}
            {required ? ' *' : ''}
          </label>
        )}
        <select
          id={`${idPrefix}-country`}
          required={required}
          value={country}
          onChange={(e) => handleCountry(e.target.value)}
          className={selectClassName}
        >
          <option value="">{countryPlaceholder}</option>
          {showRegionGroups && regionFilter === 'All'
            ? regionOrder.map((reg) => {
                const items = availableCountries.filter((c) => c.region === reg);
                if (items.length === 0) return null;
                return (
                  <optgroup key={reg} label={reg}>
                    {items.map((c) => (
                      <option key={c.code} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </optgroup>
                );
              })
            : availableCountries.map((c) => (
                <option key={c.code} value={c.name}>
                  {c.name}
                </option>
              ))}
        </select>
      </div>

      {showState && (
        <div className="min-w-0 flex-1">
          {stateLabel && (
            <label htmlFor={`${idPrefix}-state`} className={labelClassName}>
              {stateLabel}
            </label>
          )}
          <select
            id={`${idPrefix}-state`}
            value={usState}
            onChange={(e) => handleUsState(e.target.value)}
            className={selectClassName}
          >
            <option value="">All 50 U.S. States</option>
            {US_STATES_AND_CITIES.map((s) => (
              <option key={s.state} value={s.state}>
                {s.state}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="min-w-0 flex-1">
        {cityLabel && (
          <label htmlFor={`${idPrefix}-city`} className={labelClassName}>
            {cityLabel}
            {required ? ' *' : ''}
          </label>
        )}
        <select
          id={`${idPrefix}-city`}
          required={required}
          disabled={!country || cities.length === 0}
          value={city}
          onChange={(e) => onCityChange(e.target.value)}
          className={`${selectClassName} disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed`}
        >
          <option value="">
            {!country
              ? 'Select country first'
              : cities.length === 0
                ? 'No cities found'
                : `${cityPlaceholder} (${cities.length})`}
          </option>
          {cities.map((ct) => (
            <option key={ct} value={ct}>
              {ct}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
