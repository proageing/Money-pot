import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createPotSchema } from "@/lib/validation";
import { createPotSlug } from "@/lib/slug";
import { toMinorUnits } from "@/lib/money";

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

  // manageToken is only ever returned here, at creation time — the organizer
  // must save this link to manage the pot later (see README for the
  // production plan to replace this with emailed magic links).
  return NextResponse.json(
    {
      slug: pot.slug,
      manageToken: pot.manageToken,
    },
    { status: 201 },
  );
}
