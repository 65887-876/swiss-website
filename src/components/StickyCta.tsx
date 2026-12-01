"use client";

export function StickyCta() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-line bg-paper-elevated/90 p-4 backdrop-blur-lg lg:hidden">
      <a href="#candidature" className="btn-gold flex w-full py-4">
        Réserver un échange privé
      </a>
    </div>
  );
}