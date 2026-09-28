import { Sparkle } from 'lucide-react';

interface Props {
  text?: string;
  onClick?: () => void;
  className?: string;
}

export default function RotatingBadge({
  text = 'AVAILABLE FOR BOOKINGS • AVAILABLE FOR BOOKINGS • ',
  onClick,
  className = '',
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={text.trim()}
      className={`group relative w-[110px] h-[110px] flex items-center justify-center flex-shrink-0 ${className}`}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-spin-slow">
        <defs>
          <path id="badge-circle-path" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
        </defs>
        <text
          fill="currentColor"
          className="text-paper"
          textLength={232}
          lengthAdjust="spacingAndGlyphs"
        >
          <textPath href="#badge-circle-path" startOffset="0%">
            <tspan className="text-[9px]" style={{ letterSpacing: '0.02em' }} fontFamily="Inter, sans-serif">
              {text}
            </tspan>
          </textPath>
        </text>
      </svg>
      <span className="relative w-9 h-9 rounded-full bg-paper flex items-center justify-center text-forest group-hover:scale-110 transition-transform duration-300">
        <Sparkle size={16} strokeWidth={1.5} />
      </span>
    </button>
  );
}
