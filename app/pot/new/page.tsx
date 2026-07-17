"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function NewPotPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    const form = new FormData(event.currentTarget);
    const goalAmount = form.get("goalAmount");
    const deadline = form.get("deadline");

    const payload = {
      title: form.get("title"),
      description: form.get("description") || undefined,
      goalAmount: goalAmount ? Number(goalAmount) : undefined,
      deadline: deadline ? new Date(String(deadline)).toISOString() : undefined,
      organizerEmail: form.get("organizerEmail"),
      organizerName: form.get("organizerName") || undefined,
    };

    const res = await fetch("/api/pots", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      setSubmitting(false);
      setError("Something went wrong creating your pot. Please check your details and try again.");
      return;
    }

    const { slug } = await res.json();
    router.push(`/pot/${slug}/created`);
  }

  return (
    <main className="mx-auto max-w-lg px-6 py-16">
      <h1 className="text-3xl font-bold">Create a pot</h1>
      <p className="mt-2 text-neutral-600">
        Free to create. No mandatory fee — you choose what to leave us when you withdraw.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">Pot title</span>
          <input
            name="title"
            required
            minLength={3}
            maxLength={80}
            placeholder="Daniel's farewell"
            className="rounded-lg border border-neutral-300 px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-light"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">Description (optional)</span>
          <textarea
            name="description"
            maxLength={1000}
            rows={3}
            className="rounded-lg border border-neutral-300 px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-light"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">Goal amount (optional)</span>
          <input
            name="goalAmount"
            type="number"
            min={1}
            step="0.01"
            placeholder="1000"
            className="rounded-lg border border-neutral-300 px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-light"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">Deadline (optional)</span>
          <input
            name="deadline"
            type="date"
            className="rounded-lg border border-neutral-300 px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-light"
          />
        </label>

        <hr className="border-brand-light" />

        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">Your email</span>
          <input
            name="organizerEmail"
            type="email"
            required
            placeholder="you@example.com"
            className="rounded-lg border border-neutral-300 px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-light"
          />
          <span className="text-xs text-neutral-500">
            We&apos;ll use this to send you the pot&apos;s management link.
          </span>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">Your name (optional)</span>
          <input
            name="organizerName"
            maxLength={80}
            className="rounded-lg border border-neutral-300 px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-light"
          />
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark disabled:opacity-50"
        >
          {submitting ? "Creating…" : "Create a pot"}
        </button>
      </form>
    </main>
  );
}
