import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { manageLoginSchema } from "@/lib/validation";
import { issueManageLink } from "@/lib/manage-login";

export async function POST(
  request: Request,
  context: RouteContext<"/api/pots/[slug]/manage-login">,
) {
  const { slug } = await context.params;
  const parsed = manageLoginSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const pot = await prisma.pot.findUnique({
    where: { slug },
    include: { organizer: true },
  });

  if (
    pot &&
    pot.organizer.email.toLowerCase() === parsed.data.email.toLowerCase()
  ) {
    await issueManageLink(pot.id, pot.slug, pot.organizer.email);
  }

  // Always the same generic message regardless of whether the pot/email
  // matched, to avoid leaking which emails are registered organizers.
  return NextResponse.json({
    message: "If that email manages this pot, we've sent a link to it.",
  });
}
