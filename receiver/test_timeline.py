import json
from pathlib import Path
import tempfile
import unittest
from dnswire import Authority
from outbox import Outbox
from test_receiver import EMPTY, answer, query, ZONE, TICKET

def host(attempt=0):
    return f"r5-0-{attempt}.{'0'*14}.{'a'*55}.{'b'*55}.{'c'*55}.{TICKET}.{ZONE}"

class TimelineTest(unittest.TestCase):
    def test_r6_printable_rawcode_wire_and_minimization(self):
        authority=Authority(ZONE,'ns1.w3battle.net')
        full=f"r6-0-0.{'0'*14}.{'a'*52}.{'b'*52}.{'c'*52}.{TICKET}.{ZONE}"
        events=[]
        authority.reply(query(full),events.append)
        self.assertEqual(events[0]['version'],6)
        self.assertEqual(len(events[0]['payload']),156)
        for offset in range(6):
            self.assertEqual(authority.reply(query('.'.join(full.split('.')[offset:]),2),events.append)[3]&15,0)
        self.assertEqual(len(events),1)

    def test_dns_parents_case_retry_and_durable_deduplication(self):
        authority=Authority(ZONE,'ns1.w3battle.net')
        with tempfile.TemporaryDirectory() as folder:
            path=Path(folder)/'q.sqlite'
            q=Outbox(path)
            for attempt in range(2):
                for kind in (1,28):
                    self.assertEqual(answer(authority.reply(query(host(attempt).upper(),kind),q.add)),EMPTY)
            self.assertEqual(q.db.execute('SELECT count(*) FROM queue').fetchone()[0],1)
            q.close()
            q=Outbox(path)
            data=json.loads(q.take()[1])
            self.assertEqual(data['version'],5)
            self.assertEqual(len(data['payload']),165)
            self.assertEqual(data['header'],'0'*14)
            q.close()
        events=[]
        for offset in range(6):
            self.assertEqual(authority.reply(query('.'.join(host().split('.')[offset:]),2),events.append)[3]&15,0)
        for bad in [host(2),host().replace('r5-0','r5-4'),host().replace('a'*55,'a'*54)]:
            authority.reply(query(bad),events.append)
        self.assertEqual(events,[])

    def test_critical_receipts_preempt_history_and_keep_reserved_capacity(self):
        with tempfile.TemporaryDirectory() as folder:
            q=Outbox(Path(folder)/'q.sqlite',capacity=10)
            try:
                for i in range(9): q.add(dict(ticket=TICKET,slot=0,event='timeline',version=5,header=str(i),payload='a'))
                with self.assertRaises(RuntimeError): q.add(dict(ticket=TICKET,slot=0,event='timeline',version=5,header='9',payload='a'))
                q.add(dict(ticket=TICKET,slot=0,event='w0'))
                self.assertEqual(json.loads(q.take()[1])['event'],'w0')
            finally: q.close()
