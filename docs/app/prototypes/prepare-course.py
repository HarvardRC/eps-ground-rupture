"""Prepare the small local lesson data file, or verify it without rewriting."""
import argparse
import csv
import gzip
import hashlib
import json
import struct
from collections import defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
CSV = 'data/raw/DEM_dataset.csv'
OUT = HERE / 'course-data.js'
ANGLES = (20, 30, 40, 45, 50, 60, 70)
FAMILIES = {'Monoclinal': 'Ramp', 'Pressure Ridge': 'Ridge', 'Simple': 'Step'}
ANGLE = [f'D10_K_dip{dip}_FS0.25' for dip in ANGLES]
STRENGTH = ['M5_F_dip70_FS0.25', 'M5_H_dip70_FS0.25']
COLLAPSE = [('D10_Q_dip70_FS0.25', 54), ('M5_Q_dip20_FS0.75', 58), ('D10_M_dip60_FS0.5', 47)]
MYSTERY = 'M5_H_dip20_FS0.25'


def require(condition, why):
    if not condition:
        raise ValueError(why)


def records():
    release = json.loads((ROOT / 'subprojects/webapp/data/pointer.json').read_text())
    expected = next(f['sha256'] for f in release['provenance']['inputs'] if f['path'] == CSV)
    with (ROOT / CSV).open('rb') as f:
        require(hashlib.file_digest(f, 'sha256').hexdigest() == expected, 'CSV differs from release')
    # Keep full landmarks for the illustrated trials only.
    selected = {*ANGLE, *STRENGTH, *(name for name, _ in COLLAPSE), MYSTERY}
    trials = defaultdict(list)
    with (ROOT / CSV).open(encoding='utf-8-sig', newline='') as f:
        reader = csv.reader(f)
        columns = next(reader)
        trial, slip, dip, label = map(columns.index, ['Trial', 'Slip', 'Fault_Dip', 'Scarp_Class'])
        for row in reader:
            name = row[trial]
            detail = dict(zip(columns, row)) if name in selected else None
            trials[name].append((float(row[slip]), int(row[dip]), row[label], detail))
    require(len(trials) == 3434, 'Expected data-v1 experiment set')
    for name, rows in trials.items():
        rows.sort(key=lambda row: row[0])
        require(len(rows) == len({r[0] for r in rows}) == 101 and rows[0][0] == 0, name)
    return trials, release


def check_release(data, trials, release):
    """When built locally, cross-check selected measurements and every survey vote."""
    folder = ROOT / 'dist/app/data-v1'
    manifest = next(name for name in release['files'] if name.startswith('manifest-'))
    if not (folder / manifest).is_file():
        print('No local packed release. Validating against the pinned source CSV only.')
        return

    def checked(name):
        contents = (folder / name).read_bytes()
        require(hashlib.sha256(contents).hexdigest() == release['files'][name], name)
        return contents

    meta = json.loads(checked(manifest))
    blob = gzip.decompress(checked(meta['files']['scenario_artifact']))
    offsets = {name: 101*i for i, name in enumerate(meta['trials'])}

    def value(name, stage, col):
        fmt = '<B' if col == 'scarp_class' else '<H'
        offset = meta['blocks'][col]['offset'] + (offsets[name]+stage)*struct.calcsize(fmt)
        raw = struct.unpack_from(fmt, blob, offset)[0]
        if col == 'scarp_class':
            return meta['scarp_classes'][raw]
        spec = meta['columns'][col]
        return (raw + spec['offset_steps']) / 10**spec['decimals']

    for name, rows in trials.items():
        require(value(name, 40, 'scarp_class') == rows[40][2], name)
        require(value(name, 40, 'slip') == rows[40][0], name)
    pairs = data['strength'] + data['collapse']
    for record in [*data['angle'], data['mystery'], *(item for pair in pairs for item in pair)]:
        for key, col in [('slip', 'slip'), ('name', 'scarp_class'), ('height', 'scarp_height'), ('width', 'dzw')]:
            require(value(record['trial'], record['stage'], col) == record[key], str(record))
    print('Checked all stage-40 labels and slip, and every example against data-v1.')


def prepare(trials):
    def profile(trial, stage):
        slip, dip, name, row = trials[trial][stage]
        w, h, x0, y0, xt, yt, x1, y1 = (float(row[field]) for field in (
            'DZW', 'Scarp_Height', 'DZW xmin', 'DZW xmin_y', 'Us_x', 'Us_y', 'DZW xmax', 'DZW xmax_y'))
        require(x0 <= xt < x1 and abs(x1-x0-w) < .00101 and max(y0, y1) <= yt, trial)
        base = yt - h
        return dict(trial=trial, stage=stage, slip=slip, dip=dip, name=name,
                    shape=FAMILIES[name.removesuffix(' Collapse')], collapse=name.endswith(' Collapse'),
                    height=h, width=w, x0=x0, y0=round(y0-base, 3), xt=xt, yt=h, x1=x1, y1=round(y1-base, 3))

    angle = [profile(name, 40) for name in ANGLE]
    # The idealized slide above the comparison uses trigonometry. Keep the
    # actual block measurements (rounded in the study) for the records.
    for r in angle:
        row = trials[r['trial']][r['stage']][3]
        r.update(across=float(row['HD_HW']), up=float(row['VD_HW']))
        require(0 < r['across'] < r['slip'] and 0 < r['up'] < r['slip'], r['trial'])
        require(row['Sediment_Strength'] == 'Weak', r['trial'])
    require([r['shape'] for r in angle] == ['Ridge'] * 2 + ['Ramp'] * 5, 'Angle shapes')
    require(angle[1]['height'] == angle[2]['height'] and angle[4]['width'] == min(
        r['width'] for r in angle), 'Angle comparisons')
    strength = [[profile(name, stage) for name in STRENGTH] for stage in (20, 40, 60)]
    for meters, (weak, strong) in enumerate(strength, 1):
        rows = [trials[r['trial']][r['stage']][3] for r in (weak, strong)]
        require([row['Sediment_Strength'] for row in rows] == ['Weak', 'Strong'], 'Strength labels')
        require(weak['shape'] == 'Ramp' and strong['shape'] == 'Step', 'Strength shapes')
        require(round(weak['slip']) == meters and weak['width'] > strong['width'] > 0, 'Strength comparison')
        require(weak['height'] != strong['height'], 'Expected a height difference')
        for r, row in zip((weak, strong), rows):
            r.update(up=float(row['VD_HW']), metersPerPixel=float(row['Conversion_Factor']))
            require(0 < r['height'] <= 3 and r['metersPerPixel'] > 0, 'Strength scale')
    controls = ['Depth', 'Density', 'Set', 'Fault_Seed', 'FS_depth', 'UnrupturedSed', 'Slip']
    paired = ['Fault_Dip', 'VD_HW', 'Conversion_Factor']
    for group, extra in [(angle, ['Cohesion', 'Sediment_Strength']), *((pair, paired) for pair in strength)]:
        rows = [trials[r['trial']][r['stage']][3] for r in group]
        for field in controls + extra:
            require(len({r[field] for r in rows}) == 1, f'Mismatched {field}')
    changes = [[profile(name, i), profile(name, i+1)] for name, i in COLLAPSE]
    require(all(not a['collapse'] and b['collapse'] and a['shape'] == b['shape'] for a, b in changes), 'Collapse pairs')
    counts = {dip: dict(dip=dip, total=0, shapes=[0]*3, failed=[0]*3) for dip in ANGLES}
    for rows in trials.values():
        slip, dip, label, _ = rows[40]
        require(2.006 <= slip <= 2.0098, 'Unexpected stage-40 slip')
        bucket = counts[dip]
        i = list(FAMILIES).index(label.removesuffix(' Collapse'))
        bucket['total'] += 1
        bucket['shapes'][i] += 1
        bucket['failed'][i] += int(label.endswith(' Collapse'))
    return dict(angle=angle, strength=strength, collapse=changes,
                counts=list(counts.values()), mystery=profile(MYSTERY, 40))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    trials, release = records()
    data = prepare(trials)
    check_release(data, trials, release)
    content = """// Generated by prepare-course.py from data-v1.
// Contains information from the Homogeneous and Heterogeneous 2D DEM Experiments
// (Chiama et al. 2024a, 2024b, DesignSafe-CI), made available here under the
// Open Data Commons Attribution License (ODC-By 1.0, https://opendatacommons.org/licenses/by/1-0/).
// https://doi.org/10.17603/ds2-xpq0-gw80 and https://doi.org/10.17603/ds2-gfsj-pp60
window.courseData = {
"""
    content += ',\n'.join(f'  {k}: {json.dumps(v, ensure_ascii=False)}' for k, v in data.items()) + '\n};\n'
    if args.write:
        OUT.write_text(content, encoding='utf-8')
    require(OUT.read_text(encoding='utf-8') == content, 'Run prepare-course.py --write to update course-data.js')
    print('Course profiles and counts verified.')
