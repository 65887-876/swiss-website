"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { LeadPayload } from "@/components/QualificationForm";

export default function ConfirmationPage() {
  const [lead, setLead] = useState<LeadPayload | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("ab_lead");
      if (raw) setLead(JSON.parse(raw) as LeadPayload);
    } catch {
      /* ignore */
    }
  }, []);

  const firstName = lead?.firstName ?? "vous";

  return (
    <div className="grain mesh-hero flex min-h-screen flex-col text-white">
      <header className="px-6 py-8 text-center lg:px-10">
        <Link href="/" className="font-serif text-2xl">
          The Advisory <span className="italic text-gold">Board</span>
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="glass w-full max-w-lg rounded-3xl p-10 text-center sm:p-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Confirmé</p>
          <h1 className="mt-4 font-serif text-4xl">Merci, {firstName}.</h1>
          <p className="mt-5 text-sm leading-relaxed text-white/60">
            Votre candidature est enregistrée. Notre équipe vous contacte sous{" "}
            <span className="text-white">48 h ouvrées</span>
            {lead?.email ? (
              <>
                {" "}
                à <span className="text-gold">{lead.email}</span>
              </>
            ) : null}
            .
          </p>
          <Link href="/" className="btn-gold mt-10 w-full py-3.5">
            Retour à l&apos;accueil
          </Link>
        </div>
      </main>
    </div>
  );
}