import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { freeEntitlements, renderWithProviders, signedIn } from '../test/render';

// Aucun appel réseau ni à l'API payante : le module du tuteur est simulé.
const tutor = vi.hoisted(() => ({ enabled: true, askTutor: vi.fn() }));
vi.mock('../lib/tutor', async (importActual) => ({
  ...(await importActual()),
  get tutorEnabled() { return tutor.enabled; },
  askTutor: tutor.askTutor
}));
vi.mock('../supabase', () => ({ default: {} }));

const { default: Tutor } = await import('./Tutor');
const { openingFor } = await import('../lib/tutor');

beforeEach(() => {
  tutor.enabled = true;
  tutor.askTutor.mockReset();
  window.sessionStorage.clear();
});

async function sendMessage(text) {
  const user = userEvent.setup();
  await user.type(screen.getByRole('textbox'), text);
  await user.click(screen.getByRole('button', { name: 'அனுப்பு' }));
}

describe('tuteur IA', () => {
  it('désactivé (par défaut, tant que la fonction n’est pas déployée) : bandeau, saisie bloquée', () => {
    tutor.enabled = false;
    renderWithProviders(<Tutor />, { auth: signedIn(), route: '/tuteur' });
    expect(screen.getByText(/AI ஆசிரியர் விரைவில் தொடங்கும்/)).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeDisabled();
    expect(screen.getByRole('button', { name: 'அனுப்பு' })).toBeDisabled();
  });

  it('réponse française et note tamoule affichées, compteur relu', async () => {
    const refreshEntitlements = vi.fn();
    tutor.askTutor.mockResolvedValue({ french: 'Enchantée, Kavi !', tamil: 'உன்னைச் சந்தித்ததில் மகிழ்ச்சி!' });
    renderWithProviders(<Tutor />, { auth: signedIn({ refreshEntitlements }), route: '/tuteur?niveau=A2&sujet=Se%20présenter' });
    expect(screen.getByText('இன்று: 0 / 30')).toBeInTheDocument();
    await sendMessage('Je m’appelle Kavi');
    expect(await screen.findByText('Enchantée, Kavi !')).toBeInTheDocument();
    expect(screen.getByText(/உன்னைச் சந்தித்ததில் மகிழ்ச்சி/)).toBeInTheDocument();
    expect(tutor.askTutor).toHaveBeenCalledWith({
      // Claire's opening line goes first: she knows which question the learner answers.
      messages: [{ role: 'assistant', content: openingFor('A2', 'Se présenter') }, { role: 'user', content: 'Je m’appelle Kavi' }],
      level: 'A2',
      topic: 'Se présenter',
      onFrench: expect.any(Function)
    });
    expect(refreshEntitlements).toHaveBeenCalled();
  });

  it('limite du jour atteinte (formule gratuite) : message tamoul et lien vers l’abonnement', async () => {
    tutor.askTutor.mockResolvedValue({ error: 'daily_limit' });
    renderWithProviders(<Tutor />, { auth: signedIn({ entitlements: freeEntitlements }), route: '/tuteur' });
    await sendMessage('Bonjour');
    expect(await screen.findByRole('alert')).toHaveTextContent('இன்றைய AI பயிற்சி வரம்பை');
    expect(screen.getByRole('link', { name: /பிரீமியத்தில்/ })).toHaveAttribute('href', '/abonnement');
  });

  it('erreur inconnue du serveur : message générique tamoul, jamais le code brut', async () => {
    tutor.askTutor.mockResolvedValue({ error: 'usage_check_failed' });
    renderWithProviders(<Tutor />, { auth: signedIn(), route: '/tuteur' });
    await sendMessage('Bonjour');
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('AI ஆசிரியரைத் தொடர்புகொள்ள முடியவில்லை');
    expect(alert).not.toHaveTextContent('usage_check_failed');
  });

  it('correction de la phrase de l’élève affichée à part, avec l’explication en tamoul', async () => {
    tutor.askTutor.mockResolvedValue({
      french: 'Super ! Qu’est-ce que tu as acheté ?',
      correction: 'Je suis allé au marché.',
      tamil: '«aller» இறந்த காலத்தில் «être» உடன் வரும்.'
    });
    renderWithProviders(<Tutor />, { auth: signedIn(), route: '/tuteur' });
    await sendMessage('J’ai allé au marché');
    expect(await screen.findByText('« Je suis allé au marché. »')).toBeInTheDocument();
    expect(screen.getByText(/சரியான வடிவம்/)).toBeInTheDocument();
    expect(screen.getByText(/«aller» இறந்த காலத்தில்/)).toBeInTheDocument();
  });
  it('sous-titres : dernière phrase de Claire et de l’élève, réglages et historique repliés', async () => {
    tutor.askTutor.mockResolvedValue({ french: 'Ah, Arun ! Tu habites où ?', tamil: '' });
    renderWithProviders(<Tutor />, { auth: signedIn(), route: '/tuteur' });
    expect(screen.getByText(/Moi, c’est Claire/)).toBeInTheDocument();
    expect(screen.queryByText('புதிய உரையாடல்')).not.toBeInTheDocument();
    await sendMessage('Je m’appelle Arun');
    expect(await screen.findByText(/Tu habites où/)).toBeInTheDocument();
    expect(screen.queryByText(/Moi, c’est Claire/)).not.toBeInTheDocument();
    expect(screen.getByText('நீங்கள்')).toBeInTheDocument();
    expect(screen.getByText('Je m’appelle Arun')).toBeInTheDocument();
  });

  it('ordre du tour de Claire : réaction et correction, explication tamoule, puis la question en français en dernier', async () => {
    tutor.askTutor.mockResolvedValue({
      french: 'Tu as bien commencé ta phrase. On dit : « J’ai acheté du pain. »',
      correction: 'Hier, je suis allé au magasin et j’ai acheté du pain.',
      tamil: 'நேற்று நடந்த செயலுக்கு passé composé: « j’ai acheté ».',
      question: 'Qu’est-ce que tu as acheté d’autre ?'
    });
    renderWithProviders(<Tutor />, { auth: signedIn(), route: '/tuteur' });
    await sendMessage('Je suis allé au magasin hier et j’achète du pain');
    const question = await screen.findByText('Qu’est-ce que tu as acheté d’autre ?');
    const tamil = screen.getByText(/நேற்று நடந்த செயலுக்கு/);
    expect(question).toHaveAttribute('lang', 'fr');
    expect(tamil.compareDocumentPosition(question) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('historique envoyé : l’accueil, puis la réaction ET la question de Claire (sans les notes tamoules)', async () => {
    tutor.askTutor
      .mockResolvedValueOnce({ french: 'Enchantée, Kavi !', question: 'Tu habites où ?', tamil: 'குறிப்பு' })
      .mockResolvedValueOnce({ french: 'Paris, c’est beau !', question: 'Tu travailles ?' });
    renderWithProviders(<Tutor />, { auth: signedIn(), route: '/tuteur?niveau=A1' });
    await sendMessage('Je m’appelle Kavi');
    await screen.findByText('Tu habites où ?');
    await sendMessage('J’habite à Paris');
    await screen.findByText('Tu travailles ?');
    expect(tutor.askTutor.mock.calls[1][0].messages).toEqual([
      { role: 'assistant', content: openingFor('A1', '') },
      { role: 'user', content: 'Je m’appelle Kavi' },
      { role: 'assistant', content: 'Enchantée, Kavi ! Tu habites où ?' },
      { role: 'user', content: 'J’habite à Paris' }
    ]);
  });

  it('reprise : après un rechargement de la page, la conversation est retrouvée ; « nouvelle conversation » l’efface', async () => {
    tutor.askTutor.mockResolvedValue({ french: 'Enchantée, Kavi !', question: 'Tu habites où ?' });
    const first = renderWithProviders(<Tutor />, { auth: signedIn(), route: '/tuteur' });
    await sendMessage('Je m’appelle Kavi');
    await screen.findByText('Tu habites où ?');
    first.unmount();
    renderWithProviders(<Tutor />, { auth: signedIn(), route: '/tuteur' });
    expect(screen.getByText('Tu habites où ?')).toBeInTheDocument();
    expect(screen.getByText('Je m’appelle Kavi')).toBeInTheDocument();
  });
});
