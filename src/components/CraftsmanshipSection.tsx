import { FormEvent, useEffect, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Clock,
  MessageCircle,
  PackageCheck,
  Search,
  Truck,
} from 'lucide-react';
import { useFirebaseAuth } from '../contexts/FirebaseAuthContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  fetchCustomerOrders,
  isValidTrackingCodeFormat,
  lookupOrderTracking,
} from '../services/ordersService';
import {
  OrderConfirmation,
  OrderStatus,
  OrderTrackingRecord,
  PaymentStatus,
} from '../types/shop';
import { buildWhatsAppTrackingUrl, formatPrice } from '../utils/format';
import { BotanicalDecor } from './BotanicalDecor';

interface CraftsmanshipSectionProps {
  lastOrder: OrderConfirmation | null;
  onComposeGiftBasket: () => void;
}

const TRACKING_STEPS: Array<{ key: OrderStatus; label: string }> = [
  { key: 'pending', label: 'En attente' },
  { key: 'preparing', label: 'Préparation Stand N° 18' },
  { key: 'delivering', label: 'En livraison' },
  { key: 'delivered', label: 'Remis' },
];

const PAYMENT_BADGE_LABELS: Record<PaymentStatus, string> = {
  awaiting_payment: 'En attente de règlement',
  paid: 'Réglée',
  cod: 'Espèces à la livraison',
};

function getStepIndex(status: OrderStatus): number {
  const idx = TRACKING_STEPS.findIndex((s) => s.key === status);
  return idx === -1 ? 0 : idx;
}

export function CraftsmanshipSection({
  lastOrder,
  onComposeGiftBasket,
}: CraftsmanshipSectionProps) {
  const { ref, isVisible } = useScrollReveal(0.1);
  const { user, authReady, signIn, isAuthLoading } = useFirebaseAuth();

  const [trackingCode, setTrackingCode] = useState(
    lastOrder?.orderNumber ?? '',
  );
  const [trackingResult, setTrackingResult] =
    useState<OrderTrackingRecord | null>(null);
  const [trackingError, setTrackingError] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [myOrders, setMyOrders] = useState<OrderTrackingRecord[]>([]);

  useEffect(() => {
    if (lastOrder?.orderNumber) {
      setTrackingCode(lastOrder.orderNumber);
    }
  }, [lastOrder]);

  useEffect(() => {
    let active = true;
    if (!authReady || !user) {
      setMyOrders([]);
      return;
    }
    fetchCustomerOrders(user.uid)
      .then((list) => {
        if (active) setMyOrders(list);
      })
      .catch(() => {
        if (active) setMyOrders([]);
      });
    return () => {
      active = false;
    };
  }, [authReady, user, lastOrder?.orderNumber]);

  const runTrackingLookup = async (rawCode: string) => {
    const clean = rawCode.trim().toUpperCase();
    if (!clean) {
      setTrackingError(
        'Saisissez votre référence (ex. SD-4812-K9M2) pour vérifier l’avancement en direct.',
      );
      setTrackingResult(null);
      return;
    }
    if (!isValidTrackingCodeFormat(clean)) {
      setTrackingError(
        'Format attendu : SD-XXXX-XXXX (ou contactez directement le Stand N° 18 sur WhatsApp).',
      );
      setTrackingResult(null);
      return;
    }
    setIsSearching(true);
    setTrackingError('');
    try {
      const record = await lookupOrderTracking(clean);
      if (!record) {
        setTrackingResult(null);
        setTrackingError(
          `Aucune commande enregistrée en ligne pour ${clean}. Vérifiez la référence ou écrivez au Stand N° 18 sur WhatsApp.`,
        );
      } else {
        setTrackingResult(record);
      }
    } catch {
      setTrackingResult(null);
      setTrackingError(
        'Impossible de consulter le suivi en direct pour le moment. Utilisez le bouton WhatsApp ci-contre.',
      );
    } finally {
      setIsSearching(false);
    }
  };

  const handleTrackSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runTrackingLookup(trackingCode);
  };

  const currentStepIdx = trackingResult
    ? getStepIndex(trackingResult.status)
    : 0;
  const hasValidProofPhoto = Boolean(
    trackingResult?.proofPhotoUrl &&
      trackingResult.proofPhotoUrl.startsWith('https://'),
  );

  return (
    <section
      ref={ref}
      id="offrir-diaspora"
      className="relative overflow-x-clip bg-sandika-cream-section py-16 lg:py-22"
    >
      <BotanicalDecor variant="light" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* En-tête centré fidèle à la maquette */}
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F681B]">
            Près du cœur, même de loin
          </p>
          <h2 className="mt-2.5 font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-[#1C1917] sm:text-4xl">
            Offrez un panier de fraîcheur à votre famille au Sénégal
          </h2>
          <p className="mt-2.5 text-sm text-[#57524C]">
            Vous êtes loin&nbsp;? Votre attention, elle, arrive à leur porte.
          </p>
        </div>

        {/* 3 étapes épurées 01 · 02 · 03 sur fond crème */}
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3 lg:gap-12">
          <div
            style={{ transitionDelay: '70ms' }}
            className={`border-t border-[#DFD8C8] pt-6 transition-all duration-500 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4A918] text-xs font-bold tabular-nums text-[#1C1917] shadow-[0_6px_14px_-6px_rgba(244,169,24,0.65)]">
              01
            </span>
            <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.01em] text-[#1C1917]">
              Choisissez un panier tout prêt
            </h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#5D574F]">
              Panier Teranga ou Panier Vitamines : une sélection généreuse, prête
              à offrir.
            </p>
          </div>

          <div
            style={{ transitionDelay: '140ms' }}
            className={`border-t border-[#DFD8C8] pt-6 transition-all duration-500 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4A918] text-xs font-bold tabular-nums text-[#1C1917] shadow-[0_6px_14px_-6px_rgba(244,169,24,0.65)]">
              02
            </span>
            <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.01em] text-[#1C1917]">
              Dites-nous à qui faire plaisir
            </h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#5D574F]">
              Indiquez le quartier à Dakar et le numéro WhatsApp du
              destinataire.
            </p>
          </div>

          <div
            style={{ transitionDelay: '210ms' }}
            className={`border-t border-[#DFD8C8] pt-6 transition-all duration-500 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4A918] text-xs font-bold tabular-nums text-[#1C1917] shadow-[0_6px_14px_-6px_rgba(244,169,24,0.65)]">
              03
            </span>
            <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.01em] text-[#1C1917]">
              Offrez, on s’occupe du reste
            </h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#5D574F]">
              Payez en Euro/Dollar et recevez une photo de la livraison sur
              WhatsApp.
            </p>
          </div>
        </div>

        <div
          style={{ transitionDelay: '260ms' }}
          className={`mt-11 flex justify-center transition-all duration-500 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <button
            type="button"
            onClick={onComposeGiftBasket}
            className="inline-flex h-12 w-full max-w-[280px] cursor-pointer items-center justify-center rounded-xl bg-[#C4420E] px-6 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(196,66,14,0.55)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A63509] active:scale-[0.98]"
          >
            Composer un panier cadeau
          </button>
        </div>

        {/* Bandeau Suivi en direct + WhatsApp toujours visible et épuré */}
        <div
          id="suivi-whatsapp"
          className="mx-auto mt-14 max-w-5xl scroll-mt-24 rounded-2xl border border-[#E5DFD2] bg-white/95 p-6 shadow-[0_16px_40px_-20px_rgba(25,59,23,0.14)] backdrop-blur-[2px] sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-lg">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#258038]">
                SUIVI EN DIRECT &amp; WHATSAPP
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-[#1C1917]">
                Suivez votre commande du Marché Sandika à Pikine
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#57524C]">
                Saisissez votre référence (ex.{' '}
                <span className="font-semibold text-[#1C1917]">
                  SD-4812-K9M2
                </span>
                ) pour voir sa préparation en direct ou écrivez au Stand N° 18.
              </p>
            </div>

            <form
              onSubmit={handleTrackSubmit}
              className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
            >
              <input
                type="text"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                placeholder="Référence (ex. SD-4812-K9M2)"
                aria-label="Référence de commande pour suivi en direct"
                className="h-11 rounded-xl border border-[#D8D2C5] bg-[#FCFBF8] px-4 text-[13px] uppercase text-[#1C1917] placeholder:normal-case placeholder:text-[#8E877D] focus:border-[#258038] focus:outline-none sm:w-56"
              />
              <div className="grid grid-cols-2 gap-2.5 sm:w-[292px] shrink-0">
                <button
                  type="submit"
                  disabled={isSearching}
                  className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#163414] px-4 text-[13px] font-semibold text-white shadow-[0_10px_22px_-8px_rgba(22,52,20,0.45)] whitespace-nowrap transition-all hover:bg-[#234E1E] disabled:opacity-60"
                >
                  <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{isSearching ? 'Recherche...' : 'Vérifier'}</span>
                </button>
                <a
                  href={buildWhatsAppTrackingUrl(trackingCode.trim() || undefined)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#258038]/50 bg-[#EDF4E7] px-4 text-[13px] font-semibold text-[#163414] whitespace-nowrap transition-colors hover:bg-[#DCE9D2]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#258038]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </form>
          </div>

          {trackingError && (
            <p className="mt-4 rounded-xl border border-[#E6E0D4] bg-[#FCFBF8] px-4 py-3 text-xs text-[#57524C]">
              {trackingError}
            </p>
          )}

          {trackingResult && (
            <div className="mt-6 rounded-xl border border-[#DCE9D2] bg-[#FCFBF8] p-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E7E2D8] pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#193B17] px-2.5 py-1 text-xs font-bold text-white tabular-nums">
                      {trackingResult.orderNumber}
                    </span>
                    <span className="rounded-md bg-[#EDF4E7] px-2.5 py-1 text-[11px] font-semibold text-[#2F681B]">
                      {PAYMENT_BADGE_LABELS[trackingResult.paymentStatus]}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#57524C]">
                    Zone :{' '}
                    <strong className="text-[#1C1917]">
                      {trackingResult.deliveryZone}
                    </strong>{' '}
                    · {trackingResult.itemCount} article
                    {trackingResult.itemCount > 1 ? 's' : ''} ·{' '}
                    <strong className="tabular-nums text-[#1C1917]">
                      {formatPrice(trackingResult.totalXof, 'XOF')}
                    </strong>
                  </p>
                </div>

                {trackingResult.status === 'cancelled' && (
                  <span className="rounded-md bg-[#FEE2E2] px-3 py-1 text-xs font-semibold text-[#991B1B]">
                    Commande annulée
                  </span>
                )}
              </div>

              {trackingResult.status !== 'cancelled' && (
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {TRACKING_STEPS.map((step, idx) => {
                    const reached = idx <= currentStepIdx;
                    const Icon =
                      idx === 0
                        ? Clock
                        : idx === 1
                          ? PackageCheck
                          : idx === 2
                            ? Truck
                            : CheckCircle2;
                    return (
                      <div
                        key={step.key}
                        className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-xs ${
                          reached
                            ? 'border-[#3D7A1C]/40 bg-[#EDF4E7] font-semibold text-[#193B17]'
                            : 'border-[#E7E2D8] bg-white text-[#8E877D]'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{step.label}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {trackingResult.statusNote && (
                <p className="mt-3 text-xs text-[#2F681B]">
                  <strong>Note du Stand N° 18 :</strong>{' '}
                  {trackingResult.statusNote}
                </p>
              )}

              {hasValidProofPhoto && (
                <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[#DCE9D2] bg-white p-4 sm:flex-row sm:items-center">
                  <img
                    src={trackingResult.proofPhotoUrl}
                    alt={`Preuve de remise commande ${trackingResult.orderNumber}`}
                    referrerPolicy="no-referrer"
                    className="h-24 w-32 rounded-lg object-cover"
                  />
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#193B17]">
                      <Camera className="h-4 w-4 text-[#258038]" aria-hidden="true" />
                      <span>Photo de remise Stand N° 18</span>
                    </p>
                    <a
                      href={trackingResult.proofPhotoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-xs font-medium text-[#E64815] underline"
                    >
                      Ouvrir la photo en grand
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Historique des commandes connectées (Google) */}
          <div className="mt-5 border-t border-[#EFECE4] pt-4">
            {authReady && user ? (
              myOrders.length > 0 ? (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B655D]">
                    Vos commandes récentes ({user.email})
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {myOrders.slice(0, 6).map((ord) => (
                      <button
                        key={ord.orderNumber}
                        type="button"
                        onClick={() => {
                          setTrackingCode(ord.orderNumber);
                          void runTrackingLookup(ord.orderNumber);
                        }}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#DCE9D2] bg-[#FCFBF8] px-3 py-1.5 text-xs font-medium text-[#1C1917] transition-colors hover:border-[#258038] hover:bg-[#EDF4E7]"
                      >
                        <span className="font-bold tabular-nums">
                          {ord.orderNumber}
                        </span>
                        <span className="text-[#57524C]">
                          · {formatPrice(ord.totalXof, 'XOF')}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-[#6B655D]">
                  Connecté en tant que{' '}
                  <strong className="text-[#1C1917]">{user.email}</strong> — vos
                  prochaines commandes enregistrées en ligne apparaîtront ici.
                </p>
              )
            ) : (
              <button
                type="button"
                onClick={() => void signIn()}
                disabled={isAuthLoading}
                className="cursor-pointer text-xs font-medium text-[#2F681B] underline-offset-4 hover:underline"
              >
                Retrouver mes commandes enregistrées (Connexion Google)
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
