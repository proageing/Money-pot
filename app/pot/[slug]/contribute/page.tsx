import { notFound } from "next/navigation";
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
      <h1 className="text-3xl font-bold">Contribute to {pot.title}</h1>
      <p className="mt-2 text-neutral-600">
        No account needed. Payments are secured by Stripe.
      </p>

      <div className="mt-8">
        <ContributeForm slug={pot.slug} />
      </div>
    </main>
  );
}
