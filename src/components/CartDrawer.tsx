import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Banknote,
  Check,
  ExternalLink,
  Gift,
  Globe,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Store,
  Trash2,
  Truck,
  User,
  X,
} from 'lucide-react';
import { useFirebaseAuth } from '../contexts/FirebaseAuthContext';
import {
  DAKAR_DELIVERY_ZONES,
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
import { CardBrandIcon, OrangeMoneyIcon, WaveIcon } from './PaymentIcons';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  products: Product[];
  currency: CurrencyCode;
  items: CartItem[];
  lastOrder: OrderConfirmation | null;
  onClose: () => void;
  onUpdateQuantity: (
    productId: string,
    variantId: string,
    delta: number,
    maturityLabel?: string,
  ) => void;
  onRemoveItem: (
    productId: string,
    variantId: string,
    maturityLabel?: string,
  ) => void;
  onPlaceOrder: (details: ShippingDetails) => Promise<OrderConfirmation>;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmation';

const PAYMENT_LABELS: Record<ShippingDetails['paymentMethod'], string> = {
  wave: 'Wave Sénégal',
  'orange-money': 'Orange Money',
  card: 'Carte bancaire (Diaspora)',
  cod: 'Espèces à la livraison',
};

export function CartDrawer({
  isOpen,
  products,
  currency,
  items,
  lastOrder,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const { user, isAuthLoading, authError, signIn } = useFirebaseAuth();
  const [step, setStep] = useState<DrawerStep>('cart');
  const [confirmedOrder, setConfirmedOrder] =
    useState<OrderConfirmation | null>(null);
  const [formError, setFormError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLocalForOther, setIsLocalForOther] = useState(false);
  const [formData, setFormData] = useState<ShippingDetails>({
    buyerType: 'local',
    senderName: '',
    senderWhatsapp: '',
    recipientName: '',
    recipientPhone: '',
    deliveryZone: DAKAR_DELIVERY_ZONES[1],
    addressDetails: '',
    giftNote: '',
    paymentMethod: 'wave',
  });

  const localDeliveryZones = DAKAR_DELIVERY_ZONES.filter(
    (z) => !z.startsWith('Retrait') && !z.startsWith('Expédition Diaspora'),
  );
  const pickupZone =
    DAKAR_DELIVERY_ZONES.find((z) => z.startsWith('Retrait')) ??
    'Retrait au Marché Sandika (Pikine) — Gratuit';
  const inputClass =
    'mt-1.5 h-11 w-full rounded-xl border border-[#DDD6C7] bg-[#FAF8F4] px-3.5 text-sm text-[#1C1917] placeholder:text-[#8E877D] focus:border-[#3B7A21] focus:bg-white focus:outline-none';
  const labelClass = 'block text-xs font-semibold text-[#3F3B36]';

  useEffect(() => {
    if (!isOpen) return;
    if (items.length > 0 && step === 'confirmation') {
      setStep('cart');
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, items.length, step, onClose]);

  if (!isOpen) return null;

  const resolvedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant =
        product.variants.find((v) => v.id === item.variantId) ??
        product.variants[0];
      const unitPriceXof = product.priceXof + (variant?.priceDeltaXof ?? 0);
      return {
        ...item,
        product,
        variant,
        unitPriceXof,
        lineTotalXof: unitPriceXof * item.quantity,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotalXof = resolvedItems.reduce(
    (sum, entry) => sum + entry.lineTotalXof,
    0,
  );
  const isStandPickup = formData.deliveryZone.startsWith('Retrait');
  const shippingXof =
    subtotalXof === 0 ||
    isStandPickup ||
    subtotalXof >= FREE_SHIPPING_THRESHOLD_XOF
      ? 0
      : STANDARD_SHIPPING_FEE_XOF;
  const secondaryCurrency: CurrencyCode = currency === 'XOF' ? 'EUR' : 'XOF';
  const totalXof = subtotalXof + shippingXof;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_XOF - subtotalXof,
  );
  const shippingProgress = Math.min(
    100,
    Math.round((subtotalXof / FREE_SHIPPING_THRESHOLD_XOF) * 100),
  );
  const isDeliveryFree = shippingXof === 0;
  const deliveryLabel = isStandPickup
    ? 'Gratuit (Retrait Stand N° 18)'
    : isDeliveryFree
      ? 'Offerte (dès 20 000 FCFA)'
      : formatPrice(shippingXof, currency);

  const handleSwitchBuyerType = (type: 'local' | 'diaspora') => {
    setFormError('');
    if (type === 'local') {
      const nextZone = formData.deliveryZone.startsWith('Expédition Diaspora')
        ? localDeliveryZones[0] ?? DAKAR_DELIVERY_ZONES[1]
        : formData.deliveryZone;
      setFormData({
        ...formData,
        buyerType: 'local',
        deliveryZone: nextZone,
        paymentMethod: formData.paymentMethod === 'card' ? 'wave' : formData.paymentMethod,
      });
    } else {
      setFormData({
        ...formData,
        buyerType: 'diaspora',
        paymentMethod: 'card',
      });
    }
  };

  const handleCheckoutSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const isDiaspora = formData.buyerType === 'diaspora';
    const needsRecipient = isDiaspora || isLocalForOther;
    const needsAddress = !isStandPickup;

    if (!formData.senderName.trim() || !formData.senderWhatsapp.trim()) {
      setFormError(
        isDiaspora
          ? 'Veuillez renseigner votre nom et votre numéro WhatsApp (expéditeur).'
          : 'Veuillez renseigner votre nom complet et votre numéro de téléphone.',
      );
      return;
    }
    if (
      needsRecipient &&
      (!formData.recipientName.trim() || !formData.recipientPhone.trim())
    ) {
      setFormError(
        isDiaspora
          ? 'Veuillez renseigner le nom et le téléphone Sénégal du bénéficiaire à Dakar.'
          : 'Veuillez renseigner le nom et le téléphone de la personne qui recevra la commande.',
      );
      return;
    }
    if (needsAddress && !formData.addressDetails.trim()) {
      setFormError(
        'Veuillez préciser le quartier et un repère pour faciliter la livraison.',
      );
      return;
    }

    const payload: ShippingDetails = {
      ...formData,
      recipientName: needsRecipient
        ? formData.recipientName.trim()
        : formData.senderName.trim(),
      recipientPhone: needsRecipient
        ? formData.recipientPhone.trim()
        : formData.senderWhatsapp.trim(),
      addressDetails: isStandPickup
        ? 'Retrait au Marché Sandika, Stand N° 18, Pikine'
        : formData.addressDetails.trim(),
    };

    setFormError('');
    setIsSubmitting(true);
    try {
      const order = await onPlaceOrder(payload);
      setConfirmedOrder(order);
      setStep('confirmation');
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'Impossible de valider la commande pour le moment. Réessayez.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayOrder = confirmedOrder ?? lastOrder;

  const buildOrderWhatsAppSummary = (order: OrderConfirmation) => {
    const itemsText = order.items
      .map((i) => `- ${i.name} (${i.variantLabel}) x${i.quantity}`)
      .join('\n');
    return `Expéditeur: ${order.senderName} (${order.senderWhatsapp})\nDestinataire: ${order.recipientName} (${order.recipientPhone})\nZone: ${order.deliveryZone}\nArticles:\n${itemsText}\nTotal: ${formatPrice(order.totalXof, 'XOF')}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Panier et commande SANDIKA délices"
      onClick={onClose}
    >
      <aside
        className="animate-sandika-drawer flex h-full w-full max-w-md flex-col bg-[#FCFBF8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* En-tête */}
        <div className="flex items-center justify-between border-b border-[#E6E0D4] px-6 py-5">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Retour au panier"
                className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#1C1917] hover:bg-[#F4F1EA]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-serif text-2xl font-medium text-[#1C1917]">
              {step === 'cart' && 'Votre Panier'}
              {step === 'checkout' && 'Livraison & Suivi'}
              {step === 'confirmation' && 'Commande enregistrée'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le panier"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-[#1C1917] transition-colors hover:bg-[#F4F1EA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Étape 1 : Panier */}
        {step === 'cart' && (
          <>
            {resolvedItems.length > 0 && (
              <div className="border-b border-[#E6E0D4] bg-[#F4F1EA]/80 px-6 py-3.5">
                <p className="text-xs text-[#57524C]">
                  {remainingForFreeShipping === 0 ? (
                    <span className="font-semibold text-[#3D7A1C]">
                      Livraison offerte sur Dakar &amp; Pikine débloquée !
                    </span>
                  ) : (
                    <>
                      Plus que{' '}
                      <span className="font-semibold tabular-nums text-[#1C1917]">
                        {formatPrice(remainingForFreeShipping, currency)}
                      </span>{' '}
                      pour la livraison offerte à Dakar &amp; Pikine.
                    </>
                  )}
                </p>
                <div className="mt-2 h-1.5 w-full bg-[#E6E0D4]">
                  <div
                    className="h-full bg-[#3D7A1C] transition-all duration-300"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {resolvedItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-serif text-2xl text-[#1C1917]">
                    Votre panier est vide
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#6B655D]">
                    Composez votre panier de mangues Kent, ditakh, madd ou
                    coffrets Teranga depuis le marché Sandika de Pikine.
                  </p>
                  {lastOrder && (
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedOrder(lastOrder);
                        setStep('confirmation');
                      }}
                      className="mt-6 h-11 cursor-pointer rounded-xl border border-[#163414] px-5 text-[13px] font-semibold text-[#163414] transition-colors hover:bg-[#163414] hover:text-white"
                    >
                      Suivre ma dernière commande (#{lastOrder.orderNumber})
                    </button>
                  )}
                </div>
              ) : (
                <ul className="divide-y divide-[#E6E0D4]">
                  {resolvedItems.map((entry) => (
                    <li
                      key={`${entry.productId}-${entry.variantId}-${entry.maturityLabel ?? 'std'}`}
                      className="flex gap-4 py-5 first:pt-0"
                    >
                      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#E6E0D4] bg-[#F4F1EA]">
                        <ProductVisual product={entry.product} />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-sm font-semibold text-[#1C1917]">
                              {entry.product.name}
                            </h3>
                            <p className="mt-0.5 text-xs text-[#6B655D]">
                              {entry.variant?.label}
                              {entry.maturityLabel &&
                              entry.product.category !== 'Édition Export'
                                ? ` · ${entry.maturityLabel}`
                                : ''}
                            </p>
                          </div>
                          <span className="text-sm font-semibold tabular-nums text-[#1C1917]">
                            {formatPrice(entry.lineTotalXof, currency)}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex h-9 items-center overflow-hidden rounded-lg border border-[#D8D2C5] bg-white">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(
                                  entry.productId,
                                  entry.variantId,
                                  -1,
                                  entry.maturityLabel,
                                )
                              }
                              aria-label="Retirer un exemplaire"
                              className="flex h-full w-8 cursor-pointer items-center justify-center text-[#1C1917] hover:bg-[#F4F1EA]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold tabular-nums">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(
                                  entry.productId,
                                  entry.variantId,
                                  1,
                                  entry.maturityLabel,
                                )
                              }
                              aria-label="Ajouter un exemplaire"
                              className="flex h-full w-8 cursor-pointer items-center justify-center text-[#1C1917] hover:bg-[#F4F1EA]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              onRemoveItem(
                                entry.productId,
                                entry.variantId,
                                entry.maturityLabel,
                              )
                            }
                            aria-label={`Supprimer ${entry.product.name}`}
                            className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 text-xs text-[#6B655D] transition-colors hover:text-[#1C1917]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Retirer</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {resolvedItems.length > 0 && (
              <div className="border-t border-[#E6E0D4] bg-white px-6 py-5">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#6B655D]">
                    <span>Sous-total</span>
                    <span className="tabular-nums text-[#1C1917]">
                      {formatPrice(subtotalXof, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6B655D]">
                    <span>Livraison Dakar / Pikine</span>
                    <span className="tabular-nums text-[#1C1917]">
                      {shippingXof === 0
                        ? 'Offerte'
                        : formatPrice(shippingXof, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#E6E0D4] pt-3 text-base font-semibold text-[#1C1917]">
                    <span>Total estimé</span>
                    <div className="text-right">
                      <span className="block tabular-nums">
                        {formatPrice(totalXof, currency)}
                      </span>
                      <span className="block text-[11.5px] font-normal tabular-nums text-[#6B655D]">
                        ≈ {formatPrice(totalXof, secondaryCurrency)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="mt-5 h-12 w-full cursor-pointer rounded-xl bg-[#C4420E] px-6 text-sm font-semibold text-white shadow-[0_12px_24px_-10px_rgba(196,66,14,0.52)] transition-all hover:bg-[#A63509] active:scale-[0.98]"
                >
                  Finaliser la commande
                </button>
              </div>
            )}
          </>
        )}

        {/* Étape 2 : Formulaire Diaspora ou Consommateur Local */}
        {step === 'checkout' && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="flex flex-1 flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-4 px-6 py-5">
              {formError && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#991B1B]/30 bg-[#FEE2E2]/50 px-4 py-3 text-xs font-medium text-[#991B1B]"
                >
                  {formError}
                </div>
              )}

              {/* Sélecteur clair : Client au Sénégal vs Diaspora */}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B655D]">
                  Qui passe la commande ?
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleSwitchBuyerType('local')}
                    aria-pressed={formData.buyerType === 'local'}
                    className={`flex cursor-pointer flex-col items-start rounded-xl border p-3 text-left transition-all ${
                      formData.buyerType === 'local'
                        ? 'border-[#163414] bg-[#163414] text-white shadow-sm'
                        : 'border-[#DDD6C7] bg-white text-[#1C1917] hover:border-[#163414]/40'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 text-xs font-bold">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Client au Sénégal</span>
                    </span>
                    <span
                      className={`mt-1 text-[10.5px] leading-snug ${
                        formData.buyerType === 'local'
                          ? 'text-white/80'
                          : 'text-[#6B655D]'
                      }`}
                    >
                      Livraison 2h ou retrait Stand N° 18
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSwitchBuyerType('diaspora')}
                    aria-pressed={formData.buyerType === 'diaspora'}
                    className={`flex cursor-pointer flex-col items-start rounded-xl border p-3 text-left transition-all ${
                      formData.buyerType === 'diaspora'
                        ? 'border-[#163414] bg-[#163414] text-white shadow-sm'
                        : 'border-[#DDD6C7] bg-white text-[#1C1917] hover:border-[#163414]/40'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 text-xs font-bold">
                      <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Diaspora (Étranger)</span>
                    </span>
                    <span
                      className={`mt-1 text-[10.5px] leading-snug ${
                        formData.buyerType === 'diaspora'
                          ? 'text-white/80'
                          : 'text-[#6B655D]'
                      }`}
                    >
                      Offrir à Dakar + photo WhatsApp
                    </span>
                  </button>
                </div>
              </div>

              {/* ====== FORMULAIRE A : CLIENT AU SÉNÉGAL (LOCAL) ====== */}
              {formData.buyerType === 'local' && (
                <>
                  <div className="rounded-xl border border-[#E6E0D4] bg-white p-4">
                    <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#163414]">
                      <User className="h-3.5 w-3.5 text-[#3B7A21]" aria-hidden="true" />
                      <span>1 · Vos coordonnées</span>
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="local-name" className={labelClass}>
                          Votre nom complet *
                        </label>
                        <input
                          id="local-name"
                          type="text"
                          required
                          value={formData.senderName}
                          onChange={(e) =>
                            setFormData({ ...formData, senderName: e.target.value })
                          }
                          placeholder="Awa Ndiaye"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="local-phone" className={labelClass}>
                          Téléphone / WhatsApp (+221) *
                        </label>
                        <input
                          id="local-phone"
                          type="tel"
                          required
                          value={formData.senderWhatsapp}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              senderWhatsapp: e.target.value,
                            })
                          }
                          placeholder="77 123 45 67"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#E6E0D4] bg-white p-4">
                    <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#163414]">
                      <Truck className="h-3.5 w-3.5 text-[#3B7A21]" aria-hidden="true" />
                      <span>2 · Mode de réception</span>
                    </p>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            deliveryZone: isStandPickup
                              ? localDeliveryZones[0] ?? DAKAR_DELIVERY_ZONES[1]
                              : formData.deliveryZone,
                          })
                        }
                        className={`inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-all ${
                          !isStandPickup
                            ? 'border-[#3B7A21] bg-[#EDF4E3] text-[#163414]'
                            : 'border-[#DDD6C7] bg-[#FAF8F4] text-[#57524C] hover:border-[#3B7A21]/50'
                        }`}
                      >
                        <Truck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Livraison</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            deliveryZone: pickupZone,
                          })
                        }
                        className={`inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-all ${
                          isStandPickup
                            ? 'border-[#3B7A21] bg-[#EDF4E3] text-[#163414]'
                            : 'border-[#DDD6C7] bg-[#FAF8F4] text-[#57524C] hover:border-[#3B7A21]/50'
                        }`}
                      >
                        <Store className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Retrait gratuit</span>
                      </button>
                    </div>

                    {isStandPickup ? (
                      <div className="mt-3 rounded-xl border border-[#DCE9D2] bg-[#F1F7EC] px-3.5 py-2.5 text-xs text-[#245614]">
                        <p className="font-semibold">
                          Marché Sandika, Stand N° 18 — Pikine
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#3B5E2E]">
                          Ouvert Lun–Sam de 10h à 20h · Frais de livraison : 0 FCFA.
                        </p>
                      </div>
                    ) : (
                      <div className="mt-3 space-y-3">
                        <div>
                          <label htmlFor="delivery-zone" className={labelClass}>
                            Commune / Zone de livraison *
                          </label>
                          <select
                            id="delivery-zone"
                            value={formData.deliveryZone}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                deliveryZone: e.target.value,
                              })
                            }
                            className={`${inputClass} cursor-pointer text-xs font-medium`}
                          >
                            {localDeliveryZones.map((zone) => (
                              <option key={zone} value={zone}>
                                {zone}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label htmlFor="address-details" className={labelClass}>
                            Quartier &amp; repère précis *
                          </label>
                          <input
                            id="address-details"
                            type="text"
                            required
                            value={formData.addressDetails}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                addressDetails: e.target.value,
                              })
                            }
                            placeholder="Pikine Icotaf, près de la pharmacie..."
                            className={inputClass}
                          />
                        </div>
                      </div>
                    )}

                    <label className="mt-3.5 flex cursor-pointer items-center gap-2 rounded-lg border border-[#EAE3D5] bg-[#FAF8F4] px-3 py-2 text-xs font-medium text-[#3F3B36]">
                      <input
                        type="checkbox"
                        checked={isLocalForOther}
                        onChange={(e) => setIsLocalForOther(e.target.checked)}
                        className="h-4 w-4 accent-[#163414]"
                      />
                      <span>Commander pour une autre personne</span>
                    </label>

                    {isLocalForOther && (
                      <div className="mt-3 grid grid-cols-1 gap-3 border-t border-[#F0EBE1] pt-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="recipient-name" className={labelClass}>
                            Nom du destinataire *
                          </label>
                          <input
                            id="recipient-name"
                            type="text"
                            required
                            value={formData.recipientName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                recipientName: e.target.value,
                              })
                            }
                            placeholder="Sokhna Ndiaye"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="recipient-phone" className={labelClass}>
                            Téléphone (+221) *
                          </label>
                          <input
                            id="recipient-phone"
                            type="tel"
                            required
                            value={formData.recipientPhone}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                recipientPhone: e.target.value,
                              })
                            }
                            placeholder="77 450 82 10"
                            className={inputClass}
                          />
                        </div>
                      </div>
                    )}

                    <div className="mt-3">
                      <label htmlFor="gift-note" className={labelClass}>
                        Instruction / note (optionnel)
                      </label>
                      <input
                        id="gift-note"
                        type="text"
                        value={formData.giftNote}
                        onChange={(e) =>
                          setFormData({ ...formData, giftNote: e.target.value })
                        }
                        placeholder="Appeler à l’arrivée, livrer avant 18h..."
                        className={inputClass}
                      />
                    </div>
                  </div>
                </>
              )}

              {/* ====== FORMULAIRE B : DIASPORA (OFFRIR À UN PROCHE) ====== */}
              {formData.buyerType === 'diaspora' && (
                <>
                  <div className="rounded-xl border border-[#E6E0D4] bg-white p-4">
                    <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#163414]">
                      <Globe className="h-3.5 w-3.5 text-[#3B7A21]" aria-hidden="true" />
                      <span>1 · Vos coordonnées (Expéditeur)</span>
                    </p>
                    <p className="mt-1.5 rounded-lg bg-[#F1F7EC] px-3 py-1.5 text-[11px] font-medium text-[#245614]">
                      La confirmation et la photo de remise vous seront envoyées sur ce WhatsApp.
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="sender-name" className={labelClass}>
                          Votre nom complet *
                        </label>
                        <input
                          id="sender-name"
                          type="text"
                          required
                          value={formData.senderName}
                          onChange={(e) =>
                            setFormData({ ...formData, senderName: e.target.value })
                          }
                          placeholder="Moussa Diop"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="sender-wa" className={labelClass}>
                          Votre WhatsApp (+33 / +1…) *
                        </label>
                        <input
                          id="sender-wa"
                          type="tel"
                          required
                          value={formData.senderWhatsapp}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              senderWhatsapp: e.target.value,
                            })
                          }
                          placeholder="+33 6 12 34 56 78"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#E6E0D4] bg-white p-4">
                    <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#C4420E]">
                      <Gift className="h-3.5 w-3.5 text-[#C4420E]" aria-hidden="true" />
                      <span>2 · Votre proche au Sénégal (Bénéficiaire)</span>
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="recipient-name" className={labelClass}>
                          Nom du bénéficiaire *
                        </label>
                        <input
                          id="recipient-name"
                          type="text"
                          required
                          value={formData.recipientName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              recipientName: e.target.value,
                            })
                          }
                          placeholder="Sokhna Ndiaye"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="recipient-phone" className={labelClass}>
                          Téléphone Sénégal (+221) *
                        </label>
                        <input
                          id="recipient-phone"
                          type="tel"
                          required
                          value={formData.recipientPhone}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              recipientPhone: e.target.value,
                            })
                          }
                          placeholder="77 450 82 10"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="mt-3 space-y-3">
                      <div>
                        <label htmlFor="delivery-zone" className={labelClass}>
                          Zone de livraison ou expédition *
                        </label>
                        <select
                          id="delivery-zone"
                          value={formData.deliveryZone}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              deliveryZone: e.target.value,
                            })
                          }
                          className={`${inputClass} cursor-pointer text-xs font-medium`}
                        >
                          {DAKAR_DELIVERY_ZONES.map((zone) => (
                            <option key={zone} value={zone}>
                              {zone}
                            </option>
                          ))}
                        </select>
                      </div>

                      {!isStandPickup && (
                        <div>
                          <label htmlFor="address-details" className={labelClass}>
                            Quartier &amp; repère précis à Dakar *
                          </label>
                          <input
                            id="address-details"
                            type="text"
                            required
                            value={formData.addressDetails}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                addressDetails: e.target.value,
                              })
                            }
                            placeholder="Pikine Icotaf, près de la pharmacie..."
                            className={inputClass}
                          />
                        </div>
                      )}

                      <div>
                        <label htmlFor="gift-note" className={labelClass}>
                          Petit mot cadeau pour votre proche (optionnel)
                        </label>
                        <input
                          id="gift-note"
                          type="text"
                          value={formData.giftNote}
                          onChange={(e) =>
                            setFormData({ ...formData, giftNote: e.target.value })
                          }
                          placeholder="Ndeysaan, mangi len di nuyu bu baax..."
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* ====== ÉTAPE 3 : MODE DE RÈGLEMENT ====== */}
              <div className="rounded-xl border border-[#E6E0D4] bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#163414]">
                  3 · Mode de règlement
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {(formData.buyerType === 'diaspora'
                    ? ([
                        ['card', 'Carte bancaire'],
                        ['wave', 'Wave Sénégal'],
                        ['orange-money', 'Orange Money'],
                        ['cod', 'À la livraison'],
                      ] as const)
                    : ([
                        ['wave', 'Wave Sénégal'],
                        ['orange-money', 'Orange Money'],
                        ['cod', 'Espèces livraison'],
                        ['card', 'Carte bancaire'],
                      ] as const)
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, paymentMethod: key })
                      }
                      className={`inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-all ${
                        formData.paymentMethod === key
                          ? 'border-[#163414] bg-[#163414] text-white shadow-2xs'
                          : 'border-[#DDD6C7] bg-[#FAF8F4] text-[#1C1917] hover:border-[#163414]/40'
                      }`}
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                        {key === 'wave' && <WaveIcon className="h-5 w-5" />}
                        {key === 'orange-money' && (
                          <OrangeMoneyIcon className="h-5 w-5" />
                        )}
                        {key === 'card' && (
                          <CardBrandIcon className="h-5 w-5" />
                        )}
                        {key === 'cod' && (
                          <Banknote className="h-4 w-4 text-[#3D7A1C]" />
                        )}
                      </span>
                      <span className="truncate">{label}</span>
                    </button>
                  ))}
                </div>

                {/* Montant automatique selon le mode de règlement */}
                <div className="mt-3 flex items-center justify-between rounded-xl border border-[#DCE9D2] bg-[#F1F7EC] px-3.5 py-2.5 text-xs">
                  <span className="font-medium text-[#2F5E1B]">
                    Montant automatique ({PAYMENT_LABELS[formData.paymentMethod]})
                  </span>
                  <span className="font-bold tabular-nums text-[#163414]">
                    {formData.paymentMethod === 'card'
                      ? `${formatPrice(totalXof, 'EUR')} (${formatPrice(totalXof, 'XOF')})`
                      : formatPrice(totalXof, 'XOF')}
                  </span>
                </div>
              </div>

              {/* Calcul automatique détaillé de la commande */}
              <div className="rounded-xl border border-[#E6E0D4] bg-white p-3.5">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#6B655D]">
                  Calcul automatique du total
                </p>
                <ul className="mt-2.5 divide-y divide-[#F0EBE1]">
                  {resolvedItems.map((entry) => (
                    <li
                      key={`calc-${entry.productId}-${entry.variantId}-${entry.maturityLabel ?? 'std'}`}
                      className="flex items-center justify-between gap-2 py-2 text-xs first:pt-0"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-[#1C1917]">
                          {entry.product.name}
                        </p>
                        <p className="tabular-nums text-[11px] text-[#6B655D]">
                          {formatPrice(entry.unitPriceXof, currency)} ×{' '}
                          {entry.quantity}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 items-center overflow-hidden rounded-md border border-[#D8D2C5] bg-[#FCFBF8]">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(
                                entry.productId,
                                entry.variantId,
                                -1,
                                entry.maturityLabel,
                              )
                            }
                            aria-label={`Diminuer ${entry.product.name}`}
                            className="flex h-full w-6 cursor-pointer items-center justify-center text-[#1C1917] hover:bg-[#F4F1EA]"
                          >
                            <Minus className="h-2.5 w-2.5" />
                          </button>
                          <span className="w-5 text-center text-[11px] font-semibold tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(
                                entry.productId,
                                entry.variantId,
                                1,
                                entry.maturityLabel,
                              )
                            }
                            aria-label={`Augmenter ${entry.product.name}`}
                            className="flex h-full w-6 cursor-pointer items-center justify-center text-[#1C1917] hover:bg-[#F4F1EA]"
                          >
                            <Plus className="h-2.5 w-2.5" />
                          </button>
                        </div>
                        <span className="w-[78px] text-right font-semibold tabular-nums text-[#1C1917]">
                          {formatPrice(entry.lineTotalXof, currency)}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-2.5 space-y-1.5 border-t border-[#E6E0D4] pt-2.5 text-xs">
                  <div className="flex justify-between text-[#57524C]">
                    <span>Sous-total articles</span>
                    <span className="font-medium tabular-nums text-[#1C1917]">
                      {formatPrice(subtotalXof, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#57524C]">
                    <span>Livraison</span>
                    <span
                      className={`font-medium tabular-nums ${
                        isDeliveryFree ? 'text-[#2F681B]' : 'text-[#1C1917]'
                      }`}
                    >
                      {deliveryLabel}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E6E0D4] pt-3">
                <div className="rounded-lg border border-[#DCE9D2] bg-[#EDF4E7]/60 px-3.5 py-2.5 text-xs">
                  {user && user.emailVerified ? (
                    <p className="flex items-center gap-2 font-medium text-[#193B17]">
                      <ShieldCheck
                        className="h-4 w-4 shrink-0 text-[#258038]"
                        aria-hidden="true"
                      />
                      <span>
                        Suivi en direct activé ({user.email}) — commande
                        enregistrée en ligne.
                      </span>
                    </p>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <p className="text-[#4B5E42]">
                        Connectez-vous avec Google pour activer le suivi en
                        temps réel et retrouver votre photo de livraison en
                        ligne (optionnel).
                      </p>
                      {authError && (
                        <p className="text-[11px] font-medium text-[#991B1B]">
                          {authError}
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => void signIn()}
                        disabled={isAuthLoading}
                        className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-md border border-[#193B17] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#193B17] transition-colors hover:bg-[#193B17] hover:text-white"
                      >
                        <span>
                          {isAuthLoading
                            ? 'Connexion...'
                            : 'Se connecter avec Google (suivi en ligne)'}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="border-t border-[#E6E0D4] bg-white px-6 py-5">
              <div className="flex items-end justify-between text-base font-semibold text-[#1C1917]">
                <span>Total à régler</span>
                <div className="text-right">
                  <span className="block tabular-nums">
                    {formatPrice(totalXof, currency)}
                  </span>
                  <span className="block text-[11.5px] font-normal tabular-nums text-[#6B655D]">
                    ≈ {formatPrice(totalXof, secondaryCurrency)}
                  </span>
                </div>
              </div>
              <button
                type="submit"
                disabled={isSubmitting || resolvedItems.length === 0}
                className="mt-4 h-12 w-full cursor-pointer rounded-xl bg-[#C4420E] px-6 text-sm font-semibold text-white shadow-[0_12px_24px_-10px_rgba(196,66,14,0.52)] transition-all hover:bg-[#A63509] active:scale-[0.98] disabled:cursor-wait disabled:opacity-65"
              >
                {isSubmitting
                  ? 'Validation en cours...'
                  : `Confirmer · ${formatPrice(totalXof, currency)}`}
              </button>
            </div>
          </form>
        )}

        {/* Étape 3 : Confirmation + Bouton Suivi WhatsApp */}
        {step === 'confirmation' && displayOrder && (
          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-7">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2F681B] text-white">
                <Check className="h-5 w-5" />
              </div>

              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#3D7A1C]">
                Commande #{displayOrder.orderNumber} confirmée
              </p>
              <h3 className="mt-1 font-serif text-3xl font-medium text-[#1C1917]">
                Préparation au Marché Sandika
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#57524C]">
                {displayOrder.buyerType === 'diaspora' ? (
                  <>
                    Jërëjëf {displayOrder.senderName} ! Notre équipe à Pikine
                    prépare la commande pour{' '}
                    <strong className="text-[#1C1917]">
                      {displayOrder.recipientName}
                    </strong>{' '}
                    ({displayOrder.deliveryZone}).
                  </>
                ) : (
                  <>
                    Jërëjëf {displayOrder.senderName} ! Votre commande est en
                    préparation au Marché Sandika (
                    <strong className="text-[#1C1917]">
                      {displayOrder.deliveryZone}
                    </strong>
                    ).
                  </>
                )}
              </p>

              <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-[#EDF4E7] px-2.5 py-1 text-[11px] font-semibold text-[#2F681B]">
                {displayOrder.persistedOnline
                  ? 'Enregistrée en ligne · Suivi en direct activé'
                  : 'Confirmation directe Stand N° 18 sur WhatsApp'}
              </p>

              {displayOrder.checkoutUrl &&
                displayOrder.checkoutUrl.startsWith('https://') && (
                  <a
                    href={displayOrder.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#C4420E] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#A63509]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Finaliser le paiement en ligne</span>
                  </a>
                )}

              {/* Bouton direct WhatsApp pour suivi */}
              <a
                href={buildWhatsAppTrackingUrl(
                  displayOrder.orderNumber,
                  buildOrderWhatsAppSummary(displayOrder),
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-[#163414] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#234E1E]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Suivre ma commande sur WhatsApp</span>
              </a>

              <div className="mt-6 border-t border-[#E6E0D4] pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B655D]">
                  Récapitulatif
                </p>
                <ul className="mt-3 divide-y divide-[#E6E0D4]">
                  {displayOrder.items.map((item, idx) => (
                    <li
                      key={`${item.name}-${idx}`}
                      className="flex justify-between py-2.5 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[#1C1917]">
                          {item.name} × {item.quantity}
                        </p>
                        <p className="text-[#6B655D]">{item.variantLabel}</p>
                      </div>
                      <span className="font-semibold tabular-nums text-[#1C1917]">
                        {formatPrice(
                          item.unitPriceXof * item.quantity,
                          currency,
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 space-y-1.5 border-t border-[#E6E0D4] pt-3 text-xs">
                  <div className="flex justify-between text-[#6B655D]">
                    <span>Sous-total</span>
                    <span className="tabular-nums text-[#1C1917]">
                      {formatPrice(displayOrder.subtotalXof, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6B655D]">
                    <span>Livraison</span>
                    <span className="tabular-nums text-[#1C1917]">
                      {displayOrder.shippingXof === 0
                        ? 'Offerte'
                        : formatPrice(displayOrder.shippingXof, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6B655D]">
                    <span>Paiement</span>
                    <span className="text-[#1C1917]">
                      {PAYMENT_LABELS[displayOrder.paymentMethod]}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#E6E0D4] pt-2 text-sm font-semibold text-[#1C1917]">
                    <span>Total réglé</span>
                    <div className="text-right">
                      <span className="block tabular-nums">
                        {formatPrice(displayOrder.totalXof, currency)}
                      </span>
                      <span className="block text-[11px] font-normal tabular-nums text-[#6B655D]">
                        ≈ {formatPrice(displayOrder.totalXof, secondaryCurrency)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setStep('cart');
                onClose();
              }}
              className="mt-7 h-11 w-full cursor-pointer rounded-xl border border-[#163414] bg-white px-6 text-[13px] font-semibold text-[#163414] transition-colors hover:bg-[#163414] hover:text-white"
            >
              Retour à la boutique
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
