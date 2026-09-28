interface Props {
  items: string[];
  variant?: 'onIvory' | 'onForest';
  speed?: number;
}

export default function Marquee({ items, variant = 'onIvory', speed = 32 }: Props) {
  const track = [...items, ...items];
  const textClass = variant === 'onIvory' ? 'text-ink-soft' : 'text-linen-200';
  const dotClass = variant === 'onIvory' ? 'text-ink-soft/40' : 'text-linen-500/50';

  return (
    <div className="overflow-hidden select-none" aria-hidden="false">
      <div
        className="flex w-max items-center gap-10 whitespace-nowrap animate-marquee"
        style={{ animationDuration: `${speed}s` }}
      >
        {track.map((item, i) => (
          <span key={i} className="flex items-center gap-10">
            <span
              className={`font-display italic text-xl md:text-2xl tracking-wide ${textClass}`}
            >
              {item}
            </span>
            <span className={`text-sm ${dotClass}`}>&#9670;</span>
          </span>
        ))}
      </div>
    </div>
  );
}
