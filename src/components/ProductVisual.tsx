import {useState} from 'react';
import {Bike as BikeIcon} from 'lucide-react';
import type {AccessoryKind} from '../types/bike';

interface ProductVisualProps {
  src?: string;
  alt: string;
  accessoryKind?: AccessoryKind;
  colorHex?: string;
  imageFilter?: string;
  imagePosition?: string;
  imageScale?: string;
  className?: string;
}

function AccessoryIllustration({kind, colorHex}: {kind: AccessoryKind; colorHex?: string}) {
  const fillPrimary = colorHex || '#272B32';
  const isLight =
    fillPrimary.toLowerCase() === '#eceef2' ||
    fillPrimary.toLowerCase() === '#e8e8e6' ||
    fillPrimary.toLowerCase() === '#ffffff' ||
    fillPrimary.toLowerCase() === '#9ea4ae';
  const strokeMain = isLight ? '#3B4049' : '#16181C';
  const ventFill = isLight ? '#CBD0D8' : '#171A1F';

  if (kind === 'helmet') {
    return (
      <svg
        viewBox="0 0 360 270"
        className="h-full w-full p-8 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <ellipse cx="180" cy="212" rx="108" ry="11" fill="#D8DBE2" />
        {/* Straps */}
        <path
          d="M116 154 L148 205 M204 156 L176 205 M148 205 L176 205"
          stroke="#2E323A"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <rect x="155" y="198" width="16" height="10" rx="2" fill="#C8401E" />
        {/* Helmet outer shell */}
        <path
          d="M72 148 C72 86, 126 56, 190 58 C248 60, 288 92, 294 140 C295 148, 288 156, 278 158 L92 162 C78 162, 72 156, 72 148 Z"
          fill={fillPrimary}
          stroke={strokeMain}
          strokeWidth="2.5"
        />
        {/* Sculpted visor lip */}
        <path d="M242 142 L298 136 L296 146 L236 154 Z" fill="#C8401E" />
        {/* Aerodynamic vents */}
        <path d="M118 96 Q146 76 184 74 L172 98 Q138 100 116 114 Z" fill={ventFill} />
        <path d="M198 76 Q230 80 256 102 L238 114 Q216 98 190 96 Z" fill={ventFill} />
        <path d="M98 126 Q128 112 168 114 L160 130 Q126 128 96 138 Z" fill={ventFill} />
        <path d="M186 116 Q220 118 250 128 L240 138 Q214 132 182 130 Z" fill={ventFill} />
        {/* Inner fit dial */}
        <path d="M84 156 L124 156 L112 170 L88 168 Z" fill="#1F2329" />
        <circle cx="88" cy="166" r="6" fill="#555B68" />
      </svg>
    );
  }

  if (kind === 'light') {
    return (
      <svg
        viewBox="0 0 360 270"
        className="h-full w-full p-8 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <ellipse cx="180" cy="208" rx="110" ry="10" fill="#D8DBE2" />
        {/* Subtle beam glow */}
        <polygon points="244,104 334,76 334,158 244,132" fill="#FDE8DC" opacity="0.7" />
        {/* Headlight CNC barrel */}
        <rect
          x="96"
          y="92"
          width="148"
          height="52"
          rx="12"
          fill={fillPrimary}
          stroke={strokeMain}
          strokeWidth="2.5"
        />
        {/* Cooling fins */}
        {[122, 134, 146, 158, 170].map((x) => (
          <line key={x} x1={x} y1="98" x2={x} y2="112" stroke="#5E6470" strokeWidth="2.5" />
        ))}
        {/* Lens bevel & optic */}
        <rect x="234" y="96" width="14" height="44" rx="4" fill="#3A3F48" />
        <rect x="242" y="103" width="6" height="30" rx="2" fill="#FFF7EB" />
        {/* Power button */}
        <rect x="192" y="88" width="22" height="6" rx="3" fill="#C8401E" />
        {/* Handlebar strap */}
        <rect x="148" y="144" width="38" height="16" rx="4" fill="#1E2127" />
        <circle cx="167" cy="176" r="20" fill="none" stroke="#2D323A" strokeWidth="8" />
        {/* Compact Rear Light */}
        <rect
          x="64"
          y="160"
          width="48"
          height="28"
          rx="8"
          fill={fillPrimary}
          stroke={strokeMain}
          strokeWidth="2"
        />
        <rect x="70" y="166" width="14" height="16" rx="4" fill="#C8401E" />
      </svg>
    );
  }

  // lock
  return (
    <svg
      viewBox="0 0 360 270"
      className="h-full w-full p-8 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      aria-hidden="true"
    >
      <ellipse cx="180" cy="222" rx="88" ry="10" fill="#D8DBE2" />
      {/* Hardened Steel U-Shackle */}
      <path
        d="M126 164 V92 A54 54 0 0 1 234 92 V164"
        fill="none"
        stroke={fillPrimary}
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M126 164 V92 A54 54 0 0 1 234 92 V164"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeOpacity="0.18"
        strokeLinecap="round"
      />
      {/* Crossbar body */}
      <rect
        x="96"
        y="156"
        width="168"
        height="46"
        rx="12"
        fill="#1E2228"
        stroke="#111317"
        strokeWidth="2"
      />
      {/* Accent collar rings */}
      <rect x="115" y="152" width="22" height="5" rx="2" fill="#C8401E" />
      <rect x="223" y="152" width="22" height="5" rx="2" fill="#C8401E" />
      {/* Keyway cylinder */}
      <circle cx="180" cy="179" r="11" fill="#323740" stroke="#5A606D" strokeWidth="1.5" />
      <rect x="178" y="173" width="4" height="12" rx="1" fill="#141518" />
    </svg>
  );
}

export function ProductVisual({
  src,
  alt,
  accessoryKind,
  colorHex,
  imageFilter,
  imagePosition = '50% 56%',
  imageScale = '',
  className = '',
}: ProductVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (accessoryKind) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-studio ${className}`}>
        <AccessoryIllustration kind={accessoryKind} colorHex={colorHex} />
      </div>
    );
  }

  if (!src || hasError) {
    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center gap-2 bg-studio px-4 text-center text-ink-muted ${className}`}
      >
        <BikeIcon className="h-10 w-10 stroke-[1.5] text-ink-muted/70" />
        <span className="max-w-[180px] text-xs font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-studio ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        style={{
          objectPosition: imagePosition,
          filter: imageFilter,
        }}
        className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04] ${imageScale}`}
      />
    </div>
  );
}
