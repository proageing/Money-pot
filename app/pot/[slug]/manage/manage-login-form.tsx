"use client";

import { useState, type FormEvent } from "react";

export function ManageLoginForm({
  slug,
  loginError,
}: {
  slug: string;
  loginError?: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    const email = new FormData(event.currentTarget).get("email");

    await fetch(`/api/pots/${slug}/manage-login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    setSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className="rounded-lg border border-brand-light bg-brand-light/40 p-4 text-sm text-brand-dark">
        If that email manages this pot, we&apos;ve sent a link to it. The
        link expires in 15 minutes.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <p className="text-sm text-neutral-600">
        Enter the email you used to create this pot and we&apos;ll email you
        a link to manage it.
      </p>
      {loginError && (
        <p className="text-sm text-red-600">
          That link is invalid or has expired. Request a new one below.
        </p>
      )}
      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Your email</span>
        <input
          name="email"
          type="email"
          required
          className="rounded-lg border border-neutral-300 px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-light"
        />
      </label>
      <button
        type="submit"
        disabled={submitting}
        className="rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark disabled:opacity-50"
      >
        {submitting ? "Sending…" : "Email me a manage link"}
      </button>
    </form>
  );
}
