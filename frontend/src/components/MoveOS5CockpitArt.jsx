/**
 * High-craft MoveOS5 Stellar Blue handlebar cowl & white 7-inch Bharat Mood ("52") cockpit artwork
 * styled after the official frosted showcase card.
 */
export default function MoveOS5CockpitArt() {
  const outerRingAngles = Array.from({ length: 14 }, (_, idx) => -126 + idx * 19.4);
  const innerRingAngles = Array.from({ length: 11 }, (_, idx) => -112 + idx * 22.4);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative flex h-full w-full items-end justify-center overflow-hidden"
    >
      <svg
        viewBox="0 0 420 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-[104%] max-w-none translate-y-1 transition-transform duration-1000 ease-editorial group-hover:scale-[1.03]"
      >
        <defs>
          {/* Metallic Stellar Blue Body Shading */}
          <linearGradient id="cowlBlueBase" x1="90" y1="22" x2="360" y2="215" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A9D5F7" />
            <stop offset="20%" stopColor="#D7EEFE" />
            <stop offset="48%" stopColor="#89BFE9" />
            <stop offset="80%" stopColor="#4C8BC3" />
            <stop offset="100%" stopColor="#2B6092" />
          </linearGradient>

          <linearGradient id="cowlBrowRim" x1="120" y1="20" x2="330" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#DCF0FF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7DB7E6" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="leftCheekGrad" x1="35" y1="115" x2="120" y2="215" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C9E7FC" />
            <stop offset="45%" stopColor="#7EB7E4" />
            <stop offset="100%" stopColor="#3B72A6" />
          </linearGradient>

          <linearGradient id="visorHood" x1="88" y1="12" x2="290" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D2229" />
            <stop offset="52%" stopColor="#38404B" />
            <stop offset="100%" stopColor="#171A1F" />
          </linearGradient>

          <linearGradient id="bezelFrame" x1="130" y1="62" x2="395" y2="215" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#383E47" />
            <stop offset="50%" stopColor="#23282E" />
            <stop offset="100%" stopColor="#13161A" />
          </linearGradient>

          <linearGradient id="lcdGlow" x1="135" y1="75" x2="380" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F8FBFE" />
            <stop offset="55%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EAF2FA" />
          </linearGradient>

          <linearGradient id="lcdGlassSheen" x1="0" y1="-60" x2="110" y2="35" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="featherAqua" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#0284C7" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#1E40AF" stopOpacity="0.6" />
          </radialGradient>

          <radialGradient id="dialOrbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="78%" stopColor="#F8FBFF" />
            <stop offset="100%" stopColor="#D6E8F8" stopOpacity="0.85" />
          </radialGradient>

          <filter id="cowlShadow" x="-10%" y="-10%" width="120%" height="125%">
            <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#0F172A" floodOpacity="0.18" />
          </filter>
        </defs>

        {/* Subtle matte left mirror stalk emerging naturally above left handlebar */}
        <path d="M22 108 L40 165 L54 159 L34 99 Z" fill="#1D2228" />
        <rect x="2" y="164" width="48" height="58" rx="14" fill="#171A1F" />

        {/* Matte Charcoal Visor Rim Crest Behind Painted Blue Cowl */}
        <path
          d="M84 128 C108 38 194 14 294 20 C352 24 388 46 410 72 L396 90 C350 54 288 35 218 39 C152 43 114 84 96 138 Z"
          fill="url(#visorHood)"
        />

        {/* Lower Matte Neck Recess */}
        <path d="M56 198 L138 190 L144 226 L44 226 Z" fill="#181C22" />

        {/* Sculpted Stellar Blue Handlebar Cowl */}
        <g filter="url(#cowlShadow)">
          <path
            d="M44 176 C64 122 86 84 122 58 C170 24 240 18 316 26 C370 32 405 52 426 84 L426 226 L68 226 C52 208 38 192 44 176 Z"
            fill="url(#cowlBlueBase)"
          />
        </g>

        {/* Sculpted Left Handlebar Wing & Specular Sheen */}
        <path
          d="M36 178 C54 140 80 128 106 138 C124 145 134 178 142 226 L62 226 C46 208 28 192 36 178 Z"
          fill="url(#leftCheekGrad)"
        />
        <path
          d="M48 170 C68 144 90 140 104 150 C90 148 70 158 56 188 Z"
          fill="#E8F6FF"
          opacity="0.78"
        />

        {/* Upper Crest Glossy Specular Highlight Ribbon */}
        <path
          d="M122 62 C170 28 242 22 316 30 C358 35 392 50 414 72 C376 54 330 43 276 44 C210 45 162 63 128 96 Z"
          fill="url(#cowlBrowRim)"
        />

        {/* Inner Tilted Matte Charcoal Touchscreen Bezel */}
        <g transform="translate(264, 148) rotate(-6)">
          {/* Raised Blue Molded Rim around Bezel */}
          <rect x="-131" y="-76" width="262" height="156" rx="16" fill="#4A83BA" opacity="0.45" />
          <rect x="-128" y="-73" width="256" height="150" rx="14" fill="url(#bezelFrame)" />

          {/* Glowing White 7" Touch Display Surface */}
          <rect x="-114" y="-56" width="228" height="122" rx="7" fill="url(#lcdGlow)" />

          {/* Tiny White OLA Badge Centered Top Inside Bezel */}
          <text
            x="0"
            y="-61"
            textAnchor="middle"
            fill="#E2E8F0"
            fontSize="7"
            fontWeight="700"
            letterSpacing="1.6"
            fontFamily="Inter, system-ui, sans-serif"
          >
            OLA
          </text>

          {/* Left Mini Widget on Screen */}
          <g transform="translate(-83, 6)">
            <rect x="-22" y="-20" width="44" height="40" rx="5.5" fill="#F1F6FB" stroke="#DCE8F4" strokeWidth="0.9" />
            <rect x="-14" y="-12" width="14" height="14" rx="3.5" fill="#60A5FA" opacity="0.75" />
            <circle cx="-7" cy="-5" r="3.5" fill="#1E40AF" opacity="0.55" />
            <rect x="-14" y="6" width="28" height="3" rx="1.5" fill="#94A3B8" opacity="0.55" />
            <rect x="-14" y="11.5" width="18" height="2.5" rx="1.25" fill="#CBD5E1" />
          </g>

          {/* Right Mini Telemetry Widget */}
          <g transform="translate(83, 6)">
            <rect x="-22" y="-20" width="44" height="40" rx="5.5" fill="#F1F6FB" stroke="#DCE8F4" strokeWidth="0.9" />
            <text
              x="0"
              y="-2"
              textAnchor="middle"
              fill="#334155"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="Inter, system-ui, sans-serif"
            >
              23
            </text>
            <text
              x="0"
              y="7.5"
              textAnchor="middle"
              fill="#64748B"
              fontSize="5"
              fontWeight="600"
              fontFamily="Inter, system-ui, sans-serif"
            >
              km trip
            </text>
            <rect x="-12" y="11.5" width="24" height="2.5" rx="1.25" fill="#93C5FD" />
          </g>

          {/* Central Delicate Luminous Bharat Mood Peacock Dial */}
          <g transform="translate(0, 6)">
            {outerRingAngles.map((angle, i) => (
              <g key={`p-o-${i}`} transform={`rotate(${angle}) translate(0, -34)`}>
                <path
                  d="M0 4 C-3.2 -1 -3.8 -8 0 -13 C3.8 -8 3.2 -1 0 4 Z"
                  fill="url(#featherAqua)"
                  opacity="0.72"
                />
                <circle cx="0" cy="-7" r="1.5" fill="#0F766E" opacity="0.55" />
                <circle cx="0" cy="-7" r="0.7" fill="#E0F2FE" opacity="0.9" />
              </g>
            ))}
            {innerRingAngles.map((angle, i) => (
              <g key={`p-in-${i}`} transform={`rotate(${angle}) translate(0, -24)`}>
                <path
                  d="M0 3 C-2.4 -1 -2.8 -6 0 -9.5 C2.8 -6 2.4 -1 0 3 Z"
                  fill="#38BDF8"
                  opacity="0.52"
                />
                <circle cx="0" cy="-5" r="1" fill="#0369A1" opacity="0.45" />
              </g>
            ))}

            {/* Glowing Center Speedometer Disc */}
            <circle cx="0" cy="0" r="22.5" fill="url(#dialOrbGlow)" stroke="#E2EFFB" strokeWidth="1" />

            <text
              x="0"
              y="6.5"
              textAnchor="middle"
              fill="#1E3A8A"
              fontSize="21.5"
              fontWeight="700"
              letterSpacing="-0.8"
              fontFamily="Inter, system-ui, sans-serif"
            >
              52
            </text>
            <text
              x="0"
              y="14"
              textAnchor="middle"
              fill="#64748B"
              fontSize="5"
              fontWeight="600"
              fontFamily="Inter, system-ui, sans-serif"
            >
              km/h
            </text>
          </g>

          {/* Subtle Diagonal Glass Reflection Sheen */}
          <path d="M-114 -56 L22 -56 L-44 66 L-114 66 Z" fill="url(#lcdGlassSheen)" />
        </g>
      </svg>
    </div>
  );
}
