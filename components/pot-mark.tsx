export function PotMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#166534" />
      <path
        d="M11 17h18l-1.6 12.2a3 3 0 0 1-3 2.8H15.6a3 3 0 0 1-3-2.8L11 17Z"
        fill="#ECFDF5"
      />
      <path
        d="M13.5 17c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"
        stroke="#ECFDF5"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="20" cy="21.5" r="3" fill="#166534" />
      <path
        d="M20 20v3M18.8 21.2h2.4"
        stroke="#ECFDF5"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
