#!/usr/bin/env python3
"""Rebuild a self-contained H5 release from this linked source project."""
from pathlib import Path
import argparse, base64, mimetypes, re

ROOT = Path(__file__).resolve().parent
def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('-o', '--output', default='dist/index.html', help='Output HTML path')
    args = parser.parse_args()
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    pattern = re.compile(r'(?P<prefix>\b(?:src|poster)=")(?P<path>assets/[^"]+)(?P<suffix>")')
    def embed(match):
        asset = (ROOT / match.group('path')).resolve()
        if not asset.is_file() or ROOT.resolve() not in asset.parents:
            raise FileNotFoundError("Missing or invalid asset: " + match.group("path"))
        mime = mimetypes.guess_type(asset.name)[0] or 'application/octet-stream'
        encoded = base64.b64encode(asset.read_bytes()).decode('ascii')
        return match.group('prefix') + f'data:{mime};base64,{encoded}' + match.group('suffix')
    result = pattern.sub(embed, html)
    output = Path(args.output)
    if not output.is_absolute(): output = ROOT / output
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(result, encoding='utf-8')
    print(f'Built: {output} ({output.stat().st_size:,} bytes)')
if __name__ == '__main__': main()
