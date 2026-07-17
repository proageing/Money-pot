import { HeartHandshake, Lock, ShieldCheck } from "lucide-react";

const points = [
  { icon: ShieldCheck, label: "Payments secured by Stripe" },
  { icon: Lock, label: "Bank-grade encryption throughout" },
  { icon: HeartHandshake, label: "No hidden fees, ever" },
];

export function TrustStrip() {
  return (
    <div className="flex w-full flex-col items-center gap-4 border-t border-neutral-200 py-8 text-sm text-neutral-600 sm:flex-row sm:justify-center sm:gap-10">
      {points.map(({ icon: Icon, label }) => (
        <span key={label} className="flex items-center gap-2">
          <Icon size={16} className="text-brand-dark" strokeWidth={2.25} />
          {label}
        </span>
      ))}
    </div>
  );
}
