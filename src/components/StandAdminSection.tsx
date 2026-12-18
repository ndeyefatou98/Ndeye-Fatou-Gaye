import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  Check,
  Download,
  Image as ImageIcon,
  LogOut,
  MessageCircle,
  Package,
  RefreshCw,
  ShieldCheck,
  Store,
} from 'lucide-react';
import accueilImg from '../assets/images/accueil_sandika_1797262406340.jpg';
import adminStockImg from '../assets/images/admin_stock_1797262450063.jpg';
import assistantNafiImg from '../assets/images/assistant_nafi_1797262436615.jpg';
import boutiqueMarcheImg from '../assets/images/boutique_marche_1797262408160.jpg';
import checkoutLivraisonImg from '../assets/images/checkout_livraison_1797262432459.jpg';
import composerPanierImg from '../assets/images/composer_panier_1797262410528.jpg';
import confirmationCommandeImg from '../assets/images/confirmation_commande_1797262434596.jpg';
import espaceAdminImg from '../assets/images/espace_admin_1797262435921.jpg';
import ficheProduitImg from '../assets/images/fiche_produit_1797262410704.jpg';
import suiviDiasporaImg from '../assets/images/suivi_diaspora_1797262431708.jpg';
import tiroirPanierImg from '../assets/images/tiroir_panier_1797262412712.jpg';
import { PRODUCTS } from '../data/products';
import { useFirebaseAuth } from '../contexts/FirebaseAuthContext';
import {
  adminFetchOrders,
  adminUpdateOrderStatus,
  adminUpsertProductOverride,
} from '../services/ordersService';
import {
  FirestoreOrder,
  OrderStatus,
  PaymentStatus,
  ProductCatalogOverride,
} from '../types/shop';
import { buildWhatsAppTrackingUrl, formatPrice } from '../utils/format';

interface StandAdminSectionProps {
  catalogOverrides: Record<string, ProductCatalogOverride>;
  onOverridesUpdated: () => Promise<void>;
  onBackToHome: () => void;
}

const ORDER_STATUS_OPTIONS: Array<{ value: OrderStatus; label: string }> = [
  { value: 'pending', label: 'En attente' },
  { value: 'preparing', label: 'En préparation (Stand 18)' },
  { value: 'delivering', label: 'En livraison Dakar/Pikine' },
  { value: 'delivered', label: 'Remis au bénéficiaire' },
  { value: 'cancelled', label: 'Annulée' },
];

const PAYMENT_STATUS_OPTIONS: Array<{ value: PaymentStatus; label: string }> = [
  { value: 'awaiting_payment', label: 'En attente de règlement' },
  { value: 'paid', label: 'Payée (confirmée)' },
  { value: 'cod', label: 'À régler à la livraison' },
];

type OrderDraft = {
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  proofPhotoUrl: string;
  adminNote: string;
};

type ProductDraft = {
  inStock: boolean;
  priceXofOverride: number;
  badgeOverride: string;
};

const FIGMA_SCREEN_PHOTOS = [
  {
    id: '01-accueil-haut',
    title: '01 · Accueil (Hero, Assistant & Rayons)',
    fileName: '01-accueil-sandika.jpg',
    src: accueilImg,
  },
  {
    id: '02-accueil-suivi',
    title: '02 · Accueil (Offrir Diaspora, Suivi en direct & Footer)',
    fileName: '02-suivi-diaspora-footer.jpg',
    src: suiviDiasporaImg,
  },
  {
    id: '03-boutique',
    title: '03 · Le Marché (Boutique & Filtres)',
    fileName: '03-boutique-marche.jpg',
    src: boutiqueMarcheImg,
  },
  {
    id: '04-composer',
    title: '04 · Composer un panier sur mesure',
    fileName: '04-composer-panier.jpg',
    src: composerPanierImg,
  },
  {
    id: '05-fiche-produit',
    title: '05 · Fiche Produit (Modale & Formats)',
    fileName: '05-fiche-produit.jpg',
    src: ficheProduitImg,
  },
  {
    id: '06-panier',
    title: '06 · Tiroir Panier (Étape 1 — Articles)',
    fileName: '06-tiroir-panier.jpg',
    src: tiroirPanierImg,
  },
  {
    id: '07-checkout',
    title: '07 · Livraison & Paiement (Étape 2 — Checkout)',
    fileName: '07-checkout-livraison.jpg',
    src: checkoutLivraisonImg,
  },
  {
    id: '08-confirmation',
    title: '08 · Confirmation de commande (Étape 3)',
    fileName: '08-confirmation-commande.jpg',
    src: confirmationCommandeImg,
  },
  {
    id: '09-assistant-nafi',
    title: '09 · Assistant bilingue Nafi (FR / Wolof)',
    fileName: '09-assistant-nafi.jpg',
    src: assistantNafiImg,
  },
  {
    id: '10-admin-commandes',
    title: '10 · Admin Stand N° 18 (Commandes en direct)',
    fileName: '10-admin-commandes.jpg',
    src: espaceAdminImg,
  },
  {
    id: '11-admin-stock',
    title: '11 · Admin Stand N° 18 (Arrivages & Prix du matin)',
    fileName: '11-admin-stock-prix.jpg',
    src: adminStockImg,
  },
];

export function StandAdminSection({
  catalogOverrides,
  onOverridesUpdated,
  onBackToHome,
}: StandAdminSectionProps) {
  const {
    user,
    authReady,
    isAdmin,
    isAuthLoading,
    authError,
    signIn,
    signOut,
  } = useFirebaseAuth();

  const [activeTab, setActiveTab] = useState<'orders' | 'stock' | 'figma'>('orders');
  const [orders, setOrders] = useState<FirestoreOrder[]>([]);
  const [orderDrafts, setOrderDrafts] = useState<Record<string, OrderDraft>>({});
  const [productDrafts, setProductDrafts] = useState<
    Record<string, ProductDraft>
  >({});
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);
  const [savingOrderId, setSavingOrderId] = useState<string | null>(null);
  const [savingProductId, setSavingProductId] = useState<string | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const loadOrders = useCallback(async () => {
    if (!isAdmin) return;
    setIsLoadingOrders(true);
    setErrorMessage('');
    try {
      const list = await adminFetchOrders();
      setOrders(list);
      const nextDrafts: Record<string, OrderDraft> = {};
      list.forEach((order) => {
        nextDrafts[order.id] = {
          status: order.status,
          paymentStatus: order.paymentStatus,
          proofPhotoUrl: order.proofPhotoUrl,
          adminNote: order.adminNote,
        };
      });
      setOrderDrafts(nextDrafts);
    } catch {
      setErrorMessage(
        'Impossible de charger les commandes pour le moment. Vérifiez votre connexion.',
      );
    } finally {
      setIsLoadingOrders(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadOrders();
    }
  }, [authReady, isAdmin, loadOrders]);

  useEffect(() => {
    const next: Record<string, ProductDraft> = {};
    PRODUCTS.forEach((product) => {
      const ov = catalogOverrides[product.id];
      next[product.id] = {
        inStock: ov ? ov.inStock : true,
        priceXofOverride: ov ? ov.priceXofOverride : 0,
        badgeOverride: ov ? ov.badgeOverride : '',
      };
    });
    setProductDrafts(next);
  }, [catalogOverrides]);

  const handleSaveOrder = async (order: FirestoreOrder) => {
    const draft = orderDrafts[order.id];
    if (!draft) return;
    setSavingOrderId(order.id);
    setFeedbackMessage('');
    setErrorMessage('');
    try {
      await adminUpdateOrderStatus({
        orderId: order.id,
        orderNumber: order.orderNumber,
        status: draft.status,
        paymentStatus: draft.paymentStatus,
        proofPhotoUrl: draft.proofPhotoUrl,
        adminNote: draft.adminNote,
      });
      setFeedbackMessage(
        `Commande ${order.orderNumber} mise à jour avec succès.`,
      );
      await loadOrders();
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Erreur lors de la mise à jour de la commande.',
      );
    } finally {
      setSavingOrderId(null);
    }
  };

  const handleSaveProduct = async (productId: string, productName: string) => {
    const draft = productDrafts[productId];
    if (!draft) return;
    setSavingProductId(productId);
    setFeedbackMessage('');
    setErrorMessage('');
    try {
      await adminUpsertProductOverride({
        productId,
        inStock: draft.inStock,
        priceXofOverride: draft.priceXofOverride,
        badgeOverride: draft.badgeOverride,
      });
      await onOverridesUpdated();
      setFeedbackMessage(
        `Arrivage « ${productName} » enregistré pour la boutique.`,
      );
    } catch {
      setErrorMessage(
        'Erreur lors de la mise à jour du stock ou du tarif produit.',
      );
    } finally {
      setSavingProductId(null);
    }
  };

  return (
    <section className="bg-sandika-catalog min-h-[78vh] py-10 lg:py-14">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[#E7E2D8] bg-white px-3.5 text-xs font-semibold text-[#1C1917] shadow-[0_4px_12px_-6px_rgba(25,59,23,0.18)] transition-all hover:-translate-x-0.5 hover:border-[#193B17]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#E64815]" aria-hidden="true" />
            <span>Retour à la boutique</span>
          </button>

          {user && (
            <div className="flex items-center gap-3 text-xs">
              <span className="text-[#57524C]">
                Connecté :{' '}
                <strong className="text-[#1C1917]">{user.email}</strong>
              </span>
              <button
                type="button"
                onClick={() => void signOut()}
                disabled={isAuthLoading}
                className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#D8D2C5] bg-white px-3 text-xs font-medium text-[#1C1917] hover:bg-[#F4F1EA]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Déconnexion</span>
              </button>
            </div>
          )}
        </div>

        {/* En-tête Stand N° 18 */}
        <div className="border-b border-[#E7E2D8] pb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3B7A21]">
            ESPACE MARCHAND · MARCHÉ SANDIKA, PIKINE
          </p>
          <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
            Gestion du Stand N° 18
          </h1>
          <p className="mt-1.5 text-sm text-[#6B655D]">
            Suivez les commandes en ligne, publiez la photo de remise pour la
            diaspora et ajustez vos arrivages et prix du matin.
          </p>
        </div>

        {/* Portail d'authentification Admin */}
        {!authReady ? (
          <div className="mt-10 rounded-2xl border border-[#E7E2D8] bg-white p-8 text-center text-sm text-[#57524C]">
            Vérification de la session Stand N° 18...
          </div>
        ) : !user ? (
          <div className="mx-auto mt-10 max-w-lg rounded-2xl border border-[#E7E2D8] bg-white p-8 text-center shadow-[0_14px_34px_-16px_rgba(25,59,23,0.18)]">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#EDF4E7] text-[#2F681B]">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-medium text-[#1C1917]">
              Connexion gérant requise
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#57524C]">
              Connectez-vous avec votre compte Google gérant (
              <span className="font-semibold text-[#1C1917]">
                gaye74435@gmail.com
              </span>
              ) pour gérer les commandes et le stock du Stand N° 18.
            </p>
            {authError && (
              <p className="mt-4 rounded-lg border border-[#991B1B]/30 bg-[#FEE2E2]/40 px-3 py-2 text-xs text-[#991B1B]">
                {authError}
              </p>
            )}
            <button
              type="button"
              onClick={() => void signIn()}
              disabled={isAuthLoading}
              className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#193B17] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#258038] disabled:opacity-60"
            >
              <span>
                {isAuthLoading
                  ? 'Connexion en cours...'
                  : 'Se connecter avec Google'}
              </span>
            </button>
          </div>
        ) : !isAdmin ? (
          <div className="mx-auto mt-10 max-w-lg rounded-2xl border border-[#E7E2D8] bg-white p-8 text-center shadow-[0_14px_34px_-16px_rgba(25,59,23,0.18)]">
            <h2 className="font-serif text-2xl font-medium text-[#1C1917]">
              Accès réservé au Stand N° 18
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#57524C]">
              Le compte{' '}
              <strong className="text-[#1C1917]">{user.email}</strong> ne
              dispose pas des droits gérant pour le Stand N° 18. Connectez-vous
              avec le compte marchand autorisé.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={async () => {
                  await signOut();
                  await signIn();
                }}
                className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-lg bg-[#193B17] px-5 py-2 text-xs font-semibold text-white hover:bg-[#258038]"
              >
                Changer de compte Google
              </button>
              <button
                type="button"
                onClick={onBackToHome}
                className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-lg border border-[#D8D2C5] bg-white px-5 py-2 text-xs font-semibold text-[#1C1917] hover:bg-[#F4F1EA]"
              >
                Retour à l’accueil
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            {/* Barre d'onglets + actualisation */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Sections Stand N° 18"
                className="inline-flex rounded-xl border border-[#E7E2D8] bg-white p-1 shadow-xs"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'orders'}
                  onClick={() => setActiveTab('orders')}
                  className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors ${
                    activeTab === 'orders'
                      ? 'bg-[#193B17] text-white'
                      : 'text-[#57524C] hover:text-[#1C1917]'
                  }`}
                >
                  <Package className="h-4 w-4" aria-hidden="true" />
                  <span>Commandes en direct ({orders.length})</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'stock'}
                  onClick={() => setActiveTab('stock')}
                  className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors ${
                    activeTab === 'stock'
                      ? 'bg-[#193B17] text-white'
                      : 'text-[#57524C] hover:text-[#1C1917]'
                  }`}
                >
                  <Store className="h-4 w-4" aria-hidden="true" />
                  <span>Arrivages &amp; Prix du matin ({PRODUCTS.length})</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'figma'}
                  onClick={() => setActiveTab('figma')}
                  className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors ${
                    activeTab === 'figma'
                      ? 'bg-[#193B17] text-white'
                      : 'text-[#57524C] hover:text-[#1C1917]'
                  }`}
                >
                  <ImageIcon className="h-4 w-4" aria-hidden="true" />
                  <span>Photos Écrans Figma ({FIGMA_SCREEN_PHOTOS.length})</span>
                </button>
              </div>

              {activeTab === 'orders' && (
                <button
                  type="button"
                  onClick={() => void loadOrders()}
                  disabled={isLoadingOrders}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#D8D2C5] bg-white px-4 text-xs font-semibold text-[#1C1917] hover:bg-[#F4F1EA]"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${isLoadingOrders ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>Actualiser</span>
                </button>
              )}
            </div>

            {feedbackMessage && (
              <div className="flex items-center gap-2 rounded-xl border border-[#3D7A1C]/35 bg-[#EDF4E7] px-4 py-3 text-xs font-medium text-[#2F681B]">
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{feedbackMessage}</span>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl border border-[#991B1B]/30 bg-[#FEE2E2]/50 px-4 py-3 text-xs font-medium text-[#991B1B]"
              >
                {errorMessage}
              </div>
            )}

            {/* Onglet 1 : Commandes */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                {isLoadingOrders && orders.length === 0 ? (
                  <div className="rounded-2xl border border-[#E7E2D8] bg-white p-10 text-center text-sm text-[#57524C]">
                    Chargement des commandes du Stand N° 18...
                  </div>
                ) : orders.length === 0 ? (
                  <div className="rounded-2xl border border-[#E7E2D8] bg-white p-10 text-center">
                    <p className="font-serif text-2xl text-[#1C1917]">
                      Aucune commande enregistrée pour le moment
                    </p>
                    <p className="mt-1.5 text-xs text-[#6B655D]">
                      Les commandes validées par vos clients apparaîtront ici en
                      temps réel.
                    </p>
                  </div>
                ) : (
                  orders.map((order) => {
                    const draft = orderDrafts[order.id] ?? {
                      status: order.status,
                      paymentStatus: order.paymentStatus,
                      proofPhotoUrl: order.proofPhotoUrl,
                      adminNote: order.adminNote,
                    };
                    const createdLabel = new Intl.DateTimeFormat('fr-FR', {
                      dateStyle: 'short',
                      timeStyle: 'short',
                    }).format(new Date(order.createdAtMs));

                    return (
                      <article
                        key={order.id}
                        className="rounded-2xl border border-[#E7E2D8] bg-white p-6 shadow-[0_12px_30px_-16px_rgba(25,59,23,0.14)]"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EFECE4] pb-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="rounded-md bg-[#193B17] px-2.5 py-1 text-xs font-bold tracking-wide text-white tabular-nums">
                                {order.orderNumber}
                              </span>
                              <span className="rounded-md bg-[#F4F1EA] px-2.5 py-1 text-[11px] font-semibold text-[#57524C]">
                                {order.buyerType === 'diaspora'
                                  ? 'Commande Diaspora'
                                  : 'Client Dakar / Pikine'}
                              </span>
                              <span className="text-xs text-[#6B655D]">
                                {createdLabel}
                              </span>
                            </div>

                            <p className="mt-2.5 text-sm font-semibold text-[#1C1917]">
                              De {order.senderName} ({order.senderWhatsapp}) → Pour{' '}
                              {order.recipientName} ({order.recipientPhone})
                            </p>
                            <p className="mt-1 text-xs text-[#57524C]">
                              Zone :{' '}
                              <strong className="text-[#1C1917]">
                                {order.deliveryZone}
                              </strong>{' '}
                              · Repère : {order.addressDetails}
                            </p>
                            {order.giftNote && (
                              <p className="mt-1 text-xs italic text-[#2F681B]">
                                Mot famille : « {order.giftNote} »
                              </p>
                            )}
                          </div>

                          <div className="text-right">
                            <p className="text-lg font-bold tabular-nums text-[#1C1917]">
                              {formatPrice(order.totalXof, 'XOF')}
                            </p>
                            <p className="text-xs text-[#6B655D]">
                              Mode : {order.paymentMethod}
                            </p>
                            <a
                              href={buildWhatsAppTrackingUrl(
                                order.orderNumber,
                                `Statut Stand N° 18 : ${draft.status}`,
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#258038] hover:underline"
                            >
                              <MessageCircle
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>Contacter sur WhatsApp</span>
                            </a>
                          </div>
                        </div>

                        <ul className="mt-3 flex flex-wrap gap-2 text-xs">
                          {order.items.map((item, idx) => (
                            <li
                              key={`${order.id}-item-${idx}`}
                              className="rounded-lg border border-[#E7E2D8] bg-[#FCFBF8] px-3 py-1.5 text-[#1C1917]"
                            >
                              <strong>{item.quantity}×</strong> {item.name} (
                              {item.variantLabel})
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#EFECE4] pt-4 md:grid-cols-4">
                          <div>
                            <label className="block text-[11px] font-semibold text-[#57524C]">
                              Avancement Stand N° 18
                            </label>
                            <select
                              value={draft.status}
                              onChange={(e) =>
                                setOrderDrafts((prev) => ({
                                  ...prev,
                                  [order.id]: {
                                    ...draft,
                                    status: e.target.value as OrderStatus,
                                  },
                                }))
                              }
                              className="mt-1 h-10 w-full rounded-lg border border-[#D8D2C5] bg-white px-2.5 text-xs text-[#1C1917]"
                            >
                              {ORDER_STATUS_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-[#57524C]">
                              Statut règlement
                            </label>
                            <select
                              value={draft.paymentStatus}
                              onChange={(e) =>
                                setOrderDrafts((prev) => ({
                                  ...prev,
                                  [order.id]: {
                                    ...draft,
                                    paymentStatus: e.target.value as PaymentStatus,
                                  },
                                }))
                              }
                              className="mt-1 h-10 w-full rounded-lg border border-[#D8D2C5] bg-white px-2.5 text-xs text-[#1C1917]"
                            >
                              {PAYMENT_STATUS_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="flex items-center gap-1 text-[11px] font-semibold text-[#57524C]">
                              <Camera className="h-3 w-3" aria-hidden="true" />
                              <span>Photo de remise (https://...)</span>
                            </label>
                            <input
                              type="url"
                              value={draft.proofPhotoUrl}
                              onChange={(e) =>
                                setOrderDrafts((prev) => ({
                                  ...prev,
                                  [order.id]: {
                                    ...draft,
                                    proofPhotoUrl: e.target.value,
                                  },
                                }))
                              }
                              placeholder="https://..."
                              className="mt-1 h-10 w-full rounded-lg border border-[#D8D2C5] bg-white px-3 text-xs text-[#1C1917]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-[#57524C]">
                              Message client (suivi public)
                            </label>
                            <div className="mt-1 flex gap-2">
                              <input
                                type="text"
                                value={draft.adminNote}
                                onChange={(e) =>
                                  setOrderDrafts((prev) => ({
                                    ...prev,
                                    [order.id]: {
                                      ...draft,
                                      adminNote: e.target.value,
                                    },
                                  }))
                                }
                                placeholder="Livreur parti vers Pikine..."
                                className="h-10 flex-1 rounded-lg border border-[#D8D2C5] bg-white px-3 text-xs text-[#1C1917]"
                              />
                              <button
                                type="button"
                                onClick={() => void handleSaveOrder(order)}
                                disabled={savingOrderId === order.id}
                                className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#E64815] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#CC3B0D] disabled:opacity-60"
                              >
                                {savingOrderId === order.id
                                  ? '...'
                                  : 'Enregistrer'}
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            )}

            {/* Onglet 2 : Stock & Prix du matin */}
            {activeTab === 'stock' && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {PRODUCTS.map((product) => {
                  const draft = productDrafts[product.id] ?? {
                    inStock: true,
                    priceXofOverride: 0,
                    badgeOverride: '',
                  };
                  return (
                    <div
                      key={product.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#E7E2D8] bg-white p-5 shadow-xs"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-semibold text-[#1C1917]">
                              {product.name}
                            </h3>
                            <p className="text-xs text-[#6B655D]">
                              Base : {formatPrice(product.priceXof, 'XOF')}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setProductDrafts((prev) => ({
                                ...prev,
                                [product.id]: {
                                  ...draft,
                                  inStock: !draft.inStock,
                                },
                              }))
                            }
                            className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                              draft.inStock
                                ? 'bg-[#EDF4E7] text-[#2F681B]'
                                : 'bg-[#FEE2E2] text-[#991B1B]'
                            }`}
                          >
                            {draft.inStock ? 'En stock' : 'Épuisé'}
                          </button>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-2.5">
                          <div>
                            <label className="block text-[11px] font-medium text-[#57524C]">
                              Prix du jour (FCFA, 0 = base)
                            </label>
                            <input
                              type="number"
                              min={0}
                              step={100}
                              value={draft.priceXofOverride}
                              onChange={(e) =>
                                setProductDrafts((prev) => ({
                                  ...prev,
                                  [product.id]: {
                                    ...draft,
                                    priceXofOverride: Math.max(
                                      0,
                                      Number(e.target.value) || 0,
                                    ),
                                  },
                                }))
                              }
                              className="mt-1 h-9 w-full rounded-lg border border-[#D8D2C5] bg-white px-2.5 text-xs tabular-nums text-[#1C1917]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-medium text-[#57524C]">
                              Étiquette (ex. Arrivage)
                            </label>
                            <input
                              type="text"
                              value={draft.badgeOverride}
                              onChange={(e) =>
                                setProductDrafts((prev) => ({
                                  ...prev,
                                  [product.id]: {
                                    ...draft,
                                    badgeOverride: e.target.value,
                                  },
                                }))
                              }
                              placeholder={product.statusText}
                              className="mt-1 h-9 w-full rounded-lg border border-[#D8D2C5] bg-white px-2.5 text-xs text-[#1C1917]"
                            />
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          void handleSaveProduct(product.id, product.name)
                        }
                        disabled={savingProductId === product.id}
                        className="mt-4 inline-flex h-9 w-full cursor-pointer items-center justify-center rounded-lg bg-[#193B17] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#258038] disabled:opacity-60"
                      >
                        {savingProductId === product.id
                          ? 'Enregistrement...'
                          : 'Mettre à jour en boutique'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Onglet 3 : Photos des 11 écrans pour reproduction Figma */}
            {activeTab === 'figma' && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {FIGMA_SCREEN_PHOTOS.map((screen) => (
                  <article
                    key={screen.id}
                    className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E7E2D8] bg-white shadow-xs"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#F4F1EA]">
                      <img
                        src={screen.src}
                        alt={screen.title}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3 border-t border-[#EFECE4] px-5 py-4">
                      <h3 className="text-sm font-semibold text-[#1C1917]">
                        {screen.title}
                      </h3>
                      <a
                        href={screen.src}
                        download={screen.fileName}
                        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[#E64815] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#CC3B0D]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Télécharger</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
