import { useState } from 'react';
import { Heart } from 'lucide-react';
import { HERO_SANDIKA_IMAGE } from '../data/products';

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
    <section id="top" className="relative overflow-hidden bg-[#183816]">
      {/* Bloc Hero Principal sur fond vert forêt profond */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-12 pb-16 lg:px-12 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 lg:gap-14">
          {/* Colonne gauche : Accroche & Double CTA Local / Diaspora */}
          <div className="md:col-span-6">
            <span className="animate-sandika-rise inline-block rounded-full border border-white/15 bg-[#254E22] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D8ECC9]">
              Frais du jour · Marché Sandika, Dakar
            </span>

            <h1
              style={{ animationDelay: '70ms' }}
              className="animate-sandika-rise mt-6 font-serif text-[clamp(2.35rem,4.1vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-white"
            >
              La fraîcheur du{' '}
              <span className="text-[#F4A918]">marché Sandika</span>, livrée
              chez vous ou à vos proches
            </h1>

            <p
              style={{ animationDelay: '130ms' }}
              className="animate-sandika-rise mt-5 max-w-lg text-[15px] leading-relaxed text-[#E2ECE0]"
            >
              Les meilleurs fruits de saison, choisis avec soin et livrés en 2h
              à Dakar. Pour vous, ou pour faire plaisir à ceux qui comptent.
            </p>

            <div
              style={{ animationDelay: '190ms' }}
              className="animate-sandika-rise mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={onOrderLocal}
                className="inline-flex h-[48px] cursor-pointer items-center justify-center rounded-xl bg-[#F4A918] px-6 text-sm font-semibold text-[#1C1917] shadow-[0_12px_26px_-10px_rgba(244,169,24,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFB732] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A918]"
              >
                Je commande à Dakar
              </button>

              <button
                type="button"
                onClick={onOrderDiaspora}
                className="inline-flex h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-white/35 bg-white/5 px-5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/12 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>J’offre depuis la diaspora</span>
                <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#F4A918] text-[#1C1917]">
                  <Heart className="h-3 w-3 fill-current" aria-hidden="true" />
                </span>
              </button>
            </div>

            <div
              style={{ animationDelay: '240ms' }}
              className="animate-sandika-rise mt-6 flex flex-wrap items-center gap-3 text-xs text-[#C6DBC1]"
            >
              <span>Cueillis avec soin</span>
              <span aria-hidden="true">•</span>
              <span>Livrés avec le sourire</span>
            </div>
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
                    className="h-full w-full object-contain drop-shadow-[0_28px_45px_rgba(0,0,0,0.4)]"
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

      {/* Bandeau conseil vert sauge clair juste sous le Hero */}
      <div className="bg-[#D0E4B8] border-y border-[#BDD5A2]">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center lg:px-12">
          <div>
            <p className="text-base font-semibold text-[#1C1917]">
              Un conseil pour choisir ou offrir ?
            </p>
            <p className="mt-0.5 text-xs text-[#43593B]">
              Votre assistant vous accompagne en français et en wolof.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenAssistant('fr', 'text')}
              className="inline-flex h-[40px] cursor-pointer items-center justify-center rounded-lg border border-[#8BB168] bg-white px-5 text-xs font-semibold text-[#1C1917] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#193B17] whitespace-nowrap"
            >
              Parler en français
            </button>
            <button
              type="button"
              onClick={() => onOpenAssistant('wo', 'text')}
              className="inline-flex h-[40px] cursor-pointer items-center justify-center rounded-lg border border-[#8BB168] bg-white px-5 text-xs font-semibold text-[#2F681B] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#193B17] whitespace-nowrap"
            >
              Wax ci wolof
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
