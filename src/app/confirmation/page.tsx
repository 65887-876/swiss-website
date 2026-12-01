"use client";

import Image from "next/image";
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
    <div className="bg-brand-gradient flex min-h-screen flex-col">
      <header className="px-6 py-6 text-center">
        <Link href="/">
          <Image
            src="https://www.advisoryboard.ch/wp-content/uploads/2025/01/logo-light-768x231.png"
            alt="The Advisory Board"
            width={160}
            height={48}
            className="mx-auto h-10 w-auto"
          />
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="card-dark w-full max-w-lg p-10 text-center">
          <p className="text-sm font-semibold text-brand-violet">Confirmation</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">Merci, {firstName}</h1>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Votre candidature a bien été enregistrée. Nous vous recontactons sous 48 h ouvrées
            {lead?.email ? (
              <>
                {" "}
                à <span className="text-brand-violet">{lead.email}</span>
              </>
            ) : null}
            .
          </p>
          <Link href="/" className="btn-primary mt-8 w-full justify-center text-sm">
            Retour à l&apos;accueil
          </Link>
        </div>
      </main>
    </div>
  );
}