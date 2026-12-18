import { useState } from 'react';
import { SANDIKA_LOGO_PATH } from '../data/products';
import { Product } from '../types/shop';

interface ProductVisualProps {
  product: Product;
  className?: string;
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (!product.imageSrc || hasError) {
    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center bg-[#F4F1EA] p-6 text-center select-none ${className}`}
      >
        <img
          src={SANDIKA_LOGO_PATH}
          alt="SANDIKA délices"
          className="mb-2 h-8 w-auto object-contain"
        />
        <p className="font-serif text-base font-medium text-[#1C1917]">
          {product.name}
        </p>
        <p className="mt-1 text-xs text-[#6B655D]">{product.origin}</p>
      </div>
    );
  }

  if (product.id === 'madd-casamance') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_38%,#FFF8EC_0%,#F6E4C8_68%,#EAD2AE_100%)]">
        {/* Ombre douce posée sous les fruits pour ancrer le Madd dans le décor crème */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[18%] left-1/2 h-[14%] w-[62%] -translate-x-1/2 rounded-full bg-[#6E4917]/18 blur-md"
        />
        <img
          src={product.imageSrc}
          alt={product.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`relative z-10 h-full w-full object-cover mix-blend-multiply ${className}`}
        />
      </div>
    );
  }

  return (
    <img
      src={product.imageSrc}
      alt={product.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
