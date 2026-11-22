// Scénarios THÉORIQUES de coût du tuteur IA, sans aucun appel à l'API (rien n'est mesuré).
// Prix : référence Claude API (cache du 03/11/2026), par million de jetons.
// Écrit docs/COUTS-TUTEUR.md. Run: node scripts/cost-scenarios.mjs
import { writeFileSync } from 'node:fs';

export const PRICES = {
  'claude-opus-5-5': { label: 'Opus 5.5', input: 4, output: 20, cacheRead: 0.2 },
  'claude-haiku-5-5': { label: 'Haiku 5.5', input: 0.1, output: 0.5, cacheRead: null } // lecture du cache : prix non documenté ici -> non utilisé
};

// HYPOTHÈSES (à remplacer par des mesures lors d'un essai budgété).
export const ASSUMPTIONS = {
  eurPerUsd: 0.92, // taux de change supposé, à vérifier au moment de la décision
  premiumPriceEur: 4.99, // prix par défaut de la table plans (TTC supposé)
  daysPerMonth: 30
};

export function messageCost(model, { input, output, cachedShare = 0 }) {
  const p = PRICES[model];
  const cached = p.cacheRead == null ? 0 : input * cachedShare;
  const fresh = input - cached;
  return (fresh * p.input + cached * (p.cacheRead ?? 0) + output * p.output) / 1e6;
}

const usd = (value) => (value < 0.01 ? `${value.toFixed(5)} $` : value < 1 ? `${value.toFixed(3)} $` : `${value.toFixed(2)} $`);

// Volumes par message (entrée = prompt système ~250 jetons + historique ; sortie = réponse + réflexion).
const VOLUMES = [
  { name: 'court (début de conversation)', input: 800, output: 150 },
  { name: 'moyen (estimation de référence)', input: 1500, output: 300 },
  { name: 'long (20 messages d’historique)', input: 3600, output: 600 },
  { name: 'très long (réflexion abondante)', input: 6000, output: 1200 }
];
const USAGE = [
  { name: 'gratuit, maximum (3/jour)', perDay: 3 },
  { name: 'premium, usage léger (5/jour)', perDay: 5 },
  { name: 'premium, usage soutenu (15/jour)', perDay: 15 },
  { name: 'premium, maximum (30/jour)', perDay: 30 }
];
const models = Object.keys(PRICES);
const reference = VOLUMES[1];

if (import.meta.url === `file:///${process.argv[1]?.replace(/\\/g, '/')}` || process.argv[1]?.endsWith('cost-scenarios.mjs')) {
  const perMessage = VOLUMES.map((v) => `| ${v.name} | ${v.input} | ${v.output} | ${models.map((m) => usd(messageCost(m, v))).join(' | ')} | ${usd(messageCost('claude-opus-5-5', { ...v, cachedShare: 0.6 }))} |`);
  const perMonth = USAGE.map((u) => {
    const n = u.perDay * ASSUMPTIONS.daysPerMonth;
    return `| ${u.name} | ${n} | ${models.map((m) => usd(n * messageCost(m, reference))).join(' | ')} |`;
  });
  const premiumUsd = ASSUMPTIONS.premiumPriceEur / ASSUMPTIONS.eurPerUsd;
  const breakEven = models.map((m) => `| ${PRICES[m].label} | ${Math.floor(premiumUsd / messageCost(m, reference))} | ${Math.floor(premiumUsd / messageCost(m, reference) / ASSUMPTIONS.daysPerMonth)} |`);
  const fleet = [100, 1000, 10000].map((students) => {
    // Hypothèse de répartition : 60 % gratuits à 1 message/jour en moyenne, 40 % premium à 5/jour.
    const messages = students * ASSUMPTIONS.daysPerMonth * (0.6 * 1 + 0.4 * 5);
    return `| ${students} | ${Math.round(messages).toLocaleString('fr-FR')} | ${models.map((m) => usd(messages * messageCost(m, reference))).join(' | ')} | ${(students * 0.4 * ASSUMPTIONS.premiumPriceEur).toFixed(0)} € |`;
  });

  writeFileSync('docs/COUTS-TUTEUR.md', `# Coûts théoriques du tuteur IA : Haiku 5.5 et Opus 5.5

Généré par \`node scripts/cost-scenarios.mjs\`. **Calcul théorique, aucun appel à l'API, aucune mesure** : la qualité et la latence ne sont pas comparées ici (essai budgété nécessaire, voir la recommandation). Prix par million de jetons (référence Claude API) : Opus 5.5 = 4 $ entrée, 20 $ sortie, 0,20 $ lecture du cache ; Haiku 5.5 = 0,10 $ entrée, 0,50 $ sortie (prompts ≤ 100 000 jetons). Hors TVA, hors frais Stripe.

Hypothèses : taux 1 $ = ${ASSUMPTIONS.eurPerUsd} € ; prix premium ${ASSUMPTIONS.premiumPriceEur} € ; ${ASSUMPTIONS.daysPerMonth} jours par mois ; volumes de jetons estimés (le tamoul consomme plus de jetons que le français). Formule : (entrée × prix entrée + sortie × prix sortie) / 1 000 000.

## 1. Coût par message
| Volume | Jetons entrée | Jetons sortie | ${models.map((m) => PRICES[m].label).join(' | ')} | Opus 5.5 avec 60 % de l'entrée lue en cache |
|---|---|---|---|---|---|
${perMessage.join('\n')}

## 2. Coût mensuel par élève (volume « moyen »)
| Usage | Messages/mois | ${models.map((m) => PRICES[m].label).join(' | ')} |
|---|---|---|---|
${perMonth.join('\n')}

## 3. Messages couverts par un abonnement premium (${ASSUMPTIONS.premiumPriceEur} €, volume « moyen », coût IA seul)
| Modèle | Messages par mois avant de perdre de l'argent | Soit par jour |
|---|---|---|
${breakEven.join('\n')}

## 4. Coût mensuel total selon le nombre d'élèves actifs
Hypothèse de répartition (à mesurer) : 60 % d'élèves gratuits (1 message/jour en moyenne), 40 % premium (5 messages/jour en moyenne).

| Élèves actifs | Messages/mois | ${models.map((m) => PRICES[m].label).join(' | ')} | Recettes premium (40 %) |
|---|---|---|---|---|
${fleet.join('\n')}

## Lecture
- Avec Opus 5.5, la limite premium actuelle (30/jour) dépasse le seuil de rentabilité : un élève au maximum coûte plus que son abonnement.
- Avec Haiku 5.5, le coût IA reste marginal à toutes les échelles de ce tableau.
- Ces chiffres doivent être remplacés par des mesures réelles (\`usage.input_tokens\`, \`usage.output_tokens\` des réponses) lors d'un essai limité et budgété.
`);
  console.log('docs/COUTS-TUTEUR.md écrit');
}
