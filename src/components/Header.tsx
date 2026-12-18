import { ShoppingCart, Store } from 'lucide-react';
import { useFirebaseAuth } from '../contexts/FirebaseAuthContext';
import { SANDIKA_LOGO_PATH } from '../data/products';
import { ProductCategory } from '../types/shop';

interface HeaderProps {
  cartCount: number;
  activeView: 'home' | 'shop' | 'baskets' | 'compose' | 'assistant' | 'admin';
  basketStep?: 1 | 2 | 3 | 4;
  selectedCategory: 'Tout' | 'Favoris' | ProductCategory;
  onOpenCart: () => void;
  onOpenAssistant: () => void;
  onOpenAdmin: () => void;
  onGoHome: () => void;
  onGoSection: (sectionId: string) => void;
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
  onOpenAdmin,
  onGoHome,
  onGoSection,
  onNavigateCategory,
  onOpenGiftFlow,
}: HeaderProps) {
  const { authReady, isAdmin } = useFirebaseAuth();
  const isShopMarketActive =
    activeView === 'shop' && selectedCategory !== 'Paniers Diaspora';
  const isShopBasketsActive =
    (activeView === 'baskets' && basketStep === 1) ||
    (activeView === 'shop' && selectedCategory === 'Paniers Diaspora');
  const isGiftFlowActive = activeView === 'baskets' && basketStep >= 2;

  return (
    <header className="sticky top-0 z-30 bg-white">
      {/* Bandeau vert forêt supérieur */}
      <div className="bg-[#163414] px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-white">
        DU MARCHÉ À VOTRE PORTE &nbsp;•&nbsp; Livraison express en 2h à Dakar
      </div>

      {/* Barre de navigation principale */}
      <div className="border-b border-[#EFECE4]">
        <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between gap-4 px-5 lg:gap-8 lg:px-12">
          {/* Gauche : Logo SANDIKA délices + signature */}
          <button
            type="button"
            onClick={onGoHome}
            aria-label="SANDIKA délices — Retour à l’accueil"
            className="flex cursor-pointer flex-col items-start text-left shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E64815]"
          >
            <img
              src={SANDIKA_LOGO_PATH}
              alt="SANDIKA délices"
              className="h-8 w-auto object-contain md:h-9"
            />
            <span className="mt-0.5 hidden text-[8.5px] font-semibold uppercase tracking-[0.12em] text-[#57524C] lg:block">
              Le goût du marché, le cœur du Sénégal
            </span>
          </button>

          {/* Centre : Accueil / Boutique / Le marché / Nos paniers / Offrir à mes proches */}
          <nav
            aria-label="Navigation principale"
            className="flex items-center gap-4 overflow-x-auto text-xs font-medium text-[#44403C] sm:gap-6 sm:text-[13px] lg:gap-8"
          >
            <button
              type="button"
              onClick={onGoHome}
              aria-current={activeView === 'home' ? 'page' : undefined}
              className={`cursor-pointer border-b-2 py-1.5 transition-colors hover:text-[#1C1917] whitespace-nowrap shrink-0 ${
                activeView === 'home'
                  ? 'border-[#E64815] font-semibold text-[#1C1917]'
                  : 'border-transparent'
              }`}
            >
              Accueil
            </button>

            <button
              type="button"
              onClick={() => onNavigateCategory('Tout')}
              aria-current={isShopMarketActive ? 'page' : undefined}
              className={`cursor-pointer border-b-2 py-1.5 transition-colors hover:text-[#1C1917] whitespace-nowrap shrink-0 ${
                isShopMarketActive
                  ? 'border-[#E64815] font-semibold text-[#1C1917]'
                  : 'border-transparent'
              }`}
            >
              Boutique
            </button>

            <button
              type="button"
              onClick={() => onGoSection('le-marche-du-jour')}
              className="cursor-pointer border-b-2 border-transparent py-1.5 transition-colors hover:text-[#1C1917] whitespace-nowrap shrink-0"
            >
              Le marché
            </button>

            <button
              type="button"
              onClick={() => onNavigateCategory('Paniers Diaspora')}
              aria-current={isShopBasketsActive ? 'page' : undefined}
              className={`cursor-pointer border-b-2 py-1.5 transition-colors hover:text-[#1C1917] whitespace-nowrap shrink-0 ${
                isShopBasketsActive
                  ? 'border-[#E64815] font-semibold text-[#1C1917]'
                  : 'border-transparent'
              }`}
            >
              Nos paniers
            </button>

            <button
              type="button"
              onClick={onOpenGiftFlow}
              aria-current={isGiftFlowActive ? 'page' : undefined}
              className={`cursor-pointer border-b-2 py-1.5 transition-colors hover:text-[#275514] whitespace-nowrap shrink-0 ${
                isGiftFlowActive
                  ? 'border-[#2F681B] font-semibold text-[#2F681B]'
                  : 'border-transparent font-medium text-[#3B7A21]'
              }`}
            >
              Offrir à mes proches
            </button>
          </nav>

          {/* Droite : Français / Wolof + Admin (si connecté admin) + Mon panier */}
          <div className="flex items-center gap-3 shrink-0 sm:gap-5">
            <button
              type="button"
              onClick={onOpenAssistant}
              aria-current={activeView === 'assistant' ? 'page' : undefined}
              className={`hidden cursor-pointer border-b-2 py-1.5 text-xs transition-colors hover:text-[#1C1917] sm:inline-block whitespace-nowrap shrink-0 sm:text-[13px] ${
                activeView === 'assistant'
                  ? 'border-[#2F681B] font-semibold text-[#1C1917]'
                  : 'border-transparent font-medium text-[#57524C]'
              }`}
            >
              Français &nbsp;/&nbsp; Wolof
            </button>

            {authReady && isAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                aria-current={activeView === 'admin' ? 'page' : undefined}
                className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-all active:scale-[0.97] whitespace-nowrap shrink-0 ${
                  activeView === 'admin'
                    ? 'border-[#193B17] bg-[#193B17] text-white'
                    : 'border-[#DCE9D2] bg-[#EDF4E7]/80 text-[#2F681B] hover:border-[#193B17] hover:bg-[#EDF4E7]'
                }`}
              >
                <Store className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Admin</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Ouvrir mon panier (${cartCount} article${cartCount > 1 ? 's' : ''})`}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[#E7E2D8] bg-[#F4F1EA] px-4 py-2 text-xs font-semibold text-[#1C1917] shadow-2xs transition-all duration-200 hover:bg-[#EAE3D5] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E64815]"
            >
              <ShoppingCart className="h-4 w-4 text-[#1C1917]" aria-hidden="true" />
              <span>Mon panier</span>
              <span key={cartCount} className="animate-sandika-pop tabular-nums">
                ({cartCount})
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
