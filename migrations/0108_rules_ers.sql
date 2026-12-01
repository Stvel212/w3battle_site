-- ERS's changes to the in-game rules (1 December 2026), on both platforms: §2 says what the game
-- state is (anything giving a player an advantage: races, bonuses, shrines...), §3 no longer says
-- "You can queue with your friends", §5 forbids leaving before the last building falls and punishes
-- staying AFK for the first 10 minutes and losing the base without resistance. Each text is
-- replaced only while it is still the one these changes were written on.
UPDATE web_mod_rules SET text_en='## In-game rules for Survival Chaos Reborn W3Champions

### §1 Punishments
Punishments are grouped into chat offenses and in-game offenses. The first offense in each category will result in a warning. With each following offense resulting in a mute or temporary ban depending on category and severity.

### §2 Manipulation
Using in-game chat to talk about the game state or manipulate others players to sabotage themselves or others will result in a mute or ban. The game state includes anything that can give any player an advantage, for example other players'' races, bonuses, shrines, heroes, armies or bases.

### §3 Preteaming and Sniping
Purposely queuing with or against another player to either team up with or focus them will not be tolerated (Can result in a ban). Any communication with another player during the game to team up is forbidden and will result in a ban.

### §4 Remaking
For the fair game purpose, remaking is mandatory if a player left in the first 10 minutes of the game and at least 2 players voted -rmk. This does not apply in case the quitter left after or in the imminence of a lost barracks, hero or fortress.

### §5 Leaving and AFK
Leaving the game before your last building is destroyed is forbidden and is a punishable offence.
A player who stays AFK for the first 10 minutes of the game and loses their base without resistance will be punished.

### §6 Toxicity
Excessive usage of bad language e.g. hate speech, harassment in game is off limits. (Can result in a mute)

### §7 Smurfing
Each player is allowed 1 smurf account. However, if either of those accounts has an ongoing ban, playing on another one during the ban will be considered ban evasion. You are also not allowed to play with main and smurf in one game.

### §8 Pausing
Each player is allowed 2 pauses for valid reasons, 5 minutes each. Players are free to resume if the player is not back in that time but we encourage good sportsmanship.

### §9 Reports
Rule Violations can be reported via Discord on Survival Chaos Reborn in [#w3c-reports](https://discord.com/channels/788513951309889556/1348937144105697291).
Post A Replay, if available a w3c match link and a brief description of the violated rule.
Ex. Red left in minute 37 (replay.w3g) https://www.w3champions.com/match/63ee4ace0099e74f44d2b087',updated_at=MAX(updated_at+1,CAST((julianday('now')-2440587.5)*86400000 AS INTEGER))
  WHERE game_id='survival-chaos' AND platform='w3c' AND text_en='## In-game rules for Survival Chaos Reborn W3Champions

### §1 Punishments
Punishments are grouped into chat offenses and in-game offenses. The first offense in each category will result in a warning. With each following offense resulting in a mute or temporary ban depending on category and severity.

### §2 Manipulation
Using in-game chat to talk about the game state or manipulate others players to sabotage themselves or others will result in a mute or ban.

### §3 Preteaming and Sniping
Purposely queuing with or against another player to either team up with or focus them will not be tolerated (Can result in a ban). You can queue with your friends, but any communication during the game itself is forbidden and will result in a ban

### §4 Remaking
For the fair game purpose, remaking is mandatory if a player left in the first 10 minutes of the game and at least 2 players voted -rmk. This does not apply in case the quitter left after or in the imminence of a lost barracks, hero or fortress.

### §5 Leaving
If leaving before being defeated has a possible impact on the match result it is an punishable offence.

### §6 Toxicity
Excessive usage of bad language e.g. hate speech, harassment in game is off limits. (Can result in a mute)

### §7 Smurfing
Each player is allowed 1 smurf account. However, if either of those accounts has an ongoing ban, playing on another one during the ban will be considered ban evasion. You are also not allowed to play with main and smurf in one game.

### §8 Pausing
Each player is allowed 2 pauses for valid reasons, 5 minutes each. Players are free to resume if the player is not back in that time but we encourage good sportsmanship.

### §9 Reports
Rule Violations can be reported via Discord on Survival Chaos Reborn in [#w3c-reports](https://discord.com/channels/788513951309889556/1348937144105697291).
Post A Replay, if available a w3c match link and a brief description of the violated rule.
Ex. Red left in minute 37 (replay.w3g) https://www.w3champions.com/match/63ee4ace0099e74f44d2b087';
UPDATE web_mod_rules SET text_en='## In-game rules for Survival Chaos Reborn W3Battle

### §1 Punishments
Punishments are grouped into chat offenses and in-game offenses. The first offense in each category will result in a warning. With each following offense resulting in a mute or temporary ban depending on category and severity.

### §2 Manipulation
Using in-game chat to discuss the game state or to manipulate other players into sabotaging themselves or others is prohibited. The game state includes anything that can give any player an advantage, for example other players'' races, bonuses, shrines, heroes, armies or bases. A first offense results in a mute. Repeated or continued manipulation results in a ban. In most cases, the moderator decides the final punishment.

### §3 Preteaming and Sniping
Purposely queuing with or against another player to either team up with or focus them will not be tolerated (Can result in a ban). Any communication with another player during the game to team up is forbidden and will result in a ban.

### §4 Remaking
For the fair game purpose, remaking is mandatory if a player left in the first 10 minutes of the game and at least 2 players voted -rmk. This does not apply in case the quitter left after or in the imminence of a lost barracks, hero or fortress.

### §5 Leaving and AFK
Leaving the game before your last building is destroyed is forbidden and is a punishable offence.
A player who stays AFK for the first 10 minutes of the game and loses their base without resistance will be punished.

### §6 Toxicity
Excessive usage of bad language e.g. hate speech, harassment in game is off limits. (Can result in a mute)

### §7 Pausing
Each player is allowed 2 pauses for valid reasons, 5 minutes each. Players are free to resume if the player is not back in that time but we encourage good sportsmanship.

### §8 Anul Game
A game may only be annulled if it is a test game or if a critical bug occurs on the map.',updated_at=MAX(updated_at+1,CAST((julianday('now')-2440587.5)*86400000 AS INTEGER))
  WHERE game_id='survival-chaos' AND platform='bnet' AND text_en='## In-game rules for Survival Chaos Reborn W3Battle

### §1 Punishments
Punishments are grouped into chat offenses and in-game offenses. The first offense in each category will result in a warning. With each following offense resulting in a mute or temporary ban depending on category and severity.

### §2 Manipulation
Using in-game chat to discuss the game state or to manipulate other players into sabotaging themselves or others is prohibited. A first offense results in a mute. Repeated or continued manipulation results in a ban. In most cases, the moderator decides the final punishment.

### §3 Preteaming and Sniping
Purposely queuing with or against another player to either team up with or focus them will not be tolerated (Can result in a ban). You can queue with your friends, but any communication during the game itself is forbidden and will result in a ban

### §4 Remaking
For the fair game purpose, remaking is mandatory if a player left in the first 10 minutes of the game and at least 2 players voted -rmk. This does not apply in case the quitter left after or in the imminence of a lost barracks, hero or fortress.

### §5 Leaving
If leaving before being defeated has a possible impact on the match result it is an punishable offence.

### §6 Toxicity
Excessive usage of bad language e.g. hate speech, harassment in game is off limits. (Can result in a mute)

### §7 Pausing
Each player is allowed 2 pauses for valid reasons, 5 minutes each. Players are free to resume if the player is not back in that time but we encourage good sportsmanship.

### §8 Anul Game
A game may only be annulled if it is a test game or if a critical bug occurs on the map.';
