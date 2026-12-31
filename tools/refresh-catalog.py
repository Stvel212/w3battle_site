"""Regenerate the Survival Chaos catalogue from a built map and its matching sources.

Requires Pillow and a local StormLib DLL. The map and game archives are opened read-only.
Usage: python tools/refresh-catalog.py --map MAP.w3x --source REPO --stormlib DLL --game-dir WC3 --baseline-ref COMMIT --audit DIR
"""
import argparse
import hashlib
import io
import json
import math
import re
import shutil
import subprocess
from pathlib import Path
from collections import Counter
from PIL import Image
from w3catalog.archive import Archive, object_records
from w3catalog.model import clean, display, race_slots, write_json
from w3catalog.history import historical_catalog

SITE = Path(__file__).resolve().parents[1]
DATA = SITE / 'web/games/survival-chaos'


def stock_profiles(archives):
    records = {}
    for archive in reversed(archives):
        for race in ['Human','Orc','Undead','NightElf','Neutral','Campaign']:
            for suffix in ['UnitStrings','UnitFunc','AbilityStrings','AbilityFunc','UpgradeStrings','UpgradeFunc']:
                try:
                    text = archive.read(f'Units\\{race}{suffix}.txt').decode('utf-8-sig', 'replace')
                except KeyError:
                    continue
                code = None
                for line in text.splitlines():
                    if re.fullmatch(r'\[.{4}\]', line.strip()):
                        code = line.strip()[1:-1]
                    elif code and '=' in line and not line.lstrip().startswith('//'):
                        key, value = line.split('=', 1)
                        records.setdefault(code, {})[key.lower()] = value.strip().strip('"')
    return records


def generate(args):
    map_archive = Archive(args.map, args.stormlib)
    stock = [Archive(args.game_dir / n, args.stormlib) for n in ['War3Patch.mpq','War3x.mpq','war3.mpq']]
    archives = [map_archive, *stock]
    try:
        return generate_open(args, archives, stock_profiles(stock))
    finally:
        for archive in archives:
            archive.close()


def generate_open(args, archives, profiles):
    all_objects = {}
    for ext in ['w3u','w3a','w3q']:
        for code, entry in object_records(archives[0].read('war3map.' + ext), ext != 'w3u').items():
            entry['type'] = ext
            if code in all_objects:
                raise ValueError(f'Rawcode collides across object types: {code}')
            all_objects[code] = entry
    try:
        wts = dict(re.findall(r'STRING (\d+)\s*\{\s*([\s\S]*?)\s*\}', archives[0].read('war3map.wts').decode('utf-8-sig')))
    except KeyError:
        wts = {}
    def fields(code, seen=()):
        entry = all_objects.get(code)
        base = entry['base'] if entry else code
        values = profiles.get(base, {}) | profiles.get(code, {})
        prefix = {'w3a':'a','w3q':'g'}.get(entry['type'] if entry else '', 'u')
        result = {}
        art, tip, desc = {'u':('uico','utip','utub'),'a':('aart','atp1','aub1'),'g':('gar1','gtp1','gub1')}[prefix]
        # Stock tooltips contain locale text and unresolved <object,field> macros.
        # Only import the map's descriptions, not a base ability's unrelated text.
        for target, source in [(art,'art')]:
            if source in values:
                result[target] = values[source]
        if entry:
            if base != code and base not in seen and base in all_objects:
                result.update(fields(base, (*seen, code)))
            result.update(entry['fields'])
            # Local game archives may be translated; explicit map tooltips take
            # precedence over an inherited stock name (e.g. Warden/Dark Knight).
            explicit = entry['fields']
            if 'unam' not in explicit and explicit.get('utip'):
                result['unam'] = explicit['utip']
        for key, value in list(result.items()):
            if isinstance(value, str) and value.startswith('TRIGSTR_'):
                result[key] = wts[value[8:].lstrip('0') or '0']
        return result
    git = shutil.which('git')
    baseline_ref = subprocess.check_output([git,'rev-parse',args.baseline_ref],cwd=SITE,text=True).strip()
    def baseline_file(relative):
        return subprocess.check_output([git,'show',baseline_ref+':'+relative],cwd=SITE)
    old = {}
    for i in range(10):
        old.update(json.loads(baseline_file(f'web/games/survival-chaos/codes-{i}.json')))
    races = {}
    for path in sorted(DATA.glob('races-*.json')):
        races.update(json.loads(path.read_text(encoding='utf-8')))
    script = archives[0].read('war3map.j').decode('utf-8').replace('\r\n','\n')
    slots = race_slots(args.source, script)
    if set(slots) != set(races):
        raise ValueError('Active races differ from the published roster; provide matching map sources')
    for code, race in races.items():
        text = clean(fields(code).get('aub1',''))
        parts = re.split(r'(?:^|\n)(Units|Buildings|Upgrades|Magic|Traits|Difficulty|Created|Reworked):',text)
        sections = dict(zip(parts[1::2],parts[2::2]))
        for key in race['sec']:
            if key not in sections:
                raise ValueError(f'{code}: missing race section {key}')
            race['sec'][key] = [line.strip() for line in sections[key].splitlines() if line.strip()]
    kinds = {c: e['k'] for c,e in old.items()}
    # Cover every trainable map unit/hero and research, including bonus replacements.
    for code, obj in all_objects.items():
        f = fields(code)
        if obj['type'] == 'w3a' and kinds.get(code) == 'upgrade':
            kinds[code] = 'other'
        if obj['type'] == 'w3a' and '(Pick Bonus)' in clean(str(f.get('atp1',''))+str(f.get('anam',''))):
            kinds[code] = 'upgrade'
        if obj['type'] == 'w3u' and (obj['fields'].get('unam') or obj['fields'].get('utip') or code in old) and f.get('uico') and 'Aloc' not in f.get('uabi',''):
            if not re.search(r'dummy|placeholder', str(f.get('unam','')), re.I):
                kinds[code] = 'hero' if code[0].isupper() else 'unit'
        elif obj['type'] == 'w3q' and (f.get('gnam') or f.get('gtp1')):
            kinds[code] = 'upgrade'
    required = set()
    for code, row in slots.items():
        kinds[code] = 'race'
        required.add(code)
        for role, rawcode in row.items():
            if not rawcode or role in ['auraPickId','raceInfoId']:
                continue
            kinds[rawcode] = ('bonus' if role.startswith('bonus[') else 'hero' if role.startswith('hero') else
                              'upgrade' if role.startswith('research[') or role.endswith('Up') else 'unit')
            required.add(rawcode)
        # Aura choices come from the race's actual spellbook, including fourth choices.
        for rawcode in str(fields(row['auraPickId']).get('spb1', '')).split(','):
            if rawcode:
                kinds[rawcode] = 'aura'
                required.add(rawcode)
    ultimate_source = (args.source/'wurst/Ultimates/PickUltimate.wurst').read_text(encoding='utf-8-sig')
    ultimate_ids = set(re.findall(r"'(A.{3})'", ultimate_source))
    for code, obj in all_objects.items():
        f = obj['fields']
        if 'Pick Ultimate' in str(f.get('anam','')) and f.get('spb1'):
            ultimate_ids.update(f['spb1'].split(','))
    for rawcode in ultimate_ids:
        if rawcode in all_objects and fields(rawcode).get('aart'):
            kinds[rawcode] = 'ultimate'
            required.add(rawcode)
    # Historical aliases survive when a former rawcode no longer exists in the map.
    sprite_old = Image.open(io.BytesIO(baseline_file('web/img/icons.webp'))).convert('RGBA')
    cells, icon_indices, icon_sources = [], {}, {}
    missing, omitted, legacy, fallbacks = [], [], [], []
    entries, changed = {}, []
    for code, kind in sorted(kinds.items()):
        f = fields(code)
        entry, icon_path = display(f, kind, code)
        if icon_path and icon_path.lower().endswith('btnpandapower.blp'):
            # This named texture is absent even from the released map and stock MPQs.
            # Use the race's actual icon rather than another upgrade's artwork.
            fallbacks.append({'code':code,'missing':icon_path,'replacement':'A190 race icon'})
            icon_path=fields('A190')['aart']
        historical = code not in all_objects and code in old
        if historical:
            entry = {k:v for k,v in old[code].items() if k != 'i'}
        if entry['n']==code and code in old and code not in required:
            # An unnamed reused rawcode is not proof that its old label is still valid.
            omitted.append({'code':code,'reason':'no explicit map label; retained in historical profile'})
            continue
        if entry['n'] == code:
            missing.append({'code':code,'reason':'name','required':code in required})
        icon_key = str(icon_path or '').lower().replace('/', '\\')
        if historical or not icon_path:
            icon_key = 'legacy:' + str(old.get(code, {}).get('i', code))
        if icon_key not in icon_indices:
            picture, origin = None, None
            if icon_path:
                for idx, archive in enumerate(archives):
                    try:
                        raw = archive.read(icon_path)
                    except KeyError:
                        continue
                    picture = Image.open(io.BytesIO(raw)).convert('RGBA')
                    origin = 'map' if idx == 0 else 'stock'
                    break
            if picture is None and old.get(code, {}).get('i') is not None:
                idx = old[code]['i']
                picture = sprite_old.crop(((idx % 24)*48, (idx//24)*48, (idx%24+1)*48, (idx//24+1)*48))
                origin = 'legacy'
                legacy.append({'code':code,'path':icon_path,'required':code in required})
            if picture is not None:
                icon_indices[icon_key] = len(cells)
                cells.append(picture.resize((48,48), Image.Resampling.LANCZOS))
                icon_sources[icon_key] = origin
        if icon_key in icon_indices:
            entry['i'] = icon_indices[icon_key]
        else:
            if code not in required and code not in old:
                omitted.append({'code':code,'reason':'unreferenced object has no readable icon','path':icon_path})
                continue
            missing.append({'code':code,'reason':'icon','path':icon_path,'required':code in required})
        entries[code] = entry
        before = old.get(code, {})
        if {k:v for k,v in before.items() if k != 'i'} != {k:v for k,v in entry.items() if k != 'i'}:
            changed.append(code)
    def historical_icon(code, icon_path, archive):
        key=str(icon_path or '').lower().replace('/','\\')
        if key in icon_indices: return icon_indices[key]
        picture=None
        if icon_path:
            for candidate in [archive,*archives[1:]]:
                try: raw=candidate.read(icon_path)
                except KeyError: continue
                picture=Image.open(io.BytesIO(raw)).convert('RGBA'); break
        if picture is None and old.get(code,{}).get('i') is not None:
            index=old[code]['i']; key='baseline:'+str(index)
            if key in icon_indices: return icon_indices[key]
            picture=sprite_old.crop(((index%24)*48,(index//24)*48,(index%24+1)*48,(index//24+1)*48))
        if picture is None: return None
        icon_indices[key]=len(cells)
        cells.append(picture.resize((48,48),Image.Resampling.LANCZOS))
        return icon_indices[key]
    history=historical_catalog(args.legacy_map,args.source,args.stormlib,entries,slots,old,historical_icon,
                               {code:row['art'] for code,row in profiles.items() if row.get('art')})
    history.append({'id':'current','map':args.map.name,'sha256':hashlib.sha256(args.map.read_bytes()).hexdigest(),'races':slots,'codes':{}})
    report = {'map':args.map.name,'sha256':hashlib.sha256(args.map.read_bytes()).hexdigest(),'baseline':baseline_ref,
              'before':len(old),'after':len(entries),'added':len(set(entries)-set(old)),
              'changed':len(changed),'kinds':dict(Counter(e['k'] for e in entries.values())),
              'icons':len(cells),'iconSources':dict(Counter(icon_sources.values())),
              'required':len(required),'missing':missing,'omitted':omitted,'legacyIcons':legacy,'fallbackIcons':fallbacks}
    write_json(args.audit/'report.json', report)
    write_json(args.audit/'slots.json', slots)
    write_json(args.audit/'entries.json', entries)
    print(json.dumps(report, ensure_ascii=False, indent=2))
    if missing:
        raise ValueError('Catalogue has unresolved records; see audit report before publishing')
    atlas = Image.new('RGBA',(24*48, math.ceil(len(cells)/24)*48))
    for idx, picture in enumerate(cells):
        atlas.paste(picture, ((idx%24)*48,(idx//24)*48))
    atlas.save(args.audit/'icons.webp', quality=75, method=6)
    if args.write:
        # Keep the ten existing shards and importer stable; each shard stays bounded.
        ordered = sorted(entries)
        size = math.ceil(len(ordered)/10)
        for i in range(10):
            write_json(DATA/f'codes-{i}.json', {c:entries[c] for c in ordered[i*size:(i+1)*size]})
        (SITE/'web/img/icons.webp').write_bytes((args.audit/'icons.webp').read_bytes())
        write_json(DATA/'catalog-manifest.json', {'map': report['map'], 'sha256':report['sha256'],
                   'source': {'commit':subprocess.check_output([git,'rev-parse','HEAD'],cwd=args.source,text=True).strip(),
                              'pickRaceSha256':hashlib.sha256((args.source/'wurst/Triggers/PickRace.wurst').read_bytes()).hexdigest()},
                   'baseline':baseline_ref,'races':slots,'required':sorted(required),'objects':len(entries),'icons':len(cells),'fallbackIcons':fallbacks})
        write_json(DATA/'catalog-builds.json',history)
        write_json(DATA/'raceObjects-0.json', {c:{k:v for k,v in row.items() if k.startswith(('castle','barrack'))} for c,row in slots.items()})
        for path in sorted(DATA.glob('races-*.json')):
            previous = json.loads(path.read_text(encoding='utf-8'))
            write_json(path, {code:races[code] for code in previous})
        heroes = {c: sorted({row[f'hero{i}'] for i in range(1,5)} |
                    {h for h in json.loads((DATA/'raceHeroes-0.json').read_text(encoding='utf-8')).get(c,[]) if h in entries and entries[h]['k']=='hero'})
                  for c,row in slots.items()}
        write_json(DATA/'raceHeroes-0.json', heroes)
    return report


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for arg in ['map','source','stormlib','game-dir']:
        parser.add_argument('--'+arg, required=True, type=Path)
    parser.add_argument('--audit', type=Path, required=True)
    parser.add_argument('--legacy-map',type=Path,action='append',default=[])
    parser.add_argument('--baseline-ref',required=True,help='Immutable catalogue baseline commit (recorded in catalog-manifest.json)')
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    args.audit.mkdir(parents=True, exist_ok=True)
    generate(args)
