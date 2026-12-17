"""
Gera os efeitos sonoros e a trilha do vídeo por síntese (sem bancos de som,
sem licença de terceiros). Saída: public/sfx/*.wav

Uso: python tools/sfx.py
"""
import os
import wave

import numpy as np
from scipy.signal import butter, sosfilt

SR = 44100
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'sfx')
rng = np.random.default_rng(7)


def t(d):
    return np.arange(int(SR * d)) / SR


def noise(d):
    return rng.uniform(-1, 1, int(SR * d))


def lp(x, f, o=2):
    return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)


def hp(x, f, o=2):
    return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)


def bp(x, lo, hi, o=2):
    return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)


def sweep(f0, f1, d, shape=np.sin):
    tt = t(d)
    f = f0 * (f1 / f0) ** (tt / d)
    return shape(2 * np.pi * np.cumsum(f) / SR)


def saw(ph):
    return 2 * ((ph / (2 * np.pi)) % 1) - 1


def env(d, a=0.005, r=None, curve=4):
    tt = t(d)
    e = np.minimum(1, tt / max(a, 1e-4))
    if r is None:
        r = d - a
    e *= np.exp(-curve * np.maximum(0, tt - a) / r)
    return e


def fade(x, ms=8):
    n = int(SR * ms / 1000)
    x = x.copy()
    x[:n] *= np.linspace(0, 1, n)
    x[-n:] *= np.linspace(1, 0, n)
    return x


def save(name, x, peak=0.9):
    x = fade(np.asarray(x, dtype=np.float64))
    m = np.max(np.abs(x)) or 1
    x = x / m * peak
    os.makedirs(OUT, exist_ok=True)
    with wave.open(os.path.join(OUT, name + '.wav'), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


def mixto(n, *parts):
    out = np.zeros(n)
    for start, p in parts:
        i = int(start * SR)
        seg = p[: max(0, n - i)]
        out[i : i + len(seg)] += seg
    return out


# ── interface ──
def stamp():
    d = 0.45
    thump = np.sin(2 * np.pi * np.cumsum(np.linspace(140, 45, int(SR * d))) / SR) * env(d, 0.002, 0.25)
    crack = hp(noise(d), 1500) * env(d, 0.001, 0.05, 6)
    return thump * 1.0 + crack * 0.5


def click():
    d = 0.06
    return bp(noise(d), 2500, 7000) * env(d, 0.0005, 0.02, 6) + np.sin(2 * np.pi * 2200 * t(d)) * env(d, 0.0005, 0.015, 6) * 0.6


def tick():
    d = 0.09
    return np.sin(2 * np.pi * 1760 * t(d)) * env(d, 0.002, 0.05, 5)


def pop():
    d = 0.16
    return sweep(500, 1400, d) * env(d, 0.003, 0.1, 5)


def whoosh(d=0.7, lo=300, hi=3000, rise=0.45):
    x = noise(d)
    tt = t(d)
    # filtro que abre e fecha: soma de bandas com envelope
    e = np.sin(np.pi * np.clip(tt / d, 0, 1)) ** 2
    e = np.where(tt < d * rise, np.sin(np.pi / 2 * tt / (d * rise)) ** 2, np.cos(np.pi / 2 * (tt - d * rise) / (d * (1 - rise))) ** 2)
    a = bp(x, lo, hi) * e
    b = bp(x, hi, min(hi * 2.5, 16000)) * e ** 3
    return a + 0.5 * b


def land():
    d = 0.35
    return np.sin(2 * np.pi * np.cumsum(np.linspace(110, 40, int(SR * d))) / SR) * env(d, 0.002, 0.2) + lp(noise(d), 400) * env(d, 0.001, 0.06) * 0.6


def boom():
    d = 1.4
    sub = np.sin(2 * np.pi * np.cumsum(np.linspace(70, 32, int(SR * d))) / SR) * env(d, 0.003, 0.9)
    body = lp(noise(d), 300) * env(d, 0.002, 0.25) * 0.7
    return sub + body


def riser(d=1.3):
    tt = t(d)
    e = (tt / d) ** 2
    x = bp(noise(d), 800, 6000) * e
    tone = sweep(200, 1200, d, lambda p: saw(p)) * e * 0.15
    return lp(x + tone, 9000)


def beep():
    d = 0.22
    return (np.sin(2 * np.pi * 880 * t(d)) + 0.3 * np.sin(2 * np.pi * 1760 * t(d))) * env(d, 0.003, 0.18, 3)


def go():
    d = 0.6
    return (np.sin(2 * np.pi * 1320 * t(d)) + 0.3 * np.sin(2 * np.pi * 2640 * t(d))) * env(d, 0.003, 0.5, 3)


def engine(d=2.2, f0=55, f1=190):
    """Motor elétrico/esportivo acelerando: serra com subida de giro e leve saturação."""
    tt = t(d)
    f = f0 + (f1 - f0) * (1 - np.exp(-tt / (d * 0.35)))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = saw(ph) + 0.5 * saw(ph * 2.01) + 0.3 * np.sin(ph * 0.5)
    x = np.tanh(2.5 * lp(x, 1800))
    whine = np.sin(2 * np.pi * np.cumsum(f * 9) / SR) * 0.12
    e = np.minimum(1, tt / 0.04) * np.clip((d - tt) / 0.6, 0, 1)
    return (x + whine) * e


def boost():
    d = 1.6
    tt = t(d)
    f = 300 * (6 ** (tt / d))
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4
    e = np.minimum(1, tt / 0.03) * np.exp(-1.2 * tt)
    return (tone + whoosh(d, 600, 5000, 0.25) * 1.2) * e + engine(d, 120, 320) * 0.5 * e


def crash():
    d = 1.6
    n = len(t(d))
    hit = lp(noise(d), 5000) * env(d, 0.001, 0.12, 5)
    sub = np.sin(2 * np.pi * np.cumsum(np.linspace(90, 30, n)) / SR) * env(d, 0.002, 0.7)
    metal = sum(np.sin(2 * np.pi * f * t(d)) * np.exp(-t(d) * k) for f, k in [(523, 5), (811, 6), (1290, 8), (1977, 10)]) * 0.25
    debris = mixto(n, *[(0.08 + i * 0.07 + rng.uniform(0, 0.04), bp(noise(0.05), 2000, 8000) * env(0.05, 0.001, 0.02) * (0.6 - i * 0.08)) for i in range(6)])
    return hit + sub * 1.1 + metal + debris


def powerdown():
    d = 1.3
    tt = t(d)
    f = 420 * (0.18 ** (tt / d))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = lp(saw(ph) + 0.4 * np.sin(ph), 2000) * np.clip(1 - tt / d, 0, 1) ** 1.5
    return x


def glitch():
    d = 0.55
    n = len(t(d))
    x = np.zeros(n)
    i = 0
    while i < n:
        L = int(SR * rng.uniform(0.012, 0.05))
        f = rng.choice([180, 360, 720, 1440, 95])
        seg = np.sign(np.sin(2 * np.pi * f * np.arange(L) / SR)) * rng.uniform(0.3, 1)
        if rng.random() < 0.35:
            seg = noise(L / SR) * 0.6
        x[i : i + L] = seg[: n - i]
        i += L + int(SR * rng.uniform(0, 0.02))
    return lp(x, 6000) * np.clip(1 - t(d) / d, 0, 1)


def ding():
    d = 1.6
    tt = t(d)
    return sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * k) for f, a, k in [(1046.5, 1, 2.5), (2093, 0.4, 4), (3140, 0.2, 6), (1568, 0.3, 3)])


def drop():
    return np.concatenate([whoosh(0.3, 400, 2500, 0.85), land()[: int(SR * 0.25)] * 1.6])


def dissolve():
    d = 1.0
    tt = t(d)
    x = bp(noise(d), 3000, 12000) * np.sin(np.pi * tt / d) ** 2
    sh = sum(np.sin(2 * np.pi * f * tt) for f in [2637, 3136, 3951]) * 0.05 * np.exp(-tt * 3)
    return x + sh


def cta():
    d = 1.2
    tt = t(d)
    a = (np.sin(2 * np.pi * 784 * tt) + 0.3 * np.sin(2 * np.pi * 1568 * tt)) * np.exp(-tt * 4)
    b = np.zeros_like(tt)
    k = int(SR * 0.12)
    b[k:] = ((np.sin(2 * np.pi * 1175 * tt) + 0.3 * np.sin(2 * np.pi * 2349 * tt)) * np.exp(-tt * 3.5))[: len(tt) - k]
    return a + b


def bed(total=57.0, bpm=120.0, beat_from=5.38, beat_to=44.9, outro=50.4):
    """Trilha discreta: pad escuro + pulso eletrônico durante as corridas."""
    n = int(SR * total)
    tt = np.arange(n) / SR
    chords = [(220.0, 261.63, 329.63), (174.61, 220.0, 261.63), (130.81, 196.0, 261.63), (196.0, 246.94, 293.66)]  # Am F C G
    bar = 4 * 60 / bpm
    pad = np.zeros(n)
    for ci in range(int(total / bar) + 1):
        ch = chords[ci % 4]
        a, b = int(ci * bar * SR), min(n, int((ci + 1) * bar * SR))
        if a >= n:
            break
        seg = tt[a:b] - ci * bar
        s = np.zeros(b - a)
        for f in ch:
            for det in (-0.12, 0.12):
                s += saw(2 * np.pi * f * (1 + det / 100) * seg) * 0.12
        xf = np.minimum(1, seg / 0.08) * np.minimum(1, (bar - seg) / 0.08)
        pad[a:b] += s * xf
    pad = lp(pad, 900, 2)
    # baixo pulsado em colcheias
    bass = np.zeros(n)
    eighth = 60 / bpm / 2
    for k in range(int(beat_from / eighth), int(beat_to / eighth)):
        ci = int(k * eighth / bar) % 4
        f = chords[ci][0] / 2
        a = int(k * eighth * SR)
        d = eighth * 0.9
        seg = np.arange(int(d * SR)) / SR
        bass[a : a + len(seg)] += lp(saw(2 * np.pi * f * seg), 500) * np.exp(-seg * 7) * 0.5
    # bumbo e chimbal
    drums = np.zeros(n)
    beat = 60 / bpm
    kd = 0.3
    kseg = np.arange(int(kd * SR)) / SR
    kick = np.sin(2 * np.pi * np.cumsum(55 + 110 * np.exp(-kseg * 30)) / SR) * np.exp(-kseg * 9)
    hat = hp(noise(0.05), 7000) * np.exp(-np.arange(int(0.05 * SR)) / SR * 70)
    for k in range(int(beat_from / beat), int(beat_to / beat)):
        a = int(k * beat * SR)
        drums[a : a + len(kick)] += kick[: n - a] * 0.9
        h = int((k + 0.5) * beat * SR)
        drums[h : h + len(hat)] += hat[: max(0, n - h)] * 0.25
    # entradas e saídas suaves
    pulse_env = np.clip((tt - beat_from) / 0.5, 0, 1) * np.clip((beat_to - tt) / 0.6, 0, 1)
    pad_env = np.clip(tt / 1.5, 0, 1) * np.clip((total - tt) / 2.5, 0, 1) * (0.55 + 0.45 * np.clip((tt - outro) / 1.5, 0, 1) * (tt > 44))
    mix = pad * pad_env * 0.8 + (bass + drums) * pulse_env
    return np.tanh(mix * 1.2)


if __name__ == '__main__':
    for name, fn in {
        'stamp': stamp,
        'click': click,
        'tick': tick,
        'pop': pop,
        'whoosh': whoosh,
        'land': land,
        'boom': boom,
        'riser': riser,
        'beep': beep,
        'go': go,
        'engine': engine,
        'boost': boost,
        'crash': crash,
        'powerdown': powerdown,
        'glitch': glitch,
        'ding': ding,
        'drop': drop,
        'dissolve': dissolve,
        'cta': cta,
    }.items():
        save(name, fn())
    save('bed', bed(), 0.8)
    print('ok', sorted(os.listdir(OUT)))
