"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const revenueOptions = [
  "Moins de CHF 500'000",
  "CHF 500'000 – 1 Mio",
  "CHF 1 – 3 Mio",
  "CHF 3 – 10 Mio",
  "Plus de CHF 10 Mio",
];

const challengeOptions = [
  "Croissance & scale",
  "Pivot stratégique",
  "Performance financière",
  "Organisation & processus",
  "Projet personnel / transmission",
  "Autre",
];

const stageOptions = [
  "Je découvre le concept",
  "Je compare des options",
  "Je suis prêt(e) à échanger avec un expert",
];

export type LeadPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  revenue: string;
  challenge: string;
  stage: string;
  message: string;
};

const inputClass =
  "w-full rounded-xl border border-brand-surface bg-brand-light px-4 py-3 text-sm text-brand-text outline-none transition focus:border-brand-violet focus:ring-2 focus:ring-brand-violet/20";

export function QualificationForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    const payload: LeadPayload = {
      firstName: String(data.get("firstName") ?? "").trim(),
      lastName: String(data.get("lastName") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      company: String(data.get("company") ?? "").trim(),
      role: String(data.get("role") ?? "").trim(),
      revenue: String(data.get("revenue") ?? ""),
      challenge: String(data.get("challenge") ?? ""),
      stage: String(data.get("stage") ?? ""),
      message: String(data.get("message") ?? "").trim(),
    };

    if (
      !payload.firstName ||
      !payload.lastName ||
      !payload.email ||
      !payload.company ||
      !payload.revenue ||
      !payload.challenge ||
      !payload.stage
    ) {
      setError("Veuillez remplir tous les champs obligatoires.");
      setLoading(false);
      return;
    }

    if (payload.revenue === "Moins de CHF 500'000") {
      setError(
        "Ce programme s'adresse aux entreprises avec un chiffre d'affaires d'au moins CHF 500'000.",
      );
      setLoading(false);
      return;
    }

    try {
      sessionStorage.setItem("ab_lead", JSON.stringify(payload));
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      router.push("/confirmation");
    } catch {
      router.push("/confirmation");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Prénom *" htmlFor="firstName">
          <input id="firstName" name="firstName" required className={inputClass} />
        </FormField>
        <FormField label="Nom *" htmlFor="lastName">
          <input id="lastName" name="lastName" required className={inputClass} />
        </FormField>
      </div>

      <FormField label="E-mail *" htmlFor="email">
        <input id="email" name="email" type="email" required className={inputClass} />
      </FormField>

      <FormField label="Téléphone" htmlFor="phone">
        <input id="phone" name="phone" type="tel" className={inputClass} />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Entreprise *" htmlFor="company">
          <input id="company" name="company" required className={inputClass} />
        </FormField>
        <FormField label="Fonction" htmlFor="role">
          <input id="role" name="role" className={inputClass} />
        </FormField>
      </div>

      <FormField label="Chiffre d'affaires *" htmlFor="revenue">
        <select id="revenue" name="revenue" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Sélectionner
          </option>
          {revenueOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Enjeu principal *" htmlFor="challenge">
        <select id="challenge" name="challenge" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Sélectionner
          </option>
          {challengeOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Stade de réflexion *" htmlFor="stage">
        <select id="stage" name="stage" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Sélectionner
          </option>
          {stageOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Message" htmlFor="message">
        <textarea id="message" name="message" rows={3} className={`${inputClass} resize-none`} />
      </FormField>

      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="btn-cta w-full justify-center disabled:opacity-60"
      >
        {loading ? "Envoi…" : "Envoyer ma candidature"}
      </button>

      <p className="text-center text-xs text-brand-muted">Données traitées de manière confidentielle.</p>
    </form>
  );
}

function FormField({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1 block text-sm font-medium text-brand-text">
        {label}
      </label>
      {children}
    </div>
  );
}