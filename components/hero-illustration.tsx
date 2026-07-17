export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="w-full max-w-sm"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="blob" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FBE7DD" />
          <stop offset="1" stopColor="#FDF3E7" />
        </linearGradient>
        <linearGradient id="jar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E8815A" />
          <stop offset="1" stopColor="#B84A29" />
        </linearGradient>
      </defs>

      <circle cx="200" cy="200" r="170" fill="url(#blob)" />

      {/* person, left — reaching in with a coin */}
      <g>
        <ellipse cx="92" cy="330" rx="34" ry="10" fill="#B84A29" opacity="0.12" />
        <path d="M70 330v-58a22 22 0 0 1 44 0v58Z" fill="#F2A65A" />
        <circle cx="92" cy="248" r="20" fill="#FFD8B4" />
        <path d="M74 244a18 18 0 0 1 36 0v4H74Z" fill="#7A4B2E" />
        <path
          d="M112 292c14-4 24-16 26-30"
          stroke="#F2A65A"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <circle cx="141" cy="258" r="9" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
      </g>

      {/* person, right — celebrating */}
      <g>
        <ellipse cx="308" cy="336" rx="34" ry="10" fill="#B84A29" opacity="0.12" />
        <path d="M286 336v-56a22 22 0 0 1 44 0v56Z" fill="#4B8B7A" />
        <circle cx="308" cy="256" r="20" fill="#F7C99E" />
        <path d="M290 252a18 18 0 0 1 36 0v4h-36Z" fill="#3E2A20" />
        <path
          d="M290 298c-10-8-16-20-16-32"
          stroke="#4B8B7A"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M326 298c10-8 16-20 16-32"
          stroke="#4B8B7A"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </g>

      {/* jar body */}
      <path
        d="M150 175h100l-10 130a16 16 0 0 1-16 14h-58a16 16 0 0 1-16-14l-10-130Z"
        fill="url(#jar)"
      />
      {/* jar neck */}
      <rect x="175" y="152" width="50" height="26" rx="7" fill="#B84A29" />
      {/* jar lid */}
      <rect x="167" y="136" width="66" height="20" rx="9" fill="#8C3A20" />
      <rect x="188" y="140" width="24" height="5" rx="2.5" fill="#FBBF24" />

      {/* falling coins */}
      <circle cx="200" cy="105" r="13" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
      <circle cx="168" cy="88" r="9" fill="#FDE1A8" stroke="#B45309" strokeWidth="2" />
      <circle cx="232" cy="92" r="10" fill="#FDE1A8" stroke="#B45309" strokeWidth="2" />

      {/* small heart, connection */}
      <path
        d="M200 224c-9-9-22-4-22 8 0 9 12 17 22 24 10-7 22-15 22-24 0-12-13-17-22-8Z"
        fill="#F4978E"
      />

      {/* sparkles */}
      <path d="M85 175l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="#FBBF24" />
      <path d="M320 210l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#4B8B7A" />
    </svg>
  );
}
