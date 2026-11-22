import supabase from '../supabase';

// The tutor stays off until the ai-tutor function is deployed with its secrets (paid Anthropic API:
// a decision for the project owner). Enable with VITE_TUTOR_ENABLED=true.
export const tutorEnabled = import.meta.env.VITE_TUTOR_ENABLED === 'true';

// Calls the `ai-tutor` Supabase Edge Function.
// messages: [{ role: 'user' | 'assistant', content: string }]
// Returns { french, tamil } or { error: code }.
export async function askTutor({ messages, level, topic }) {
  if (!tutorEnabled) return { error: 'tutor_disabled' };
  const { data, error } = await supabase.functions.invoke('ai-tutor', {
    body: { messages, level, topic }
  });

  if (error) {
    let code = 'tutor_unavailable';
    try {
      const body = await error.context?.json?.();
      if (body?.error) code = body.error;
    } catch {
      // Response body was not JSON.
    }
    return { error: code };
  }

  return { french: data?.french ?? '', tamil: data?.tamil ?? '' };
}
