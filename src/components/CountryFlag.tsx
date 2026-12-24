import type { FlagComponent } from 'country-flag-icons/react/3x2';
import {
  AE, AL, AM, AR, AT, AU, AZ, BA, BB, BD, BE, BG, BH, BN, BO, BR, BS, BT, BZ, CA, CH, CL,
  CN, CO, CR, CU, CY, CZ, DE, DK, DO, EC, EE, EG, ES, FI, FJ, FR, GB, GE, GR, GT, GY,
  HK, HN, HR, HT, HU, ID, IE, IQ, IR, IT, JM, JO, JP, KE, KG, KH, KR, KW, KZ, LA, LB,
  LK, LT, LU, LV, MA, ME, MN, MT, MV, MX, MY, NI, NL, NO, NP, NZ, OM, PA, PE, PH, PK,
  PL, PT, PY, QA, RO, RS, RU, SA, SE, SG, SI, SK, SR, SV, TH, TJ, TM, TR, TT, TW, TZ,
  UA, UG, US, UY, UZ, VE, VN, ZA, ZM,
} from 'country-flag-icons/react/3x2';

const FLAG_MAP: Record<string, FlagComponent> = {
  AE, AL, AM, AR, AT, AU, AZ, BA, BB, BD, BE, BG, BH, BN, BO, BR, BS, BT, BZ, CA, CH, CL,
  CN, CO, CR, CU, CY, CZ, DE, DK, DO, EC, EE, EG, ES, FI, FJ, FR, GB, GE, GR, GT, GY,
  HK, HN, HR, HT, HU, ID, IE, IQ, IR, IT, JM, JO, JP, KE, KG, KH, KR, KW, KZ, LA, LB,
  LK, LT, LU, LV, MA, ME, MN, MT, MV, MX, MY, NI, NL, NO, NP, NZ, OM, PA, PE, PH, PK,
  PL, PT, PY, QA, RO, RS, RU, SA, SE, SG, SI, SK, SR, SV, TH, TJ, TM, TR, TT, TW, TZ,
  UA, UG, US, UY, UZ, VE, VN, ZA, ZM,
};

interface CountryFlagProps {
  code: string;
  label?: string;
  className?: string;
}

export function CountryFlag({ code, label, className = 'w-6 h-4 rounded-[2px] shrink-0' }: CountryFlagProps) {
  const Flag = FLAG_MAP[code.toUpperCase()];
  if (!Flag) {
    return (
      <span
        className={`inline-flex items-center justify-center bg-slate-200 text-slate-700 text-[9px] font-mono font-semibold ${className}`}
        aria-label={label || code}
      >
        {code}
      </span>
    );
  }
  return <Flag aria-label={label || code} className={`shadow-xs ring-1 ring-black/10 ${className}`} />;
}
