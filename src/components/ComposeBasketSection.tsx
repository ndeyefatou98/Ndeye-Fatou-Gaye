import { ArrowLeft, ArrowRight, Layers, LayoutGrid, Plus, ShoppingBag } from 'lucide-react';
import {
  FRUIT_CATEGORIES_SHOWCASE,
  FRUIT_COMPOSER_CARDS,
  PRODUCTS,
} from '../data/products';
import { CartItem, CurrencyCode, Product, ProductCategory } from '../types/shop';
import { formatPrice } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface ComposeBasketSectionProps {
  products: Product[];
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  cart: CartItem[];
  onQuickAddFruit: (product: Product) => void;
  onOpenProduct: (product: Product) => void;
  onOpenCategoryInShop: (category: 'Tout' | ProductCategory) => void;
  onOpenCart: () => void;
  onBackToHome: () => void;
}

export function ComposeBasketSection({
  products,
  currency,
  onCurrencyChange,
  cart,
  onQuickAddFruit,
  onOpenProduct,
  onOpenCategoryInShop,
  onOpenCart,
  onBackToHome,
}: ComposeBasketSectionProps) {
  const basketShowcase = FRUIT_CATEGORIES_SHOWCASE.find(
    (item) => item.category === 'Paniers Diaspora',
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotalXof = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) return sum;
    const variant =
      product.variants.find((v) => v.id === item.variantId) ??
      product.variants[0];
    return sum + (product.priceXof + (variant?.priceDeltaXof ?? 0)) * item.quantity;
  }, 0);

  const getProductCartQty = (productId: string) =>
    cart
      .filter((item) => item.productId === productId)
      .reduce((sum, item) => sum + item.quantity, 0);

  const fruitVarCount = FRUIT_COMPOSER_CARDS.filter((c) => c.productId).length;
  const readyBasketsCount = PRODUCTS.filter(
    (p) => p.category === 'Paniers Diaspora',
  ).length;

  return (
    <section className="bg-sandika-catalog min-h-[78vh] py-10 lg:py-14">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Barre supérieure : Retour + Devise + Lien Boutique */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[#E7E2D8] bg-white px-3.5 text-xs font-semibold text-[#1C1917] shadow-[0_4px_12px_-6px_rgba(25,59,23,0.18)] transition-all hover:-translate-x-0.5 hover:border-[#193B17]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#E64815]" aria-hidden="true" />
              <span>Retour à l’accueil</span>
            </button>

            <p className="text-xs text-[#6B655D]">
              Accueil <span aria-hidden="true">/</span>{' '}
              <span className="font-semibold text-[#1C1917]">
                Composer un panier
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Choisir la devise"
              className="grid grid-cols-2 rounded-lg border border-[#E7E2D8] bg-[#F6F3EC] p-1 shadow-[0_4px_12px_-6px_rgba(25,59,23,0.14)]"
            >
              <button
                type="button"
                onClick={() => onCurrencyChange('XOF')}
                className={`inline-flex h-[32px] min-w-[68px] cursor-pointer items-center justify-center rounded-md px-3 text-xs font-semibold transition-all whitespace-nowrap ${
                  currency === 'XOF'
                    ? 'bg-[#193B17] text-white shadow-sm'
                    : 'text-[#57524C] hover:text-[#1C1917]'
                }`}
              >
                FCFA
              </button>
              <button
                type="button"
                onClick={() => onCurrencyChange('EUR')}
                className={`inline-flex h-[32px] min-w-[68px] cursor-pointer items-center justify-center rounded-md px-3 text-xs font-semibold transition-all whitespace-nowrap ${
                  currency === 'EUR'
                    ? 'bg-[#193B17] text-white shadow-sm'
                    : 'text-[#57524C] hover:text-[#1C1917]'
                }`}
              >
                EUR €
              </button>
            </div>

            <button
              type="button"
              onClick={() => onOpenCategoryInShop('Tout')}
              className="inline-flex h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#DCE9D2] bg-[#EDF4E7]/85 px-3.5 text-xs font-semibold text-[#2F681B] shadow-[0_6px_16px_-6px_rgba(25,59,23,0.18)] transition-all hover:bg-[#EDF4E7] whitespace-nowrap"
            >
              <span>Tout le marché</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Titre centré + filets décoratifs inspirés de l’aperçu Catégories */}
        <div className="mt-8 border-b border-[#E64815]/35 pb-6 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3B7A21]">
            COMPOSEZ VOTRE PANIER SUR MESURE · MARCHÉ SANDIKA
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl">
            Catégories de fruits
          </h1>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#57524C]">
            Choisissez vos fruits à la carte — mangues, solom, sidèm, ditakh,
            madd, coco lait — avec le bouton{' '}
            <span className="font-semibold text-[#E64815]">+</span> ou touchez
            une carte pour sélectionner le format souhaité.
          </p>
        </div>

        {/* Grille 6 colonnes style mosaïque Catégories avec titre ambre et sous-titre blanc */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {FRUIT_COMPOSER_CARDS.map((card, idx) => {
            const product = card.productId
              ? products.find((p) => p.id === card.productId)
              : undefined;
            const qtyInCart = product ? getProductCartQty(product.id) : 0;

            const priceDisplay = product
              ? formatPrice(product.priceXof, currency)
              : formatPrice(7500, currency);

            return (
              <div
                key={card.id}
                style={{ animationDelay: `${Math.min(idx, 11) * 45}ms` }}
                className="animate-sandika-rise group relative aspect-[4/3] overflow-hidden rounded-xl bg-[#EFEBE2] shadow-[0_14px_30px_-16px_rgba(25,59,23,0.28)] ring-1 ring-[#E7E2D8] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-14px_rgba(25,59,23,0.38)]"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (product) {
                      onOpenProduct(product);
                    } else if (card.targetCategory) {
                      onOpenCategoryInShop(card.targetCategory);
                    }
                  }}
                  aria-label={
                    product
                      ? `Choisir le format pour ${card.shortTitle}`
                      : `Explorer ${card.shortTitle}`
                  }
                  className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E64815]"
                >
                  {product ? (
                    <ProductVisual
                      product={product}
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                    />
                  ) : (
                    <img
                      src={basketShowcase?.imageSrc ?? ''}
                      alt={basketShowcase?.imageAlt ?? card.shortTitle}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                    />
                  )}

                  {/* Scrim sombre doux pour contraste optimal du texte doré et blanc */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/35 via-55% to-black/10"
                  />

                  {/* Titre doré et compteur blanc en bas à gauche */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-3.5">
                    <h2 className="font-sans text-sm font-bold leading-tight text-[#F5B82E] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] sm:text-[15px]">
                      {card.shortTitle}
                    </h2>
                    <p className="mt-1 flex items-center gap-1.5 text-[11px] font-semibold tabular-nums text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                      <span
                        aria-hidden="true"
                        className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5B82E]"
                      />
                      <span className="truncate">
                        {card.subtitlePrefix} · {priceDisplay}
                      </span>
                    </p>
                  </div>
                </button>

                {/* Indicateur discret si déjà présent dans le panier */}
                {qtyInCart > 0 && (
                  <span className="pointer-events-none absolute top-2.5 left-2.5 z-20 rounded-md bg-[#193B17]/95 px-2 py-0.5 text-[10px] font-bold tabular-nums text-white shadow-sm">
                    ×{qtyInCart} au panier
                  </span>
                )}

                {/* Bouton + rapide pour composer son panier en un clic */}
                {product && product.inStock !== false && (
                  <button
                    type="button"
                    onClick={() => onQuickAddFruit(product)}
                    aria-label={`Ajouter ${card.shortTitle} au panier`}
                    title={`Ajouter ${card.shortTitle} au panier`}
                    className="absolute top-2.5 right-2.5 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-[#E64815] text-white shadow-[0_6px_16px_-4px_rgba(230,72,21,0.7)] transition-all hover:scale-105 hover:bg-[#CC3B0D] active:scale-95"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Bandeau récapitulatif vert forêt façon bannière Catégories + action directe panier */}
        <div className="mt-10 overflow-hidden rounded-2xl bg-gradient-to-r from-[#193B17] via-[#1F4B1C] to-[#133011] px-6 py-7 text-white shadow-[0_22px_50px_-18px_rgba(25,59,23,0.45)] sm:px-10 sm:py-8">
          <div className="grid grid-cols-1 items-center gap-6 text-center md:grid-cols-3">
            <div className="flex flex-col items-center">
              <LayoutGrid className="h-6 w-6 text-[#F5B82E]" aria-hidden="true" />
              <p className="mt-2 font-serif text-3xl font-semibold tabular-nums text-white">
                {fruitVarCount}
              </p>
              <p className="mt-0.5 text-xs text-white/80">
                Fruits &amp; saveurs à la carte
              </p>
            </div>

            <div className="flex flex-col items-center border-y border-white/15 py-4 md:border-x md:border-y-0 md:py-0">
              <Layers className="h-6 w-6 text-[#F5B82E]" aria-hidden="true" />
              <p className="mt-2 font-serif text-3xl font-semibold tabular-nums text-white">
                {readyBasketsCount}
              </p>
              <p className="mt-0.5 text-xs text-white/80">
                Paniers Teranga tout prêts
              </p>
            </div>

            <div className="flex flex-col items-center">
              <ShoppingBag className="h-6 w-6 text-[#F5B82E]" aria-hidden="true" />
              <p className="mt-2 font-serif text-3xl font-semibold tabular-nums text-white">
                {cartCount}
              </p>
              <p className="mt-0.5 text-xs text-white/85 tabular-nums">
                {cartCount > 0
                  ? `${formatPrice(cartSubtotalXof, currency)} dans votre panier`
                  : 'Votre panier en cours'}
              </p>

              <button
                type="button"
                onClick={cartCount > 0 ? onOpenCart : () => onOpenCategoryInShop('Paniers Diaspora')}
                className="mt-3.5 inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg bg-[#E64815] px-5 py-2 text-xs font-semibold text-white shadow-[0_8px_18px_-6px_rgba(230,72,21,0.65)] transition-all hover:-translate-y-0.5 hover:bg-[#CC3B0D] active:scale-[0.98]"
              >
                <span>
                  {cartCount > 0
                    ? `Valider mon panier (${cartCount})`
                    : 'Voir nos paniers tout prêts'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
