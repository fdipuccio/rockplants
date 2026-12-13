"""Confronta tests/visual/current con tests/visual/baseline. Esce con 1 se differiscono."""
import sys
from PIL import Image, ImageChops
ok = True
for label in ('desktop', 'mobile'):
    a = Image.open(f'tests/visual/baseline/home-{label}.png').convert('RGB')
    b = Image.open(f'tests/visual/current/home-{label}.png').convert('RGB')
    if a.size != b.size:
        print(f'{label}: DIMENSIONI DIVERSE {a.size} vs {b.size}'); ok = False; continue
    bbox = ImageChops.difference(a, b).getbbox()
    print(f'{label}: {"IDENTICO" if bbox is None else "DIFFERENZE in " + str(bbox)}  {a.size}')
    ok &= bbox is None
sys.exit(0 if ok else 1)
