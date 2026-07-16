import { prisma } from "@/lib/prisma";

const ACTIVE_WITHDRAWAL_STATUSES = ["PENDING", "PROCESSING", "PAID"] as const;

// Funds are available once a contribution has cleared the 72h hold
// (see Contribution.availableAt), minus whatever has already been
// requested for withdrawal (including in-flight requests).
export async function getAvailableBalance(potId: string): Promise<number> {
  const [paid, withdrawn] = await Promise.all([
    prisma.contribution.aggregate({
      where: { potId, status: "PAID", availableAt: { lte: new Date() } },
      _sum: { amount: true },
    }),
    prisma.withdrawal.aggregate({
      where: { potId, status: { in: [...ACTIVE_WITHDRAWAL_STATUSES] } },
      _sum: { amount: true },
    }),
  ]);

  const available = (paid._sum.amount ?? 0) - (withdrawn._sum.amount ?? 0);
  return Math.max(0, available);
}
