"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatAmount } from "@/lib/money";

const TIP_OPTIONS = [0, 2, 4] as const;

export function WithdrawForm({
  slug,
  availableAmount,
  currency,
}: {
  slug: string;
  availableAmount: number;
  currency: string;
}) {
  const router = useRouter();
  const [tipPercent, setTipPercent] = useState<(typeof TIP_OPTIONS)[number]>(2);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const tipAmount = Math.round((availableAmount * tipPercent) / 100);
  const payoutAmount = availableAmount - tipAmount;

  async function handleWithdraw() {
    setSubmitting(true);
    setError(null);

    const res = await fetch(`/api/pots/${slug}/withdrawals`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tipPercent }),
    });

    setSubmitting(false);

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error ?? "Withdrawal failed. Please try again.");
      return;
    }

    router.refresh();
  }

  return (
    <div className="rounded-2xl border border-brand-light bg-white p-6">
      <h2 className="text-lg font-semibold">Withdrawal</h2>
      <p className="mt-1 text-2xl font-bold">
        {formatAmount(availableAmount, currency)}
      </p>

      <p className="mt-4 text-sm font-medium">
        Leave an optional tip to keep Money Pot running
      </p>
      <div className="mt-2 flex flex-col gap-2">
        {TIP_OPTIONS.map((option) => (
          <label
            key={option}
            className={`flex items-center justify-between rounded-lg border p-3 text-sm ${
              tipPercent === option
                ? "border-brand bg-brand-light/40"
                : "border-neutral-200"
            }`}
          >
            <span className="flex items-center gap-2">
              <input
                type="radio"
                name="tipPercent"
                checked={tipPercent === option}
                onChange={() => setTipPercent(option)}
                className="accent-brand"
              />
              {option}%
            </span>
            <span className="text-neutral-500">
              you receive{" "}
              {formatAmount(
                availableAmount - Math.round((availableAmount * option) / 100),
                currency,
              )}
            </span>
          </label>
        ))}
      </div>

      <p className="mt-3 text-xs text-neutral-500">
        Tip: {formatAmount(tipAmount, currency)}. Payout to your bank:{" "}
        {formatAmount(payoutAmount, currency)}.
      </p>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      <button
        type="button"
        onClick={handleWithdraw}
        disabled={submitting || availableAmount <= 0}
        className="mt-4 w-full rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark disabled:opacity-50"
      >
        {submitting ? "Processing…" : "Send to my bank"}
      </button>
    </div>
  );
}
