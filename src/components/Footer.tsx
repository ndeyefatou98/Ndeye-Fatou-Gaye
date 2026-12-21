import { useRef } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { SANDIKA_LOGO_PATH } from '../data/products';
import { ProductCategory } from '../types/shop';
import { buildWhatsAppTrackingUrl } from '../utils/format';
import { CardBrandIcon, OrangeMoneyIcon, WaveIcon } from './PaymentIcons';
import { BotanicalDecor } from './BotanicalDecor';

interface FooterProps {
  onGoHome: () => void;
  onGoSection: (sectionId: string) => void;
  onSelectCategory: (category: 'Tout' | ProductCategory) => void;
  onOpenGiftFlow: () => void;
  onOpenConseils: () => void;
  onOpenAssistant: () => void;
  onHiddenAdminTrigger?: () => void;
}

function TikTokLogo({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function InstagramLogo({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.3" cy="6.7" r="1.3" fill="currentColor" />
    </svg>
  );
}

function WhatsAppLogo({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.38-5.16-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.24.6.83 2.08.91 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.46.53-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.89.96-1.19.2-.3.41-.25.68-.15.28.1 1.77.84 2.07.99.3.15.51.23.58.35.08.13.08.73-.16 1.41z" />
    </svg>
  );
}

function FacebookLogo({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46h1.6V4.95c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.9 1.41-3.9 4.01V11H7.7v3h2.66v8h3.14z" />
    </svg>
  );
}

export function Footer({
  onGoHome,
  onGoSection,
  onSelectCategory,
  onOpenGiftFlow,
  onOpenConseils,
  onOpenAssistant,
  onHiddenAdminTrigger,
}: FooterProps) {
  const adminTapRef = useRef<{ count: number; lastTs: number }>({
    count: 0,
    lastTs: 0,
  });

  const handleCopyrightTap = () => {
    if (!onHiddenAdminTrigger) return;
    const now = Date.now();
    if (now - adminTapRef.current.lastTs > 2500) {
      adminTapRef.current = { count: 1, lastTs: now };
      return;
    }
    const nextCount = adminTapRef.current.count + 1;
    adminTapRef.current = { count: nextCount, lastTs: now };
    if (nextCount >= 5) {
      adminTapRef.current = { count: 0, lastTs: 0 };
      onHiddenAdminTrigger();
    }
  };

  const scrollToCatalog = (category: 'Tout' | ProductCategory) => {
    onSelectCategory(category);
  };

  const socialLinks = [
    {
      name: 'TikTok',
      href: 'https://www.tiktok.com/@sandikadelices',
      icon: <TikTokLogo className="h-4 w-4" />,
      accentClass: 'hover:bg-white hover:text-[#111111] hover:border-white',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/sandikadelices',
      icon: <InstagramLogo className="h-4 w-4" />,
      accentClass: 'hover:bg-[#E1306C] hover:text-white hover:border-[#E1306C]',
    },
    {
      name: 'WhatsApp',
      href: buildWhatsAppTrackingUrl(),
      icon: <WhatsAppLogo className="h-4 w-4" />,
      accentClass: 'hover:bg-[#25D366] hover:text-[#0B2214] hover:border-[#25D366]',
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/sandikadelices',
      icon: <FacebookLogo className="h-4 w-4" />,
      accentClass: 'hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]',
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-sandika-footer-dark text-white">
      {/* Accent supérieur fin en harmonie avec le logo Sandika */}
      <div
        aria-hidden="true"
        className="relative z-10 h-[3px] w-full bg-gradient-to-r from-[#4B9324] via-[#F4A918] to-[#E64815]"
      />

      <BotanicalDecor variant="footer" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-12 pb-10 lg:px-12 lg:pt-14">
        {/* Bandeau signature : Logo + slogan à gauche, Réseaux sociaux officiels à droite */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-9 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <button
              type="button"
              onClick={onGoHome}
              aria-label="SANDIKA délices — Retour à l’accueil"
              className="inline-flex w-fit cursor-pointer items-center rounded-xl bg-[#FCFBF8] px-3.5 py-2 shadow-sm transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4A918]"
            >
              <img
                src={SANDIKA_LOGO_PATH}
                alt="SANDIKA délices"
                className="h-8 w-auto object-contain"
              />
            </button>

            <div>
              <p className="font-serif text-lg font-medium tracking-tight text-white">
                Du parfum dans vos paniers. Du terroir à partager.
              </p>
              <p className="mt-0.5 text-xs text-[#C8DEC0]">
                Marché Sandika, Stand N° 18 · Pikine, Dakar · Livraison express &amp; Diaspora
              </p>
            </div>
          </div>

          <p className="text-xs text-[#C8DEC0]">
            Dakar, Sénégal · Marché Sandika, Stand N° 18 · À votre écoute sur WhatsApp
          </p>
        </div>

        {/* Grille éditoriale 4 colonnes */}
        <div className="grid grid-cols-1 gap-10 py-11 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Colonne 1 : Histoire & Assistant */}
          <div className="lg:col-span-4">
            <h2 className="font-serif text-2xl font-medium tracking-tight text-[#F4A918]">
              Les Délices de Sandika
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/85">
              Chaque matin dès l’aube, nous sélectionnons les meilleurs fruits
              des Niayes, du Cayor et de Casamance pour vos tables à Dakar et
              vos proches à l’étranger.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#C8DEC0]">
              <span>Dakar, Sénégal</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">+221 77 450 82 10</span>
            </div>
            <button
              type="button"
              onClick={onOpenAssistant}
              className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#F4A918] underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              <span>Parler à Nafi (Français / Wolof)</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Colonne 2 : Navigation */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-wider text-[#A9CC99]">
              Navigation
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/90">
              <li>
                <button
                  type="button"
                  onClick={onGoHome}
                  className="cursor-pointer transition-colors hover:text-[#F4A918]"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToCatalog('Tout')}
                  className="cursor-pointer transition-colors hover:text-[#F4A918]"
                >
                  Boutique
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToCatalog('Paniers Diaspora')}
                  className="cursor-pointer transition-colors hover:text-[#F4A918]"
                >
                  Nos paniers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenConseils}
                  className="cursor-pointer text-left transition-colors hover:text-[#F4A918]"
                >
                  Conseils &amp; Bienfaits
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenGiftFlow}
                  className="cursor-pointer transition-colors hover:text-[#F4A918]"
                >
                  Offrir à mes proches
                </button>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Aide & Paiement */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-[#A9CC99]">
              Aide &amp; Paiement
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/90">
              <li>
                <button
                  type="button"
                  onClick={() => onGoSection('offrir-diaspora')}
                  className="cursor-pointer text-left transition-colors hover:text-[#F4A918]"
                >
                  Livraison express 2h à Dakar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onGoSection('suivi-whatsapp')}
                  className="cursor-pointer text-left transition-colors hover:text-[#F4A918]"
                >
                  Suivi de commande en direct
                </button>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-2">
              <span className="inline-flex h-7 w-10 items-center justify-center rounded-md bg-white p-1 shadow-2xs">
                <WaveIcon className="h-4 w-4" />
              </span>
              <span className="inline-flex h-7 w-10 items-center justify-center rounded-md bg-white p-1 shadow-2xs">
                <OrangeMoneyIcon className="h-4 w-4" />
              </span>
              <span className="inline-flex h-7 w-10 items-center justify-center rounded-md bg-white p-1 shadow-2xs">
                <CardBrandIcon className="h-4 w-4" />
              </span>
            </div>
          </div>

          {/* Colonne 4 : Carte Nous écrire */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6">
              <p className="text-xs font-semibold tracking-wider text-[#A9CC99]">
                Nous écrire
              </p>
              <p className="mt-1.5 font-serif text-lg font-medium text-white">
                Un panier sur mesure ou une question ?
              </p>
              <a
                href={buildWhatsAppTrackingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#F4A918] px-5 text-[13px] font-bold text-[#1C1917] shadow-sm whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFB732]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Écrire sur WhatsApp</span>
              </a>
              <p className="mt-3 text-center text-xs text-[#C8DEC0] tabular-nums">
                Lun – Sam · 10h – 20h
              </p>
            </div>
          </div>
        </div>

        {/* Filet séparateur + barre inférieure avec réseaux sociaux à droite */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#B6D1AC] lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p onClick={handleCopyrightTap} className="select-none">
              © {new Date().getFullYear()} Les Délices de Sandika · Marché Sandika, Pikine. Tous droits réservés.
            </p>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <p>Mentions légales · Confidentialité · CGV</p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`SANDIKA délices sur ${social.name}`}
                className={`inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.07] px-3 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap ${social.accentClass}`}
              >
                {social.icon}
                <span>{social.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
