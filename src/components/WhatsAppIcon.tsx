import { useId } from 'react';

export const WHATSAPP_NUMBER = '+923055544475';
export const WHATSAPP_DISPLAY = '+92 305 5544475';
export const WHATSAPP_URL =
  'https://wa.me/923055544475?text=Hello%20WBC%20International%2C%20I%20would%20like%20to%20inquire%20about%20membership%20and%20global%20collaboration.';

interface WhatsAppIconProps {
  className?: string;
  /** Use 'white' when placed inside the glossy green round floating orb. */
  variant?: 'glossy' | 'white';
}

/**
 * Official WhatsApp brand icon with glossy circular gradient finish (or crisp white glyph).
 */
export function WhatsAppIcon({ className = 'w-5 h-5', variant = 'glossy' }: WhatsAppIconProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `wa-grad-${uid}`;
  const glossId = `wa-gloss-${uid}`;

  const glyphPath =
    'M24 9.5C15.992 9.5 9.5 15.992 9.5 24c0 2.885.844 5.573 2.299 7.835l.358.556-1.486 5.429 5.588-1.466.535.318A14.42 14.42 0 0 0 24 38.5c8.008 0 14.5-6.492 14.5-14.5S32.008 9.5 24 9.5Zm-4.355 7.428c-.304-.676-.623-.69-.913-.702l-.778-.009c-.27 0-.71.102-1.082.507-.372.406-1.42 1.387-1.42 3.384 0 1.997 1.454 3.924 1.656 4.196.203.27 2.807 4.499 6.932 6.124 3.428 1.351 4.125 1.082 4.869 1.014.744-.068 2.401-.98 2.739-1.928.338-.947.338-1.758.237-1.928-.102-.169-.372-.27-.778-.473-.406-.203-2.401-1.185-2.773-1.32-.372-.135-.642-.203-.913.203-.271.406-1.048 1.32-1.285 1.59-.237.27-.474.304-.88.101-.406-.203-1.712-.631-3.261-2.013-1.205-1.074-2.019-2.402-2.256-2.807-.237-.406-.025-.625.178-.827.182-.181.406-.474.609-.71.203-.237.27-.406.406-.676.135-.271.068-.508-.034-.711-.102-.202-.89-2.21-1.251-3.003Z';

  if (variant === 'white') {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path fillRule="evenodd" clipRule="evenodd" d={glyphPath} fill="#FFFFFF" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="32%" cy="22%" r="78%">
          <stop offset="0%" stopColor="#69f59d" />
          <stop offset="48%" stopColor="#25D366" />
          <stop offset="100%" stopColor="#128C45" />
        </radialGradient>
        <linearGradient id={glossId} x1="24" y1="3" x2="24" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="21" fill={`url(#${gradId})`} stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.5" />
      <ellipse cx="24" cy="13.5" rx="14.5" ry="7.8" fill={`url(#${glossId})`} />
      <path fillRule="evenodd" clipRule="evenodd" d={glyphPath} fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Shiny round floating WhatsApp button with only "Chat me" label (no phone number shown).
 */
export function WhatsAppFloatButton({ inline = false }: { inline?: boolean } = {}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className={`${
        inline ? 'relative' : 'wbc-wa-float fixed bottom-5 right-5 z-40'
      } group flex flex-col items-center gap-1.5 select-none transition-transform duration-200 hover:-translate-y-1 hover:scale-105 active:scale-95 focus-visible:outline-none notranslate`}
    >
      <span className="relative flex items-center justify-center w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full">
        {/* Soft expanding dark emerald halo ring */}
        <span
          className="animate-wa-ring absolute inset-0 rounded-full bg-[#0a6b35]/65 pointer-events-none"
          aria-hidden="true"
        />

        {/* Glossy 3D circular dark green-shine orb */}
        <span className="relative flex items-center justify-center w-full h-full rounded-full overflow-hidden bg-[radial-gradient(circle_at_30%_20%,#1fb860_0%,#0b6e37_46%,#043b1d_100%)] ring-[2.5px] ring-white shadow-[0_12px_32px_rgba(4,59,29,0.72),0_4px_12px_rgba(5,15,30,0.38),inset_0_3px_8px_rgba(255,255,255,0.68),inset_0_-4px_10px_rgba(2,28,14,0.65)]">
          {/* Upper curved glass specular highlight */}
          <span
            className="absolute top-[3px] left-[14%] right-[14%] h-[44%] rounded-full bg-gradient-to-b from-white/70 via-white/18 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {/* Sweeping diagonal light shine */}
          <span
            className="animate-wa-shine absolute inset-y-[-20%] w-[46%] bg-gradient-to-r from-transparent via-white/65 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {/* Crisp pure white official WhatsApp glyph */}
          <WhatsAppIcon
            variant="white"
            className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 drop-shadow-[0_2px_4px_rgba(2,28,14,0.6)]"
          />
        </span>
      </span>

      {/* Glossy dark green-shine label showing "WhatsApp" */}
      <span className="relative overflow-hidden px-3 py-0.5 rounded-full bg-gradient-to-r from-[#043b1d] via-[#0b7a3d] to-[#043b1d] text-white text-[11px] font-bold tracking-wide leading-tight shadow-[0_6px_18px_rgba(4,59,29,0.6),inset_0_1px_2px_rgba(255,255,255,0.48)] border border-white/80 whitespace-nowrap group-hover:from-[#065229] group-hover:via-[#12964c] group-hover:to-[#065229] transition-all duration-200">
        WhatsApp
      </span>
    </a>
  );
}
