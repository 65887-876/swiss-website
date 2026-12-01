# The Advisory Board — Landing page funnel

Landing page optimisée conversion pour **The Advisory Board** (contenu inspiré de [advisoryboard.ch](https://www.advisoryboard.ch)).

## Fonctionnalités

- Tunnel de vente : hero, preuve sociale, mission, programme, experts, FAQ
- **Formulaire de qualification** (`#qualification`) avec filtre CA &lt; CHF 500k
- **Page de confirmation** : `/confirmation`
- API `POST /api/lead` prête pour branchement CRM / e-mail (Make, Zapier, Resend…)
- Design responsive, français (CH)

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Déploiement

Compatible **Vercel** / **Netlify** : déployer le dossier `advisory-board`.