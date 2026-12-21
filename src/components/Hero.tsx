import { useState } from 'react';
import { Heart } from 'lucide-react';
import { HERO_SANDIKA_IMAGE } from '../data/products';
import { BotanicalDecor } from './BotanicalDecor';

interface HeroProps {
  onOrderLocal: () => void;
  onOrderDiaspora: () => void;
  onOpenAssistant: (initialLang?: 'fr' | 'wo', mode?: 'text' | 'audio') => void;
}

export function Hero({
  onOrderLocal,
  onOrderDiaspora,
  onOpenAssistant,
}: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="relative overflow-hidden bg-sandika-hero-dark">
      {/* Ornements botaniques et halo doré sur le fond vert forêt */}
      <BotanicalDecor variant="hero" />

      {/* Bloc Hero Principal */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-10 pb-14 lg:px-12 lg:pt-14 lg:pb-18">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 lg:gap-14">
          {/* Colonne gauche : Accroche & Double CTA de taille strictement identique */}
          <div className="md:col-span-6">
            <h1
              className="animate-sandika-rise font-serif text-[clamp(2.4rem,4.1vw,3.75rem)] font-semibold leading-[1.07] tracking-tight text-white"
            >
              La fraîcheur du{' '}
              <span className="text-[#F4A918]">marché Sandika</span>, livrée
              chez vous ou à vos proches
            </h1>

            <p
              style={{ animationDelay: '70ms' }}
              className="animate-sandika-rise mt-5 max-w-lg text-[15.5px] leading-relaxed text-[#E2ECE0]"
            >
              Les meilleurs fruits de saison, choisis avec soin et livrés en 2h
              à Dakar, pour vous ou pour faire plaisir à ceux qui comptent.
            </p>

            {/* Double CTA parfaitement égaux (même largeur et même hauteur) */}
            <div
              style={{ animationDelay: '130ms' }}
              className="animate-sandika-rise mt-8 grid w-full max-w-[532px] grid-cols-1 gap-3.5 sm:grid-cols-2"
            >
              <button
                type="button"
                onClick={onOrderLocal}
                className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-[#F4A918] px-5 text-sm font-semibold text-[#1C1917] shadow-[0_14px_28px_-10px_rgba(244,169,24,0.55)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFB732] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A918]"
              >
                Je commande à Dakar
              </button>

              <button
                type="button"
                onClick={onOrderDiaspora}
                className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/[0.08] px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.4)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/[0.15] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>J’offre depuis la diaspora</span>
                <Heart
                  className="h-4 w-4 shrink-0 fill-[#F4A918] text-[#F4A918]"
                  aria-hidden="true"
                />
              </button>
            </div>

            <p
              style={{ animationDelay: '180ms' }}
              className="animate-sandika-rise mt-6 text-[13px] text-[#C6DBC1]"
            >
              Cueillis avec soin, livrés avec le sourire
            </p>
          </div>

          {/* Colonne droite : Grande photo panier Sandika */}
          <div className="relative md:col-span-6">
            <div
              style={{ animationDelay: '100ms' }}
              className="animate-sandika-rise relative"
            >
              <div className="relative aspect-[1260/1092] w-full">
                {!imgError ? (
                  <img
                    src={HERO_SANDIKA_IMAGE.src}
                    alt={HERO_SANDIKA_IMAGE.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-contain drop-shadow-[0_32px_52px_rgba(0,0,0,0.46)]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-[28px] bg-[#254E22] p-8 text-center">
                    <p className="font-serif text-xl text-white">
                      Marché Sandika · Pikine
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bandeau conseil sauge lumineux — boutons strictement de même taille */}
      <div className="relative z-10 border-y border-[#C4DAA8] bg-sandika-sage-ribbon shadow-[0_8px_24px_-18px_rgba(22,52,20,0.22)]">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center lg:px-12">
          <div>
            <p className="text-[16.5px] font-semibold tracking-[-0.01em] text-[#163414]">
              Un conseil pour choisir ou offrir ?
            </p>
            <p className="mt-0.5 text-[13px] text-[#3F5936]">
              Votre assistant vous accompagne en français et en wolof.
            </p>
          </div>

          <div className="grid w-full grid-cols-2 gap-3 sm:w-[404px] shrink-0">
            <button
              type="button"
              onClick={() => onOpenAssistant('fr', 'text')}
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-xl border border-[#A5C484] bg-white px-4 text-[13px] font-semibold text-[#163414] shadow-[0_4px_12px_-6px_rgba(22,52,20,0.16)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[#163414] active:scale-[0.98]"
            >
              Parler en français
            </button>
            <button
              type="button"
              onClick={() => onOpenAssistant('wo', 'text')}
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-[#163414] px-4 text-[13px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(22,52,20,0.38)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#234E1E] active:scale-[0.98]"
            >
              Wax ci wolof
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
