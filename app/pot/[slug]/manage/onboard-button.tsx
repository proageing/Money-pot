"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";

export function OnboardButton({ slug }: { slug: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setError(null);

    const res = await fetch(`/api/pots/${slug}/onboarding`, {
      method: "POST",
    });

    if (!res.ok) {
      setLoading(false);
      setError("Couldn't start identity verification. Please try again.");
      return;
    }

    const { url } = await res.json();
    window.location.href = url;
  }

  return (
    <div className="rounded-2xl border border-brand-light bg-white p-6">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-light text-brand-dark">
        <ShieldCheck size={18} strokeWidth={2} />
      </span>
      <h2 className="mt-3 text-lg font-semibold">Verify your identity</h2>
      <p className="mt-1 text-sm text-neutral-600">
        Required once, via Stripe, before your first withdrawal.
      </p>
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className="mt-4 rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark disabled:opacity-50"
      >
        {loading ? "Redirecting…" : "Verify with Stripe"}
      </button>
    </div>
  );
}
