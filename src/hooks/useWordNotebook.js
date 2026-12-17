import { useEffect, useState } from 'react';
import { getWords, subscribeWords } from '../lib/word-notebook';

// Liste des mots du carnet, mise à jour dès qu'un mot est ajouté ou retiré.
export function useWordNotebook() {
  const [words, setWords] = useState(getWords);
  useEffect(() => subscribeWords(() => setWords(getWords())), []);
  return words;
}
