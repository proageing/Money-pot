import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatAmount } from "@/lib/money";
import { PrintButton } from "./print-button";

export const dynamic = "force-dynamic";

export default async function AlbumPage(props: PageProps<"/pot/[slug]/album">) {
  const { slug } = await props.params;

  const pot = await prisma.pot.findUnique({
    where: { slug },
    include: {
      contributions: {
        where: { status: "PAID" },
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!pot) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-16 print:p-0">
      <div className="flex items-center justify-between print:hidden">
        <Link href={`/pot/${pot.slug}`} className="text-sm text-neutral-500">
          &larr; Back to the pot
        </Link>
        <PrintButton />
      </div>

      <h1 className="mt-6 text-3xl font-bold">{pot.title}</h1>
      <p className="mt-1 text-neutral-600">A keepsake of every contribution.</p>

      {pot.contributions.length === 0 ? (
        <p className="mt-8 text-sm text-neutral-500">No contributions yet.</p>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {pot.contributions.map((c) => (
            <li
              key={c.id}
              className="break-inside-avoid rounded-2xl border border-brand-light bg-white p-5"
            >
              {c.messageVisibility === "EVERYONE" && c.photoUrl && (
                <Image
                  src={c.photoUrl}
                  alt=""
                  width={400}
                  height={300}
                  className="mb-3 h-40 w-full rounded-lg object-cover"
                  unoptimized
                />
              )}
              <div className="flex items-baseline justify-between">
                <span className="font-semibold">
                  {c.contributorName ?? "Anonymous"}
                </span>
                {c.amountVisibility === "EVERYONE" && (
                  <span className="text-sm text-neutral-500">
                    {formatAmount(c.amount, c.currency)}
                  </span>
                )}
              </div>
              {c.messageVisibility === "EVERYONE" && c.message && (
                <p className="mt-2 text-sm text-neutral-700">{c.message}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
