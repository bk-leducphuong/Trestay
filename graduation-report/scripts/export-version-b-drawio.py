#!/usr/bin/env python3
"""Refresh Version B's editable draw.io assets without changing Version A."""
import argparse
import hashlib
import json
import shutil
import subprocess
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / 'version-b/shared/diagrams/drawio'
EXPORTS = BASE.parent / 'exports/vi'
BUILD = ROOT / 'build/version-b/drawio'


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--previews', action='store_true')
    args = parser.parse_args()
    index = json.loads((BASE / 'index.json').read_text())['diagrams']
    receipt_path = BASE / 'exports.json'
    previous = json.loads(receipt_path.read_text()) if receipt_path.exists() else {}
    pending = []
    for item in index:
        source = BASE / item['source']
        target = EXPORTS / (item['id'] + '.pdf')
        doc = ET.parse(source).getroot()
        if [p.get('id') for p in doc.findall('diagram')] != [item['id'] + '-vi']:
            raise SystemExit(f'Invalid Vietnamese page ID: {source}')
        old = previous.get(item['id'], {})
        if old.get('source_sha256') != digest(source) or not target.exists() or old.get('pdf_sha256') != digest(target):
            pending.append(source)
    if pending:
        binary = shutil.which('drawio') or shutil.which('draw.io')
        if not binary:
            raise SystemExit('draw.io Desktop CLI is required to refresh Version B diagrams')
        EXPORTS.mkdir(parents=True, exist_ok=True)
        BUILD.mkdir(parents=True, exist_ok=True)
        command = [binary, '--export', '--format', 'pdf', '--crop', '--embed-diagram',
                   '--border', '12', '--disable-update', '--output', str(EXPORTS)]
        command += [str(p) for p in pending]
        command += ['--disable-gpu', '--user-data-dir=' + str(BUILD / 'profile')]
        if shutil.which('xvfb-run'):
            command = ['xvfb-run', '-a'] + command
        result = subprocess.run(command, capture_output=True, text=True, timeout=240)
        (BUILD / 'export.log').write_text(result.stdout + '\n' + result.stderr)
        if result.returncode:
            raise SystemExit('Native draw.io export failed: see build/version-b/drawio/export.log')
        receipt = {}
        for item in index:
            target = EXPORTS / (item['id'] + '.pdf')
            if not target.is_file():
                raise SystemExit(f'Missing export: {target}')
            receipt[item['id']] = {'source_sha256': digest(BASE / item['source']), 'pdf_sha256': digest(target)}
        receipt_path.write_text(json.dumps(receipt, indent=2) + '\n')
    print(f'Version B: {len(index)} editable diagrams; {len(pending)} PDF exports refreshed.')
    if args.previews:
        renderer = '/usr/bin/pdftoppm' if Path('/usr/bin/pdftoppm').exists() else shutil.which('pdftoppm')
        folder = BUILD / 'previews'
        folder.mkdir(parents=True, exist_ok=True)
        for item in index:
            subprocess.run([renderer, '-scale-to', '1600', '-png', '-singlefile',
                            str(EXPORTS / (item['id'] + '.pdf')), str(folder / item['id'])], check=True, capture_output=True)
        print('Rendered previews under build/version-b/drawio/previews/.')


if __name__ == '__main__':
    main()
