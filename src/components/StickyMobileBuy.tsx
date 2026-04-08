"use client";

export default function StickyMobileBuy() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-sp-navy/95 backdrop-blur-xl border-t border-white/10 px-4 py-3">
      <a
        href="#"
        className="btn-primary w-full py-3.5 rounded-full text-sm font-semibold tracking-wide flex items-center justify-center gap-2"
      >
        Get Your Board &mdash;{" "}
        <s className="text-white/50 font-normal">$69.99</s> $49.99
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </a>
    </div>
  );
}
