import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Banknote,
  Check,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Trash2,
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
  const [formData, setFormData] = useState<ShippingDetails>({
    buyerType: 'diaspora',
    senderName: '',
    senderWhatsapp: '',
    recipientName: '',
    recipientPhone: '',
    deliveryZone: DAKAR_DELIVERY_ZONES[1],
    addressDetails: '',
    giftNote: '',
    paymentMethod: 'wave',
  });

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
  const totalXof = subtotalXof + shippingXof;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_XOF - subtotalXof,
  );
  const shippingProgress = Math.min(
    100,
    Math.round((subtotalXof / FREE_SHIPPING_THRESHOLD_XOF) * 100),
  );

  const handleCheckoutSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (
      !formData.senderName.trim() ||
      !formData.senderWhatsapp.trim() ||
      !formData.recipientName.trim() ||
      !formData.recipientPhone.trim() ||
      !formData.addressDetails.trim()
    ) {
      setFormError(
        'Veuillez renseigner tous les champs obligatoires pour organiser la livraison et le suivi WhatsApp.',
      );
      return;
    }
    setFormError('');
    setIsSubmitting(true);
    try {
      const order = await onPlaceOrder(formData);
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
            className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#1C1917] transition-colors hover:bg-[#F4F1EA]"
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
                      className="mt-6 cursor-pointer border border-[#1C1917] px-5 py-2.5 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-white"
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
                      <div className="h-24 w-24 shrink-0 overflow-hidden border border-[#E6E0D4] bg-[#F4F1EA]">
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
                              {entry.maturityLabel
                                ? ` · ${entry.maturityLabel}`
                                : ''}
                            </p>
                          </div>
                          <span className="text-sm font-semibold tabular-nums text-[#1C1917]">
                            {formatPrice(entry.lineTotalXof, currency)}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex h-8 items-center border border-[#D8D2C5] bg-white">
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
                    <span>Total</span>
                    <span className="tabular-nums">
                      {formatPrice(totalXof, currency)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="mt-5 min-h-[44px] w-full cursor-pointer bg-[#E64815] px-6 py-3 text-xs font-semibold tracking-wide text-white transition-all hover:bg-[#CC3B0D] active:scale-[0.98]"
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
                  className="border border-[#991B1B]/30 bg-[#FEE2E2]/40 px-4 py-3 text-xs text-[#991B1B]"
                >
                  {formError}
                </div>
              )}

              {/* Sélecteur cible : Diaspora vs Local */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B655D]">
                  Profil de commande
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        buyerType: 'diaspora',
                        paymentMethod: 'card',
                      })
                    }
                    className={`min-h-[44px] cursor-pointer border px-3 py-2 text-xs font-semibold transition-colors ${
                      formData.buyerType === 'diaspora'
                        ? 'border-[#1C1917] bg-[#1C1917] text-white'
                        : 'border-[#D8D2C5] bg-white text-[#1C1917]'
                    }`}
                  >
                    Diaspora (Pour un proche)
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        buyerType: 'local',
                        paymentMethod: 'wave',
                      })
                    }
                    className={`min-h-[44px] cursor-pointer border px-3 py-2 text-xs font-semibold transition-colors ${
                      formData.buyerType === 'local'
                        ? 'border-[#1C1917] bg-[#1C1917] text-white'
                        : 'border-[#D8D2C5] bg-white text-[#1C1917]'
                    }`}
                  >
                    Client à Dakar / Pikine
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="sender-name"
                    className="block text-xs font-medium text-[#57524C]"
                  >
                    {formData.buyerType === 'diaspora'
                      ? 'Votre nom (Expéditeur)'
                      : 'Votre nom complet'}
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
                    className="mt-1 min-h-[40px] w-full border border-[#D8D2C5] bg-white px-3 text-sm text-[#1C1917] focus:border-[#E64815] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sender-wa"
                    className="block text-xs font-medium text-[#57524C]"
                  >
                    Votre numéro WhatsApp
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
                    className="mt-1 min-h-[40px] w-full border border-[#D8D2C5] bg-white px-3 text-sm text-[#1C1917] focus:border-[#E64815] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="recipient-name"
                    className="block text-xs font-medium text-[#57524C]"
                  >
                    {formData.buyerType === 'diaspora'
                      ? 'Nom du bénéficiaire à Dakar'
                      : 'Nom pour la réception'}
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
                    className="mt-1 min-h-[40px] w-full border border-[#D8D2C5] bg-white px-3 text-sm text-[#1C1917] focus:border-[#E64815] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="recipient-phone"
                    className="block text-xs font-medium text-[#57524C]"
                  >
                    Téléphone Sénégal (+221)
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
                    className="mt-1 min-h-[40px] w-full border border-[#D8D2C5] bg-white px-3 text-sm text-[#1C1917] focus:border-[#E64815] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="delivery-zone"
                  className="block text-xs font-medium text-[#57524C]"
                >
                  Commune / Zone de livraison
                </label>
                <select
                  id="delivery-zone"
                  value={formData.deliveryZone}
                  onChange={(e) =>
                    setFormData({ ...formData, deliveryZone: e.target.value })
                  }
                  className="mt-1 min-h-[40px] w-full border border-[#D8D2C5] bg-white px-3 text-xs font-medium text-[#1C1917] focus:border-[#E64815] focus:outline-none"
                >
                  {DAKAR_DELIVERY_ZONES.map((zone) => (
                    <option key={zone} value={zone}>
                      {zone}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="address-details"
                  className="block text-xs font-medium text-[#57524C]"
                >
                  Quartier &amp; repère précis
                </label>
                <input
                  id="address-details"
                  type="text"
                  required
                  value={formData.addressDetails}
                  onChange={(e) =>
                    setFormData({ ...formData, addressDetails: e.target.value })
                  }
                  placeholder="Pikine Icotaf, près de la pharmacie..."
                  className="mt-1 min-h-[40px] w-full border border-[#D8D2C5] bg-white px-3 text-sm text-[#1C1917] focus:border-[#E64815] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="gift-note"
                  className="block text-xs font-medium text-[#57524C]"
                >
                  Petit mot pour votre famille (optionnel)
                </label>
                <input
                  id="gift-note"
                  type="text"
                  value={formData.giftNote}
                  onChange={(e) =>
                    setFormData({ ...formData, giftNote: e.target.value })
                  }
                  placeholder="Ndeysaan, mangi len di nuyu bu baax..."
                  className="mt-1 min-h-[40px] w-full border border-[#D8D2C5] bg-white px-3 text-sm text-[#1C1917] focus:border-[#E64815] focus:outline-none"
                />
              </div>

              <div className="border-t border-[#E6E0D4] pt-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B655D]">
                  Mode de règlement
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(
                    [
                      ['wave', 'Wave Sénégal'],
                      ['orange-money', 'Orange Money'],
                      ['card', 'Carte bancaire'],
                      ['cod', 'À la livraison'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, paymentMethod: key })
                      }
                      className={`inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 border px-2.5 text-xs font-medium transition-colors ${
                        formData.paymentMethod === key
                          ? 'border-[#1C1917] bg-[#1C1917] text-white'
                          : 'border-[#D8D2C5] bg-white text-[#1C1917]'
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
              <div className="flex justify-between text-base font-semibold text-[#1C1917]">
                <span>Total à régler</span>
                <span className="tabular-nums">
                  {formatPrice(totalXof, currency)}
                </span>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-4 min-h-[44px] w-full cursor-pointer bg-[#E64815] px-6 py-3 text-xs font-semibold tracking-wide text-white transition-all hover:bg-[#CC3B0D] active:scale-[0.98] disabled:cursor-wait disabled:opacity-65"
              >
                {isSubmitting
                  ? 'Validation en cours...'
                  : 'Confirmer la commande'}
              </button>
            </div>
          </form>
        )}

        {/* Étape 3 : Confirmation + Bouton Suivi WhatsApp */}
        {step === 'confirmation' && displayOrder && (
          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-7">
            <div>
              <div className="flex h-10 w-10 items-center justify-center bg-[#3D7A1C] text-white">
                <Check className="h-5 w-5" />
              </div>

              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#3D7A1C]">
                Commande #{displayOrder.orderNumber} confirmée
              </p>
              <h3 className="mt-1 font-serif text-3xl font-medium text-[#1C1917]">
                Préparation au Marché Sandika
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#57524C]">
                Jërëjëf {displayOrder.senderName} ! Notre équipe à Pikine prépare
                la commande pour{' '}
                <strong className="text-[#1C1917]">
                  {displayOrder.recipientName}
                </strong>{' '}
                ({displayOrder.deliveryZone}).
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
                    className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#E64815] px-5 py-3 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#CC3B0D]"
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
                className="mt-3 flex min-h-[46px] w-full items-center justify-center gap-2.5 bg-[#258038] px-5 py-3 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#1D672C]"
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
                    <span>Paiement</span>
                    <span className="text-[#1C1917]">
                      {PAYMENT_LABELS[displayOrder.paymentMethod]}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold text-[#1C1917]">
                    <span>Total</span>
                    <span className="tabular-nums">
                      {formatPrice(displayOrder.totalXof, currency)}
                    </span>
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
              className="mt-7 min-h-[44px] w-full cursor-pointer border border-[#1C1917] bg-white px-6 py-3 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-white"
            >
              Retour à la boutique
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
