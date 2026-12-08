
import { eventsExplorerCategories } from '../data/eventsCategories';

interface Props {
  variant?: 'onIvory' | 'onForest';
  speed?: number;
}

export default function Marquee({
  speed = 32,
}: Props) {
  const brands =
    eventsExplorerCategories.find(
      (category) => category.id === 'events'
    )?.brands ?? [];

  const track = [...brands, ...brands];

  return (
    <div className="w-full overflow-hidden select-none">
      <div
        className="flex w-max items-center gap-14 animate-marquee"
        style={{ animationDuration: `${speed}s` }}
      >
        {track.map((brand, i) => (
          <div
            key={`${brand.name}-${i}`}
            className="flex h-20 w-36 shrink-0 items-center justify-center md:w-44"
          >
            <img
              src={brand.logo}
              alt={brand.name}
              className="max-h-14 max-w-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
