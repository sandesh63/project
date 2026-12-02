# Music bed for the Jagannath long video, on the film timeline (no logo). Tanpura drone (Pa-Sa-Sa-Sa plucks) + soft pad,
# with mood sections: calm / festive (adds a gentle dholak pulse) / tender / suspense (lower, minor pad) / sad / silence.
# usage: python3 -I videos/jagannath-long/make_music.py out.wav
import json, subprocess, sys, wave
import numpy as np
SR = 44100
info = json.loads(subprocess.run(['node', '-e', "const m=require('./videos/jagannath-long/long.js'); console.log(JSON.stringify({P:m.P,D:m.DURATION}))"], capture_output=True, text=True, check=True).stdout)
P, DUR = info['P'], info['D']
n = int(SR * DUR); t = np.arange(n) / SR
out = np.zeros((n, 2)); rng = np.random.default_rng(11)

# (part, start, end, mood) — times relative to each part
SECTIONS = [
  (1, 0, 9.4, 'festive'), (1, 9.4, 19.4, 'suspense'), (1, 19.4, 30.4, 'tender'), (1, 30.4, 37.4, 'festive'), (1, 37.4, 51, 'suspense'),
  (2, 0, 8.6, 'tender'), (2, 8.6, 22, 'calm'),
  (3, 0, 4.6, 'calm'), (3, 4.6, 56.6, 'festive'), (3, 56.6, 64, 'suspense'),
  (4, 0, 32.3, 'tender'), (4, 32.3, 42, 'calm'), (4, 42, 58.8, 'tender'), (4, 58.8, 68.7, 'festive'), (4, 68.7, 81, 'suspense'),
  (5, 0, 21.2, 'calm'), (5, 21.2, 33.4, 'sad'), (5, 33.4, 56.5, 'tender'), (5, 56.5, 71, 'suspense'),
  (6, 0, 31.2, 'tender'), (6, 31.2, 50.9, 'calm'), (6, 50.9, 64, 'tender'),
  (7, 0, 17.4, 'calm'), (7, 17.4, 22.2, 'suspense'), (7, 22.2, 36.5, 'sad'), (7, 36.5, 50.3, 'tender'), (7, 50.3, 72, 'sad'), (7, 72, 81, 'calm'),
  (8, 0, 16.5, 'tender'), (8, 16.5, 36.4, 'sad'), (8, 36.4, 46.5, 'festive'), (8, 46.5, 56.3, 'suspense'), (8, 56.3, 77.8, 'tender'), (8, 77.8, 82, 'festive'),
  (9, 0, 16.2, 'calm'), (9, 16.2, 30, 'tender'),
]
MOOD = {  # pluck gain, pad gain, minor pad?, drum gain
  'calm': (.50, .040, False, 0), 'festive': (.55, .040, False, .32), 'tender': (.42, .045, False, 0),
  'suspense': (.26, .050, True, 0), 'sad': (.34, .050, True, 0), 'silence': (0, 0, False, 0)}
def mood_at(x):
    for p, a, b, m in SECTIONS:
        if P[p - 1] + a <= x < P[p - 1] + b: return m
    return 'calm'
# smoothed per-sample controls (1.2 s crossfades)
step = SR // 20; ctrl = np.array([MOOD[mood_at(i / 20)] for i in range(int(DUR * 20) + 1)], dtype=float)
k = 24; ctrl = np.stack([np.convolve(np.pad(ctrl[:, c], (k, k), 'edge'), np.ones(k) / k, 'same')[k:-k] for c in range(4)], 1)
def c_at(x, c): return ctrl[min(len(ctrl) - 1, int(x * 20)), c]

def add(sig, start, gain=1.0, pan=0.0):
    i = int(start * SR); j = min(n, i + len(sig))
    if j <= i: return
    l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
    out[i:j, 0] += sig[:j - i] * gain * l; out[i:j, 1] += sig[:j - i] * gain * r
def pluck(f, dur=3.2):
    L = int(dur * SR); tt = np.arange(L) / SR; s = np.zeros(L)
    for kk in range(1, 16): s += np.sin(2 * np.pi * f * kk * tt * (1 + .0004 * kk)) * (1 / kk ** .8) * np.exp(-tt / (dur / (1 + kk * .18)))
    return s * np.minimum(1, tt / .01) / 6
def drum(low=True):
    L = int(.5 * SR); tt = np.arange(L) / SR
    f = (95 if low else 210) * np.exp(-tt * (6 if low else 14)) + (55 if low else 160)
    return (np.sin(2 * np.pi * f * tt) * np.exp(-tt / (.18 if low else .07)) + rng.normal(0, 1, L) * np.exp(-tt / .015) * .15)
SA, PA = 130.81, 98.0; pat = [PA, SA * 2, SA * 2, SA]
PL = [pluck(f) for f in pat]
x, kk = .3, 0
while x < DUR - 2:
    g = c_at(x, 0)
    if g > .01: add(PL[kk % 4], x, g, -.3 if kk % 2 else .3)
    x += .9; kk += 1
# dholak pulse (dha .. ti-ta) in festive sections, 0.45 s grid
x, kk = .3, 0
while x < DUR - 1:
    g = c_at(x, 3)
    if g > .02:
        if kk % 4 == 0: add(drum(True), x, g)
        elif kk % 4 == 2: add(drum(True), x, g * .6)
        else: add(drum(False), x, g * .45, .2 if kk % 2 else -.2)
    x += .45; kk += 1
# pad: Sa + Pa + Sa', with a minor third (Komal Ga) blended in for suspense/sad
minor = np.interp(t, np.arange(len(ctrl)) / 20, ctrl[:, 2]); padg = np.interp(t, np.arange(len(ctrl)) / 20, ctrl[:, 1])
lfo = .5 + .5 * np.sin(2 * np.pi * .1 * t)
pad = (np.sin(2 * np.pi * SA * t) + .6 * np.sin(2 * np.pi * SA * 1.5 * t) + .35 * np.sin(2 * np.pi * SA * 2 * t)
       + minor * .45 * np.sin(2 * np.pi * SA * 1.189 * t) + (1 - minor) * .3 * np.sin(2 * np.pi * SA * 1.26 * t)) * lfo
env = np.clip(t / 3, 0, 1) * np.clip((DUR - t) / 3, 0, 1)
out[:, 0] += pad * padg * env; out[:, 1] += pad * padg * env * .97
# reverb (block FFT convolution, 1.8 s tail, 25 % wet)
irL = int(1.8 * SR); ir = rng.normal(0, 1, irL) * np.exp(-np.arange(irL) / SR / .55); ir[0] = 0
def conv(a, h, B=SR * 20):
    N = 1 << int(np.ceil(np.log2(B + len(h)))); H = np.fft.rfft(h, N); y = np.zeros(len(a) + len(h))
    for s0 in range(0, len(a), B):
        seg = a[s0:s0 + B]; r = np.fft.irfft(np.fft.rfft(seg, N) * H, N)[:len(seg) + len(h)]; y[s0:s0 + len(r)] += r
    return y[:len(a)]
wet = np.stack([conv(out[:, 0], ir), conv(out[:, 1], ir)], 1)
mix = out + wet * (.25 / np.max(np.abs(wet)) * np.max(np.abs(out)))
mix *= (np.clip(t / 2, 0, 1) * np.clip((DUR - t) / 2.5, 0, 1))[:, None]
mix = mix / np.max(np.abs(mix)) * .89
with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
print('music ok', round(DUR, 1), 's')
