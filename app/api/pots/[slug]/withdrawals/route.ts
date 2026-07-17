import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { withdrawSchema } from "@/lib/validation";
import { getAvailableBalance } from "@/lib/balance";
import { hasValidManageSession } from "@/lib/manage-session";

export async function POST(
  request: Request,
  context: RouteContext<"/api/pots/[slug]/withdrawals">,
) {
  const { slug } = await context.params;
  const parsed = withdrawSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { tipPercent } = parsed.data;

  const pot = await prisma.pot.findUnique({
    where: { slug },
    include: { organizer: true },
  });

  if (!pot || !(await hasValidManageSession(pot.id))) {
    return NextResponse.json({ error: "Not authorized" }, { status: 403 });
  }

  const accountId = pot.organizer.stripeConnectAccountId;
  if (!accountId) {
    return NextResponse.json(
      { error: "Complete identity verification before withdrawing" },
      { status: 400 },
    );
  }

  const account = await stripe.accounts.retrieve(accountId);
  if (!account.payouts_enabled) {
    return NextResponse.json(
      { error: "Identity verification is still pending with Stripe" },
      { status: 400 },
    );
  }

  const availableAmount = await getAvailableBalance(pot.id);
  if (availableAmount <= 0) {
    return NextResponse.json({ error: "Nothing available to withdraw" }, { status: 400 });
  }

  const tipAmount = Math.round((availableAmount * tipPercent) / 100);
  const payoutAmount = availableAmount - tipAmount;

  const withdrawal = await prisma.withdrawal.create({
    data: {
      potId: pot.id,
      amount: availableAmount,
      tipPercent,
      tipAmount,
      payoutAmount,
      status: "PROCESSING",
    },
  });

  try {
    const transfer = await stripe.transfers.create({
      amount: payoutAmount,
      currency: pot.currency,
      destination: accountId,
      transfer_group: pot.id,
      metadata: { withdrawalId: withdrawal.id, potId: pot.id },
    });

    const updated = await prisma.withdrawal.update({
      where: { id: withdrawal.id },
      data: { status: "PAID", stripeTransferId: transfer.id },
    });

    return NextResponse.json(updated);
  } catch (err) {
    await prisma.withdrawal.update({
      where: { id: withdrawal.id },
      data: { status: "FAILED" },
    });
    const message = err instanceof Error ? err.message : "Transfer failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
