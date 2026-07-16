import Link from "next/link";

export default async function ThankYouPage(
  props: PageProps<"/pot/[slug]/thank-you">,
) {
  const { slug } = await props.params;

  return (
    <main className="mx-auto max-w-lg px-6 py-16 text-center">
      <h1 className="text-3xl font-bold">Thank you! 🎉</h1>
      <p className="mt-3 text-neutral-600">
        Your contribution is on its way. It may take a moment to appear on
        the pot page.
      </p>
      <div className="mt-8 flex flex-col items-center gap-3">
        <Link
          href={`/pot/${slug}`}
          className="rounded-full bg-neutral-900 px-6 py-3 font-semibold text-white"
        >
          Back to the pot
        </Link>
        <Link
          href={`/pot/${slug}/album`}
          className="text-sm font-medium text-neutral-600 underline"
        >
          View the album
        </Link>
      </div>
    </main>
  );
}
