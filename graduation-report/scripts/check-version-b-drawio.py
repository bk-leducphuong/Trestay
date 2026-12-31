#!/usr/bin/env python3
"""Validate Version B's diagram inventory, graph references and export receipt."""
import hashlib
import json
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / 'version-b/shared/diagrams/drawio'


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    index = json.loads((BASE / 'index.json').read_text())['diagrams']
    receipt = json.loads((BASE / 'exports.json').read_text())
    assert {p.name for p in BASE.glob('*.drawio')} == {d['source'] for d in index}, 'Drawing inventory differs from index'
    for item in index:
        path = BASE / item['source']
        assert digest(BASE / item['legacy_source']) == item['legacy_sha256'], f'Archived source changed: {path.name}'
        assert digest(path) == receipt[item['id']]['source_sha256'], f'Stale export: {path.name}'
        pdf = BASE.parent / 'exports/vi' / (item['id'] + '.pdf')
        assert digest(pdf) == receipt[item['id']]['pdf_sha256'], f'Export changed: {pdf.name}'
        pages = ET.parse(path).getroot().findall('diagram')
        assert len(pages) == 1 and pages[0].get('id') == item['id'] + '-vi', f'Invalid page: {path.name}'
        cells = pages[0].findall('./mxGraphModel/root/mxCell')
        ids = {c.get('id') for c in cells}
        assert len(ids) == len(cells) and {'0', '1'} <= ids, f'Invalid IDs: {path.name}'
        for c in cells:
            assert not c.get('parent') or c.get('parent') in ids, f'Dangling parent: {path.name}'
            assert 'image=' not in c.get('style', '') and 'data:image' not in c.get('value', ''), f'Raster drawing: {path.name}'
            if c.get('edge') == '1':
                g = c.find('mxGeometry')
                assert g is not None and g.get('relative') == '1', f'Invalid edge geometry: {path.name}'
                for endpoint in ['source', 'target']:
                    if c.get(endpoint):
                        assert c.get(endpoint) in ids, f'Dangling endpoint: {path.name}'
                    else:
                        assert g.find(f"mxPoint[@as='{endpoint}Point']") is not None, f'Missing endpoint: {path.name}'
    print(f'Version B diagrams: {len(index)} editable sources, valid graphs, preserved TikZ originals, current vector exports.')


if __name__ == '__main__':
    main()
