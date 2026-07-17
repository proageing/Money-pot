import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { hasValidManageSession } from "@/lib/manage-session";

export async function POST(
  _request: Request,
  context: RouteContext<"/api/pots/[slug]/onboarding">,
) {
  const { slug } = await context.params;

  const pot = await prisma.pot.findUnique({
    where: { slug },
    include: { organizer: true },
  });

  if (!pot || !(await hasValidManageSession(pot.id))) {
    return NextResponse.json({ error: "Not authorized" }, { status: 403 });
  }

  let accountId = pot.organizer.stripeConnectAccountId;

  if (!accountId) {
    // MVP simplification: country is hardcoded. A production version would
    // collect this from the organizer at pot creation.
    const account = await stripe.accounts.create({
      type: "express",
      country: "FR",
      email: pot.organizer.email,
      capabilities: {
        transfers: { requested: true },
      },
    });
    accountId = account.id;
    await prisma.organizer.update({
      where: { id: pot.organizer.id },
      data: { stripeConnectAccountId: accountId },
    });
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const manageUrl = `${baseUrl}/pot/${pot.slug}/manage`;

  const accountLink = await stripe.accountLinks.create({
    account: accountId,
    refresh_url: manageUrl,
    return_url: manageUrl,
    type: "account_onboarding",
  });

  return NextResponse.json({ url: accountLink.url });
}
