import { CurrencyCode } from '../types/shop';

const EUR_RATE = 655.957;

export function formatPrice(amountXof: number, currency: CurrencyCode): string {
  if (currency === 'EUR') {
    const eur = amountXof / EUR_RATE;
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: eur % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(eur);
  }
  const formatted = new Intl.NumberFormat('fr-FR', {
    maximumFractionDigits: 0,
  }).format(Math.round(amountXof));
  return `${formatted} FCFA`;
}

export function buildWhatsAppTrackingUrl(
  orderNumber?: string,
  extraSummary?: string,
): string {
  // Numéro du stand SANDIKA délices au Marché Sandika, Pikine (modifiable)
  const phone = '221774508210';
  const baseMessage = orderNumber
    ? `Salam aleykoum SANDIKA délices (Marché Sandika, Pikine) ! Je souhaite suivre ma commande #${orderNumber}.${extraSummary ? `\n${extraSummary}` : ''}`
    : `Salam aleykoum SANDIKA délices (Marché Sandika, Pikine) ! Je souhaite suivre une commande ou avoir des informations sur les fruits du jour.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(baseMessage)}`;
}
