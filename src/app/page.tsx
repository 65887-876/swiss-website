import { Header } from "@/components/Header";
import { QualificationForm } from "@/components/QualificationForm";
import { StickyCta } from "@/components/StickyCta";

const trustStats = [
  { value: "120+", label: "Dirigeants accompagnés" },
  { value: "3", label: "Experts dédiés" },
  { value: "48h", label: "Délai de réponse" },
];

const pains = [
  "Vous êtes pris dans l'opérationnel et reportez les décisions stratégiques.",
  "Vous manquez de recul pour prioriser croissance, pivot ou transmission.",
  "Vous voulez un conseil exigeant, pas un rapport de plus.",
];

const solutions = [
  {
    title: "Processus & opérations",
    text: "Optimisez vos flux et gagnez en efficacité sans perdre en agilité.",
    icon: "◆",
  },
  {
    title: "Performance financière",
    text: "Sécurisez vos indicateurs et anticipez les mouvements du marché.",
    icon: "◇",
  },
  {
    title: "Technologie",
    text: "Restez compétitif face à l'évolution technologique de votre secteur.",
    icon: "○",
  },
];

const steps = [
  { n: "1", title: "Candidature", desc: "Formulaire de qualification — nous vérifions l'adéquation." },
  { n: "2", title: "Échange 30 min", desc: "Appel confidentiel, sans engagement." },
  { n: "3", title: "Démarrage", desc: "Diagnostic, experts assignés, calendrier des sessions." },
];

const missionBlocks = [
  {
    id: "mission",
    title: "Mission",
    body: "Accompagner les dirigeants submergés par le quotidien pour franchir une nouvelle étape.",
  },
  {
    id: "cible",
    title: "Profil",
    body: "Chefs d'entreprise en Suisse — CA ≥ CHF 500'000.- / an.",
  },
  {
    id: "accompagnement",
    title: "Format",
    list: ["3 experts", "1 diagnostic / an", "4 Advisory Boards / an", "100 % visio"],
  },
  {
    id: "experts",
    title: "Experts",
    list: ["Patrick Grobéty", "Eric Fankhauser", "+ 1 expert sectoriel"],
  },
  {
    id: "conditions",
    title: "Conditions",
    list: ["7 entreprises max.", "12 mois minimum", "CHF 2'000.- / mois"],
  },
];

const faqs = [
  {
    q: "Pourquoi seulement 7 entreprises ?",
    a: "Pour garantir un accompagnement exclusif et un conseil réellement personnalisé.",
  },
  {
    q: "Et si je n'ai pas encore CHF 500k de CA ?",
    a: "Le programme cible ce seuil ; nous pouvons vous orienter vers une autre offre si besoin.",
  },
  {
    q: "Que se passe-t-il après le formulaire ?",
    a: "Analyse sous 48 h ouvrées, puis un échange de 30 minutes si votre profil correspond.",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <StickyCta />

      <main className="pb-24 lg:pb-0">
        {/* HERO */}
        <section id="accueil" className="relative overflow-hidden bg-brand-gradient section-pad pt-28 sm:pt-36">
          <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
          <div className="glow-orb -left-20 top-20 h-72 w-72 bg-brand-1/40" />
          <div className="glow-orb right-0 top-1/3 h-96 w-96 bg-brand-0/30" />

          <div className="section-container relative grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-brand-violet/30 bg-brand-violet/10 px-4 py-1.5 text-sm font-medium text-brand-violet">
                <span className="pulse-dot h-2 w-2 rounded-full bg-emerald-400" />
                + 120 entrepreneurs accompagnés en Suisse
              </p>
              <h1 className="section-title mt-6">
                Passez à la <span className="text-brand-violet">prochaine étape</span> de votre entreprise
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
                Trois experts dédiés, sessions structurées, décisions plus claires. Le programme pensé pour
                les dirigeants qui n&apos;ont plus de temps à perdre.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#candidature" className="btn-cta">
                  Réserver mon échange gratuit
                </a>
                <a href="#programme" className="btn-outline">
                  Voir le programme
                </a>
              </div>
              <div className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
                {trustStats.map((s) => (
                  <div key={s.label}>
                    <p className="text-2xl font-bold text-white sm:text-3xl">{s.value}</p>
                    <p className="mt-1 text-xs text-white/50 sm:text-sm">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="card-offer">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-cta">Offre limitée</p>
                <p className="mt-2 text-3xl font-bold">7 places ouvertes</p>
                <p className="mt-1 text-sm text-white/60">Une entreprise par secteur d&apos;activité</p>
                <ul className="mt-8 space-y-3 text-sm text-white/80">
                  <li className="flex gap-3">
                    <Check /> Sessions Advisory Board sur mesure
                  </li>
                  <li className="flex gap-3">
                    <Check /> Patrick Grobéty & Eric Fankhauser
                  </li>
                  <li className="flex gap-3">
                    <Check /> CHF 2&apos;000.- / mois · 12 mois
                  </li>
                </ul>
                <a href="#candidature" className="btn-primary mt-8 w-full text-center text-sm">
                  Vérifier mon éligibilité
                </a>
                <p className="mt-4 text-center text-xs text-white/45">Réponse sous 48 h · confidentiel</p>
              </div>
            </div>
          </div>
        </section>

        {/* PAIN */}
        <section className="border-y border-line bg-brand-dark/80 section-pad">
          <div className="section-container">
            <p className="section-label">Vous vous reconnaissez ?</p>
            <h2 className="section-title max-w-2xl">Le quotidien vous empêche de piloter la stratégie</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {pains.map((p) => (
                <div key={p} className="rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm leading-relaxed text-white/75">
                  {p}
                </div>
              ))}
            </div>
            <a href="#candidature" className="btn-outline mt-10">
              Je veux reprendre le contrôle
            </a>
          </div>
        </section>

        {/* STATS */}
        <section id="contexte" className="section-pad">
          <div className="section-container flex flex-col items-start justify-between gap-8 rounded-3xl border border-brand-violet/20 bg-gradient-to-r from-brand-purple/20 to-transparent p-8 sm:flex-row sm:items-center sm:p-12">
            <div>
              <p className="text-6xl font-bold text-brand-violet">
                6<sup className="text-2xl">e</sup>
              </p>
              <p className="mt-1 text-xl font-semibold">rang mondial — Digital Platform Economy</p>
              <p className="mt-2 max-w-md text-sm text-white/60">
                La Suisse offre un terreau idéal pour structurer votre prochaine phase de croissance.
              </p>
            </div>
            <a href="#candidature" className="btn-cta shrink-0">
              Candidater maintenant
            </a>
          </div>
        </section>

        {/* SOLUTIONS */}
        <section id="solutions" className="bg-brand-gradient section-pad">
          <div className="section-container">
            <p className="section-label">Solutions</p>
            <h2 className="section-title">Une cellule stratégique à votre service</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {solutions.map((s) => (
                <article key={s.title} className="card-dark group">
                  <span className="text-2xl text-brand-violet">{s.icon}</span>
                  <h3 className="mt-4 text-xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* STEPS */}
        <section className="section-pad">
          <div className="section-container">
            <p className="section-label">Parcours candidat</p>
            <h2 className="section-title">3 étapes pour rejoindre le programme</h2>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {steps.map((s) => (
                <div key={s.n} className="relative rounded-2xl border border-white/10 bg-white/5 p-8">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-violet/20 text-lg font-bold text-brand-violet">
                    {s.n}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-white/60">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROGRAMME */}
        <section id="programme" className="scroll-mt-24 bg-white section-pad text-brand-text">
          <div className="section-container">
            <p className="section-label !text-brand-1">Programme</p>
            <h2 className="section-title-dark">Tout en un coup d&apos;œil</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {missionBlocks.map((block) => (
                <article key={block.id} id={block.id} className="card-light scroll-mt-28">
                  <h3 className="font-semibold text-brand-purple">{block.title}</h3>
                  {"body" in block && block.body && (
                    <p className="mt-2 text-sm text-brand-muted">{block.body}</p>
                  )}
                  {"list" in block && block.list && (
                    <ul className="mt-3 space-y-1.5 text-sm">
                      {block.list.map((item) => (
                        <li key={item} className="flex gap-2 text-brand-text">
                          <span className="text-brand-violet">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERTS */}
        <section id="experts" className="scroll-mt-24 bg-brand-gradient section-pad">
          <div className="section-container">
            <p className="section-label">Experts</p>
            <h2 className="section-title">Les visages derrière votre conseil</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                { name: "Patrick Grobéty", role: "Stratégie & croissance", init: "PG" },
                { name: "Eric Fankhauser", role: "Opérations & finance", init: "EF" },
                { name: "Expert sectoriel", role: "Choisi pour vous", init: "+" },
              ].map((e) => (
                <div key={e.name} className="card-dark text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand-violet to-brand-purple text-xl font-bold">
                    {e.init}
                  </div>
                  <p className="mt-4 text-lg font-semibold">{e.name}</p>
                  <p className="mt-1 text-sm text-brand-violet">{e.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TÉMOIGNAGE */}
        <section id="temoignage" className="border-y border-line section-pad">
          <div className="section-container max-w-3xl text-center">
            <p className="text-5xl text-brand-violet/40">&ldquo;</p>
            <blockquote className="text-xl font-medium leading-relaxed text-white sm:text-2xl">
              L&apos;entrepreneuriat, c&apos;est avant tout prendre des risques calculés pour apporter des
              solutions innovantes à des problèmes réels.
            </blockquote>
            <footer className="mt-6">
              <p className="font-semibold">Yves Daccord</p>
              <p className="text-sm text-white/50">Ex-DG Croix-Rouge Internationale</p>
            </footer>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white section-pad text-brand-text">
          <div className="section-container max-w-3xl">
            <p className="section-label !text-brand-1">Objections</p>
            <h2 className="section-title-dark">Questions fréquentes</h2>
            <dl className="mt-8 space-y-6">
              {faqs.map((f) => (
                <div key={f.q} className="border-b border-brand-surface pb-6">
                  <dt className="font-semibold">{f.q}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-brand-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CANDIDATURE — conversion focal point */}
        <section id="candidature" className="scroll-mt-20 bg-brand-light section-pad">
          <div className="section-container">
            <div className="mb-12 text-center">
              <p className="section-label !text-brand-cta">Dernière étape</p>
              <h2 className="section-title-dark mx-auto max-w-2xl">
                Qualifiez votre candidature en <span className="text-brand-purple">2 minutes</span>
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-brand-muted">
                Plus de formulaires perdus : chaque demande est lue par notre équipe. Places limitées à 7
                entreprises.
              </p>
            </div>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <FormIntro />
                <a href="#candidature" className="btn-cta mt-8 hidden w-full justify-center lg:inline-flex">
                  Commencer maintenant
                </a>
              </div>
              <div className="form-shell lg:col-span-7">
                <QualificationForm />
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-brand-gradient section-pad">
          <div className="section-container text-center">
            <h2 className="section-title mx-auto max-w-2xl">
              Prêt à clarifier votre stratégie avec trois experts ?
            </h2>
            <a href="#candidature" className="btn-cta mt-8">
              Je candidate au programme
            </a>
          </div>
        </section>

        <section id="contact" className="bg-white section-pad">
          <div className="section-container flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-semibold text-brand-text">The Advisory Board</p>
              <p className="mt-1 text-sm text-brand-muted">Rte de la Croix 10 · CH-1741 Cottens</p>
            </div>
            <a href="mailto:contact@advisoryboard.ch" className="font-medium text-brand-0 hover:text-brand-1">
              contact@advisoryboard.ch
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8 text-center text-sm text-white/40">
        © {new Date().getFullYear()} The Advisory Board · Suisse
      </footer>
    </>
  );
}

function Check() {
  return (
    <svg className="mt-0.5 h-5 w-5 shrink-0 text-brand-violet" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function FormIntro() {
  return (
    <div className="space-y-6">
      {[
        { title: "Confidentiel", desc: "Vos données ne sont jamais partagées." },
        { title: "48 h", desc: "Réponse garantie en jours ouvrés." },
        { title: "Sans pression", desc: "Échange sans engagement à cette étape." },
      ].map((item) => (
        <div key={item.title} className="flex gap-4 rounded-xl border border-brand-surface bg-white p-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-light text-sm font-bold text-brand-purple">
            ✓
          </span>
          <div>
            <p className="font-semibold text-brand-text">{item.title}</p>
            <p className="text-sm text-brand-muted">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}