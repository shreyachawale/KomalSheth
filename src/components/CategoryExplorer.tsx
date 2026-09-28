import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import Grain from './Grain';

export interface ExplorerBrand {
  name: string;
  logo?: string;
}

export interface ExplorerCategory {
  id: string | number;
  title: string;
  icon: ReactNode;
  subcategories: string[];
  brands: ExplorerBrand[];
}

interface Props {
  categories: ExplorerCategory[];
  /** When true, wraps the explorer in its own dark forest panel — use this when the
   *  parent section already has a light (ivory) background. When false, the explorer
   *  assumes it is already sitting on a forest section background. */
  embedded?: boolean;
  label?: string;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');
}

const PALETTE = [
  { bg: '#3A4C31', light: '#EDEDDD' },
  { bg: '#465A3B', light: '#EDEDDD' },
  { bg: '#2C3D25', light: '#EDEDDD' },
  { bg: '#526644', light: '#EDEDDD' },
  { bg: '#243521', light: '#EDEDDD' },
];

export default function CategoryExplorer({ categories, embedded = false, label = 'Explore by Category' }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [imgError, setImgError] = useState<Record<string, boolean>>({});

  const activeCategory = selected !== null ? categories[selected] : null;
  const palette = selected !== null ? PALETTE[selected % PALETTE.length] : PALETTE[0];

  const content = (
    <>
      <p className="font-body text-xs font-semibold tracking-[0.25em] uppercase text-linen-300 mb-6 text-center">
        {label}
      </p>

      <div
        className={`grid gap-3 mb-8 ${
          categories.length <= 2
            ? 'grid-cols-1 sm:grid-cols-2 max-w-xl mx-auto'
            : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
        }`}
      >
        {categories.map((category, i) => {
          const categoryPalette = PALETTE[i % PALETTE.length];
          const isActive = selected === i;

          return (
            <button
              key={category.id}
              onClick={() => setSelected(isActive ? null : i)}
              className={`group relative rounded-2xl text-left transition-all duration-300 overflow-hidden focus:outline-none ${
                isActive ? 'shadow-xl scale-[1.02]' : 'bg-paper hover:-translate-y-0.5'
              }`}
              style={isActive ? { backgroundColor: categoryPalette.bg } : undefined}
            >
              <div className="px-5 pt-5 pb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300"
                  style={
                    isActive
                      ? { backgroundColor: 'rgba(255,255,255,0.15)', color: '#fff' }
                      : { backgroundColor: categoryPalette.light, color: categoryPalette.bg }
                  }
                >
                  {category.icon}
                </div>
                <h3
                  className="font-body font-semibold text-sm leading-snug transition-colors duration-300"
                  style={{ color: isActive ? '#fff' : '#20291B' }}
                >
                  {category.title}
                </h3>
                <p
                  className="font-body text-xs mt-1 transition-colors duration-300"
                  style={{ color: isActive ? 'rgba(255,255,255,0.65)' : '#59674F' }}
                >
                  {category.brands.length} brand{category.brands.length !== 1 ? 's' : ''}
                </p>
              </div>

              <div
                className="px-5 pb-4 flex justify-end transition-colors duration-300"
                style={{ color: isActive ? 'rgba(255,255,255,0.7)' : categoryPalette.bg }}
              >
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {activeCategory && (
        <div
          key={activeCategory.id}
          className="max-w-none rounded-[28px] overflow-hidden animate-fade-in bg-paper"
        >
          <div className="px-8 py-7 flex items-center gap-4" style={{ backgroundColor: palette.bg }}>
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: '#fff' }}
            >
              {activeCategory.icon}
            </div>
            <div>
              <h3 className="text-white font-medium text-xl leading-tight font-display">
                {activeCategory.title}
              </h3>
              <p className="text-white/60 text-sm font-body mt-0.5">
                {activeCategory.brands.length} brand
                {activeCategory.brands.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>

          <div className="px-8 py-8">
            {activeCategory.subcategories.length > 0 && (
              <div className="mb-8">
                <p className="text-xs font-body font-semibold uppercase tracking-widest mb-4 text-ink-soft">
                  Sub-categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeCategory.subcategories.map((subcategory) => (
                    <span
                      key={subcategory}
                      className="font-body text-sm px-4 py-1.5 rounded-full border font-medium"
                      style={{
                        borderColor: `${palette.bg}40`,
                        color: palette.bg,
                        backgroundColor: '#F2EDDD',
                      }}
                    >
                      {subcategory}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeCategory.subcategories.length > 0 && <div className="h-px bg-linen-200 mb-8" />}

            <div>
              <p className="text-xs font-body font-semibold uppercase tracking-widest mb-4 text-ink-soft">
                Brands
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {activeCategory.brands.map((brand) => (
                  <div
                    key={brand.name}
                    className="flex items-center gap-3 rounded-2xl border border-linen-200 bg-ivory px-4 py-3"
                  >
                    <div className="w-10 h-10 flex-shrink-0 rounded-lg overflow-hidden bg-white border border-linen-200 flex items-center justify-center">
                      {brand.logo && !imgError[brand.name] ? (
                        <img
                          src={brand.logo}
                          alt={brand.name}
                          className="w-8 h-8 object-contain"
                          onError={() =>
                            setImgError((previous) => ({ ...previous, [brand.name]: true }))
                          }
                        />
                      ) : (
                        <div
                          className="w-full h-full flex items-center justify-center text-white text-xs font-bold"
                          style={{ backgroundColor: palette.bg }}
                        >
                          {getInitials(brand.name)}
                        </div>
                      )}
                    </div>
                    <span className="font-body text-xs font-semibold text-ink leading-tight line-clamp-2">
                      {brand.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {!activeCategory && (
        <div className="text-center py-2">
          <p className="font-body text-xs text-linen-300 uppercase tracking-widest">
            Select a category to explore brands
          </p>
        </div>
      )}
    </>
  );

  if (!embedded) {
    return content;
  }

  return (
    <div className="relative rounded-[32px] bg-forest p-6 sm:p-8 md:p-10 overflow-hidden">
      <Grain />
      <div className="relative">{content}</div>
    </div>
  );
}
