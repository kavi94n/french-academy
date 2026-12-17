import { describe, expect, it, vi } from 'vitest';

const rpc = vi.hoisted(() => vi.fn());
vi.mock('../supabase', () => ({ default: { rpc } }));
const { reportErrorMessage, reportPage, reportParams, submitErrorReport } = await import('./error-report');

describe('signalement d’erreur', () => {
  it('adresse de la page : sans paramètres, encodée, sûre', () => {
    expect(reportPage('/cours/A1/8')).toBe('/cours/A1/8');
    expect(reportPage('/histoires/marche-du-samedi?x=1#y')).toBe('/histoires/marche-du-samedi');
    expect(reportPage('/conjugaison/être')).toBe('/conjugaison/%C3%AAtre');
    expect(reportPage('javascript:alert(1)')).toBe('/');
  });

  it('paramètres : catégorie connue, textes coupés et nettoyés', () => {
    const params = reportParams({ pathname: '/aide', category: 'inconnue', comment: '  x  ', excerpt: '   ' });
    expect(params).toEqual({ p_page: '/aide', p_category: 'other', p_comment: 'x', p_excerpt: null });
    expect(reportParams({ pathname: '/', category: 'audio', comment: 'a'.repeat(2000) }).p_comment).toHaveLength(1000);
  });

  it('envoi par la fonction du serveur ; commentaire vide refusé sans appel', async () => {
    rpc.mockResolvedValueOnce({ data: 42, error: null });
    expect(await submitErrorReport({ pathname: '/cours/A1/8', category: 'french', comment: 'faute', excerpt: 'Je parle.' })).toEqual({ id: 42 });
    expect(rpc).toHaveBeenCalledWith('submit_error_report', { p_page: '/cours/A1/8', p_category: 'french', p_comment: 'faute', p_excerpt: 'Je parle.' });
    rpc.mockClear();
    expect((await submitErrorReport({ pathname: '/', comment: ' ' })).error).toBeTruthy();
    expect(rpc).not.toHaveBeenCalled();
  });

  it('messages tamouls : limite du jour, réseau, autre', () => {
    expect(reportErrorMessage({ message: 'error_report_limit' })).toContain('20');
    expect(reportErrorMessage({ message: 'Failed to fetch' })).toContain('இணைய');
    expect(reportErrorMessage({ message: 'boom' })).toContain('அனுப்ப முடியவில்லை');
  });
});
