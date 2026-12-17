import { Link } from 'react-router-dom';

// Résultat d'une unité notée et état de l'enregistrement (mêmes messages que les tests d'étape).
function SaveStatus({ result, pass, saveState }) {
  if (!result) return null;
  const percent = Math.round((result.score / result.total) * 100);
  return (
    <>
      <p className={`hint ${percent >= pass ? 'success' : 'error'}`} role="status">
        {percent >= pass
          ? `🎉 ${percent}% — இந்தப் பயிற்சியில் தேர்ச்சி பெற்றீர்கள்!`
          : `${percent}% — இன்னும் ${pass}% தேவை. மீண்டும் கேட்டு / படித்து முயலுங்கள்.`}
      </p>
      {saveState === 'login' && (
        <p className="hint">உங்கள் மதிப்பெண்ணைச் சேமிக்க <Link to="/connexion">உள்நுழையுங்கள்</Link>.</p>
      )}
      {saveState === 'saving' && <p className="hint">சேமிக்கிறது...</p>}
      {saveState === 'saved-device' && <p className="hint success">✓ இந்த முயற்சி இந்தச் சாதனத்தில் சேமிக்கப்பட்டது.</p>}
      {saveState === 'saved' && <p className="hint success">✓ இந்த முயற்சி உங்கள் கணக்கில் சேமிக்கப்பட்டது.</p>}
      {saveState === 'limit' && <p className="hint error">இன்றைய முயற்சிகளின் வரம்பை அடைந்துவிட்டீர்கள். நாளை மீண்டும் முயலுங்கள்.</p>}
      {saveState === 'error' && <p className="hint error">சேமிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.</p>}
    </>
  );
}

export default SaveStatus;
