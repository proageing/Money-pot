import { NextResponse } from "next/server";
import { consumeManageToken } from "@/lib/manage-login";
import {
  createSessionCookieValue,
  manageSessionCookieName,
} from "@/lib/manage-session";

const SESSION_COOKIE_MAX_AGE_SECONDS = 24 * 60 * 60;

export async function GET(
  request: Request,
  context: RouteContext<"/api/pots/[slug]/manage-login/verify">,
) {
  const { slug } = await context.params;
  const token = new URL(request.url).searchParams.get("token");

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const managePageUrl = `${baseUrl}/pot/${slug}/manage`;

  if (!token) {
    return NextResponse.redirect(`${managePageUrl}?loginError=1`);
  }

  const result = await consumeManageToken(slug, token);

  if (!result) {
    return NextResponse.redirect(`${managePageUrl}?loginError=1`);
  }

  const response = NextResponse.redirect(managePageUrl);
  response.cookies.set(
    manageSessionCookieName(result.potId),
    createSessionCookieValue(result.potId),
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_COOKIE_MAX_AGE_SECONDS,
    },
  );

  return response;
}
