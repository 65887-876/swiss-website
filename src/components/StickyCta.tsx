"use client";

export function StickyCta() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-brand-surface/80 bg-white/95 p-3 shadow-[0_-8px_32px_rgba(0,0,0,0.08)] backdrop-blur-lg lg:hidden">
      <a href="#candidature" className="btn-cta flex w-full justify-center py-3.5 text-sm">
        Candidater — places limitées
      </a>
    </div>
  );
}