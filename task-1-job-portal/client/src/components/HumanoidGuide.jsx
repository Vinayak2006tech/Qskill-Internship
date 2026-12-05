/**
 * Minimal line-art humanoid guide character.
 * Variants:
 * - "wave": friendly greeting on Home
 * - "point": gesturing toward search or action
 * - "shrug": gentle shrug for empty states
 */
export default function HumanoidGuide({ variant = 'wave', size = 148, className = '' }) {
  const stroke = '#2B2A27';
  const accent = '#B8563A';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`humanoid-float ${className}`}
    >
      {/* Soft organic backdrop circle */}
      <circle cx="80" cy="84" r="60" fill="#F3EFE8" />

      {/* Ground shadow line */}
      <line
        x1="48"
        y1="142"
        x2="112"
        y2="142"
        stroke="#CFC7BA"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Legs */}
      <path
        d="M70 112 L66 140"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M90 112 L94 140"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Torso (simple rounded tunic) */}
      <path
        d="M62 76 C62 70, 98 70, 98 76 L101 110 C101 113, 98 115, 95 115 L65 115 C62 115, 59 113, 59 110 Z"
        fill="#FFFFFF"
        stroke={stroke}
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Subtle terracotta pocket/badge */}
      <circle cx="88" cy="90" r="3.5" fill={accent} />

      {/* Head */}
      <g transform={variant === 'shrug' ? 'rotate(-5 80 48)' : undefined}>
        <circle
          cx="80"
          cy="48"
          r="17"
          fill="#FFFFFF"
          stroke={stroke}
          strokeWidth="3"
        />
        {/* Eyes */}
        <circle cx="74" cy="46" r="1.8" fill={stroke} />
        <circle cx="86" cy="46" r="1.8" fill={stroke} />
        {/* Expression */}
        {variant === 'shrug' ? (
          <path
            d="M75 54 Q80 52 85 54"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M74 53 Q80 58 86 53"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        )}
      </g>

      {/* Arms by variant */}
      {variant === 'wave' && (
        <>
          {/* Left arm resting */}
          <path
            d="M61 80 C50 86, 48 98, 52 106"
            stroke={stroke}
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Right arm waving */}
          <g className="humanoid-wave-arm">
            <path
              d="M99 80 C112 72, 120 58, 122 46"
              stroke={stroke}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="122" cy="44" r="3" fill={accent} />
            <path
              d="M129 40 Q133 44 130 50"
              stroke={accent}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </>
      )}

      {variant === 'point' && (
        <>
          {/* Left arm pointing left toward search */}
          <path
            d="M61 80 C48 80, 36 82, 26 82"
            stroke={stroke}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="24" cy="82" r="3" fill={accent} />
          {/* Right arm relaxed */}
          <path
            d="M99 80 C108 88, 110 98, 106 106"
            stroke={stroke}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}

      {variant === 'shrug' && (
        <>
          {/* Both arms raised in a friendly shrug */}
          <path
            d="M61 80 C50 78, 42 70, 38 62"
            stroke={stroke}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M34 62 L42 60"
            stroke={accent}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M99 80 C110 78, 118 70, 122 62"
            stroke={stroke}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M118 60 L126 62"
            stroke={accent}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}
