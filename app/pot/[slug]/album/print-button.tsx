"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-full border border-brand-light px-6 py-3 font-semibold text-brand-dark transition hover:bg-brand-light/40"
    >
      Print / save as PDF
    </button>
  );
}
