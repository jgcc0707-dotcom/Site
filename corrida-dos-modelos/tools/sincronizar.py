"""
Marca o tempo de cada palavra da narração e grava src/sync.json.

Uso:  python tools/sincronizar.py public/audio/narracao.mp3
Precisa de: pip install openai-whisper
"""
import difflib
import json
import re
import sys
import unicodedata
from pathlib import Path

import whisper

ROOT = Path(__file__).resolve().parent.parent
AUDIO = sys.argv[1] if len(sys.argv) > 1 else str(ROOT / 'public/audio/narracao.mp3')

# As frases do roteiro, na ordem (sem os ** das palavras-chave).
ts = (ROOT / 'src/timeline.ts').read_text(encoding='utf-8')
phrases = [re.sub(r'\*\*', '', t) for t in re.findall(r"text: '(.*?)', start", ts)]
assert len(phrases) == 12, len(phrases)


def norm(s: str) -> str:
    s = unicodedata.normalize('NFD', s.lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    s = s.replace('1', 'um')
    return re.sub(r'[^a-z0-9]', '', s)


script = []  # (frase, índice da palavra, token normalizado)
for pi, p in enumerate(phrases):
    for wi, w in enumerate(p.split(' ')):
        script.append((pi, wi, norm(w)))

model = whisper.load_model('small')
res = model.transcribe(
    AUDIO,
    language='pt',
    word_timestamps=True,
    condition_on_previous_text=False,
)
heard = [w for seg in res['segments'] for w in seg['words']]
print('Ouvido:', ' '.join(w['word'].strip() for w in heard))

a = [s[2] for s in script]
b = [norm(w['word']) for w in heard]
times = [None] * len(script)
heard_ok = [False] * len(script)
for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(a=a, b=b, autojunk=False).get_opcodes():
    if tag == 'equal' or (tag == 'replace' and i2 - i1 == j2 - j1):
        for k in range(i2 - i1):
            times[i1 + k] = (heard[j1 + k]['start'], heard[j1 + k]['end'])
            heard_ok[i1 + k] = True
    elif tag == 'replace':  # quantidades diferentes: reparte o trecho
        st, en = heard[j1]['start'], heard[j2 - 1]['end']
        n = i2 - i1
        for k in range(n):
            times[i1 + k] = (st + (en - st) * k / n, st + (en - st) * (k + 1) / n)

# palavras não ouvidas: interpola entre as vizinhas
for i, t in enumerate(times):
    if t is None:
        prev = next((times[j][1] for j in range(i - 1, -1, -1) if times[j]), 0.0)
        nxt = next((times[j][0] for j in range(i + 1, len(times)) if times[j]), prev + 0.3)
        times[i] = (prev, max(prev + 0.05, nxt))
        print('Sem match, interpolado:', phrases[script[i][0]].split(' ')[script[i][1]])

out = []
for pi, p in enumerate(phrases):
    idx = [i for i in range(len(script)) if script[i][0] == pi]
    if not any(heard_ok[i] for i in idx):
        print(f'Frase {pi + 1} NÃO está no áudio: fica sem sincronizar.')
        continue
    ws = [(script[i][1], times[i]) for i in idx]
    out.append({
        'id': pi + 1,
        'start': round(ws[0][1][0], 3),
        'end': round(ws[-1][1][1], 3),
        'words': [[round(t[0], 3), round(t[1], 3)] for _, t in ws],
    })
(ROOT / 'src/sync.json').write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
for o in out:
    print(f"{o['id']:>2}  {o['start']:6.2f} – {o['end']:6.2f}  {phrases[o['id'] - 1]}")
