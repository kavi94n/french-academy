import { act, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { launchVisitor, renderWithProviders, signedIn, signedOut } from '../test/render';
import examsA1 from '../data/exams/a1';

vi.mock('../supabase', () => ({ default: {} }));
vi.mock('../lib/assessments', () => ({ saveAssessmentResult: vi.fn() }));
const { saveAssessmentResult } = await import('../lib/assessments');
const { default: MockExam } = await import('./MockExam');

const exam = examsA1[0];

async function open(route, auth = signedIn()) {
  await act(async () => {
    renderWithProviders(<MockExam />, { auth, route, path: '/cours/:niveau/examen-blanc/:examId' });
  });
}

// Répond à toutes les questions d'une épreuve de compréhension (bonnes réponses si `right`).
async function answerSection(user, section, right) {
  for (const exercise of section.exercises) {
    for (const question of exercise.questions) {
      const fieldset = screen.getByText(question.fr).closest('fieldset');
      const option = right ? question.answer : (question.answer + 1) % question.options.length;
      await user.click(within(fieldset).getAllByRole('button')[option]);
    }
  }
}

async function gradeAll(user, choice) {
  for (const group of screen.getAllByRole('group').filter((el) => el.classList.contains('self-grid-row'))) {
    await user.click(within(group).getByLabelText(choice));
  }
}

describe('examen blanc (étape 5)', () => {
  it('présentation : quatre épreuves, durées A1, règle de réussite, avertissement', async () => {
    await open('/cours/A1/examen-blanc/1');
    expect(await screen.findByRole('heading', { level: 1, name: 'A1 மாதிரித் தேர்வு 1 (DELF வகை)' })).toBeInTheDocument();
    expect(screen.getByRole('note')).toHaveTextContent('அதிகாரப்பூர்வ DELF தேர்வுத் தாள் அல்ல');
    const rows = within(screen.getByRole('table')).getAllByRole('row');
    expect(rows).toHaveLength(5);
    expect(rows[1]).toHaveTextContent('20 நிமிடம்');
    expect(rows[4]).toHaveTextContent('5–7 நிமிடம் (+ 10 நிமிடத் தயாரிப்பு)');
    expect(screen.getByText(/100க்கு குறைந்தது 50/)).toBeInTheDocument();
  });

  it('B2 verrouillé pour un visiteur hors période gratuite', async () => {
    await open('/cours/B2/examen-blanc/1', signedOut);
    expect(screen.getByRole('heading', { name: /B2 நிலைக்குச் சந்தா தேவை/ })).toBeInTheDocument();
  });

  it('examen inconnu : page introuvable', async () => {
    await open('/cours/A1/examen-blanc/9');
    expect(await screen.findByText('இந்தப் பக்கம் கிடைக்கவில்லை.')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'தேர்வைத் தொடங்கு' })).not.toBeInTheDocument();
  });

  it('parcours complet : quatre épreuves, bilan selon la règle du DELF, tentative enregistrée', async () => {
    const user = userEvent.setup();
    saveAssessmentResult.mockReset().mockResolvedValue({ error: null, passed: false, limitReached: false });
    await open('/cours/A1/examen-blanc/1');
    await user.click(await screen.findByLabelText(/பயிற்சி முறை/));
    await user.click(screen.getByRole('button', { name: 'தேர்வைத் தொடங்கு' }));

    // 1. Compréhension de l'oral : tout juste → 25/25.
    expect(screen.getByRole('heading', { level: 2, name: /பகுதி 1 \/ 4/ })).toBeInTheDocument();
    expect(screen.getByRole('timer')).toHaveTextContent('20 நிமிடம்');
    await answerSection(user, exam.co, true);
    await user.click(screen.getByRole('button', { name: 'இந்தப் பகுதியைச் சமர்ப்பி' }));
    expect(screen.getByText(/25 \/ 25/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'அடுத்த பகுதி →' }));

    // 2. Compréhension des écrits : remise sans réponse → 0/25.
    expect(screen.getByRole('heading', { level: 2, name: /பகுதி 2 \/ 4/ })).toBeInTheDocument();
    expect(screen.getByText(/பதிலளிக்காத கேள்விகள்: 14/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'இந்தப் பகுதியைச் சமர்ப்பி' }));
    await user.click(screen.getByRole('button', { name: 'அடுத்த பகுதி →' }));

    // 3. Production écrite : grille « oui » partout → 25/25 (estimation).
    expect(screen.getByRole('heading', { level: 2, name: /பகுதி 3 \/ 4/ })).toBeInTheDocument();
    await user.type(screen.getByLabelText(/உங்கள் உரை/), 'Salut Thomas, samedi je fais une fête.');
    await user.click(screen.getByRole('button', { name: /எழுதி முடித்தேன்/ }));
    const next = screen.getByRole('button', { name: 'அடுத்த பகுதி →' });
    expect(next).toBeDisabled();
    await gradeAll(user, 'ஆம், முழுமையாக');
    expect(screen.getByText('மதிப்பிடப்பட்ட மதிப்பெண்: 25 / 25')).toBeInTheDocument();
    await user.click(next);

    // 4. Production orale : grille « non » partout → 0/25.
    expect(screen.getByRole('heading', { level: 2, name: /பகுதி 4 \/ 4/ })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /பேசி முடித்தேன்/ }));
    await gradeAll(user, 'இல்லை');
    await user.click(screen.getByRole('button', { name: 'முடிவைக் காட்டு →' }));

    expect(screen.getByRole('heading', { name: '📊 உங்கள் முடிவு' })).toBeInTheDocument();
    expect(screen.getByText('50 / 100')).toBeInTheDocument();
    expect(screen.getByText(/மொத்தம் போதுமானது, ஆனால் ஒரு பகுதியில்/)).toBeInTheDocument();
    expect(saveAssessmentResult).toHaveBeenCalledWith({
      kind: 'level_exam',
      level: 'A1',
      ref: 'A1-blanc-1',
      score: 50,
      total: 100,
      skillScores: { co: { score: 25, total: 25 }, ce: { score: 0, total: 25 }, pe: { score: 25, total: 25 }, po: { score: 0, total: 25 } },
      durationSeconds: expect.any(Number)
    });
    expect(await screen.findByText('✓ இந்த முயற்சி உங்கள் கணக்கில் சேமிக்கப்பட்டது.')).toBeInTheDocument();
  }, 20000); // parcours complet dans jsdom : plus long que 5 s quand toute la suite tourne

  it('visiteur (période gratuite) : le bilan invite à se connecter, rien n’est envoyé', async () => {
    const user = userEvent.setup();
    saveAssessmentResult.mockReset();
    await open('/cours/A1/examen-blanc/1', launchVisitor);
    await user.click(await screen.findByLabelText(/பயிற்சி முறை/));
    await user.click(screen.getByRole('button', { name: 'தேர்வைத் தொடங்கு' }));
    for (let i = 0; i < 2; i += 1) {
      await user.click(screen.getByRole('button', { name: 'இந்தப் பகுதியைச் சமர்ப்பி' }));
      await user.click(screen.getByRole('button', { name: 'அடுத்த பகுதி →' }));
    }
    await user.click(screen.getByRole('button', { name: /எழுதி முடித்தேன்/ }));
    await gradeAll(user, 'ஓரளவு');
    await user.click(screen.getByRole('button', { name: 'அடுத்த பகுதி →' }));
    await user.click(screen.getByRole('button', { name: /பேசி முடித்தேன்/ }));
    await gradeAll(user, 'ஓரளவு');
    await user.click(screen.getByRole('button', { name: 'முடிவைக் காட்டு →' }));
    expect(screen.getByRole('link', { name: 'உள்நுழையுங்கள்' })).toHaveAttribute('href', '/connexion');
    expect(saveAssessmentResult).not.toHaveBeenCalled();
  }, 20000); // parcours complet dans jsdom : plus long que 5 s quand toute la suite tourne

  it('mode examen : écoute document par document, aucune correction avant la fin, auto-évaluation différée', async () => {
    const user = userEvent.setup();
    saveAssessmentResult.mockReset().mockResolvedValue({ error: null, passed: true, limitReached: false });
    await open('/cours/A1/examen-blanc/1');
    expect(await screen.findByLabelText(/தேர்வு முறை/)).toBeChecked(); // mode examen par défaut
    await user.click(screen.getByRole('button', { name: 'தேர்வைத் தொடங்கு' }));
    expect(screen.getByText(/Examen blanc/, { selector: '.exam-mode-badge *' })).toBeInTheDocument();

    // 1. Oral : sans aucune voix (jsdom), chaque document est signalé et montré un par un.
    await user.click(await screen.findByRole('button', { name: /கேட்டலைத் தொடங்கு/ }));
    for (const [e, exercise] of exam.co.exercises.entries()) {
      expect(screen.getByRole('heading', { level: 3, name: new RegExp(`${e + 1} / ${exam.co.exercises.length}`) })).toBeInTheDocument();
      expect(screen.getByRole('alert')).toHaveTextContent('பிரெஞ்சு ஒலியை இயக்க முடியவில்லை');
      for (const question of exercise.questions) {
        const fieldset = screen.getByText(question.fr).closest('fieldset');
        await user.click(within(fieldset).getAllByRole('button')[question.answer]);
      }
      await user.click(screen.getByRole('button', { name: 'அடுத்த ஆவணம் →' }));
    }
    await user.click(screen.getByRole('button', { name: 'இந்தப் பகுதியைச் சமர்ப்பி' }));
    expect(screen.queryByText(/சரியான விடைகள்/)).not.toBeInTheDocument();

    // 2. Écrits : remise directe, pas de correction.
    expect(screen.getByRole('heading', { level: 2, name: /பகுதி 2 \/ 4/ })).toBeInTheDocument();
    await answerSection(user, exam.ce, true);
    await user.click(screen.getByRole('button', { name: 'இந்தப் பகுதியைச் சமர்ப்பி' }));
    expect(screen.queryByText(/சரியான விடைகள்/)).not.toBeInTheDocument();

    // 3 et 4. Productions : pas de modèle pendant l'épreuve.
    await user.type(screen.getByLabelText(/உங்கள் உரை/), 'Salut Thomas, samedi je fais une fête.');
    expect(screen.queryByText('💬 மாதிரி')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'எழுதி முடித்தேன்: அடுத்த பகுதி →' }));
    await user.click(screen.getByRole('button', { name: 'பேசி முடித்தேன் →' }));

    // Auto-évaluation à la fin, texte conservé.
    expect(screen.getByRole('heading', { level: 2, name: /சுய மதிப்பீடு/ })).toBeInTheDocument();
    expect(screen.getByLabelText(/உங்கள் உரை/)).toHaveValue('Salut Thomas, samedi je fais une fête.');
    await gradeAll(user, 'ஆம், முழுமையாக');
    await user.click(screen.getByRole('button', { name: 'அடுத்த பகுதி →' }));
    await gradeAll(user, 'இல்லை');
    await user.click(screen.getByRole('button', { name: 'முடிவைக் காட்டு →' }));

    expect(screen.getByRole('heading', { name: '📊 உங்கள் முடிவு' })).toBeInTheDocument();
    expect(screen.getByText('75 / 100')).toBeInTheDocument();
    expect(saveAssessmentResult).toHaveBeenCalledWith(expect.objectContaining({
      ref: 'A1-blanc-1', score: 75,
      skillScores: { co: { score: 25, total: 25 }, ce: { score: 25, total: 25 }, pe: { score: 25, total: 25 }, po: { score: 0, total: 25 } }
    }));
    // Corrections disponibles seulement maintenant.
    await user.click(screen.getByText(/திருத்தங்களைப் பார்/));
    expect(screen.getAllByText(/✓ சரி/).length).toBeGreaterThan(0);
  }, 20000); // parcours complet dans jsdom : plus long que 5 s quand toute la suite tourne

  it('une seule épreuve (entraînement ciblé) : note sur 25, rien n’est enregistré', async () => {
    const user = userEvent.setup();
    saveAssessmentResult.mockReset();
    await open('/cours/A1/examen-blanc/1');
    await user.click(await screen.findByLabelText(/பயிற்சி முறை/));
    await user.click(screen.getByLabelText(/Compréhension des écrits/));
    await user.click(screen.getByRole('button', { name: 'தேர்வைத் தொடங்கு' }));
    expect(screen.getByRole('heading', { level: 2, name: /பகுதி 1 \/ 1/ })).toBeInTheDocument();
    await answerSection(user, exam.ce, true);
    await user.click(screen.getByRole('button', { name: 'இந்தப் பகுதியைச் சமர்ப்பி' }));
    await user.click(screen.getByRole('button', { name: 'அடுத்த பகுதி →' }));
    expect(screen.getByText('25 / 25', { selector: 'strong' })).toBeInTheDocument();
    expect(screen.getByText(/இந்த முடிவு சேமிக்கப்படவில்லை/)).toBeInTheDocument();
    expect(saveAssessmentResult).not.toHaveBeenCalled();
  });
});
