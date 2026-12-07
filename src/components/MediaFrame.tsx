import { useState } from 'react';
import type { PlateMotif } from '../types/phuyen';

interface MediaFrameProps {
  src?: string;
  alt: string;
  title: string;
  subtitle?: string;
  code?: string;
  motif: PlateMotif;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

function MotifArtwork({ motif }: { motif: PlateMotif }) {
  switch (motif) {
    case 'basalt':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full opacity-55" aria-hidden="true">
          <g fill="none" stroke="#0F3D5E" strokeWidth="1">
            {[0, 1, 2, 3, 4, 5, 6].map((col) => {
              const x = 44 + col * 36;
              const top = 46 + ((col * 19) % 44);
              return (
                <g key={col}>
                  <polygon points={`${x},${top} ${x + 16},${top - 9} ${x + 32},${top} ${x + 16},${top + 9}`} fill="#0F3D5E" fillOpacity="0.06" />
                  <line x1={x} y1={top} x2={x} y2={176} />
                  <line x1={x + 16} y1={top + 9} x2={x + 16} y2={176} />
                  <line x1={x + 32} y1={top} x2={x + 32} y2={176} />
                </g>
              );
            })}
            <path d="M20 176 Q100 168 160 176 T300 176" strokeOpacity="0.45" />
          </g>
        </svg>
      );
    case 'tower':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full opacity-55" aria-hidden="true">
          <g fill="none" stroke="#0F3D5E" strokeWidth="1">
            <line x1="60" y1="168" x2="260" y2="168" />
            <rect x="122" y="114" width="76" height="54" fill="#0F3D5E" fillOpacity="0.04" />
            <rect x="132" y="88" width="56" height="26" fill="#0F3D5E" fillOpacity="0.05" />
            <rect x="142" y="66" width="36" height="22" fill="#0F3D5E" fillOpacity="0.06" />
            <polygon points="150,66 160,38 170,66" fill="#0F3D5E" fillOpacity="0.08" />
            <path d="M148 168 L148 138 Q160 124 172 138 L172 168" />
            <line x1="160" y1="24" x2="160" y2="38" strokeDasharray="2 2" />
            <circle cx="242" cy="56" r="18" strokeOpacity="0.35" />
          </g>
        </svg>
      );
    case 'heritage':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full opacity-55" aria-hidden="true">
          <g fill="none" stroke="#0F3D5E" strokeWidth="1">
            <line x1="48" y1="146" x2="272" y2="146" />
            <line x1="62" y1="158" x2="258" y2="158" strokeOpacity="0.5" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const x = 66 + i * 25;
              const h = 84 - i * 6;
              return (
                <rect
                  key={i}
                  x={x}
                  y={146 - h}
                  width="15"
                  height={h}
                  rx="1"
                  fill="#0F3D5E"
                  fillOpacity={0.04 + i * 0.008}
                />
              );
            })}
            <path d="M48 44 Q160 22 272 44" strokeDasharray="3 4" strokeOpacity="0.4" />
          </g>
        </svg>
      );
    case 'highland':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full opacity-55" aria-hidden="true">
          <g fill="none" stroke="#0F3D5E" strokeWidth="1">
            {[0, 1, 2, 3, 4].map((layer) => {
              const y = 78 + layer * 20;
              return (
                <path
                  key={layer}
                  d={`M16 ${y + 20} C78 ${y - 22}, 136 ${y + 18}, 196 ${y - 12} C238 ${y - 32}, 276 ${y + 4}, 304 ${y + 12}`}
                  strokeOpacity={0.3 + layer * 0.14}
                />
              );
            })}
            <circle cx="96" cy="54" r="14" strokeOpacity="0.3" />
          </g>
        </svg>
      );
    case 'lagoon':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full opacity-55" aria-hidden="true">
          <g fill="none" stroke="#0F3D5E" strokeWidth="1">
            <ellipse cx="160" cy="116" rx="112" ry="44" fill="#0F3D5E" fillOpacity="0.04" />
            <ellipse cx="160" cy="116" rx="78" ry="26" strokeDasharray="4 4" strokeOpacity="0.5" />
            <ellipse cx="160" cy="116" rx="40" ry="12" strokeOpacity="0.35" />
            <path d="M36 62 Q112 36 178 58 T286 52" strokeOpacity="0.45" />
          </g>
        </svg>
      );
    case 'culinary':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full opacity-55" aria-hidden="true">
          <g fill="none" stroke="#0F3D5E" strokeWidth="1">
            <circle cx="160" cy="104" r="54" fill="#0F3D5E" fillOpacity="0.04" />
            <circle cx="160" cy="104" r="38" strokeOpacity="0.55" />
            <circle cx="160" cy="104" r="18" strokeDasharray="2 3" strokeOpacity="0.45" />
            <line x1="72" y1="104" x2="96" y2="104" strokeOpacity="0.45" />
            <line x1="224" y1="104" x2="248" y2="104" strokeOpacity="0.45" />
            <line x1="160" y1="30" x2="160" y2="42" strokeOpacity="0.45" />
          </g>
        </svg>
      );
    case 'maritime':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full opacity-55" aria-hidden="true">
          <g fill="none" stroke="#0F3D5E" strokeWidth="1">
            <circle cx="160" cy="96" r="56" strokeDasharray="2 4" strokeOpacity="0.4" />
            <line x1="160" y1="28" x2="160" y2="164" strokeOpacity="0.35" />
            <line x1="92" y1="96" x2="228" y2="96" strokeOpacity="0.35" />
            <polygon points="160,52 168,96 160,140 152,96" fill="#0F3D5E" fillOpacity="0.09" />
            <path d="M24 152 Q68 142 112 152 T200 152 T296 152" />
            <path d="M24 166 Q68 156 112 166 T200 166 T296 166" strokeOpacity="0.5" />
          </g>
        </svg>
      );
    case 'coast':
    default:
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full opacity-55" aria-hidden="true">
          <g fill="none" stroke="#0F3D5E" strokeWidth="1">
            <path d="M20 124 Q90 66 158 112 T300 94" fill="#0F3D5E" fillOpacity="0.04" />
            <path d="M20 140 Q76 128 132 140 T244 140 T300 134" />
            <path d="M20 154 Q76 144 132 154 T244 154 T300 149" strokeOpacity="0.6" />
            <path d="M20 168 Q76 160 132 168 T244 168 T300 164" strokeOpacity="0.35" />
            <circle cx="236" cy="54" r="16" strokeOpacity="0.4" />
          </g>
        </svg>
      );
  }
}

export function MediaFrame({
  src,
  alt,
  title,
  subtitle,
  code,
  motif,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <div className={`relative overflow-hidden bg-[#EDF1F5] ${aspectClass} ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex flex-col justify-between overflow-hidden bg-[#F2F5F8] border-b border-[#DFE4EA] p-5 ${aspectClass} ${className}`}
    >
      <div className="pointer-events-none absolute inset-0">
        <MotifArtwork motif={motif} />
      </div>
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tabular-nums text-[#525C68]">
        <span>{code ?? 'Hồ sơ tư liệu'}</span>
        <span>Phú Yên</span>
      </div>
      <div className="relative z-10 mt-auto pt-4">
        <p className="font-serif text-lg font-medium leading-snug text-[#11161D] line-clamp-2">
          {title}
        </p>
        {subtitle && (
          <p className="mt-0.5 text-xs text-[#525C68] truncate">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
