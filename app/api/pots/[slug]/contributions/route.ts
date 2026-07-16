import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { contributeSchema } from "@/lib/validation";
import { toMinorUnits } from "@/lib/money";

export async function POST(
  request: Request,
  context: RouteContext<"/api/pots/[slug]/contributions">,
) {
  const { slug } = await context.params;
  const body = await request.json();
  const parsed = contributeSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const pot = await prisma.pot.findUnique({ where: { slug } });
  const isPastDeadline = pot?.deadline ? pot.deadline < new Date() : false;

  if (!pot || pot.status !== "OPEN" || isPastDeadline) {
    return NextResponse.json({ error: "Pot not found" }, { status: 404 });
  }

  const { amount, contributorName, message, photoUrl, showAmount, showMessage } =
    parsed.data;
  const amountMinor = toMinorUnits(amount);

  const paymentIntent = await stripe.paymentIntents.create({
    amount: amountMinor,
    currency: pot.currency,
    automatic_payment_methods: { enabled: true },
    metadata: { potId: pot.id, potSlug: pot.slug },
  });

  await prisma.contribution.create({
    data: {
      potId: pot.id,
      amount: amountMinor,
      currency: pot.currency,
      contributorName: contributorName || undefined,
      message: message || undefined,
      photoUrl: photoUrl || undefined,
      amountVisibility: showAmount ? "EVERYONE" : "ORGANIZER_ONLY",
      messageVisibility: showMessage ? "EVERYONE" : "ORGANIZER_ONLY",
      stripePaymentIntentId: paymentIntent.id,
    },
  });

  return NextResponse.json({ clientSecret: paymentIntent.client_secret });
}
