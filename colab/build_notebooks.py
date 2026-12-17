"""Génère les notebooks Colab de French Academy (E1 à E4).

Lancer :  python colab/build_notebooks.py
Les notebooks sont des bancs d'essai : ils ne sont JAMAIS appelés par le site.
"""
import json
from pathlib import Path

HERE = Path(__file__).parent


def md(text):
    return {"cell_type": "markdown", "metadata": {}, "source": text.strip("\n").splitlines(keepends=True)}


def code(text):
    return {"cell_type": "code", "metadata": {}, "execution_count": None, "outputs": [],
            "source": text.strip("\n").splitlines(keepends=True)}


def notebook(cells, gpu=True):
    meta = {"kernelspec": {"name": "python3", "display_name": "Python 3"},
            "language_info": {"name": "python"},
            "colab": {"provenance": []}}
    if gpu:
        meta["accelerator"] = "GPU"
    return {"nbformat": 4, "nbformat_minor": 0, "metadata": meta, "cells": cells}


# ---------------------------------------------------------------- cellules communes
RULES = """
### Règles (French Academy)
- **Aucun enregistrement d'élève réel.** Seulement votre voix et celle de volontaires qui ont donné leur accord écrit.
- **Aucune clé API dans ce notebook** (ni Anthropic, ni Azure, ni Supabase). Le site n'appelle jamais Colab.
- Tout est sauvegardé sur Google Drive après chaque étape : si la session est coupée, relancez simplement toutes les cellules, ce qui est déjà fait est sauté.
- **Dernière cellule : arrêt du GPU.** Ne laissez jamais un GPU allumé pour rien.
"""

SETUP = """
# 1. Google Drive (stockage persistant) et dossiers du projet
from google.colab import drive
drive.mount('/content/drive')

from pathlib import Path
ROOT = Path('/content/drive/MyDrive/FrenchAcademy-Colab')
for sub in ['modeles', 'donnees', 'resultats']:
    (ROOT / sub).mkdir(parents=True, exist_ok=True)
print('Dossier :', ROOT)
"""

GPU_INFO = """
# 2. Quel accélérateur ? (Exécution > Modifier le type d'exécution)
import subprocess, torch
print('GPU disponible :', torch.cuda.is_available())
if torch.cuda.is_available():
    print(subprocess.run(['nvidia-smi', '--query-gpu=name,memory.total', '--format=csv'], capture_output=True, text=True).stdout)
else:
    print("Pas de GPU : vérifiez le type d'exécution avant de continuer.")
"""

RESUME = """
# Reprise après coupure : les lignes déjà écrites dans le CSV de résultats sont gardées et sautées.
import csv, os

def done_keys(path, key_fields):
    if not os.path.exists(path):
        return set()
    with open(path, newline='', encoding='utf-8') as f:
        return {tuple(row[k] for k in key_fields) for row in csv.DictReader(f)}

def append_row(path, row):
    new = not os.path.exists(path)
    with open(path, 'a', newline='', encoding='utf-8') as f:
        writer = csv.DictWriter(f, fieldnames=list(row.keys()))
        if new:
            writer.writeheader()
        writer.writerow(row)
"""

STOP = """
# DERNIÈRE CELLULE : libère le GPU (les unités de calcul ne sont plus consommées).
# Les résultats sont déjà sur Google Drive.
from google.colab import runtime
runtime.unassign()
"""

# ---------------------------------------------------------------- E1 : reconnaissance vocale
E1 = notebook([
    md("""
# E1 — Reconnaissance vocale : faster-whisper face à Chrome (French Academy)

**Question :** Whisper comprend-il mieux le français des apprenants tamoulophones que la reconnaissance de Chrome (utilisée aujourd'hui) ? En combien de temps ?

**GPU conseillé : L4.** Durée prévue : environ 6 h au total, **environ 10 unités de calcul**.
Vous pouvez commencer avec un petit corpus (20 phrases) : cela prend environ 30 min.

**Ce que vous me renvoyez :** `resultats/E1_stt.csv`, `resultats/E1_hallucinations.csv` et `resultats/E1_resume.csv` (pas les fichiers audio).
"""),
    md(RULES),
    code(SETUP),
    code(GPU_INFO),
    md("""
## Le corpus
Dans `FrenchAcademy-Colab/donnees/stt/`, mettez :
- des fichiers audio (`.wav`, `.mp3`, `.m4a`, `.webm`, `.ogg`) : une phrase en français par fichier, dite par un apprenant (votre voix ou un volontaire consentant) ;
- `transcriptions.csv` avec les colonnes `fichier,texte_attendu,locuteur,niveau` et, si vous l'avez, `transcription_chrome` (ce que la page du professeur a affiché pour la même phrase).

Exemple de ligne : `p01.m4a,Je m'appelle Kavi et j'habite au Blanc-Mesnil,K,A1,je m'appelle cavi et j'habite au blanc mesnil`
"""),
    code("""
!pip -q install faster-whisper==1.1.1 jiwer
"""),
    code(RESUME),
    code("""
import csv, time, unicodedata, re
import jiwer
from faster_whisper import WhisperModel, decode_audio

DATA = ROOT / 'donnees' / 'stt'
OUT = ROOT / 'resultats' / 'E1_stt.csv'
rows = list(csv.DictReader(open(DATA / 'transcriptions.csv', encoding='utf-8')))
print(len(rows), 'phrases')

def normalize(text):
    # Comme le professeur : accents, majuscules et ponctuation ne comptent pas.
    text = unicodedata.normalize('NFD', (text or '').lower())
    text = ''.join(c for c in text if unicodedata.category(c) != 'Mn').replace('’', "'")
    return ' '.join(re.sub(r"[^a-z0-9' ]+", ' ', text).split())

def wer(expected, got):
    expected, got = normalize(expected), normalize(got)
    return round(jiwer.wer(expected, got), 3) if expected else ''
"""),
    code("""
# Modèles comparés (du plus léger au plus précis). Téléchargés une fois sur Drive.
MODELS = ['small', 'medium', 'large-v3-turbo']
done = done_keys(OUT, ['modele', 'fichier'])

for name in MODELS:
    model = WhisperModel(name, device='cuda', compute_type='float16', download_root=str(ROOT / 'modeles' / 'whisper'))
    for row in rows:
        if (name, row['fichier']) in done:
            continue
        audio = decode_audio(str(DATA / row['fichier']))
        duration = len(audio) / 16000
        start = time.perf_counter()
        segments, _ = model.transcribe(audio, language='fr', beam_size=5, vad_filter=True)
        text = ' '.join(s.text.strip() for s in segments)
        elapsed = time.perf_counter() - start
        append_row(OUT, {
            'modele': name, 'fichier': row['fichier'], 'locuteur': row.get('locuteur', ''), 'niveau': row.get('niveau', ''),
            'attendu': row['texte_attendu'], 'transcrit': text, 'wer': wer(row['texte_attendu'], text),
            'wer_chrome': wer(row['texte_attendu'], row['transcription_chrome']) if row.get('transcription_chrome') else '',
            'duree_audio_s': round(duration, 2), 'temps_s': round(elapsed, 3), 'rtf': round(elapsed / duration, 3) if duration else '',
        })
    del model
print('Terminé :', OUT)
"""),
    md("""
## Hallucinations sur le silence
Un défaut connu de Whisper : inventer du texte sur un silence ou un bruit. Pour une conversation continue, c'est grave (Claire répondrait à une phrase jamais dite).
"""),
    code("""
import numpy as np
SILENCES = {'silence_5s': np.zeros(16000 * 5, dtype=np.float32),
            'bruit_faible_5s': (np.random.RandomState(0).randn(16000 * 5) * 0.01).astype(np.float32)}
OUT_H = ROOT / 'resultats' / 'E1_hallucinations.csv'
done_h = done_keys(OUT_H, ['modele', 'cas'])
for name in MODELS:
    model = WhisperModel(name, device='cuda', compute_type='float16', download_root=str(ROOT / 'modeles' / 'whisper'))
    for case, audio in SILENCES.items():
        for vad in (True, False):
            key = (name, f'{case}_vad{int(vad)}')
            if key in done_h:
                continue
            segments, _ = model.transcribe(audio, language='fr', vad_filter=vad)
            append_row(OUT_H, {'modele': name, 'cas': key[1], 'texte_invente': ' '.join(s.text.strip() for s in segments)})
    del model
import pandas as pd
pd.read_csv(OUT_H)
"""),
    code("""
# Résumé par modèle (à me renvoyer avec E1_stt.csv)
import pandas as pd
df = pd.read_csv(OUT)
summary = df.groupby('modele').agg(phrases=('fichier', 'count'), wer_moyen=('wer', 'mean'),
                                   rtf_median=('rtf', 'median'), temps_median_s=('temps_s', 'median')).round(3)
if df['wer_chrome'].notna().any():
    summary['wer_chrome_moyen'] = round(df.drop_duplicates('fichier')['wer_chrome'].mean(), 3)
summary.to_csv(ROOT / 'resultats' / 'E1_resume.csv')
summary
"""),
    code(STOP),
])

# ---------------------------------------------------------------- E2 : voix française libre
SENTENCES_FR = [
    "Bonjour ! Moi, c'est Claire. Et toi, comment tu t'appelles ?",
    "Enchantée, Kavi ! Tu habites où ?",
    "Tu as bien commencé ta phrase. On dit : j'ai acheté du pain.",
    "Hier, je suis allée au marché avec ma voisine.",
    "Il y a un bus toutes les dix minutes, devant la gare.",
    "Je voudrais un rendez-vous chez le médecin, s'il vous plaît.",
    "Nous avons visité Lyon pendant les vacances d'été.",
    "Elle a eu vingt-deux ans le vingt et un juin.",
    "Le train de huit heures quarante-cinq est en retard.",
    "Tu préfères le thé ou le café le matin ?",
    "Les enfants vont à l'école en vélo quand il fait beau.",
    "J'aimerais travailler dans la logistique, près de chez moi.",
    "À mon avis, apprendre une langue demande de la patience.",
    "Pourriez-vous répéter plus lentement, s'il vous plaît ?",
    "Un, deux, trois : on recommence ensemble !",
    "La boulangerie est fermée le lundi, mais ouverte le dimanche matin.",
    "Si j'avais plus de temps, je lirais davantage.",
    "Bien que ce soit difficile, il ne faut pas abandonner.",
    "Une voiture rouge, un vélo bleu et deux trottinettes.",
    "Tu as vu ? Il pleut encore !",
]

E2 = notebook([
    md("""
# E2 — Voix française libre : Kokoro et Piper face à Denise (Azure)

**Question :** une voix française libre (licence commerciale autorisée) est-elle assez naturelle et juste pour remplacer Denise **en français**, afin de réduire le coût de la voix ? La voix tamoule (Pallavi) ne change pas.

**GPU conseillé : T4** (et une partie sur CPU, pour savoir si un petit serveur sans GPU suffirait).
Durée prévue : environ 6 h, **environ 7 unités de calcul**.

**Ce que vous me renvoyez :** `resultats/E2_temps.csv` et `resultats/E2_notes.csv` (vos notes d'écoute).

⚠️ Vérifiez la licence de chaque voix avant toute utilisation réelle : Kokoro est sous Apache 2.0 ; pour Piper, la licence dépend de la voix (fichier MODEL_CARD affiché plus bas).
"""),
    md(RULES),
    code(SETUP),
    code(GPU_INFO),
    md("""
## Référence Denise (facultatif mais conseillé)
Pour une comparaison à l'aveugle, placez les MP3 de Denise pour les mêmes phrases dans `donnees/tts/denise/` (`s01.mp3`, `s02.mp3`, …), par exemple enregistrés depuis le site TEST. **Aucune clé Azure ici.**
"""),
    code("""
!apt-get -qq install -y espeak-ng > /dev/null
!pip -q install "kokoro>=0.9.4" soundfile piper-tts huggingface_hub
"""),
    code(RESUME),
    code("SENTENCES = " + json.dumps(SENTENCES_FR, ensure_ascii=False, indent=1) + """
IDS = [f's{i + 1:02d}' for i in range(len(SENTENCES))]
AUDIO = ROOT / 'resultats' / 'E2_audio'
AUDIO.mkdir(parents=True, exist_ok=True)
OUT = ROOT / 'resultats' / 'E2_temps.csv'
"""),
    code("""
# Kokoro (voix française ff_siwis), sur GPU puis sur CPU
import time, numpy as np, soundfile as sf
from kokoro import KPipeline

done = done_keys(OUT, ['moteur', 'materiel', 'id'])
for device in ['cuda', 'cpu']:
    pipe = KPipeline(lang_code='f', device=device)
    for sid, text in zip(IDS, SENTENCES):
        if ('kokoro', device, sid) in done:
            continue
        start = time.perf_counter()
        audio = np.concatenate([np.asarray(chunk) for _, _, chunk in pipe(text, voice='ff_siwis')])
        elapsed = time.perf_counter() - start
        if device == 'cuda':
            sf.write(AUDIO / f'kokoro_{sid}.wav', audio, 24000)
        duration = len(audio) / 24000
        append_row(OUT, {'moteur': 'kokoro', 'materiel': device, 'id': sid, 'texte': text,
                         'temps_s': round(elapsed, 3), 'duree_audio_s': round(duration, 2), 'rtf': round(elapsed / duration, 3)})
print('Kokoro terminé')
"""),
    code("""
# Piper (voix fr_FR-siwis-medium), sur CPU (Piper est fait pour cela)
import wave
from huggingface_hub import hf_hub_download
from piper import PiperVoice

model_dir = ROOT / 'modeles' / 'piper'
onnx = hf_hub_download('rhasspy/piper-voices', 'fr/fr_FR/siwis/medium/fr_FR-siwis-medium.onnx', local_dir=model_dir)
hf_hub_download('rhasspy/piper-voices', 'fr/fr_FR/siwis/medium/fr_FR-siwis-medium.onnx.json', local_dir=model_dir)
hf_hub_download('rhasspy/piper-voices', 'fr/fr_FR/siwis/medium/MODEL_CARD', local_dir=model_dir)
print(open(model_dir / 'fr/fr_FR/siwis/medium/MODEL_CARD', encoding='utf-8').read())  # licence de la voix

voice = PiperVoice.load(onnx)
for sid, text in zip(IDS, SENTENCES):
    if ('piper', 'cpu', sid) in done:
        continue
    path = AUDIO / f'piper_{sid}.wav'
    start = time.perf_counter()
    with wave.open(str(path), 'wb') as wav:
        # piper-tts >= 1.3 : synthesize_wav ; versions plus anciennes : synthesize
        (voice.synthesize_wav if hasattr(voice, 'synthesize_wav') else voice.synthesize)(text, wav)
    elapsed = time.perf_counter() - start
    with wave.open(str(path), 'rb') as wav:
        duration = wav.getnframes() / wav.getframerate()
    append_row(OUT, {'moteur': 'piper', 'materiel': 'cpu', 'id': sid, 'texte': text,
                     'temps_s': round(elapsed, 3), 'duree_audio_s': round(duration, 2), 'rtf': round(elapsed / duration, 3)})
print('Piper terminé')
"""),
    md("""
## Écoute à l'aveugle
La cellule suivante crée `resultats/E2_ecoute.html` : pour chaque phrase, les voix sont présentées dans un ordre mélangé (A, B, C) sans leur nom.
1. Téléchargez le dossier `resultats` de Drive sur votre ordinateur et ouvrez `E2_ecoute.html`.
2. Remplissez `E2_notes.csv` : pour chaque phrase et chaque lettre, une note de 1 à 5 pour **naturel** et pour **prononciation**, et un commentaire (mot mal dit…).
3. La clé (quelle lettre = quelle voix) est dans `E2_cle.csv` : ne l'ouvrez qu'après avoir noté.
"""),
    code("""
import random, html, shutil
random.seed(42)
denise = ROOT / 'donnees' / 'tts' / 'denise'
key_rows, note_rows, blocks = [], [], []
for sid, text in zip(IDS, SENTENCES):
    candidates = [('kokoro', f'E2_audio/kokoro_{sid}.wav'), ('piper', f'E2_audio/piper_{sid}.wav')]
    if (denise / f'{sid}.mp3').exists():
        shutil.copy(denise / f'{sid}.mp3', AUDIO / f'denise_{sid}.mp3')
        candidates.append(('denise', f'E2_audio/denise_{sid}.mp3'))
    random.shuffle(candidates)
    players = ''
    for letter, (engine, path) in zip('ABC', candidates):
        key_rows.append({'id': sid, 'lettre': letter, 'voix': engine})
        note_rows.append({'id': sid, 'lettre': letter, 'naturel_1_5': '', 'prononciation_1_5': '', 'commentaire': ''})
        players += f'<p>{letter} <audio controls preload="none" src="{path}"></audio></p>'
    blocks.append(f'<h3>{sid} — {html.escape(text)}</h3>{players}')
page = '<meta charset="utf-8"><h1>E2 — écoute à l’aveugle</h1>' + ''.join(blocks)
(ROOT / 'resultats' / 'E2_ecoute.html').write_text(page, encoding='utf-8')
import pandas as pd
pd.DataFrame(key_rows).to_csv(ROOT / 'resultats' / 'E2_cle.csv', index=False)
if not (ROOT / 'resultats' / 'E2_notes.csv').exists():
    pd.DataFrame(note_rows).to_csv(ROOT / 'resultats' / 'E2_notes.csv', index=False)
print("Page d'écoute prête")
"""),
    code("""
# Vitesse : un rtf < 1 veut dire plus rapide que le temps réel (sur CPU, c'est la condition pour un petit serveur sans GPU).
import pandas as pd
pd.read_csv(OUT).groupby(['moteur', 'materiel'])[['temps_s', 'rtf']].median().round(3)
"""),
    code(STOP),
])

# ---------------------------------------------------------------- E3 : IndicF5 (tamoul)
SENTENCES_TA = [
    "நேற்று நடந்த செயலைச் சொல்ல « passé composé » பயன்படுத்த வேண்டும்.",
    "பிரெஞ்சில் ஒவ்வொரு பெயர்ச்சொல்லுக்கும் பால் உண்டு: ஆண்பால் அல்லது பெண்பால்.",
    "« je » க்குப் பிறகு வினைச்சொல் « e » யில் முடியும்.",
    "நன்றாகச் சொன்னீர்கள்! இப்போது முழு வாக்கியமாகச் சொல்லுங்கள்.",
    "« être » உடன் வரும் வினைச்சொற்களில் பால் ஒத்துப்போக வேண்டும்.",
    "கேள்வி கேட்க வாக்கியத்தின் முடிவில் குரலை உயர்த்துங்கள்.",
    "இன்றைய பாடம்: கடையில் பொருள் வாங்குவது எப்படி.",
    "மெதுவாகப் பேசுங்கள், அவசரம் இல்லை.",
]

E3 = notebook([
    md("""
# E3 — IndicF5 (voix tamoule) face à Pallavi (Azure) — **recherche seulement**

⚠️ **Licence : ne pas utiliser en production.** Le code d'IndicF5 est sous MIT, mais le modèle s'appuie sur F5-TTS (données Emilia, CC-BY-NC-4.0) et sur des données IIT-Madras à usage non commercial. Ce test sert seulement à savoir si une voix tamoule libre peut un jour faire mieux que Pallavi.

IndicF5 ne parle **pas** français : les mots français entre « » des explications seront mal dits (c'est pourquoi le site les fait lire par la voix française).

**GPU conseillé : L4.** Durée prévue : environ 5 h, **environ 9 unités de calcul**.

**Ce que vous me renvoyez :** `resultats/E3_temps.csv` et `resultats/E3_notes.csv`.
"""),
    md(RULES),
    md("""
### Voix de référence (obligatoire)
IndicF5 imite la voix d'un court extrait. Utilisez **votre propre voix** (ou celle d'une personne qui a donné son accord écrit) : jamais la voix d'une autre personne sans accord.
Placez dans `donnees/indicf5/` : `reference.wav` (5 à 10 s en tamoul, sans bruit) et `reference.txt` (le texte exact de l'extrait).
Facultatif : les MP3 de Pallavi pour les mêmes phrases dans `donnees/indicf5/pallavi/` (`t01.mp3`, …).
"""),
    code(SETUP),
    code(GPU_INFO),
    code("""
# Le modèle est « protégé » sur Hugging Face : acceptez ses conditions sur huggingface.co/ai4bharat/IndicF5,
# puis entrez votre jeton Hugging Face (lecture seule) dans la fenêtre. Ne le collez jamais dans une discussion.
from huggingface_hub import notebook_login
notebook_login()
"""),
    code("""
!pip -q install git+https://github.com/ai4bharat/IndicF5.git
!pip -q install transformers==4.50.0 soundfile
"""),
    code(RESUME),
    code("SENTENCES = " + json.dumps(SENTENCES_TA, ensure_ascii=False, indent=1) + """
IDS = [f't{i + 1:02d}' for i in range(len(SENTENCES))]
REF = ROOT / 'donnees' / 'indicf5'
AUDIO = ROOT / 'resultats' / 'E3_audio'
AUDIO.mkdir(parents=True, exist_ok=True)
OUT = ROOT / 'resultats' / 'E3_temps.csv'
"""),
    code("""
import time, numpy as np, soundfile as sf, torch
from transformers import AutoModel

model = AutoModel.from_pretrained('ai4bharat/IndicF5', trust_remote_code=True, cache_dir=str(ROOT / 'modeles' / 'hf'))
model = model.to('cuda')
ref_text = (REF / 'reference.txt').read_text(encoding='utf-8').strip()
done = done_keys(OUT, ['id'])
for sid, text in zip(IDS, SENTENCES):
    if (sid,) in done:
        continue
    start = time.perf_counter()
    audio = model(text, ref_audio_path=str(REF / 'reference.wav'), ref_text=ref_text)
    elapsed = time.perf_counter() - start
    audio = np.asarray(audio)
    if audio.dtype == np.int16:
        audio = audio.astype(np.float32) / 32768.0
    sf.write(AUDIO / f'indicf5_{sid}.wav', audio, 24000)
    duration = len(audio) / 24000
    append_row(OUT, {'id': sid, 'texte': text, 'temps_s': round(elapsed, 3),
                     'duree_audio_s': round(duration, 2), 'rtf': round(elapsed / duration, 3)})
import pandas as pd
pd.read_csv(OUT)
"""),
    code("""
# Fiche de notes (1 à 5) : naturel, prononciation tamoule, mots français ; comparez avec Pallavi si vous avez ses MP3.
import pandas as pd
notes = ROOT / 'resultats' / 'E3_notes.csv'
if not notes.exists():
    pd.DataFrame([{'id': sid, 'texte': t, 'naturel_1_5': '', 'tamoul_1_5': '', 'mots_francais_1_5': '', 'meilleur_que_pallavi_oui_non': '', 'commentaire': ''}
                  for sid, t in zip(IDS, SENTENCES)]).to_csv(notes, index=False)
print('Remplissez', notes)
"""),
    code(STOP),
])

# ---------------------------------------------------------------- E4 : prononciation
E4 = notebook([
    md("""
# E4 — Prototype du laboratoire de prononciation (pilier 3)

**Question :** un modèle de reconnaissance de **phonèmes** peut-il repérer, de façon utile pour l'élève, les sons français difficiles pour les tamoulophones (u / ou, é / è, nasales an / on / in, r, j / z) ?

Ce n'est **pas une note d'accent** : seulement des indices (« le son [y] de *tu* ressemble à [u] »). Avant toute utilisation sur le site, ces indices devront être comparés au jugement d'un professeur (colonne `avis_professeur`).

**GPU conseillé : L4.** Durée prévue : environ 10 h en plusieurs sessions, **environ 17 unités de calcul**.

**Ce que vous me renvoyez :** `resultats/E4_phonemes.csv` et `resultats/E4_confusions.csv`.
"""),
    md(RULES),
    md("""
## Le corpus
Dans `donnees/prononciation/` : des fichiers audio (une phrase par fichier, voix d'apprenants consentants, **et si possible la même phrase dite par une personne francophone** pour comparaison) et `phrases.csv` avec les colonnes `fichier,phrase,locuteur,francophone_oui_non`.

Phrases conseillées (sons difficiles) : *Tu as vu la rue ?* · *Je voudrais du pain et du vin.* · *Il est né en été.* · *Le garçon rentre à la maison.* · *Rose a quatorze ans.* · *Un bon vin blanc.*
"""),
    code(SETUP),
    code(GPU_INFO),
    code("""
!apt-get -qq install -y espeak-ng > /dev/null
!pip -q install phonemizer librosa
"""),
    code(RESUME),
    code("""
# Phonèmes ATTENDUS (texte -> phonèmes, espeak-ng français) et phonèmes ENTENDUS (modèle wav2vec2 multilingue).
import csv, re, torch, librosa
from phonemizer import phonemize
from transformers import AutoProcessor, AutoModelForCTC

MODEL_ID = 'facebook/wav2vec2-xlsr-53-espeak-cv-ft'
processor = AutoProcessor.from_pretrained(MODEL_ID, cache_dir=str(ROOT / 'modeles' / 'hf'))
model = AutoModelForCTC.from_pretrained(MODEL_ID, cache_dir=str(ROOT / 'modeles' / 'hf')).to('cuda').eval()

def clean(phones):
    # Accents toniques et allongements retirés : on compare les sons.
    return [p for p in re.sub('[ˈˌː]', '', phones).split() if p]

def expected_phones(text):
    ipa = phonemize(text, language='fr-fr', backend='espeak', strip=True, with_stress=False)
    # Un symbole par son (une voyelle nasale garde son tilde).
    return clean(' '.join(re.findall(r'.\\u0303|\\S', ipa)))

def heard_phones(path):
    audio, _ = librosa.load(path, sr=16000)
    inputs = processor(audio, sampling_rate=16000, return_tensors='pt').input_values.to('cuda')
    with torch.no_grad():
        ids = model(inputs).logits.argmax(-1)
    return clean(processor.batch_decode(ids)[0])

print(expected_phones('Tu as vu la rue ?'))
"""),
    code("""
# Alignement attendu / entendu (distance d'édition) : substitutions, oublis et ajouts.
def align(a, b):
    n, m = len(a), len(b)
    d = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n + 1):
        d[i][0] = i
    for j in range(m + 1):
        d[0][j] = j
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            d[i][j] = min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] != b[j - 1]))
    ops, i, j = [], n, m
    while i or j:
        if i and j and d[i][j] == d[i - 1][j - 1] + (a[i - 1] != b[j - 1]):
            if a[i - 1] != b[j - 1]:
                ops.append((a[i - 1], b[j - 1]))
            i, j = i - 1, j - 1
        elif i and d[i][j] == d[i - 1][j] + 1:
            ops.append((a[i - 1], '∅'))
            i -= 1
        else:
            ops.append(('∅', b[j - 1]))
            j -= 1
    return d[n][m], list(reversed(ops))

DATA = ROOT / 'donnees' / 'prononciation'
OUT = ROOT / 'resultats' / 'E4_phonemes.csv'
done = done_keys(OUT, ['fichier'])
for row in csv.DictReader(open(DATA / 'phrases.csv', encoding='utf-8')):
    if (row['fichier'],) in done:
        continue
    exp, got = expected_phones(row['phrase']), heard_phones(str(DATA / row['fichier']))
    dist, ops = align(exp, got)
    append_row(OUT, {'fichier': row['fichier'], 'locuteur': row.get('locuteur', ''), 'francophone': row.get('francophone_oui_non', ''),
                     'phrase': row['phrase'], 'attendu': ' '.join(exp), 'entendu': ' '.join(got),
                     'taux_ecart': round(dist / max(len(exp), 1), 3),
                     'ecarts': ' | '.join(f'{x}→{y}' for x, y in ops), 'avis_professeur': ''})
import pandas as pd
pd.read_csv(OUT)[['fichier', 'francophone', 'taux_ecart', 'ecarts']]
"""),
    md("""
## Les confusions les plus fréquentes
Si le modèle « entend » aussi des écarts chez les francophones, ces écarts viennent du modèle et non de l'élève : on ne les montrera jamais comme des erreurs.
"""),
    code("""
import pandas as pd
from collections import Counter
df = pd.read_csv(OUT)

def count(sub):
    c = Counter()
    for e in sub['ecarts'].dropna():
        c.update(x.strip() for x in e.split('|') if x.strip())
    return c

learners, natives = count(df[df['francophone'] != 'oui']), count(df[df['francophone'] == 'oui'])
table = pd.DataFrame([{'ecart': k, 'apprenants': v, 'francophones': natives.get(k, 0)} for k, v in learners.most_common(40)])
table.to_csv(ROOT / 'resultats' / 'E4_confusions.csv', index=False)
table
"""),
    code(STOP),
])

for name, nb in [('E1_reconnaissance_vocale', E1), ('E2_voix_francaise', E2), ('E3_indicf5_tamoul', E3), ('E4_prononciation', E4)]:
    (HERE / f'{name}.ipynb').write_text(json.dumps(nb, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print('écrit', name)
