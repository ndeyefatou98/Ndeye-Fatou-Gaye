import { useEffect, useState } from 'react';
import { Heart, Leaf, Sparkles } from 'lucide-react';
import heroEnfantsSolomImg from '../assets/images/hero_enfants_realiste_solom.webp';
import heroEnfantsPartageImg from '../assets/images/hero_enfants_realiste_partage.webp';
import heroFruitsParlentImg from '../assets/images/hero_fruits_qui_parlent.webp';
import heroFruitsAbondanceImg from '../assets/images/hero_fruits_frais_abondance.webp';
import heroFruitsFeteImg from '../assets/images/hero_fruits_frais_fete.webp';
import { BotanicalDecor } from './BotanicalDecor';

interface HeroProps {
  onOrderLocal: () => void;
  onOrderDiaspora: () => void;
  onOpenAssistant: (initialLang?: 'fr' | 'wo', mode?: 'text' | 'audio') => void;
}

type HeroBubble = {
  text: string;
  positionClass: string;
  tailClass: string;
  bgClass: string;
  delay: string;
};

type HeroSlide = {
  id: 'fete' | 'solom' | 'abondance' | 'partage' | 'fruits';
  src: string;
  alt: string;
  motionClass: string;
  imgPositionClass: string;
  bubbles: HeroBubble[];
};

const SLIDE_DURATION_MS = 4200;

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'fete',
    src: heroFruitsFeteImg,
    alt: 'Mangue Kent, corossol, papaye, madd, sidème et solom frais sautant de joie au marché Sandika',
    motionClass: 'animate-sandika-pan-up',
    imgPositionClass: 'object-center',
    bubbles: [
      {
        text: '« Ñëwal ci Sandika ! »',
        positionClass: 'top-[5%] left-[4%] max-w-[44%]',
        tailClass: '-bottom-2 left-8',
        bgClass: 'bg-white',
        delay: '0s',
      },
      {
        text: '« Neex nañu lool ! »',
        positionClass: 'top-[6%] right-[4%] max-w-[44%]',
        tailClass: '-bottom-2 right-10',
        bgClass: 'bg-[#FFE7A3]',
        delay: '0.5s',
      },
    ],
  },
  {
    id: 'solom',
    src: heroEnfantsSolomImg,
    alt: 'Enfants sénégalais riant autour d’un panier du marché Sandika rempli de solom, sidème, mangues et noix de cajou',
    motionClass: 'animate-sandika-pan-left',
    imgPositionClass: 'object-top',
    bubbles: [
      {
        text: '« May ma solom ! »',
        positionClass: 'top-[4%] left-[4%] max-w-[44%]',
        tailClass: '-bottom-2 left-8',
        bgClass: 'bg-white',
        delay: '0s',
      },
      {
        text: '« Ak sidèm itam ! »',
        positionClass: 'top-[4%] right-[4%] max-w-[44%]',
        tailClass: '-bottom-2 right-10',
        bgClass: 'bg-[#FFE7A3]',
        delay: '0.4s',
      },
    ],
  },
  {
    id: 'abondance',
    src: heroFruitsAbondanceImg,
    alt: 'Mangues Kent, corossol frais, papayes ouvertes, goyaves roses, madd, sidème et solom éclaboussés d’eau fraîche',
    motionClass: 'animate-sandika-pan-right',
    imgPositionClass: 'object-center',
    bubbles: [
      {
        text: '« Mangue ak corossol ! »',
        positionClass: 'top-[5%] left-[4%] max-w-[46%]',
        tailClass: '-bottom-2 left-10',
        bgClass: 'bg-white',
        delay: '0.1s',
      },
      {
        text: '« Papaye bu neex ! »',
        positionClass: 'top-[6%] right-[4%] max-w-[44%]',
        tailClass: '-bottom-2 right-8',
        bgClass: 'bg-[#FFE7A3]',
        delay: '0.55s',
      },
    ],
  },
  {
    id: 'partage',
    src: heroEnfantsPartageImg,
    alt: 'Enfants sénégalais partageant avec joie du solom ouvert et des sidème au marché Sandika',
    motionClass: 'animate-sandika-pan-left',
    imgPositionClass: 'object-top',
    bubbles: [
      {
        text: '« Neex na lool ! »',
        positionClass: 'top-[4%] left-[4%] max-w-[44%]',
        tailClass: '-bottom-2 left-10',
        bgClass: 'bg-white',
        delay: '0s',
      },
      {
        text: '« Solom bu neex ! »',
        positionClass: 'top-[4%] right-[4%] max-w-[44%]',
        tailClass: '-bottom-2 right-8',
        bgClass: 'bg-[#FFE7A3]',
        delay: '0.45s',
      },
    ],
  },
  {
    id: 'fruits',
    src: heroFruitsParlentImg,
    alt: 'Scène amusante de fruits du marché Sandika qui parlent : corossol, mangue Kent, sidème et solom ouvert',
    motionClass: 'animate-sandika-pan-up',
    imgPositionClass: 'object-center',
    bubbles: [
      {
        text: '« Man ma neex ! »',
        positionClass: 'top-[6%] left-[12%] max-w-[42%]',
        tailClass: '-bottom-2 left-12',
        bgClass: 'bg-white',
        delay: '0s',
      },
      {
        text: '« Solom ak sidèm la ! »',
        positionClass: 'top-[10%] right-[4%] max-w-[44%]',
        tailClass: '-bottom-2 right-12',
        bgClass: 'bg-[#FFE7A3]',
        delay: '0.45s',
      },
    ],
  },
];

const FLOATING_FRUITS = [
  {
    src: '/assets/aistudio/image_ad4d6464.jpg',
    alt: 'Mangue fraîche',
    className: '-top-5 -right-3 sm:-right-5',
    delay: '0s',
    borderColor: 'border-[#F4A918]',
  },
  {
    src: '/assets/aistudio/image_07097519.jpg',
    alt: 'Corossol frais',
    className: 'bottom-6 -left-4 sm:-left-6',
    delay: '0.9s',
    borderColor: 'border-[#A6D86E]',
  },
  {
    src: '/assets/aistudio/image_dc455a74.jpg',
    alt: 'Papaye fraîche',
    className: '-bottom-4 right-8 sm:right-12',
    delay: '1.7s',
    borderColor: 'border-[#FFB547]',
  },
];

export function Hero({
  onOrderLocal,
  onOrderDiaspora,
  onOpenAssistant,
}: HeroProps) {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section id="top" className="relative overflow-hidden bg-sandika-hero-dark">
      {/* Ornements botaniques et halo doré sur le fond vert forêt */}
      <BotanicalDecor variant="hero" />

      {/* Bloc Hero Principal */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-8 pb-12 lg:px-10 lg:pt-10 lg:pb-14">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 lg:gap-10">
          {/* Colonne gauche : Accroche & Double CTA compacts strictement identiques */}
          <div className="md:col-span-5">
            <h1
              className="animate-sandika-rise font-serif text-[clamp(2.15rem,3.6vw,3.35rem)] font-semibold leading-[1.08] tracking-tight text-white"
            >
              La fraîcheur du{' '}
              <span className="text-[#F4A918]">marché Sandika</span>, livrée
              chez vous ou à vos proches
            </h1>

            <p
              style={{ animationDelay: '70ms' }}
              className="animate-sandika-rise mt-4 max-w-md text-[15px] leading-relaxed text-[#E2ECE0]"
            >
              Les meilleurs fruits de saison, choisis avec soin et livrés en 2h
              à Dakar, pour vous ou pour faire plaisir à ceux qui comptent.
            </p>

            {/* Double CTA compacts de largeur et hauteur strictement identiques */}
            <div
              style={{ animationDelay: '130ms' }}
              className="animate-sandika-rise mt-6 grid w-full max-w-[238px] grid-cols-1 gap-2.5 sm:max-w-[464px] sm:grid-cols-2 md:max-w-[238px] md:grid-cols-1 xl:max-w-[464px] xl:grid-cols-2"
            >
              <button
                type="button"
                onClick={onOrderLocal}
                className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-lg bg-[#F4A918] px-3 text-center text-[12px] font-semibold leading-none text-[#1C1917] shadow-[0_8px_18px_-8px_rgba(244,169,24,0.55)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFB732] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A918]"
              >
                Je commande à Dakar
              </button>

              <button
                type="button"
                onClick={onOrderDiaspora}
                className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/35 bg-white/[0.08] px-3 text-center text-[12px] font-semibold leading-none text-white shadow-[0_6px_16px_-8px_rgba(0,0,0,0.4)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/[0.15] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>J’offre depuis la diaspora</span>
                <Heart
                  className="h-3.5 w-3.5 shrink-0 fill-[#F4A918] text-[#F4A918]"
                  aria-hidden="true"
                />
              </button>
            </div>

            <p
              style={{ animationDelay: '180ms' }}
              className="animate-sandika-rise mt-5 text-[13px] text-[#C6DBC1]"
            >
              Cueillis avec soin, livrés avec le sourire
            </p>
          </div>

          {/* Colonne droite agrandie : Scène vivante ultra-fraîche */}
          <div className="relative md:col-span-7">
            <div
              style={{ animationDelay: '100ms' }}
              className="animate-sandika-rise relative"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
            >
              {/* Petits éclats et feuilles flottants */}
              <Sparkles
                className="animate-sandika-twinkle pointer-events-none absolute -top-4 left-4 z-20 h-7 w-7 text-[#F4A918]"
                aria-hidden="true"
              />
              <Leaf
                style={{ animationDelay: '0.6s' }}
                className="animate-sandika-leaf-sway pointer-events-none absolute top-14 -left-4 z-20 h-7 w-7 fill-[#8FCC4C]/75 text-[#C8EE95]"
                aria-hidden="true"
              />
              <Leaf
                style={{ animationDelay: '1.1s' }}
                className="animate-sandika-leaf-sway pointer-events-none absolute top-28 -right-4 z-20 h-7 w-7 fill-[#8FCC4C]/70 text-[#B7E37E]"
                aria-hidden="true"
              />
              <Sparkles
                style={{ animationDelay: '1.6s' }}
                className="animate-sandika-twinkle pointer-events-none absolute -bottom-3 left-16 z-20 h-6 w-6 text-[#FFD268]"
                aria-hidden="true"
              />

              {/* Médaillons fruits frais qui rebondissent doucement autour du cadre */}
              {FLOATING_FRUITS.map((fruit) => (
                <div
                  key={fruit.alt}
                  style={{ animationDelay: fruit.delay }}
                  className={`animate-sandika-fruit-bob pointer-events-none absolute z-30 h-14 w-14 overflow-hidden rounded-full border-2 ${fruit.borderColor} bg-white shadow-[0_14px_26px_-8px_rgba(0,0,0,0.5)] sm:h-18 sm:w-18 lg:h-20 lg:w-20 ${fruit.className}`}
                >
                  <img
                    src={fruit.src}
                    alt={fruit.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}

              <div className="animate-sandika-float relative aspect-[4/3] w-full">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  const hasError = imgErrors[slide.id];
                  return (
                    <div
                      key={slide.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-out ${
                        isActive
                          ? 'scale-100 opacity-100'
                          : 'pointer-events-none scale-[0.94] opacity-0'
                      }`}
                    >
                      {!hasError ? (
                        <div className="relative h-full w-full overflow-hidden rounded-[28px] border-2 border-[#F4A918]/60 shadow-[0_28px_54px_rgba(0,0,0,0.5)]">
                          <img
                            src={slide.src}
                            alt={slide.alt}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setImgErrors((prev) => ({ ...prev, [slide.id]: true }))
                            }
                            className={`${isActive ? slide.motionClass : ''} h-full w-full object-cover ${slide.imgPositionClass}`}
                          />
                          {/* Légère ombre douce en haut pour la lisibilité des bulles wolof */}
                          <div
                            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/15 to-transparent"
                            aria-hidden="true"
                          />
                          {isActive &&
                            slide.bubbles.map((bubble) => (
                              <div
                                key={`${slide.id}-${bubble.text}`}
                                style={{ animationDelay: bubble.delay }}
                                className={`animate-sandika-bubble-talk pointer-events-none absolute rounded-2xl border-2 border-[#163414] px-3 py-1.5 text-[11.5px] font-bold leading-snug text-[#163414] shadow-[0_6px_0_rgba(22,52,20,0.22)] sm:px-3.5 sm:py-2 sm:text-[13px] ${bubble.positionClass} ${bubble.bgClass}`}
                              >
                                {bubble.text}
                                <span
                                  className={`absolute h-3 w-3 rotate-45 border-r-2 border-b-2 border-[#163414] ${bubble.tailClass} ${bubble.bgClass}`}
                                  aria-hidden="true"
                                />
                              </div>
                            ))}

                          {/* Fine barre dorée discrète montrant le déroulement continu */}
                          {isActive && !isPaused && (
                            <div
                              className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-black/20"
                              aria-hidden="true"
                            >
                              <div
                                key={`progress-${activeSlide}`}
                                className="animate-sandika-progress h-full w-full bg-[#F4A918]"
                              />
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="flex h-full w-full items-center justify-center rounded-[28px] bg-[#254E22] p-8 text-center">
                          <p className="font-serif text-xl text-white">
                            Marché Sandika · Pikine
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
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

          <div className="grid w-full shrink-0 grid-cols-2 gap-3 sm:w-[404px]">
            <button
              type="button"
              onClick={() => onOpenAssistant('fr', 'text')}
              className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-xl border border-[#A5C484] bg-white px-4 py-2.5 text-center text-[13px] font-semibold leading-tight text-[#163414] shadow-[0_4px_12px_-6px_rgba(22,52,20,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#163414] active:scale-[0.98]"
            >
              Parler en français
            </button>
            <button
              type="button"
              onClick={() => onOpenAssistant('wo', 'text')}
              className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-[#163414] px-4 py-2.5 text-center text-[13px] font-semibold leading-tight text-white shadow-[0_6px_16px_-6px_rgba(22,52,20,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#234E1E] active:scale-[0.98]"
            >
              Wax ci wolof
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
