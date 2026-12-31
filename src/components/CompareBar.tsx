import {useEffect} from 'react';
import {Scale, Star, X} from 'lucide-react';
import {Link} from 'react-router-dom';
import {BIKES} from '../data/bikes';
import {useStore} from '../context/StoreContext';
import {formatPrice} from '../utils/format';
import {ProductVisual} from './ProductVisual';

export function CompareBar() {
  const {compareIds, toggleCompare, clearCompare, isCompareOpen, setCompareOpen, addToCart} =
    useStore();

  const bikes = compareIds
    .map((id) => BIKES.find((b) => b.id === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  useEffect(() => {
    if (!isCompareOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCompareOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCompareOpen, setCompareOpen]);

  if (bikes.length === 0) return null;

  const specRows: {label: string; render: (b: (typeof bikes)[number]) => string}[] = [
    {label: 'Price', render: (b) => formatPrice(b.price)},
    {label: 'Category', render: (b) => b.category},
    {label: 'Brand', render: (b) => b.brand},
    {label: 'Frame Material', render: (b) => b.specs.frameMaterial},
    {label: 'Gears', render: (b) => b.specs.gears},
    {label: 'Brakes', render: (b) => b.specs.brakes},
    {label: 'Wheel Size', render: (b) => b.specs.wheelSize},
    {label: 'Weight', render: (b) => b.specs.weight},
    {
      label: 'Suspension / Motor',
      render: (b) => b.specs.motor ?? b.specs.suspension ?? b.specs.fork ?? '—',
    },
    {label: 'Battery Range', render: (b) => b.specs.batteryRange ?? '—'},
    {label: 'Warranty', render: (b) => b.specs.warranty ?? '2-Year Standard'},
  ];

  return (
    <>
      {/* Floating bottom tray */}
      <div className="fixed bottom-4 left-1/2 z-30 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 rounded-lg border border-hairline bg-ink px-4 py-3 text-white shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Scale className="h-4 w-4 shrink-0 text-[#E65C39]" />
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold">Compare ({bikes.length}/3):</span>
              {bikes.map((bike) => (
                <span key={bike.id} className="inline-flex items-center gap-1 text-neutral-300">
                  <span>{bike.name}</span>
                  <button
                    type="button"
                    onClick={() => toggleCompare(bike.id)}
                    aria-label={`Remove ${bike.name} from compare`}
                    className="cursor-pointer text-neutral-400 hover:text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={clearCompare}
              className="cursor-pointer px-2 py-1.5 text-xs font-medium text-neutral-300 hover:text-white"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="cursor-pointer rounded-md bg-accent px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap hover:bg-accent-hover"
            >
              Compare Side-by-Side
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isCompareOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Compare bicycles"
        >
          <button
            type="button"
            aria-label="Close comparison"
            onClick={() => setCompareOpen(false)}
            className="absolute inset-0 cursor-default bg-ink/50 backdrop-blur-[2px]"
          />
          <div className="clean-scroll relative max-h-[88vh] w-full max-w-5xl overflow-y-auto rounded-lg border border-hairline bg-surface shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-hairline bg-surface px-6 py-4">
              <div>
                <h2 className="font-display text-xl font-bold text-ink">Compare Models</h2>
                <p className="text-xs text-ink-muted">
                  Side-by-side specifications for up to 3 selected items
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison modal"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-ink-muted hover:bg-studio hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-x-auto p-6">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr>
                    <th className="w-40 pb-4 align-bottom text-xs font-medium text-ink-muted">
                      Specification
                    </th>
                    {bikes.map((bike) => (
                      <th key={bike.id} className="w-1/3 px-3 pb-4 align-top font-normal">
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-studio">
                          <ProductVisual
                            src={bike.image}
                            alt={bike.name}
                            accessoryKind={bike.accessoryKind}
                            colorHex={bike.colors[0]?.hex}
                            imagePosition={bike.imagePosition}
                          />
                          <button
                            type="button"
                            onClick={() => toggleCompare(bike.id)}
                            aria-label={`Remove ${bike.name}`}
                            className="absolute top-2 right-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded bg-surface/90 text-ink hover:bg-ink hover:text-white"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <Link
                          to={`/bike/${bike.slug}`}
                          onClick={() => setCompareOpen(false)}
                          className="mt-3 block font-display text-base font-semibold text-ink hover:text-accent"
                        >
                          {bike.name}
                        </Link>
                        <div className="mt-1 flex items-center gap-1 text-xs text-ink-muted tabular-nums">
                          <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                          <span className="font-medium text-ink">{bike.rating.toFixed(1)}</span>
                          <span>({bike.reviewCount})</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline border-t border-hairline">
                  {specRows.map((row) => (
                    <tr key={row.label}>
                      <th className="py-3 pr-4 text-xs font-medium text-ink-muted">{row.label}</th>
                      {bikes.map((bike) => (
                        <td
                          key={bike.id}
                          className={`px-3 py-3 text-sm text-ink ${
                            row.label === 'Price' ? 'font-mono font-semibold tabular-nums' : ''
                          }`}
                        >
                          {row.render(bike)}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="py-4" />
                    {bikes.map((bike) => (
                      <td key={bike.id} className="px-3 py-4">
                        <button
                          type="button"
                          disabled={bike.stockCount <= 0}
                          onClick={() => {
                            addToCart(bike, {
                              color: bike.colors[0].name,
                              colorHex: bike.colors[0].hex,
                              size: bike.sizes.includes('M') ? 'M' : bike.sizes[0],
                            });
                            setCompareOpen(false);
                          }}
                          className="w-full cursor-pointer rounded-md bg-ink px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:bg-studio disabled:text-ink-muted"
                        >
                          {bike.stockCount <= 0 ? 'Out of Stock' : 'Add to Cart'}
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
