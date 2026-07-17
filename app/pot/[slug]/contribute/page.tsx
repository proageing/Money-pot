import { notFound } from "next/navigation";
import { HandHeart } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ContributeForm } from "./contribute-form";

export const dynamic = "force-dynamic";

export default async function ContributePage(
  props: PageProps<"/pot/[slug]/contribute">,
) {
  const { slug } = await props.params;

  const pot = await prisma.pot.findUnique({ where: { slug } });
  const isPastDeadline = pot?.deadline ? pot.deadline < new Date() : false;

  if (!pot || pot.status !== "OPEN" || isPastDeadline) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-lg px-6 py-16">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-light text-brand-dark">
        <HandHeart size={22} strokeWidth={2} />
      </span>
      <h1 className="mt-4 text-3xl font-bold">Contribute to {pot.title}</h1>
      <p className="mt-2 text-neutral-600">
        No account needed. Payments are secured by Stripe.
      </p>

      <div className="mt-8 rounded-2xl border border-brand-light bg-white p-6">
        <ContributeForm slug={pot.slug} />
      </div>
    </main>
  );
}
