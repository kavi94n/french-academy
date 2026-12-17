import { useEffect, useRef, useState } from 'react';

const supported = typeof window !== 'undefined'
  && typeof window.MediaRecorder !== 'undefined'
  && Boolean(navigator.mediaDevices?.getUserMedia);

// Enregistrer sa voix pour se réécouter et se comparer au modèle. L'enregistrement reste dans le
// navigateur (adresse locale « blob: ») : il n'est jamais envoyé ni conservé après la page.
function Recorder() {
  const [state, setState] = useState('idle'); // idle | recording | error
  const [url, setUrl] = useState(null);
  const recorderRef = useRef(null);
  const urlRef = useRef(null);

  useEffect(() => () => {
    recorderRef.current?.stream?.getTracks().forEach((track) => track.stop());
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
  }, []);

  if (!supported) {
    return <p className="hint">இந்த உலாவியில் குரலைப் பதிவு செய்ய முடியாது; சத்தமாகப் பேசிப் பயிற்சி செய்யுங்கள்.</p>;
  }

  async function start() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new window.MediaRecorder(stream);
      const chunks = [];
      recorder.ondataavailable = (event) => chunks.push(event.data);
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        if (urlRef.current) URL.revokeObjectURL(urlRef.current);
        urlRef.current = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || 'audio/webm' }));
        setUrl(urlRef.current);
        setState('idle');
      };
      recorderRef.current = recorder;
      recorder.start();
      setState('recording');
    } catch {
      setState('error');
    }
  }

  return (
    <div className="recorder">
      {state === 'recording' ? (
        <button type="button" className="primary-button mic-button listening" onClick={() => recorderRef.current?.stop()}>
          ⏹ நிறுத்து
        </button>
      ) : (
        <button type="button" className="primary-button mic-button" onClick={start}>
          ⏺ {url ? 'மீண்டும் பதிவு செய்' : 'என் குரலைப் பதிவு செய்'}
        </button>
      )}
      {state === 'error' && <p className="hint error" role="alert">ஒலிவாங்கியை (மைக்) பயன்படுத்த அனுமதி இல்லை அல்லது அது கிடைக்கவில்லை.</p>}
      {url && <audio controls src={url} aria-label="என் பதிவு" />}
      <p className="hint small">பதிவு உங்கள் சாதனத்தில் மட்டுமே இருக்கும்; அது எங்கும் அனுப்பப்படுவதில்லை, பக்கத்தை மூடியதும் அழிந்துவிடும்.</p>
    </div>
  );
}

export default Recorder;
