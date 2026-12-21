import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Headphones,
  Leaf,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  CONSEIL_CATEGORIES,
  CONSEIL_GUIDES,
  ConseilCategory,
  ConseilGuide,
} from '../data/conseils';
import { Product } from '../types/shop';
import { BotanicalDecor } from './BotanicalDecor';
import { ProductVisual } from './ProductVisual';

interface ConseilsPageProps {
  products: Product[];
  onBackToHome: () => void;
  onOpenProduct: (product: Product) => void;
  onOpenShop: () => void;
  onOpenAssistant: (lang?: 'fr' | 'wo', mode?: 'text' | 'audio') => void;
}

export function ConseilsPage({
  products,
  onBackToHome,
  onOpenProduct,
  onOpenShop,
  onOpenAssistant,
}: ConseilsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'Tout' | ConseilCategory
  >('Tout');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGuide, setActiveGuide] = useState<ConseilGuide | null>(null);

  const productById = useMemo(() => {
    const map = new Map<string, Product>();
    for (const p of products) {
      map.set(p.id, p);
    }
    return map;
  }, [products]);

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CONSEIL_GUIDES.filter((guide) => {
      if (selectedCategory !== 'Tout' && guide.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        guide.title.toLowerCase().includes(q) ||
        guide.wolofLabel.toLowerCase().includes(q) ||
        guide.summary.toLowerCase().includes(q) ||
        guide.category.toLowerCase().includes(q) ||
        guide.keyBenefits.some((b) => b.toLowerCase().includes(q)) ||
        guide.howToUse.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const activeProduct = activeGuide
    ? productById.get(activeGuide.productId) ?? null
    : null;

  return (
    <section className="relative min-h-[82vh] overflow-x-clip bg-sandika-page-section py-10 lg:py-14">
      <BotanicalDecor variant="light" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Fil d’Ariane */}
        <nav
          aria-label="Fil d’Ariane"
          className="flex items-center gap-2 text-xs text-[#6B655D]"
        >
          <button
            type="button"
            onClick={onBackToHome}
            className="cursor-pointer font-medium text-[#57524C] transition-colors hover:text-[#1C1917]"
          >
            Accueil
          </button>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#1C1917]">
            Conseils &amp; Bienfaits
          </span>
        </nav>

        {/* En-tête éditorial */}
        <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F681B]">
              Guide pratique · Savoir-faire du stand N° 18
            </p>
            <h1 className="mt-2 font-serif text-[clamp(2.2rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-tight text-[#1C1917]">
              Bien profiter de chaque fruit, naturellement.
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#57524C]">
              Découvrez comment choisir la bonne maturité, préparer vos jus sans
              perdre les vitamines et conserver chaque trésor du marché Sandika
              au quotidien.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B655D]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Bouye, bissap, digestion, jus..."
              aria-label="Rechercher un conseil ou un fruit"
              className="h-11 w-full rounded-xl border border-[#DFD8C8] bg-white pr-9 pl-10 text-xs text-[#1C1917] placeholder:text-[#8E877D] focus:border-[#2F681B] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Effacer la recherche"
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#6B655D] hover:text-[#1C1917]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 3 repères essentiels sur fond sauge doux */}
        <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#DCE7D2] bg-[#EEF5E6]/90 p-5 md:grid-cols-3 md:gap-6 md:p-6">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#2F681B] shadow-2xs">
              <Sun className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13.5px] font-bold text-[#163414]">
                Respecter la maturité
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#43593B]">
                Laissez les fruits encore fermes mûrir hors du frigo pour
                développer tout leur parfum sucré.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#2F681B] shadow-2xs">
              <Leaf className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13.5px] font-bold text-[#163414]">
                Préparer à froid ou doux
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#43593B]">
                Trempage à froid pour le bouye et le ditakh, infusion courte
                pour le bissap afin de préserver la vitamine C.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#2F681B] shadow-2xs">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13.5px] font-bold text-[#163414]">
                Conserver sans gaspiller
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#43593B]">
                Bocal hermétique au sec pour les fruits séchés, bac frais pour
                les fruits mûrs ou jus maison (48 h).
              </p>
            </div>
          </div>
        </div>

        {/* Filtres par thème */}
        <div
          role="tablist"
          aria-label="Filtrer les conseils par thème"
          className="mt-7 flex flex-wrap items-center gap-2"
        >
          {CONSEIL_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex h-10 cursor-pointer items-center justify-center rounded-xl px-4 text-[13px] font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#163414] text-white shadow-[0_6px_14px_-6px_rgba(22,52,20,0.45)]'
                    : 'border border-[#E5DEC9] bg-white text-[#44403C] hover:border-[#163414]/40 hover:text-[#1C1917]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Grille des fiches conseils */}
        {filteredGuides.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#E7E2D8] bg-white px-6 py-14 text-center">
            <p className="font-serif text-2xl text-[#1C1917]">
              Aucun conseil trouvé pour cette recherche
            </p>
            <p className="mt-2 text-sm text-[#6B655D]">
              Essayez un autre mot-clé (ex. bouye, bissap, mangue, digestion,
              conservation).
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Tout');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex h-10 cursor-pointer items-center justify-center rounded-xl bg-[#163414] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#234E1E]"
            >
              Afficher tous les conseils
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredGuides.map((guide, idx) => {
              const linkedProduct = productById.get(guide.productId);
              return (
                <article
                  key={guide.id}
                  style={{ animationDelay: `${Math.min(idx, 8) * 40}ms` }}
                  className="animate-sandika-rise group flex flex-col overflow-hidden rounded-2xl border border-[#ECE6DA] bg-white p-4 shadow-[0_10px_28px_-18px_rgba(25,59,23,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-18px_rgba(25,59,23,0.22)]"
                >
                  {/* Image produit 4:3 */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F4F1EA]">
                    {linkedProduct ? (
                      <ProductVisual
                        product={linkedProduct}
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : null}
                  </div>

                  {/* Contenu éditorial */}
                  <div className="flex flex-1 flex-col justify-between pt-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                        <span className="uppercase tracking-[0.12em] text-[#2F681B]">
                          {guide.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#78716C]">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          <span>{guide.readTime}</span>
                        </span>
                      </div>

                      <h2 className="mt-2 font-serif text-[21px] font-semibold leading-snug text-[#1C1917]">
                        {guide.title}
                      </h2>

                      <p className="mt-1 text-xs font-medium text-[#78716C]">
                        En wolof : {guide.wolofLabel}
                      </p>

                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#57524C]">
                        {guide.summary}
                      </p>

                      <ul className="mt-3.5 space-y-1.5 border-t border-[#F2EDE3] pt-3.5 text-xs leading-relaxed text-[#44403C]">
                        {guide.keyBenefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F4A918]"
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Actions parfaitement alignées et de même hauteur */}
                    <div className="mt-5 grid grid-cols-2 gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => setActiveGuide(guide)}
                        className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-xl bg-[#163414] px-3 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#234E1E]"
                      >
                        Lire la fiche
                      </button>

                      {linkedProduct ? (
                        <button
                          type="button"
                          onClick={() => onOpenProduct(linkedProduct)}
                          className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-xl border border-[#DFD8C8] bg-[#FCFBF8] px-3 text-xs font-semibold text-[#1C1917] whitespace-nowrap transition-colors hover:border-[#163414] hover:bg-white"
                        >
                          Voir le produit
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={onOpenShop}
                          className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-xl border border-[#DFD8C8] bg-[#FCFBF8] px-3 text-xs font-semibold text-[#1C1917] whitespace-nowrap transition-colors hover:border-[#163414] hover:bg-white"
                        >
                          Boutique
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bandeau d’accompagnement + note informative */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#DCE7D2] bg-[#EEF5E6] p-6 sm:flex-row sm:items-center sm:p-8 lg:col-span-8">
            <div className="max-w-lg">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F681B]">
                Besoin d’un conseil personnalisé ?
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#1C1917]">
                Posez vos questions en français ou en wolof
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#43593B]">
                Une recette de jus maison, un conseil de maturité ou une idée
                d’association ? Notre assistant vous répond à l’écrit ou à la
                voix.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenAssistant('fr', 'audio')}
              className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C4420E] px-6 text-sm font-semibold text-white shadow-[0_12px_24px_-8px_rgba(196,66,14,0.48)] whitespace-nowrap transition-all hover:-translate-y-0.5 hover:bg-[#A63509]"
            >
              <Headphones className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Assistant FR / WO</span>
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#E7E2D8] bg-white p-6 lg:col-span-4">
            <div>
              <h3 className="text-base font-bold text-[#1C1917]">
                Note d’information
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#57524C]">
                Les conseils présentés ici relèvent de la tradition culinaire et
                de la nutrition du quotidien. Ils ne remplacent pas un avis
                médical ni un suivi de santé personnalisé.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenShop}
              className="mt-4 inline-flex h-10 w-fit cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#2F681B] underline-offset-4 transition-colors hover:text-[#163414] hover:underline"
            >
              <span>Parcourir toute la boutique</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Modale Fiche complète */}
      {activeGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="conseil-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F250E]/60 p-4 backdrop-blur-[2px]"
          onClick={() => setActiveGuide(null)}
        >
          <div
            className="animate-sandika-modal relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#EAE3D5] bg-[#FCFBF8] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveGuide(null)}
              aria-label="Fermer la fiche conseil"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E5DEC9] bg-white text-[#44403C] transition-colors hover:border-[#163414] hover:text-[#1C1917]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              {activeProduct && (
                <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-[#F4F1EA] sm:w-44">
                  <ProductVisual product={activeProduct} />
                </div>
              )}
              <div className="pr-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F681B]">
                  {activeGuide.category} · {activeGuide.wolofLabel}
                </p>
                <h2
                  id="conseil-modal-title"
                  className="mt-1.5 font-serif text-2xl font-semibold leading-snug text-[#1C1917]"
                >
                  {activeGuide.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#57524C]">
                  {activeGuide.summary}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5 border-t border-[#EAE3D5] pt-5">
              <div>
                <h3 className="text-sm font-bold text-[#1C1917]">
                  Bienfaits &amp; atouts naturels
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-[#44403C]">
                  {activeGuide.keyBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F4A918]"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#DCE7D2] bg-[#EEF5E6] p-4">
                <h3 className="text-sm font-bold text-[#163414]">
                  Comment l’utiliser
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#43593B]">
                  {activeGuide.howToUse}
                </p>
                <ol className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#1C1917]">
                  {activeGuide.preparationSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-2">
                      <span className="font-bold tabular-nums text-[#2F681B]">
                        {i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#ECE6DA] bg-white p-3.5">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#2F681B]">
                    Moment idéal
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#44403C]">
                    {activeGuide.idealMoment}
                  </p>
                </div>
                <div className="rounded-xl border border-[#ECE6DA] bg-white p-3.5">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#2F681B]">
                    Association
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#44403C]">
                    {activeGuide.pairingTip}
                  </p>
                </div>
                <div className="rounded-xl border border-[#ECE6DA] bg-white p-3.5">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#2F681B]">
                    Conservation
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#44403C]">
                    {activeGuide.storageTip}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {activeProduct && (
                <button
                  type="button"
                  onClick={() => {
                    const prod = activeProduct;
                    setActiveGuide(null);
                    onOpenProduct(prod);
                  }}
                  className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-[#C4420E] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#A63509]"
                >
                  Commander ce produit
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setActiveGuide(null);
                  onOpenAssistant('fr', 'audio');
                }}
                className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#163414]/25 bg-white px-5 text-sm font-semibold text-[#163414] transition-colors hover:border-[#163414]"
              >
                <Headphones className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Poser une question</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
