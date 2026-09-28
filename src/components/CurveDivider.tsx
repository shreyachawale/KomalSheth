interface Props {
  fill?: string;
  className?: string;
}

/** A gentle curved transition, laid over the bottom edge of the section above it. */
export default function CurveDivider({ fill = '#F7F2E4', className = '' }: Props) {
  return (
    <div className={`absolute bottom-0 left-0 right-0 leading-[0] pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-full h-[40px] md:h-[64px]"
        aria-hidden="true"
      >
        <path d="M0,0 C 480,80 960,80 1440,0 L1440,80 L0,80 Z" fill={fill} />
      </svg>
    </div>
  );
}
