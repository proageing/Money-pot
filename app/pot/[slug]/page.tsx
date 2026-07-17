import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { prisma } from "@/lib/prisma";
import { formatAmount } from "@/lib/money";

export const dynamic = "force-dynamic";

export default async function PotPage(props: PageProps<"/pot/[slug]">) {
  const { slug } = await props.params;

  const pot = await prisma.pot.findUnique({
    where: { slug },
    include: {
      contributions: {
        where: { status: "PAID" },
        orderBy: { createdAt: "desc" },
        take: 20,
      },
    },
  });

  if (!pot) {
    notFound();
  }

  const totalCollected = pot.contributions.reduce((sum, c) => sum + c.amount, 0);
  const contributorCount = pot.contributions.length;
  const progress = pot.goalAmount
    ? Math.min(100, Math.round((totalCollected / pot.goalAmount) * 100))
    : null;

  const now = new Date();
  const isPastDeadline = pot.deadline ? pot.deadline < now : false;
  const isClosed = pot.status === "CLOSED" || isPastDeadline;
  const daysLeft =
    pot.deadline && !isPastDeadline
      ? Math.max(
          1,
          Math.ceil(
            (pot.deadline.getTime() - now.getTime()) / (24 * 60 * 60 * 1000),
          ),
        )
      : null;

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const potUrl = `${baseUrl}/pot/${pot.slug}`;
  const qrDataUrl = await QRCode.toDataURL(potUrl, { margin: 1, width: 240 });

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold">{pot.title}</h1>
          <p
            className={`mt-1 text-sm font-semibold ${
              isClosed ? "text-neutral-500" : "text-green-700"
            }`}
          >
            {isClosed
              ? "Pot closed"
              : daysLeft !== null
                ? `${daysLeft} day${daysLeft === 1 ? "" : "s"} left`
                : null}
          </p>
          {pot.description && (
            <p className="mt-3 text-neutral-600">{pot.description}</p>
          )}

          <div className="mt-6">
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-semibold">
                {formatAmount(totalCollected, pot.currency)} collected
              </span>
              {pot.goalAmount && (
                <span className="text-neutral-500">
                  goal {formatAmount(pot.goalAmount, pot.currency)}
                </span>
              )}
            </div>
            {progress !== null && (
              <div className="mt-2 h-2 w-full rounded-full bg-neutral-200">
                <div
                  className="h-2 rounded-full bg-green-600"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
            <p className="mt-2 text-sm text-neutral-500">
              {contributorCount} contributor{contributorCount === 1 ? "" : "s"}
            </p>
          </div>

          <div className="mt-8 flex gap-3">
            {isClosed ? (
              <span className="rounded-full bg-neutral-200 px-6 py-3 font-semibold text-neutral-500">
                Contributions closed
              </span>
            ) : (
              <Link
                href={`/pot/${pot.slug}/contribute`}
                className="rounded-full bg-neutral-900 px-6 py-3 font-semibold text-white"
              >
                Contribute
              </Link>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl bg-neutral-50 p-6">
          <Image
            src={qrDataUrl}
            alt={`QR code linking to ${pot.title}`}
            width={200}
            height={200}
            unoptimized
          />
          <p className="mt-3 text-center text-xs text-neutral-500">
            Scan to join, or share the link
          </p>
        </div>
      </div>

      <section className="mt-12">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-semibold">Recent contributions</h2>
          <Link
            href={`/pot/${pot.slug}/album`}
            className="text-sm font-medium text-neutral-600 underline"
          >
            View album
          </Link>
        </div>
        {pot.contributions.length === 0 ? (
          <p className="mt-3 text-sm text-neutral-500">
            No contributions yet. Be the first to inspire others.
          </p>
        ) : (
          <ul className="mt-4 flex flex-col gap-3">
            {pot.contributions.map((c) => (
              <li key={c.id} className="rounded-lg border border-neutral-200 p-4">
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
                  <p className="mt-1 text-sm text-neutral-700">{c.message}</p>
                )}
                {c.messageVisibility === "EVERYONE" && c.photoUrl && (
                  <Image
                    src={c.photoUrl}
                    alt=""
                    width={96}
                    height={96}
                    className="mt-2 h-24 w-24 rounded-lg object-cover"
                    unoptimized
                  />
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
