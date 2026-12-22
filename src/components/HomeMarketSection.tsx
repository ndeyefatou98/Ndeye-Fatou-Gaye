import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import {
  HOME_DAILY_MARKET_IDS,
  HOME_SHOWCASE_COFFRET_IDS,
  HOME_SHOWCASE_PANIER_IDS,
} from '../data/products';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { CurrencyCode, Product } from '../types/shop';
import { formatPrice } from '../utils/format';
import { ProductVisual } from './ProductVisual';
import { BotanicalDecor } from './BotanicalDecor';

export type MaturityChoice = "À manger aujourd'hui" | 'Dans 3 jours';

interface HomeMarketSectionProps {
  products: Product[];
  currency: CurrencyCode;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product, maturity?: MaturityChoice) => void;
  onOpenFullShop: () => void;
  onOpenCoffrets?: () => void;
  onOpenBaskets?: () => void;
}

const BADGE_VISIBLE_IDS = new Set([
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
  onOpenCoffrets,
  onOpenBaskets,
}: HomeMarketSectionProps) {
  const { ref, isVisible } = useScrollReveal(0.06);
  const [maturityByProduct, setMaturityByProduct] = useState<
    Record<string, MaturityChoice>
  >({});

  const dailyMarketProducts = HOME_DAILY_MARKET_IDS.map((id) =>
    products.find((p) => p.id === id),
  ).filter((p): p is Product => Boolean(p));

  const showcaseCoffrets = HOME_SHOWCASE_COFFRET_IDS.map((id) =>
    products.find((p) => p.id === id),
  ).filter((p): p is Product => Boolean(p));

  const showcasePaniers = HOME_SHOWCASE_PANIER_IDS.map((id) =>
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
      className="relative overflow-x-clip border-t border-[#E8E1D2] bg-sandika-market-section py-16 lg:py-22"
    >
      <BotanicalDecor variant="light" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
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
              Le soleil se savoure de saison
            </h2>
            <p className="mt-1.5 text-sm text-[#6B655D]">
              Des fruits généreux, la maturité qui vous ressemble.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenFullShop}
            className="group inline-flex h-10 w-fit shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-[#D4DFC6] bg-white px-4 text-[13px] font-semibold text-[#163414] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[#163414]"
          >
            <span>Tous les fruits</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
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
                              className={`h-8 cursor-pointer rounded-lg border px-2.5 text-[11px] whitespace-nowrap transition-colors ${
                                isSelected
                                  ? 'border-[#B4D3A0] bg-[#E0F0D5] font-semibold text-[#1F4E11]'
                                  : 'border-[#E6E0D4] bg-[#FCFBF8] font-medium text-[#57524C] hover:border-[#C5BFB2] hover:bg-white hover:text-[#1C1917]'
                              }`}
                            >
                              {choice}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Prix & Bouton + */}
                  <div className="mt-4 flex items-end justify-between border-t border-[#F2EDE3] pt-3">
                    <div>
                      <span className="block text-[17px] font-bold tracking-tight tabular-nums text-[#1C1917]">
                        {formatPrice(product.priceXof, currency)}
                      </span>
                      <span className="block text-[11.5px] font-medium tabular-nums text-[#6B655D]">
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
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white transition-all duration-200 ${
                        product.inStock === false
                          ? 'cursor-not-allowed bg-[#D8D2C5] text-[#6B655D]'
                          : 'cursor-pointer bg-[#C9420D] shadow-[0_8px_18px_-6px_rgba(201,66,13,0.5)] hover:scale-105 hover:bg-[#AA3508] active:scale-95'
                      }`}
                    >
                      <Plus className="h-[18px] w-[18px]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Coffrets prêts à déguster & Paniers Teranga d'exception */}
        {(showcaseCoffrets.length > 0 || showcasePaniers.length > 0) && (
          <div className="mt-16 border-t border-[#E6DFD0] pt-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C4420E]">
                  À offrir ou partager
                </p>
                <h2 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
                  Coffrets &amp; Paniers d’exception
                </h2>
                <p className="mt-1.5 text-sm text-[#6B655D]">
                  Des coffrets gourmands prêts à déguster et des corbeilles généreuses préparées à la main.
                </p>
              </div>

              <div className="grid w-full grid-cols-1 gap-2.5 sm:w-auto sm:min-w-[388px] sm:grid-cols-2">
                {onOpenCoffrets && (
                  <button
                    type="button"
                    onClick={onOpenCoffrets}
                    className="group inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D4DFC6] bg-white px-4 text-[13px] font-semibold text-[#163414] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[#163414]"
                  >
                    <span>Voir les 13 coffrets</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                )}
                {onOpenBaskets && (
                  <button
                    type="button"
                    onClick={onOpenBaskets}
                    className="group inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#163414] bg-[#163414] px-4 text-[13px] font-semibold text-white whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[#234E1E] hover:bg-[#234E1E]"
                  >
                    <span>Voir les 12 paniers</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[...showcaseCoffrets, ...showcasePaniers].map((product, idx) => {
                const isCoffret = product.category === 'Édition Export';
                return (
                  <article
                    key={product.id}
                    style={{ transitionDelay: `${Math.min(idx, 7) * 45}ms` }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#EFEAE0] bg-white p-3.5 shadow-[0_10px_28px_-16px_rgba(25,59,23,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-16px_rgba(25,59,23,0.22)]"
                  >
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

                      <span
                        className={`pointer-events-none absolute top-2.5 left-2.5 z-10 rounded-md px-2.5 py-1 text-[10.5px] font-bold shadow-2xs ${
                          isCoffret
                            ? 'bg-[#163414] text-white'
                            : 'bg-[#C4420E] text-white'
                        }`}
                      >
                        {isCoffret ? 'Coffret' : 'Panier Teranga'}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between px-1 pt-3.5 pb-0.5">
                      <div>
                        <h3 className="font-sans text-[15px] font-semibold leading-snug text-[#1C1917]">
                          <button
                            type="button"
                            onClick={() => onOpenProduct(product)}
                            className="cursor-pointer text-left transition-colors hover:text-[#C4420E]"
                          >
                            {product.name}
                          </button>
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#57524C]">
                          {product.shortDescription}
                        </p>
                      </div>

                      <div className="mt-4 flex items-end justify-between border-t border-[#F2EDE3] pt-3">
                        <div>
                          <span className="block text-[17px] font-bold tracking-tight tabular-nums text-[#1C1917]">
                            {formatPrice(product.priceXof, currency)}
                          </span>
                          <span className="block text-[11.5px] font-medium tabular-nums text-[#6B655D]">
                            ≈ {formatPrice(product.priceXof, secondaryCurrency)}
                          </span>
                        </div>

                        <button
                          type="button"
                          disabled={product.inStock === false}
                          onClick={() => onQuickAdd(product, undefined)}
                          aria-label={`Ajouter ${product.name} au panier`}
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white transition-all duration-200 ${
                            product.inStock === false
                              ? 'cursor-not-allowed bg-[#D8D2C5] text-[#6B655D]'
                              : 'cursor-pointer bg-[#C9420D] shadow-[0_8px_18px_-6px_rgba(201,66,13,0.5)] hover:scale-105 hover:bg-[#AA3508] active:scale-95'
                          }`}
                        >
                          <Plus className="h-[18px] w-[18px]" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
