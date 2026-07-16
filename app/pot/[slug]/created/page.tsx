import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PotCreatedPage(
  props: PageProps<"/pot/[slug]/created">,
) {
  const { slug } = await props.params;
  const { token } = await props.searchParams;

  if (!token || Array.isArray(token)) {
    notFound();
  }

  const manageUrl = `/pot/${slug}/manage?token=${token}`;
  const shareUrl = `/pot/${slug}`;

  return (
    <main className="mx-auto max-w-lg px-6 py-16">
      <h1 className="text-3xl font-bold">Your pot is live 🎉</h1>

      <div className="mt-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        <p className="font-semibold">Save your management link now.</p>
        <p className="mt-1">
          This is the only time it&apos;s shown. You&apos;ll need it to withdraw
          funds later, so copy it somewhere safe.
        </p>
        <code className="mt-3 block break-all rounded bg-white px-3 py-2 text-xs">
          {manageUrl}
        </code>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <Link
          href={shareUrl}
          className="rounded-full bg-neutral-900 px-6 py-3 text-center font-semibold text-white"
        >
          Go to your pot page
        </Link>
        <Link
          href={manageUrl}
          className="rounded-full border border-neutral-300 px-6 py-3 text-center font-semibold"
        >
          Go to management page
        </Link>
      </div>
    </main>
  );
}
