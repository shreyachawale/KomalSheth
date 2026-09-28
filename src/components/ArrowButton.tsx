import { ArrowUpRight } from 'lucide-react';

interface Props {
  onClick?: () => void;
  variant?: 'onImage' | 'onIvory' | 'onForest';
  size?: number;
  className?: string;
  label?: string;
}

const VARIANT_CLASSES: Record<NonNullable<Props['variant']>, string> = {
  onImage: 'bg-paper text-forest group-hover:bg-forest group-hover:text-paper',
  onIvory: 'bg-forest text-paper hover:bg-forest-600',
  onForest: 'bg-paper text-forest hover:bg-linen-50',
};

export default function ArrowButton({
  onClick,
  variant = 'onImage',
  size = 44,
  className = '',
  label = 'View more',
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      style={{ width: size, height: size }}
      className={`inline-flex items-center justify-center rounded-full transition-colors duration-300 flex-shrink-0 ${VARIANT_CLASSES[variant]} ${className}`}
    >
      <ArrowUpRight size={Math.round(size * 0.42)} strokeWidth={1.75} />
    </button>
  );
}
