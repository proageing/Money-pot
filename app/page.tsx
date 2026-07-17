import Link from "next/link";
import { CreditCard, Link2, ShieldCheck, Wallet } from "lucide-react";
import { HeroIllustration } from "@/components/hero-illustration";
import { HowItWorks } from "@/components/how-it-works";
import { TrustStrip } from "@/components/trust-strip";

const features = [
  {
    icon: Wallet,
    title: "Free to start",
    description: "No mandatory cut — tipping us at withdrawal time is always optional.",
  },
  {
    icon: Link2,
    title: "Nothing to sign up for",
    description: "Contributors just tap a link or scan a QR code, no account required.",
  },
  {
    icon: CreditCard,
    title: "Works with any card",
    description: "Contributions are accepted worldwide, wherever your guests are.",
  },
  {
    icon: ShieldCheck,
    title: "Backed by Stripe",
    description: "Every payment and payout runs through Stripe's secure infrastructure.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col items-center px-6 py-20 text-center">
      <div className="flex w-full flex-col items-center gap-10 md:flex-row md:items-center md:justify-between md:text-left">
        <div className="max-w-xl">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
            Pool money for the people you care about
          </h1>
          <p className="mt-4 text-lg text-neutral-600">
            Set up a collection in minutes for a birthday, a send-off, a new
            baby, or anything worth celebrating together — then send the link
            and watch it grow.
          </p>

          <ul className="mt-8 flex flex-col gap-4 text-left">
            {features.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-dark">
                  <Icon size={16} strokeWidth={2.25} />
                </span>
                <span>
                  <span className="block font-medium text-neutral-900">
                    {title}
                  </span>
                  <span className="block text-sm text-neutral-600">
                    {description}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <Link
            href="/pot/new"
            className="mt-10 inline-block rounded-full bg-brand px-8 py-3 font-semibold text-white transition hover:bg-brand-dark"
          >
            Start a pot
          </Link>
        </div>

        <HeroIllustration />
      </div>

      <HowItWorks />
      <TrustStrip />
    </main>
  );
}
