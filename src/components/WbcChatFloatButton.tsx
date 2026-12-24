import { MessageSquareText } from 'lucide-react';

const WBC_CHAT_GOLD_LOGO = '/assets/aistudio/beautful_logo_35b5849b.png';

interface WbcChatButtonProps {
  onClick: () => void;
}

/**
 * Glossy round WBC International Chat badge with dark metallic gold border,
 * matched cleanly to the WhatsApp orb height.
 */
function WbcChatOrbCore({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const outerSize =
    size === 'lg'
      ? 'w-[96px] h-[96px] sm:w-[116px] sm:h-[116px]'
      : 'w-[68px] h-[68px] sm:w-[72px] sm:h-[72px]';
  const badgeSize =
    size === 'lg'
      ? 'w-9 h-9 -bottom-0.5 -right-0.5 border-2'
      : 'w-6 h-6 sm:w-[26px] sm:h-[26px] -bottom-0.5 -right-0.5 border-[1.5px]';
  const iconSize = size === 'lg' ? 'w-[18px] h-[18px]' : 'w-3 h-3 sm:w-3.5 sm:h-3.5';

  return (
    <span className={`relative flex items-center justify-center rounded-full ${outerSize}`}>
      {/* Soft expanding white halo ring */}
      <span
        className="animate-wa-ring absolute inset-0 rounded-full bg-white/45 pointer-events-none"
        aria-hidden="true"
      />

      {/* Round crisp white bezel frame */}
      <span className="relative flex items-center justify-center w-full h-full rounded-full p-[3px] bg-white shadow-[0_12px_28px_rgba(0,0,0,0.68),0_0_16px_rgba(255,255,255,0.45)]">
        {/* Inner deep midnight-indigo circular medallion */}
        <span className="relative flex items-center justify-center w-full h-full rounded-full overflow-hidden bg-[radial-gradient(circle_at_30%_22%,#1f1850_0%,#070c29_58%,#020410_100%)] shadow-[inset_0_2px_6px_rgba(255,255,255,0.22),inset_0_-4px_8px_rgba(0,0,0,0.92)] p-1">
          {/* Upper curved glass specular highlight */}
          <span
            className="absolute top-[2px] left-[16%] right-[16%] h-[34%] rounded-full bg-gradient-to-b from-white/28 via-white/8 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {/* Uploaded WBC International logo */}
          <img
            src={WBC_CHAT_GOLD_LOGO}
            alt="WBC International Chat"
            referrerPolicy="no-referrer"
            className="relative z-10 w-full h-full object-contain drop-shadow-[0_1px_4px_rgba(197,155,56,0.4)]"
          />

          {/* Sweeping diagonal light shine */}
          <span
            className="animate-wa-shine absolute inset-y-[-20%] w-[42%] bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none z-20"
            aria-hidden="true"
          />
        </span>
      </span>

      {/* Crisp text-chat bubble badge with white border */}
      <span
        className={`absolute z-30 rounded-full bg-gradient-to-br from-[#c59b38] via-[#8f6a14] to-[#4e3507] border-white text-[#fff6dc] flex items-center justify-center shadow-md ${badgeSize}`}
        aria-hidden="true"
      >
        <MessageSquareText className={iconSize} />
      </span>
    </span>
  );
}

/**
 * Floating WhatsApp-style circular button anchored cleanly above WhatsApp.
 */
export function WbcChatFloatButton({
  onClick,
  inline = false,
}: WbcChatButtonProps & { inline?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open WBC International Chat"
      className={`${
        inline ? 'relative' : 'wbc-wa-float fixed bottom-5 right-[92px] sm:right-[104px] z-40'
      } group flex flex-col items-center gap-1.5 select-none transition-transform duration-200 hover:-translate-y-1 hover:scale-105 active:scale-95 focus-visible:outline-none cursor-pointer notranslate`}
    >
      <WbcChatOrbCore size="md" />
      <span className="px-2.5 py-0.5 rounded-full bg-[#050f1e]/95 text-[#fccd6f] text-[10px] sm:text-[11px] font-bold tracking-wide leading-tight shadow-[0_6px_16px_rgba(5,15,30,0.45)] border-[1.5px] border-white whitespace-nowrap group-hover:bg-white group-hover:text-[#050f1e] group-hover:border-white transition-colors duration-200">
        WBC International Chat
      </span>
    </button>
  );
}
