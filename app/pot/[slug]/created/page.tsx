import Link from "next/link";
import { Mail } from "lucide-react";

export default async function PotCreatedPage(
  props: PageProps<"/pot/[slug]/created">,
) {
  const { slug } = await props.params;

  const manageUrl = `/pot/${slug}/manage`;
  const shareUrl = `/pot/${slug}`;

  return (
    <main className="mx-auto max-w-lg px-6 py-16">
      <h1 className="text-3xl font-bold">Your pot is live 🎉</h1>

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-brand-light bg-brand-light/40 p-4 text-sm text-brand-dark">
        <Mail size={18} className="mt-0.5 shrink-0" strokeWidth={2} />
        <div>
          <p className="font-semibold">Check your email.</p>
          <p className="mt-1">
            We&apos;ve sent your management link to the email you gave us.
            You&apos;ll need it to check contributions and withdraw funds
            later.
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <Link
          href={shareUrl}
          className="rounded-full bg-brand px-6 py-3 text-center font-semibold text-white transition hover:bg-brand-dark"
        >
          Go to your pot page
        </Link>
        <Link
          href={manageUrl}
          className="rounded-full border border-brand-light px-6 py-3 text-center font-semibold text-brand-dark transition hover:bg-brand-light/40"
        >
          Go to management page
        </Link>
      </div>
    </main>
  );
}
