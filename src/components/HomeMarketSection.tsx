import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { HOME_DAILY_MARKET_IDS } from '../data/products';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { CurrencyCode, Product } from '../types/shop';
import { formatPrice } from '../utils/format';
import { ProductVisual } from './ProductVisual';

export type MaturityChoice = "À manger aujourd'hui" | 'Dans 3 jours';

interface HomeMarketSectionProps {
  products: Product[];
  currency: CurrencyCode;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product, maturity: MaturityChoice) => void;
  onOpenFullShop: () => void;
}

const BADGE_VISIBLE_IDS = new Set([
  'mangue-kent-senegal',
  'corossol-thies',
  'madd-casamance',
  'papaye-locale-niayes',
  'solom-senegal',
]);

export function HomeMarketSection({
  products,
  currency,
  onOpenProduct,
  onQuickAdd,
  onOpenFullShop,
}: HomeMarketSectionProps) {
  const { ref, isVisible } = useScrollReveal(0.06);
  const [maturityByProduct, setMaturityByProduct] = useState<
    Record<string, MaturityChoice>
  >({});

  const dailyMarketProducts = HOME_DAILY_MARKET_IDS.map((id) =>
    products.find((p) => p.id === id),
  ).filter((p): p is Product => Boolean(p));

  const secondaryCurrency: CurrencyCode = currency === 'XOF' ? 'EUR' : 'XOF';

  const getMaturity = (productId: string): MaturityChoice =>
    maturityByProduct[productId] ?? "À manger aujourd'hui";

  const setMaturity = (productId: string, choice: MaturityChoice) => {
    setMaturityByProduct((prev) => ({ ...prev, [productId]: choice }));
  };

  return (
    <section
      ref={ref}
      id="le-marche-du-jour"
      className="border-t border-[#ECE6D9] bg-[#FAF6ED] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* En-tête éditorial fidèle à la maquette */}
        <div
          className={`flex flex-col justify-between gap-4 sm:flex-row sm:items-end transition-all duration-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3B7A21]">
              Le marché du jour
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
              Le soleil se savoure de saison.
            </h2>
            <p className="mt-1.5 text-sm text-[#6B655D]">
              Des fruits généreux, la maturité qui vous ressemble.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenFullShop}
            className="group inline-flex w-fit cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#2F681B] transition-colors hover:text-[#193B17] whitespace-nowrap shrink-0"
          >
            <span>Tous les fruits</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Grille 4 colonnes × 2 rangées (8 fruits du jour) */}
        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dailyMarketProducts.map((product, idx) => {
            const selectedMaturity = getMaturity(product.id);
            const showBadge =
              product.inStock === false || BADGE_VISIBLE_IDS.has(product.id);
            const weightDisplay =
              product.variants[0]?.weightLabel ?? product.shortDescription;

            return (
              <article
                key={product.id}
                style={{ transitionDelay: `${Math.min(idx, 7) * 50}ms` }}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#EFEAE0] bg-white p-3.5 shadow-[0_10px_28px_-16px_rgba(25,59,23,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-16px_rgba(25,59,23,0.22)] ${
                  isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-5 opacity-0'
                }`}
              >
                {/* Photo produit 4:3 avec angle arrondi */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F4F1EA]">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product)}
                    aria-label={`Voir ${product.name}`}
                    className="block h-full w-full cursor-pointer text-left"
                  >
                    <ProductVisual
                      product={product}
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </button>

                  {showBadge && (
                    <span
                      className={`pointer-events-none absolute top-2.5 left-2.5 z-10 rounded-md px-2.5 py-1 text-[10.5px] font-bold shadow-2xs ${
                        product.inStock === false
                          ? 'bg-[#1C1917] text-white'
                          : 'bg-[#F4A918] text-[#1C1917]'
                      }`}
                    >
                      {product.inStock === false
                        ? 'Épuisé aujourd’hui'
                        : product.statusText}
                    </span>
                  )}
                </div>

                {/* Corps de la carte */}
                <div className="flex flex-1 flex-col justify-between px-1 pt-3.5 pb-0.5">
                  <div>
                    <h3 className="font-sans text-[15px] font-semibold leading-snug text-[#1C1917]">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product)}
                        className="cursor-pointer text-left transition-colors hover:text-[#E64815]"
                      >
                        {product.name}
                      </button>
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#44403C]">
                      {weightDisplay}
                    </p>

                    {/* Sélecteur interactif Votre Maturité */}
                    <div className="mt-3.5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#57524C]">
                        Votre maturité
                      </p>
                      <div
                        role="group"
                        aria-label={`Maturité souhaitée pour ${product.name}`}
                        className="mt-1.5 flex flex-wrap items-center gap-1.5"
                      >
                        {(
                          ["À manger aujourd'hui", 'Dans 3 jours'] as const
                        ).map((choice) => {
                          const isSelected = selectedMaturity === choice;
                          return (
                            <button
                              key={choice}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => setMaturity(product.id, choice)}
                              className={`cursor-pointer rounded-md border px-2 py-1 text-[10.5px] transition-colors whitespace-nowrap ${
                                isSelected
                                  ? 'border-[#BED9AE] bg-[#DCF0D1] font-semibold text-[#245614]'
                                  : 'border-[#E6E0D4] bg-white font-medium text-[#57524C] hover:border-[#C5BFB2] hover:text-[#1C1917]'
                              }`}
                            >
                              {choice}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Prix & Bouton + orange */}
                  <div className="mt-4 flex items-end justify-between pt-2">
                    <div>
                      <span className="block text-base font-bold tabular-nums text-[#1C1917]">
                        {formatPrice(product.priceXof, currency)}
                      </span>
                      <span className="block text-[11px] font-medium tabular-nums text-[#57524C]">
                        ≈ {formatPrice(product.priceXof, secondaryCurrency)}
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={product.inStock === false}
                      onClick={() => onQuickAdd(product, selectedMaturity)}
                      aria-label={
                        product.inStock === false
                          ? `${product.name} épuisé aujourd’hui`
                          : `Ajouter ${product.name} (${selectedMaturity}) au panier`
                      }
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white transition-all duration-200 ${
                        product.inStock === false
                          ? 'cursor-not-allowed bg-[#D8D2C5] text-[#6B655D]'
                          : 'cursor-pointer bg-[#FF4D00] shadow-[0_8px_18px_-6px_rgba(255,77,0,0.55)] hover:scale-105 hover:bg-[#E04300] active:scale-95'
                      }`}
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
