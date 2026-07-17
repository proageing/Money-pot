import { Landmark, QrCode, Sparkles } from "lucide-react";

const steps = [
  {
    icon: Sparkles,
    title: "Create your pot",
    description:
      "Give it a name, an optional goal and deadline, and it's ready to share in under a minute.",
  },
  {
    icon: QrCode,
    title: "Share the link or QR code",
    description:
      "Friends and family chip in with any card, from anywhere — no account, no app to download.",
  },
  {
    icon: Landmark,
    title: "Withdraw whenever you're ready",
    description:
      "Send it straight to your bank account. You decide if you'd like to leave us a tip.",
  },
];

export function HowItWorks() {
  return (
    <section className="w-full py-16">
      <h2 className="text-center text-2xl font-bold text-neutral-900">
        How it works
      </h2>
      <div className="mx-auto mt-10 grid max-w-4xl gap-8 sm:grid-cols-3">
        {steps.map(({ icon: Icon, title, description }, i) => (
          <div key={title} className="flex flex-col items-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-light text-brand-dark">
              <Icon size={24} strokeWidth={2} />
            </span>
            <span className="mt-3 text-xs font-semibold uppercase tracking-wide text-brand">
              Step {i + 1}
            </span>
            <h3 className="mt-1 font-semibold text-neutral-900">{title}</h3>
            <p className="mt-2 text-sm text-neutral-600">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
