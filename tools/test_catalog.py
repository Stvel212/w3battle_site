import struct
import unittest
from w3catalog.archive import object_records
from w3catalog.model import clean, name, display
from w3catalog.history import require_safe_alias, historical_fields


class CatalogueTests(unittest.TestCase):
    def test_historical_objects_inherit_map_fields_and_stock_art(self):
        objects={'R001':{'base':'Rhan','type':'w3q','fields':{'gnam':'Old research'}},
                 'R002':{'base':'R001','type':'w3q','fields':{'gtp1':'Old research Lv2'}}}
        fields=historical_fields('R002',objects,{'Rhan':'armor.blp'})
        self.assertEqual(fields,{'gnam':'Old research','gtp1':'Old research Lv2','gar1':'armor.blp'})

    def test_historical_collision_requires_alias(self):
        old={'k':'unit','n':'Exalted Oracles'}
        current={'x00q':{'k':'unit','n':'Fort Lv3'}}
        with self.assertRaisesRegex(ValueError,'Unresolved historical collision x00q'):
            require_safe_alias('x00q',old,current,{})
        require_safe_alias('x00q',old,current,{'x00q':'legacy0:x00q'})
        require_safe_alias('x00q',old,{'x00q':old},{})

    def test_bonus_prefers_choice_over_generic_building(self):
        entry, _ = display({'unam':'Mercenary Camp','utip':'Veteran Scum [|cffffcc00E|r]'}, 'bonus','h032')
        self.assertEqual(entry['n'],'Veteran Scum')

    def test_spell_uses_map_icon_and_description(self):
        entry, icon = display({'atp1':'Precision UW','aart':'correct.blp','aub1':'Deals 3750 damage.'},'ultimate','A0OL')
        self.assertEqual(icon,'correct.blp')
        self.assertEqual(entry['d'],'Deals 3750 damage.')

    def test_hotkeys_colors_and_linebreaks(self):
        self.assertEqual(name('Shieldbreaker [|cffffcc00E|r]'),'Shieldbreaker')
        self.assertEqual(name('Energy [С]'),'Energy')
        self.assertEqual(clean('|cffffcc00Upgrades:|r |n +1 armor'),'Upgrades:\n+1 armor')

    def test_multilevel_icon_uses_first_choice(self):
        _, icon = display({'gnam':'Magic','gar1':'adept.blp,master.blp'},'upgrade','R01I')
        self.assertEqual(icon,'adept.blp')

    def test_binary_reader_preserves_first_level_and_base(self):
        def mod(level,text):
            return b'gtp1'+struct.pack('<iii',3,level,0)+text.encode()+b'\0R001'
        data=struct.pack('<ii',2,0)+struct.pack('<i',1)+b'RhanR001'+struct.pack('<i',2)+mod(2,'Level 2')+mod(1,'Level 1')
        parsed=object_records(data,True)['R001']
        self.assertEqual(parsed['base'],'Rhan')
        self.assertEqual(parsed['fields']['gtp1'],'Level 1')
        self.assertEqual(parsed['levels']['gtp1'][2],'Level 2')
        with self.assertRaises(ValueError): object_records(data+b'bad',True)

    def test_binary_rawcodes_are_case_sensitive(self):
        obj=lambda c:b'hfoo'+c+struct.pack('<i',0)
        data=struct.pack('<iii',2,0,2)+obj(b'u04Z')+obj(b'U04Z')
        self.assertEqual(set(object_records(data)),{'u04Z','U04Z'})


if __name__=='__main__': unittest.main()
