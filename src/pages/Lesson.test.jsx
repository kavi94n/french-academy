import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { freeEntitlements, launchVisitor, renderWithProviders, signedIn, signedOut } from '../test/render';

// Contenu réel des leçons, mais chargement contrôlé (pour simuler un échec réseau).
// Comme le vrai chargeur : promesse mise en cache par niveau (exigé par use()), échec conservé jusqu'à
// forgetFailedLevel() (bouton « réessayer »).
const loader = vi.hoisted(() => ({ fail: 0, cache: new Map(), failed: new Set() }));
// Titre affiché dans un intitulé plus long (français d'abord, tamoul entre parenthèses).
const titled = (text) => new RegExp(String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

vi.mock('../data/content-loader', async (importOriginal) => {
  const real = await importOriginal();
  return {
    ...real,
    loadLevelLessons: (level) => {
      if (!loader.cache.has(level)) {
        const promise = loader.fail > 0
          ? (loader.fail--, Promise.reject(new Error('réseau coupé (simulé)')))
          : real.loadLevelLessons(level);
        promise.catch(() => loader.failed.add(level));
        loader.cache.set(level, promise);
      }
      return loader.cache.get(level);
    },
    forgetFailedLevel: (level) => {
      if (loader.failed.delete(level)) loader.cache.delete(level);
    }
  };
});
vi.mock('../lib/progress', () => ({ saveLessonResult: vi.fn() }));

const { saveLessonResult } = await import('../lib/progress');
const { lessonsByLevel } = await import('../data/lessons');
const { default: Lesson } = await import('./Lesson');

const LESSON = lessonsByLevel.A1.find((lesson) => lesson.id === 1);

// React 19 : un composant suspendu par use() doit être rendu dans un act attendu.
async function openLesson(route, auth = signedOut) {
  let view;
  await act(async () => {
    view = renderWithProviders(<Lesson />, { auth, route, path: '/cours/:niveau/:lessonId' });
  });
  return view;
}

async function answerQuiz(user, correctCount) {
  for (const [index, question] of LESSON.quiz.entries()) {
    const fieldset = screen.getByText(new RegExp(`^${index + 1}\\. `)).closest('fieldset');
    const option = index < correctCount ? question.answer : (question.answer + 1) % question.options.length;
    await user.click(within(fieldset).getAllByRole('button')[option]);
  }
  await user.click(screen.getByRole('button', { name: 'விடைகளைச் சரிபாருங்கள்' }));
}

beforeEach(() => {
  loader.fail = 0;
  loader.cache.clear();
  loader.failed.clear();
  saveLessonResult.mockReset();
});

describe('page de leçon', () => {
  it('leçon inexistante : page 404, sans charger de contenu', async () => {
    await openLesson('/cours/A1/9999');
    expect(screen.getByText('404')).toBeInTheDocument();
    await openLesson('/cours/C1/1');
    expect(screen.getAllByText('404')).toHaveLength(2);
  });

  it('charge le contenu du niveau puis affiche explication, vocabulaire et quiz', async () => {
    await openLesson('/cours/A1/1', signedIn());
    expect(await screen.findByRole('heading', { level: 1, name: titled(LESSON.french) }, { timeout: 5000 })).toBeInTheDocument();
    expect(screen.getByText(LESSON.explanation[0])).toBeInTheDocument();
    // Les mots français sont des boutons séparés (dictionnaire au toucher) : on compare le texte entier.
    expect(screen.getAllByText((_, element) => element?.textContent === LESSON.vocabulary[0].fr).length).toBeGreaterThan(0);
    expect(screen.getByText(`1. ${LESSON.quiz[0].fr ?? LESSON.quiz[0].question}`)).toBeInTheDocument();
  });

  it('visiteur (période gratuite) : invité à se connecter, aucun enregistrement', async () => {
    const user = userEvent.setup();
    await openLesson('/cours/A1/1', launchVisitor);
    await screen.findByRole('heading', { level: 1 }, { timeout: 5000 });
    await answerQuiz(user, LESSON.quiz.length);
    expect(screen.getByRole('link', { name: 'உள்நுழையுங்கள்' })).toBeInTheDocument();
    expect(saveLessonResult).not.toHaveBeenCalled();
  });

  it('élève connecté : résultat enregistré, message « sauvegardé »', async () => {
    const user = userEvent.setup();
    saveLessonResult.mockResolvedValue({ error: null, improved: true });
    await openLesson('/cours/A1/1', signedIn());
    await screen.findByRole('heading', { level: 1 }, { timeout: 5000 });
    await answerQuiz(user, 2);
    expect(saveLessonResult).toHaveBeenCalledWith(expect.objectContaining({
      level: 'A1', lessonId: 1, score: 2, total: LESSON.quiz.length
    }));
    expect(await screen.findByText('✓ உங்கள் முன்னேற்றம் சேமிக்கப்பட்டது!')).toBeInTheDocument();
  });

  it('élève connecté : score non amélioré, message « meilleur score conservé »', async () => {
    const user = userEvent.setup();
    saveLessonResult.mockResolvedValue({ error: null, improved: false });
    await openLesson('/cours/A1/1', signedIn());
    await screen.findByRole('heading', { level: 1 }, { timeout: 5000 });
    await answerQuiz(user, 1);
    expect(await screen.findByText('உங்கள் முந்தைய சிறந்த மதிப்பெண் வைத்திருக்கப்பட்டது.')).toBeInTheDocument();
  });

  it('erreur d’enregistrement : message d’erreur', async () => {
    const user = userEvent.setup();
    saveLessonResult.mockResolvedValue({ error: { message: 'invalid lesson result' }, improved: false });
    await openLesson('/cours/A1/1', signedIn());
    await screen.findByRole('heading', { level: 1 }, { timeout: 5000 });
    await answerQuiz(user, 0);
    expect(await screen.findByText('சேமிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.')).toBeInTheDocument();
  });

  it('échec du téléchargement du contenu : message, puis nouvel essai réussi', async () => {
    const user = userEvent.setup();
    loader.fail = 1;
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {}); // erreur attendue, journalisée par React
    await openLesson('/cours/A1/1', signedIn());
    expect(await screen.findByText(/பாடத்தை ஏற்ற முடியவில்லை/, {}, { timeout: 5000 })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'மீண்டும் முயலுங்கள்' }));
    expect(await screen.findByRole('heading', { level: 1, name: titled(LESSON.french) }, { timeout: 5000 })).toBeInTheDocument();
    errors.mockRestore();
  });

  it('navigation : lien vers la leçon suivante du programme', async () => {
    await openLesson('/cours/A1/1', signedIn());
    await screen.findByRole('heading', { level: 1 }, { timeout: 5000 });
    await waitFor(() => expect(screen.getAllByRole('link').some((link) => /→$/.test(link.textContent))).toBe(true));
  });
});

describe('accès par formule (essai de 24 h, puis accès payant uniquement)', () => {
  const B1 = lessonsByLevel.B1[0];

  it('visiteur : leçon verrouillée avec l’offre « 24 h gratuites »', async () => {
    await openLesson(`/cours/B1/${B1.id}`);
    expect(screen.getByRole('heading', { name: /B1 நிலைக்குச் சந்தா தேவை/ })).toBeInTheDocument();
    expect(screen.getByText(/24 மணிநேரம் இலவசம்/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'இலவசமாகப் பதிவு செய்யுங்கள்' })).toHaveAttribute('href', '/inscription');
    expect(screen.queryByRole('heading', { name: titled(B1.title) })).not.toBeInTheDocument();
  });

  it('élève en essai : B1 ouvert', async () => {
    await openLesson(`/cours/B1/${B1.id}`, signedIn());
    expect(await screen.findByRole('heading', { name: titled(B1.title) })).toBeInTheDocument();
  });

  it('essai terminé sans paiement : même A1 est verrouillé', async () => {
    await openLesson('/cours/A1/1', signedIn({ entitlements: freeEntitlements }));
    expect(screen.getByRole('heading', { name: /A1 நிலைக்குச் சந்தா தேவை/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'சந்தா விவரங்கள்' })).toHaveAttribute('href', '/abonnement');
  });

  it('essai terminé (formule gratuite) : B1 verrouillé, lien vers l’abonnement', async () => {
    await openLesson(`/cours/B1/${B1.id}`, signedIn({ entitlements: freeEntitlements }));
    expect(screen.getByRole('link', { name: 'சந்தா விவரங்கள்' })).toHaveAttribute('href', '/abonnement');
    expect(screen.queryByRole('heading', { name: titled(B1.title) })).not.toBeInTheDocument();
  });

  it('droits en cours de chargement : ni contenu ni verrou affiché trop tôt', async () => {
    await openLesson(`/cours/B1/${B1.id}`, signedIn({ entitlements: null, entitlementsLoading: true }));
    expect(screen.getByText('ஏற்றுகிறது...')).toBeInTheDocument();
    expect(screen.queryByText('🔒')).not.toBeInTheDocument();
  });

  it('droits illisibles (panne) : l’élève connecté n’est pas bloqué', async () => {
    await openLesson(`/cours/B1/${B1.id}`, signedIn({ entitlements: null }));
    expect(await screen.findByRole('heading', { name: titled(B1.title) })).toBeInTheDocument();
  });
});

describe('période de lancement gratuite', () => {
  const B2 = lessonsByLevel.B2[0];
  const launch = { active: true, starts_at: '2026-11-01T00:00:00Z', ends_at: '2026-12-01T00:00:00Z' };

  it('active : un visiteur ouvre B2 sans verrou', async () => {
    await openLesson(`/cours/B2/${B2.id}`, { ...signedOut, launchOffer: launch });
    expect(await screen.findByRole('heading', { name: titled(B2.title) })).toBeInTheDocument();
  });

  it('active : un élève en formule gratuite ouvre B2', async () => {
    await openLesson(`/cours/B2/${B2.id}`, signedIn({ entitlements: freeEntitlements, launchOffer: launch }));
    expect(await screen.findByRole('heading', { name: titled(B2.title) })).toBeInTheDocument();
  });

  it('inactive : verrou habituel', async () => {
    await openLesson(`/cours/B2/${B2.id}`, { ...signedOut, launchOffer: { ...launch, active: false } });
    expect(screen.getByRole('heading', { name: /B2 நிலைக்குச் சந்தா தேவை/ })).toBeInTheDocument();
  });
});
