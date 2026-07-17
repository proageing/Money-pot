"use client";

import { useState, type FormEvent } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { upload } from "@vercel/blob/client";
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const stripePromise = publishableKey ? loadStripe(publishableKey) : null;

type Details = {
  amount: number;
  contributorName?: string;
  message?: string;
  photoUrl?: string;
  showAmount: boolean;
  showMessage: boolean;
};

export function ContributeForm({ slug }: { slug: string }) {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDetailsSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    const form = new FormData(event.currentTarget);
    const photo = form.get("photo") as File | null;

    let photoUrl: string | undefined;
    if (photo && photo.size > 0) {
      try {
        const blob = await upload(photo.name, photo, {
          access: "public",
          handleUploadUrl: "/api/upload",
        });
        photoUrl = blob.url;
      } catch {
        setSubmitting(false);
        setError("Couldn't upload your photo. Please try again.");
        return;
      }
    }

    const details: Details = {
      amount: Number(form.get("amount")),
      contributorName: (form.get("contributorName") as string) || undefined,
      message: (form.get("message") as string) || undefined,
      photoUrl,
      showAmount: form.get("showAmount") === "on",
      showMessage: form.get("showMessage") === "on",
    };

    const res = await fetch(`/api/pots/${slug}/contributions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(details),
    });

    setSubmitting(false);

    if (!res.ok) {
      setError("Couldn't start the payment. Please check the amount and try again.");
      return;
    }

    const { clientSecret } = await res.json();
    setClientSecret(clientSecret);
  }

  if (!publishableKey) {
    return (
      <p className="text-sm text-red-600">
        Payments aren&apos;t configured yet (missing
        NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY).
      </p>
    );
  }

  if (clientSecret) {
    return (
      <Elements stripe={stripePromise} options={{ clientSecret }}>
        <PaymentStep slug={slug} />
      </Elements>
    );
  }

  return (
    <form onSubmit={handleDetailsSubmit} className="flex flex-col gap-5">
      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Amount</span>
        <input
          name="amount"
          type="number"
          min={1}
          step="0.01"
          required
          className="rounded-lg border border-neutral-300 px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-light"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Your name (optional)</span>
        <input
          name="contributorName"
          maxLength={80}
          className="rounded-lg border border-neutral-300 px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-light"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Message (optional)</span>
        <textarea
          name="message"
          maxLength={500}
          rows={3}
          className="rounded-lg border border-neutral-300 px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-light"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Photo (optional)</span>
        <input
          name="photo"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="rounded-lg border border-dashed border-brand-light bg-brand-light/20 p-3 text-sm"
        />
      </label>

      <label className="flex items-center gap-2 text-sm">
        <input name="showAmount" type="checkbox" defaultChecked className="accent-brand" />
        Show the amount to everyone
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input name="showMessage" type="checkbox" defaultChecked className="accent-brand" />
        Show the message to everyone
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="mt-2 rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark disabled:opacity-50"
      >
        {submitting ? "Preparing…" : "Continue to payment"}
      </button>
    </form>
  );
}

function PaymentStep({ slug }: { slug: string }) {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handlePay(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!stripe || !elements) return;

    setSubmitting(true);
    setError(null);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/pot/${slug}/thank-you`,
      },
    });

    if (error) {
      setSubmitting(false);
      setError(error.message ?? "Payment failed. Please try again.");
    }
  }

  return (
    <form onSubmit={handlePay} className="flex flex-col gap-5">
      <PaymentElement />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={!stripe || submitting}
        className="mt-2 rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark disabled:opacity-50"
      >
        {submitting ? "Processing…" : "Proceed to payment"}
      </button>
    </form>
  );
}
