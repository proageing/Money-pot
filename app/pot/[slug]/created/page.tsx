import Link from "next/link";

export default async function PotCreatedPage(
  props: PageProps<"/pot/[slug]/created">,
) {
  const { slug } = await props.params;

  const manageUrl = `/pot/${slug}/manage`;
  const shareUrl = `/pot/${slug}`;

  return (
    <main className="mx-auto max-w-lg px-6 py-16">
      <h1 className="text-3xl font-bold">Your pot is live 🎉</h1>

      <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
        <p className="font-semibold">Check your email.</p>
        <p className="mt-1">
          We&apos;ve sent your management link to the email you gave us.
          You&apos;ll need it to check contributions and withdraw funds later.
        </p>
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
