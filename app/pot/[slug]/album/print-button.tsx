"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-full border border-neutral-300 px-6 py-3 font-semibold"
    >
      Print / save as PDF
    </button>
  );
}
