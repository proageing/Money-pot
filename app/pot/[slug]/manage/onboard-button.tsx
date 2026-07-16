"use client";

import { useState } from "react";

export function OnboardButton({
  slug,
  manageToken,
}: {
  slug: string;
  manageToken: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setError(null);

    const res = await fetch(`/api/pots/${slug}/onboarding`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ manageToken }),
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
    <div className="rounded-xl border border-neutral-200 p-6">
      <h2 className="text-lg font-semibold">Verify your identity</h2>
      <p className="mt-1 text-sm text-neutral-600">
        Required once, via Stripe, before your first withdrawal.
      </p>
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className="mt-4 rounded-full bg-neutral-900 px-6 py-3 font-semibold text-white disabled:opacity-50"
      >
        {loading ? "Redirecting…" : "Verify with Stripe"}
      </button>
    </div>
  );
}
