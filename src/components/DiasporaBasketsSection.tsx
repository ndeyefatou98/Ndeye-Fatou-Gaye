import { FormEvent, useState } from 'react';
import {
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import {
  DIASPORA_SHOWCASE_IDS,
  FREE_SHIPPING_THRESHOLD_XOF,
  STANDARD_SHIPPING_FEE_XOF,
} from '../data/products';
import {
  CartItem,
  CurrencyCode,
  OrderConfirmation,
  Product,
  ShippingDetails,
} from '../types/shop';
import { buildWhatsAppTrackingUrl, formatPrice } from '../utils/format';
import { ProductVisual } from './ProductVisual';
import { BotanicalDecor } from './BotanicalDecor';

type DiasporaStep = 1 | 2 | 3 | 4;

interface DiasporaBasketsSectionProps {
  products: Product[];
  currency: CurrencyCode;
  initialStep?: 1 | 2;
  onStepChange?: (step: DiasporaStep) => void;
  onBackToHome: () => void;
  onOpenAssistant: (lang?: 'fr' | 'wo', mode?: 'text' | 'audio') => void;
  onAddBasketToCart?: (
    product: Product,
    quantity: number,
    maturityLabel?: string,
  ) => void;
  onOpenComposeCustom: () => void;
  onOpenOrderTracking?: () => void;
  onPlaceGiftOrder: (
    items: CartItem[],
    details: ShippingDetails,
  ) => Promise<OrderConfirmation>;
}

const BADGE_IDS = new Set([
  'panier-teranga-soleil',
  'panier-vitamines-soleil',
  'panier-famille-genereux',
]);

type GiftBasketEntry = {
  productId: string;
  quantity: number;
};

const MATURITY_CARDS: Array<{
  value: string;
  title: string;
  subtitle: string;
}> = [
  {
    value: "À manger aujourd'hui",
    title: "À manger aujourd'hui",
    subtitle: 'Prêts à savourer dès réception.',
  },
  {
    value: 'Dans 3 jours',
    title: 'Dans 3 jours',
    subtitle: 'Pour prolonger le plaisir à la maison.',
  },
];

const QUICK_GIFT_NOTES = [
  'Un peu de soleil pour vous. Je pense fort à vous ! Avec tout mon amour.',
  'Nuyu naa leen bu baax ! Un peu de douceur et de vitamines pour toute la maison.',
  'Pour Yaay et toute la famille, avec toute mon affection depuis loin.',
];

const QUARTIER_OPTIONS = [
  'Mermoz',
  'Plateau',
  'Point E / Fann',
  'Almadies / Ngor / Yoff',
  'Médina / Sacré-Cœur',
  'Pikine / Guédiawaye',
  'Parcelles Assainies / Keur Massar',
  'Rufisque',
  'Retrait au Marché Sandika (Pikine)',
];

const STEP_ITEMS: Array<{ step: DiasporaStep; number: string; label: string }> =
  [
    { step: 1, number: '01', label: 'Panier' },
    { step: 2, number: '02', label: 'Personnalisation' },
    { step: 3, number: '03', label: 'Destinataire' },
    { step: 4, number: '04', label: 'Paiement' },
  ];

export function DiasporaBasketsSection({
  products,
  currency,
  initialStep = 1,
  onStepChange,
  onBackToHome,
  onOpenAssistant,
  onOpenComposeCustom,
  onOpenOrderTracking,
  onPlaceGiftOrder,
}: DiasporaBasketsSectionProps) {
  const showcaseProducts = DIASPORA_SHOWCASE_IDS.map((id) =>
    products.find((p) => p.id === id),
  ).filter((p): p is Product => Boolean(p));

  const defaultBasketId = showcaseProducts[0]?.id ?? '';
  const [currentStep, setCurrentStepState] = useState<DiasporaStep>(initialStep);
  const setCurrentStep = (step: DiasporaStep) => {
    setCurrentStepState(step);
    onStepChange?.(step);
  };
  const [giftItems, setGiftItems] = useState<GiftBasketEntry[]>(() =>
    defaultBasketId ? [{ productId: defaultBasketId, quantity: 1 }] : [],
  );
  const [showExtraBasketPicker, setShowExtraBasketPicker] =
    useState<boolean>(false);
  const [maturityPreference, setMaturityPreference] = useState<string>(
    "À manger aujourd'hui",
  );
  const [giftNote, setGiftNote] = useState<string>('');
  const [recipientName, setRecipientName] = useState<string>('');
  const [recipientPhone, setRecipientPhone] = useState<string>('');
  const [recipientCity, setRecipientCity] = useState<string>('Dakar');
  const [deliveryZone, setDeliveryZone] = useState<string>(QUARTIER_OPTIONS[0]);
  const [addressDetails, setAddressDetails] = useState<string>('');
  const [contactChannel, setContactChannel] = useState<
    'whatsapp' | 'sms' | 'appel'
  >('whatsapp');
  const [deliverySlot, setDeliverySlot] = useState<'today' | 'tomorrow'>(
    'today',
  );
  const [isInSenegal, setIsInSenegal] = useState<boolean>(true);
  const [senderWhatsapp, setSenderWhatsapp] = useState<string>('');
  const [senderQuartier, setSenderQuartier] = useState<string>(
    QUARTIER_OPTIONS[0],
  );
  const [senderCityCountry, setSenderCityCountry] =
    useState<string>('France · Paris');
  const [senderName, setSenderName] = useState<string>('');
  const [senderEmail, setSenderEmail] = useState<string>('');
  const [paymentMethod, setPaymentMethod] =
    useState<ShippingDetails['paymentMethod']>('card');
  const [cardCurrency, setCardCurrency] = useState<'EUR' | 'USD'>('EUR');
  const [cardHolderName, setCardHolderName] = useState<string>('');
  const [mobileWalletNumber, setMobileWalletNumber] = useState<string>('');
  const [acceptedTerms, setAcceptedTerms] = useState<boolean>(true);
  const [formError, setFormError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [confirmedOrder, setConfirmedOrder] =
    useState<OrderConfirmation | null>(null);

  const secondaryCurrency: CurrencyCode = currency === 'XOF' ? 'EUR' : 'XOF';
  const resolvedGiftItems = giftItems
    .map((entry) => {
      const product = showcaseProducts.find((p) => p.id === entry.productId);
      return product ? { product, quantity: entry.quantity } : null;
    })
    .filter(
      (item): item is { product: Product; quantity: number } => item !== null,
    );

  const primaryBasket =
    resolvedGiftItems[0]?.product ?? showcaseProducts[0] ?? null;
  const selectedProductId = primaryBasket?.id ?? '';

  const totalBasketsCount = resolvedGiftItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );
  const subtotalXof = resolvedGiftItems.reduce(
    (sum, item) => sum + item.product.priceXof * item.quantity,
    0,
  );
  const isStandPickup = deliveryZone.startsWith('Retrait');
  const shippingXof =
    subtotalXof === 0 ||
    isStandPickup ||
    subtotalXof >= FREE_SHIPPING_THRESHOLD_XOF
      ? 0
      : STANDARD_SHIPPING_FEE_XOF;
  const totalXof = subtotalXof + shippingXof;

  const handleChooseBasket = (product: Product) => {
    setGiftItems((prev) => {
      const exists = prev.some((item) => item.productId === product.id);
      if (exists && prev.length > 1) return prev;
      return [{ productId: product.id, quantity: 1 }];
    });
    setShowExtraBasketPicker(false);
    setConfirmedOrder(null);
    setFormError('');
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddAnotherBasket = (product: Product) => {
    setGiftItems((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: Math.min(5, item.quantity + 1) }
            : item,
        );
      }
      return [...prev, { productId: product.id, quantity: 1 }];
    });
    setShowExtraBasketPicker(false);
  };

  const handleUpdateBasketQty = (productId: string, delta: number) => {
    setGiftItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? {
                ...item,
                quantity: Math.max(
                  prev.length === 1 ? 1 : 0,
                  Math.min(5, item.quantity + delta),
                ),
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveBasket = (productId: string) => {
    setGiftItems((prev) =>
      prev.length <= 1
        ? prev
        : prev.filter((item) => item.productId !== productId),
    );
  };

  const handleRecipientContinue = (e: FormEvent) => {
    e.preventDefault();
    if (
      !recipientName.trim() ||
      !recipientPhone.trim() ||
      !addressDetails.trim() ||
      !senderWhatsapp.trim()
    ) {
      setFormError(
        'Merci de renseigner le nom et WhatsApp du destinataire, l’adresse à Dakar ainsi que votre numéro WhatsApp.',
      );
      return;
    }
    setFormError('');
    setCurrentStep(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmOrder = async () => {
    if (resolvedGiftItems.length === 0) return;
    if (!acceptedTerms) {
      setFormError(
        'Veuillez accepter les conditions de vente et la politique de confidentialité pour continuer.',
      );
      return;
    }
    setFormError('');
    setIsSubmitting(true);
    try {
      const slotLabel =
        deliverySlot === 'today' ? 'Aujourd’hui · 15h–17h' : 'Demain · 10h–12h';
      const channelLabel =
        contactChannel === 'whatsapp'
          ? 'WhatsApp'
          : contactChannel === 'sms'
            ? 'SMS'
            : 'Appel';

      const orderPayload: CartItem[] = resolvedGiftItems.map((item) => ({
        productId: item.product.id,
        variantId: item.product.variants[0]?.id ?? '',
        quantity: item.quantity,
        maturityLabel: `${maturityPreference} · ${slotLabel}`,
      }));

      const fullZone = deliveryZone.startsWith('Retrait')
        ? deliveryZone
        : `${deliveryZone}, ${recipientCity.trim() || 'Dakar'}`;

      const enrichedAddress = `${addressDetails.trim()} (${slotLabel} · Contact ${channelLabel}${
        isInSenegal
          ? ` · Expéditeur Sénégal (${senderQuartier})`
          : ` · Expéditeur diaspora (${senderCityCountry})`
      }${senderEmail.trim() ? ` · ${senderEmail.trim()}` : ''})`;

      const order = await onPlaceGiftOrder(orderPayload, {
        buyerType: isInSenegal ? 'local' : 'diaspora',
        senderName: senderName.trim() || 'Client SANDIKA',
        senderWhatsapp: senderWhatsapp.trim(),
        recipientName: recipientName.trim(),
        recipientPhone: recipientPhone.trim(),
        deliveryZone: fullZone,
        addressDetails: enrichedAddress,
        giftNote: giftNote.trim(),
        paymentMethod,
      });
      setConfirmedOrder(order);
    } catch {
      setFormError(
        'Une erreur est survenue lors de l’enregistrement. Vous pouvez finaliser directement sur WhatsApp.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative min-h-[80vh] overflow-x-clip bg-sandika-page-section py-10 lg:py-14">
      <BotanicalDecor variant="light" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Fil d’Ariane */}
        <nav
          aria-label="Fil d’Ariane"
          className="flex flex-wrap items-center gap-2 text-xs text-[#6B655D]"
        >
          <button
            type="button"
            onClick={onBackToHome}
            className="cursor-pointer font-medium text-[#57524C] transition-colors hover:text-[#1C1917]"
          >
            Accueil
          </button>
          <span aria-hidden="true">/</span>
          {confirmedOrder ? (
            <>
              <button
                type="button"
                onClick={onOpenOrderTracking ?? onBackToHome}
                className="cursor-pointer font-medium text-[#57524C] transition-colors hover:text-[#1C1917]"
              >
                Mes commandes
              </button>
              <span aria-hidden="true">/</span>
              <span className="font-semibold tabular-nums text-[#1C1917]">
                {confirmedOrder.orderNumber}
              </span>
            </>
          ) : currentStep === 1 ? (
            <span className="font-semibold text-[#1C1917]">
              Offrir depuis la diaspora
            </span>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  setCurrentStep(1);
                }}
                className="cursor-pointer font-medium text-[#57524C] transition-colors hover:text-[#1C1917]"
              >
                Offrir
              </button>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#1C1917]">
                {currentStep === 3
                  ? 'Destinataire'
                  : currentStep === 4
                    ? 'Paiement'
                    : (primaryBasket?.name ?? 'Panier Teranga')}
              </span>
            </>
          )}
        </nav>

        {/* En-tête éditorial + barre d’étapes (masqués sur l’écran de confirmation) */}
        {!confirmedOrder && (
          <>
            <div className="mt-5 flex flex-col justify-between gap-4 md:flex-row md:items-start">
              <div>
                <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl">
                  {currentStep === 2
                    ? 'Un cadeau à votre image.'
                    : currentStep === 3
                      ? 'À qui envoyez-vous du bonheur ?'
                      : currentStep === 4
                        ? 'Plus qu’un geste avant le sourire.'
                        : 'Un panier de soleil. Un grand geste d’amour.'}
                </h1>
                <p className="mt-2.5 text-sm text-[#57524C]">
                  {currentStep === 2
                    ? 'Choisissez la maturité et glissez un mot à ceux que vous aimez.'
                    : currentStep === 3
                      ? 'Vous commandez de loin, je livre vos proches à Dakar.'
                      : currentStep === 4
                        ? 'Vérifiez les détails de votre cadeau et choisissez votre moyen de paiement.'
                        : 'Choisissez le cadeau qui fera sourire vos proches à Dakar.'}
                </p>
              </div>

              {currentStep === 1 && (
                <button
                  type="button"
                  onClick={() => onOpenAssistant('fr', 'text')}
                  className="inline-flex h-10 w-fit shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-[#DCF0D1] px-4 text-xs font-semibold text-[#245614] transition-colors hover:bg-[#CBE7BC] whitespace-nowrap"
                >
                  <span>Besoin d’aide ? Assistant FR / WO</span>
                </button>
              )}
            </div>

            {/* Barre d’étapes 01 Panier · 02 Personnalisation · 03 Destinataire · 04 Paiement */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex flex-wrap items-center rounded-full border border-[#E5EBD7] bg-[#EFF4E5] px-6 py-2.5">
                <ol className="flex flex-wrap items-center gap-4 sm:gap-7">
                  {STEP_ITEMS.map((item) => {
                    const isActive = currentStep === item.step;
                    const isDone = currentStep > item.step;
                    const canJump =
                      item.step === 1 ||
                      (resolvedGiftItems.length > 0 && item.step <= currentStep);

                    return (
                      <li key={item.step}>
                        <button
                          type="button"
                          disabled={!canJump}
                          onClick={() => {
                            if (canJump) setCurrentStep(item.step);
                          }}
                          className={`inline-flex items-center gap-1.5 text-xs transition-colors ${
                            isActive
                              ? 'font-bold text-[#2F681B]'
                              : isDone
                                ? 'cursor-pointer font-semibold text-[#3B7A21] hover:text-[#193B17]'
                                : canJump
                                  ? 'cursor-pointer font-medium text-[#57524C] hover:text-[#1C1917]'
                                  : 'cursor-default font-medium text-[#767067]'
                          }`}
                        >
                          <span className="tabular-nums">{item.number}</span>
                          <span>{item.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {currentStep === 1 && (
                <button
                  type="button"
                  onClick={onOpenComposeCustom}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#C4420E] transition-colors hover:text-[#993007] whitespace-nowrap"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Composer un panier sur mesure</span>
                </button>
              )}
            </div>
          </>
        )}

        {/* ÉTAPE 01 : GRILLE DES 6 PANIERS & COFFRETS */}
        {currentStep === 1 && !confirmedOrder && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {showcaseProducts.map((product) => {
              const isSelected = product.id === selectedProductId;
              const showBadge =
                product.inStock === false || BADGE_IDS.has(product.id);
              const weightInfo =
                product.packingDetails ||
                product.variants[0]?.weightLabel ||
                '';

              return (
                <article
                  key={product.id}
                  className={`group flex flex-col overflow-hidden rounded-2xl bg-white p-4 shadow-[0_10px_28px_-16px_rgba(25,59,23,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-16px_rgba(25,59,23,0.22)] ${
                    isSelected
                      ? 'ring-2 ring-[#3B7A21]'
                      : 'border border-[#EFEAE0] hover:ring-2 hover:ring-[#3B7A21]/60'
                  }`}
                >
                  {/* Photo 4:3 */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F4F1EA]">
                    <ProductVisual
                      product={product}
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />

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

                  {/* Contenu carte */}
                  <div className="flex flex-1 flex-col justify-between pt-4">
                    <div>
                      <h2 className="font-sans text-[19px] font-bold leading-snug text-[#1C1917]">
                        {product.name}
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#57524C]">
                        {product.shortDescription}
                      </p>
                      <p className="mt-3 text-[11px] font-semibold text-[#2F681B]">
                        {weightInfo}
                      </p>
                    </div>

                    <div className="mt-3.5">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-extrabold tabular-nums text-[#1C1917]">
                          {formatPrice(product.priceXof, currency)}
                        </span>
                        <span className="text-xs font-medium tabular-nums text-[#57524C]">
                          ≈ {formatPrice(product.priceXof, secondaryCurrency)}
                        </span>
                      </div>

                      <button
                        type="button"
                        disabled={product.inStock === false}
                        onClick={() => handleChooseBasket(product)}
                        className={`mt-4 flex min-h-[42px] w-full items-center justify-center rounded-lg px-4 py-2.5 text-xs font-semibold text-white transition-all ${
                          product.inStock === false
                            ? 'cursor-not-allowed bg-[#D8D2C5] text-[#6B655D]'
                            : 'cursor-pointer bg-[#C4420E] shadow-[0_8px_18px_-8px_rgba(196,66,14,0.55)] hover:bg-[#A63509] active:scale-[0.99]'
                        }`}
                      >
                        {product.inStock === false
                          ? 'Épuisé aujourd’hui'
                          : 'Choisir ce panier'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* ÉTAPE 02 : PERSONNALISATION ("Un cadeau à votre image.") */}
        {currentStep === 2 && resolvedGiftItems.length > 0 && !confirmedOrder && (
          <div className="mt-7 grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
            {/* Colonne gauche : Panier(s) sélectionné(s) + Maturité + Petit mot */}
            <div className="space-y-4 lg:col-span-8">
              {resolvedGiftItems.map(({ product: itemProduct, quantity: itemQty }) => {
                const isClassicTeranga = itemProduct.id === 'panier-teranga-soleil';
                const capacityLabel = isClassicTeranga
                  ? 'Environ 5 kg · Pour 4 à 6 personnes'
                  : itemProduct.packingDetails ||
                    itemProduct.variants[0]?.weightLabel ||
                    '';

                return (
                  <div
                    key={itemProduct.id}
                    className="rounded-2xl border border-[#EAE3D5] bg-white p-5 shadow-[0_6px_22px_-16px_rgba(25,59,23,0.12)] sm:p-6"
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                      <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-[#F4F1EA] sm:w-[196px]">
                        <ProductVisual product={itemProduct} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#6B655D]">
                            Panier sélectionné
                          </p>
                          {resolvedGiftItems.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveBasket(itemProduct.id)}
                              className="cursor-pointer text-[11px] font-semibold text-[#8C8478] transition-colors hover:text-[#C4420E]"
                            >
                              Retirer
                            </button>
                          )}
                        </div>

                        <h2 className="mt-1 font-sans text-[22px] font-bold leading-snug text-[#1C1917]">
                          {itemProduct.name}
                        </h2>

                        {isClassicTeranga ? (
                          <p className="mt-1.5 text-xs leading-relaxed text-[#57524C]">
                            2 kg de mangues · 1 corossol
                            <br />1 papaye · 500 g de madd
                          </p>
                        ) : (
                          <p className="mt-1.5 text-xs leading-relaxed text-[#57524C]">
                            {itemProduct.shortDescription}
                          </p>
                        )}

                        {capacityLabel && (
                          <p className="mt-2 text-xs font-semibold text-[#2F681B]">
                            {capacityLabel}
                          </p>
                        )}

                        <div className="mt-3.5 inline-flex items-center rounded-lg border border-[#E2DBCC] bg-white">
                          <button
                            type="button"
                            aria-label="Diminuer la quantité"
                            onClick={() =>
                              handleUpdateBasketQty(itemProduct.id, -1)
                            }
                            className="h-8 w-8 cursor-pointer text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#FAF6ED]"
                          >
                            −
                          </button>
                          <span className="w-8 text-center text-xs font-bold tabular-nums text-[#1C1917]">
                            {itemQty}
                          </span>
                          <button
                            type="button"
                            aria-label="Augmenter la quantité"
                            onClick={() =>
                              handleUpdateBasketQty(itemProduct.id, 1)
                            }
                            className="h-8 w-8 cursor-pointer text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#FAF6ED]"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Barre verte douce : + Ajouter un autre panier Teranga */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setShowExtraBasketPicker((prev) => !prev)
                  }
                  className="h-11 w-full cursor-pointer rounded-xl bg-[#EEF4E5] px-4 text-center text-[13px] font-semibold text-[#245614] transition-colors hover:bg-[#E2EDD3]"
                >
                  + Ajouter un autre panier Teranga
                </button>

                {showExtraBasketPicker && (
                  <div className="mt-3 rounded-2xl border border-[#DCE6CF] bg-white p-4">
                    <div className="flex items-center justify-between gap-2 pb-3">
                      <p className="text-xs font-bold text-[#1C1917]">
                        Choisissez un autre panier à joindre à votre cadeau
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowExtraBasketPicker(false)}
                        className="cursor-pointer text-[11px] font-semibold text-[#6B655D] hover:text-[#1C1917]"
                      >
                        Fermer
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {showcaseProducts
                        .filter((p) => p.inStock !== false)
                        .map((basket) => (
                          <button
                            key={basket.id}
                            type="button"
                            onClick={() => handleAddAnotherBasket(basket)}
                            className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#EAE3D5] bg-[#FCFBF8] p-2.5 text-left transition-colors hover:border-[#3B7A21] hover:bg-[#F3F8EC]"
                          >
                            <div className="flex min-w-0 items-center gap-2.5">
                              <div className="h-10 w-12 shrink-0 overflow-hidden rounded-lg bg-[#F4F1EA]">
                                <ProductVisual product={basket} />
                              </div>
                              <div className="min-w-0">
                                <p className="truncate text-xs font-bold text-[#1C1917]">
                                  {basket.name}
                                </p>
                                <p className="text-[11px] tabular-nums text-[#2F681B]">
                                  {formatPrice(basket.priceXof, currency)}
                                </p>
                              </div>
                            </div>
                            <span className="shrink-0 text-xs font-bold text-[#C4420E]">
                              + Ajouter
                            </span>
                          </button>
                        ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bloc : Quand déguster les fruits ? */}
              <div className="rounded-2xl border border-[#EAE3D5] bg-white p-5 sm:p-6">
                <h2 className="font-sans text-base font-bold text-[#1C1917]">
                  Quand déguster les fruits ?
                </h2>

                <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {MATURITY_CARDS.map((option) => {
                    const isSelected = maturityPreference === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setMaturityPreference(option.value)}
                        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border px-4 py-4 text-center transition-all ${
                          isSelected
                            ? 'border-[#3B7A21] bg-white ring-1 ring-[#3B7A21]'
                            : 'border-[#EAE3D5] bg-white hover:border-[#8BB168]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2 text-xs font-bold text-[#1C1917]">
                          <span
                            className={`flex h-3 w-3 items-center justify-center rounded-full border ${
                              isSelected
                                ? 'border-[#1C1917]'
                                : 'border-[#78716C]'
                            }`}
                          >
                            {isSelected && (
                              <span className="h-1.5 w-1.5 rounded-full bg-[#1C1917]" />
                            )}
                          </span>
                          <span>{option.title}</span>
                        </span>
                        <span className="mt-1 text-[11px] text-[#6B655D]">
                          {option.subtitle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bloc : Votre petit mot (Offert · Facultatif) */}
              <div className="rounded-2xl border border-[#EAE3D5] bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h2 className="font-sans text-base font-bold text-[#1C1917]">
                      Votre petit mot
                    </h2>
                    <span className="text-[11px] font-semibold text-[#2F681B]">
                      Offert · Facultatif
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setGiftNote(QUICK_GIFT_NOTES[0])}
                    className="cursor-pointer text-[11px] font-medium text-[#6B655D] transition-colors hover:text-[#2F681B]"
                  >
                    + Exemple de mot
                  </button>
                </div>

                <div className="mt-3.5 rounded-xl border border-[#E5DEC9] bg-[#FCFBF8] p-4 transition-colors focus-within:border-[#3B7A21]">
                  <textarea
                    id="diaspora-gift-note"
                    rows={3}
                    maxLength={250}
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Un peu de soleil pour vous. Je pense fort à vous !&#10;Avec tout mon amour, Fatou."
                    className="w-full resize-none bg-transparent text-xs leading-relaxed text-[#1C1917] placeholder:text-[#78716C] focus:outline-none"
                  />
                  <p className="mt-2 text-[10.5px] tabular-nums text-[#78716C]">
                    {giftNote.length} / 250 caractères
                  </p>
                </div>
              </div>
            </div>

            {/* Colonne droite : Récapitulatif "Votre cadeau" */}
            <aside className="rounded-2xl border border-[#EAE3D5] bg-white p-6 shadow-[0_10px_28px_-18px_rgba(25,59,23,0.12)] lg:sticky lg:top-24 lg:col-span-4">
              <h2 className="font-sans text-xl font-bold text-[#1C1917]">
                Votre cadeau
              </h2>

              <div className="mt-4 space-y-2.5 border-b border-[#EFEAE0] pb-4 text-xs">
                {resolvedGiftItems.map(({ product: itemProduct, quantity: itemQty }) => (
                  <div
                    key={itemProduct.id}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="text-[#57524C]">
                      {itemProduct.name} × {itemQty}
                    </span>
                    <span className="font-bold tabular-nums text-[#1C1917]">
                      {formatPrice(itemProduct.priceXof * itemQty, currency)}
                    </span>
                  </div>
                ))}

                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#57524C]">Paniers commandés</span>
                  <span className="font-bold tabular-nums text-[#1C1917]">
                    {totalBasketsCount} panier{totalBasketsCount > 1 ? 's' : ''}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#57524C]">Message cadeau</span>
                  <span className="font-bold text-[#1C1917]">Offert</span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#57524C]">Livraison à Dakar</span>
                  <span className="font-bold text-[#1C1917]">
                    À l’étape suivante
                  </span>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-[#EDF4E5] px-4 py-3.5">
                <p className="text-[11px] font-medium text-[#43593B]">
                  Sous-total hors livraison
                </p>
                <p className="mt-1 text-2xl font-extrabold leading-tight tabular-nums text-[#1C1917]">
                  {formatPrice(subtotalXof, currency)}
                </p>
                <p className="mt-0.5 text-xs font-medium tabular-nums text-[#57524C]">
                  ≈ {formatPrice(subtotalXof, secondaryCurrency)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setCurrentStep(3);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="mt-4 flex h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-[#C4420E] px-5 text-sm font-semibold text-white shadow-[0_12px_24px_-8px_rgba(196,66,14,0.52)] transition-all hover:bg-[#A63509] active:scale-[0.99]"
              >
                Continuer vers le destinataire
              </button>

              <p className="mt-3 text-[11px] leading-relaxed text-[#6B655D]">
                Les fruits sont choisis le jour de la livraison. Toute
                substitution vous sera proposée.
              </p>

              <button
                type="button"
                onClick={() => onOpenAssistant('fr', 'text')}
                className="mt-3.5 flex h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-[#EEF4E5] px-4 text-center text-[13px] font-semibold text-[#245614] transition-colors hover:bg-[#E2EDD3]"
              >
                Une question ? Assistant FR / WO
              </button>
            </aside>
          </div>
        )}

        {/* ÉTAPE 03 : DESTINATAIRE ("À qui envoyez-vous du bonheur ?") */}
        {currentStep === 3 && resolvedGiftItems.length > 0 && !confirmedOrder && (
          <form
            onSubmit={handleRecipientContinue}
            className="mt-7 grid grid-cols-1 items-start gap-7 lg:grid-cols-12"
          >
            {/* Colonne gauche : Proche à Dakar + Créneau + Vos coordonnées */}
            <div className="space-y-5 lg:col-span-8">
              {formError && (
                <p className="rounded-xl border border-[#E64815]/30 bg-[#FFF5F2] px-4 py-3 text-xs font-medium text-[#9E2B07]">
                  {formError}
                </p>
              )}

              {/* Carte 1 : Votre proche à Dakar */}
              <div className="rounded-2xl border border-[#EAE3D5] bg-white p-5 shadow-[0_6px_22px_-16px_rgba(25,59,23,0.12)] sm:p-7">
                <h2 className="font-sans text-lg font-bold text-[#1C1917]">
                  Votre proche à Dakar
                </h2>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="gift-recipient-name"
                      className="block text-[11px] font-semibold text-[#1C1917]"
                    >
                      Prénom et nom *
                    </label>
                    <input
                      id="gift-recipient-name"
                      type="text"
                      required
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="Aminata Diop"
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#EAE3D5] bg-[#FAF8F4] px-3.5 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:border-[#3B7A21] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="gift-recipient-phone"
                      className="block text-[11px] font-semibold text-[#1C1917]"
                    >
                      WhatsApp du destinataire *
                    </label>
                    <input
                      id="gift-recipient-phone"
                      type="tel"
                      required
                      value={recipientPhone}
                      onChange={(e) => setRecipientPhone(e.target.value)}
                      placeholder="+221 77 123 45 67"
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#EAE3D5] bg-[#FAF8F4] px-3.5 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:border-[#3B7A21] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="gift-recipient-city"
                      className="block text-[11px] font-semibold text-[#1C1917]"
                    >
                      Ville
                    </label>
                    <input
                      id="gift-recipient-city"
                      type="text"
                      value={recipientCity}
                      onChange={(e) => setRecipientCity(e.target.value)}
                      placeholder="Dakar"
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#EAE3D5] bg-[#FAF8F4] px-3.5 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:border-[#3B7A21] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="gift-recipient-quartier"
                      className="block text-[11px] font-semibold text-[#1C1917]"
                    >
                      Quartier *
                    </label>
                    <select
                      id="gift-recipient-quartier"
                      value={deliveryZone}
                      onChange={(e) => setDeliveryZone(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#EAE3D5] bg-[#FAF8F4] px-3 text-xs text-[#1C1917] focus:border-[#3B7A21] focus:bg-white focus:outline-none"
                    >
                      {QUARTIER_OPTIONS.map((q) => (
                        <option key={q} value={q}>
                          {q}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="gift-recipient-address"
                    className="block text-[11px] font-semibold text-[#1C1917]"
                  >
                    Adresse et point de repère *
                  </label>
                  <input
                    id="gift-recipient-address"
                    type="text"
                    required
                    value={addressDetails}
                    onChange={(e) => setAddressDetails(e.target.value)}
                    placeholder="Villa 12, près de la mairie de Mermoz"
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#EAE3D5] bg-[#FAF8F4] px-3.5 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:border-[#3B7A21] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="mt-5">
                  <p className="text-[11px] font-semibold text-[#1C1917]">
                    Comment voulez-vous être informé ?
                  </p>
                  <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {(
                      [
                        { id: 'whatsapp', label: 'WhatsApp (recommandé)' },
                        { id: 'sms', label: 'SMS' },
                        { id: 'appel', label: 'Appel' },
                      ] as const
                    ).map((opt) => {
                      const isActive = contactChannel === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setContactChannel(opt.id)}
                          className={`flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 text-xs transition-all ${
                            isActive
                              ? 'border-[#3B7A21] bg-white font-semibold text-[#1C1917] ring-1 ring-[#3B7A21]'
                              : 'border-[#E6E0D4] bg-white font-medium text-[#57524C] hover:border-[#8BB168]'
                          }`}
                        >
                          {isActive && (
                            <span className="h-2 w-2 rounded-full bg-[#1C1917]" />
                          )}
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3.5 rounded-xl bg-[#EEF4E5] px-4 py-3 text-center">
                    <p className="text-xs font-semibold text-[#245614]">
                      {contactChannel === 'whatsapp'
                        ? 'Le livreur contactera votre proche sur WhatsApp.'
                        : contactChannel === 'sms'
                          ? 'Votre proche recevra un SMS avant l’arrivée du livreur.'
                          : 'Le livreur appellera votre proche avant la remise.'}
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-[#57524C]">
                      Vous recevrez également la photo de remise sur votre WhatsApp.
                    </p>
                  </div>
                </div>
              </div>

              {/* Carte 2 : Quand lui faire plaisir ? */}
              <div className="rounded-2xl border border-[#EAE3D5] bg-white p-5 shadow-[0_6px_22px_-16px_rgba(25,59,23,0.12)] sm:p-7">
                <h2 className="font-sans text-lg font-bold text-[#1C1917]">
                  Quand lui faire plaisir ?
                </h2>

                <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {(
                    [
                      {
                        id: 'today',
                        title: "Aujourd'hui · 15h–17h",
                        mode: 'Express',
                      },
                      {
                        id: 'tomorrow',
                        title: 'Demain · 10h–12h',
                        mode: 'Planifié',
                      },
                    ] as const
                  ).map((slot) => {
                    const isSelected = deliverySlot === slot.id;
                    const shippingText =
                      shippingXof === 0
                        ? `${slot.mode} · Offerte`
                        : `${slot.mode} · ${formatPrice(shippingXof, currency)}`;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setDeliverySlot(slot.id)}
                        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border px-4 py-4 text-center transition-all ${
                          isSelected
                            ? 'border-[#3B7A21] bg-white ring-1 ring-[#3B7A21]'
                            : 'border-[#EAE3D5] bg-white hover:border-[#8BB168]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2 text-xs font-bold text-[#1C1917]">
                          <span
                            className={`flex h-3 w-3 items-center justify-center rounded-full border ${
                              isSelected
                                ? 'border-[#1C1917]'
                                : 'border-[#78716C]'
                            }`}
                          >
                            {isSelected && (
                              <span className="h-1.5 w-1.5 rounded-full bg-[#1C1917]" />
                            )}
                          </span>
                          <span>{slot.title}</span>
                        </span>
                        <span className="mt-1 text-[11px] tabular-nums text-[#6B655D]">
                          {shippingText}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Carte 3 : Et pour vous tenir au courant */}
              <div className="rounded-2xl border border-[#EAE3D5] bg-white p-5 shadow-[0_6px_22px_-16px_rgba(25,59,23,0.12)] sm:p-7">
                <h2 className="font-sans text-lg font-bold text-[#1C1917]">
                  Et pour vous tenir au courant
                </h2>

                <div className="mt-4">
                  <p className="text-[11px] font-semibold text-[#1C1917]">
                    Vous êtes au Sénégal ?
                  </p>
                  <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setIsInSenegal(true)}
                      className={`flex h-10 cursor-pointer items-center justify-center rounded-lg border px-4 text-xs transition-all ${
                        isInSenegal
                          ? 'border-[#3B7A21] bg-white font-semibold text-[#1C1917] ring-1 ring-[#3B7A21]'
                          : 'border-[#EAE3D5] bg-white font-medium text-[#57524C] hover:border-[#8BB168]'
                      }`}
                    >
                      Oui, je suis au Sénégal
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsInSenegal(false)}
                      className={`flex h-10 cursor-pointer items-center justify-center rounded-lg border px-4 text-xs transition-all ${
                        !isInSenegal
                          ? 'border-[#3B7A21] bg-white font-semibold text-[#1C1917] ring-1 ring-[#3B7A21]'
                          : 'border-[#EAE3D5] bg-white font-medium text-[#57524C] hover:border-[#8BB168]'
                      }`}
                    >
                      Non, je suis à l’étranger
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="gift-sender-whatsapp"
                      className="block text-[11px] font-semibold text-[#1C1917]"
                    >
                      {isInSenegal
                        ? 'Numéro WhatsApp (+221) *'
                        : 'Votre WhatsApp (avec indicatif) *'}
                    </label>
                    <input
                      id="gift-sender-whatsapp"
                      type="tel"
                      required
                      value={senderWhatsapp}
                      onChange={(e) => setSenderWhatsapp(e.target.value)}
                      placeholder={
                        isInSenegal
                          ? '+221 77 123 45 67'
                          : '+33 6 12 34 56 78'
                      }
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#EAE3D5] bg-[#FAF8F4] px-3.5 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:border-[#3B7A21] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {isInSenegal ? (
                    <div>
                      <label
                        htmlFor="gift-sender-quartier"
                        className="block text-[11px] font-semibold text-[#1C1917]"
                      >
                        Quartier *
                      </label>
                      <select
                        id="gift-sender-quartier"
                        value={senderQuartier}
                        onChange={(e) => setSenderQuartier(e.target.value)}
                        className="mt-1.5 h-10 w-full rounded-lg border border-[#EAE3D5] bg-[#FAF8F4] px-3 text-xs text-[#1C1917] focus:border-[#3B7A21] focus:bg-white focus:outline-none"
                      >
                        {QUARTIER_OPTIONS.map((q) => (
                          <option key={q} value={q}>
                            {q}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="gift-sender-location"
                        className="block text-[11px] font-semibold text-[#1C1917]"
                      >
                        Pays / Ville de résidence
                      </label>
                      <input
                        id="gift-sender-location"
                        type="text"
                        value={senderCityCountry}
                        onChange={(e) => setSenderCityCountry(e.target.value)}
                        placeholder="France · Paris"
                        className="mt-1.5 h-10 w-full rounded-lg border border-[#EAE3D5] bg-[#FAF8F4] px-3.5 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:border-[#3B7A21] focus:bg-white focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="gift-sender-name"
                      className="block text-[11px] font-semibold text-[#1C1917]"
                    >
                      Votre prénom
                    </label>
                    <input
                      id="gift-sender-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Fatou"
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#EAE3D5] bg-[#FAF8F4] px-3.5 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:border-[#3B7A21] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="gift-sender-email"
                      className="block text-[11px] font-semibold text-[#1C1917]"
                    >
                      Votre e-mail (facultatif)
                    </label>
                    <input
                      id="gift-sender-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="fatou@example.com"
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#EAE3D5] bg-[#FAF8F4] px-3.5 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:border-[#3B7A21] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <p className="mt-3 text-[11px] text-[#6B655D]">
                  Le récapitulatif et le suivi vous seront envoyés à cette adresse.
                </p>
              </div>
            </div>

            {/* Colonne droite : Récapitulatif "Votre cadeau" avec Total avec livraison */}
            <aside className="rounded-2xl border border-[#EAE3D5] bg-white p-6 shadow-[0_10px_28px_-18px_rgba(25,59,23,0.12)] lg:sticky lg:top-24 lg:col-span-4">
              <h2 className="font-sans text-xl font-bold text-[#1C1917]">
                Votre cadeau
              </h2>

              <div className="mt-4 space-y-2.5 border-b border-[#EFEAE0] pb-4 text-xs">
                {resolvedGiftItems.map(({ product: itemProduct, quantity: itemQty }) => (
                  <div
                    key={itemProduct.id}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="text-[#57524C]">
                      {itemProduct.name} × {itemQty}
                    </span>
                    <span className="font-bold tabular-nums text-[#1C1917]">
                      {formatPrice(itemProduct.priceXof * itemQty, currency)}
                    </span>
                  </div>
                ))}

                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#57524C]">Message cadeau</span>
                  <span className="font-bold text-[#1C1917]">Offert</span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#57524C]">Livraison à Dakar</span>
                  <span className="font-bold tabular-nums text-[#1C1917]">
                    {shippingXof === 0
                      ? 'Offerte'
                      : formatPrice(shippingXof, currency)}
                  </span>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-[#EDF4E5] px-4 py-3.5">
                <p className="text-[11px] font-medium text-[#43593B]">
                  Total avec livraison
                </p>
                <p className="mt-1 text-2xl font-extrabold leading-tight tabular-nums text-[#1C1917]">
                  {formatPrice(totalXof, currency)}
                </p>
                <p className="mt-0.5 text-xs font-medium tabular-nums text-[#57524C]">
                  ≈ {formatPrice(totalXof, secondaryCurrency)}
                </p>
              </div>

              <button
                type="submit"
                className="mt-4 flex h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-[#C4420E] px-5 text-sm font-semibold text-white shadow-[0_12px_24px_-8px_rgba(196,66,14,0.52)] transition-all hover:bg-[#A63509] active:scale-[0.99]"
              >
                Continuer vers le paiement
              </button>

              <p className="mt-3 text-[11px] leading-relaxed text-[#6B655D]">
                Les fruits sont choisis le jour de la livraison. Toute
                substitution vous sera proposée.
              </p>

              <button
                type="button"
                onClick={() => onOpenAssistant('fr', 'text')}
                className="mt-3.5 flex h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-[#EEF4E5] px-4 text-center text-[13px] font-semibold text-[#245614] transition-colors hover:bg-[#E2EDD3]"
              >
                Une question ? Assistant FR / WO
              </button>
            </aside>
          </form>
        )}

        {/* ÉTAPE 04 : PAIEMENT ("Plus qu’un geste avant le sourire.") */}
        {currentStep === 4 && resolvedGiftItems.length > 0 && !confirmedOrder && (() => {
          const usdFormatted = `${(totalXof / 605).toFixed(2).replace('.', ',')} $`;
          const eurFormatted = formatPrice(totalXof, 'EUR');
          const chargedLabel =
            paymentMethod === 'card'
              ? cardCurrency === 'EUR'
                ? eurFormatted
                : usdFormatted
              : formatPrice(totalXof, 'XOF');

          const displayZone = deliveryZone.startsWith('Retrait')
            ? deliveryZone
            : `${deliveryZone}, ${recipientCity.trim() || 'Dakar'}`;
          const displaySlot =
            deliverySlot === 'today'
              ? "Aujourd'hui, 15h–17h"
              : 'Demain, 10h–12h';

          return (
            <div className="mt-7 grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
              {/* Colonne gauche : Résumé destinataire + Moyen de paiement + Consentement */}
              <div className="space-y-5 lg:col-span-8">
                {formError && (
                  <p className="rounded-xl border border-[#E64815]/30 bg-[#FFF5F2] px-4 py-3 text-xs font-medium text-[#9E2B07]">
                    {formError}
                  </p>
                )}

                {/* Carte 1 : Pour {recipientName} */}
                <div className="rounded-2xl border border-[#EAE3D5] bg-white p-5 shadow-[0_6px_22px_-16px_rgba(25,59,23,0.12)] sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-sans text-base font-bold text-[#1C1917]">
                        Pour {recipientName.trim() || 'Aminata Diop'}
                      </h2>
                      <p className="mt-1.5 text-xs text-[#57524C]">
                        {displayZone} ·{' '}
                        {addressDetails.trim() || 'Villa 12, près de la mairie'}
                      </p>
                      <p className="mt-0.5 text-xs text-[#57524C]">
                        {displaySlot} · WhatsApp :{' '}
                        {recipientPhone.trim() || '+221 77 123 45 67'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      className="cursor-pointer text-xs font-semibold text-[#2F681B] transition-colors hover:underline shrink-0"
                    >
                      Modifier
                    </button>
                  </div>
                </div>

                {/* Carte 2 : Comment souhaitez-vous payer ? */}
                <div className="rounded-2xl border border-[#EAE3D5] bg-white p-5 shadow-[0_6px_22px_-16px_rgba(25,59,23,0.12)] sm:p-7">
                  <h2 className="font-sans text-lg font-bold text-[#1C1917]">
                    Comment souhaitez-vous payer ?
                  </h2>

                  {/* 3 onglets : Carte bancaire / Wave / Orange Money */}
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {(
                      [
                        { id: 'card', label: 'Carte bancaire' },
                        { id: 'wave', label: 'Wave' },
                        { id: 'orange-money', label: 'Orange Money' },
                      ] as const
                    ).map((opt) => {
                      const isActive = paymentMethod === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPaymentMethod(opt.id)}
                          className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border px-4 text-xs transition-all ${
                            isActive
                              ? 'border-[#3B7A21] bg-white font-semibold text-[#1C1917] ring-1 ring-[#3B7A21]'
                              : 'border-[#E6E0D4] bg-white font-medium text-[#44403C] hover:border-[#8BB168]'
                          }`}
                        >
                          <span
                            className={`flex h-2.5 w-2.5 items-center justify-center rounded-full border ${
                              isActive
                                ? 'border-[#1C1917]'
                                : 'border-[#78716C]'
                            }`}
                          >
                            {isActive && (
                              <span className="h-1.5 w-1.5 rounded-full bg-[#1C1917]" />
                            )}
                          </span>
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {paymentMethod === 'card' ? (
                    <div className="mt-5">
                      {/* Votre devise : EUR / USD */}
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-[11px] font-medium text-[#57524C]">
                          Votre devise
                        </span>
                        {(['EUR', 'USD'] as const).map((curr) => {
                          const isCurr = cardCurrency === curr;
                          return (
                            <button
                              key={curr}
                              type="button"
                              onClick={() => setCardCurrency(curr)}
                              className={`inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 text-[11px] font-semibold transition-all ${
                                isCurr
                                  ? 'border-[#C8DFB3] bg-[#EFF4E5] text-[#1C1917]'
                                  : 'border-[#E6E0D4] bg-white text-[#57524C] hover:border-[#8BB168]'
                              }`}
                            >
                              <span>{curr}</span>
                              <span
                                className={`h-2 w-2 rounded-full border ${
                                  isCurr
                                    ? 'border-[#1C1917] bg-[#1C1917]'
                                    : 'border-[#78716C]'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4 space-y-4">
                        <div>
                          <label
                            htmlFor="gift-card-holder"
                            className="block text-[11px] font-semibold text-[#1C1917]"
                          >
                            Titulaire de la carte
                          </label>
                          <input
                            id="gift-card-holder"
                            type="text"
                            autoComplete="cc-name"
                            value={cardHolderName}
                            onChange={(e) => setCardHolderName(e.target.value)}
                            placeholder={senderName.trim() || 'Fatou Diop'}
                            className="mt-1.5 h-10 w-full rounded-lg border border-[#EAE3D5] bg-[#FAF8F4] px-3.5 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:border-[#3B7A21] focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="gift-card-number-demo"
                            className="block text-[11px] font-semibold text-[#1C1917]"
                          >
                            Numéro de carte — exemple
                          </label>
                          <input
                            id="gift-card-number-demo"
                            type="text"
                            readOnly
                            value="4242 4242 4242 4242"
                            aria-describedby="gift-demo-payment-note"
                            className="mt-1.5 h-10 w-full rounded-lg border border-[#EAE3D5] bg-[#FAF8F4] px-3.5 text-xs tracking-wider tabular-nums text-[#57524C] focus:outline-none"
                          />
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="gift-card-exp-demo"
                              className="block text-[11px] font-semibold text-[#1C1917]"
                            >
                              Expiration
                            </label>
                            <input
                              id="gift-card-exp-demo"
                              type="text"
                              readOnly
                              value="12 / 28"
                              className="mt-1.5 h-10 w-full rounded-lg border border-[#EAE3D5] bg-[#FAF8F4] px-3.5 text-xs tabular-nums text-[#57524C] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="gift-card-cvc-demo"
                              className="block text-[11px] font-semibold text-[#1C1917]"
                            >
                              Cryptogramme
                            </label>
                            <input
                              id="gift-card-cvc-demo"
                              type="text"
                              readOnly
                              value="•••"
                              className="mt-1.5 h-10 w-full rounded-lg border border-[#EAE3D5] bg-[#FAF8F4] px-3.5 text-xs text-[#57524C] focus:outline-none"
                            />
                          </div>
                        </div>

                        <p
                          id="gift-demo-payment-note"
                          className="text-[10.5px] text-[#6B655D]"
                        >
                          Démonstration de paiement · Aucun débit réel.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5 space-y-4">
                      <div className="rounded-xl border border-[#DCE6CF] bg-[#F5F9EE] p-4">
                        <p className="text-xs font-bold text-[#245614]">
                          {paymentMethod === 'wave'
                            ? 'Règlement instantané via Wave Sénégal'
                            : 'Règlement sécurisé via Orange Money'}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#57524C]">
                          Après confirmation, votre lien de paiement{' '}
                          {paymentMethod === 'wave' ? 'Wave' : 'Orange Money'}{' '}
                          ou confirmation WhatsApp s’ouvre directement pour
                          valider{' '}
                          <strong className="text-[#1C1917]">
                            {formatPrice(totalXof, 'XOF')}
                          </strong>
                          .
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="gift-mobile-wallet"
                          className="block text-[11px] font-semibold text-[#1C1917]"
                        >
                          Numéro {paymentMethod === 'wave' ? 'Wave' : 'Orange Money'}
                        </label>
                        <input
                          id="gift-mobile-wallet"
                          type="tel"
                          value={mobileWalletNumber || senderWhatsapp}
                          onChange={(e) =>
                            setMobileWalletNumber(e.target.value)
                          }
                          placeholder="+221 77 123 45 67"
                          className="mt-1.5 h-10 w-full rounded-lg border border-[#EAE3D5] bg-[#FAF8F4] px-3.5 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:border-[#3B7A21] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Carte 3 : Acceptation des conditions & confidentialité */}
                <div className="rounded-2xl border border-[#EAE3D5] bg-white p-5 shadow-[0_6px_22px_-16px_rgba(25,59,23,0.12)] sm:p-6">
                  <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#1C1917]">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      className="mt-0.5 h-3.5 w-3.5 cursor-pointer rounded border-[#C5BFB2] accent-[#2F681B]"
                    />
                    <span className="font-medium">
                      J’accepte les conditions de vente et la politique de
                      confidentialité.
                    </span>
                  </label>
                  <p className="mt-2.5 text-[11px] text-[#6B655D]">
                    La photo de remise sera partagée uniquement avec l’accord du
                    destinataire.
                  </p>
                </div>
              </div>

              {/* Colonne droite : Récapitulatif "Votre cadeau" + Bouton Payer */}
              <div className="lg:sticky lg:top-24 lg:col-span-4">
                <aside className="rounded-2xl border border-[#EAE3D5] bg-white p-6 shadow-[0_10px_28px_-18px_rgba(25,59,23,0.12)]">
                  <h2 className="font-sans text-xl font-bold text-[#1C1917]">
                    Votre cadeau
                  </h2>

                  <div className="mt-4 space-y-2.5 border-b border-[#EFEAE0] pb-4 text-xs">
                    {resolvedGiftItems.map(({ product: itemProduct, quantity: itemQty }) => (
                      <div
                        key={itemProduct.id}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="text-[#57524C]">
                          {itemProduct.name} × {itemQty}
                        </span>
                        <span className="font-bold tabular-nums text-[#1C1917]">
                          {formatPrice(itemProduct.priceXof * itemQty, 'XOF')}
                        </span>
                      </div>
                    ))}

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#57524C]">Message cadeau</span>
                      <span className="font-bold text-[#1C1917]">Offert</span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#57524C]">Livraison à Dakar</span>
                      <span className="font-bold tabular-nums text-[#1C1917]">
                        {shippingXof === 0
                          ? 'Offerte'
                          : formatPrice(shippingXof, 'XOF')}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl bg-[#EDF4E5] px-4 py-3.5">
                    <p className="text-[11px] font-medium text-[#43593B]">
                      Total avec livraison
                    </p>
                    <p className="mt-1 text-2xl font-extrabold leading-tight tabular-nums text-[#1C1917]">
                      {formatPrice(totalXof, 'XOF')}
                    </p>
                    <p className="mt-0.5 text-xs font-medium tabular-nums text-[#57524C]">
                      {paymentMethod === 'card'
                        ? `Débité en ${cardCurrency} : ${chargedLabel}`
                        : `≈ ${eurFormatted}`}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={handleConfirmOrder}
                    className="mt-4 flex h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-[#C4420E] px-5 text-sm font-semibold text-white shadow-[0_12px_24px_-8px_rgba(196,66,14,0.52)] transition-all hover:bg-[#A63509] active:scale-[0.99] disabled:opacity-60"
                  >
                    {isSubmitting
                      ? 'Enregistrement en cours...'
                      : `Payer ${chargedLabel}`}
                  </button>

                  <p className="mt-3 text-[11px] leading-relaxed text-[#6B655D]">
                    Les fruits sont choisis le jour de la livraison. Toute
                    substitution vous sera proposée.
                  </p>

                  <button
                    type="button"
                    onClick={() => onOpenAssistant('fr', 'text')}
                    className="mt-3.5 flex h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-[#EEF4E5] px-4 text-center text-[13px] font-semibold text-[#245614] transition-colors hover:bg-[#E2EDD3]"
                  >
                    Une question ? Assistant FR / WO
                  </button>
                </aside>

                <p className="mt-3 px-1 text-[10.5px] text-[#6B655D]">
                  Taux indicatif : 1 € = 655,957 FCFA. Frais bancaires éventuels
                  exclus.
                </p>
              </div>
            </div>
          );
        })()}

        {/* CONFIRMATION FINALE ("Merci {sender}, votre cadeau se prépare !") */}
        {confirmedOrder && (() => {
          const confirmBasket = primaryBasket ?? showcaseProducts[0];
          const firstNameSender =
            confirmedOrder.senderName.split(/\s+/)[0] ||
            confirmedOrder.senderName;
          const firstNameRecipient =
            confirmedOrder.recipientName.split(/\s+/)[0] ||
            confirmedOrder.recipientName;
          const quartierShort =
            deliveryZone.split(',')[0]?.trim() || 'Mermoz';
          const estimatedArrival =
            deliverySlot === 'today' ? 'Arrivée estimée vers 16h' : 'Livraison prévue demain matin';
          const confirmedAmountLabel =
            confirmedOrder.paymentMethod === 'card'
              ? formatPrice(confirmedOrder.totalXof, 'EUR')
              : formatPrice(confirmedOrder.totalXof, 'XOF');

          const trackingStages = [
            {
              num: '01',
              title: 'Commande confirmée',
              subtitle: 'Votre paiement et votre commande ont été validés.',
              state: 'done' as const,
            },
            {
              num: '02',
              title: 'Au marché, pour vous',
              subtitle:
                'Je sélectionne les fruits frais et prépare votre message.',
              state: 'active' as const,
            },
            {
              num: '03',
              title: `En route vers ${quartierShort}`,
              subtitle: 'Vous serez informée du départ du livreur.',
              state: 'pending' as const,
            },
            {
              num: '04',
              title: 'Le sourire à la porte',
              subtitle: 'Livraison au destinataire et confirmation WhatsApp.',
              state: 'pending' as const,
            },
          ];

          return (
            <div className="mt-5 space-y-6">
              {/* Bannière verte douce de confirmation */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#DFEAD0] bg-[#EFF4E5] px-6 py-6 sm:flex-row sm:items-center sm:px-8 sm:py-7">
                <div>
                  <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-[40px]">
                    Merci {firstNameSender}, votre cadeau se prépare !
                  </h1>
                  <p className="mt-2 text-sm text-[#495740]">
                    {confirmBasket?.name ?? 'Panier Teranga'} pour{' '}
                    {firstNameRecipient} ·{' '}
                    {confirmedOrder.checkoutUrl
                      ? `Commande de ${confirmedAmountLabel} enregistrée`
                      : `Paiement de ${confirmedAmountLabel} confirmé`}
                  </p>
                </div>

                <div className="w-fit shrink-0 rounded-xl border border-[#DCE6CC] bg-white px-4 py-2.5 text-left shadow-2xs">
                  <p className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#57524C]">
                    Numéro de commande
                  </p>
                  <p className="mt-0.5 text-sm font-extrabold tabular-nums text-[#1C1917]">
                    {confirmedOrder.orderNumber}
                  </p>
                </div>
              </div>

              {/* Grille 2 colonnes : Suivi & étapes (gauche) + Panier récapitulatif (droite) */}
              <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
                {/* Colonne gauche */}
                <div className="space-y-5 lg:col-span-8">
                  {/* Bloc 1 : Préparation en cours */}
                  <div className="rounded-2xl border border-[#EAE3D5] bg-white p-6 shadow-[0_6px_22px_-16px_rgba(25,59,23,0.12)] sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-sans text-lg font-bold text-[#1C1917]">
                        Préparation en cours
                      </h2>
                      <span className="text-xs font-semibold text-[#2F681B]">
                        {estimatedArrival}
                      </span>
                    </div>

                    <ol className="mt-5 space-y-4">
                      {trackingStages.map((stage) => (
                        <li
                          key={stage.num}
                          className="flex items-start gap-3.5"
                        >
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums ${
                              stage.state === 'done'
                                ? 'bg-[#3B7A21] text-white'
                                : stage.state === 'active'
                                  ? 'bg-[#C4420E] text-white'
                                  : 'bg-[#F0ECE2] text-[#6B655D]'
                            }`}
                          >
                            {stage.num}
                          </span>
                          <div>
                            <p className="text-xs font-bold text-[#1C1917]">
                              {stage.title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#57524C]">
                              {stage.subtitle}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Bloc 2 : Comment suivre ma commande ? */}
                  <div className="rounded-2xl border border-[#EAE3D5] bg-white p-6 shadow-[0_6px_22px_-16px_rgba(25,59,23,0.12)] sm:p-7">
                    <h2 className="font-sans text-lg font-bold text-[#1C1917]">
                      Comment suivre ma commande ?
                    </h2>

                    <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                      <div className="rounded-xl bg-[#F4F7ED] p-4">
                        <p className="text-xs font-bold text-[#1C1917]">
                          Sur cette page
                        </p>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-[#57524C]">
                          Cette page se met à jour à chaque étape. Numéro de
                          commande : {confirmedOrder.orderNumber}.
                        </p>
                      </div>

                      <div className="rounded-xl bg-[#F4F7ED] p-4">
                        <p className="text-xs font-bold text-[#1C1917]">
                          Sur WhatsApp
                        </p>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-[#57524C]">
                          Vous recevez un message à chaque étape : commande
                          confirmée, départ du livreur, livraison.
                        </p>
                      </div>

                      <div className="rounded-xl bg-[#F4F7ED] p-4">
                        <p className="text-xs font-bold text-[#1C1917]">
                          Avec l’assistant
                        </p>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-[#57524C]">
                          Une question ? Écrivez à l’assistant en français ou en
                          wolof, avec votre numéro de commande.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onOpenOrderTracking ?? onBackToHome}
                      className="mt-5 inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-[#163414] px-6 text-[13px] font-semibold text-white transition-colors hover:bg-[#234E1E]"
                    >
                      Retrouver mes commandes
                    </button>
                  </div>

                  {/* Bloc 3 : Un souvenir de votre attention */}
                  <div className="rounded-2xl border border-[#EAE3D5] bg-white p-6 shadow-[0_6px_22px_-16px_rgba(25,59,23,0.12)] sm:p-7">
                    <h2 className="font-sans text-lg font-bold text-[#1C1917]">
                      Un souvenir de votre attention
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#57524C]">
                      La photo de remise apparaîtra ici après la livraison, avec
                      l’accord de {firstNameRecipient}. Vous la recevrez aussi
                      sur WhatsApp.
                    </p>
                    <span className="mt-3.5 inline-flex rounded-lg bg-[#EFF4E5] px-3.5 py-2 text-[11px] font-semibold text-[#2F681B]">
                      En attente de livraison
                    </span>
                  </div>
                </div>

                {/* Colonne droite : Carte Panier confirmé */}
                <aside className="rounded-2xl border border-[#EAE3D5] bg-white p-6 shadow-[0_10px_28px_-18px_rgba(25,59,23,0.12)] lg:sticky lg:top-24 lg:col-span-4">
                  {confirmBasket && (
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F4F1EA]">
                      <ProductVisual product={confirmBasket} />
                    </div>
                  )}

                  <h2 className="mt-4 font-sans text-xl font-bold text-[#1C1917]">
                    {confirmBasket?.name ?? 'Panier Teranga'}
                  </h2>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#57524C]">
                    {confirmBasket?.id === 'panier-teranga-soleil'
                      ? 'Environ 5 kg'
                      : (confirmBasket?.packingDetails ?? 'Sélection Teranga')}{' '}
                    · {maturityPreference}
                    <br />
                    Pour {confirmedOrder.recipientName} ·{' '}
                    {confirmedOrder.deliveryZone}
                  </p>

                  {giftNote.trim() && (
                    <div className="mt-4 rounded-xl bg-[#EFF4E5] px-4 py-3.5">
                      <p className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#2F681B]">
                        Votre petit mot
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#2F4128]">
                        « {giftNote.trim()} »
                      </p>
                    </div>
                  )}

                  <p className="mt-4 text-sm font-extrabold tabular-nums text-[#1C1917]">
                    Total réglé : {formatPrice(confirmedOrder.totalXof, 'XOF')} ·{' '}
                    {formatPrice(confirmedOrder.totalXof, 'EUR')}
                  </p>

                  {confirmedOrder.checkoutUrl && (
                    <a
                      href={confirmedOrder.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3.5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#163414] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#234E1E]"
                    >
                      <span>Finaliser le règlement en ligne</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <a
                    href={buildWhatsAppTrackingUrl(confirmedOrder.orderNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3.5 flex h-12 w-full items-center justify-center rounded-xl bg-[#C4420E] px-5 text-sm font-semibold text-white shadow-[0_12px_24px_-8px_rgba(196,66,14,0.52)] transition-all hover:bg-[#A63509]"
                  >
                    Recevoir le suivi sur WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenAssistant('fr', 'text')}
                    className="mt-2.5 flex h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-[#EEF4E5] px-4 text-[13px] font-semibold text-[#245614] transition-colors hover:bg-[#E2EDD3]"
                  >
                    Contacter l’assistant FR / WO
                  </button>

                  <p className="mt-3 text-[10.5px] text-[#6B655D]">
                    Besoin d’une personne ? Écrivez-nous sur WhatsApp.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedOrder(null);
                      setCurrentStep(1);
                    }}
                    className="mt-3 cursor-pointer text-[11px] font-semibold text-[#2F681B] underline-offset-4 hover:underline"
                  >
                    Offrir un autre panier
                  </button>
                </aside>
              </div>
            </div>
          );
        })()}

        {/* Bandeau vert sauge d’engagements (hors confirmation) */}
        {!confirmedOrder && (
          <>
            <div className="mt-10 rounded-xl bg-[#E7F1DC] px-6 py-4">
              <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-xs font-semibold text-[#245614]">
                <span>Livraison à Dakar en 2h</span>
                <span>Un message cadeau offert</span>
                <span>Une photo à la livraison</span>
              </div>
            </div>

            <p className="mt-3 text-[11px] text-[#6B655D]">
              Prix des paniers hors livraison. Composition ajustée selon les
              arrivages, avec votre accord.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
