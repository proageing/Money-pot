import { notFound } from "next/navigation";
import { Settings2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { getAvailableBalance } from "@/lib/balance";
import { formatAmount } from "@/lib/money";
import { hasValidManageSession } from "@/lib/manage-session";
import { WithdrawForm } from "./withdraw-form";
import { OnboardButton } from "./onboard-button";
import { ManageLoginForm } from "./manage-login-form";

export const dynamic = "force-dynamic";

export default async function ManagePotPage(
  props: PageProps<"/pot/[slug]/manage">,
) {
  const { slug } = await props.params;
  const { loginError } = await props.searchParams;

  const pot = await prisma.pot.findUnique({
    where: { slug },
    include: {
      organizer: true,
      withdrawals: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!pot) {
    notFound();
  }

  if (!(await hasValidManageSession(pot.id))) {
    return (
      <main className="mx-auto max-w-lg px-6 py-16">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-light text-brand-dark">
          <Settings2 size={22} strokeWidth={2} />
        </span>
        <h1 className="mt-4 text-3xl font-bold">Manage &ldquo;{pot.title}&rdquo;</h1>
        <p className="mt-2 text-neutral-600">
          Sign in to check contributions and withdraw funds.
        </p>
        <div className="mt-8 rounded-2xl border border-brand-light bg-white p-6">
          <ManageLoginForm slug={slug} loginError={Boolean(loginError)} />
        </div>
      </main>
    );
  }

  const availableAmount = await getAvailableBalance(pot.id);

  let payoutsEnabled = false;
  if (pot.organizer.stripeConnectAccountId) {
    const account = await stripe.accounts.retrieve(
      pot.organizer.stripeConnectAccountId,
    );
    payoutsEnabled = Boolean(account.payouts_enabled);
  }

  return (
    <main className="mx-auto max-w-lg px-6 py-16">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-light text-brand-dark">
        <Settings2 size={22} strokeWidth={2} />
      </span>
      <h1 className="mt-4 text-3xl font-bold">Manage &ldquo;{pot.title}&rdquo;</h1>
      <p className="mt-2 text-neutral-600">
        Funds are held for 72h after each contribution before they can be
        withdrawn.
      </p>

      <div className="mt-8">
        {payoutsEnabled ? (
          <WithdrawForm
            slug={pot.slug}
            availableAmount={availableAmount}
            currency={pot.currency}
          />
        ) : (
          <OnboardButton slug={pot.slug} />
        )}
      </div>

      {pot.withdrawals.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-semibold">Withdrawal history</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {pot.withdrawals.map((w) => (
              <li
                key={w.id}
                className="flex items-center justify-between rounded-lg border border-brand-light p-4 text-sm"
              >
                <span>{new Date(w.createdAt).toLocaleDateString()}</span>
                <span>{formatAmount(w.payoutAmount, pot.currency)}</span>
                <span className="text-neutral-500">{w.status}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
