interface BotanicalDecorProps {
  variant?: 'hero' | 'footer' | 'light';
}

/**
 * Ornements botaniques et lignes géométriques fines inspirés du terroir sénégalais.
 * Strictement décoratifs, en vectoriel net (Retina/4K), sans texte ni surcharge visuelle.
 */
export function BotanicalDecor({ variant = 'hero' }: BotanicalDecorProps) {
  if (variant === 'hero') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Halo lumineux doré centré derrière le panier */}
        <div
          className="absolute top-1/2 right-[-6%] h-[580px] w-[580px] -translate-y-1/2 rounded-full opacity-90 lg:right-[2%]"
          style={{
            background:
              'radial-gradient(circle, rgba(244,169,24,0.20) 0%, rgba(244,169,24,0.06) 42%, transparent 70%)',
          }}
        />

        {/* Arche architecturale subtile en filigrane doré */}
        <svg
          viewBox="0 0 1440 720"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >
          {/* Courbe organique diagonale */}
          <path
            d="M-60 660C280 560 520 260 980 180C1190 143 1360 175 1500 220"
            stroke="rgba(244,169,24,0.12)"
            strokeWidth="1.2"
          />
          <path
            d="M-40 700C340 600 560 310 1020 230C1230 193 1390 218 1520 260"
            stroke="rgba(215,236,196,0.09)"
            strokeWidth="1"
          />

          {/* Feuille de manguier stylisée — coin supérieur gauche */}
          <g transform="translate(-40, -30) rotate(-14)" opacity="0.14">
            <path
              d="M40 20C140 25 235 90 275 195C165 200 72 135 40 20Z"
              fill="#4B9324"
            />
            <path
              d="M40 20C132 95 205 148 275 195"
              stroke="#E7F3DC"
              strokeWidth="1.5"
            />
            <path
              d="M110 70C140 65 168 72 188 86M152 104C185 100 214 108 232 122M88 55C85 88 94 116 112 136M132 90C128 122 140 150 162 168"
              stroke="#E7F3DC"
              strokeWidth="0.9"
            />
          </g>

          {/* Rameau tropical — bord droit supérieur */}
          <g transform="translate(1210, -28) rotate(12)" opacity="0.13">
            <path
              d="M200 0C160 110 115 210 20 280"
              stroke="#DCEBC6"
              strokeWidth="1.6"
            />
            <path
              d="M162 82C110 56 62 66 28 100C78 122 126 114 162 82Z"
              fill="#F4A918"
            />
            <path
              d="M128 148C178 134 222 152 248 192C196 206 154 188 128 148Z"
              fill="#4B9324"
            />
            <path
              d="M92 204C42 182 -4 196 -34 234C18 252 64 240 92 204Z"
              fill="#4B9324"
            />
          </g>

          {/* Silhouette de feuille — coin inférieur gauche */}
          <g transform="translate(-10, 520) rotate(22)" opacity="0.11">
            <path
              d="M0 90C80 18 190 8 280 48C196 122 86 134 0 90Z"
              fill="#92C567"
            />
            <path
              d="M0 90C96 68 188 54 280 48"
              stroke="#0F260F"
              strokeWidth="1.4"
            />
          </g>

          {/* Petits accents géométriques circulaires */}
          <circle
            cx="1090"
            cy="356"
            r="268"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle
            cx="1090"
            cy="356"
            r="320"
            stroke="rgba(244,169,24,0.08)"
            strokeWidth="1"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 420"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >
          <path
            d="M-40 340C320 220 680 390 1080 280C1250 232 1380 245 1480 270"
            stroke="rgba(244,169,24,0.09)"
            strokeWidth="1.1"
          />
          <g transform="translate(1220, 220) rotate(-18)" opacity="0.09">
            <path
              d="M0 130C90 36 210 10 310 52C220 148 100 174 0 130Z"
              fill="#6AB042"
            />
            <path
              d="M0 130C110 102 212 76 310 52"
              stroke="#E7F3DC"
              strokeWidth="1.4"
            />
          </g>
          <g transform="translate(-50, 200) rotate(14)" opacity="0.08">
            <path
              d="M0 80C82 14 185 10 250 56C174 118 76 122 0 80Z"
              fill="#F4A918"
            />
          </g>
        </svg>
      </div>
    );
  }

  // Variant 'light' pour les sections claires (Offrir Diaspora, Marché, Pages)
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        {/* Rubans courbes organiques en filigrane */}
        <path
          d="M-80 120C280 20 640 240 1080 140C1260 98 1390 128 1520 164"
          stroke="rgba(47,104,27,0.11)"
          strokeWidth="1.35"
        />
        <path
          d="M-60 490C340 410 720 560 1120 460C1290 418 1400 442 1520 475"
          stroke="rgba(196,66,14,0.08)"
          strokeWidth="1.15"
        />

        {/* Feuilles délicates côté gauche */}
        <g transform="translate(-38, 42) rotate(16)" opacity="0.11">
          <path
            d="M0 72C68 12 162 12 224 54C156 112 66 114 0 72Z"
            fill="#2F681B"
          />
          <path
            d="M0 72C76 62 150 56 224 54"
            stroke="#FCFBF8"
            strokeWidth="1.4"
          />
        </g>

        {/* Rameau discret coin supérieur droit */}
        <g transform="translate(1250, -18) rotate(14)" opacity="0.095">
          <path
            d="M170 0C132 82 94 150 18 202"
            stroke="#2F681B"
            strokeWidth="1.4"
          />
          <path
            d="M132 58C90 36 52 44 26 70C66 88 104 82 132 58Z"
            fill="#D48E0D"
          />
          <path
            d="M104 108C144 96 180 110 200 142C158 154 124 140 104 108Z"
            fill="#2F681B"
          />
        </g>

        {/* Feuilles délicates côté droit bas */}
        <g transform="translate(1265, 360) rotate(-22)" opacity="0.10">
          <path
            d="M0 84C82 14 190 12 260 58C184 126 78 128 0 84Z"
            fill="#D48E0D"
          />
          <path
            d="M0 84C90 70 176 62 260 58"
            stroke="#FCFBF8"
            strokeWidth="1.4"
          />
        </g>
      </svg>
    </div>
  );
}
