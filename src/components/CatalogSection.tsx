import { useState } from 'react';
import {
  Bookmark,
  ChevronRight,
  Headphones,
  MessageCircle,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { SHOP_BOUTIQUE_IDS } from '../data/products';
import {
  CurrencyCode,
  Product,
  ProductCategory,
  SortOption,
} from '../types/shop';
import { formatPrice } from '../utils/format';
import { MaturityChoice } from './HomeMarketSection';
import { ProductVisual } from './ProductVisual';
import { BotanicalDecor } from './BotanicalDecor';

type BoutiqueTab =
  | 'Tout'
  | 'Fruits'
  | 'Paniers Diaspora'
  | 'Édition Export'
  | 'Favoris';

interface CatalogSectionProps {
  products: Product[];
  allProducts: Product[];
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  selectedCategory: 'Tout' | 'Favoris' | ProductCategory;
  onSelectCategory: (category: 'Tout' | 'Favoris' | ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product, maturity?: MaturityChoice) => void;
  onBackToHome: () => void;
  onComposeGiftBasket: () => void;
  onOpenAssistant: () => void;
}

const BADGE_HIGHLIGHT_IDS = new Set([
  'madd-casamance',
]);

export function CatalogSection({
  products,
  allProducts,
  currency,
  onCurrencyChange,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  wishlistIds,
  onToggleWishlist,
  onOpenProduct,
  onQuickAdd,
  onBackToHome,
  onComposeGiftBasket,
  onOpenAssistant,
}: CatalogSectionProps) {
  const [globalMaturityMode, setGlobalMaturityMode] = useState<
    'immediate' | 'progressive'
  >('immediate');
  const [maturityOverrides, setMaturityOverrides] = useState<
    Record<string, MaturityChoice>
  >({});
  const [localTab, setLocalTab] = useState<BoutiqueTab>(() => {
    if (
      selectedCategory === 'Fruits frais' ||
      selectedCategory === 'Cueillettes sauvages'
    ) {
      return 'Fruits';
    }
    return selectedCategory;
  });

  const activeTab: BoutiqueTab =
    selectedCategory === 'Fruits frais' ||
    selectedCategory === 'Cueillettes sauvages'
      ? localTab === 'Fruits'
        ? 'Fruits'
        : selectedCategory === 'Fruits frais'
          ? 'Fruits'
          : 'Fruits'
      : selectedCategory === 'Tout' && localTab === 'Fruits'
        ? 'Fruits'
        : selectedCategory;

  const handleTabClick = (tab: BoutiqueTab) => {
    setLocalTab(tab);
    if (tab === 'Fruits') {
      onSelectCategory('Tout');
    } else {
      onSelectCategory(tab);
    }
  };

  const defaultMaturity: MaturityChoice =
    globalMaturityMode === 'immediate'
      ? "À manger aujourd'hui"
      : 'Dans 3 jours';

  const getMaturity = (productId: string): MaturityChoice =>
    maturityOverrides[productId] ?? defaultMaturity;

  const setProductMaturity = (productId: string, choice: MaturityChoice) => {
    setMaturityOverrides((prev) => ({ ...prev, [productId]: choice }));
  };

  const handleGlobalMaturityClick = (mode: 'immediate' | 'progressive') => {
    setGlobalMaturityMode(mode);
    setMaturityOverrides({});
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  let displayedProducts: Product[];
  if (
    activeTab === 'Tout' &&
    normalizedQuery === '' &&
    sortBy === 'featured'
  ) {
    displayedProducts = SHOP_BOUTIQUE_IDS.map((id) =>
      allProducts.find((p) => p.id === id),
    ).filter((p): p is Product => Boolean(p));
  } else if (activeTab === 'Fruits') {
    const fruitsList = allProducts.filter((p) => {
      const isFruit =
        p.category === 'Fruits frais' || p.category === 'Cueillettes sauvages';
      if (!isFruit) return false;
      if (!normalizedQuery) return true;
      return (
        p.name.toLowerCase().includes(normalizedQuery) ||
        p.wolofName.toLowerCase().includes(normalizedQuery) ||
        p.origin.toLowerCase().includes(normalizedQuery) ||
        p.shortDescription.toLowerCase().includes(normalizedQuery)
      );
    });
    if (sortBy === 'price-asc') {
      displayedProducts = [...fruitsList].sort(
        (a, b) => a.priceXof - b.priceXof,
      );
    } else if (sortBy === 'price-desc') {
      displayedProducts = [...fruitsList].sort(
        (a, b) => b.priceXof - a.priceXof,
      );
    } else {
      displayedProducts = fruitsList;
    }
  } else {
    displayedProducts = products;
  }

  const secondaryCurrency: CurrencyCode = currency === 'XOF' ? 'EUR' : 'XOF';

  const tabs: Array<{ id: BoutiqueTab; label: string }> = [
    { id: 'Tout', label: 'Tous' },
    { id: 'Fruits', label: 'Fruits' },
    { id: 'Paniers Diaspora', label: 'Paniers Teranga' },
    { id: 'Édition Export', label: 'Coffrets' },
    { id: 'Favoris', label: `Favoris (${wishlistIds.length})` },
  ];

  return (
    <section id="collections" className="relative min-h-[80vh] overflow-x-clip bg-sandika-boutique-section py-10 lg:py-14">
      <BotanicalDecor variant="light" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Fil d'Ariane + Devise */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Fil d’Ariane"
            className="flex items-center gap-2 text-xs text-[#6B655D]"
          >
            <button
              type="button"
              onClick={onBackToHome}
              className="cursor-pointer font-medium text-[#57524C] transition-colors hover:text-[#1C1917]"
            >
              Accueil
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-[#8E877D]" aria-hidden="true" />
            <span className="font-semibold text-[#1C1917]">Boutique</span>
          </nav>

          <div
            role="group"
            aria-label="Choisir la devise"
            className="grid w-[168px] grid-cols-2 gap-1 rounded-xl border border-[#E5DEC9] bg-white p-1 shadow-2xs"
          >
            <button
              type="button"
              onClick={() => onCurrencyChange('XOF')}
              className={`inline-flex h-8 w-full cursor-pointer items-center justify-center rounded-lg px-2 text-xs font-semibold whitespace-nowrap transition-all ${
                currency === 'XOF'
                  ? 'bg-[#163414] text-white'
                  : 'text-[#57524C] hover:text-[#1C1917]'
              }`}
            >
              FCFA
            </button>
            <button
              type="button"
              onClick={() => onCurrencyChange('EUR')}
              className={`inline-flex h-8 w-full cursor-pointer items-center justify-center rounded-lg px-2 text-xs font-semibold whitespace-nowrap transition-all ${
                currency === 'EUR'
                  ? 'bg-[#163414] text-white'
                  : 'text-[#57524C] hover:text-[#1C1917]'
              }`}
            >
              EUR €
            </button>
          </div>
        </div>

        {/* Titre principal */}
        <div className="mt-5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl">
              Notre boutique
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#57524C]">
              Des fruits gorgés de soleil, sélectionnés chaque matin pour leur
              goût et leur fraîcheur incomparable.
            </p>
          </div>

          <div className="relative w-full md:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#6B655D]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Mangue, dank, bouye, bissap..."
              aria-label="Rechercher un fruit"
              className="h-10 w-full rounded-xl border border-[#E5DFD2] bg-white pr-8 pl-9 text-xs text-[#1C1917] placeholder:text-[#8E877D] focus:border-[#3B7A21] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Effacer la recherche"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-[#6B655D] hover:text-[#1C1917]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Barre filtres catégories + Maturité + Trier par */}
        <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filtrer la boutique"
            className="flex flex-wrap items-center gap-2"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabClick(tab.id)}
                  className={`inline-flex h-10 cursor-pointer items-center justify-center rounded-xl px-4 text-[13px] font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#163414] text-white shadow-[0_6px_14px_-6px_rgba(22,52,20,0.45)]'
                      : 'border border-[#E5DEC9] bg-white text-[#44403C] hover:border-[#163414]/40 hover:text-[#1C1917]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Sélecteur Maturité : Immédiate / Progressive (masqué sur les Coffrets) */}
            {activeTab !== 'Édition Export' && (
              <div className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#E5DEC9] bg-white pl-3.5 pr-1">
                <span className="text-xs font-medium text-[#57524C]">
                  Maturité :
                </span>
                <div className="grid w-[204px] grid-cols-2 gap-1">
                  <button
                    type="button"
                    onClick={() => handleGlobalMaturityClick('immediate')}
                    className={`h-8 w-full cursor-pointer rounded-lg px-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                      globalMaturityMode === 'immediate'
                        ? 'bg-[#DCF0D1] text-[#245614]'
                        : 'text-[#57524C] hover:text-[#1C1917]'
                    }`}
                  >
                    Immédiate
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGlobalMaturityClick('progressive')}
                    className={`h-8 w-full cursor-pointer rounded-lg px-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                      globalMaturityMode === 'progressive'
                        ? 'bg-[#DCF0D1] text-[#245614]'
                        : 'text-[#57524C] hover:text-[#1C1917]'
                    }`}
                  >
                    Progressive
                  </button>
                </div>
              </div>
            )}

            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Trier par prix"
              className="h-10 cursor-pointer rounded-xl border border-[#E5DEC9] bg-white px-3.5 text-[13px] font-semibold text-[#1C1917] focus:border-[#3B7A21] focus:outline-none"
            >
              <option value="featured">Trier par : Sélection</option>
              <option value="price-asc">Trier par : Prix croissant</option>
              <option value="price-desc">Trier par : Prix décroissant</option>
            </select>
          </div>
        </div>

        {/* Double carte bannière éditoriale : Offrir un panier Teranga + Une question ? */}
        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#DCE9CE] bg-[#EDF4E3] p-6 sm:flex-row sm:items-center sm:p-7 lg:col-span-8">
            <div className="max-w-lg">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#2F681B]">
                PRÈS DU CŒUR, MÊME DE LOIN
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold leading-tight text-[#1C1917] sm:text-[28px]">
                Offrir un panier Teranga à vos proches
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#57524C]">
                Faites livrer le meilleur du Sénégal directement à leur porte à
                Dakar. Indiquez leur numéro WhatsApp, on s’occupe de la
                surprise.
              </p>
            </div>

            <button
              type="button"
              onClick={onComposeGiftBasket}
              className="inline-flex h-11 w-fit shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#C4420E] px-6 text-center text-[13px] font-semibold text-white shadow-[0_12px_24px_-8px_rgba(196,66,14,0.48)] whitespace-nowrap transition-all hover:-translate-y-0.5 hover:bg-[#A63509] active:scale-[0.98]"
            >
              Composer un panier cadeau
            </button>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E7E2D8] bg-white p-6 text-center lg:col-span-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E3F1D8] text-[#2F681B]">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 font-sans text-base font-bold text-[#1C1917]">
              Une question ?
            </h3>
            <p className="mt-1 max-w-xs text-[13px] leading-relaxed text-[#57524C]">
              Besoin d’un conseil en français ou wolof ? Notre équipe vous
              répond.
            </p>
            <button
              type="button"
              onClick={onOpenAssistant}
              className="mt-4 inline-flex h-11 w-full max-w-[230px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#3B7A21]/50 bg-white px-5 text-[13px] font-semibold text-[#163414] whitespace-nowrap transition-colors hover:border-[#163414] hover:bg-[#EDF4E3]"
            >
              <Headphones className="h-4 w-4 text-[#2F681B]" aria-hidden="true" />
              <span>Assistant FR / WO</span>
            </button>
          </div>
        </div>

        {/* Grille 4 colonnes fidèle à la maquette */}
        {displayedProducts.length === 0 ? (
          <div
            id="catalog-grid"
            className="mt-10 rounded-2xl border border-[#E7E2D8] bg-white px-6 py-14 text-center"
          >
            <p className="font-serif text-2xl text-[#1C1917]">
              Aucun fruit trouvé pour cette recherche
            </p>
            <p className="mt-2 text-sm text-[#6B655D]">
              Essayez un nom en français ou en wolof (ex. mango, dank, bouye,
              màdd).
            </p>
            <button
              type="button"
              onClick={() => {
                handleTabClick('Tout');
                onSearchChange('');
                onSortChange('featured');
              }}
              className="mt-5 min-h-[40px] cursor-pointer rounded-lg bg-[#C4420E] px-5 py-2 text-xs font-semibold text-white hover:bg-[#A63509]"
            >
              Tout afficher
            </button>
          </div>
        ) : (
          <div
            key={`${activeTab}-${sortBy}-${globalMaturityMode}`}
            id="catalog-grid"
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {displayedProducts.map((product, idx) => {
              const isSaved = wishlistIds.includes(product.id);
              const isCoffret = product.category === 'Édition Export';
              const selectedMaturity = getMaturity(product.id);
              const showBadge =
                product.inStock === false ||
                BADGE_HIGHLIGHT_IDS.has(product.id);
              const weightDisplay =
                product.variants[0]?.weightLabel ?? product.packingDetails;

              return (
                <article
                  key={product.id}
                  style={{ animationDelay: `${Math.min(idx, 11) * 35}ms` }}
                  className="animate-sandika-rise group flex flex-col overflow-hidden rounded-2xl border border-[#EFEAE0] bg-white p-3.5 shadow-[0_10px_28px_-16px_rgba(25,59,23,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-16px_rgba(25,59,23,0.22)]"
                >
                  {/* Photo produit 4:3 */}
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

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={
                        isSaved
                          ? `Retirer ${product.name} des favoris`
                          : `Ajouter ${product.name} aux favoris`
                      }
                      aria-pressed={isSaved}
                      className={`absolute top-2.5 right-2.5 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/95 text-[#1C1917] shadow-xs transition-all hover:bg-[#163414] hover:text-white ${
                        isSaved
                          ? 'opacity-100'
                          : 'opacity-0 group-hover:opacity-100 focus:opacity-100'
                      }`}
                    >
                      <Bookmark
                        className="h-3.5 w-3.5"
                        fill={isSaved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  {/* Contenu carte */}
                  <div className="flex flex-1 flex-col justify-between px-1 pt-3.5 pb-0.5">
                    <div>
                      <h3 className="font-sans text-[15px] font-bold leading-snug text-[#1C1917]">
                        <button
                          type="button"
                          onClick={() => onOpenProduct(product)}
                          className="cursor-pointer text-left transition-colors hover:text-[#C4420E]"
                        >
                          {product.name}
                        </button>
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-[#44403C]">
                        {weightDisplay}
                      </p>

                      {/* Sélecteur Votre maturité (masqué pour les Coffrets prêts à déguster) */}
                      {isCoffret ? (
                        <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#57524C]">
                          {product.shortDescription}
                        </p>
                      ) : (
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
                                  onClick={() =>
                                    setProductMaturity(product.id, choice)
                                  }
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
                      )}
                    </div>

                    {/* Prix & Bouton + */}
                    <div className="mt-4 flex items-end justify-between border-t border-[#F2EDE3] pt-3">
                      <div>
                        <span className="block text-[17px] font-extrabold tracking-tight tabular-nums text-[#1C1917]">
                          {formatPrice(product.priceXof, currency)}
                        </span>
                        <span className="block text-[11.5px] font-medium tabular-nums text-[#6B655D]">
                          ≈ {formatPrice(product.priceXof, secondaryCurrency)}
                        </span>
                      </div>

                      <button
                        type="button"
                        disabled={product.inStock === false}
                        onClick={() =>
                          onQuickAdd(
                            product,
                            isCoffret ? undefined : selectedMaturity,
                          )
                        }
                        aria-label={
                          product.inStock === false
                            ? `${product.name} épuisé aujourd’hui`
                            : isCoffret
                              ? `Ajouter ${product.name} au panier`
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
        )}
      </div>
    </section>
  );
}
