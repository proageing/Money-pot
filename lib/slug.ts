import { randomBytes } from "crypto";

const COMBINING_DIACRITICS = /[̀-ͯ]/g;

export function createPotSlug(title: string): string {
  const base = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(COMBINING_DIACRITICS, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 40);

  const suffix = randomBytes(3).toString("hex");
  return base ? `${base}-${suffix}` : suffix;
}
