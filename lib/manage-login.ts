import { createHash, randomBytes } from "crypto";
import { prisma } from "@/lib/prisma";
import { sendManageLink } from "@/lib/email";

const TOKEN_TTL_MS = 15 * 60 * 1000;

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

// Issues a one-time login token and emails the organizer a link to
// exchange it for a manage session (see app/api/pots/[slug]/manage-login/verify).
export async function issueManageLink(
  potId: string,
  potSlug: string,
  organizerEmail: string,
): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + TOKEN_TTL_MS);

  await prisma.manageAccessToken.create({
    data: { potId, tokenHash: hashToken(token), expiresAt },
  });

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const verifyUrl = `${baseUrl}/api/pots/${potSlug}/manage-login/verify?token=${token}`;

  await sendManageLink(organizerEmail, verifyUrl);
}

// Validates and consumes a one-time login token, returning the potId it
// was issued for, or null if it's missing/expired/already used/mismatched.
export async function consumeManageToken(
  potSlug: string,
  token: string,
): Promise<{ potId: string } | null> {
  const record = await prisma.manageAccessToken.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { pot: true },
  });

  if (
    !record ||
    record.consumedAt ||
    record.expiresAt < new Date() ||
    record.pot.slug !== potSlug
  ) {
    return null;
  }

  await prisma.manageAccessToken.update({
    where: { id: record.id },
    data: { consumedAt: new Date() },
  });

  return { potId: record.potId };
}
