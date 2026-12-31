export function HeroIllustration({ variant = 'banner' }) {
  return (
    <div className={`hero-illus hero-illus-${variant}`} aria-hidden="true">
      <svg
        viewBox="0 0 400 170"
        preserveAspectRatio="xMidYMid slice"
        className="hero-illus-svg"
        role="img"
      >
        <rect width="400" height="170" fill="#DDEBF7" />
        <circle cx="332" cy="46" r="24" fill="#F4B238" />
        <path d="M0 112 Q120 74 240 106 Q320 124 400 96 L400 170 L0 170 Z" fill="#82BA74" />
        <path d="M0 132 Q140 100 280 126 Q340 136 400 118 L400 170 L0 170 Z" fill="#4C8B4B" />
        {/* Rural home */}
        <polygon points="44,86 80,54 116,86" fill="#C94B29" />
        <rect x="54" y="86" width="52" height="42" fill="#FFFFFF" />
        <rect x="73" y="102" width="14" height="26" rx="2" fill="#15529A" />
        {/* Citizen speaking into phone */}
        <circle cx="222" cy="82" r="14" fill="#7D4E34" />
        <path d="M202 132 C202 106 242 106 242 132 Z" fill="#EA7220" />
        <rect x="236" y="95" width="14" height="24" rx="3" fill="#1E293B" />
        <path
          d="M258 94 A16 16 0 0 1 258 118"
          fill="none"
          stroke="#15529A"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M268 87 A26 26 0 0 1 268 125"
          fill="none"
          stroke="#15529A"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
