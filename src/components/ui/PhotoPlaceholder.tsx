import { useId } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import type { CategoryId, GenerationId, Photo } from '../../types/forum';

interface Props {
  hue: number;
  chassis: string;
  category?: CategoryId;
  generationId?: GenerationId;
  photo?: Photo;
  photoCount?: number;
  variant?: 'card' | 'hero' | 'banner' | 'thumb';
  className?: string;
}

/**
 * Intentional automotive placeholder art: a hue-tinted studio backdrop,
 * a technical grid, and a stylized Z coupe silhouette. Used whenever a
 * thread has no local photo, so no image can ever look broken.
 */
export function PhotoPlaceholder({ hue, chassis, category, generationId, photo, photoCount, variant = 'card' }: Props) {
  const uid = useId().replace(/:/g, '');
  const h = ((hue % 360) + 360) % 360;
  const classic = generationId === 's30' || generationId === 's130';

  if (photo?.src) {
    return (
      <div className="art">
        <img src={photo.src} alt={photo.alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
      </div>
    );
  }

  // Classic Z cars: long hood, fastback. Modern Z cars: shorter nose, higher tail.
  const body = classic
    ? 'M18 128 C22 112 40 106 62 104 L104 78 C118 66 150 60 184 62 C214 64 236 76 252 92 L292 104 C306 108 312 116 310 128 L304 136 L26 136 Z'
    : 'M16 128 C20 112 36 104 58 102 L96 80 C112 66 146 58 186 60 C222 62 246 74 262 92 L296 104 C308 108 314 116 312 128 L306 136 L24 136 Z';
  const glass = classic
    ? 'M112 80 C126 70 150 66 180 68 C204 70 222 78 236 92 L150 92 Z'
    : 'M104 82 C118 70 148 64 184 66 C212 68 232 78 246 92 L146 92 Z';

  return (
    <div
      className="art"
      role="img"
      aria-label={photo?.alt ?? chassis + ' illustration'}
      style={{
        background: `radial-gradient(120% 90% at 78% 10%, hsl(${h} 55% 38% / 0.85), transparent 60%),
          radial-gradient(90% 80% at 10% 100%, hsl(${(h + 30) % 360} 45% 22% / 0.9), transparent 65%),
          linear-gradient(160deg, hsl(${h} 22% 17%), hsl(${(h + 12) % 360} 26% 9%))`,
      }}
    >
      <svg viewBox="0 0 328 170" preserveAspectRatio={variant === 'banner' ? 'xMidYMid meet' : 'xMidYMid slice'} aria-hidden="true">
        <defs>
          <pattern id={'grid-' + uid} width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M16 0H0V16" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          </pattern>
          <linearGradient id={'paint-' + uid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={`hsl(${h} 70% 62%)`} />
            <stop offset="1" stopColor={`hsl(${h} 65% 34%)`} />
          </linearGradient>
          <linearGradient id={'floor-' + uid} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="rgba(255,255,255,0)" />
            <stop offset="0.5" stopColor="rgba(255,255,255,0.28)" />
            <stop offset="1" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>
        <rect width="328" height="170" fill={`url(#grid-${uid})`} />
        {variant === 'hero' ? (
          <text
            x="312"
            y="58"
            textAnchor="end"
            fontFamily="'JetBrains Mono', monospace"
            fontWeight="700"
            fontSize="56"
            fill="rgba(255,255,255,0.08)"
            letterSpacing="-2"
          >
            {chassis}
          </text>
        ) : null}
        {variant === 'banner' ? (
          <text
            x="312"
            y="62"
            textAnchor="end"
            fontFamily="'JetBrains Mono', monospace"
            fontWeight="700"
            fontSize="44"
            fill="rgba(255,255,255,0.07)"
            letterSpacing="-2"
          >
            {chassis}
          </text>
        ) : null}
        <g
          transform={
            variant === 'hero'
              ? 'translate(24 4) scale(0.84)'
              : variant === 'thumb'
                ? 'translate(-40 -36) scale(1.3)'
                : 'translate(0 0)'
          }
        >
          <ellipse cx="164" cy="140" rx="150" ry="7" fill="rgba(0,0,0,0.35)" />
          <path d={body} fill={`url(#paint-${uid})`} stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
          <path d={glass} fill="rgba(10,12,16,0.72)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <path d="M30 118 L300 118" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
          {!classic ? <path d="M262 92 L292 86 L296 92" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2" /> : null}
          <path d="M20 124 L34 122" stroke="#ff3b30" strokeWidth="3" strokeLinecap="round" />
          <path d="M300 112 L310 114" stroke="rgba(255,255,255,0.8)" strokeWidth="3" strokeLinecap="round" />
          <circle cx="86" cy="134" r="17" fill="#0b0c0f" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          <circle cx="86" cy="134" r="8" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
          <circle cx="246" cy="134" r="17" fill="#0b0c0f" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          <circle cx="246" cy="134" r="8" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
        </g>
        <path d="M0 150 H328" stroke={`url(#floor-${uid})`} strokeWidth="1" />
      </svg>
      {variant !== 'thumb' && variant !== 'banner' ? <span className="art-label">{chassis}</span> : null}
      {photoCount && photoCount > 1 ? (
        <span className="art-count">
          <ImageIcon size={11} aria-hidden="true" />
          {photoCount}
        </span>
      ) : null}
      {category ? null : null}
    </div>
  );
}
