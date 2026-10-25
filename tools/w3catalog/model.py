"""Catalogue text and race-slot extraction. Fail on unresolved active rawcodes."""
import json
import re


def clean(text):
    text = re.sub(r'\|c[0-9a-fA-F]{8}|\|r', '', str(text)).replace('|n', '\n')
    return '\n'.join(line.strip() for line in text.splitlines()).strip()


def name(text):
    text = clean(text).split('\n')[0]
    text = re.sub(r'\s*\[[^\W_]\]', '', text)
    text = re.sub(r'^(?:Train|Hire|Summon|Research|Upgrade to)\s+', '', text)
    return text.strip()


def race_slots(source, script, validate_literals=True):
    # Compile-time generated IDs are not stable across builds. Read their actual values
    # from the same map as the object files, using source roles only to label the fields.
    constants = {}
    for key, value in re.findall(r'^set (\w+)=(\d+)$', script, re.M):
        if int(value) > 0xffffff:
            constants.setdefault(key, set()).add(int(value))
    def resolve(value):
        if value == '0':
            return ''
        if value.isdecimal():
            number = int(value)
        elif len(constants.get(value, [])) == 1:
            number = next(iter(constants[value]))
        else:
            raise ValueError(f'Unresolved compiled rawcode {value}')
        raw = number.to_bytes(4, 'big').decode('ascii')
        if not all(33 <= ord(c) <= 126 for c in raw):
            raise ValueError(f'Invalid compiled rawcode {value}')
        return raw
    pick = (source / 'wurst/Triggers/PickRace.wurst').read_text(encoding='utf-8-sig')
    classes = dict(re.findall(r'public class (\w+) extends RaceData\s+(.*?)(?=\npublic class |\Z)', pick, re.S))
    slots, properties = {}, None
    for code, cls in re.findall(r"raceMap.put\('(.{4})', new (\w+)\(\)\)", pick):
        body = classes[cls].split('construct()', 1)[1]
        body = re.split(r'\n    (?:override |function |public )', body, maxsplit=1)[0]
        source_row = {}
        for key, value in re.findall(r'^        (\w+(?:\[\d+\])?)\s*=\s*([^\n]+)', body, re.M):
            if key in ['raceNum','raceName','colorTag','rnsiLevel','castleIdStr']:
                continue
            source_row[key] = value.split('//')[0].strip()
        start = script.index(f'Out of memory: Could not create {cls}.')
        end = re.search(r'call \w+\(\w+,' + str(int.from_bytes(code.encode(), 'big')) + r',\w+\)', script[start:])
        if not end:
            raise ValueError(f'Cannot find compiled race registration {code}')
        block = script[start:start+end.end()]
        race_name = re.search(r'raceName\s*=\s*"([^"]+)"', body)[1]
        block = block.split('="' + race_name + '"', 1)[1]
        assignments = re.findall(r'^set (\w+)\[\w+\]=([^\n]+)', block, re.M)[2:]
        direct = [key for key in source_row if '[' not in key]
        if properties is None:
            if len(direct) != len(assignments):
                raise ValueError(f'{code}: compiled/source field count differs')
            properties = dict(zip((key for key,_ in assignments), direct))
        row = {properties[key]:resolve(value) for key,value in assignments if key in properties}
        array_calls = re.findall(r'^call (\w+)\(\w+,([0-9]|1[01]),([^,)]+)\)', block, re.M)
        funcs = {fn:len([x for x in array_calls if x[0]==fn]) for fn,_,_ in array_calls}
        if sorted(funcs.values()) != [9,12]:
            raise ValueError(f'{code}: expected research and bonus arrays')
        for fn, index, value in array_calls:
            row[f'{"research" if funcs[fn] == 9 else "bonus"}[{index}]'] = resolve(value)
        if set(row) != set(source_row):
            raise ValueError(f'{code}: compiled/source slots differ')
        for key, literal in source_row.items():
            if validate_literals and re.fullmatch(r"'.{4}'", literal) and row[key] != literal[1:-1]:
                raise ValueError(f'{code}.{key}: map and source disagree')
        if len([k for k in row if k.startswith('bonus[')]) != 12:
            raise ValueError(f'{code}: expected 12 bonus choices')
        slots[code] = row
    if not slots:
        raise ValueError('No races were registered')
    return slots


def display(fields, kind, code):
    if kind == 'race':
        title = name(fields.get('atp1', ''))
        title = re.sub(r'^The \w+ - ', '', title)
    elif kind in ['aura', 'ultimate']:
        title = name(fields.get('atp1') or fields.get('anam') or '')
    elif kind == 'upgrade':
        title = name(fields.get('gtp1') or fields.get('gnam') or fields.get('atp1') or fields.get('aret') or fields.get('anam') or '')
    elif kind == 'bonus':
        # unam is often just the base building (Mercenary Camp, Voodoo Lounge).
        title = name(fields.get('utip') or fields.get('unam') or '')
    elif kind == 'other':
        title = name(fields.get('atp1') or fields.get('aret') or fields.get('anam') or '')
    else:
        title = name(fields.get('unam') or fields.get('utip') or fields.get('anam') or '')
    desc = clean(fields.get('gub1') or fields.get('utub') or fields.get('aub1') or fields.get('arut') or '')
    icon = fields.get('uico') or fields.get('gar1') or fields.get('aart') or fields.get('arar')
    return {'k': kind, 'n': title or code, **({'d': desc} if desc else {})}, icon.split(',')[0] if icon else None


def write_json(path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')
