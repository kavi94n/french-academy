import { useEffect, useRef, useState } from 'react';
import { formatClock } from '../../lib/exams';

// Compte à rebours d'une épreuve (durée officielle du niveau).
// - Mode entraînement : indicatif ; à zéro, l'élève est prévenu mais peut terminer.
// - Mode examen (`onExpire`) : à zéro, l'épreuve est remise automatiquement avec les réponses
//   déjà données (comme le ramassage des copies).
// `answered` / `questions` : progression affichée à côté du temps.
function ExamTimer({ minutes, onExpire, answered, questions }) {
  const [left, setLeft] = useState(minutes * 60);
  const expire = useRef(onExpire);
  useEffect(() => {
    expire.current = onExpire;
  });

  useEffect(() => {
    const end = Date.now() + minutes * 60 * 1000;
    let done = false;
    const id = setInterval(() => {
      const remaining = Math.round((end - Date.now()) / 1000);
      setLeft(remaining);
      if (remaining <= 0) {
        clearInterval(id);
        if (!done) {
          done = true;
          expire.current?.();
        }
      }
    }, 1000);
    return () => clearInterval(id);
  }, [minutes]);

  const progress = questions ? ` · பதிலளித்தவை: ${answered ?? 0} / ${questions}` : '';
  return (
    <p className={`exam-timer ${left <= 0 ? 'over' : left <= 60 ? 'soon' : ''}`} role="timer" aria-live="off">
      {left > 0
        ? `⏱ மீதமுள்ள நேரம்: ${formatClock(left)} (மொத்தம் ${minutes} நிமிடம்)${progress}`
        : onExpire
          ? '⏱ நேரம் முடிந்தது: இந்தப் பகுதி உங்கள் பதில்களுடன் சமர்ப்பிக்கப்பட்டது.'
          : '⏱ நேரம் முடிந்தது. உண்மையான தேர்வில் இப்போது தாள் சேகரிக்கப்படும்; பதில்களை முடித்துச் சமர்ப்பியுங்கள்.'}
    </p>
  );
}

export default ExamTimer;
