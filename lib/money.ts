// All amounts in the database and Stripe API are minor units (e.g. cents).

export function toMinorUnits(amount: number): number {
  return Math.round(amount * 100);
}

export function toMajorUnits(amount: number): number {
  return amount / 100;
}

export function formatAmount(minorUnits: number, currency: string): string {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(toMajorUnits(minorUnits));
}
