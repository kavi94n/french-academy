import SpeakButton from '../SpeakButton';

// Liste de phrases françaises avec leur traduction tamoule et un bouton d'écoute.
function PhraseList({ items, level }) {
  return (
    <ul className="skill-phrases">
      {items.map((item) => (
        <li key={item.fr}>
          <span lang="fr"><strong>{item.fr}</strong></span> <SpeakButton text={item.fr} level={level} />
          <br />
          <span className="hint">{item.ta}</span>
        </li>
      ))}
    </ul>
  );
}

export default PhraseList;
