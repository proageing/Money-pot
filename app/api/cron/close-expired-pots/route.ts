import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Vercel Cron (see vercel.json) hits this on a schedule to keep Pot.status
// in sync with the deadline — contribution/withdrawal routes already
// enforce the deadline independently, so this is for reporting accuracy,
// not a security boundary.
export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get("authorization");

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Not authorized" }, { status: 401 });
  }

  const { count } = await prisma.pot.updateMany({
    where: { status: "OPEN", deadline: { lt: new Date() } },
    data: { status: "CLOSED" },
  });

  return NextResponse.json({ closed: count });
}
