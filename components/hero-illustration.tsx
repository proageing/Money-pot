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
          <stop offset="0" stopColor="#bbf7d0" />
          <stop offset="1" stopColor="#fef9c3" />
        </linearGradient>
        <linearGradient id="jar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#16a34a" />
          <stop offset="1" stopColor="#166534" />
        </linearGradient>
      </defs>

      <circle cx="200" cy="200" r="170" fill="url(#blob)" opacity="0.5" />

      {/* jar body */}
      <path
        d="M120 165h160l-14 155a18 18 0 0 1-18 16H152a18 18 0 0 1-18-16l-14-155Z"
        fill="url(#jar)"
      />
      {/* jar neck */}
      <rect x="160" y="140" width="80" height="30" rx="8" fill="#166534" />
      {/* jar lid */}
      <rect x="150" y="122" width="100" height="22" rx="10" fill="#14532d" />

      {/* coin slot glow */}
      <rect x="185" y="126" width="30" height="6" rx="3" fill="#facc15" />

      {/* falling coins */}
      <circle cx="200" cy="95" r="14" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
      <circle cx="150" cy="70" r="10" fill="#fde68a" stroke="#ca8a04" strokeWidth="2" />
      <circle cx="250" cy="80" r="11" fill="#fde68a" stroke="#ca8a04" strokeWidth="2" />

      {/* sparkles */}
      <path d="M90 220l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="#fbbf24" />
      <path d="M310 260l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#4ade80" />
    </svg>
  );
}
