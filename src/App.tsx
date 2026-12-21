import { useCallback, useEffect, useMemo, useState } from 'react';
import { MessageSquareText } from 'lucide-react';
import { AssistantPage } from './components/AssistantPage';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { ComposeBasketSection } from './components/ComposeBasketSection';
import { ConseilsPage } from './components/ConseilsPage';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { DiasporaBasketsSection } from './components/DiasporaBasketsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HomeMarketSection, MaturityChoice } from './components/HomeMarketSection';
import { ProductModal } from './components/ProductModal';
import { StandAdminSection } from './components/StandAdminSection';
import {
  FREE_SHIPPING_THRESHOLD_XOF,
  PRODUCTS,
  STANDARD_SHIPPING_FEE_XOF,
} from './data/products';
import { auth } from './firebase';
import {
  fetchCatalogOverrides,
  generateTrackingCode,
  saveOrderToFirestore,
} from './services/ordersService';
import {
  CartItem,
  CurrencyCode,
  OrderConfirmation,
  OrderLineItem,
  PaymentStatus,
  Product,
  ProductCatalogOverride,
  ProductCategory,
  ShippingDetails,
  SortOption,
} from './types/shop';

const CART_STORAGE_KEY = 'sandika_delices_cart_v1';
const WISHLIST_STORAGE_KEY = 'sandika_delices_wishlist_v1';
const ORDER_STORAGE_KEY = 'sandika_delices_last_order_v1';
const CURRENCY_STORAGE_KEY = 'sandika_delices_currency_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(CART_STORAGE_KEY, []),
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, []),
  );
  const [lastOrder, setLastOrder] = useState<OrderConfirmation | null>(() =>
    readStorage<OrderConfirmation | null>(ORDER_STORAGE_KEY, null),
  );
  const [currency, setCurrency] = useState<CurrencyCode>(() =>
    readStorage<CurrencyCode>(CURRENCY_STORAGE_KEY, 'XOF'),
  );

  const isAdminUrl = () => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    const params = new URLSearchParams(window.location.search);
    return (
      path === '/admin' ||
      path === '/admin/' ||
      hash === '#admin' ||
      hash === '#/admin' ||
      params.get('admin') === '1'
    );
  };

  const [activeView, setActiveView] = useState<
    'home' | 'shop' | 'baskets' | 'compose' | 'conseils' | 'assistant' | 'admin'
  >(() => (isAdminUrl() ? 'admin' : 'home'));
  const [selectedCategory, setSelectedCategory] = useState<
    'Tout' | 'Favoris' | ProductCategory
  >('Tout');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [assistantLang, setAssistantLang] = useState<'fr' | 'wo'>('fr');
  const [assistantMode, setAssistantMode] = useState<'text' | 'audio'>('audio');
  const [catalogOverrides, setCatalogOverrides] = useState<
    Record<string, ProductCatalogOverride>
  >({});

  const [basketStep, setBasketStep] = useState<1 | 2 | 3 | 4>(1);
  const [basketFlowKey, setBasketFlowKey] = useState<number>(0);

  const refreshCatalogOverrides = useCallback(async () => {
    try {
      const overrides = await fetchCatalogOverrides();
      setCatalogOverrides(overrides);
    } catch {
      // Fall back gracefully to base catalog if offline
    }
  }, []);

  useEffect(() => {
    void refreshCatalogOverrides();
  }, [refreshCatalogOverrides]);

  useEffect(() => {
    const titles: Record<typeof activeView, string> = {
      home: 'Accueil — SANDIKA délices · Marché Sandika, Dakar',
      shop: 'Boutique — SANDIKA délices · Marché Sandika, Dakar',
      baskets:
        basketStep >= 2
          ? 'Offrir — Panier Teranga · SANDIKA délices'
          : 'Nos paniers · Offrir depuis la diaspora — SANDIKA délices',
      compose: 'Composer un panier — SANDIKA délices',
      conseils: 'Conseils & Bienfaits — SANDIKA délices',
      assistant: 'Assistant Français / Wólof — SANDIKA délices',
      admin: 'Espace Stand — SANDIKA délices',
    };
    document.title = titles[activeView];
  }, [activeView, basketStep]);

  const openAdminPanel = useCallback(() => {
    setActiveView('admin');
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 40);
  }, []);

  useEffect(() => {
    const handleLocationChange = () => {
      if (isAdminUrl()) {
        setActiveView('admin');
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (
        (event.ctrlKey || event.metaKey) &&
        event.shiftKey &&
        event.key.toLowerCase() === 'a'
      ) {
        event.preventDefault();
        openAdminPanel();
      }
    };
    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openAdminPanel]);

  const clearAdminHash = () => {
    if (typeof window === 'undefined') return;
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    const params = new URLSearchParams(window.location.search);
    const hasAdminQuery = params.get('admin') === '1';
    const hasAdminHash = hash === '#admin' || hash === '#/admin';
    const hasAdminPath = path === '/admin' || path === '/admin/';
    if (hasAdminHash || hasAdminQuery || hasAdminPath) {
      if (hasAdminQuery) params.delete('admin');
      const nextPath = hasAdminPath ? '/' : window.location.pathname;
      const nextSearch = params.toString() ? `?${params.toString()}` : '';
      window.history.replaceState(null, '', `${nextPath}${nextSearch}`);
    }
  };

  const navigateToHome = (scrollTargetId?: string) => {
    clearAdminHash();
    setActiveView('home');
    window.setTimeout(() => {
      if (scrollTargetId) {
        document
          .getElementById(scrollTargetId)
          ?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 40);
  };

  const navigateToShop = (
    category: 'Tout' | 'Favoris' | ProductCategory = 'Tout',
    nextCurrency?: CurrencyCode,
  ) => {
    clearAdminHash();
    setSelectedCategory(category);
    if (nextCurrency) {
      setCurrency(nextCurrency);
    }
    setActiveView('shop');
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 40);
  };

  const navigateToBaskets = (
    targetStep: 1 | 2 = 1,
    nextCurrency?: CurrencyCode,
  ) => {
    clearAdminHash();
    if (nextCurrency) {
      setCurrency(nextCurrency);
    }
    setBasketStep(targetStep);
    setBasketFlowKey((k) => k + 1);
    setActiveView('baskets');
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 40);
  };

  const navigateToCompose = () => {
    clearAdminHash();
    setActiveView('compose');
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 40);
  };

  const navigateToConseils = () => {
    clearAdminHash();
    setActiveView('conseils');
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 40);
  };

  const openAssistantWith = (
    lang: 'fr' | 'wo' = 'fr',
    mode: 'text' | 'audio' = 'audio',
  ) => {
    clearAdminHash();
    setAssistantLang(lang);
    setAssistantMode(mode);
    setActiveView('assistant');
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 40);
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistIds),
      );
    } catch {
      // Ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CURRENCY_STORAGE_KEY,
        JSON.stringify(currency),
      );
    } catch {
      // Ignore storage errors
    }
  }, [currency]);

  const liveProducts = useMemo<Product[]>(() => {
    return PRODUCTS.map((product) => {
      const ov = catalogOverrides[product.id];
      if (!ov) return { ...product, inStock: true };
      return {
        ...product,
        inStock: ov.inStock,
        priceXof:
          ov.priceXofOverride > 0 ? ov.priceXofOverride : product.priceXof,
        statusText: ov.badgeOverride.trim()
          ? ov.badgeOverride.trim()
          : product.statusText,
      };
    });
  }, [catalogOverrides]);

  const filteredProducts = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    const list = liveProducts.filter((product) => {
      if (selectedCategory === 'Favoris') {
        if (!wishlistIds.includes(product.id)) return false;
      } else if (
        selectedCategory !== 'Tout' &&
        product.category !== selectedCategory
      ) {
        return false;
      }

      if (!normalized) return true;
      return (
        product.name.toLowerCase().includes(normalized) ||
        product.wolofName.toLowerCase().includes(normalized) ||
        product.category.toLowerCase().includes(normalized) ||
        product.origin.toLowerCase().includes(normalized) ||
        product.shortDescription.toLowerCase().includes(normalized)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceXof - b.priceXof);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceXof - a.priceXof);
    }
    return list;
  }, [liveProducts, selectedCategory, searchQuery, sortBy, wishlistIds]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const handleAddToCart = (
    productId: string,
    variantId: string,
    quantity = 1,
    openCartAfter = true,
    maturityLabel?: string,
  ) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) =>
          item.productId === productId &&
          item.variantId === variantId &&
          (item.maturityLabel ?? '') === (maturityLabel ?? ''),
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === productId &&
          item.variantId === variantId &&
          (item.maturityLabel ?? '') === (maturityLabel ?? '')
            ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
            : item,
        );
      }
      return [...prev, { productId, variantId, quantity, maturityLabel }];
    });
    if (openCartAfter) {
      setIsCartOpen(true);
    }
  };

  const handleQuickAddWithMaturity = (
    product: Product,
    maturity?: MaturityChoice,
  ) => {
    const defaultVariant = product.variants[0]?.id ?? '';
    const cleanMaturity =
      product.category === 'Édition Export' ? undefined : maturity;
    handleAddToCart(product.id, defaultVariant, 1, true, cleanMaturity);
  };

  const handleQuickAddFromComposer = (product: Product) => {
    const defaultVariant = product.variants[0]?.id ?? '';
    handleAddToCart(product.id, defaultVariant, 1, false);
  };

  const handleUpdateQuantity = (
    productId: string,
    variantId: string,
    delta: number,
    maturityLabel?: string,
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId &&
          item.variantId === variantId &&
          (item.maturityLabel ?? '') === (maturityLabel ?? '')
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (
    productId: string,
    variantId: string,
    maturityLabel?: string,
  ) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.variantId === variantId &&
            (item.maturityLabel ?? '') === (maturityLabel ?? '')
          ),
      ),
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const placeOrderForItems = async (
    itemsToOrder: CartItem[],
    details: ShippingDetails,
    clearCartAfter: boolean,
  ): Promise<OrderConfirmation> => {
    const orderNumber = generateTrackingCode();

    let orderItems: OrderLineItem[] = itemsToOrder
      .map((item) => {
        const product = liveProducts.find((p) => p.id === item.productId);
        if (!product) return null;
        const variant =
          product.variants.find((v) => v.id === item.variantId) ??
          product.variants[0];
        const unitPriceXof = product.priceXof + (variant?.priceDeltaXof ?? 0);
        return {
          name: product.name,
          variantLabel: item.maturityLabel
            ? `${variant?.label ?? ''} · ${item.maturityLabel}`
            : (variant?.label ?? ''),
          quantity: item.quantity,
          unitPriceXof,
        };
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

    let subtotalXof = orderItems.reduce(
      (sum, item) => sum + item.unitPriceXof * item.quantity,
      0,
    );
    const isStandPickup = details.deliveryZone.startsWith('Retrait');
    let shippingXof =
      isStandPickup || subtotalXof >= FREE_SHIPPING_THRESHOLD_XOF
        ? 0
        : STANDARD_SHIPPING_FEE_XOF;
    let totalXof = subtotalXof + shippingXof;
    let paymentMode: 'gateway' | 'manual_whatsapp' = 'manual_whatsapp';
    let paymentStatus: PaymentStatus =
      details.paymentMethod === 'cod' ? 'cod' : 'awaiting_payment';
    let checkoutUrl: string | undefined;

    // Validation autoritaire des prix & initialisation Stripe/PayTech côté serveur
    try {
      const checkoutRes = await fetch('/api/checkout/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: itemsToOrder,
          deliveryZone: details.deliveryZone,
          paymentMethod: details.paymentMethod,
          orderNumber,
        }),
      });
      if (checkoutRes.ok) {
        const data = (await checkoutRes.json()) as {
          mode?: 'gateway' | 'manual_whatsapp';
          paymentStatus?: PaymentStatus;
          checkoutUrl?: string;
          subtotalXof?: number;
          shippingXof?: number;
          totalXof?: number;
          items?: OrderLineItem[];
        };
        if (Array.isArray(data.items) && data.items.length > 0) {
          orderItems = data.items;
        }
        if (typeof data.subtotalXof === 'number') subtotalXof = data.subtotalXof;
        if (typeof data.shippingXof === 'number') shippingXof = data.shippingXof;
        if (typeof data.totalXof === 'number') totalXof = data.totalXof;
        if (data.mode) paymentMode = data.mode;
        if (data.paymentStatus) paymentStatus = data.paymentStatus;
        if (
          typeof data.checkoutUrl === 'string' &&
          data.checkoutUrl.startsWith('https://')
        ) {
          checkoutUrl = data.checkoutUrl;
        }
      }
    } catch {
      // Poursuite propre en mode WhatsApp si hors-ligne
    }

    let orderId: string | undefined;
    let persistedOnline = false;
    const currentUser = auth.currentUser;
    if (currentUser && currentUser.emailVerified) {
      try {
        orderId = await saveOrderToFirestore({
          orderNumber,
          customerUid: currentUser.uid,
          details,
          subtotalXof,
          shippingXof,
          totalXof,
          items: orderItems,
        });
        persistedOnline = true;
      } catch {
        persistedOnline = false;
      }
    }

    const confirmation: OrderConfirmation = {
      orderId,
      orderNumber,
      createdAt: new Date().toISOString(),
      buyerType: details.buyerType,
      senderName: details.senderName.trim(),
      senderWhatsapp: details.senderWhatsapp.trim(),
      recipientName: details.recipientName.trim(),
      recipientPhone: details.recipientPhone.trim(),
      deliveryZone: details.deliveryZone,
      paymentMethod: details.paymentMethod,
      paymentStatus,
      status: 'pending',
      paymentMode,
      checkoutUrl,
      persistedOnline,
      subtotalXof,
      shippingXof,
      totalXof,
      items: orderItems,
    };

    setLastOrder(confirmation);
    if (clearCartAfter) {
      setCart([]);
    }
    try {
      window.localStorage.setItem(
        ORDER_STORAGE_KEY,
        JSON.stringify(confirmation),
      );
    } catch {
      // Ignore storage errors
    }
    return confirmation;
  };

  const handlePlaceOrder = (details: ShippingDetails) =>
    placeOrderForItems(cart, details, true);

  const handlePlaceGiftOrder = (
    itemsToOrder: CartItem[],
    details: ShippingDetails,
  ) => placeOrderForItems(itemsToOrder, details, false);

  const handleOrderLocal = () => {
    navigateToShop('Tout');
  };

  const handleOrderDiaspora = () => {
    navigateToBaskets(1);
  };

  const handleOpenGiftFlow = () => {
    navigateToBaskets(2);
  };

  const handleComposeGiftBasket = () => {
    navigateToBaskets(2);
  };

  const handleNavigateMenuCategory = (category: 'Tout' | ProductCategory) => {
    if (category === 'Paniers Diaspora') {
      navigateToBaskets(1);
    } else {
      navigateToShop(category);
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFBF8] text-[#1C1917]">
      <Header
        cartCount={cartCount}
        activeView={activeView}
        basketStep={basketStep}
        selectedCategory={selectedCategory}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAssistant={() => openAssistantWith('fr', 'audio')}
        onOpenConseils={navigateToConseils}
        onGoHome={() => navigateToHome()}
        onNavigateCategory={handleNavigateMenuCategory}
        onOpenGiftFlow={handleOpenGiftFlow}
      />

      <main>
        <div key={activeView} className="animate-sandika-view">
          {activeView === 'home' && (
            <>
              <Hero
                onOrderLocal={handleOrderLocal}
                onOrderDiaspora={handleOrderDiaspora}
                onOpenAssistant={(lang) => openAssistantWith(lang, 'audio')}
              />

              <CraftsmanshipSection
                lastOrder={lastOrder}
                onComposeGiftBasket={handleComposeGiftBasket}
              />

              <HomeMarketSection
                products={liveProducts}
                currency={currency}
                onOpenProduct={setActiveProduct}
                onQuickAdd={handleQuickAddWithMaturity}
                onOpenFullShop={() => navigateToShop('Tout')}
                onOpenCoffrets={() => navigateToShop('Édition Export')}
                onOpenBaskets={() => navigateToBaskets(1)}
              />
            </>
          )}

          {activeView === 'baskets' && (
            <DiasporaBasketsSection
              key={basketFlowKey}
              products={liveProducts}
              currency={currency}
              initialStep={basketStep === 2 ? 2 : 1}
              onStepChange={setBasketStep}
              onBackToHome={() => navigateToHome()}
              onOpenAssistant={(lang) => openAssistantWith(lang, 'audio')}
              onAddBasketToCart={(product, qty, maturity) => {
                const defaultVariant = product.variants[0]?.id ?? '';
                handleAddToCart(product.id, defaultVariant, qty, true, maturity);
              }}
              onOpenComposeCustom={navigateToCompose}
              onOpenOrderTracking={() => navigateToHome('suivi-whatsapp')}
              onPlaceGiftOrder={handlePlaceGiftOrder}
            />
          )}

          {activeView === 'compose' && (
            <ComposeBasketSection
              products={liveProducts}
              currency={currency}
              onCurrencyChange={setCurrency}
              cart={cart}
              onQuickAddFruit={handleQuickAddFromComposer}
              onOpenProduct={setActiveProduct}
              onOpenCategoryInShop={(category) => navigateToShop(category)}
              onOpenCart={() => setIsCartOpen(true)}
              onBackToHome={() => navigateToHome()}
            />
          )}

          {activeView === 'shop' && (
            <CatalogSection
              products={filteredProducts}
              allProducts={liveProducts}
              currency={currency}
              onCurrencyChange={setCurrency}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortBy={sortBy}
              onSortChange={setSortBy}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onOpenProduct={setActiveProduct}
              onQuickAdd={handleQuickAddWithMaturity}
              onBackToHome={() => navigateToHome()}
              onComposeGiftBasket={handleComposeGiftBasket}
              onOpenAssistant={() => openAssistantWith('fr', 'audio')}
            />
          )}

          {activeView === 'conseils' && (
            <ConseilsPage
              products={liveProducts}
              onBackToHome={() => navigateToHome()}
              onOpenProduct={setActiveProduct}
              onOpenShop={() => navigateToShop('Tout')}
              onOpenAssistant={(lang) => openAssistantWith(lang, 'audio')}
            />
          )}

          {activeView === 'assistant' && (
            <AssistantPage
              products={liveProducts}
              currency={currency}
              initialLang={assistantLang}
              initialMode={assistantMode}
              lastOrder={lastOrder}
              onBackToHome={() => navigateToHome()}
              onOpenProduct={setActiveProduct}
              onOpenGiftCustomizer={() => navigateToBaskets(2)}
              onOpenTracking={() => navigateToHome('suivi-whatsapp')}
            />
          )}

          {activeView === 'admin' && (
            <StandAdminSection
              catalogOverrides={catalogOverrides}
              onOverridesUpdated={refreshCatalogOverrides}
              onBackToHome={() => navigateToHome()}
            />
          )}
        </div>
      </main>

      <Footer
        onGoHome={() => navigateToHome()}
        onGoSection={(sectionId) => navigateToHome(sectionId)}
        onSelectCategory={handleNavigateMenuCategory}
        onOpenGiftFlow={handleOpenGiftFlow}
        onOpenConseils={navigateToConseils}
        onOpenAssistant={() => openAssistantWith('fr', 'audio')}
        onHiddenAdminTrigger={openAdminPanel}
      />

      <ProductModal
        product={activeProduct}
        currency={currency}
        isSaved={
          activeProduct ? wishlistIds.includes(activeProduct.id) : false
        }
        onToggleWishlist={handleToggleWishlist}
        onClose={() => setActiveProduct(null)}
        onAddToCart={(productId, variantId, quantity) =>
          handleAddToCart(
            productId,
            variantId,
            quantity,
            activeView !== 'compose',
          )
        }
      />

      <CartDrawer
        isOpen={isCartOpen}
        products={liveProducts}
        currency={currency}
        items={cart}
        lastOrder={lastOrder}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />

      {activeView !== 'assistant' && !isCartOpen && !activeProduct && (
        <button
          type="button"
          onClick={() => openAssistantWith('fr', 'audio')}
          aria-label="Ouvrir l’Assistant IA Sandika (Français / Wolof)"
          className="group fixed right-4 bottom-4 z-40 inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full border border-white/15 bg-[#163414] px-4 text-white shadow-[0_14px_34px_-8px_rgba(16,38,16,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1F471C] hover:shadow-[0_18px_40px_-8px_rgba(16,38,16,0.65)] active:scale-[0.97] sm:right-6 sm:bottom-6 sm:h-[52px] sm:pr-5 sm:pl-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A918]"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F4A918] text-[#163414] transition-transform duration-200 group-hover:scale-105">
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="hidden text-[13px] font-semibold tracking-[-0.005em] whitespace-nowrap sm:inline">
            Assistant FR / WO
          </span>
        </button>
      )}
    </div>
  );
}
