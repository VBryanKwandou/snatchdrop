"""Voice-over: one MP3 per scene with word timings, from studio/script.json (edge-tts)."""
import asyncio, json, pathlib, subprocess, sys
import edge_tts

ROOT = pathlib.Path(__file__).parent
OUT = ROOT / 'vo'

async def one(scene, voice, rate):
    mp3 = OUT / f"{scene['id']}.mp3"
    words = []
    comm = edge_tts.Communicate(scene['text'], voice, rate=rate, boundary='WordBoundary')
    with open(mp3, 'wb') as f:
        async for chunk in comm.stream():
            if chunk['type'] == 'audio':
                f.write(chunk['data'])
            elif chunk['type'] == 'WordBoundary':
                words.append({'t': chunk['offset'] / 1e7, 'd': chunk['duration'] / 1e7, 'w': chunk['text']})
    dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(mp3)]).decode().strip())
    return {'id': scene['id'], 'text': scene['text'], 'file': mp3.name, 'duration': dur, 'words': words}

async def main():
    spec = json.loads((ROOT / 'script.json').read_text(encoding='utf8'))
    OUT.mkdir(exist_ok=True)
    only = set(sys.argv[1:])
    old = {}
    if (OUT / 'timings.json').exists():
        old = {s['id']: s for s in json.loads((OUT / 'timings.json').read_text(encoding='utf8'))}
    res = []
    for s in spec['scenes']:
        if only and s['id'] not in only and s['id'] in old and old[s['id']]['text'] == s['text']:
            res.append(old[s['id']]); continue
        r = await one(s, spec['voice'], spec['rate'])
        print(f"{r['id']:8s} {r['duration']:5.2f}s {len(r['words'])} words")
        res.append(r)
    (OUT / 'timings.json').write_text(json.dumps(res, indent=1), encoding='utf8')
    print('total', round(sum(r['duration'] for r in res), 2))

asyncio.run(main())
