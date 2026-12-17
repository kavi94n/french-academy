// Code d'erreur renvoyé par une fonction Edge ({ error: '…' }), s'il fait partie des codes connus.
// supabase-js met la réponse HTTP d'une fonction en erreur dans error.context.
export async function functionErrorCode(error, known, fallback) {
  try {
    const body = await error.context.json();
    return known.includes(body?.error) ? body.error : fallback;
  } catch {
    return fallback;
  }
}
