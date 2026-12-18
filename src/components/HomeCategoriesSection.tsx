import { ArrowRight, Clock, MessageCircle, Truck } from 'lucide-react';
import { FRUIT_CATEGORIES_SHOWCASE, PRODUCTS } from '../data/products';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ProductCategory } from '../types/shop';

interface HomeCategoriesSectionProps {
  onSelectCategory: (category: ProductCategory) => void;
  onOpenFullShop: () => void;
}

export function HomeCategoriesSection({
  onSelectCategory,
  onOpenFullShop,
}: HomeCategoriesSectionProps) {
  const { ref, isVisible } = useScrollReveal(0.08);

  return (
    <section ref={ref} className="bg-sandika-catalog py-16 lg:py-22">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* En-tête éditorial */}
        <div
          className={`flex flex-col justify-between gap-6 border-b border-[#E7E2D8] pb-7 transition-all duration-700 md:flex-row md:items-end ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3B7A21]">
              Les rayons du marché Sandika
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
              Explorez nos quatre univers de fraîcheur.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57524C]">
              Choisissez un rayon pour découvrir nos fruits triés à la main le
              matin même, ou ouvrez la boutique complète pour tout parcourir.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenFullShop}
            className="group inline-flex h-[44px] w-fit cursor-pointer items-center gap-2 rounded-lg bg-[#193B17] px-5 text-xs font-semibold text-white shadow-[0_10px_24px_-8px_rgba(25,59,23,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#255222] hover:shadow-[0_14px_28px_-8px_rgba(25,59,23,0.55)] active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <span>Entrer dans la boutique ({PRODUCTS.length})</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Grille 4 cartes catégories avec photographie pleine hauteur */}
        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FRUIT_CATEGORIES_SHOWCASE.map((item, idx) => (
            <button
              key={item.category}
              type="button"
              onClick={() => onSelectCategory(item.category)}
              style={{ transitionDelay: `${idx * 90}ms` }}
              className={`group relative flex aspect-[3/4] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] bg-[#EFEBE2] text-left shadow-[0_18px_40px_-18px_rgba(25,59,23,0.28)] ring-1 ring-[#E7E2D8] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_26px_54px_-16px_rgba(25,59,23,0.36)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E64815] ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-7 opacity-0'
              }`}
            >
              <img
                src={item.imageSrc}
                alt={item.imageAlt}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />

              {/* Voile sombre uniquement dans le tiers inférieur pour garder le fruit éclatant */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#10210F]/92 via-[#10210F]/30 via-45% to-transparent"
              />

              {/* Badge rayon en haut à gauche */}
              <div className="relative z-10 p-4">
                <span className="inline-flex items-center rounded-lg border border-white/60 bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#193B17] shadow-xs backdrop-blur-xs transition-transform duration-300 group-hover:translate-y-0.5">
                  {item.badgeText}
                </span>
              </div>

              {/* Titre + wolof + CTA en bas */}
              <div className="relative z-10 p-5 text-white">
                <p className="font-serif text-xs italic text-[#F4D27A]">
                  « {item.wolofTag} »
                </p>
                <h3 className="mt-0.5 font-serif text-2xl font-semibold leading-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/90">
                  {item.subtitle}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-3">
                  <span className="text-xs font-semibold tracking-wide text-white">
                    Découvrir le rayon
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E64815] text-white shadow-[0_6px_14px_-4px_rgba(230,72,21,0.75)] transition-transform duration-200 group-hover:translate-x-1 group-hover:scale-105">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Bandeau signature Terroir & Engagements */}
        <div
          style={{ transitionDelay: '220ms' }}
          className={`mt-14 overflow-hidden rounded-[24px] bg-gradient-to-br from-[#193B17] via-[#1E471B] to-[#122C10] p-7 text-white shadow-[0_24px_54px_-18px_rgba(25,59,23,0.45)] transition-all duration-700 sm:p-9 lg:p-10 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#BFE39E]">
                DU VERGER AU STAND N° 18 · PIKINE
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-white sm:text-3xl">
                Chaque matin dès l’aube, nous sélectionnons à la main les
                meilleurs fruits de Casamance, du Cayor et des Niayes.
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6">
              <div className="rounded-xl border border-white/12 bg-white/8 p-4 backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1">
                <Truck className="h-4 w-4 text-[#F4A918]" aria-hidden="true" />
                <p className="mt-2.5 font-serif text-xl font-semibold text-white">
                  En 2h
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-white/80">
                  Livraison express à Dakar, Pikine &amp; banlieue.
                </p>
              </div>

              <div className="rounded-xl border border-white/12 bg-white/8 p-4 backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1">
                <MessageCircle
                  className="h-4 w-4 text-[#F4A918]"
                  aria-hidden="true"
                />
                <p className="mt-2.5 font-serif text-xl font-semibold text-white">
                  Photo live
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-white/80">
                  Preuve photo envoyée sur WhatsApp pour la diaspora.
                </p>
              </div>

              <div className="rounded-xl border border-white/12 bg-white/8 p-4 backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1">
                <Clock className="h-4 w-4 text-[#F4A918]" aria-hidden="true" />
                <p className="mt-2.5 font-serif text-xl font-semibold text-white">
                  Lun – Sam
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-white/80">
                  Stand ouvert de 10h à 20h au Marché Sandika.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
