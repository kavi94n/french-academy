# Une fois (11 déc. 2026) : ajoute le mot-clé grammatical français entre parenthèses après le terme
# tamoul (première occurrence dans chaque texte), ex. « இணக்கத்தைப் (accord) ». Seulement si le mot
# français n'est pas déjà dans le texte. Usage : python scripts/_old/.add-french-terms.py [--write]
import re, glob, sys, collections

# Ordre important : les expressions longues d'abord.
# (motif tamoul, mot-clé français, déjà présent si…, ne rien faire si le texte contient…)
TERMS = [
    ('நேரடிச் செயப்படுபொருள்', 'COD', r'\bCOD\b', None),
    ('நேரடி செயப்படுபொருள்', 'COD', r'\bCOD\b', None),
    ('நேரடிப் பொருள்', 'COD', r'\bCOD\b', None),
    ('மறைமுகச் செயப்படுபொருள்', 'COI', r'\bCOI\b', None),
    ('மறைமுக செயப்படுபொருள்', 'COI', r'\bCOI\b', None),
    ('மறைமுகப் பொருள்', 'COI', r'\bCOI\b', None),
    ('செயப்படுபொருள்', 'complément', r'\bCO[DI]\b|complément', None),
    ('கால இணக்க', 'concordance des temps', r'concordance', None),
    ('இணக்க', 'accord', r'accord|concordance', None),
    ('எழுவாய்', 'sujet', r'\bsujet', None),
    ('உடைமைப் பிரதிப்பெயர்', 'pronom possessif', r'possessi', None),
    ('உடைமைப் பெயரடை', 'adjectif possessif', r'possessi', None),
    ('உடைமைச் சொல்', 'possessif', r'possessi', None),
    ('உடைமை(?!யாளர்)', 'possession', r'possessi', None),
    ('பிரதிப்பெயர்', 'pronom', r'pronom', None),
    ('சுட்டுப்பெயர்', 'pronom', r'pronom', None),
    ('துணை வினை', 'auxiliaire', r'auxiliaire|modal', None),
    ('பெயரடை', 'adjectif', r'adjectif', None),
    ('வினையுரிச்சொல்', 'adverbe', r'adverbe', None),
    ('முன்னிடைச்சொல்', 'préposition', r'préposition', None),
    # Le sens grammatical seulement : pas « opinion négative », « ton négatif », « refus poli »…
    ('எதிர்மறை', 'négation', r'négati', r'எதிர்மறை[கத]?[்]?\s*(கருத்|தொனி|எண்ண|உணர்)'),
    ('மறுப்பு', 'négation', r'négati', r'(மரியாதையான|வலுவான|பணிவான|நாகரிகமான)\s*மறுப்பு|ஒப்புதல்'),
]
SKIP = ('visuals.js', 'glossary', 'lexique', 'placement.js')
STR = re.compile(r"'(?:[^'\\\n]|\\.)*'|\"(?:[^\"\\\n]|\\.)*\"|`(?:[^`\\]|\\.)*`")
TAMIL = '஀-௿'

def modal_context(text):
    return re.search(r'vouloir|pouvoir|devoir|veux|peux|dois', text) is not None

def fix(lit, counts):
    quote = lit[0]
    body = lit[1:-1]
    for term, fr, present, avoid in TERMS:
        # « பிரதிப்பெயர் » doit aussi trouver « பிரதிப்பெயரை » : le signe ் final est retiré du motif.
        m = re.search(re.sub('\u0BCD$', '', term) + f'[{TAMIL}]*', body)
        if not m or re.search(present, body, re.I) or (avoid and re.search(avoid, body)):
            continue
        if term == 'துணை வினை' and modal_context(body):
            fr = 'verbe modal'
        end = m.end()
        if body[end:end + 2].lstrip().startswith('('):
            continue
        insert = f' ({fr})'
        if quote == "'" and "'" in insert:
            insert = insert.replace("'", "\\'")
        body = body[:end] + insert + body[end:]
        counts[fr] += 1
    return quote + body + quote

def main(write):
    counts = collections.Counter(); files = collections.Counter()
    for f in sorted(glob.glob('src/data/**/*.js', recursive=True)):
        if '.test.' in f or any(s in f for s in SKIP):
            continue
        src = open(f, encoding='utf-8').read()
        before = sum(counts.values())
        out = STR.sub(lambda m: fix(m.group(0), counts) if re.search(f'[{TAMIL}]', m.group(0)) else m.group(0), src)
        if out != src:
            files[f] = sum(counts.values()) - before
            if write:
                open(f, 'w', encoding='utf-8').write(out)
    print('ajouts par mot-clé :', dict(counts))
    print('fichiers modifiés :', len(files), '· ajouts :', sum(counts.values()))

main('--write' in sys.argv)
