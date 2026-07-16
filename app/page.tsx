import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-start px-6 py-24">
      <h1 className="text-4xl font-bold tracking-tight">
        The online money pot, festive and supportive
      </h1>
      <p className="mt-4 text-lg text-neutral-600">
        To celebrate, help or support, gather your circle around a shared
        gesture that truly means something.
      </p>

      <ul className="mt-8 flex flex-col gap-2 text-sm text-neutral-700">
        <li>✓ Free — 0 mandatory commission</li>
        <li>✓ Accessible — no account needed to contribute</li>
        <li>✓ Global — cards from anywhere accepted</li>
        <li>✓ Secure — payments handled by Stripe</li>
      </ul>

      <Link
        href="/pot/new"
        className="mt-10 rounded-full bg-neutral-900 px-6 py-3 font-semibold text-white"
      >
        Create a pot
      </Link>
    </main>
  );
}
