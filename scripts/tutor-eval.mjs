// Comparaison Haiku 5.5 / Opus 5.5 du tuteur, avec budget STRICTEMENT plafonné.
//
// PAR DÉFAUT : simulation budgétaire seulement (aucune requête, aucune clé lue). Exemple :
//   node scripts/tutor-eval.mjs
// Options : --models=haiku (Haiku seul, le modèle de production) ou --models=opus ; --only=P- (scénarios
// dont l'identifiant commence par « P- » : les 10 situations de la mission « professeur IA »).
// EXÉCUTION RÉELLE (payante) : refusée tant que TOUTES ces conditions ne sont pas réunies :
//   --execute --authorized-by="<nom du responsable>" --max-usd=<plafond>  et ANTHROPIC_API_KEY définie,
//   et le coût MAXIMAL possible (pire cas : max_tokens atteint à chaque appel) ≤ plafond.
//   Pendant l'exécution, le coût réel (usage renvoyé par l'API) est cumulé ; l'outil s'arrête avant
//   tout appel qui pourrait dépasser le plafond.
// Sorties (evals/out/, ignoré par Git) : plan.json, et en exécution responses-anonymes.csv (modèles
// masqués A/B pour une notation à l'aveugle), correspondance.json, mesures.json.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import process from 'node:process';
import { pathToFileURL } from 'node:url';
import { parseReply, systemPrompt, TUTOR_EFFORT, TUTOR_MAX_TOKENS } from '../supabase/functions/_shared/tutor.ts';
import { PRICES } from './cost-scenarios.mjs';

export const MODELS = ['claude-haiku-5-5', 'claude-opus-5-5'];

// Estimation prudente du nombre de jetons (sans appel) : ~3,5 caractères latins par jeton, et
// 1 jeton par caractère tamoul (l'écriture tamoule est coûteuse). Majoration de 20 %.
export function estimateTokens(text) {
  const tamil = (text.match(/[஀-௿]/g) ?? []).length;
  const other = text.length - tamil;
  return Math.ceil((other / 3.5 + tamil) * 1.2);
}

// Les mêmes instructions que la production, avec le message d'accueil de Claire s'il y en a un.
export const promptFor = (scenario) => systemPrompt(scenario.level, scenario.topic, scenario.opening ?? null);

export function callsFor(scenario) {
  // Un appel par message de l'élève ; l'historique grandit (réponses supposées de 300 caractères).
  return scenario.messages.map((_, index) => {
    const history = scenario.messages.slice(0, index + 1).join('\n') + 'x'.repeat(300 * index);
    return { inputTokens: estimateTokens(promptFor(scenario) + history) };
  });
}

// --models=haiku|opus (par défaut : les deux) et --only=<préfixe d'identifiant>.
export function selection(args, scenarios) {
  const flag = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split('=').slice(1).join('=');
  const wanted = flag('models');
  const models = wanted ? MODELS.filter((model) => wanted.split(',').some((w) => model.includes(w.trim()))) : MODELS;
  const only = flag('only');
  return { models, scenarios: only ? scenarios.filter((s) => s.id.startsWith(only)) : scenarios };
}

export function worstCaseUsd(model, inputTokens) {
  const p = PRICES[model];
  return (inputTokens * p.input + TUTOR_MAX_TOKENS * p.output) / 1e6;
}

export function planBudget(scenarios, models = MODELS) {
  const rows = models.map((model) => {
    const calls = scenarios.flatMap(callsFor);
    const worst = calls.reduce((sum, call) => sum + worstCaseUsd(model, call.inputTokens), 0);
    const typical = calls.reduce((sum, call) => sum + (call.inputTokens * PRICES[model].input + 300 * PRICES[model].output) / 1e6, 0);
    return { model, calls: calls.length, worstUsd: worst, typicalUsd: typical };
  });
  return { rows, worstTotalUsd: rows.reduce((s, r) => s + r.worstUsd, 0), typicalTotalUsd: rows.reduce((s, r) => s + r.typicalUsd, 0) };
}

// Toutes les conditions d'une exécution réelle. Renvoie la liste des refus (vide = autorisé).
export function executionRefusals({ args, env, plan }) {
  const refusals = [];
  const flag = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split('=').slice(1).join('=');
  if (!args.includes('--execute')) refusals.push('--execute absent (simulation seulement)');
  const by = flag('authorized-by');
  if (!by || by.trim().length < 2) refusals.push('--authorized-by="<nom du responsable>" absent');
  const max = Number(flag('max-usd'));
  if (!Number.isFinite(max) || max <= 0) refusals.push('--max-usd=<plafond en dollars> absent ou invalide');
  else if (max > 20) refusals.push('plafond supérieur à 20 $ : refusé par sécurité (modifier l’outil après décision)');
  else if (plan.worstTotalUsd > max) refusals.push(`pire cas ${plan.worstTotalUsd.toFixed(2)} $ > plafond ${max} $`);
  const key = (env.ANTHROPIC_API_KEY ?? '').trim();
  if (!key) refusals.push('ANTHROPIC_API_KEY non définie');
  else if (!key.startsWith('sk-ant-')) refusals.push('ANTHROPIC_API_KEY ne ressemble pas à une clé Anthropic (elle commence par « sk-ant- »)');
  return refusals;
}

async function execute(scenarios, maxUsd, models = MODELS) {
  let Anthropic;
  try {
    ({ default: Anthropic } = await import('@anthropic-ai/sdk'));
  } catch {
    throw new Error('SDK absent : npm install -D --save-exact @anthropic-ai/sdk@<version> (après décision)');
  }
  // Only the key given for this evaluation: never another token found on the computer
  // (ANTHROPIC_AUTH_TOKEN would be sent instead and refused, 401 « Invalid bearer token »).
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY.trim(), authToken: null, maxRetries: 0 });
  const blind = Object.fromEntries(MODELS.map((model, i) => [model, String.fromCharCode(65 + ((i + Math.round(Math.random())) % 2))]));
  let spent = 0;
  const measures = [];
  const csv = ['scenario;situation;niveau;version;tour;message_eleve;reponse_fr;correction;note_ta;question;latence_ms'];
  for (const scenario of scenarios) {
    for (const model of models) {
      // Comme la page : l'accueil de Claire est dans les instructions, et ses tours précédents sont
      // renvoyés sous la forme « réaction + question » (sans les notes tamoules).
      const history = [];
      for (const [turn, message] of scenario.messages.entries()) {
        history.push({ role: 'user', content: message });
        const inputTokens = estimateTokens(promptFor(scenario) + history.map((m) => m.content).join('\n'));
        if (spent + worstCaseUsd(model, inputTokens) > maxUsd) {
          console.log(`ARRÊT : plafond de ${maxUsd} $ atteint (dépensé ${spent.toFixed(4)} $).`);
          return { spent, measures, csv, blind };
        }
        const started = performance.now();
        const response = await client.beta.messages.create({
          model,
          max_tokens: TUTOR_MAX_TOKENS,
          output_config: { effort: TUTOR_EFFORT },
          ...(model === 'claude-opus-5-5' ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' } : {}),
          system: promptFor(scenario),
          messages: history
        });
        const latency = Math.round(performance.now() - started);
        const cost = (response.usage.input_tokens * PRICES[model].input + response.usage.output_tokens * PRICES[model].output) / 1e6;
        spent += cost;
        const text = response.stop_reason === 'refusal' ? '' : response.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n');
        const { french, tamil, correction, question } = parseReply(text);
        history.push({ role: 'assistant', content: [french, question].filter(Boolean).join(' ') || '…' });
        measures.push({ scenario: scenario.id, model, turn, latency, stop: response.stop_reason, input: response.usage.input_tokens, output: response.usage.output_tokens, cost });
        const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
        csv.push([scenario.id, q(scenario.situation ?? ''), scenario.level, blind[model], turn + 1, q(message), q(french), q(correction), q(tamil), q(question), latency].join(';'));
      }
    }
  }
  return { spent, measures, csv, blind };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const all = JSON.parse(readFileSync(new URL('../evals/tutor-scenarios.json', import.meta.url), 'utf8')).scenarios;
  const { models, scenarios } = selection(process.argv.slice(2), all);
  const plan = planBudget(scenarios, models);
  mkdirSync('evals/out', { recursive: true });
  writeFileSync('evals/out/plan.json', JSON.stringify({ date: new Date().toISOString(), scenarios: scenarios.length, ...plan }, null, 1));
  console.log(`Scénarios : ${scenarios.length} ; modèles : ${models.join(', ')}`);
  for (const r of plan.rows) console.log(`${PRICES[r.model].label} : ${r.calls} appels, coût typique ~${r.typicalUsd.toFixed(3)} $, pire cas ${r.worstUsd.toFixed(3)} $`);
  console.log(`Total : typique ~${plan.typicalTotalUsd.toFixed(3)} $, pire cas ${plan.worstTotalUsd.toFixed(3)} $`);
  const refusals = executionRefusals({ args: process.argv.slice(2), env: process.env, plan });
  if (refusals.length) {
    console.log('\nSIMULATION SEULEMENT : aucune requête envoyée.');
    if (process.argv.includes('--execute')) console.log(`Exécution refusée :\n- ${refusals.join('\n- ')}`);
  } else {
    const max = Number(process.argv.find((a) => a.startsWith('--max-usd=')).split('=')[1]);
    const result = await execute(scenarios, max, models);
    writeFileSync('evals/out/responses-anonymes.csv', '﻿' + result.csv.join('\n'));
    writeFileSync('evals/out/correspondance.json', JSON.stringify(result.blind));
    writeFileSync('evals/out/mesures.json', JSON.stringify({ spent: result.spent, measures: result.measures }, null, 1));
    console.log(`Terminé : ${result.spent.toFixed(4)} $ dépensés (plafond ${max} $).`);
  }
}
