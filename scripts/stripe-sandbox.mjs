// Banc d'essai des fonctions stripe-checkout et stripe-webhook : exécute leur VRAI code (index.ts) dans
// Node, avec un faux Stripe et une fausse base en mémoire. Aucun réseau : toute autre adresse échoue.
import { createHmac } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';

export const USER = '11111111-1111-4111-8111-111111111111';
export const EMAIL = 'eleve@test.invalid';
const SECRET = 'whsec_test_fictif_0123456789';
const PERIOD_END = Math.floor(Date.now() / 1000) + 20 * 86_400;

export const PLANS = [
  { id: 'cours', stripe_price_id: 'price_cours', price_cents: 999 },
  { id: 'standard', stripe_price_id: 'price_standard', price_cents: 2498 },
  { id: 'premium', stripe_price_id: 'price_premium', price_cents: 3998 }
];

// ---------------------------------------------------------------- faux Stripe
export class FakeStripe {
  customers = [];
  subscriptions = [];
  sessions = [];
  calls = [];
  fail = null; // (méthode, chemin) => true : Stripe indisponible pour cette requête
  onCall = null; // crochet : agir pendant qu'une requête est en cours
  #n = 0;
  #keys = new Map();

  id(prefix) { return `${prefix}_${String(++this.#n).padStart(4, '0')}`; }

  subscribe({ id = this.id('sub'), customer = 'cus_1', plan = 'standard', status = 'active', user = USER, created = ++this.#n, cancelAtEnd = false, price } = {}) {
    const sub = {
      id, customer, status, created, cancel_at_period_end: cancelAtEnd, metadata: user ? { user_id: user } : {},
      items: { data: [{ price: { id: price ?? `price_${plan}` }, current_period_end: PERIOD_END }] }
    };
    this.subscriptions.push(sub);
    return sub;
  }

  // L'élève paie sur la page Stripe. Refusé si la session a été fermée.
  pay(url) {
    const session = this.sessions.find((s) => s.url === url);
    if (session?.status !== 'open') return null;
    session.status = 'complete';
    if (!session.customer) {
      session.customer = this.id('cus');
      this.customers.push({ id: session.customer, email: session.params.get('customer_email') });
    }
    return this.subscribe({
      customer: session.customer, price: session.params.get('line_items[0][price]'),
      user: session.params.get('subscription_data[metadata][user_id]')
    });
  }

  async fetch(url, init = {}) {
    const { host, pathname, searchParams } = new URL(url);
    if (host !== 'api.stripe.com') throw new Error(`réseau interdit dans les tests : ${host}`);
    const method = init.method ?? 'GET';
    const path = pathname.replace('/v1/', '');
    this.calls.push(`${method} ${path}`);
    await new Promise((resolve) => setImmediate(resolve)); // laisse l'autre onglet avancer
    if (this.fail?.(method, path)) return Response.json({ error: { code: 'api_error' } }, { status: 503 });
    const params = new URLSearchParams(init.body ?? '');
    const result = this.#answer(method, path, searchParams, params, new Headers(init.headers).get('Idempotency-Key'));
    await this.onCall?.(method, path);
    return result;
  }

  #answer(method, path, query, params, key) {
    const list = (all) => {
      const start = query.get('starting_after') ? all.findIndex((x) => x.id === query.get('starting_after')) + 1 : 0;
      const limit = Number(query.get('limit') ?? 10);
      return Response.json({ object: 'list', data: structuredClone(all.slice(start, start + limit)), has_more: all.length > start + limit });
    };
    const missing = () => Response.json({ error: { code: 'resource_missing' } }, { status: 404 });
    if (method === 'GET' && path === 'customers') return list(this.customers.filter((c) => c.email === query.get('email')));
    if (method === 'POST' && path === 'customers') {
      if (key && this.#keys.has(key)) return Response.json(this.#keys.get(key));
      const customer = { id: this.id('cus'), email: params.get('email'), metadata: { user_id: params.get('metadata[user_id]') } };
      this.customers.push(customer);
      if (key) this.#keys.set(key, customer);
      return Response.json(customer);
    }
    if (method === 'GET' && path === 'subscriptions') {
      const all = query.get('status') === 'all';
      return list(this.subscriptions.filter((s) => s.customer === query.get('customer') && (all || s.status !== 'canceled')));
    }
    if (method === 'GET' && path.startsWith('subscriptions/')) {
      const sub = this.subscriptions.find((s) => s.id === path.split('/')[1]);
      return sub ? Response.json(sub) : missing();
    }
    if (method === 'GET' && path === 'checkout/sessions') {
      return list(this.sessions.filter((s) => s.customer === query.get('customer') && s.status === query.get('status')).map(({ params: _p, ...s }) => s).reverse());
    }
    if (method === 'POST' && path === 'checkout/sessions') {
      const id = this.id('cs');
      const session = { id, url: `https://checkout.test/${id}`, status: 'open', created: Math.floor(Date.now() / 1000), customer: params.get('customer'), params };
      this.sessions.push(session);
      return Response.json({ id, url: session.url, created: session.created });
    }
    const expire = path.match(/^checkout\/sessions\/(\w+)\/expire$/);
    if (method === 'POST' && expire) {
      const session = this.sessions.find((s) => s.id === expire[1]);
      if (session?.status !== 'open') return Response.json({ error: { code: null } }, { status: 400 });
      session.status = 'expired';
      return Response.json({ id: session.id, status: 'expired' });
    }
    return missing();
  }

  get open() { return this.sessions.filter((s) => s.status === 'open'); }
}

// ---------------------------------------------------------------- fausse base (droits de 20261125000000_subscriptions.sql)
export class FakeDatabase {
  row = { user_id: USER, plan_id: 'trial', status: 'trialing', current_period_end: null, cancel_at_period_end: false, stripe_customer_id: null, stripe_subscription_id: null, updated_at: 'v0' };
  fail = null; // (table, opération) => true
  deletedAccount = false; // compte supprimé : la clé étrangère refuse l'insertion
  #version = 0;

  client(_url, key) {
    const service = key === 'cle-service';
    return {
      auth: { getUser: async () => ({ data: { user: { id: USER, email: EMAIL } }, error: null }) },
      from: (table) => this.#query(table, service)
    };
  }

  #query(table, service) {
    const filters = [];
    let op = 'select';
    let values = null;
    let single = false;
    const run = async () => {
      await new Promise((resolve) => setImmediate(resolve));
      if (this.fail?.(table, op)) return { data: null, error: { code: 'XX000' } };
      if (op !== 'select' && !service) return { data: null, error: { code: '42501' } };
      const rows = table === 'plans' ? PLANS : this.row ? [this.row] : [];
      const found = rows.filter((row) => filters.every(([column, value]) => (row[column] ?? null) === value));
      let data = found;
      if (op === 'update') for (const row of found) Object.assign(row, values, { updated_at: `v${++this.#version}` });
      if (op === 'insert' || op === 'upsert') {
        if (this.deletedAccount) return { data: null, error: { code: '23503' } };
        if (this.row && op === 'insert') return { data: null, error: { code: '23505' } };
        this.row = { current_period_end: null, stripe_customer_id: null, stripe_subscription_id: null, ...this.row, ...values, updated_at: `v${++this.#version}` };
        data = [this.row];
      }
      data = structuredClone(data);
      return { data: single ? data[0] ?? null : data, error: null };
    };
    const builder = {
      select: () => builder,
      eq: (column, value) => { filters.push([column, value]); return builder; },
      is: (column, value) => { filters.push([column, value]); return builder; },
      update: (v) => { op = 'update'; values = v; return builder; },
      insert: (v) => { op = 'insert'; values = v; return builder; },
      upsert: (v) => { op = 'upsert'; values = v; return builder; },
      maybeSingle: () => { single = true; return builder; },
      then: (resolve, reject) => run().then(resolve, reject)
    };
    return builder;
  }
}

// ---------------------------------------------------------------- chargement des vraies fonctions
const ENV = {
  STRIPE_SECRET_KEY: 'cle-stripe-fictive', STRIPE_WEBHOOK_SECRET: SECRET, SITE_URL: 'https://fa.example', ALLOWED_ORIGINS: 'https://fa.example',
  SUPABASE_URL: 'http://supabase.invalid', SUPABASE_ANON_KEY: 'cle-publique', SUPABASE_SERVICE_ROLE_KEY: 'cle-service'
};

let current = null; // { stripe, database } du test en cours

async function loadFunction(name) {
  const url = new URL(`../supabase/functions/${name}/index.ts`, import.meta.url);
  const source = readFileSync(url, 'utf8')
    .replace(/import \{ createClient \} from "npm:@supabase\/supabase-js@2";/, 'const createClient = globalThis.__createClient;')
    .replace(/from "(\.\.\/_shared\/[^"]+)"/g, (_all, path) => `from ${JSON.stringify(new URL(path, url).href)}`);
  const folder = mkdtempSync(join(tmpdir(), 'fa-stripe-'));
  let handler;
  globalThis.__createClient = (...args) => current.database.client(...args);
  globalThis.Deno = { env: { get: (key) => ENV[key] }, serve: (fn) => { handler = fn; } };
  try {
    const file = join(folder, 'index.mts');
    writeFileSync(file, source);
    await import(pathToFileURL(file).href);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
  return handler;
}

const checkoutHandler = await loadFunction('stripe-checkout');
const webhookHandler = await loadFunction('stripe-webhook');

export function sandbox() {
  const stripe = new FakeStripe();
  const database = new FakeDatabase();
  const logs = [];
  current = { stripe, database };
  globalThis.fetch = (url, init) => stripe.fetch(String(url), init);
  console.error = (...args) => logs.push(args.join(' '));
  return {
    stripe,
    database,
    logs,
    alerts: () => logs.filter((line) => line.includes('ALERTE')),
    async checkout(plan) {
      const response = await checkoutHandler(new Request('http://f/stripe-checkout', {
        method: 'POST', headers: { Origin: 'https://fa.example', Authorization: 'Bearer jeton', 'Content-Type': 'application/json' }, body: JSON.stringify({ plan_id: plan })
      }));
      return { status: response.status, ...(await response.json()) };
    },
    async webhook(sub, type = 'customer.subscription.updated') {
      const body = JSON.stringify({ id: 'evt', type, data: { object: sub } });
      const t = Math.floor(Date.now() / 1000);
      const v1 = createHmac('sha256', SECRET).update(`${t}.${body}`).digest('hex');
      const response = await webhookHandler(new Request('http://f/stripe-webhook', { method: 'POST', headers: { 'Stripe-Signature': `t=${t},v1=${v1}` }, body }));
      return { status: response.status, text: await response.text() };
    }
  };
}

const realFetch = globalThis.fetch;
const realError = console.error;
export function restore() {
  globalThis.fetch = realFetch;
  console.error = realError;
}
process.on('exit', restore);
