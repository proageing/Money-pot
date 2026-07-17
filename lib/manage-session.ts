import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

// Stateless signed-cookie session for the organizer "manage" flow. The
// cookie itself carries the potId + expiry + HMAC signature, so there's no
// server-side session store — only the one-time emailed login token
// (see ManageAccessToken in prisma/schema.prisma) needs to be revocable.

const sessionSecret = process.env.SESSION_SECRET;

if (!sessionSecret) {
  throw new Error("SESSION_SECRET is not set");
}

const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

function sign(payload: string): string {
  return createHmac("sha256", sessionSecret!).update(payload).digest("base64url");
}

export function manageSessionCookieName(potId: string): string {
  return `mp_manage_${potId}`;
}

export function createSessionCookieValue(potId: string): string {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = `${potId}.${expiresAt}`;
  return `${payload}.${sign(payload)}`;
}

export function verifySessionCookieValue(
  cookieValue: string | undefined,
  potId: string,
): boolean {
  if (!cookieValue) return false;

  const parts = cookieValue.split(".");
  if (parts.length !== 3) return false;

  const [tokenPotId, expiresAtRaw, signature] = parts;
  if (tokenPotId !== potId) return false;

  const expectedSignature = sign(`${tokenPotId}.${expiresAtRaw}`);
  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expectedSignature);
  if (
    signatureBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(signatureBuffer, expectedBuffer)
  ) {
    return false;
  }

  const expiresAt = Number(expiresAtRaw);
  return Number.isFinite(expiresAt) && expiresAt >= Date.now();
}

// Reads the manage session cookie for potId from the current request
// (Route Handlers and Server Components only).
export async function hasValidManageSession(potId: string): Promise<boolean> {
  const cookieStore = await cookies();
  const cookieValue = cookieStore.get(manageSessionCookieName(potId))?.value;
  return verifySessionCookieValue(cookieValue, potId);
}
