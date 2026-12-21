import { useEffect, useState } from 'react';
import { Bookmark, Minus, Plus, X } from 'lucide-react';
import { CurrencyCode, Product } from '../types/shop';
import { formatPrice } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  currency: CurrencyCode;
  isSaved: boolean;
  onToggleWishlist: (productId: string) => void;
  onClose: () => void;
  onAddToCart: (productId: string, variantId: string, quantity: number) => void;
}

export function ProductModal({
  product,
  currency,
  isSaved,
  onToggleWishlist,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];
  const unitPriceXof = product.priceXof + (activeVariant?.priceDeltaXof ?? 0);
  const secondaryCurrency: CurrencyCode = currency === 'XOF' ? 'EUR' : 'XOF';

  const handleSubmit = () => {
    if (!activeVariant) return;
    onAddToCart(product.id, activeVariant.id, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="animate-sandika-modal relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-[#FCFBF8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la fiche fruit"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-white/95 text-[#1C1917] shadow-sm transition-colors hover:bg-[#163414] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Visuel botanique à gauche */}
          <div className="bg-[#F4F1EA] md:col-span-6">
            <div className="aspect-[4/3] h-full w-full md:aspect-auto md:min-h-[460px]">
              <ProductVisual product={product} />
            </div>
          </div>

          {/* Module d'achat contigu à droite */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#6B655D]">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.origin}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={`font-semibold ${
                    product.inStock === false
                      ? 'text-[#991B1B]'
                      : 'text-[#3D7A1C]'
                  }`}
                >
                  {product.inStock === false
                    ? 'Épuisé aujourd’hui'
                    : product.statusText}
                </span>
              </div>

              <h2
                id="pdp-title"
                className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1C1917]"
              >
                {product.name}
              </h2>
              <p className="mt-1 font-serif text-base italic text-[#6B655D]">
                Wolof : « {product.wolofName} »
              </p>

              <div className="mt-3 flex items-baseline gap-3">
                <p className="text-xl font-semibold tabular-nums text-[#1C1917]">
                  {formatPrice(unitPriceXof, currency)}
                </p>
                <p className="text-xs tabular-nums text-[#6B655D]">
                  (≈ {formatPrice(unitPriceXof, secondaryCurrency)})
                </p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#57524C]">
                {product.story}
              </p>

              {/* Sélecteur de format / poids */}
              <div className="mt-6 border-t border-[#E6E0D4] pt-5">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6B655D]">
                  Format :{' '}
                  <span className="text-[#1C1917]">
                    {activeVariant?.label} ({activeVariant?.weightLabel})
                  </span>
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {product.variants.map((variant) => {
                    const selected = variant.id === activeVariant?.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-xl border px-4 text-[13px] font-semibold transition-all ${
                          selected
                            ? 'border-[#163414] bg-[#163414] text-white shadow-xs'
                            : 'border-[#DDD6C7] bg-white text-[#1C1917] hover:border-[#163414]/50'
                        }`}
                      >
                        <span
                          className="h-3 w-3 shrink-0 rounded-full border border-black/15"
                          style={{ backgroundColor: variant.swatchHex }}
                          aria-hidden="true"
                        />
                        <span>{variant.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Détails récolte & emballage */}
              <dl className="mt-6 space-y-2 border-t border-[#E6E0D4] pt-4 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B655D]">Saisonnalité</dt>
                  <dd className="text-right font-medium text-[#1C1917]">
                    {product.harvestWindow}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B655D]">Préparation</dt>
                  <dd className="max-w-[240px] text-right font-medium text-[#1C1917]">
                    {product.packingDetails}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Quantité et bouton d'ajout */}
            <div className="mt-8 border-t border-[#E6E0D4] pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 items-center overflow-hidden rounded-xl border border-[#D8D2C5] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Diminuer la quantité"
                    className="flex h-full w-10 cursor-pointer items-center justify-center text-[#1C1917] transition-colors hover:bg-[#F4F1EA]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums text-[#1C1917]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Augmenter la quantité"
                    className="flex h-full w-10 cursor-pointer items-center justify-center text-[#1C1917] transition-colors hover:bg-[#F4F1EA]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={product.inStock === false}
                  onClick={handleSubmit}
                  className={`h-12 flex-1 rounded-xl px-6 text-sm font-semibold whitespace-nowrap transition-all ${
                    product.inStock === false
                      ? 'cursor-not-allowed bg-[#D8D2C5] text-[#6B655D]'
                      : 'cursor-pointer bg-[#C4420E] text-white shadow-[0_12px_24px_-10px_rgba(196,66,14,0.52)] hover:bg-[#A63509] active:scale-[0.98]'
                  }`}
                >
                  {product.inStock === false
                    ? 'Épuisé aujourd’hui'
                    : `Ajouter · ${formatPrice(unitPriceXof * quantity, currency)}`}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={
                    isSaved ? 'Retirer des favoris' : 'Enregistrer dans les favoris'
                  }
                  aria-pressed={isSaved}
                  className={`flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-colors ${
                    isSaved
                      ? 'border-[#163414] bg-[#EDF4E7] text-[#163414]'
                      : 'border-[#D8D2C5] bg-white text-[#1C1917] hover:border-[#163414]'
                  }`}
                >
                  <Bookmark
                    className="h-4 w-4"
                    fill={isSaved ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
