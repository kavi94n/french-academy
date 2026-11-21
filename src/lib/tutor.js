import supabase from '../supabase';

// Calls the `ai-tutor` Supabase Edge Function.
// messages: [{ role: 'user' | 'assistant', content: string }]
// Returns { french, tamil } or { error: code }.
export async function askTutor({ messages, level, topic }) {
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
