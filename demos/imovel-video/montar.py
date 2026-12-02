"""Tour cinematográfico (60 s) a partir das fotos do imóvel: movimento de câmera contínuo + transições."""
import json, subprocess, sys, os
from PIL import Image

SRC, OUT = sys.argv[1], sys.argv[2]   # pasta com f-000.jpg… ; pasta de saída
os.makedirs(f'{OUT}/clips', exist_ok=True)
W, H, FPS, TOTAL, XF = 1920, 1080, 30, 60.7, 0.6
FONT = '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'

# (cômodo, [(foto, movimento, peso)])  — foto = número 1..96 do PDF
shots = [
 ('Entrada', [(8, 'in', 1.2)]),
 ('Sala de estar', [(1, 'right', 1.2), (3, 'in', 1.0)]),
 ('Cozinha completa', [(21, 'in', 1.1), (26, 'left', 0.9)]),
 ('Área de jantar', [(33, 'right', 1.1)]),
 ('Quarto 1', [(38, 'in', 0.9)]), ('Quarto 2', [(39, 'right', 0.9)]), ('Quarto 3', [(41, 'in', 0.9)]),
 ('Quarto 4', [(43, 'left', 0.9)]), ('Quarto 5', [(44, 'in', 0.9)]), ('Quarto 6', [(45, 'right', 0.9)]),
 ('Quarto 7', [(46, 'in', 0.9)]), ('Quarto 8', [(47, 'left', 0.9)]),
 *[(f'Banheiro completo {i+1}', [(n, ['in', 'right', 'in', 'left'][i % 4], 0.72)]) for i, n in enumerate([48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58])],
 ('Espaço de trabalho', [(59, 'up', 0.9)]),
 ('Exterior', [(62, 'right', 1.1), (67, 'in', 1.0), (13, 'left', 0.9)]),
 ('Piscina', [(77, 'in', 1.1), (81, 'right', 1.0), (79, 'in', 0.9)]),
 ('Saída', [(69, 'up', 1.3)]),
]
flat = [(room if j == 0 else '', n, mv, w) for room, lst in shots for j, (n, mv, w) in enumerate(lst)]
k = (TOTAL + XF * (len(flat) - 1)) / sum(w for *_, w in flat)

def prep(n):
    """Recorta 16:9 e amplia para 2× (evita tremido do zoompan)."""
    im = Image.open(f'{SRC}/f-{n-1:03d}.jpg').convert('RGB')
    w, h = im.size
    if w / h > 16 / 9: nw = int(h * 16 / 9); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else: nh = int(w * 9 / 16); top = int((h - nh) * 0.45); im = im.crop((0, top, w, top + nh))
    im = im.resize((W * 2, H * 2), Image.LANCZOS)
    p = f'{OUT}/clips/src-{n}.jpg'; im.save(p, quality=92); return p

clips, durs = [], []
for i, (room, n, mv, w) in enumerate(flat):
    d = round(w * k, 2); frames = int(d * FPS)
    z0, z1 = 1.04, 1.20
    zexpr = f"{z0}+({z1}-{z0})*on/{frames}"
    cx = "iw/2-(iw/zoom/2)"; cy = "ih/2-(ih/zoom/2)"
    if mv == 'right': xexpr, yexpr, zexpr = f"(iw-iw/zoom)*(0.15+0.7*on/{frames})", cy, "1.14"
    elif mv == 'left': xexpr, yexpr, zexpr = f"(iw-iw/zoom)*(0.85-0.7*on/{frames})", cy, "1.14"
    elif mv == 'up': xexpr, yexpr, zexpr = cx, f"(ih-ih/zoom)*(0.8-0.6*on/{frames})", "1.12"
    else: xexpr, yexpr = cx, cy
    vf = f"zoompan=z='{zexpr}':x='{xexpr}':y='{yexpr}':d={frames}:s={W}x{H}:fps={FPS},format=yuv420p"
    if room:
        t = room.replace(':', '\\:')
        a = f"if(lt(t,0.5),t/0.5,if(lt(t,{d-0.7}),1,max(0,({d-0.2}-t)/0.5)))"
        vf += (f",drawbox=x=0:y=ih-170:w=iw:h=170:color=black@0.28:t=fill"
               f",drawtext=fontfile={FONT}:text='{t.upper()}':fontsize=40:fontcolor=white:x=96:y=h-112:alpha='{a}'"
               f",drawbox=x=96:y=ih-62:w=56:h=2:color=white@0.8:t=fill")
    out = f'{OUT}/clips/c{i:02d}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-i', prep(n), '-vf', vf, '-frames:v', str(frames), '-r', str(FPS), '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out], check=True)
    clips.append(out); durs.append(frames / FPS)

# cadeia de transições: zoomin (sensação de avanço) alternando com fade suave
inputs = sum([['-i', c] for c in clips], [])
fc, last, acc = [], '[0:v]', durs[0]
for i in range(1, len(clips)):
    tr = 'zoomin' if i % 3 == 1 else 'fade'
    off = round(acc - XF, 3)
    lab = f'[v{i}]'
    fc.append(f"{last}[{i}:v]xfade=transition={tr}:duration={XF}:offset={off}{lab}")
    last, acc = lab, acc + durs[i] - XF
fc.append(f"{last}fade=t=in:st=0:d=0.8,fade=t=out:st={acc-1.2:.2f}:d=1.2,format=yuv420p[out]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inputs, '-filter_complex', ';'.join(fc), '-map', '[out]', '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-movflags', '+faststart', f'{OUT}/tour-imovel-60s.mp4'], check=True)
print('duração', round(acc, 2), 's;', len(clips), 'tomadas')
