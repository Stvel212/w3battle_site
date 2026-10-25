"""Build historical ID aliases without confusing regenerated rawcodes with identity."""
import hashlib
from collections import defaultdict
from .archive import Archive, object_records
from .model import display, race_slots


def require_safe_alias(code, entry, current, aliases):
    """Never silently interpret a known historical object as a different current one."""
    if code not in aliases and code in current and entry['n'] != code:
        existing = current[code]
        if (entry['k'], entry['n']) != (existing['k'], existing['n']):
            raise ValueError(f'Unresolved historical collision {code}: {entry["n"]} -> {existing["n"]}')


def historical_fields(code, objects, stock_icons, seen=()):
    record = objects.get(code)
    if not record or code in seen:
        return {}
    base = record['base']
    fields = historical_fields(base,objects,stock_icons,(*seen,code)) if base != code else {}
    icon = stock_icons.get(code) or stock_icons.get(base)
    art = {'w3u':'uico','w3a':'aart','w3q':'gar1'}[record['type']]
    if icon and art not in fields:
        fields[art] = icon
    return fields | record['fields']


def historical_catalog(paths, source, library, entries, current_slots, baseline, add_icon, stock_icons):
    profiles = []
    by_name = defaultdict(list)
    for code, entry in entries.items():
        by_name[(entry['k'],entry['n'])].append(code)
    for number, path in enumerate(paths):
        archive = Archive(path, library)
        try:
            script = archive.read('war3map.j').decode('utf-8').replace('\r\n','\n')
            slots = race_slots(source,script,validate_literals=False)
            objects = {}
            for ext in ['w3u','w3a','w3q']:
                for code, record in object_records(archive.read('war3map.'+ext),ext!='w3u').items():
                    objects[code] = record | {'type':ext}
            kind_by_id, roles = {}, defaultdict(set)
            for race,row in slots.items():
                for role,old in row.items():
                    if old and role not in ['raceInfoId','auraPickId']:
                        roles[old].add(current_slots[race][role])
                        kind_by_id[old] = ('bonus' if role.startswith('bonus[') else 'hero' if role.startswith('hero') else
                            'upgrade' if role.startswith('research[') or role.endswith('Up') else 'unit')
            aliases = {}
            for code in sorted(set(objects)|set(baseline)):
                if code in roles and len(roles[code]) == 1:
                    target = next(iter(roles[code]))
                    if target in entries:
                        aliases[code] = target
                        continue
                obj = historical_fields(code,objects,stock_icons)
                # Stable names from the compiled object; baseline is used only for
                # stock-inherited labels, never the user's localized game profile.
                kind = kind_by_id.get(code,baseline.get(code,{}).get('k'))
                if not kind:
                    if obj.get('gnam'): kind='upgrade'
                    elif obj.get('unam') or obj.get('utip'): kind='hero' if code[0].isupper() else 'unit'
                    else: continue
                entry, icon = display(obj,kind,code)
                if entry['n']==code and code in baseline:
                    entry={k:v for k,v in baseline[code].items() if k!='i'}
                if entry['n']==code:
                    continue
                same = by_name.get((entry['k'],entry['n']),[])
                if code in same:
                    aliases[code]=code
                elif len(same)==1:
                    aliases[code]=same[0]
                elif code in baseline or code in entries:
                    key=f'legacy{number}:{code}'
                    index=add_icon(code,icon,archive)
                    if index is not None:
                        entry['i']=index
                        entries[key]=entry
                        aliases[code]=key
                require_safe_alias(code,entry,entries,aliases)
            profiles.append({'id':f'legacy{number}','map':path.name,
                'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'races':slots,'codes':aliases})
        finally:
            archive.close()
    return profiles
