import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../test/render';

const spoken = vi.hoisted(() => []);
vi.mock('../../lib/speech', async (importOriginal) => ({
  ...(await importOriginal()),
  speakFrench: (text) => spoken.push(text),
  stopSpeaking: () => {}
}));

const { default: ExamDialogue } = await import('./ExamDialogue');
const levels = await Promise.all(['a1', 'a2', 'b1', 'b2'].map((level) => import(`../../data/exams/${level}.js`)));

const STEPS = [
  { who: 'examiner', fr: 'Bonjour, je vous écoute.', ta: 'வணக்கம், சொல்லுங்கள்.' },
  { who: 'learner', ta: 'ஒரு பயணச்சீட்டு கேளுங்கள்.', example: { fr: 'Je voudrais un billet.', ta: 'ஒரு பயணச்சீட்டு வேண்டும்.' } },
  { who: 'examiner', fr: 'Voici votre billet.', ta: 'இதோ உங்கள் பயணச்சீட்டு.' }
];

describe('oral : conversation tour par tour', () => {
  it('l’examinateur parle, l’élève répond (exemple sur demande), puis l’examinateur répond', () => {
    spoken.length = 0;
    renderWithProviders(<ExamDialogue steps={STEPS} />);
    fireEvent.click(screen.getByRole('button', { name: /உரையாடலைத் தொடங்கு/ }));
    expect(spoken).toEqual(['Bonjour, je vous écoute.']);
    expect(screen.getByText('Bonjour, je vous écoute.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /நீங்கள் பதில் சொல்லுங்கள்/ }));
    expect(screen.getByText('ஒரு பயணச்சீட்டு கேளுங்கள்.')).toBeInTheDocument();
    expect(screen.queryByText('Je voudrais un billet.')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /உதாரணம் காட்டு/ }));
    expect(screen.getByText('Je voudrais un billet.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /சொன்னேன்/ }));
    expect(spoken).toEqual(['Bonjour, je vous écoute.', 'Voici votre billet.']);
    fireEvent.click(screen.getByRole('button', { name: /உரையாடலை முடி/ }));
    expect(screen.getByRole('status')).toHaveTextContent('உரையாடல் முடிந்தது');
    fireEvent.click(screen.getByRole('button', { name: /மீண்டும் தொடங்கு/ }));
    expect(screen.getByRole('button', { name: /உரையாடலைத் தொடங்கு/ })).toBeInTheDocument();
  });

  it('données : une conversation par niveau, l’examinateur commence, les tours alternent, tamoul partout', () => {
    for (const mod of levels) {
      const dialogues = mod.default.flatMap((exam) => exam.po.parts).filter((part) => part.dialogue);
      expect(dialogues.length).toBeGreaterThanOrEqual(1);
      for (const { dialogue } of dialogues) {
        expect(dialogue[0].who).toBe('examiner');
        dialogue.forEach((step, index) => {
          if (index > 0) expect(step.who).not.toBe(dialogue[index - 1].who);
          expect(step.ta).toMatch(/[\u0B80-\u0BFF]/);
          if (step.who === 'learner') expect(step.example.ta).toMatch(/[\u0B80-\u0BFF]/);
        });
      }
    }
  });
});
