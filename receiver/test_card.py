import json
from pathlib import Path
import tempfile
import unittest

from dnswire import Authority
from outbox import Outbox
from test_receiver import query, ZONE, TICKET


class CardTest(unittest.TestCase):
    def test_c02_card_fragments_and_parents(self):
        a, events = Authority(ZONE, "ns1.w3battle.net"), []
        frag0, frag1 = "a" * 25, "bcde"
        name0 = f"r8-0-c02-02-0.z{frag0}.{TICKET}.{ZONE}"
        name1 = f"r8-0-c02-12-0.z{frag1}.{TICKET}.{ZONE}"
        self.assertLessEqual(len(name0), 253)
        with tempfile.TemporaryDirectory() as tmp:
            q = Outbox(Path(tmp) / "card.sqlite")
            try:
                # Both DNS types and an upper-case retry still deliver each fragment once.
                for kind in (1, 28):
                    for name in (name0, name1):
                        a.reply(query(name.upper(), kind), q.add)
                rows = [json.loads(r[0]) for r in q.db.execute("SELECT body FROM queue").fetchall()]
                self.assertEqual(len(rows), 2)
                self.assertEqual({r["part"] for r in rows}, {0, 1})
                self.assertEqual(next(r for r in rows if r["part"] == 0), {
                    "ticket": TICKET, "slot": 0, "event": "card", "version": 8,
                    "part": 0, "parts": 2, "payload": frag0})
            finally:
                q.close()
        # QNAME-minimizing resolvers walk the parents; each must answer NOERROR.
        for start in range(3):
            response = a.reply(query(".".join(name0.split(".")[start:]), 2), events.append)
            self.assertEqual(response[3] & 15, 0)
        # part >= parts, an out-of-range count, and a short non-final fragment are ignored.
        for bad in (name0.replace("c02-02", "c02-22"), name0.replace("c02-02", "c02-04"),
                    name0.replace("z" + frag0, "z" + "a" * 24)):
            a.reply(query(bad), events.append)
        self.assertEqual(events, [])

    def test_c03_picks_rounds_need_a_game_id(self):
        a, events = Authority(ZONE, "ns1.w3battle.net"), []
        game = "g" + "1" * 15
        a.reply(query(f"r8-2-c03-02-1.z{'a' * 25}.{game}.{ZONE}"), events.append)
        a.reply(query(f"r8-2-c03-12-1.zbc.{game}.{ZONE}"), events.append)
        self.assertEqual(events, [
            {"ticket": game, "slot": 2, "event": "picks", "version": 8, "part": 0, "parts": 2, "payload": "a" * 25, "round": 1},
            {"ticket": game, "slot": 2, "event": "picks", "version": 8, "part": 1, "parts": 2, "payload": "bc", "round": 1}])
        # A bot ticket and a broken split are ignored.
        a.reply(query(f"r8-2-c03-12-1.zbc.{TICKET}.{ZONE}"), events.append)
        a.reply(query(f"r8-2-c03-22-1.zbc.{game}.{ZONE}"), events.append)
        self.assertEqual(len(events), 2)


if __name__ == "__main__":
    unittest.main()
