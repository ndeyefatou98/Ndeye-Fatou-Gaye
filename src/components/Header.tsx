import { ShoppingCart } from 'lucide-react';
import { SANDIKA_LOGO_PATH } from '../data/products';
import { ProductCategory } from '../types/shop';

interface HeaderProps {
  cartCount: number;
  activeView: 'home' | 'shop' | 'baskets' | 'compose' | 'conseils' | 'assistant' | 'admin';
  basketStep?: 1 | 2 | 3 | 4;
  selectedCategory: 'Tout' | 'Favoris' | ProductCategory;
  onOpenCart: () => void;
  onOpenAssistant: () => void;
  onOpenConseils: () => void;
  onGoHome: () => void;
  onNavigateCategory: (category: 'Tout' | ProductCategory) => void;
  onOpenGiftFlow: () => void;
}

export function Header({
  cartCount,
  activeView,
  basketStep = 1,
  selectedCategory,
  onOpenCart,
  onOpenAssistant,
  onOpenConseils,
  onGoHome,
  onNavigateCategory,
  onOpenGiftFlow,
}: HeaderProps) {
  const isShopMarketActive =
    activeView === 'shop' && selectedCategory !== 'Paniers Diaspora';
  const isShopBasketsActive =
    (activeView === 'baskets' && basketStep === 1) ||
    (activeView === 'shop' && selectedCategory === 'Paniers Diaspora');
  const isGiftFlowActive = activeView === 'baskets' && basketStep >= 2;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md">
      {/* Bandeau vert forêt supérieur */}
      <div className="bg-[#163414] px-4 py-1.5 text-center text-[11px] font-medium tracking-[0.04em] text-[#EDF4E7]">
        Du marché à votre porte, livraison express en 2h à Dakar
      </div>

      {/* Barre de navigation principale */}
      <div className="shadow-[0_1px_14px_-8px_rgba(22,52,20,0.18)]">
        <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between gap-4 px-4 lg:gap-6 lg:px-10">
          {/* Gauche : Logo SANDIKA délices */}
          <button
            type="button"
            onClick={onGoHome}
            aria-label="SANDIKA délices — Retour à l’accueil"
            className="flex shrink-0 cursor-pointer flex-col items-start text-left whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9420D]"
          >
            <img
              src={SANDIKA_LOGO_PATH}
              alt="SANDIKA délices"
              className="h-9 w-auto object-contain"
            />
          </button>

          {/* Centre : Navigation épurée sans barre de défilement grise */}
          <nav
            aria-label="Navigation principale"
            className="flex min-w-0 items-center gap-4 overflow-x-auto text-[13px] font-medium text-[#4A453E] [scrollbar-width:none] sm:gap-5 lg:gap-7 lg:text-[13.5px] [&::-webkit-scrollbar]:hidden"
          >
            <button
              type="button"
              onClick={onGoHome}
              aria-current={activeView === 'home' ? 'page' : undefined}
              className={`shrink-0 cursor-pointer border-b-2 py-2 whitespace-nowrap transition-colors duration-200 hover:text-[#1C1917] ${
                activeView === 'home'
                  ? 'border-[#C9420D] font-semibold text-[#1C1917]'
                  : 'border-transparent'
              }`}
            >
              Accueil
            </button>

            <button
              type="button"
              onClick={() => onNavigateCategory('Tout')}
              aria-current={isShopMarketActive ? 'page' : undefined}
              className={`shrink-0 cursor-pointer border-b-2 py-2 whitespace-nowrap transition-colors duration-200 hover:text-[#1C1917] ${
                isShopMarketActive
                  ? 'border-[#C9420D] font-semibold text-[#1C1917]'
                  : 'border-transparent'
              }`}
            >
              Boutique
            </button>

            <button
              type="button"
              onClick={() => onNavigateCategory('Paniers Diaspora')}
              aria-current={isShopBasketsActive ? 'page' : undefined}
              className={`shrink-0 cursor-pointer border-b-2 py-2 whitespace-nowrap transition-colors duration-200 hover:text-[#1C1917] ${
                isShopBasketsActive
                  ? 'border-[#C9420D] font-semibold text-[#1C1917]'
                  : 'border-transparent'
              }`}
            >
              Nos paniers
            </button>

            <button
              type="button"
              onClick={onOpenConseils}
              aria-current={activeView === 'conseils' ? 'page' : undefined}
              className={`shrink-0 cursor-pointer border-b-2 py-2 whitespace-nowrap transition-colors duration-200 hover:text-[#1C1917] ${
                activeView === 'conseils'
                  ? 'border-[#C9420D] font-semibold text-[#1C1917]'
                  : 'border-transparent'
              }`}
            >
              Conseils &amp; Bienfaits
            </button>

            <button
              type="button"
              onClick={onOpenGiftFlow}
              aria-current={isGiftFlowActive ? 'page' : undefined}
              className={`shrink-0 cursor-pointer border-b-2 py-2 whitespace-nowrap transition-colors duration-200 hover:text-[#163414] ${
                isGiftFlowActive
                  ? 'border-[#2F681B] font-semibold text-[#163414]'
                  : 'border-transparent font-medium text-[#2F681B]'
              }`}
            >
              Offrir à mes proches
            </button>
          </nav>

          {/* Droite : Français / Wolof + Mon panier */}
          <div className="flex shrink-0 items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={onOpenAssistant}
              aria-current={activeView === 'assistant' ? 'page' : undefined}
              className={`hidden shrink-0 cursor-pointer border-b-2 py-2 text-[13px] whitespace-nowrap transition-colors duration-200 hover:text-[#1C1917] sm:inline-block ${
                activeView === 'assistant'
                  ? 'border-[#2F681B] font-semibold text-[#1C1917]'
                  : 'border-transparent font-medium text-[#57524C]'
              }`}
            >
              Français / Wolof
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Ouvrir mon panier (${cartCount} article${cartCount > 1 ? 's' : ''})`}
              className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-[#DFD8CA] bg-[#F6F3EC] px-4 text-[13px] font-semibold text-[#1C1917] shadow-[0_2px_8px_-4px_rgba(25,59,23,0.12)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[#163414]/35 hover:bg-[#EDE8DD] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9420D]"
            >
              <ShoppingCart className="h-4 w-4 text-[#163414]" aria-hidden="true" />
              <span>Mon panier</span>
              <span
                key={cartCount}
                className="animate-sandika-pop inline-flex min-w-[20px] items-center justify-center rounded-md bg-[#163414] px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-white"
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
