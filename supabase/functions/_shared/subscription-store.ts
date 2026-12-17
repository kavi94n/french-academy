// Ligne public.subscriptions d'un élève authentifié, lue et écrite avec service_role : les élèves ne
// peuvent que lire cette table (migration 20261125000000_subscriptions.sql).
// Utilisé par stripe-checkout et delete-account. Une base qui ne répond pas lève une erreur.

import type { SubscriptionStore } from "./checkout.ts";

// deno-lint-ignore no-explicit-any
export function subscriptionStore(admin: any, userId: string): SubscriptionStore {
  const read = async () => {
    const { data, error } = await admin
      .from("subscriptions")
      .select("status, current_period_end, stripe_customer_id, stripe_subscription_id")
      .eq("user_id", userId)
      .maybeSingle();
    if (error) throw new Error(`base ${error.code}`);
    return data;
  };
  return {
    read,
    async claimCustomer(customerId) {
      // Écrit seulement si aucun client n'est enregistré : deux demandes simultanées gardent le même.
      const { data, error } = await admin
        .from("subscriptions")
        .update({ stripe_customer_id: customerId })
        .eq("user_id", userId)
        .is("stripe_customer_id", null)
        .select("stripe_customer_id");
      if (error) throw new Error(`base ${error.code}`);
      if (data?.length) return customerId;
      let row = await read();
      if (!row) {
        // Aucune ligne (compte sans essai) : formule vide, aucun droit.
        const { error: insertError } = await admin
          .from("subscriptions")
          .insert({ user_id: userId, plan_id: "free", status: "expired", stripe_customer_id: customerId });
        if (insertError && insertError.code !== "23505") throw new Error(`base ${insertError.code}`);
        row = await read();
      }
      if (!row?.stripe_customer_id) throw new Error("client Stripe non enregistré");
      return row.stripe_customer_id;
    },
  };
}
