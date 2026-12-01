import { Header } from "@/components/Header";
import { QualificationForm } from "@/components/QualificationForm";
import { StickyCta } from "@/components/StickyCta";

const pillars = [
  {
    n: "01",
    title: "Trois experts",
    body: "Stratégie, opérations, finance — et un profil sélectionné pour votre secteur.",
  },
  {
    n: "02",
    title: "Rythme maîtrisé",
    body: "Diagnostic annuel, quatre sessions Advisory Board, coaching entre les rendez-vous.",
  },
  {
    n: "03",
    title: "Exclusivité",
    body: "Sept entreprises simultanées. Une seule par domaine. Accompagnement sans compromis.",
  },
];

const steps = [
  { n: "I", t: "Candidature", d: "Formulaire de qualification — nous vérifions l'adéquation avec le programme." },
  { n: "II", t: "Échange privé", d: "30 minutes, confidentiel, pour aligner attentes et enjeux." },
  { n: "III", t: "Lancement", d: "Diagnostic, équipe d'experts, calendrier des sessions." },
];

const faqs = [
  { q: "Profil recherché", a: "Dirigeants en Suisse, CA ≥ CHF 500'000, engagement 12 mois." },
  { q: "Places", a: "7 entreprises maximum, une par secteur d'activité." },
  { q: "Investissement", a: "CHF 2'000 / mois — sessions intégralement en visioconférence." },
  { q: "Réponse", a: "Sous 48 h ouvrées après votre candidature." },
];

const tickerItems = [
  "120+ dirigeants accompagnés",
  "Patrick Grobéty",
  "Eric Fankhauser",
  "Cottens · Suisse",
  "Stratégie sur mesure",
  "Advisory Board exclusif",
];

const experts = [
  { name: "Patrick Grobéty", role: "Stratégie & croissance" },
  { name: "Eric Fankhauser", role: "Opérations & finance" },
  { name: "Expert dédié", role: "Profil sectoriel sur mesure" },
];

const stats: [string, string][] = [
  ["Experts dédiés", "3"],
  ["Sessions / an", "5"],
  ["Engagement", "12 mois"],
  ["Mensualité", "CHF 2'000"],
];

export default function Home() {
  return (
    <>
      <Header />
      <StickyCta />

      <main className="pb-28 lg:pb-0">
        <section className="grain mesh-hero relative min-h-[100svh] overflow-hidden text-white">
          <div className="pointer-events-none absolute -right-32 top-1/4 h-[420px] w-[420px] rounded-full bg-gold/10 blur-3xl" />
          <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-white/5 blur-3xl" />

          <div className="relative mx-auto flex max-w-7xl flex-col justify-end px-6 pb-20 pt-32 lg:min-h-[100svh] lg:px-10 lg:pb-28 lg:pt-40">
            <div className="fade-up grid gap-16 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-gold">
                  Genève · Suisse romande
                </p>
                <h1 className="mt-6 font-serif text-5xl leading-[1.02] sm:text-6xl lg:text-[5.25rem]">
                  Clarté stratégique pour dirigeants qui n&apos;ont plus de temps à perdre.
                </h1>
                <p className="mt-8 max-w-xl text-base leading-relaxed text-white/60 lg:text-lg">
                  L&apos;opérationnel occupe toute la scène. Nous réunissons trois experts autour de votre
                  table pour prioriser, décider et accélérer la prochaine étape de votre entreprise.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <a href="#candidature" className="btn-gold">
                    Candidater au programme
                  </a>
                  <a href="#programme" className="btn-ghost-light">
                    Découvrir le parcours
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="glass rounded-2xl p-8 lg:p-10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
                    Offre 2026
                  </p>
                  <ul className="mt-8 space-y-6">
                    {stats.map(([label, value]) => (
                      <li key={label} className="flex items-end justify-between border-b border-white/10 pb-4">
                        <span className="text-sm text-white/55">{label}</span>
                        <span className="font-serif text-2xl text-gold">{value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="overflow-hidden border-y border-line bg-charcoal py-3.5" aria-hidden>
          <div className="ticker flex w-max gap-16 whitespace-nowrap px-4">
            {[0, 1].map((copy) => (
              <span key={copy} className="flex items-center gap-16">
                {tickerItems.map((item) => (
                  <span
                    key={`${copy}-${item}`}
                    className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold"
                  >
                    {item}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-2xl font-serif text-4xl leading-tight text-ink lg:text-5xl">
              L&apos;expérience Advisory Board, <span className="italic text-gold-rich">sans compromis</span>.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Pas de contenu générique : des sessions vivantes, un suivi exigeant, une équipe qui connaît
              les réalités du marché suisse.
            </p>
          </div>
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {pillars.map((p) => (
              <article
                key={p.n}
                className="group glass-light relative overflow-hidden rounded-2xl p-10 transition duration-500 hover:shadow-[0_32px_80px_rgba(12,12,13,0.08)]"
              >
                <span className="font-serif text-5xl text-gold/40 transition group-hover:text-gold-rich/60">
                  {p.n}
                </span>
                <h3 className="mt-6 font-serif text-2xl text-ink">{p.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">{p.body}</p>
                <div className="mt-8 h-px w-12 bg-gold transition-all duration-500 group-hover:w-full" />
              </article>
            ))}
          </div>
        </section>

        <section id="programme" className="bg-charcoal py-24 text-white lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Programme</p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight lg:text-5xl">
              Un parcours structuré, pensé pour les dirigeants exigeants.
            </h2>
            <div className="mt-16 grid gap-px bg-white/10 lg:grid-cols-3">
              {steps.map((s) => (
                <div key={s.t} className="bg-charcoal-soft/80 p-10 lg:p-12">
                  <span className="font-serif text-3xl text-gold">{s.n}</span>
                  <h3 className="mt-6 font-serif text-2xl">{s.t}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/55">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="equipe" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="flex flex-col gap-16 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-serif text-4xl text-ink lg:text-5xl">Les experts</h2>
            <p className="max-w-md text-sm leading-relaxed text-muted lg:text-base">
              Une cellule stratégique dédiée, dirigée par Patrick Grobéty et Eric Fankhauser, complétée
              par un expert choisi pour vos enjeux sectoriels.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {experts.map((e) => (
              <div key={e.name} className="rounded-2xl border border-line bg-paper p-8">
                <div className="h-px w-full bg-gradient-to-r from-gold to-transparent" />
                <p className="mt-8 font-serif text-3xl text-ink">{e.name}</p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-rich">
                  {e.role}
                </p>
              </div>
            ))}
          </div>
          <blockquote className="mt-20 max-w-3xl">
            <p className="font-serif text-3xl leading-snug text-ink lg:text-4xl">
              « Prendre des risques calculés pour résoudre des problèmes réels. »
            </p>
            <footer className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
              Yves Daccord
            </footer>
          </blockquote>
        </section>

        <section id="candidature" className="border-t border-line bg-paper-elevated py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-rich">
                Candidature privée
              </p>
              <h2 className="mt-4 font-serif text-4xl text-ink lg:text-5xl">
                Qualifions votre profil en quelques minutes.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted lg:text-base">
                Échange confidentiel, réponse sous 48 h. Si le programme n&apos;est pas adapté, nous vous
                orientons vers la meilleure option.
              </p>
              <ul className="mt-10 space-y-3 border-l-2 border-gold pl-6 text-sm text-ink-soft">
                <li>Siège ou activité en Suisse</li>
                <li>Chiffre d&apos;affaires ≥ CHF 500&apos;000</li>
                <li>Engagement minimum 12 mois</li>
              </ul>
            </div>
            <div className="glass-light rounded-3xl p-8 sm:p-10 lg:p-12">
              <QualificationForm />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-28 lg:px-10 lg:pb-32">
          <h2 className="font-serif text-3xl text-ink lg:text-4xl">Informations</h2>
          <dl className="mt-12 divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <div key={f.q} className="grid gap-2 py-8 sm:grid-cols-12 sm:gap-8">
                <dt className="font-serif text-xl text-ink sm:col-span-4">{f.q}</dt>
                <dd className="text-sm leading-relaxed text-muted sm:col-span-8">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="border-t border-line bg-charcoal py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <div>
            <p className="font-serif text-2xl">
              The Advisory <span className="italic text-gold">Board</span>
            </p>
            <p className="mt-3 text-sm text-white/45">Accompagnement stratégique · Suisse</p>
          </div>
          <div className="text-right text-sm text-white/55">
            <p>Rte de la Croix 10</p>
            <p>CH-1741 Cottens</p>
            <a href="mailto:contact@advisoryboard.ch" className="mt-4 inline-block text-gold hover:text-white">
              contact@advisoryboard.ch
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}