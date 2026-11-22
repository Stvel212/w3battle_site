-- Moderation by platform: W3Champions and Battle.net each have their own rules, and a report
-- says which of them it happened on. The rules written so far (for the site as a whole) stay as
-- Battle.net's; the W3Champions rules are the owner's text of 2026-11-22, in English.
CREATE TABLE web_mod_rules_by_platform (
  game_id TEXT NOT NULL,
  platform TEXT NOT NULL CHECK(platform IN ('w3c','bnet')),
  text_ru TEXT NOT NULL DEFAULT '',
  text_en TEXT NOT NULL DEFAULT '',
  user_id TEXT REFERENCES web_users(id),
  updated_at INTEGER NOT NULL,
  PRIMARY KEY(game_id,platform)
);
INSERT INTO web_mod_rules_by_platform(game_id,platform,text_ru,text_en,user_id,updated_at)
  SELECT game_id,'bnet',text_ru,text_en,user_id,updated_at FROM web_mod_rules;
DROP TABLE web_mod_rules;
ALTER TABLE web_mod_rules_by_platform RENAME TO web_mod_rules;
INSERT INTO web_mod_rules(game_id,platform,text_en,updated_at) VALUES('survival-chaos','w3c',replace('## In-game rules for Survival Chaos Reborn W3Champions\n\n### §1 Punishments\nPunishments are grouped into chat offenses and in-game offenses. The first offense in each category will result in a warning. With each following offense resulting in a mute or temporary ban depending on category and severity.\n\n### §2 Manipulation\nUsing in-game chat to talk about the game state or manipulate others players to sabotage themselves or others will result in a mute or ban.\n\n### §3 Preteaming and Sniping\nPurposely queuing with or against another player to either team up with or focus them will not be tolerated (Can result in a ban). You can queue with your friends, but any communication during the game itself is forbidden and will result in a ban\n\n### §4 Remaking\nFor the fair game purpose, remaking is mandatory if a player left in the first 10 minutes of the game and at least 2 players voted -rmk. This does not apply in case the quitter left after or in the imminence of a lost barracks, hero or fortress.\n\n### §5 Leaving\nIf leaving before being defeated has a possible impact on the match result it is an punishable offence.\n\n### §6 Toxicity\nExcessive usage of bad language e.g. hate speech, harassment in game is off limits. (Can result in a mute)\n\n### §7 Smurfing\nEach player is allowed 1 smurf account. However, if either of those accounts has an ongoing ban, playing on another one during the ban will be considered ban evasion. You are also not allowed to play with main and smurf in one game.\n\n### §8 Pausing\nEach player is allowed 2 pauses for valid reasons, 5 minutes each. Players are free to resume if the player is not back in that time but we encourage good sportsmanship.\n\n### §9 Reports\nRule Violations can be reported via Discord on Survival Chaos Reborn in [#w3c-reports](https://discord.com/channels/788513951309889556/1348937144105697291).\nPost A Replay, if available a w3c match link and a brief description of the violated rule.\nEx. Red left in minute 37 (replay.w3g) https://www.w3champions.com/match/63ee4ace0099e74f44d2b087','\n',char(10)),CAST(strftime('%s','now') AS INTEGER)*1000);
-- A report on a W3Champions game is W3Champions'; the others were filed before the choice existed.
ALTER TABLE web_mod_reports ADD COLUMN platform TEXT NOT NULL DEFAULT 'bnet' CHECK(platform IN ('w3c','bnet'));
UPDATE web_mod_reports SET platform='w3c' WHERE match_id IN (SELECT match_id FROM w3c_imports);
