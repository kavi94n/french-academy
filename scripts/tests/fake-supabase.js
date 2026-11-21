// Faux client Supabase, utilisé UNIQUEMENT par scripts/test-hardening.mjs (jamais par l'application).
// Il enregistre les appels et renvoie la réponse préparée par le test : aucun accès réseau.
const state = (globalThis.__fakeSupabase ??= { calls: [], next: { data: null, error: null } });

function result() {
  return Promise.resolve(state.next);
}

const fake = {
  rpc(name, args) {
    state.calls.push({ type: 'rpc', name, args });
    return result();
  },
  from(table) {
    const call = { type: 'from', table, steps: [] };
    state.calls.push(call);
    const builder = {
      select(columns) {
        call.steps.push(['select', columns]);
        return builder;
      },
      order(column, options) {
        call.steps.push(['order', column, options]);
        return result();
      },
      upsert(row) {
        call.steps.push(['upsert', row]);
        return result();
      },
      insert(row) {
        call.steps.push(['insert', row]);
        return result();
      },
      update(row) {
        call.steps.push(['update', row]);
        return builder;
      },
      eq(column, value) {
        call.steps.push(['eq', column, value]);
        return builder;
      },
      maybeSingle() {
        call.steps.push(['maybeSingle']);
        return result();
      }
    };
    return builder;
  }
};

export default fake;
