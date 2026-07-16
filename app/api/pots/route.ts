import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createPotSchema } from "@/lib/validation";
import { createPotSlug } from "@/lib/slug";
import { toMinorUnits } from "@/lib/money";
import { issueManageLink } from "@/lib/manage-login";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = createPotSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const {
    title,
    description,
    goalAmount,
    currency,
    deadline,
    organizerEmail,
    organizerName,
  } = parsed.data;

  const organizer = await prisma.organizer.upsert({
    where: { email: organizerEmail },
    update: organizerName ? { name: organizerName } : {},
    create: { email: organizerEmail, name: organizerName },
  });

  const pot = await prisma.pot.create({
    data: {
      slug: createPotSlug(title),
      title,
      description,
      goalAmount: goalAmount ? toMinorUnits(goalAmount) : undefined,
      currency: currency.toLowerCase(),
      deadline,
      organizerId: organizer.id,
    },
  });

  await issueManageLink(pot.id, pot.slug, organizer.email);

  return NextResponse.json({ slug: pot.slug }, { status: 201 });
}
