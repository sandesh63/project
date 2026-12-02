# Sound-effect cues for the Jagannath long video on the film timeline, written for engine/sfx.py.
# Same palette the owner kept on the Tulasi long video: whoosh, water (waves), fire, boom, heartbeat, wind, thunder.
# usage: python3 -I videos/jagannath-long/sfx_cues.py out.json
import json, subprocess, sys
P = json.loads(subprocess.run(['node', '-e', "console.log(JSON.stringify(require('./videos/jagannath-long/long.js').P))"], capture_output=True, text=True, check=True).stdout)
R = []  # (part, t, type, gain, dur)
def c(p, t, typ, g=.5, d=None, pan=0):
    q = {'t': round(P[p - 1] + t, 3), 'type': typ, 'gain': g, 'pan': pan}
    if d: q['dur'] = d
    R.append(q)
def beats(p, t0, n, gap=.85, g=.8):
    for i in range(n): c(p, t0 + i * gap, 'heartbeat', g); c(p, t0 + i * gap + .28, 'heartbeat', g * .7)
# 1 — cold open
c(1, 0, 'waves', .55, 9.2); c(1, 9.3, 'whoosh', .35); c(1, 13.0, 'wind', .3, 3.2); c(1, 17.4, 'boom', .35); c(1, 18.8, 'boom', .45)
c(1, 22.4, 'whoosh', .3); c(1, 22.8, 'fire', .15, 7.4); c(1, 30.2, 'whoosh', .4); c(1, 37.3, 'boom', .7); c(1, 40.0, 'wind', .25, 4.6); beats(1, 44.8, 2); beats(1, 46.8, 3, .9, .6)
# 2 — intro
c(2, 0, 'fire', .5, 8.4); c(2, 8.5, 'whoosh', .35); c(2, 19.3, 'waves', .3, 2.0)
# 3 — Snana Purnima
c(3, 0, 'wind', .2, 4.4); c(3, 4.5, 'whoosh', .35); c(3, 14.0, 'whoosh', .25); c(3, 14.6, 'waves', .4, 8.0); c(3, 23.3, 'waves', .25, 4.0)
for i in range(6): c(3, 27.6 + i * .9, 'boom', .18)   # nagada beats as the deities are seated
c(3, 32.9, 'waves', .55, 15.4); c(3, 45.3, 'boom', .35); c(3, 48.3, 'whoosh', .35); c(3, 56.6, 'wind', .25, 7.0)
# 4 — Anasara
c(4, 0, 'wind', .3, 6.2); c(4, 6.3, 'whoosh', .3); c(4, 16.0, 'whoosh', .25); c(4, 32.2, 'whoosh', .3); c(4, 32.5, 'wind', .18, 9.2); c(4, 33, 'fire', .15, 9)
c(4, 49.7, 'fire', .15, 8.8); c(4, 58.8, 'whoosh', .4); c(4, 59.4, 'boom', .3); c(4, 65.9, 'whoosh', .35); c(4, 68.7, 'wind', .2, 7.6); c(4, 76.6, 'fire', .25, 3.4)
# 5 — Madhavdas
c(5, 0, 'wind', .15, 10.0); c(5, 21.1, 'whoosh', .3); c(5, 21.3, 'wind', .22, 12.0); c(5, 33.3, 'whoosh', .35); c(5, 44.7, 'waves', .45, 2.3)
c(5, 50.6, 'whoosh', .3); beats(5, 61.6, 5, .85, .7); c(5, 66.3, 'boom', .55); c(5, 66.2, 'whoosh', .4)
# 6 — the Lord takes the fifteen days
c(6, 0, 'whoosh', .3); c(6, 14.1, 'whoosh', .25); c(6, 31.1, 'whoosh', .3); c(6, 36.0, 'whoosh', .45, 1.4); c(6, 40.2, 'whoosh', .3); c(6, 40.5, 'wind', .14, 10.0)
# 7 — Salbeg
c(7, 0, 'wind', .2, 8.0); c(7, 17.3, 'whoosh', .4); c(7, 17.4, 'fire', .35, 2.4); c(7, 17.6, 'boom', .45); c(7, 18.6, 'thunder', .3, 1.6); c(7, 19.7, 'whoosh', .3)
beats(7, 30.0, 6, .95, .6); c(7, 36.6, 'whoosh', .4, 1.2); c(7, 39.6, 'wind', .15, 3.4); c(7, 45.6, 'whoosh', .4); c(7, 46.6, 'boom', .25)
c(7, 50.2, 'whoosh', .35); c(7, 53.6, 'boom', .3); c(7, 60.6, 'wind', .15, 11.0); c(7, 71.7, 'whoosh', .25); c(7, 72.0, 'wind', .28, 8.8)
# 8 — the chariot waits
c(8, 0, 'waves', .22, 10.0); c(8, 16.4, 'whoosh', .3); c(8, 16.6, 'wind', .3, 11.4); c(8, 28.0, 'wind', .22, 8.2); c(8, 36.3, 'whoosh', .4)
c(8, 46.5, 'boom', .7); c(8, 49.0, 'boom', .25); c(8, 51.2, 'boom', .25); beats(8, 56.6, 7, .95, .65); c(8, 63.7, 'boom', .35)
c(8, 66.7, 'whoosh', .35); c(8, 77.7, 'whoosh', .4); c(8, 78.4, 'boom', .4)
# 9 — the bhajan and the mazar
c(9, 0, 'fire', .2, 7.8); c(9, 7.9, 'whoosh', .25); c(9, 11.8, 'whoosh', .25); c(9, 12.0, 'wind', .15, 4.0); c(9, 16.1, 'whoosh', .3); c(9, 18.4, 'boom', .35)
json.dump(R, open(sys.argv[1], 'w'), indent=0)
print(len(R), 'cues')
