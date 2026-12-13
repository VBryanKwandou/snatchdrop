"""Soundtrack for the walkthrough video.

1. Lays the voice-over scenes on a bar grid (timeline.json, used by the video renderer).
2. Synthesises an original instrumental track on the same grid: a filtered intro under the hook,
   a drop on the title line, a groove under the demo and a final hit on the close.
3. Mixes the narration over the music with ducking and writes out/soundtrack.wav.

Everything is generated here from oscillators and noise, so the music has no licence strings attached.
"""
import json, pathlib, subprocess
import numpy as np
from scipy.signal import butter, sosfilt

ROOT = pathlib.Path(__file__).parent
OUT = ROOT / 'out'
SR = 44100
BPM = 116
BEAT = 60 / BPM
BAR = 4 * BEAT
rng = np.random.default_rng(7)

# ---------------------------------------------------------------- timeline
timings = {s['id']: s for s in json.loads((ROOT / 'vo' / 'timings.json').read_text(encoding='utf8'))}
# Scene start bars. The drop lands on the title line ("turn"); demo scenes get room for footage.
START_BAR = {'hook': 0.25, 'problem': 4.5, 'turn': 10.0, 'hunt': 12.5, 'data': 17.5, 'duel': 25.5, 'claim': 30.5, 'seeker': 35.5, 'proof': 40.0, 'close': 43.0}
END_BAR = 46
timeline = []
for sid, bar in START_BAR.items():
    t0 = bar * BAR + (0.12 if sid == 'turn' else 0.0)
    timeline.append({'id': sid, 'start': round(t0, 3), 'voStart': round(t0 + 0.15, 3), 'voDuration': timings[sid]['duration'], 'words': timings[sid]['words'], 'text': timings[sid]['text']})
for i, s in enumerate(timeline):
    nxt = timeline[i + 1]['start'] if i + 1 < len(timeline) else END_BAR * BAR
    s['end'] = round(nxt, 3)
    assert s['voStart'] + s['voDuration'] < s['end'] + 0.01, f"VO for {s['id']} runs past its scene"
TOTAL = END_BAR * BAR
N = int(TOTAL * SR) + SR

# ---------------------------------------------------------------- helpers
def t_axis(sec):
    return np.arange(int(sec * SR)) / SR

def lp(x, f, order=2):
    return sosfilt(butter(order, f, 'low', fs=SR, output='sos'), x)

def hp(x, f, order=2):
    return sosfilt(butter(order, f, 'high', fs=SR, output='sos'), x)

def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], 'band', fs=SR, output='sos'), x)

def saw(freq, t):
    return 2 * ((freq * t) % 1.0) - 1

def note(n):  # MIDI to Hz
    return 440.0 * 2 ** ((n - 69) / 12)

L = np.zeros(N)
R = np.zeros(N)

def put(sig, at, gain=1.0, pan=0.0):
    i = int(at * SR)
    if i >= N:
        return
    sig = sig[: N - i] * gain
    L[i:i + len(sig)] += sig * np.cos((pan + 1) * np.pi / 4) * 1.41
    R[i:i + len(sig)] += sig * np.sin((pan + 1) * np.pi / 4) * 1.41

# ---------------------------------------------------------------- instruments
def kick():
    t = t_axis(0.45)
    f = 46 + 90 * np.exp(-t * 32)
    ph = 2 * np.pi * np.cumsum(f) / SR
    body = np.sin(ph) * np.exp(-t * 6.5)
    click = hp(rng.standard_normal(len(t)), 2500) * np.exp(-t * 300) * 0.25
    return np.tanh((body + click) * 1.6) * 0.9

def snare():
    t = t_axis(0.3)
    noise = bp(rng.standard_normal(len(t)), 1200, 6500) * np.exp(-t * 17)
    tone = np.sin(2 * np.pi * 185 * t) * np.exp(-t * 28)
    return (noise * 0.8 + tone * 0.6) * 0.75

def clap():
    t = t_axis(0.28)
    n = bp(rng.standard_normal(len(t)), 900, 4200)
    env = np.zeros_like(t)
    for d in (0.0, 0.011, 0.022):
        env += (t >= d) * np.exp(-(t - d).clip(0) * 60)
    env += (t >= 0.03) * np.exp(-(t - 0.03).clip(0) * 14) * 0.6
    return n * env * 0.5

def hat(open_=False):
    t = t_axis(0.35 if open_ else 0.07)
    n = hp(rng.standard_normal(len(t)), 7500, 4)
    return n * np.exp(-t * (11 if open_ else 70)) * (0.32 if open_ else 0.22)

def bass_note(midi, dur, cutoff=700):
    t = t_axis(dur)
    f = note(midi)
    x = saw(f, t) * 0.6 + np.sin(2 * np.pi * f * t) * 0.7
    env = np.minimum(1, t / 0.005) * np.exp(-t * 3.2)
    return np.tanh(lp(x, cutoff) * env * 1.8) * 0.5

def stab(midis, dur=0.22, cutoff=2600):
    t = t_axis(dur)
    x = np.zeros_like(t)
    for m in midis:
        for det in (-0.08, 0.0, 0.07):
            x += saw(note(m + det), t)
    env = np.minimum(1, t / 0.004) * np.exp(-t * 11)
    return lp(x / (3 * len(midis)), cutoff) * env * 0.85

def pad(midis, dur, cutoff=900):
    t = t_axis(dur)
    x = np.zeros_like(t)
    for m in midis:
        for det in (-0.11, 0.0, 0.1):
            x += saw(note(m + det), t)
    env = np.minimum(1, t / 0.6) * np.minimum(1, (dur - t) / 0.4).clip(0)
    return lp(x / (3 * len(midis)), cutoff) * env * 0.5

def pluck(midi, dur=0.32):
    t = t_axis(dur)
    f = note(midi)
    x = np.sign(np.sin(2 * np.pi * f * t + 0.3 * np.sin(2 * np.pi * 5.5 * t))) * 0.5 + np.sin(2 * np.pi * 2 * f * t) * 0.3
    env = np.minimum(1, t / 0.003) * np.exp(-t * 9)
    return lp(x, 3800) * env * 0.42

def impact():
    t = t_axis(2.2)
    boom = np.sin(2 * np.pi * (38 + 40 * np.exp(-t * 6)) * t) * np.exp(-t * 2.2)
    crash = hp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 2.8) * 0.35
    return (boom + crash) * 0.9

def riser(dur):
    t = t_axis(dur)
    n = rng.standard_normal(len(t))
    out = np.zeros_like(t)
    seg = int(0.05 * SR)
    for i in range(0, len(t), seg):
        k = i / len(t)
        lo = 300 + 5000 * k ** 2
        out[i:i + seg] = bp(n[i:i + seg], lo, lo * 1.8)
    return out * (t / dur) ** 2 * 0.5

# ---------------------------------------------------------------- arrangement
# A minor: Am F C G, one chord per bar.
CHORDS = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
ROOTS = [45, 41, 36, 43]
HOOK = [(0, 69), (0.75, 72), (1.5, 74), (2.0, 76), (2.75, 74), (3.5, 72),  # bar 1 (beats)
        (4.0, 69), (4.75, 67), (5.5, 69), (6.5, 72), (7.0, 74)]            # bar 2
DROP = int(START_BAR['turn'])
END_HIT = int(START_BAR['close'])

for bar in range(END_BAR):
    t0 = bar * BAR
    ch = CHORDS[bar % 4]
    root = ROOTS[bar % 4]
    if bar < DROP:  # intro: pad, heartbeat kick, rising tension
        put(pad(ch, BAR + 0.3, 500 + 120 * bar), t0, 0.55, 0)
        put(kick(), t0, 0.55)
        if bar >= 4:
            put(kick(), t0 + 2 * BEAT, 0.45)
            for b in range(8):
                put(hat(), t0 + b * BEAT / 2 + BEAT / 4, 0.35 + 0.05 * (bar - 4), pan=0.3)
        if bar >= 6:
            for b in range(8):
                put(bass_note(root, BEAT / 2 * 0.9, 380 + 40 * bar), t0 + b * BEAT / 2, 0.55)
        if bar == DROP - 1:
            put(riser(BAR), t0, 0.9)
            for b in range(8):
                put(snare(), t0 + 2 * BEAT + b * BEAT / 4, 0.18 + 0.06 * b)
        continue
    if bar >= END_HIT:  # ending: one hit, then the chord rings out
        if bar == END_HIT:
            put(impact(), t0, 0.9)
            put(pad(CHORDS[0], BAR * 3, 1400), t0, 0.7)
            put(stab(CHORDS[0], 0.6, 3000), t0, 0.7)
            put(kick(), t0, 0.9)
        continue
    if bar == DROP:
        put(impact(), t0, 0.85)
    calm = START_BAR['data'] <= bar < START_BAR['duel']  # thinner under the data explanation
    for b in range(4):
        put(kick(), t0 + b * BEAT, 0.95)
    put(clap(), t0 + BEAT, 0.8)
    put(clap(), t0 + 3 * BEAT, 0.8)
    put(snare(), t0 + BEAT, 0.35)
    put(snare(), t0 + 3 * BEAT, 0.35)
    for b in range(8):
        put(hat(), t0 + b * BEAT / 2 + BEAT / 2 * 0.5, 0.55, pan=0.35)
    put(hat(True), t0 + 3.5 * BEAT, 0.4, pan=-0.3)
    pattern = [0, 0, 12, 0, 0, 12, 0, 7]
    for b, off in enumerate(pattern):
        put(bass_note(root + off, BEAT / 2 * 0.85, 900), t0 + b * BEAT / 2, 0.75)
    for b in (0.5, 1.5, 2.5, 3.25):
        put(stab([m + 12 for m in ch], 0.2, 2200 if calm else 3200), t0 + b * BEAT, 0.42 if calm else 0.55, pan=-0.25)
    if not calm and (bar - DROP) % 4 < 2:
        half = (bar - DROP) % 2
        for beat, m in HOOK:
            if (beat >= 4) == bool(half):
                put(pluck(m), t0 + (beat - 4 * half) * BEAT, 0.5, pan=0.2)

# Echo on the right channel for width, then gentle glue.
delay = int(BEAT * 0.75 * SR)
R[delay:] += 0.18 * L[:-delay]
music = np.stack([L, R], axis=1)[: int(TOTAL * SR)]
music = np.tanh(music * 0.9)
music /= np.abs(music).max() + 1e-9
music *= 0.8

# ---------------------------------------------------------------- narration and ducking
def decode(path):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'])
    return np.frombuffer(raw, dtype=np.int16).astype(np.float64) / 32768

vo = np.zeros(len(music))
for s in timeline:
    x = decode(ROOT / 'vo' / f"{s['id']}.mp3")
    i = int(s['voStart'] * SR)
    vo[i:i + len(x)] += x[: len(vo) - i]

# Envelope follower on 10 ms RMS blocks: 15 ms attack, 350 ms release.
# The music drops about 11 dB while the voice is talking.
blk = int(0.01 * SR)
nb = len(vo) // blk + 1
lev = np.array([np.sqrt(np.mean(vo[i * blk:(i + 1) * blk] ** 2)) if i * blk < len(vo) else 0.0 for i in range(nb)])
env = np.zeros(nb)
prev = 0.0
att, rel = np.exp(-0.01 / 0.015), np.exp(-0.01 / 0.35)
for i, v in enumerate(lev):
    c = att if v > prev else rel
    prev = v + (prev - v) * c
    env[i] = prev
active = np.clip(env / 0.03, 0, 1)
duck = np.repeat(1 - 0.72 * active, blk)[: len(vo)]
mix = music * duck[:, None] + np.stack([vo, vo], axis=1) * 1.05
mix /= np.abs(mix).max() + 1e-9
mix *= 0.89

OUT.mkdir(exist_ok=True)
pcm = (mix * 32767).astype(np.int16)
raw = OUT / 'soundtrack-raw.wav'
import wave
with wave.open(str(raw), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-i', str(raw), '-af', 'loudnorm=I=-14:TP=-1.0:LRA=11', '-ar', str(SR), str(OUT / 'soundtrack.wav')])
with wave.open(str(OUT / 'music-only.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((music * 32767).astype(np.int16).tobytes())
(ROOT / 'timeline.json').write_text(json.dumps({'fps': 30, 'total': round(TOTAL, 3), 'bpm': BPM, 'bar': BAR, 'scenes': timeline}, indent=1), encoding='utf8')
print(f'total {TOTAL:.2f}s, scenes {len(timeline)}')
for s in timeline:
    print(f"{s['id']:8s} {s['start']:6.2f} -> {s['end']:6.2f}  vo {s['voDuration']:.2f}s")
