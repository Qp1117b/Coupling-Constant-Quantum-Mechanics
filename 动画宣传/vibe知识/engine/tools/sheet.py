"""联系表工具：把一组帧拼成网格，用于排版/截断核验。

用法: python sheet.py <帧目录> <输出前缀> [列数] [单格宽]
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw


def main():
    src = Path(sys.argv[1])
    out = sys.argv[2]
    cols = int(sys.argv[3]) if len(sys.argv) > 3 else 3
    cw = int(sys.argv[4]) if len(sys.argv) > 4 else 640
    files = sorted([p for p in src.iterdir() if p.suffix.lower() in ('.jpg', '.png')])
    if not files:
        print('no frames')
        return
    im0 = Image.open(files[0])
    ch = round(cw * im0.height / im0.width)
    per = cols * cols
    idx = 0
    sheet_no = 0
    while idx < len(files):
        chunk = files[idx:idx + per]
        rows = (len(chunk) + cols - 1) // cols
        sheet = Image.new('RGB', (cols * cw, rows * ch), (10, 12, 20))
        d = ImageDraw.Draw(sheet)
        for i, f in enumerate(chunk):
            im = Image.open(f).convert('RGB').resize((cw, ch), Image.LANCZOS)
            x = (i % cols) * cw
            y = (i // cols) * ch
            sheet.paste(im, (x, y))
            d.rectangle([x + 4, y + 4, x + 150, y + 26], fill=(0, 0, 0))
            d.text((x + 8, y + 8), f.stem, fill=(255, 220, 120))
        p = f'{out}_{sheet_no}.jpg'
        sheet.save(p, quality=88)
        print(p, len(chunk))
        idx += per
        sheet_no += 1


if __name__ == '__main__':
    main()
