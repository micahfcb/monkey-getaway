"""Pack new map and boss patches separately so practice never downloads them."""
from pathlib import Path
import sys
from PIL import Image

out = Path('public/ui/patch')
out.mkdir(parents=True, exist_ok=True)
for path in sorted(Path(sys.argv[1]).glob('*.png')):
    with Image.open(path) as piece:
        piece.thumbnail((380, 380), Image.Resampling.LANCZOS)
        piece.save(out / (path.stem + '.webp'), quality=82, method=6)
