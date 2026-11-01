(()=>{var Ir={tour:{title:"Tournaments",sub:"Brackets, results and past tournaments",create:"Create tournament",all:"All tournaments",none:"No tournaments yet.",notFound:"Tournament not found.",noService:"Tournaments will work once the auth service (with tournaments.js) is installed on the server.",f:{all:"All",running:"Live",registration:"Registration",finished:"Finished"},st:{registration:"Registration",upcoming:"Upcoming",running:"Live",finished:"Finished",cancelled:"Cancelled"},tabs:{info:"Info",bracket:"Bracket",table:"Standings",log:"Log",manage:"Manage"},se:"Single Elimination",lobby4:"4-player lobbies",adv2short:"top 2 advance",nPlayers:"{n} players",registered:"registered",lobbiesPlayed:"{a} / {b} lobbies played",k:{format:"Bracket",players:"Players",games:"Games",advance:"Advance",rounds:"Rounds",seeding:"Seeding",map:"Map",title:"Title",size:"Max players",lobbySize:"Players per lobby",tours:"Rounds",finalTop:"Final for the best after the rounds",groupGames:"Games per group",qual:"Qualify from group",points:"Points per place",pointsFull:"Points per lobby place (1st, 2nd, …)"},advN:"{n} per lobby",seed:{mmr:"by MMR",random:"random",order:"sign-up order"},champion:"Champion",firsts:"first places",firstsShort:"1st places",seedL:"seed",daysShort:"d",lasted:"duration",path:"Road to the title",gameN:"game #{n}",placeN:"{n} place",beat:"opponents",allPlaces:"All {n} places",prizewinners:"Prize winners",medal:{"1":"Gold","2":"Silver","3":"Bronze"},final:"Final",round:"Round {n}",ofRounds:"of {n}",lobbiesLeft:"Lobbies left to play: {n}",openBracket:"Open bracket",regOpen:"Registration open",startsAt:"Starts {d}",noDate:"Start date TBA",in:"in {d}",join:"Join",leave:"Leave",youIn:"You are in",full:"Full",loginToJoin:"Sign in with Battle.net to join.",participants:"Players",dates:"Dates",start:"Start",end:"End",created:"created {d}",startedAt:"started {d}",organizer:"Organizer",prizeFund:"Prize fund",noPrizes:"No prizes listed.",sponsors:"Sponsors",about:"About",rules:"Rules",noBracket:"The bracket appears after the start: {n} rounds, {l} lobbies in the first.",lobbiesN:"{n} lobbies",waiting:"waiting",pending:"not played",tbd:"Awaiting winners",bracketHint:"Green players advance ({n} per lobby). Game numbers link to the match page.",enterResult:"Enter result",editResult:"Edit result",resHint:"Pick each player's place. If the next round has no results yet, it is rebuilt.",gameNum:"Game number",clearResult:"Reset",place:"Place",player:"Player",reached:"Reached",prize:"Prize",playing:"playing",placeInLobby:"{n} in lobby",tableNote:"Final places appear after the final. Eliminated players are already placed.",regAt:"Joined",noPlayers:"Nobody has joined yet.",ev:{create:"Tournament created",edit:"Settings changed",join:"Joined",leave:"Left",add:"Player added",remove:"Player removed",open:"Registration opened",close:"Registration closed",start:"Tournament started",unstart:"Start undone",result:"Lobby result",clear:"Result reset",finish:"Tournament finished",cancel:"Tournament cancelled",reopen:"Reopened for edits"},state:"State",settings:"Tournament settings",newT:"New tournament",a:{open:"Open registration",close:"Close registration",start:"Start ({n} players)",unstart:"Undo start",reopen:"Reopen for edits",cancel:"Cancel tournament",delete:"Delete"},planNote:"After the start: lobbies per round {p} ({n} rounds). Snake seeding keeps strong players apart.",prizeN:"Prize for place {n}",sponsorsPh:"comma-separated",lockedNote:"Size, seeding and advance cannot change after the start.",addPlayer:"Add",saved:"Saved",err:{not_signed_in:"Sign in with Battle.net.",forbidden:"Only the site team can do this.",closed:"Registration is closed.",full:"All slots are taken.",muted:"You are muted and cannot join.",short_title:"Title is too short.",bad_state:"Not available right now.",few_players:"At least 2 players are needed.",has_results:"Results exist — cannot undo the start.",bad_places:"Places must be unique: 1, 2, 3, 4.",next_has_results:"The next round already has results — reset them first.",bad_battletag:"Enter a full BattleTag, e.g. Name#1234.",already:"Already registered.",size_too_small:"More players are registered than slots.",preview:"Changes are not saved in the preview.",other:"Something went wrong. Try again."},fmt:{se:"Single Elimination",swiss:"Swiss",groups:"Groups + playoff"},fmtDesc:{se:"Knockout: the best of each lobby advance until the final.",swiss:"Everyone plays every round. Points per place; each round groups players with similar points.",groups:"Groups play several games among themselves; the best go to a knockout playoff."},toursN:"{n} rounds",lobbyK:"{k}-player lobbies",finalTopK:"top-{k} final",groupsOf:"groups of {k}",gamesN:"{n} games per group",qualN:"top {n} qualify",stg:{se:"Round",final:"Final",swiss:"Round",group:"Groups, game"},tourN:"Round {n}",groupGame:"Groups · game {n}",playoffN:"Playoff · round {n}",roundOf:"stage {a} of {b}",groupL:"Group {g}",gamesPlayed:"{a}/{b} games",pts:"Pts",bye:"advances without playing",noBracket2:"The bracket appears after the start. Plan: {p}.",hintSwiss:"Points per place: {p}. Each next round is built by points — leaders face leaders.",hintGroups:"Top {q} of each group by points go to the playoff. In the playoff, {n} per lobby advance.",planFor:"Plan for {n} players",lobbiesTotal:"lobbies in total: {n}",planNow:"Registered now {n}: {p}"},d2:{try:"New design",tryHint:"Preview the new site design (beta). One click to switch back.",back:"Back to old design",backShort:"Old design",backHint:"Return to the previous look",ng:{play:"Play",know:"Learn",community:"Community"},search:"Search",palPh:"Player, game number, tournament, race or page",palHint:"↑↓ to pick, Enter to open, Esc to close",palNone:"Nothing found. Try the name without #number.",pg:{game:"Games",player:"Players",tour:"Tournaments",race:"Races",page:"Pages",forum:"Forum"},game:"Game",searchForum:"Search the forum for “{q}”",heroTitle:"Survival Chaos Reborn",heroLead:"Four bases, waves to the centre, one survivor. Ladder, seasons, tournaments and a breakdown of every Survival Chaos Reborn game hosted in Ladder mode.",ctaLadder:"Season ladder",findPlayer:"Find a player",lastBattle:"Last battle",loadingBattle:"Loading the last battle…",openMatch:"open match",season:"Season",seasonTable:"Full season table",forumNew:"New on the forum",leaders:"All-time leaders",recent:"Recent battles",noData:"No data yet.",form:"Form",skin:"Style",skins:{red:"Red",white:"Light",map:"Blue"},skinHint:"Choose the site style",keys:"Keyboard shortcuts",or:"or",close:"Close",discord:{title:"Our Discord",text:"Find teammates, arrange games, follow tournaments and map news — the whole Survival Chaos community in one place.",join:"Join",p1:"Find a game",p2:"Tournaments",p3:"News"}},str:{title:"Survival Chaos streamers",all:"Twitch",live:"Live",offline:"Offline",viewers:"{n} viewers",watch:"Watch the stream",openTwitch:"Open on Twitch",offlineLead:"Offline right now — follow so you never miss a stream.",liveLead:"Live now",since:"live for {t}",previewNote:"The Twitch player does not run in the preview — on w3battle.net the stream plays right on the home page.",empty:"No streamers yet.",unknown:"Channel",unknownLead:"Could not check whether the stream is live. Open the channel on Twitch.",previewLead:"The preview cannot check the stream. On w3battle.net the status and the stream itself show right here.",found:"found automatically",join:"Streaming Survival Chaos? Message the admins and we will add you.",prev:"Previous streamer",next:"Next streamer",of:"{a} of {b}",watchOffline:"Open the player",openChannel:"Open the channel"},kb:{sec:{races:"Races",artifacts:"Artifacts",ultimates:"Ultimates",misc:"General"},tab:{overview:"Overview",fort:"Fortress",towers:"Towers",bonuses:"Bonuses",units:"Units",heroes:"Heroes",stats:"Statistics"},h:{desc:"Race description",spells:"Fortress spells",magic:"Magic",fortLv:"Fortress levels",auras:"Auras",baseUp:"Base upgrades",tower:"Tower",towerUp:"Tower upgrades",bonusPicker:"Bonus picker",bonusBld:"Bonus buildings",barracks:"Barracks levels",units:"Units",heroes:"Heroes",skills:"Skills",upgrades:"Upgrades",recipes:"Recipe",usedIn:"Used in",ultSpells:"Spells",requires:"Requires",damage:"Damage by armor type",damageHint:"Percent of damage dealt: row is the attack type, column is the armor type.",bounty:"Kill bounty",triggers:"Late game",triggersHint:"From minute 70 the map weakens buildings and strengthens units.",shrines:"Shrines",shrineTimes:"Shrines open: tier 1 [Q] at once, tier 2 [E] at minute 20, tier 3 [W] at minute 40.",neutrals:"Neutral buildings",level:"Level {n}",tier:"Tier {n}",allRaces:"All races",race:"Race"},s:{cost:"Cost",hp:"Hit points",mp:"Mana",def:"Armor",atk:"Damage",range:"Range",baseSpeed:"Base attack speed",speed:"Attack cooldown",bounty:"Bounty",reg:"regen",weapon:"Attack",str:"Strength",agi:"Agility",int:"Intelligence",main:"primary",perLv:"per level",lv:"Lv",cd:"Cooldown",mana:"Mana",area:"Area",castRange:"Cast range",time:"Time",gold:"Gold",targets:"Targets",tags:"Traits",minute:"Minute",bArmor:"Buildings: armor",uMs:"Units: speed",uDmg:"Units: damage",sec:"s"},atk:{normal:"Normal",pierce:"Pierce",siege:"Siege",magic:"Magic",chaos:"Chaos",hero:"Hero",spells:"Spells"},def:{small:"Light",medium:"Medium",large:"Heavy",fort:"Fortified",normal:"Normal",hero:"Hero",divine:"Divine",none:"Unarmored"},weapon:{normal:"melee",missile:"missile",msplash:"splash missile",mbounce:"bouncing missile",instant:"instant",_:"none"},bounty:{melee:"Melee",range:"Ranged",mage:"Mage",siege:"T2 melee",air:"Air",summon:"Summon",catapult:"Catapult",hero:"Hero",su:"Special unit",tower:"Tower",fort:"Fortress",barracks:"Barracks"},note:"Data comes from the Survival Chaos Reborn {v} map. Names and descriptions are as in the game.",loading:"Loading map data…",none:"No data"},pool:{label:"Rating",hint:"The W3Battle and W3Champions ratings are counted separately",ladder:"W3Battle",w3c:"W3Champions"},lab:{note:"Test page: the knowledge base and statistics laid out like screborn.uk, from our data",noData:"No games with full statistics yet",metrics:"Metrics",places:"Places",min:"Min. picks",sort:"Sort by",s:{wr:"Win rate",pick:"Pick rate",place:"Avg place"},allRaces:"All races data",byMmr:"Matches by average lobby MMR",byRace:"Data by race",pick:"Pick rate",wr:"Win rate",eff:"Win rate against the race",place:"Place {n}",pickHint:"Pick rate: share of games where the race was picked. {n} picks in all.",bonuses:"Bonuses",vs:"Effectiveness vs races",k:{matches:"Matches with statistics",first:"First match",last:"Last match",dur:"Average match duration",mmr:"Average match MMR"},misc:"Misc",allRacesCol:"All races",shrineTimes:"Shrine timings",shrineSpells:"Shrine abilities",noMisc:"There is no general data for v{v} of the map.",barracks:"Barracks",changelog:"Changelog",cl:{compare:"Compare versions",before:"Before",after:"After",was:"was",ult:"Ultimates",none:"No changes.",note:"Unofficial changelog from the Survival Chaos wiki (screborn.uk), parsed from the game data: it compares descriptions and base stats only. Hover or tap an icon; a split icon is the old picture on the left and the new one on the right."},version:"Map version",latest:"latest",noRace:"This race is not in v{v} of the map.",more:"More",archive:"Archive 1.58–1.59a",archiveNote:"Archive: W3Champions games of Reborn 1.58 – 1.59a fix5 (June – October 2026) from screborn.uk statistics. Games of 1.59a (27–31 October) carry no MMR or rerolls.",rerolls:"Race rerolls",rerollShare:"{p} of players rerolled their race at least once ({n} players)",rerollTip:"offered {n} times, rerolled away {g}",rerollLeg:"Rerolled away when offered",auraByRace:"Aura picks by race",auraTotal:"{p} of all aura picks",auraLeg:"Share of the race's players who picked this aura",bonusRandom:"Random bonus (1st foundation)",bonusPicked:"Picked bonus (2nd foundation)",dropRate:"Drop rate"}};var Nr={replay:{col:"Replay",dl:"Download replay",get:"Download replay of game #{n}",none:"No replay saved",mb:"MB",kb:"KB"},forum:{title:"Forum",sub:"Guides, balance, game reviews and the Survival Chaos community",crumbs:"Forum navigation",search:"Search the forum",searchT:"Forum search",find:"Search",topics:"topics",posts:"posts",members:"members",replies:"Replies",topic:"Topic",lastPost:"Last post",section:"Section",nTopics:"{n} topics",nPosts:"{n} posts",noTopics:"No topics yet",noTopicsYet:"No topics in this section yet. Start the first one!",noPosts:"No posts yet.",latest:"Latest posts",re:"Re:",stats:"Forum stats",onlineNow:"Online now",nobody:"no registered users",andGuests:"and {n} guests",ro:"read only",roNote:"Moderators start topics here; signed-in players can reply.",pinned:"Pinned",locked:"Locked",pages:"pages",newTopic:"New topic",create:"Create topic",reply:"Reply",send:"Send",save:"Save",cancel:"Cancel",quote:"Quote",edit:"Edit",delete:"Delete",delTopic:"Delete topic",sure:"Really delete?",edited:"edited",wrote:"wrote:",spoiler:"Spoiler",mod:"Moderator",since:"Member since",lockedNote:"This topic is locked.",modTools:"Moderation:",pin:"Pin",unpin:"Unpin",lock:"Lock",unlock:"Unlock",moveTo:"Move to",titlePh:"Topic title",textPh:"Your message… Link a game: #293",text:"Text",format:"Formatting",preview:"Preview",empty:"Nothing yet",linkText:"link text",tb:{b:"Bold (Ctrl+B)",i:"Italic (Ctrl+I)",u:"Underline (Ctrl+U)",s:"Strikethrough",quote:"Quote",spoiler:"Spoiler",url:"Link",code:"Code"},hint:"Formatting: [b]bold[/b], [i]italic[/i], [quote]quote[/quote], [spoiler]hidden[/spoiler], [url=https://…]link[/url]. A game number like #293 becomes a link. Ctrl+Enter sends.",loginToWrite:"Everyone can read the forum; signed-in Battle.net players can post.",loginToTopic:"Sign in with Battle.net to start a topic or reply.",noService:"The forum will work once the auth service (folder auth) with forum.js is installed on the server.",notFound:"Topic or section not found.",toIndex:"Forum home",found:"Found: {n}",nothing:"Nothing found. Try other words.",err:{not_signed_in:"Sign in with Battle.net.",too_fast:"Slow down: wait a few seconds.",muted:"A moderator has muted you for now.",locked:"The topic is locked.",read_only:"Only moderators start topics here.",short_title:"Title is too short (at least 3 characters).",empty:"The message is empty.",forbidden:"You cannot do that.",bad_origin:"Request rejected. Reload the page.",preview:"Not available in the preview.",other:"Something went wrong. Try again."}},adm:{title:"Admin panel",short:"Admin",eyebrow:"Site management",needLogin:"Sign in with Battle.net. The admin panel is for owners, admins and moderators.",noAccess:"Your account has no access to the admin panel. Owners and admins grant roles.",noService:"The admin panel will work once the auth service (with admin.js) is installed on the server.",tabs:{overview:"Overview",staff:"Team",users:"Players",forum:"Forum",chat:"Chat",log:"Log",tours:"Tournaments",season:"Seasons",streams:"Streamers"},role:{owner:"Owner",admin:"Admin",moderator:"Moderator"},roleDesc:{owner:"Full access. Grants and removes admins. Set in the server config (ADMINS); cannot be removed from the site.",admin:"The same rights as the owner: grants and removes admins and moderators, edits forum sections, bans permanently, clears a player's chat. Only the owner is out of reach.",moderator:"Deletes chat and forum posts, pins, locks and moves topics, mutes for up to 30 days."},ov:{users:"players on the site",usersSub:"visited today: {a} · new: {b}",online:"online now",onlineSub:"players: {a} · guests: {b}",topics:"forum topics",posts:"posts: {n}",chat:"chat messages today",staff:"team members",mutes:"active mutes and bans"},manage:"Manage",lastActions:"Recent actions",logEmpty:"No actions yet.",addTitle:"Add to the team",btPh:"BattleTag, e.g. Name#1234",roleCol:"Role",grant:"Grant",addHint:"Suggestions are players who have signed in. You can also add someone who has not: the role applies after their first sign-in.",player:"Player",grantedBy:"Granted by",seen:"Last seen",since:"Member since",remove:"Remove",sure:"Sure?",fixed:"set in the server config",notRegistered:"never signed in",search:"Search by BattleTag",sort:"Sort",total:"Total: {n}",noUsers:"Nobody found.",uf:{all:"All",online:"Online",staff:"Team",muted:"Muted & banned"},us:{seen:"Recently seen",since:"Newest",posts:"Most posts",name:"By name"},forumPosts:"Forum",chatMsgs:"Chat",status:"Status",banned:"Banned",mutedUntil:"Muted until {d}",by:"by",muteBtn:"Mute",unmute:"Unmute",muteFor:"Mute {n}",reason:"Reason",reasonPh:"Reason (visible to the team)",apply:"Apply",muteHint:"A mute blocks posting in the chat and on the forum. The player can still read the site. Permanent bans are for admins and owners.",dur:{"15m":"15 min","1h":"1 hour","1d":"1 day","7d":"7 days","30d":"30 days",forever:"Forever"},sections:"Forum sections",sectionsHint:"Edit names, order (arrows), icons and read-only. Changes go live after Save.",sectionsNoRight:"Admins and owners edit sections.",addCat:"Category",addSec:"Add section",newCat:"New category",newSec:"New section",catName:"Category name",catNameEn:"English name",catNotEmpty:"Remove its sections first",secTitle:"Section name",secDesc:"Description",icon:"Icon",ro:"read only",up:"Up",down:"Down",delete:"Delete",new:"new",moveTopics:"Removed sections have topics. Move them to:",reset:"Discard changes",save:"Save",icons:{news:"News",rules:"Rules",talk:"Talk",guide:"Guides",balance:"Balance",replay:"Replays",report:"Reports",bug:"Bugs",offtop:"Off-topic"},recentPosts:"Latest forum posts",postSearch:"Search text or author",open:"Open",chatTitle:"Chat",chatHint:"last 300 messages, newest first",clearAll:"Clear all",clearHint:"Delete all chat messages by this player",logSearch:"Search the log",when:"When",who:"Who",action:"Action",target:"Whom",details:"Details",act:{role_admin:"made admin",role_moderator:"made moderator",role_remove:"removed from team",mute:"muted",unmute:"unmuted",ban:"banned",chat_delete:"deleted a chat message",chat_clear:"cleared player chat",forum_pin:"pinned a topic",forum_unpin:"unpinned a topic",forum_lock:"locked a topic",forum_unlock:"unlocked a topic",forum_move:"moved a topic",forum_delete:"deleted a topic",forum_deltopic:"deleted a topic",forum_delpost:"deleted a post",forum_edit:"edited a post",forum_sections:"edited forum sections",tour_create:"created a tournament",tour_edit:"edited a tournament",tour_start:"started a tournament",tour_unstart:"reopened registration",tour_cancel:"cancelled a tournament",tour_reopen:"reopened a tournament",tour_finish:"finished a tournament",tour_delete:"deleted a tournament",season_prizes:"changed season prizes",streamers:"Streamers",mmr_rebuild:"Recounted MMR",match_annul:"annulled game",match_restore:"restored game",ranked_maps:"changed the ranked maps"},done:{role:"{n} is now {r}",removed:"{n} removed from the team",muted:"{n} muted",banned:"{n} banned",unmuted:"{n} unmuted",sections:"Sections saved",deleted:"Deleted",cleared:"Deleted messages: {n}"},err:{forbidden:"You lack the rights for this.",owner_fixed:"Owners can only be changed in the server config.",self:"You cannot change your own role.",bad_battletag:"Enter a full BattleTag, e.g. Name#1234.",bad_role:"Unknown role.",not_empty:"A removed section has topics — choose where to move them.",bad_section:"Every section needs a name.",bad_category:"Every category needs a name.",bad_sections:"At least one section is required.",preview:"Changes are not saved in the preview.",not_signed_in:"Sign in with Battle.net.",bad_origin:"Request rejected. Reload the page.",other:"Something went wrong. Try again.",rebuild_stale:"A game finished during the recount. Nothing changed — press again.",invalid_validated_match:"A validated match lacks four results: the recount stopped and nothing changed.",mmr_catching_up:"The server is still settling recent games. Try again in a minute.",match_already_annulled:"This game is already annulled.",match_not_annulled:"This game is not annulled.",match_w3c:"W3Champions games can't be annulled.",match_already_void:"This game has no result — nothing to annul.",match_not_found:"This game is not in the rating database.",reason_required:"Give a reason.",match_annulled:"The game is annulled — restore it first."},toursBack:"All tournaments",manageT:"Manage",toursHint:"Only the owner, admins and moderators can create and run tournaments. Players see them on the Tournaments page and register there.",sp:{title:"Season prizes",hint:"Configure prizes for places 1–3: text and a note. Players with at least {n} games qualify.",for:"Season",default:"All seasons (default)",inherits:"No own prizes for this season — the defaults are shown. Edit and save to set its own.",text:"Prize",textPh:"Prize description",skin:"Skin",noSkin:"No skin",note:"Note",notePh:"Additional details",preview:"Players will see:",reset:"Use default prizes",saved:"Prizes saved"},st:{title:"Streamers on the home page",hint:"Configure channels on the home page. Stream status is shown only when supplied by the server.",name:"Name",platform:"Platform",channel:"Channel",channelPh:"e.g. kolman_74",note:"Caption",notePh:"e.g. “evening streams”",add:"Add streamer",del:"Remove",up:"Up",saved:"Streamer list saved"},pools:{title:"W3Battle and W3Champions ratings",ok:"The ratings are separated: W3Champions games count only in the W3Champions rating.",need:"Recount needed: old W3Champions games are still in the W3Battle MMR and the W3Champions rating is empty.",counts:"matches: {m}, ranked: {r}",hint:"The recount replays every validated game in order, each in its own rating. Seasons and match history follow. If a game finishes during the recount, nothing changes — press again.",run:"Recount MMR",sure:"Recount the MMR of every player?",yes:"Yes, recount",no:"Cancel",running:"Recounting…",done:"Done: {n} matches recounted"},annul:{title:"Annulled games",hint:"An annulled game counts nowhere: its wins and losses leave the players' records and MMR is recalculated as if it had never been played. Restore it and everything comes back as it was.",empty:"No annulled games.",btn:"Annul game",reason:"Reason",reasonPh:"e.g. win trading, map bug, server crash",sure:"Annul this game? Its results leave the players' records and MMR is recalculated as if it had never been played.",yes:"Yes, annul",no:"Cancel",running:"Annulling…",done:"Game annulled, ratings recalculated",doneUnrated:"Game annulled",restore:"Restore game",restoreSure:"Restore this game? Its results count again and MMR is recalculated.",restoreYes:"Yes, restore",restoring:"Restoring…",restored:"Game restored, ratings recalculated",state:"Annulled by an administrator",by:"{who} · {when}",open:"Open match",admin:"Administrator"},ranked:{title:"Ranked maps",hint:"The bot reports the map name (as in war3map.w3i) and its version. A lobby gets its rating only when the name and version are listed here. Games of listed maps count for the ladder and season.",name:"Map name",versions:"Versions, comma separated",session:"Lobby",mmr:"MMR (packet v4)",legacy:"Old 1.59 packet",list:"Count games only",add:"Add map",save:"Save",saved:"Ranked maps saved",remove:"Remove",bad:"Check the names: no empty or repeated ones"}}};var jr={nav:{home:"Home",ladder:"Ladder",matches:"Game archive",stats:"Statistics",races:"Knowledge base",guide:"How to play",lab:"Races (beta)",labstats:"Statistics (beta)",me:"My page",forum:"Forum",tournaments:"Tournaments",discord:"Our Discord"},theme:{system:"Theme: system",light:"Theme: light",dark:"Theme: dark"},langBtn:"RU",langTitle:"Переключить на русский",hero:{eyebrow:"Ranked games · Warcraft III Reforged",title:"Survival Chaos Reborn",lead:"Four fortresses, one survivor. Armies march on their own; your job is to pick the race, bonuses and heroes that outlast everyone else. Every Survival Chaos Reborn game hosted in Ladder mode counts toward the ladder.",play:"How to start playing",ladder:"Open the ladder",f:{matches:"matches played",players:"ranked players",today:"matches today (W3C · W3Battle)",avg:"average game"}},credits:"Map by Stvel · version {v}",home:{top:"Leaders",all:"Full ladder",recent:"Latest matches",allm:"All matches",meta:"Races in form",allr:"All races",metaNote:"Win rate across matches with full statistics. Races played at least {n} times.",start:"Start in three steps",startAll:"Read more",rec:{stats:"With races and bonuses",all:"All"}},steps:["Launch Warcraft III Reforged and open the custom games list.","Find the <b>[RANKED] Survival Chaos</b> lobby hosted by our bot. The map downloads automatically.","Play the match to the end. Your result and MMR appear here a couple of minutes after the game."],ladder:{title:"Player ladder",sub:"MMR updates after every confirmed game. Select a player to open their profile.",search:"Search by name or BattleTag",allRegions:"All regions",rank:"#",player:"Player",region:"Region",mmr:"MMR",games:"Games",wins:"Wins",losses:"Losses",wr:"Win rate",prov:"placement",none:"No players found. Check the spelling.",prev:"Previous",next:"Next",page:"Page {p} of {n}",wl:"W – L",wlHint:"Wins – losses",country:"{c} (estimated from connection)",fav:"Races",favTip:"{n} games, {w} wins",favOne:"Race",favOneHint:"The race this player picks most often"},regions:{eu:"Europe",us:"Americas",kr:"Asia",cn:"China",unknown:"Unknown"},matches:{title:"Game archive",sub:"Every Survival Chaos Reborn game hosted in Ladder mode. Open a match to see races, bonuses and how it played out.",filter:"Search",all:"All statuses",more:"Show more",none:"No matches for this filter.",dur:"length",noStats:"no statistics received",lobbyHint:"Average current MMR of the players in this match",lobby:"Lobby MMR",matchup:"Race matchup",filterPh:"Name, BattleTag or game number",pickRace:"Pick a race",anyRace:"Any",slot:"Race {n}",allVer:"All versions",sort:"Sort",sorts:{new:"Newest first",old:"Oldest first",long:"Longest",short:"Shortest",mmr:"Strongest lobbies"},onlyStats:"Only with full statistics",reset:"Reset",found:"{n} of {m} matches",lobbyMin:"Lobby MMR from",lobbyMax:"Lobby MMR to",vTable:"Table",vCards:"Cards",per:"Per page",pages:"Pages",goto:"Go to page",go:"Go",allGames:"All games",colNum:"#",colDate:"Date",colPlayers:"Players",colGame:"Game",noStatsLong:"The map did not send races and bonuses for this game"},status:{validated:"Confirmed",pending:"Pending",void:"Void",untracked:"Unranked",disputed:"Disputed",reported:"Confirmed"},match:{back:"← All matches",place:"Place",player:"Player",race:"Race",bonus:"Bonuses",aura:"Aura",ult:"Ultimate",alive:"Alive",rerolls:"Rerolls",result:"Result",win:"Win",loss:"Loss",started:"Started",duration:"Duration",version:"Map version",status:"Status",timeline:"Game timeline",tlKey:"Key events",tlAll:"All events",tlAllPlayers:"All players",tlComplete:"Complete record",tlTruncated:"Record truncated: showing the events received",tlNone:"No timeline was received for this match.",from:"was: {r}",notFound:"Match not found. It may not be in the export yet.",noStats:"Detailed statistics are unavailable. Only recorded results are shown.",life:"How long each player lasted",w3cMmr:"W3Champions MMR",rcPending:"after confirmation"},ev:{INITIAL_RACE:"Race",REPICK_RACE:"Race reroll",RACE_BAN:"Race ban",PICK_BONUS:"Bonus",PICK_AURA:"Aura",PICK_ULTIMATE:"Ultimate",USE_ULTIMATE:"Cast ultimate",UNIT_BUY:"Unit",HERO_BUY:"Hero",TOWER_UPGRADE:"Tower upgrade",BASE_UPGRADE:"Research",BONUS_UPGRADE:"Bonus upgrade",UP_BARRACK2:"Barracks lv 2",UP_BARRACK3:"Barracks lv 3",UP_BARRACK4:"Barracks lv 4",UP_FORT2:"Fortress lv 2",UP_FORT3:"Fortress lv 3",CANCEL_UPGRADE:"Research cancelled"},player:{back:"← Ladder",rank:"Rank",mmr:"MMR",games:"Games",wr:"Win rate",avgPlace:"Average place",races:"Favourite races",recent:"Matches",rivals:"Frequent opponents",notFound:"Player not found. Use the full BattleTag, like Name#1234.",played:"{n} games",wins:"{n} wins",vs:"{n} games",wl:"Wins – losses",avgAlive:"Average time alive",form:"Recent games",places:"Finishing places",bonuses:"Favourite bonuses",opp:"Opponent",together:"Games",score:"Score",scoreHint:"Score: how often the player finished above the opponent, and how often below.",mmrChart:"MMR history",needGames:"The chart appears after two confirmed games.",peak:"peak",week:"last 7 days",tabs:{history:"History",stats:"Statistics",rivals:"Opponents",info:"More info"},prevMmr:"Previous MMR",searchHist:"Search by opponent, race or game number",time:"Time",country:"Country",countryNote:"estimated from connection",first:"First game",last:"Last game",daysActive:"Days played",timePlayed:"Time in game",favAura:"Favourite aura",favUlt:"Favourite ultimate",rerolled:"Rerolled race",peakMmr:"Peak MMR (loaded history)"},races:{title:"Knowledge base",sub:"Everything about Survival Chaos Reborn 1.59, straight from the map: 22 races with their fortress, towers, bonuses, units and heroes, artifacts, ultimates and general rules. Statistics come from played matches.",all:"All",picks:"picks",wr:"win rate",diff:"Difficulty",by:"Author: {a}",rw:"rework: {a}",back:"← All races",k:{picks:"Picks",wr:"Win rate",place:"Average place",alive:"Average time alive"},pop:{bonus:"Popular bonuses",aura:"Auras",ult:"Ultimates",hero:"Heroes"},recent:"Latest matches with this race",fewData:"Not much data yet; these numbers sharpen with every game.",vs:"Against other races",vsHint:"How often this race finished above the other race in the same game",vsGood:"Usually above",vsBad:"Usually below"},factions:{Alliance:"Alliance",Horde:"Horde",Chaos:"Chaos",Ancients:"Ancients",Neutral:"Neutral"},stats:{title:"Statistics",sub:"A summary of every Survival Chaos Reborn game hosted in Ladder mode.",k:{matches:"Matches",withStats:"With full statistics",players:"Players",avg:"Average length",rerolls:"Reroll their race"},raceTable:"Races",perDay:"Matches per day",hours:"Activity by hour",hoursNote:"Match start time in your time zone.",durHist:"Game length",durNote:"Minutes, matches with full statistics.",status:"Match status",auras:"Most picked auras",ults:"Most picked ultimates",col:{race:"Race",picks:"Picks",share:"Share",wins:"Wins",wr:"Win rate",place:"Avg place",places:"Places 1–4",alive:"Alive"},period:{"1":"24 hours","7":"7 days","30":"30 days",all:"All time"},ciHint:"95% likely the true win rate is between {a}% and {b}%",fewNote:"Only {n} matches have full statistics so far, so race and bonus numbers still move a lot. The bar under each win rate shows how much.",raceHint:"Sorting by win rate accounts for sample size",matrix:"Race vs race",matrixHint:"How often the row race finished above the column race in the same game",items:"Bonuses, auras and ultimates",itab:{bonus:"Bonuses",aura:"Auras",ult:"Ultimates"},minPicks:"Min. picks",shortNote:"Games under 5 minutes: {n}.",rerollT:"Does a race reroll help",rerollYes:"win rate after a reroll ({n})",rerollNo:"win rate without a reroll ({n})",mxCell:"{a} above {b} in {w} of {n}",mxLo:"more often below",mxHi:"more often above",mxN:"Faded cells have few games",noItems:"No data for this filter.",showAll:"Show all ({n})"},guide:{title:"How to play",sub:"Everything you need before your first ranked game."},common:{loading:"Loading…",error:"Could not load data. Refresh the page in a minute.",min:"min",ago:"ago",footer:"Survival Chaos Reborn is made by Stvel. This site tracks every Survival Chaos Reborn game hosted in Ladder mode.",discord:"Community Discord",exports:"Open data (JSON)",yes:"yes",loadingDays:"Loading history: {a} of {b} days. The list updates on its own.",ourDiscord:"Our Discord"},cab:{title:"My page",create:"My page",open:"My page",itsMe:"This is me",you:"you",findMe:"Find me",hello:"Hi, {n}",local:"saved in this browser",public:"Public profile",change:"Switch player",of:"of {n}",toNext:"{n} MMR to #{r}",top1:"you are number one",toTop10:"{n} MMR to the top 10",inTop10:"You are in the top 10",lead:"{n} MMR ahead of {who}",notRanked:"This player is not on the ladder yet. Play a confirmed game and it will show up here.",today:"Last 24 hours",todayF:"wins: {w} · games this week: {n}",form:"Form",avgPlace:"average place {v}",bestRace:"Best race",worstRace:"Toughest race",raceF:"{n} games · avg place {p}",bestBonus:"Best bonus",nemesis:"Nemesis",noNemesis:"Nobody beats you more often",victim:"Favourite opponent",scoreF:"score {a}–{b}",alive:"Average time alive",aliveF:"how long your fortress stands",recent:"My latest games",all:"All games",noGames:"No games in the export yet.",needMore:"Needs more games",W:"W",L:"L",setupT:"Who are you?",setupP:"Pick your BattleTag and this page will track your progress: rank, MMR to the next step, best races and rivals.",privacy:"No password: your choice is stored only in this browser. Battle.net sign-in is coming later.",unranked:"not ranked",bnet:"Sign in with Battle.net",verified:"✓ Battle.net",viaBnet:"signed in with Battle.net",logout:"Sign out",or:"or without signing in",bnetWhy:"We only receive your BattleTag from Blizzard. Your password and email stay with Blizzard.",privacy2:"Without signing in, your choice is stored only in this browser and is not verified.",bnetShort:"Sign in · Battle.net",myProfile:"My profile",progress:"Your progress",loginP:"Sign in with Battle.net so the site knows your BattleTag: your profile and progress get marked, and you can write in the chat.",noService:"Battle.net sign-in is not enabled on the server yet."},reg:{yes:"Verified with Battle.net",no:"Has not signed in with Battle.net yet",since:"on the site since {d}",noShort:"Not verified",legOk:"verified",legNo:"not verified",count:"Verified: {a} of {b}",filter:"Show accounts",fAll:"All",fOk:"Verified",fNo:"Not verified",none:"No players with this status"},lo:{bonus:"Bonuses",aura:"Aura",ult:"Ultimate",noUlt:"none",reroll:"Reroll",random:"random",pick:"pick"},news:{title:"What's new",unread:"What's new: {n} unread",empty:"No news yet.",close:"Close",delete:"Delete this update",newTitle:"Update title",newBody:"Text (optional)",publish:"Publish",manage:"Add / all",all:"All updates",new:"New",addFirst:"Post the first update"},chat:{title:"Community chat",online:"online: {u} · guests: {g}",here:"Online now:",guests:"{n} guests",noneHere:"No registered players online, guests: {n}",empty:"No messages yet. Say hi!",ph:"Message…",send:"Send",loginToWrite:"Players signed in with Battle.net can write.",noService:"Chat starts working once the sign-in service (auth folder) is installed on the server.",preview:"Chat is off in this preview. On w3battle.net every visitor sees the messages.",del:"Delete message",mute:"Mute for an hour",media:{photo:"Photo",ready:"Photo attached — send the message",remove:"Remove photo",tooBig:"The photo is over 4 MB even after compression.",badType:"Use JPG, PNG, WEBP or GIF.",drop:"Drop to attach the photo"},gif:{search:"Search GIFs: gg, win, fail…"},fx:{edit:"Name effect",color:"Color",custom:"Custom color",noColor:"No color",effect:"Effect",save:"Save",cancel:"Cancel",saved:"Effect saved",noAccount:"This player has not signed in to the site yet: ask them to sign in once with Battle.net.",forbidden:"Only a higher role can change this player's effect.",e:{none:"No effect",glow:"Glow",neon:"Neon",rainbow:"Rainbow",fire:"Fire",ice:"Ice",gold:"Gold",pulse:"Pulse",shadow:"Shadow"}},tag:{title:"Tags",custom:"Custom tag (up to 16 letters)",streamer:"Streamer",caster:"Caster",champion:"Champion",vip:"VIP",veteran:"Veteran",mapmaker:"Map author",tester:"Tester",helper:"Helper",lobbyAdmin:"Bot lobby admin",lobbyAdminHint:"Can ?kick, ?stop, ?reserve in the bot lobbies"},emoji:{title:"Emoji",search:"Search emoji: laugh, fire, gg…",none:"Nothing found",cat:{recent:"Recent",smileys:"Smileys & emotion",people:"Gestures & people",game:"Game & creatures",food:"Food & drink",symbols:"Hearts, symbols & flags"}},err:{too_fast:"Slow down: wait a couple of seconds.",muted:"A moderator has muted you for now.",not_signed_in:"Sign in with Battle.net.",empty:"The message is empty.",other:"Not sent. Try again.",image_too_large:"The photo is over 4 MB.",image_type:"Use JPG, PNG, WEBP or GIF.",image_size:"The photo has too many pixels.",too_many_images:"Too many photos in a row — wait a few minutes.",invalid_media:"Attachment not found, try again.",images_disabled:"Photos are off in this chat.",gifs_disabled:"GIFs are off in this chat.",gifs_unavailable:"GIPHY is not responding right now.",bad_label:"A custom tag is up to 16 characters, without < or >.",bad_tags:"Unknown tag."}},season:{tab:"Season",allTime:"All time",name:"Season {q}",now:"In progress",finished:"Finished",notYet:"Not started",months:{"1":"January – March","2":"April – June","3":"July – September","4":"October – December"},left:"{d}d {h}:{m}:{s} left",place:"{n} place",pts:"Points",counting:"Counting the season: {a} of {b} matches…",rule:"Season points start at {s}. At least {n} games are required. Seasons follow UTC quarters. Standings are calculated by the server.",futureNote:"The season starts on {d}.",noGames:"No confirmed games this season yet.",needMore:"{n} more games to qualify",unqualified:"Under {n} games — not qualified yet",based:"Based on {n} confirmed matches this season.",gain:"Gained",gainHint:"Points gained (+) or lost (−) this season relative to the starting {s}"}};var Kr={tour:{title:"Турниры",sub:"Сетки, результаты и архив прошлых турниров",create:"Создать турнир",all:"Все турниры",none:"Турниров пока нет.",notFound:"Турнир не найден.",noService:"Турниры заработают, когда на сервере будет установлен сервис auth (с файлом tournaments.js).",f:{all:"Все",running:"Идут",registration:"Регистрация",finished:"Завершённые"},st:{registration:"Регистрация",upcoming:"Скоро",running:"Идёт",finished:"Завершён",cancelled:"Отменён"},tabs:{info:"Информация",bracket:"Сетка",table:"Таблица",log:"Журнал",manage:"Управление"},se:"Олимпийка",lobby4:"лобби по 4 игрока",adv2short:"проходят двое",nPlayers:"{n} игроков",registered:"записались",lobbiesPlayed:"{a} / {b} лобби сыграно",k:{format:"Сетка",players:"Участники",games:"Игры",advance:"Дальше проходят",rounds:"Раундов",seeding:"Посев",map:"Карта",title:"Название",size:"Максимум участников",lobbySize:"Игроков в лобби",tours:"Туров",finalTop:"Финал для лучших после туров",groupGames:"Игр в группе",qual:"Выходят из группы",points:"Очки за места",pointsFull:"Очки за места в лобби (1-е, 2-е, …)"},advN:"{n} из лобби",seed:{mmr:"по MMR",random:"случайный",order:"по порядку записи"},champion:"Чемпион",firsts:"первых мест",firstsShort:"1-х мест",seedL:"посев",daysShort:"дн",lasted:"длился турнир",path:"Путь к титулу",gameN:"игра #{n}",placeN:"{n} место",beat:"соперники",allPlaces:"Все {n} мест",prizewinners:"Призёры",medal:{"1":"Золото","2":"Серебро","3":"Бронза"},final:"Финал",round:"Раунд {n}",ofRounds:"из {n}",lobbiesLeft:"Осталось сыграть лобби: {n}",openBracket:"Открыть сетку",regOpen:"Идёт регистрация",startsAt:"Старт {d}",noDate:"Дата старта уточняется",in:"через {d}",join:"Записаться",leave:"Отменить запись",youIn:"Вы записаны",full:"Мест нет",loginToJoin:"Чтобы записаться, войдите через Battle.net.",participants:"Участники",dates:"Даты",start:"Начало",end:"Конец",created:"создан {d}",startedAt:"запущен {d}",organizer:"Организатор",prizeFund:"Призовой фонд",noPrizes:"Призы не указаны.",sponsors:"Спонсоры",about:"О турнире",rules:"Правила",noBracket:"Сетка появится после старта: {n} раунда, в первом {l} лобби.",lobbiesN:"{n} лобби",waiting:"ожидает",pending:"не сыграно",tbd:"Ждёт победителей",bracketHint:"Зелёным отмечены игроки, которые проходят дальше ({n} из лобби). Номер игры ведёт на страницу матча.",enterResult:"Внести результат",editResult:"Изменить результат",resHint:"Выберите место каждого игрока. Если в следующем раунде ещё нет результатов, он пересоздастся.",gameNum:"Номер игры",clearResult:"Сбросить",place:"Место",player:"Игрок",reached:"Дошёл до",prize:"Приз",playing:"играет",placeInLobby:"{n} в лобби",tableNote:"Итоговые места появятся после финала. Выбывшие уже стоят на своих местах.",regAt:"Записался",noPlayers:"Пока никто не записался.",ev:{create:"Турнир создан",edit:"Настройки изменены",join:"Записался",leave:"Отменил запись",add:"Добавлен игрок",remove:"Убран игрок",open:"Регистрация открыта",close:"Регистрация закрыта",start:"Турнир запущен",unstart:"Старт отменён, снова регистрация",result:"Результат лобби",clear:"Результат сброшен",finish:"Турнир завершён",cancel:"Турнир отменён",reopen:"Турнир открыт для правки"},state:"Состояние",settings:"Настройки турнира",newT:"Новый турнир",a:{open:"Открыть регистрацию",close:"Закрыть регистрацию",start:"Запустить ({n} игроков)",unstart:"Вернуть регистрацию",reopen:"Открыть для правки",cancel:"Отменить турнир",delete:"Удалить"},planNote:"После запуска: лобби по раундам {p} ({n} раунда). Посев раскладывается «змейкой», сильные не попадут в одно лобби.",prizeN:"Приз за {n} место",sponsorsPh:"через запятую",lockedNote:"После старта размер, посев и число проходящих не меняются.",addPlayer:"Добавить",saved:"Сохранено",err:{not_signed_in:"Войдите через Battle.net.",forbidden:"Это может только команда сайта.",closed:"Регистрация закрыта.",full:"Все места заняты.",muted:"У вас мут — запись недоступна.",short_title:"Название слишком короткое.",bad_state:"Сейчас это действие недоступно.",few_players:"Нужно минимум 2 участника.",has_results:"Уже есть результаты — откатить старт нельзя.",bad_places:"Места должны быть разными: 1, 2, 3, 4.",next_has_results:"В следующем раунде уже есть результаты — сначала сбросьте их.",bad_battletag:"Введите BattleTag полностью, например Name#1234.",already:"Игрок уже записан.",size_too_small:"Записалось больше игроков, чем мест.",preview:"В предпросмотре изменения не сохраняются.",other:"Не получилось. Попробуйте ещё раз."},fmt:{se:"Олимпийка",swiss:"Швейцарка",groups:"Группы + плей-офф"},fmtDesc:{se:"Выбывание: из каждого лобби дальше проходят лучшие, пока не останется финал.",swiss:"Все играют все туры. Очки за места, в каждом туре лобби собираются из игроков с близкими очками.",groups:"Группы играют несколько игр между собой, лучшие выходят в плей-офф на выбывание."},toursN:"туров: {n}",lobbyK:"лобби по {k}",finalTopK:"финал топ-{k}",groupsOf:"группы по {k}",gamesN:"игр в группе: {n}",qualN:"из группы выходят {n}",stg:{se:"Раунд",final:"Финал",swiss:"Тур",group:"Группы, игра"},tourN:"Тур {n}",groupGame:"Группы · игра {n}",playoffN:"Плей-офф · раунд {n}",roundOf:"этап {a} из {b}",groupL:"Группа {g}",gamesPlayed:"{a}/{b} игр",pts:"Очки",bye:"проходит без игры",noBracket2:"Сетка появится после старта. План: {p}.",hintSwiss:"Очки за места: {p}. Каждый следующий тур собирается по очкам — лидеры играют с лидерами.",hintGroups:"Из каждой группы в плей-офф выходят {q} лучших по очкам. В плей-офф из лобби проходят {n}.",planFor:"План на {n} участников",lobbiesTotal:"всего лобби: {n}",planNow:"Сейчас записано {n}: {p}"},d2:{try:"Новый дизайн",tryHint:"Посмотреть новый дизайн сайта (бета). Вернуться можно в один клик.",back:"Вернуть старый дизайн",backShort:"Старый дизайн",backHint:"Вернуться к прежнему виду сайта",ng:{play:"Игра",know:"Знания",community:"Сообщество"},search:"Поиск",palPh:"Игрок, номер игры, турнир, раса или раздел",palHint:"↑↓ — выбрать, Enter — открыть, Esc — закрыть",palNone:"Ничего не нашлось. Попробуйте ник без #номера.",pg:{game:"Игры",player:"Игроки",tour:"Турниры",race:"Расы",page:"Разделы",forum:"Форум"},game:"Игра",searchForum:"Искать «{q}» на форуме",heroTitle:"Survival Chaos Reborn",heroLead:"Четыре базы, волны в центр и один выживший. Рейтинг, сезоны, турниры и разбор каждой игры Survival Chaos Reborn в режиме Ladder.",ctaLadder:"Рейтинг сезона",findPlayer:"Найти игрока",lastBattle:"Последняя битва",loadingBattle:"Загружаем последнюю битву…",openMatch:"открыть матч",season:"Сезон",seasonTable:"Вся таблица сезона",forumNew:"Новое на форуме",leaders:"Лидеры за всё время",recent:"Последние битвы",noData:"Данных пока нет.",form:"Форма",skin:"Стиль",skins:{red:"Красный",white:"Светлый",map:"Синий"},skinHint:"Выберите оформление сайта",keys:"Горячие клавиши",or:"или",close:"Закрыть",discord:{title:"Наш Discord",text:"Ищите тиммейтов, договаривайтесь об играх, следите за турнирами и новостями карты — всё сообщество Survival Chaos в одном месте.",join:"Присоединиться",p1:"Поиск игры",p2:"Турниры",p3:"Новости"}},str:{title:"Стримеры Survival Chaos",all:"Twitch",live:"В эфире",offline:"Не в эфире",viewers:"{n} зрителей",watch:"Смотреть трансляцию",openTwitch:"Открыть на Twitch",offlineLead:"Сейчас не в эфире — подпишитесь, чтобы не пропустить стрим.",liveLead:"Идёт трансляция",since:"в эфире {t}",previewNote:"В предпросмотре плеер Twitch не запускается — на w3battle.net трансляция играет прямо на главной.",empty:"Стримеров пока нет.",unknown:"Канал",unknownLead:"Не удалось узнать, идёт ли эфир. Откройте канал на Twitch.",previewLead:"В предпросмотре эфир не проверить. На w3battle.net статус и сама трансляция видны прямо здесь.",found:"найден автоматически",join:"Стримите Survival Chaos? Напишите администрации — добавим вас в список.",prev:"Предыдущий стример",next:"Следующий стример",of:"{a} из {b}",watchOffline:"Открыть плеер",openChannel:"Открыть канал"},kb:{sec:{races:"Расы",artifacts:"Артефакты",ultimates:"Ультимейты",misc:"Общее"},tab:{overview:"Обзор",fort:"Крепость",towers:"Башни",bonuses:"Бонусы",units:"Юниты",heroes:"Герои",stats:"Статистика"},h:{desc:"Описание расы",spells:"Заклинания крепости",magic:"Магия",fortLv:"Уровни крепости",auras:"Ауры",baseUp:"Базовые улучшения",tower:"Башня",towerUp:"Улучшения башен",bonusPicker:"Выбор бонуса",bonusBld:"Бонусные здания",barracks:"Уровни бараков",units:"Юниты",heroes:"Герои",skills:"Навыки",upgrades:"Улучшения",recipes:"Сборка",usedIn:"Входит в",ultSpells:"Заклинания",requires:"Требуется",damage:"Урон по типам брони",damageHint:"Сколько процентов урона проходит: строка — тип атаки, столбец — тип брони.",bounty:"Награда за убийство",triggers:"Поздняя игра",triggersHint:"Начиная с 70-й минуты карта ослабляет здания и усиливает юнитов.",shrines:"Святилища",shrineTimes:"Святилища открываются: ярус 1 [Q] — сразу, ярус 2 [E] — на 20-й минуте, ярус 3 [W] — на 40-й.",neutrals:"Нейтральные здания",level:"Уровень {n}",tier:"Ярус {n}",allRaces:"Все расы",race:"Раса"},s:{cost:"Цена",hp:"Здоровье",mp:"Мана",def:"Броня",atk:"Урон",range:"Дальность",baseSpeed:"Базовая скорость атаки",speed:"Перезарядка атаки",bounty:"Награда",reg:"реген.",weapon:"Атака",str:"Сила",agi:"Ловкость",int:"Интеллект",main:"основной",perLv:"за уровень",lv:"Ур.",cd:"Перезарядка",mana:"Мана",area:"Область",castRange:"Дальность",time:"Время",gold:"Золото",targets:"Цели",tags:"Свойства",minute:"Минута",bArmor:"Здания: броня",uMs:"Юниты: скорость",uDmg:"Юниты: урон",sec:"с"},atk:{normal:"Обычная",pierce:"Колющая",siege:"Осадная",magic:"Магическая",chaos:"Хаос",hero:"Героическая",spells:"Заклинания"},def:{small:"Лёгкая",medium:"Средняя",large:"Тяжёлая",fort:"Укреплённая",normal:"Обычная",hero:"Героическая",divine:"Божественная",none:"Без брони"},weapon:{normal:"ближний бой",missile:"снаряд",msplash:"снаряд по области",mbounce:"отскакивающий снаряд",instant:"мгновенная",_:"нет"},bounty:{melee:"Ближний бой",range:"Стрелок",mage:"Маг",siege:"Ближний бой T2",air:"Воздух",summon:"Призванные",catapult:"Катапульта",hero:"Герой",su:"Особый юнит",tower:"Башня",fort:"Крепость",barracks:"Бараки"},note:"Данные взяты из карты Survival Chaos Reborn {v}. Названия и описания — как в игре, на английском.",loading:"Загружаю данные карты…",none:"Нет данных"},pool:{label:"Рейтинг",hint:"Рейтинг W3Battle и рейтинг W3Champions считаются отдельно",ladder:"W3Battle",w3c:"W3Champions"},lab:{note:"Тестовая страница: база знаний и статистика в стиле screborn.uk, на наших данных",noData:"Пока нет игр с полной статистикой",metrics:"Показатели",places:"Места",min:"Мин. пиков",sort:"Сортировка",s:{wr:"Винрейт",pick:"Пикрейт",place:"Среднее место"},allRaces:"Все расы",byMmr:"Игры по среднему MMR лобби",byRace:"Данные по расе",pick:"Пикрейт",wr:"Винрейт",eff:"Винрейт против расы",place:"{n} место",pickHint:"Пикрейт: доля игр, где брали расу. Всего пиков: {n}.",bonuses:"Бонусы",vs:"Эффективность против рас",k:{matches:"Игр со статистикой",first:"Первая игра",last:"Последняя игра",dur:"Средняя длительность",mmr:"Средний MMR игры"},misc:"Общее",allRacesCol:"Все расы",shrineTimes:"Время святилищ",shrineSpells:"Способности святилищ",noMisc:"Для v{v} карты общих данных нет.",barracks:"Казарма",changelog:"Список изменений",cl:{compare:"Сравнить версии",before:"Было",after:"Стало",was:"было",ult:"Ультимейты",none:"Изменений нет.",note:"Неофициальный список изменений с вики Survival Chaos (screborn.uk), собранный из данных игры: сравниваются только описания и базовые характеристики. Наведи или нажми на иконку; разделённая иконка — слева старая картинка, справа новая."},version:"Версия карты",latest:"последняя",noRace:"Этой расы нет в версии карты v{v}.",more:"Подробнее",archive:"Архив 1.58–1.59a",archiveNote:"Архив: игры W3Champions на Reborn 1.58 – 1.59a fix5 (июнь – октябрь 2026) из статистики screborn.uk. У игр 1.59a (27–31 октября) нет MMR и рероллов.",rerolls:"Рероллы рас",rerollShare:"{p} игроков хоть раз перероллили расу (всего {n})",rerollTip:"выпадала {n} раз, перероллили {g}",rerollLeg:"Доля рероллов, когда раса выпала",auraByRace:"Пик аур по расам",auraTotal:"{p} от всех пиков аур",auraLeg:"Доля игроков этой расы, взявших ауру",bonusRandom:"Рандомный бонус (1-й фундамент)",bonusPicked:"Пикнутый бонус (2-й фундамент)",dropRate:"Частота выпадения"}};var zr={replay:{col:"Реплей",dl:"Скачать реплей",get:"Скачать реплей игры #{n}",none:"Реплей не сохранён",mb:"МБ",kb:"КБ"},forum:{title:"Форум",sub:"Гайды, баланс, разбор игр и общение игроков Survival Chaos",crumbs:"Навигация по форуму",search:"Поиск по форуму",searchT:"Поиск по форуму",find:"Найти",topics:"тем",posts:"сообщений",members:"участников",replies:"Ответы",topic:"Тема",lastPost:"Последнее сообщение",section:"Раздел",nTopics:"{n} тем",nPosts:"{n} сообщ.",noTopics:"Тем пока нет",noTopicsYet:"В этом разделе ещё нет тем. Начните первую!",noPosts:"Сообщений пока нет.",latest:"Последние сообщения",re:"Re:",stats:"Статистика форума",onlineNow:"Сейчас на сайте",nobody:"никого из зарегистрированных",andGuests:"и гостей: {n}",ro:"только чтение",roNote:"Новые темы в этом разделе создают модераторы, отвечать могут все вошедшие.",pinned:"Закреплена",locked:"Закрыта",pages:"страницы",newTopic:"Новая тема",create:"Создать тему",reply:"Ответить",send:"Отправить",save:"Сохранить",cancel:"Отмена",quote:"Цитировать",edit:"Изменить",delete:"Удалить",delTopic:"Удалить тему",sure:"Точно удалить?",edited:"изменено",wrote:"пишет:",spoiler:"Спойлер",mod:"Модератор",since:"На сайте с",lockedNote:"Тема закрыта, новые ответы не принимаются.",modTools:"Модерация:",pin:"Закрепить",unpin:"Открепить",lock:"Закрыть",unlock:"Открыть",moveTo:"Перенести в",titlePh:"Заголовок темы",textPh:"Текст сообщения… Ссылка на игру: #293",text:"Текст",format:"Оформление",preview:"Предпросмотр",empty:"Пока пусто",linkText:"текст ссылки",tb:{b:"Жирный (Ctrl+B)",i:"Курсив (Ctrl+I)",u:"Подчёркнутый (Ctrl+U)",s:"Зачёркнутый",quote:"Цитата",spoiler:"Спойлер",url:"Ссылка",code:"Код"},hint:"Можно оформлять текст: [b]жирный[/b], [i]курсив[/i], [quote]цитата[/quote], [spoiler]скрытый текст[/spoiler], [url=https://…]ссылка[/url]. Номер игры вида #293 станет ссылкой на матч. Ctrl+Enter — отправить.",loginToWrite:"Читать форум могут все, а писать — игроки, вошедшие через Battle.net.",loginToTopic:"Чтобы создать тему или ответить, войдите через Battle.net.",noService:"Форум заработает, когда на сервере будет установлен сервис входа (папка auth) с файлом forum.js.",notFound:"Тема или раздел не найдены.",toIndex:"На главную форума",found:"Найдено: {n}",nothing:"Ничего не найдено. Попробуйте другие слова.",err:{not_signed_in:"Войдите через Battle.net.",too_fast:"Не так быстро: подождите несколько секунд.",muted:"Модератор временно запретил вам писать.",locked:"Тема закрыта.",read_only:"В этом разделе темы создают только модераторы.",short_title:"Заголовок слишком короткий (минимум 3 символа).",empty:"Сообщение пустое.",forbidden:"Нет прав на это действие.",bad_origin:"Запрос отклонён. Обновите страницу.",preview:"В предпросмотре это недоступно.",other:"Не получилось. Попробуйте ещё раз."}},adm:{title:"Админ-панель",short:"Админка",eyebrow:"Управление сайтом",needLogin:"Войдите через Battle.net. Админ-панель доступна владельцам, админам и модераторам.",noAccess:"У вашего аккаунта нет доступа к админ-панели. Права выдаёт владелец или админ сайта.",noService:"Админ-панель заработает, когда на сервере будет установлен сервис auth (с файлом admin.js).",tabs:{overview:"Обзор",staff:"Команда",users:"Игроки",forum:"Форум",chat:"Чат",log:"Журнал",tours:"Турниры",season:"Сезоны",streams:"Стримеры"},role:{owner:"Владелец",admin:"Админ",moderator:"Модератор"},roleDesc:{owner:"Все права. Назначает и снимает админов. Задаётся в настройках сервера (ADMINS), снять через сайт нельзя.",admin:"Те же права, что у владельца: назначает и снимает админов и модераторов, правит разделы форума, банит навсегда, очищает чат игрока. Не может менять только владельца.",moderator:"Удаляет сообщения в чате и на форуме, закрепляет, закрывает и переносит темы, мутит до 30 дней."},ov:{users:"игроков на сайте",usersSub:"за сутки заходили: {a} · новых: {b}",online:"сейчас онлайн",onlineSub:"игроков: {a} · гостей: {b}",topics:"тем на форуме",posts:"сообщений: {n}",chat:"сообщений в чате за сутки",staff:"в команде",mutes:"активных мутов и банов"},manage:"Управлять",lastActions:"Последние действия",logEmpty:"Действий пока нет.",addTitle:"Назначить в команду",btPh:"BattleTag, например Name#1234",roleCol:"Роль",grant:"Назначить",addHint:"Подсказки — игроки, которые входили на сайт. Можно назначить и того, кто ещё не входил: права заработают после его первого входа.",player:"Игрок",grantedBy:"Назначил",seen:"Был на сайте",since:"На сайте с",remove:"Снять",sure:"Точно?",fixed:"задан в настройках сервера",notRegistered:"ещё не входил",search:"Поиск по BattleTag",sort:"Сортировка",total:"Всего: {n}",noUsers:"Никого не найдено.",uf:{all:"Все",online:"Онлайн",staff:"Команда",muted:"Мут и бан"},us:{seen:"Недавно заходили",since:"Новые",posts:"Больше сообщений",name:"По имени"},forumPosts:"Форум",chatMsgs:"Чат",status:"Статус",banned:"Бан навсегда",mutedUntil:"Мут до {d}",by:"выдал",muteBtn:"Мут",unmute:"Снять мут",muteFor:"Запретить писать: {n}",reason:"Причина",reasonPh:"Причина (видна команде)",apply:"Применить",muteHint:"Мут запрещает писать в общий чат и на форуме. Читать сайт игрок может. Бан навсегда — только для админов и владельца.",dur:{"15m":"15 мин","1h":"1 час","1d":"1 день","7d":"7 дней","30d":"30 дней",forever:"Навсегда"},sections:"Разделы форума",sectionsHint:"Меняйте названия, порядок (стрелки), иконки и «только чтение». Изменения появятся на форуме после «Сохранить».",sectionsNoRight:"Разделы меняют админы и владелец.",addCat:"Категория",addSec:"Добавить раздел",newCat:"Новая категория",newSec:"Новый раздел",catName:"Название категории",catNameEn:"Название на английском",catNotEmpty:"Сначала уберите разделы из категории",secTitle:"Название раздела",secDesc:"Описание",icon:"Иконка",ro:"только чтение",up:"Выше",down:"Ниже",delete:"Удалить",new:"новый",moveTopics:"В удалённых разделах есть темы. Куда их перенести:",reset:"Отменить изменения",save:"Сохранить",icons:{news:"Новости",rules:"Правила",talk:"Общение",guide:"Гайды",balance:"Баланс",replay:"Реплеи",report:"Жалобы",bug:"Ошибки",offtop:"Оффтоп"},recentPosts:"Последние сообщения форума",postSearch:"Поиск по тексту или автору",open:"Открыть",chatTitle:"Общий чат",chatHint:"последние 300 сообщений, новые сверху",clearAll:"Очистить всё",clearHint:"Удалить все сообщения этого игрока в чате",logSearch:"Поиск по журналу",when:"Когда",who:"Кто",action:"Действие",target:"Кого",details:"Подробности",act:{role_admin:"назначил админом",role_moderator:"назначил модератором",role_remove:"снял из команды",mute:"выдал мут",unmute:"снял мут",ban:"забанил навсегда",chat_delete:"удалил сообщение в чате",chat_clear:"очистил чат игрока",forum_pin:"закрепил тему",forum_unpin:"открепил тему",forum_lock:"закрыл тему",forum_unlock:"открыл тему",forum_move:"перенёс тему",forum_delete:"удалил тему",forum_deltopic:"удалил тему",forum_delpost:"удалил сообщение",forum_edit:"изменил сообщение",forum_sections:"изменил разделы форума",tour_create:"создал турнир",tour_edit:"изменил турнир",tour_start:"запустил турнир",tour_unstart:"вернул регистрацию",tour_cancel:"отменил турнир",tour_reopen:"открыл турнир для правки",tour_finish:"завершил турнир",tour_delete:"удалил турнир",season_prizes:"изменил призы сезона",streamers:"Стримеры",mmr_rebuild:"Пересчитал MMR",match_annul:"аннулировал игру",match_restore:"вернул игру",ranked_maps:"изменил ранкед-карты"},done:{role:"{n} теперь {r}",removed:"{n} больше не в команде",muted:"{n}: мут выдан",banned:"{n}: бан навсегда",unmuted:"{n}: мут снят",sections:"Разделы сохранены",deleted:"Удалено",cleared:"Удалено сообщений: {n}"},err:{forbidden:"Недостаточно прав для этого действия.",owner_fixed:"Владельца можно снять только в настройках сервера.",self:"Свою роль менять нельзя.",bad_battletag:"Введите BattleTag полностью, например Name#1234.",bad_role:"Неизвестная роль.",not_empty:"В удалённом разделе есть темы — выберите, куда их перенести.",bad_section:"Проверьте разделы: у каждого должно быть название.",bad_category:"Проверьте категории: у каждой должно быть название.",bad_sections:"Нужен хотя бы один раздел.",preview:"В предпросмотре изменения не сохраняются.",not_signed_in:"Войдите через Battle.net.",bad_origin:"Запрос отклонён. Обновите страницу.",other:"Не получилось. Попробуйте ещё раз.",rebuild_stale:"Пока шёл пересчёт, закончилась игра. Ничего не изменилось — нажмите ещё раз.",invalid_validated_match:"В базе есть подтверждённый матч без четырёх результатов — пересчёт остановлен, ничего не изменилось.",mmr_catching_up:"Сервер ещё досчитывает последние игры. Попробуйте через минуту.",match_already_annulled:"Эта игра уже аннулирована.",match_not_annulled:"Эта игра не аннулирована.",match_w3c:"Игры W3Champions аннулировать нельзя.",match_already_void:"У игры и так нет результата — аннулировать нечего.",match_not_found:"Этой игры нет в базе рейтинга.",reason_required:"Укажите причину.",match_annulled:"Игра аннулирована — сначала верните её."},toursBack:"Все турниры",manageT:"Управлять",toursHint:"Создавать и вести турниры могут только владелец, админы и модераторы. Игроки видят турниры в разделе «Турниры» и записываются там.",sp:{title:"Призы сезона",hint:"Configure prizes for places 1–3: text and a note. Players with at least {n} games qualify.",for:"Для какого сезона",default:"Все сезоны (по умолчанию)",inherits:"Для этого сезона свои призы не заданы — показываются общие. Измените поля и сохраните, чтобы задать свои.",text:"Приз",textPh:"Prize description",skin:"Скин",noSkin:"Без скина",note:"Примечание",notePh:"Additional details",preview:"Так это увидят игроки:",reset:"Вернуть общие призы",saved:"Призы сохранены"},st:{title:"Стримеры на главной",hint:"Configure channels on the home page. Stream status is shown only when supplied by the server.",name:"Имя",platform:"Площадка",channel:"Канал",channelPh:"например kolman_74",note:"Подпись",notePh:"например «стримы по вечерам»",add:"Добавить стримера",del:"Убрать",up:"Выше",saved:"Список стримеров сохранён"},pools:{title:"Рейтинги W3Battle и W3Champions",ok:"Рейтинги разделены: игры W3Champions считаются только в рейтинге W3Champions.",need:"Нужен пересчёт: старые игры W3Champions ещё входят в MMR W3Battle, а рейтинг W3Champions пуст.",counts:"матчей: {m}, в рейтинге: {r}",hint:"Пересчёт заново проходит все подтверждённые игры по порядку, каждую в своём рейтинге. Сезоны и история матчей пересчитаются вместе с ним. Если во время пересчёта закончится игра, он ничего не изменит — нажмите ещё раз.",run:"Пересчитать MMR",sure:"Пересчитать MMR всех игроков?",yes:"Да, пересчитать",no:"Отмена",running:"Пересчитываю…",done:"Готово: пересчитано {n} матчей"},annul:{title:"Аннулированные игры",hint:"Аннулированная игра не считается нигде: победы и поражения убираются из статистики игроков, а MMR пересчитывается так, будто игры не было. Игру можно вернуть — всё восстановится как было.",empty:"Аннулированных игр нет.",btn:"Аннулировать игру",reason:"Причина",reasonPh:"например: договорной матч, баг карты, вылет сервера",sure:"Аннулировать игру? Результаты уберутся из статистики игроков, MMR пересчитается так, будто игры не было.",yes:"Да, аннулировать",no:"Отмена",running:"Аннулирую…",done:"Игра аннулирована, рейтинг пересчитан",doneUnrated:"Игра аннулирована",restore:"Вернуть игру",restoreSure:"Вернуть игру? Результаты снова засчитаются, MMR пересчитается.",restoreYes:"Да, вернуть",restoring:"Возвращаю…",restored:"Игра возвращена, рейтинг пересчитан",state:"Игра аннулирована администратором",by:"{who} · {when}",open:"Открыть матч",admin:"Администратор"},ranked:{title:"Ранкед-карты",hint:"Бот сообщает имя карты (как в war3map.w3i) и версию. Лобби получает рейтинг, только если имя и версия есть в этом списке. Игры карт из списка считаются в ладдере и сезоне.",name:"Имя карты",versions:"Версии через запятую",session:"Лобби",mmr:"MMR (пакет v4)",legacy:"Старый пакет 1.59",list:"Только учитывать игры",add:"Добавить карту",save:"Сохранить",saved:"Список ранкед-карт сохранён",remove:"Убрать",bad:"Проверьте имена: пустые и повторы не допускаются"}}};var qr={nav:{home:"Главная",ladder:"Рейтинг",matches:"Архив игр",stats:"Статистика",races:"База знаний",guide:"Как играть",lab:"Расы (бета)",labstats:"Статистика (бета)",me:"Кабинет",forum:"Форум",tournaments:"Турниры",discord:"Наш Discord"},theme:{system:"Тема: системная",light:"Тема: светлая",dark:"Тема: тёмная"},langBtn:"EN",langTitle:"Switch to English",hero:{eyebrow:"Рейтинговые игры · Warcraft III Reforged",title:"Survival Chaos Reborn",lead:"Четыре крепости, одна выживет. Армии идут сами, ваша задача — выбрать расу, бонусы и героев так, чтобы пережить остальных. Каждая игра Survival Chaos Reborn в режиме Ladder попадает в рейтинг.",play:"Как начать играть",ladder:"Открыть рейтинг",f:{matches:"матчей сыграно",players:"игроков в рейтинге",today:"матчей сегодня (W3C · W3Battle)",avg:"средняя игра"}},credits:"Карта: Stvel · версия {v}",home:{top:"Лидеры",all:"Весь рейтинг",recent:"Последние матчи",allm:"Все матчи",meta:"Расы в форме",allr:"Все расы",metaNote:"Винрейт по матчам с полной статистикой. Показаны расы, сыгранные минимум {n} раз.",start:"Начать за три шага",startAll:"Подробнее",rec:{stats:"С расами и бонусами",all:"Все"}},steps:["Запустите Warcraft III Reforged и откройте список пользовательских игр.","Найдите лобби <b>[RANKED] Survival Chaos</b> — его создаёт наш бот. Карта скачается автоматически.","Сыграйте матч до конца. Результат и MMR появятся здесь через пару минут после игры."],ladder:{title:"Рейтинг игроков",sub:"MMR пересчитывается после каждой подтверждённой игры. Нажмите на игрока, чтобы открыть его профиль.",search:"Поиск по нику или BattleTag",allRegions:"Все регионы",rank:"#",player:"Игрок",region:"Регион",mmr:"MMR",games:"Игры",wins:"Победы",losses:"Пораж.",wr:"Винрейт",prov:"калибровка",none:"Никого не нашли. Проверьте написание ника.",prev:"Назад",next:"Дальше",page:"Стр. {p} из {n}",wl:"В – П",wlHint:"Победы – поражения",country:"{c} (примерно, по подключению)",fav:"Расы",favTip:"{n} игр, {w} побед",favOne:"Раса",favOneHint:"Раса, которую игрок берёт чаще всего"},regions:{eu:"Европа",us:"Америка",kr:"Азия",cn:"Китай",unknown:"Неизвестно"},matches:{title:"Архив игр",sub:"Все игры Survival Chaos Reborn в режиме Ladder. Откройте матч, чтобы увидеть расы, бонусы и ход игры.",filter:"Поиск",all:"Все статусы",more:"Показать ещё",none:"Матчей по этому фильтру нет.",dur:"длит.",noStats:"статистика не пришла",lobbyHint:"Средний текущий MMR игроков этого матча",lobby:"MMR лобби",matchup:"Связка рас",filterPh:"Ник, BattleTag или номер игры",pickRace:"Выберите расу",anyRace:"Любая",slot:"Раса {n}",allVer:"Все версии",sort:"Сортировка",sorts:{new:"Сначала новые",old:"Сначала старые",long:"Самые долгие",short:"Самые короткие",mmr:"Самые сильные лобби"},onlyStats:"Только с полной статистикой",reset:"Сбросить",found:"Найдено {n} из {m}",lobbyMin:"MMR лобби от",lobbyMax:"MMR лобби до",vTable:"Таблица",vCards:"Карточки",per:"Кол-во",pages:"Страницы",goto:"Перейти на страницу",go:"Ок",allGames:"Все игры",colNum:"№",colDate:"Дата",colPlayers:"Игроки",colGame:"Игра",noStatsLong:"Карта не прислала расы и бонусы для этой игры"},status:{validated:"Подтверждён",pending:"Ожидает",void:"Аннулирован",untracked:"Вне рейтинга",disputed:"Спорный",reported:"Подтверждён"},match:{back:"← Все матчи",place:"Место",player:"Игрок",race:"Раса",bonus:"Бонусы",aura:"Аура",ult:"Ультимейт",alive:"Жил",rerolls:"Перебросы",result:"Итог",win:"Победа",loss:"Поражение",started:"Начало",duration:"Длительность",version:"Версия карты",status:"Статус",timeline:"Ход игры",tlKey:"Ключевые события",tlAll:"Все события",tlAllPlayers:"Все игроки",tlComplete:"Полная запись",tlTruncated:"Запись обрезана: показаны полученные события",tlNone:"Для этого матча запись хода игры не пришла.",from:"было: {r}",notFound:"Матч не найден. Возможно, он ещё не попал в выгрузку.",noStats:"Detailed statistics are unavailable. Only recorded results are shown.",life:"Кто сколько продержался",w3cMmr:"MMR на W3Champions",rcPending:"после подтверждения"},ev:{INITIAL_RACE:"Раса",REPICK_RACE:"Переброс расы",RACE_BAN:"Бан расы",PICK_BONUS:"Бонус",PICK_AURA:"Аура",PICK_ULTIMATE:"Ультимейт",USE_ULTIMATE:"Применил ультимейт",UNIT_BUY:"Юнит",HERO_BUY:"Герой",TOWER_UPGRADE:"Улучшение башен",BASE_UPGRADE:"Исследование",BONUS_UPGRADE:"Улучшение бонуса",UP_BARRACK2:"Казармы ур. 2",UP_BARRACK3:"Казармы ур. 3",UP_BARRACK4:"Казармы ур. 4",UP_FORT2:"Крепость ур. 2",UP_FORT3:"Крепость ур. 3",CANCEL_UPGRADE:"Отмена исследования"},player:{back:"← Рейтинг",rank:"Место",mmr:"MMR",games:"Игр",wr:"Винрейт",avgPlace:"Среднее место",races:"Любимые расы",recent:"Матчи игрока",rivals:"Частые соперники",notFound:"Игрок не найден. Нужен полный BattleTag, например Name#1234.",played:"{n} игр",wins:"{n} побед",vs:"{n} встреч",wl:"Победы – поражения",avgAlive:"Среднее время жизни",form:"Последние игры",places:"Занятые места",bonuses:"Частые бонусы",opp:"Соперник",together:"Встреч",score:"Счёт",scoreHint:"Счёт: сколько раз игрок занял место выше соперника и сколько раз ниже.",mmrChart:"График MMR",needGames:"График появится после двух подтверждённых игр.",peak:"пик",week:"за 7 дней",tabs:{history:"История",stats:"Статистика",rivals:"Соперники",info:"Доп. инфо"},prevMmr:"Прошлый MMR",searchHist:"Поиск по сопернику, расе или номеру игры",time:"Время",country:"Страна",countryNote:"примерно, по подключению",first:"Первая игра",last:"Последняя игра",daysActive:"Дней с играми",timePlayed:"Время в игре",favAura:"Любимая аура",favUlt:"Любимый ультимейт",rerolled:"Перебрасывал расу",peakMmr:"Peak MMR (loaded history)"},races:{title:"База знаний",sub:"Всё о Survival Chaos Reborn 1.59 прямо из карты: 22 расы с крепостью, башнями, бонусами, юнитами и героями, артефакты, ультимейты и общие правила. Статистика — из сыгранных матчей.",all:"Все",picks:"выборов",wr:"винрейт",diff:"Сложность",by:"Автор: {a}",rw:"переработка: {a}",back:"← Все расы",k:{picks:"Выборов",wr:"Винрейт",place:"Среднее место",alive:"Среднее время жизни"},pop:{bonus:"Популярные бонусы",aura:"Ауры",ult:"Ультимейты",hero:"Герои"},recent:"Последние матчи расой",fewData:"Пока мало данных: статистика станет точнее с каждой игрой.",vs:"Против других рас",vsHint:"Сколько раз эта раса заняла место выше соперника в одной игре",vsGood:"Чаще выше",vsBad:"Чаще ниже"},factions:{Alliance:"Альянс",Horde:"Орда",Chaos:"Хаос",Ancients:"Древние",Neutral:"Нейтралы"},stats:{title:"Статистика",sub:"Сводка по всем играм Survival Chaos Reborn в режиме Ladder.",k:{matches:"Матчей",withStats:"С полной статистикой",players:"Игроков",avg:"Средняя длительность",rerolls:"Перебрасывают расу"},raceTable:"Расы",perDay:"Матчи по дням",hours:"Активность по часам",hoursNote:"Время начала матча, по вашему часовому поясу.",durHist:"Длительность игр",durNote:"Минуты, по матчам с полной статистикой.",status:"Статусы матчей",auras:"Самые популярные ауры",ults:"Самые популярные ультимейты",col:{race:"Раса",picks:"Выборы",share:"Доля",wins:"Победы",wr:"Винрейт",place:"Ср. место",places:"Места 1–4",alive:"Живёт"},period:{"1":"24 часа","7":"7 дней","30":"30 дней",all:"Всё время"},ciHint:"С вероятностью 95% настоящий винрейт между {a}% и {b}%",fewNote:"Полная статистика есть пока по {n} матчам, поэтому цифры по расам и бонусам ещё плавают. Полоса под винрейтом показывает, насколько.",raceHint:"Сортировка по винрейту учитывает объём выборки",matrix:"Раса против расы",matrixHint:"Как часто раса строки заняла место выше расы столбца в одной игре",items:"Бонусы, ауры и ультимейты",itab:{bonus:"Бонусы",aura:"Ауры",ult:"Ультимейты"},minPicks:"Мин. выборов",shortNote:"Игр короче 5 минут: {n}.",rerollT:"Помогает ли переброс расы",rerollYes:"винрейт после переброса ({n})",rerollNo:"винрейт без переброса ({n})",mxCell:"{a} выше {b} в {w} из {n}",mxLo:"чаще ниже",mxHi:"чаще выше",mxN:"Прозрачность — мало игр",noItems:"Нет данных при таком фильтре.",showAll:"Показать все ({n})"},guide:{title:"Как играть",sub:"Всё, что нужно знать перед первой рейтинговой игрой."},common:{loading:"Загружаем…",error:"Не удалось загрузить данные. Обновите страницу через минуту.",min:"мин",ago:"назад",footer:"Survival Chaos Reborn создан Stvel. Сайт показывает все игры Survival Chaos Reborn в режиме Ladder.",discord:"Discord сообщества",exports:"Открытые данные (JSON)",yes:"да",loadingDays:"Подгружаем историю: {a} из {b} дней. Список обновится сам.",ourDiscord:"Наш Discord"},cab:{title:"Личный кабинет",create:"Мой кабинет",open:"Мой кабинет",itsMe:"Это я",you:"вы",findMe:"Найти меня",hello:"Привет, {n}",local:"сохранено в этом браузере",public:"Публичный профиль",change:"Сменить игрока",of:"из {n}",toNext:"до #{r} — {n} MMR",top1:"вы на первом месте",toTop10:"До топ-10: {n} MMR",inTop10:"Вы в топ-10",lead:"отрыв от {who}: {n} MMR",notRanked:"Этого игрока пока нет в рейтинге. Сыграйте подтверждённую игру, и он появится здесь.",today:"За 24 часа",todayF:"побед: {w} · за неделю игр: {n}",form:"Форма",avgPlace:"среднее место {v}",bestRace:"Лучшая раса",worstRace:"Сложная раса",raceF:"{n} игр · ср. место {p}",bestBonus:"Лучший бонус",nemesis:"Главный соперник",noNemesis:"Никто не обыгрывает вас чаще",victim:"Удобный соперник",scoreF:"счёт {a}–{b}",alive:"Среднее время жизни",aliveF:"сколько держится ваша крепость",recent:"Мои последние игры",all:"Все игры",noGames:"Пока нет игр в выгрузке.",needMore:"Нужно больше игр",W:"В",L:"П",setupT:"Кто вы?",setupP:"Выберите свой BattleTag, и кабинет покажет ваш прогресс: место, сколько MMR до следующей ступени, лучшие расы и соперников.",privacy:"Без пароля: выбор хранится только в этом браузере. Вход через Battle.net появится позже.",unranked:"нет в рейтинге",bnet:"Войти через Battle.net",verified:"✓ Battle.net",viaBnet:"вход через Battle.net",logout:"Выйти",or:"или без входа",bnetWhy:"Мы получаем от Blizzard только ваш BattleTag. Пароль и почта остаются у Blizzard.",privacy2:"Без входа выбор хранится только в этом браузере и никак не подтверждён.",bnetShort:"Вход · Battle.net",myProfile:"Мой профиль",progress:"Ваш прогресс",loginP:"Войдите через Battle.net, и сайт узнает ваш BattleTag: ваш профиль и прогресс будут отмечены, а в чате можно будет писать.",noService:"Вход через Battle.net ещё не подключён на сервере."},reg:{yes:"Подтверждён через Battle.net",no:"Ещё не входил на сайт через Battle.net",since:"на сайте с {d}",noShort:"Не подтверждён",legOk:"подтверждён",legNo:"не подтверждён",count:"Подтверждено: {a} из {b}",filter:"Показать аккаунты",fAll:"Все",fOk:"Подтверждённые",fNo:"Не подтверждённые",none:"Нет игроков с таким статусом"},lo:{bonus:"Бонусы",aura:"Аура",ult:"Ульта",noUlt:"не взял",reroll:"Переброс",random:"рандом",pick:"пик"},news:{title:"Что нового",unread:"Что нового: {n} новых",empty:"Пока нет новостей.",close:"Закрыть",delete:"Удалить новость",newTitle:"Заголовок новости",newBody:"Текст (необязательно)",publish:"Опубликовать",manage:"Добавить / все",all:"Все новости",new:"Новое",addFirst:"Добавить первую новость"},chat:{title:"Общий чат",online:"на сайте: {u} · гостей: {g}",here:"Сейчас на сайте:",guests:"{n} гостей",noneHere:"Зарегистрированных сейчас нет, гостей: {n}",empty:"Сообщений пока нет. Напишите первым!",ph:"Сообщение…",send:"Отправить",loginToWrite:"Писать могут игроки, вошедшие через Battle.net.",noService:"Чат заработает, когда на сервере будет установлен сервис входа (папка auth).",preview:"В предпросмотре чат отключён. На w3battle.net сообщения видят все посетители.",del:"Удалить сообщение",mute:"Запретить писать на час",media:{photo:"Фото",ready:"Фото прикреплено — отправьте сообщение",remove:"Убрать фото",tooBig:"Фото больше 4 МБ даже после сжатия.",badType:"Можно JPG, PNG, WEBP или GIF.",drop:"Отпустите, чтобы прикрепить фото"},gif:{search:"Найти GIF: gg, победа, fail…"},fx:{edit:"Эффект ника",color:"Цвет",custom:"Свой цвет",noColor:"Без цвета",effect:"Эффект",save:"Сохранить",cancel:"Отмена",saved:"Эффект сохранён",noAccount:"Этот игрок ещё не входил на сайт: пусть один раз войдёт через Battle.net.",forbidden:"Этому игроку эффект может менять только старший по роли.",e:{none:"Без эффекта",glow:"Свечение",neon:"Неон",rainbow:"Радуга",fire:"Огонь",ice:"Лёд",gold:"Золото",pulse:"Пульс",shadow:"Тень"}},tag:{title:"Теги",custom:"Свой тег (до 16 букв)",streamer:"Стример",caster:"Комментатор",champion:"Чемпион",vip:"VIP",veteran:"Ветеран",mapmaker:"Автор карты",tester:"Тестер",helper:"Помощник",lobbyAdmin:"Админ лобби бота",lobbyAdminHint:"Может ?kick, ?stop, ?reserve в лобби ботов"},emoji:{title:"Смайлы",search:"Найти смайл: смех, огонь, gg…",none:"Ничего не нашлось",cat:{recent:"Недавние",smileys:"Смайлы и эмоции",people:"Жесты и люди",game:"Игра и звери",food:"Еда и напитки",symbols:"Сердца, символы и флаги"}},err:{too_fast:"Не так быстро: подождите пару секунд.",muted:"Модератор временно запретил вам писать.",not_signed_in:"Войдите через Battle.net.",empty:"Сообщение пустое.",other:"Не отправилось. Попробуйте ещё раз.",image_too_large:"Фото больше 4 МБ.",image_type:"Можно JPG, PNG, WEBP или GIF.",image_size:"Фото слишком большое по размеру в пикселях.",too_many_images:"Слишком много фото подряд — подождите несколько минут.",invalid_media:"Вложение не найдено, попробуйте ещё раз.",images_disabled:"Фото в чате пока выключены.",gifs_disabled:"GIF в чате пока выключены.",gifs_unavailable:"GIPHY сейчас не отвечает.",bad_label:"Свой тег — до 16 знаков, без < и >.",bad_tags:"Неизвестный тег."}},season:{tab:"Сезон",allTime:"За всё время",name:"Сезон {q}",now:"Идёт сейчас",finished:"Завершён",notYet:"Ещё не начался",months:{"1":"январь – март","2":"апрель – июнь","3":"июль – сентябрь","4":"октябрь – декабрь"},left:"до конца {d} дн. {h}:{m}:{s}",place:"{n} место",pts:"Очки",counting:"Считаем сезон: {a} из {b} матчей…",rule:"Season points start at {s}. At least {n} games are required. Seasons follow UTC quarters. Standings are calculated by the server.",futureNote:"Сезон начнётся {d}.",noGames:"В этом сезоне ещё нет подтверждённых игр.",needMore:"ещё {n} игр до зачёта",unqualified:"Меньше {n} игр — пока вне зачёта",based:"Подсчитано по {n} подтверждённым матчам сезона.",gain:"Начислено",gainHint:"Сколько очков игрок набрал (+) или потерял (−) за этот сезон относительно стартовых {s}"}};var _r={Beginner:"Новичок",Skilled:"Опытный",Advanced:"Продвинутый",Expert:"Эксперт",Nightmare:"Кошмар"};var Yr={Alliance:"Альянс",Horde:"Орда",Chaos:"Хаос",Ancients:"Древние",Neutral:"Нейтралы",Neutrals:"Нейтралы"};var Jr={"(+3 HP/sec / +20% damage / +15% AS)":"(+3 ОЗ/сек / +20% урона / +15% скорости атаки)","+0.5 HP/sec regeneration":"+0,5 ОЗ/сек регенерации","+1 armor":"+1 к броне","+1 start Amulet of Vitality level":"+1 начальный уровень Amulet of Vitality","+1 start Legendary Root System level":"+1 начальный уровень Legendary Root System","+1.5 HP/sec regeneration":"+1,5 ОЗ/сек регенерации","+10% attack rate":"+10% скорости атаки","+10% attack speed":"+10% скорости атаки","+10% cost":"+10% к стоимости","+10% hit points":"+10% здоровья","+10% life steal (affects organic units only)":"+10% вампиризма (только живые юниты)","+10% research speed":"+10% скорости исследований","+10% spell resist":"+10% сопротивления магии","+100 attack range":"+100 к дальности атаки","+12% damage":"+12% урона","+12.5% mana":"+12,5% маны","+15% buy cooldown":"+15% к перезарядке найма","+15% hit points":"+15% здоровья","+1Lv Bamboo Stick":"+1 ур. Bamboo Stick","+1Lv Elemental Mix":"+1 ур. Elemental Mix","+1Lv Magic":"+1 ур. магии","+1Lv Pandarian Armor":"+1 ур. Pandarian Armor","+2 MP regeneration":"+2 к регенерации маны","+2 armor":"+2 к броне","+20% damage":"+20% урона","+2Lv Building Armor":"+2 ур. брони зданий","+2Lv Building Armors":"+2 ур. брони зданий","+3 Lv Ranged Weapons":"+3 ур. дальнего оружия","+30% buy cost":"+30% к цене найма","+3Lv Building Damage":"+3 ур. урона зданий","+3Lv Melee Weapons":"+3 ур. ближнего оружия","+3Lv Ranged Weapons":"+3 ур. дальнего оружия","+3Lv Unit Armor":"+3 ур. брони юнитов","+3Lv Unit Damage":"+3 ур. урона юнитов","+5% attack rate":"+5% скорости атаки","+5% damage":"+5% урона","+5% evasion":"+5% уклонения","-10% HP":"−10% здоровья","-10% attack rate":"−10% скорости атаки","-10% attack speed":"−10% скорости атаки","-10% hit points":"−10% здоровья","-10% research speed":"−10% скорости исследований","-12% damage":"−12% урона","-12.5% mana":"−12,5% маны","-1Lv Magic":"−1 ур. магии","-2 armor":"−2 к броне","-20% spell cooldown":"−20% к перезарядке заклинаний","-3 hp regeneration":"−3 к регенерации здоровья","-30% buy cooldown":"−30% к перезарядке найма","-30% buy cost":"−30% к цене найма","-5% HP for Barracks":"−5% здоровья казарм","-5% cost":"−5% к стоимости","-5% costs in Main building":"−5% к ценам в главном здании","-5% hit points":"−5% здоровья","Abolish Magic (Dispels buffs from units)":"Abolish Magic — снимает баффы с юнитов","All units except Artillery Units have a 5% chance to deal 1.75x damage":"Все юниты, кроме артиллерии, с шансом 5% наносят ×1,75 урона","Ancestral Spirit (Revives one unit)":"Ancestral Spirit — воскрешает одного юнита","Anima Infusion (dispels upgrades penalty from 1 Venthyr Warrior)  (transforms Acolyte into Blood Knight)":"Anima Infusion — снимает штраф улучшений с Venthyr Warrior, превращает Acolyte в Blood Knight","Animate Dead (Raises 1 dead unit for 30s)":"Animate Dead — поднимает мёртвого юнита на 30 с","Barracks attacks bounce once (35% dmg loss)":"Атака казарм отскакивает один раз (−35% урона)","Barracks have mana shield, instead of Repair":"У казарм щит маны вместо починки","Blessed Lands (Random buff to an ally)":"Blessed Lands — случайный бафф союзнику","Blizzard (Deals 100 damage in 200 AoE)":"Blizzard — 100 урона по области 200","Bloodlust (+13% attack rate for 60s)":"Bloodlust — +13% скорости атаки на 60 с","Chain Lightning (Deals 150 damage to 8 units)":"Chain Lightning — 150 урона по 8 целям","Concussion (Gives enemy 25% chance to miss)":"Concussion — враг промахивается с шансом 25%","Cripple (Reduces unit's damage by 25%)":"Cripple — снижает урон юнита на 25%","Curse (Gives 1 enemy 25% chance to miss)":"Curse — враг промахивается с шансом 25%","Cursed Power (25% to do 1.5x damage)":"Cursed Power — шанс 25% нанести ×1,5 урона","Death Coil (Instantly heals unit for 125 HP)":"Death Coil — мгновенно лечит юнита на 125 ОЗ","Drunkmaster(Upgrades Abilities)":"Drunkmaster (улучшает способности)","Electroshock (Deals 150 damage in 200 AoE)":"Electroshock — 150 урона по области 200","Entangling Roots (Deals 25 dmg/sec for 4s)":"Entangling Roots — 25 урона/с в течение 4 с","False Life (Resurrects 1 friendly unit for 20s)  (doesn't affect Venthyr Warrior and Acolyte)":"False Life — воскрешает союзника на 20 с (не действует на Venthyr Warrior и Acolyte)","Fear (Reduces unit's damage by 25%)":"Fear — снижает урон юнита на 25%","Fel Boulders (Deals 150 damage in 200 AoE)":"Fel Boulders — 150 урона по области 200","Final Sacrifice (Kills an enemy non-mechanical unit, gives 0.5 mana to main building)":"Final Sacrifice — убивает немеханического врага, даёт 0,5 маны главному зданию","Fire Bolt (Stuns the target for 3 seconds)":"Fire Bolt — оглушает цель на 3 с","Fire Rain (Deals 100 damage in AoE)":"Fire Rain — 100 урона по области","Fire Wave (Deals 125 dmg in a line)":"Fire Wave — 125 урона по линии","Forked Lightning (Deals 200 damage to 6 units)":"Forked Lightning — 200 урона по 6 целям","Frost Armor (+4 cold armor to friendly unit)":"Frost Armor — +4 ледяной брони союзнику","Frost Nova (Deals 90 damage and slows for 5s)":"Frost Nova — 90 урона и замедление на 5 с","Golem Summon (Summons 1 Mud Golem for 30s)":"Golem Summon — призывает Mud Golem на 30 с","Grenade (Deals 150 damage in 200 AoE)":"Grenade — 150 урона по области 200","Healing Wave (Heals 60 HP for 2 units)":"Healing Wave — лечит двух юнитов на 60 ОЗ","Hex (Reduces target's dmg by -15%, AS by -8%)":"Hex — −15% урона и −8% скорости атаки цели","Holy Light (Instantly heals unit for 100 HP)":"Holy Light — мгновенно лечит юнита на 100 ОЗ","Impale (Deals 100 dmg and stuns for 1s)":"Impale — 100 урона и оглушение на 1 с","Improved main building Auras":"Усиленные ауры главного здания","Incinerate (Deals 100 damage to unit)":"Incinerate — 100 урона по цели","Lesser Starfall (Deals 150 damage in 200 AoE)":"Lesser Starfall — 150 урона по области 200","Living Flames Potion (15 dmg/s for 20s to 1 unit)":"Living Flames Potion — 15 урона/с в течение 20 с по цели","Mana Burn (Burns 100 mana to 1 units)":"Mana Burn — сжигает 100 маны у цели","Mana Stone's cost and MP given is halved":"Цена Mana Stone и даваемая мана уменьшены вдвое","Nature Blast (Deals 150 damage in 200 AoE)":"Nature Blast — 150 урона по области 200","No Repair":"Нет починки","Phoenix Spirit (Deals 150 damage in a line)":"Phoenix Spirit — 150 урона по линии","Polymorph (Disables enemy unit for 4s)":"Polymorph — выводит врага из строя на 4 с","Purge (Slows and removes buffs)":"Purge — замедляет и снимает баффы","Rage (+15% attack rate for 60s)":"Rage — +15% скорости атаки на 60 с","Rage Potion (+15% attack rate for 60s)":"Rage Potion — +15% скорости атаки на 60 с","Rain of Fel (Deals 100 damage in 200 AoE)":"Rain of Fel — 100 урона по области 200","Raise Dead (Raises Skeleton Warrior for 20s)":"Raise Dead — поднимает Skeleton Warrior на 20 с","Reinforcements (Summons Lizardman Warrior for 20 seconds)":"Reinforcements — призывает Lizardman Warrior на 20 с","Rejuvenation (Heals 125 HP over 5s)":"Rejuvenation — лечит 125 ОЗ за 5 с","Resurrection (Revives one unit)":"Resurrection — воскрешает одного юнита","Rune #1 Heals one organic unit for 90-150 HP":"Руна №1 — лечит живого юнита на 90–150 ОЗ","Rune #2 Shield on friendly unit, blocks 90-150 magic damage":"Руна №2 — щит союзнику, блокирует 90–150 магического урона","Rune #3 +20% AS to friendly unit for 60-120 sec":"Руна №3 — +20% скорости атаки союзнику на 60–120 с","Rune #4 Deals 30 dmg and stuns 3-5 times in 250 AoE":"Руна №4 — 30 урона и оглушение 3–5 раз по области 250","Rune #5 Summons Spirit with aura for 15 sec":"Руна №5 — призывает духа с аурой на 15 с","Rune Engraving (casts a random unlocked rune, up to 3 charges)":"Rune Engraving — случайная открытая руна, до 3 зарядов","Searing Flame (Reduces unit's armor by 6)":"Searing Flame — снижает броню юнита на 6","Shadow Strike (Deals 125 damage in 200 AoE)":"Shadow Strike — 125 урона по области 200","Shadow Word DEATH (Kills an enemy unit)":"Shadow Word DEATH — убивает вражеского юнита","Shockwave (Deals 125 dmg in a line)":"Shockwave — 125 урона по линии","Slow (Slows enemy unit by 15%)":"Slow — замедляет врага на 15%","Slow Poison (Deals 12 damage/sec for 15 seconds)":"Slow Poison — 12 урона/с в течение 15 с","Spirit Protection (20% physical dmg reduction in 200 AoE)":"Spirit Protection — −20% физического урона по области 200","Tidal Burst (Deals 150 damage in 200 AoE)":"Tidal Burst — 150 урона по области 200","Tidal Wave (Deals 100 damage in line)":"Tidal Wave — 100 урона по линии","Tidal Weight (Slows enemy unit by 15%)":"Tidal Weight — замедляет врага на 15%","Void Rain (Deals 100 damage in 200 AoE)":"Void Rain — 100 урона по области 200","Water Bomb (Deals 150 dmg to a unit after 5s)":"Water Bomb — 150 урона по цели через 5 с","Water Shackles (Slows enemy unit by 15%)":"Water Shackles — замедляет врага на 15%","Water Splash (Deals 125 damage in line)":"Water Splash — 125 урона по линии","Weird Stuff (Random buff to an ally)":"Weird Stuff — случайный бафф союзнику"};var Zr={A19F:{en:"Fel Orc",ru:"Орки Скверны",f:"Chaos",diff:"Skilled",hk:"E",by:null,rw:null,tr:{en:"Its more about making your enemies weaker than increasing your own strength. Lots of debilitating effects susceptible to buff dispels. Overfocused on offence and thus lacking in defence.",ru:"Скорее ослабляют врагов, чем усиливаются сами. Много ослабляющих эффектов, уязвимых к развеиванию. Заточены под атаку, поэтому слабы в обороне."},sec:{Units:["+10% attack rate"],Buildings:["+100 attack range"],Upgrades:["+10% research speed"],Magic:["Cripple (Reduces unit's damage by 25%)","Searing Flame (Reduces unit's armor by 6)","Fel Boulders (Deals 150 damage in 200 AoE)"]}},A19G:{en:"Undead",ru:"Нежить",f:"Chaos",diff:"Expert",hk:"R",by:null,rw:null,tr:{en:"Quantity over quality. With the exception of a few dedicated damage sponges, most units are very weak and depend on high numbers rather than strength. Try to spawn them often.",ru:"Количество важнее качества. Кроме нескольких «губок» для урона, юниты очень слабые и берут числом. Призывайте их почаще."},sec:{Units:["-30% buy cost","-30% buy cooldown","-12% damage","-2 armor"],Buildings:["+12.5% mana"],Upgrades:["-5% cost"],Magic:["Raise Dead (Raises Skeleton Warrior for 20s)","Frost Armor (+4 cold armor to friendly unit)","Frost Nova (Deals 90 damage and slows for 5s)"]}},A19H:{en:"Naga",ru:"Наги",f:"Ancients",diff:"Skilled",hk:"E",by:null,rw:null,tr:{en:"Strong race, proficient in ancient arcane arts and magic neutralization. Yet it struggles to establish foothold on surface world. Unit supply is limited and buildings lack solid foundations.",ru:"Сильная раса, мастера древней тайной магии и её подавления. Но им трудно закрепиться на суше: юнитов мало, а постройки не слишком прочные."},sec:{Units:["+2 armor","+15% buy cooldown"],Buildings:["+1 armor"],Upgrades:["+3Lv Unit Armor"],Magic:["Abolish Magic (Dispels buffs from units)","Mana Burn (Burns 100 mana to 1 units)","Water Splash (Deals 125 damage in line)"]}},A19I:{en:"Gnoll",ru:"Гноллы",f:"Neutral",diff:"Beginner",hk:"R",by:"Artimenius1307",rw:null,tr:{en:"A very primitive and brutal race, Gnolls thrive in causing as much havoc as possible, while avoiding the big fight. Due to the lack of intelligence among Gnolls, their magic is rather weak, however they compensate for it with their physical power.",ru:"Примитивная и жестокая раса. Гноллы обожают сеять хаос, избегая большого сражения. Магия у них слабая, зато физической силы с избытком."},sec:{Units:["+10% attack rate","-30% buy cooldown"],Buildings:["+20% damage","-5% cost"],Upgrades:["+3Lv Melee Weapons"],Magic:["Fear (Reduces unit's damage by 25%)","Golem Summon (Summons 1 Mud Golem for 30s)","Electroshock (Deals 150 damage in 200 AoE)"]}},A19J:{en:"Admiralty of Kul'Tiras",ru:"Адмиралтейство Кул-Тираса",f:"Alliance",diff:"Advanced",hk:"R",by:"Snupi",rw:null,tr:{en:"Kul'Tiras is deeply connected with the sea, so even in ground battles they rely on their knowledge of sea power. Admiralty is akin to a wave, the more power they gain against their foes, the higher they will rise",ru:"Кул-Тирас тесно связан с морем и даже на суше полагается на морскую мощь. Адмиралтейство как волна: чем больше силы набирает против врагов, тем выше поднимается."},sec:{Units:["+2 armor"],Buildings:["Improved main building Auras"],Upgrades:["-5% cost","+1 start Amulet of Vitality level"],Magic:["Tidal Weight (Slows enemy unit by 15%)","Water Bomb (Deals 150 dmg to a unit after 5s)","Tidal Burst (Deals 150 damage in 200 AoE)"]}},A19K:{en:"Murloc",ru:"Мурлоки",f:"Ancients",diff:"Advanced",hk:"R",by:"Crow",rw:null,tr:{en:"Murlocs are a very ancient race of Azeroth which evolved to survive in Azeroth's dangerous aquatic environment.Ancient murlocs lived in the ocean's depths and therefore were never known to the world's early land-dwelling races. Though they are not very strong individually, they compensate it with their huge numbers and powerful sea sorcery",ru:"Древнейшая раса Азерота, приспособившаяся к опасным водам. Поодиночке мурлоки слабы, но берут огромной численностью и мощной морской магией."},sec:{Units:["+5% damage","-30% buy cooldown","-3 hp regeneration"],Buildings:["+10% attack rate"],Upgrades:["+10% research speed"],Magic:["Water Shackles (Slows enemy unit by 15%)","Rage (+15% attack rate for 60s)","Tidal Wave (Deals 100 damage in line)"]}},A19L:{en:"Venthyr",ru:"Вентиры",f:"Chaos",diff:"Skilled",hk:"A",by:null,rw:null,tr:{en:"Venhtyr from Revendreth are one of the four covenants in Shadowlands. They feast upon the souls of prideful and vain in their gothic kingdom of wealth and suffering. The race is hard to understand at first, while being rather weak at the start of the game. With the help of researches, slaves and cheap defensive abilities perform efficiently at withstanding enemy's offensives. Become more powerful in the late game once they have access to more slaves, souls and blood to satiate their thirst. Main bulk of units is small in numbers but great in strength.",ru:"Вентиры из Ревендрета — один из четырёх ковенантов Тёмных Земель. В начале слабы и сложны в освоении, но благодаря исследованиям, рабам и дешёвым защитным способностям хорошо держат натиск. В поздней игре, получив больше рабов, душ и крови, становятся очень сильны. Юнитов немного, но каждый силён."},sec:{Units:["+10% life steal (affects organic units only)","-10% attack rate"],Buildings:["+0.5 HP/sec regeneration"],Upgrades:["+2Lv Building Armors","-10% research speed"],Magic:["False Life (Resurrects 1 friendly unit for 20s)  (doesn't affect Venthyr Warrior and Acolyte)","Fire Rain (Deals 100 damage in AoE)","Anima Infusion (dispels upgrades penalty from 1 Venthyr Warrior)  (transforms Acolyte into Blood Knight)"]}}};var Qr={A190:{en:"Pandaren",ru:"Пандарены",f:"Neutral",diff:"Advanced",hk:"Q",by:null,rw:null,tr:{en:"Strength in beer. All around strong race on all stages of the game. The more pandarens drink, the stronger they get.",ru:"Сила в пиве. Крепкая раса на любой стадии игры: чем больше пандарены пьют, тем сильнее становятся."},sec:{Units:["All units except Artillery Units have a 5% chance to deal 1.75x damage","Drunkmaster(Upgrades Abilities)"],Buildings:["+10% attack rate"],Upgrades:["+1Lv Bamboo Stick","+1Lv Elemental Mix","+1Lv Pandarian Armor"],Magic:["Healing Wave (Heals 60 HP for 2 units)","Blessed Lands (Random buff to an ally)","Nature Blast (Deals 150 damage in 200 AoE)"]}},A191:{en:"Arakkoa",ru:"Араккоа",f:"Neutral",diff:"Expert",hk:"W",by:"Ksay",rw:null,tr:{en:"Arakkoa are humanoid avians ready to defend their territory no matter what. Few have remained faithful to the light, most have harnessed the darkness and use it on the battlefield. While their initital weakness is a big flaw, it is compensated with strong magic and tough units in the late game",ru:"Птицелюди, готовые защищать свою землю любой ценой. Немногие остались верны Свету, большинство обратили тьму в оружие. Слабое начало компенсируется сильной магией и стойкими юнитами в поздней игре."},sec:{Units:["-10% HP","+5% evasion","+2 MP regeneration"],Buildings:["-5% HP for Barracks","Barracks have mana shield, instead of Repair"],Upgrades:["+1Lv Magic"],Magic:["Concussion (Gives enemy 25% chance to miss)","Slow Poison (Deals 12 damage/sec for 15 seconds)","Shadow Strike (Deals 125 damage in 200 AoE)","Final Sacrifice (Kills an enemy non-mechanical unit, gives 0.5 mana to main building)"]}},A192:{en:"Draconid",ru:"Драконоиды",f:"Neutral",diff:"Advanced",hk:"E",by:"Ksay",rw:"Yoba",tr:{en:"Draconid are mortals empowered by the dragons they serve. This faction is great in the early game but due to the lack of magic, it starts to lose heavily later on. Strong heroes that constantly increase their power are the key to dominating the map.",ru:"Смертные, наделённые силой драконов, которым служат. Отлично играют в начале, но из-за нехватки магии сильно сдают позже. Ключ к победе — сильные герои, которые постоянно растут в силе."},sec:{Units:["+5% attack rate"],Buildings:["+20% damage","-5% cost","-12.5% mana"],Upgrades:["-1Lv Magic","+10% research speed"],Magic:["Fire Bolt (Stuns the target for 3 seconds)","Reinforcements (Summons Lizardman Warrior for 20 seconds)"]}},A193:{en:"Rogue",ru:"Разбойники",f:"Alliance",diff:"Advanced",hk:"E",by:null,rw:null,tr:{en:"Cheap and abundant units with significant battle experience. Trained to fight without any honour and show no mercy. But there is a limit what skill can do and the lack of high quality gear has its toll.",ru:"Дешёвые и многочисленные бойцы с серьёзным боевым опытом. Сражаются без чести и пощады, но умение не заменит хорошего снаряжения — и это сказывается."},sec:{Units:["-30% buy cost","-2 armor"],Buildings:["+100 attack range"],Upgrades:["+3Lv Unit Damage"],Magic:["Curse (Gives 1 enemy 25% chance to miss)","Rage (+15% attack rate for 60s)","Shockwave (Deals 125 dmg in a line)"]}},A194:{en:"Vulpera",ru:"Вульпера",f:"Horde",diff:"Advanced",hk:"E",by:"Ksay",rw:null,tr:{en:"Vulpera are a race based on pace, if they can overtake opponents in strength and amount of gold, they will become a very serious opponent. Vulpera love to hoard gold and have plenty to spend it on. The troops, although not very strong, have many tricks to gain an advantage, especially defending the base and crushing the sidelines.",ru:"Раса темпа: если обогнать соперников по силе и золоту, вульпера становятся очень опасны. Обожают копить золото, и им есть на что его тратить. Войска не самые сильные, но полны хитростей — особенно в обороне базы и давлении на фланги."},sec:{Units:["+5% damage","+5% evasion"],Buildings:["+10% attack speed"],Upgrades:["+3 Lv Ranged Weapons","Mana Stone's cost and MP given is halved"],Magic:["Living Flames Potion (15 dmg/s for 20s to 1 unit)","Weird Stuff (Random buff to an ally)","Fire Wave (Deals 125 dmg in a line)"]}},A195:{en:"Satyr",ru:"Сатиры",f:"Chaos",diff:"Expert",hk:"Q",by:null,rw:null,tr:{en:"The power of demons has increased their resistance to magic, and the flesh of their enemies will fertilize the cursed forests in which they habit. Their strength is growing every minute, be afraid!",ru:"Демоническая сила дала им сопротивление магии, а плоть врагов удобряет их проклятые леса. Сила сатиров растёт с каждой минутой — бойтесь!"},sec:{Units:["+10% spell resist","-10% hit points"],Buildings:["+5% attack rate","+2 armor","No Repair"],Upgrades:["+3Lv Unit Damage","+1 start Legendary Root System level"],Magic:["Cursed Power (25% to do 1.5x damage)","Void Rain (Deals 100 damage in 200 AoE)","Shadow Word DEATH (Kills an enemy unit)"]}},A196:{en:"Human",ru:"Люди",f:"Alliance",diff:"Beginner",hk:"Q",by:null,rw:null,tr:{en:"Jacks of all trades but masters of none. Very basic and simple, but versatile and adaptive. Good in every situation, foolproof and idiotfriendly. Easy to play and very boring. Recomended for total Noobs.",ru:"Мастера на все руки, но ни в чём не лучшие. Простая и универсальная раса, подходит для любой ситуации, её трудно испортить. Легко играть и немного скучно. Рекомендуется совсем новичкам."},sec:{Units:["+5% attack rate"],Buildings:["+1 armor","+5% attack rate"],Upgrades:["+3Lv Unit Armor"],Magic:["Holy Light (Instantly heals unit for 100 HP)","Blizzard (Deals 100 damage in 200 AoE)","Resurrection (Revives one unit)"]}},A197:{en:"Orc",ru:"Орки",f:"Horde",diff:"Skilled",hk:"Q",by:null,rw:null,tr:{en:"Basic at a first glance, but actually far more tricky to play. Easy to learn, but difficult to master. Very buff and aura dependent race. Augments troop damage output with blind rage and frenzy.",ru:"На первый взгляд простые, но на деле куда хитрее. Легко освоить, трудно стать мастером. Сильно зависят от баффов и аур, усиливают урон войск слепой яростью."},sec:{Units:["+12% damage"],Buildings:["+20% damage"],Upgrades:["+2Lv Building Armor"],Magic:["Bloodlust (+13% attack rate for 60s)","Purge (Slows and removes buffs)","Chain Lightning (Deals 150 damage to 8 units)"]}},A198:{en:"Dwarf",ru:"Дворфы",f:"Alliance",diff:"Nightmare",hk:"W",by:"Balkron",rw:null,tr:{en:"What they lack in magic and spells, Dwarves make it up in their ingenuity. Weak starting units, but powerful late game mechanical contraptions that are resistant to almost all magic effects.",ru:"Недостаток магии дворфы восполняют изобретательностью. Слабые юниты в начале, но мощные механизмы в поздней игре, устойчивые почти ко всей магии."},sec:{Units:["+2 armor","+10% hit points","-10% attack speed"],Buildings:["+10% hit points","Barracks attacks bounce once (35% dmg loss)"],Upgrades:["+2Lv Building Armor"],Magic:["Rune Engraving (casts a random unlocked rune, up to 3 charges)","Rune #1 Heals one organic unit for 90-150 HP","Rune #2 Shield on friendly unit, blocks 90-150 magic damage","Rune #3 +20% AS to friendly unit for 60-120 sec","Rune #4 Deals 30 dmg and stuns 3-5 times in 250 AoE","Rune #5 Summons Spirit with aura for 15 sec","(+3 HP/sec / +20% damage / +15% AS)"]}},A199:{en:"Night Elf",ru:"Ночные эльфы",f:"Ancients",diff:"Skilled",hk:"Q",by:null,rw:null,tr:{en:"Dedicated and specialized units, trained to fulfil their role to the max. Balanced and strong race without apparent weaknesses. Its full potential is impresive but it rises slowly and can be hard to reach.",ru:"Узкоспециализированные юниты, каждый выполняет свою роль на максимум. Сбалансированная и сильная раса без явных слабостей. Полный потенциал впечатляет, но раскрывается медленно."},sec:{Units:["+1.5 HP/sec regeneration"],Buildings:["+0.5 HP/sec regeneration"],Upgrades:["+3Lv Building Damage"],Magic:["Rejuvenation (Heals 125 HP over 5s)","Entangling Roots (Deals 25 dmg/sec for 4s)","Lesser Starfall (Deals 150 damage in 200 AoE)"]}},A19A:{en:"Tauren",ru:"Таурены",f:"Horde",diff:"Advanced",hk:"W",by:null,rw:null,tr:{en:"Slow and steady wins the race! It is not about dealing damage, its about outliving enemy. Damage output rises slowly and peaks in late game. It depends on brute force and so cannot be denied or dispelled.",ru:"Медленно, но верно! Главное не нанести урон, а пережить врага. Урон растёт постепенно и достигает пика в поздней игре. Опирается на грубую силу, которую нельзя развеять."},sec:{Units:["+15% hit points","-10% attack rate"],Buildings:["+20% damage","-5% cost"],Upgrades:["+3Lv Melee Weapons"],Magic:["Spirit Protection (20% physical dmg reduction in 200 AoE)","Impale (Deals 100 dmg and stuns for 1s)","Ancestral Spirit (Revives one unit)"]}},A19B:{en:"Blood Elf",ru:"Кровавые эльфы",f:"Ancients",diff:"Expert",hk:"W",by:null,rw:null,tr:{en:"Glass cannons. Extremely weak starting units. Very fragile even in late game. Heavily relies on special upgrades inside towers. Delivers short outbursts of damage. Strong against buff dependent races.",ru:"Стеклянные пушки. Очень слабые юниты в начале и хрупкие даже в конце. Сильно зависят от особых улучшений в башнях, наносят короткие всплески урона. Сильны против рас, зависящих от баффов."},sec:{Units:["+5% evasion","-20% spell cooldown","-12% damage","-10% hit points"],Buildings:["+12.5% mana"],Upgrades:["+1Lv Magic"],Magic:["Slow (Slows enemy unit by 15%)","Incinerate (Deals 100 damage to unit)","Polymorph (Disables enemy unit for 4s)","Phoenix Spirit (Deals 150 damage in a line)"]}},A19C:{en:"Goblin",ru:"Гоблины",f:"Horde",diff:"Advanced",hk:"R",by:null,rw:null,tr:{en:"Goblins have frail little bodies so they have to relay on their wits and more or less powerful mechanical contraptions. And, of course, explosions. Lots and lots and lots of EXPLOSIONS.",ru:"Хрупкие гоблины полагаются на смекалку и более-менее мощные механизмы. И, конечно, на взрывы. Очень много ВЗРЫВОВ."},sec:{Units:["-30% buy cost"],Buildings:["+10% attack rate"],Upgrades:["+3Lv Ranged Weapons"],Magic:["Concussion (Gives enemy 25% chance to miss)","Rage Potion (+15% attack rate for 60s)","Grenade (Deals 150 damage in 200 AoE)"]}},A19D:{en:"Troll",ru:"Тролли",f:"Horde",diff:"Skilled",hk:"A",by:null,rw:null,tr:{en:"Why so serious? Come and have a smoke with us! Fragile in early game, unpredictable in late game. Debilitates and confuses enemy. You won't win all games, but you will have fun in every single one.",ru:"Чего такой серьёзный? Садись, покурим! Хрупкие в начале, непредсказуемые в конце. Ослабляют и путают врага. Победишь не всегда, но веселье гарантировано."},sec:{Units:["+5% evasion","-5% hit points"],Buildings:["+10% attack rate","+10% hit points"],Upgrades:["+3Lv Ranged Weapons","-5% costs in Main building"],Magic:["Healing Wave (Heals 60 HP for 2 units)","Hex (Reduces target's dmg by -15%, AS by -8%)","Forked Lightning (Deals 200 damage to 6 units)"]}},A19E:{en:"Demon",ru:"Демоны",f:"Chaos",diff:"Beginner",hk:"W",by:null,rw:null,tr:{en:"Extremely powerful with no real weaknesses. Demons reign in their realm virtually unchalanged. Luckily this is not their realm and keeping dimensional portals open for the supplylines is very expensive.",ru:"Чрезвычайно сильны и почти без слабостей. В своём мире демоны правят безраздельно, но это не их мир — держать порталы для снабжения открытыми очень дорого."},sec:{Units:["+12% damage","-5% attack rate","+30% buy cost"],Buildings:["+2 armor"],Upgrades:["+3Lv Building Damage","+10% cost"],Magic:["Death Coil (Instantly heals unit for 125 HP)","Rain of Fel (Deals 100 damage in 200 AoE)","Animate Dead (Raises 1 dead unit for 30s)"]}}};var Xr={u004:{k:"unit",n:"Ghost Spirit",i:87},u009:{k:"unit",n:"Lizardman Warrior",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:758},u00O:{k:"unit",n:"Voidwraith",i:467},u00P:{k:"unit",n:"Voidwalker",i:596},u00Q:{k:"unit",n:"Nether Dragon",i:773},u00R:{k:"bonus",n:"Mannoroth's Pets",d:`Unlocked upgrades:
+1 level of Spiked Skin

Core Hound replaces Fel Stalker
Siege Unit
+4 armor
+550 HP
+25 damage
-1 unit spawn
-10% attack rate
Abilities:
Fel Skin (Passive Skill)
(20% spell damage reduction)
Spell Block (Self Spell)
(Blocks targeted ability every 10 sec)
Upgrades used:
Corrupted Strength
Corrupted Armor
Soul Collapse
Fear Aura
Vile Blood
Soul Harvest
Spiked Skin (x2 effect)

Type: Late Game Push / Unit Power`,i:774},u00S:{k:"unit",n:"Shadow Warrior",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:743},u00T:{k:"unit",n:"Shadow Wizard",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:996},u00U:{k:"unit",n:"Shadow Archer",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:261},u00V:{k:"unit",n:"Shadow Champion",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:888},u00W:{k:"unit",n:"Skeleton Warrior",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:743},u00X:{k:"unit",n:"Skeleton Juggernaut",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:743},u00Y:{k:"unit",n:"Skeleton Warlord",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:743},u00Z:{k:"unit",n:"Foundation",d:`Unlocked upgrades:
+1 level of Proof of Strength

Kodo Beast replaces Wyvern
Air Unit (Melee)
+15% attack rate
+300 HP
+3 armor
Abilities:
Fear Aura (Disable Aura)
(20% damage reduction)
Upgrades used:
Melee Weapons
Arcanite Armor
Crucial Hit
Indomitable Will
Fire Shatter

Type: Unit Power`,i:338},u012:{k:"bonus",n:"Source of Infection",d:`Unlocked upgrades:
+1 level of Legendary Root System

Every enemy killed by your army feeds the Corruption (1 per unit, 10 per Hero, up to 200). Spend it on 4 spells of this building: heal your buildings, raise Spoiled Treants in every lane, curse an area with the reversed aura of your Tree of Life and harvest the souls of wounded enemies.

Spells get stronger with the level of Corrupted Tree of Life

Type: Unique Bonus`,i:887},u013:{k:"unit",n:"Axe Thrower",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:261},u014:{k:"unit",n:"Heavy Archer",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:261},u015:{k:"unit",n:"Archer",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:261},u016:{k:"unit",n:"Skeleton Mage",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:996},u017:{k:"unit",n:"Avatar Skeleton",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:996},u018:{k:"unit",n:"Skeleton Lich",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:996},u019:{k:"unit",n:"Corrupted Ancient Defender",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:943},u01A:{k:"unit",n:"Shadow",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:743},u01C:{k:"unit",n:"Choice",i:605},u020:{k:"unit",n:"Satyr Beastmaster",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:714},u021:{k:"unit",n:"Vile Felhound",i:648},u022:{k:"bonus",n:"Forge",d:`Lets you forge your own Golems

Pick Type, Template, Material, Core and Rune in the Golem Workshop and press Craft (costs the recipe mana; the Forge stops regenerating mana until the golem is released).
Then release the golem from the barrack you choose (Sapphire Core: from every barrack, Amethyst Core: at a point near your units).
Crafting without enough mana makes a defective golem (-40% stats) and all your buildings take 1000 damage.
The Forge stores up to 100 mana and regenerates 0.50 per second (more with the Runic Furnace research).
Only the first two options of every row are open; each Runic Furnace level opens one more.

Type:  Unique Bonus`,i:997},u04Z:{k:"unit",n:"Portal",i:281},u99T:{k:"unit",n:"Corrupted Tree of Life (Lv1)",d:`Units:
+10% spell resist
-10% hit points

Buildings:
+5% attack rate
+2 armor

Upgrades:
+3Lv Unit Damage

Traits: The power of demons has increased their resistance to magic, and the flesh of their enemies will fertilize the cursed forests in which they habit. Their strength is growing every minute, be afraid!

Difficulty: Expert`,i:745},uabo:{k:"unit",n:"Abomination",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:998},uaod:{k:"bonus",n:"Source of Magic",d:`Unlocked upgrades:
+1 level of Soul Harvest

Icreases Citadel and Diabolist mana by 10%. Unlocks upgrades for them inside this building. Reduces cooldowns of defensive Citadel spells by 30%.

Type: Magic Power / Base Defence`,i:80},uarb:{k:"unit",n:"Airship",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:682},uban:{k:"unit",n:"Banshee",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:999},ubsp:{k:"unit",n:"Tol'vir Destroyer",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:676},ucry:{k:"unit",n:"Crypt Fiend",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:1e3},ufro:{k:"unit",n:"Frost Wyrm",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:675},ugar:{k:"unit",n:"Gargoyle",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:1001},ugho:{k:"unit",n:"Ghoul",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:1002},ugol:{k:"bonus",n:"Black Dragon",d:`Unlocked upgrades:
+1 level of Liquid Fire

Black Drake replaces Contraption
Air/Siege Unit (Range)
+40% attack rate
+300 HP
-150 range
Abilities:
Deadly Breath (Damage Spell)
(125 damage in a line)
Resistant Skin (Passive Skill)
(30% spell damage reduction)
Upgrades used:
Nether Portal
Chaos Armor
Demon Blood
Liquid Fire

Type: Late Game Push / Air Power`,i:725},ugrv:{k:"bonus",n:"Legion's Vanguard",d:`Unlocked upgrades:
+1 level of Vile Blood

Reduces spell damage to Felguard, Succubus, Diabolist and Fel Stalker by 20%, increases their hit points by 25 and 2 armor.

Type: Anti Magic / Unit Power`,i:1003},umtw:{k:"unit",n:"Meat Wagon",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:1004},unec:{k:"unit",n:"Necromancer",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:1005},unp1:{k:"bonus",n:"Corrupted Ogre Magi",d:`Unlocked upgrades:
+1 level of Ogre Magic Bonk

Corrupted Ogre Magi replaces Ogre Magi
Support Unit
+300 HP
+200 MP
+3 armor
Abilities:
Spell Steal (Disable Spell)
(steals buffs from enemy units)
Upgrades used:
Fel Magic (use ability)
Chaos Armor
Demon Blood
Ogre Magic Bonk

Type: Unit Power`,i:756},unp2:{k:"bonus",n:"Skull of Gul'dan",d:`Unlocked upgrades:
+1 level of Abyssal Guards

Icreases Keep and Warlock mana by 10%. Unlocks more upgrades inside this building. Reduces cooldowns of defensive Keep spells by 30%.

Type: Magic Power / Base Defence`,i:1006},usap:{k:"bonus",n:"Dark Titan",d:`Sargeras replaces Archimonde

Special Unit (Melee)
Gets special items at Lv18/22/28/34
Role: Pusher
Can learn:
Decimation (Damage Spell)
325-475 damage in a wide line, 6-12s stun, 5-35 DPS for 10s
(1000 range)
(30s cooldown)

Mass Life Drain (Damage Spell)
48-120 DPS to all enemies for 3s, heals by 35% of damage dealt
(900 area of effect)
(45s cooldown)

Burning Blade (Damage Spell)
800-2000 damage and 2s stun to 1 enemy
(8-22% chance to proc on attack with 50% efficiency)
(affects Heroes/Special Unit only)
(45s cooldown)

Dark Deconstruction (Passive Skill)
raises 3-5 dead units on cast of any ability
(900 area of effect)

Titanes Spell Block (Blocks targeted spells)
(25/22/19/17/15/13/12...1 cooldown)
(levels up every 5 hero levels)

Type: Late Game Push`,i:134},ushp:{k:"bonus",n:"Desecrated Souls",d:`Your units have a 5/10/15/20% chance of being reborn into Void after death.
(affects organic units only)

Type: Unit Power / Unique Bonus`,i:80},uzg4:{k:"unit",n:"Unholy Necromancer",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:1005},uzg5:{k:"unit",n:"Blood Master",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:1005},uzg6:{k:"unit",n:"Scholar of Decay",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:1005},x002:{k:"unit",n:"Arakkoa Sanctuary (Lv1)",d:`Units:
-10% HP
+5% evasion
+2 MP regeneration

Buildings:
-5% HP for Barracks
+100 attack range
Barracks have mana shield, instead of Repair

Upgrades:
+1Lv Magic

Traits: Arakkoa are humanoid avians ready to defend their territory no matter what the cost. Few have remained faithful to the light, most have harnessed the darkness and use it for cunning on the battlefield. The initial fighting weakness is compensated for by the fast recovery of buildings due to the mana shield, as well as very strong magic and tough units in the late game.

Difficulty: Expert
Created: by Ksay`,i:1007},x003:{k:"unit",n:"Arakkoa Sanctuary (Lv3)",d:`Gives:
Can train Special Unit
+5000 Arakkoa Sanctuary hit points
+200 Arakkoa Sanctuary mana
+4 Arakkoa Sanctuary armor`,i:960},x007:{k:"unit",n:"Shadow",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:743},x008:{k:"unit",n:"Pandarian Sanctuary (Lv1)",i:959},x009:{k:"unit",n:"Pandarian Sanctuary (Lv3)",d:`Gives:
Can train Heroes
+5000 Pandarian Sanctuary hit points
+200 Pandarian Sanctuary mana
+4 Pandarian Sanctuary armor`,i:959},x00a:{k:"unit",n:"Green Dragon",i:596},x00b:{k:"unit",n:"Yellow Dragon",i:596},x00c:{k:"unit",n:"Storm Elemental",i:596},x00d:{k:"unit",n:"Giant Skeleton",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:743},x00e:{k:"unit",n:"Archdruid",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:790},x00f:{k:"unit",n:"Grave Totem",d:"Curses enemies around it: -20% movement speed, -15% attack speed, -4 armor, +10% damage taken.",i:1008},x00g:{k:"unit",n:"Scorpion",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:579},x00h:{k:"unit",n:"Dwarf Mercenary",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:694},x00i:{k:"unit",n:"Airship",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:897},x00j:{k:"unit",n:"Fire Dragon",i:725},x00k:{k:"unit",n:"Ice Dragon",i:725},x00l:{k:"unit",n:"Storm Dragon",i:725},x00m:{k:"unit",n:"Voidwraith",i:467},x00n:{k:"unit",n:"Voidwalker",i:596},x00o:{k:"unit",n:"Nether Dragon",i:773},x00p:{k:"unit",n:"Void Monstrosity",i:657},x00q:{k:"unit",n:"Fort (Lv3)",d:`Gives:
Can train Special Unit
+5000 Fort hit points
+200 Fort mana
+4 Fort armor`,i:958},x00s:{k:"unit",n:"Talon Lord",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:660},x00t:{k:"unit",n:"Highborn Scout",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:711},x00u:{k:"unit",n:"Exalted Oracles",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:712},x00v:{k:"unit",n:"Royal Guard",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:709},x00w:{k:"unit",n:"Veilweaver",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:710},x00x:{k:"unit",n:"Initiate",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:1009},x00y:{k:"unit",n:"Ravenguard",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:1010},x00z:{k:"unit",n:"Scout",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:1011},"x00{":{k:"unit",n:"Oracle",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:1012},"x00}":{k:"unit",n:"Black Gryphon",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:612},"x00~":{k:"unit",n:"Dark Spirit",i:596},"x01!":{k:"unit",n:"Guild War Banner",d:"Gives nearby allies the 3 castle auras.",i:1013},x010:{k:"bonus",n:"Lavablood Hurler",d:`Unlocked upgrades:
+1 level of Dragon Hide

Lavablood Hurler replaces Draconid Champion
Siege Unit
+200 range
-150 HP
Abilities:
Ricochet (Passive Skill)
(attacks bounce to 1 extra enemy unit)
(50% damage loss per bounce)
Upgrades used:
Draconid Blade
Draconid Scale
Devour
Dragon Scale Shield
Dragon Hide
Dragon's Blood

Type: Mid Game Push / Unit Power`,i:1014},x011:{k:"unit",n:"Lavablood Hurler",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:1014},x012:{k:"bonus",n:"Sashj'tar Brute",d:`Unlocked upgrades:
+1 level of Hardened Scales

Sashj'tar Brute replaces Sea Turtle
Siege Unit (Melee)
+60% attack rate
+1200 HP
+3 armor
Abilities:
Jump Slam (Damage Spell)
(150 damage, 3 sec stun)
Upgrades used:
Razorspine Blades
Razorspine Scales
Hardened Scales
Adaptation

Type: Late Game Push`,i:1015},x013:{k:"unit",n:"Sashj'tar Brute",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:1015},x014:{k:"unit",n:"Basic Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},x015:{k:"unit",n:"Small Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},x016:{k:"unit",n:"Large Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},x017:{k:"unit",n:"Medium Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},x018:{k:"unit",n:"Colossal Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},x019:{k:"unit",n:"Small Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},x01a:{k:"unit",n:"Basic Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},x01b:{k:"unit",n:"Medium Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},x01c:{k:"unit",n:"Large Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},x01d:{k:"unit",n:"Colossal Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},x01e:{k:"unit",n:"Golem",d:`Summoned Unit (Melee)
Strong Vs Ground Units
Weak Vs Air, Heroes

Summoned by: Inferno, Abyssal Guards

Empowered by Abyssal Guards:
Lv2: Chaotic Attack - 225 AoE splash
Lv3: +300 HP, +15% attack speed
Lv4: 60% spell resist, 25% to block an attack`,i:997},x01f:{k:"unit",n:"Golem",d:`Summoned Unit (Melee)
Strong Vs Ground Units
Weak Vs Air, Heroes

Summoned by: Inferno, Abyssal Guards

Empowered by Abyssal Guards:
Lv2: Chaotic Attack - 225 AoE splash
Lv3: +300 HP, +15% attack speed
Lv4: 60% spell resist, 25% to block an attack`,i:997},x01g:{k:"unit",n:"Golem",d:`Summoned Unit (Melee)
Strong Vs Ground Units
Weak Vs Air, Heroes

Summoned by: Inferno, Abyssal Guards

Empowered by Abyssal Guards:
Lv2: Chaotic Attack - 225 AoE splash
Lv3: +300 HP, +15% attack speed
Lv4: 60% spell resist, 25% to block an attack`,i:997},x01h:{k:"unit",n:"Golem",d:`Summoned Unit (Melee)
Strong Vs Ground Units
Weak Vs Air, Heroes

Summoned by: Inferno, Abyssal Guards

Empowered by Abyssal Guards:
Lv2: Chaotic Attack - 225 AoE splash
Lv3: +300 HP, +15% attack speed
Lv4: 60% spell resist, 25% to block an attack`,i:997},x01i:{k:"unit",n:"Golem",d:`Summoned Unit (Melee)
Strong Vs Ground Units
Weak Vs Air, Heroes

Summoned by: Inferno, Abyssal Guards

Empowered by Abyssal Guards:
Lv2: Chaotic Attack - 225 AoE splash
Lv3: +300 HP, +15% attack speed
Lv4: 60% spell resist, 25% to block an attack`,i:997},x01j:{k:"unit",n:"Golem",d:`Summoned Unit (Melee)
Strong Vs Ground Units
Weak Vs Air, Heroes

Summoned by: Inferno, Abyssal Guards

Empowered by Abyssal Guards:
Lv2: Chaotic Attack - 225 AoE splash
Lv3: +300 HP, +15% attack speed
Lv4: 60% spell resist, 25% to block an attack`,i:997},x01k:{k:"unit",n:"Keshi",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:713},x01l:{k:"unit",n:"Kobold Recruit",d:"Summoned by The Call.",i:394},x01m:{k:"unit",n:"Kobold Warrior",d:"Summoned by The Call.",i:394},x01n:{k:"unit",n:"Kobold Sergeant",d:"Summoned by The Call.",i:394},x01o:{k:"unit",n:"Kobold Mage",d:"Summoned by The Call.",i:1016},x01p:{k:"unit",n:"Kobold Veteran",d:"Summoned by The Call.",i:1017},x01q:{k:"unit",n:"Kobold Brute",d:"Summoned by The Call.",i:394},x01r:{k:"unit",n:"Gurg",d:"Strong, but fast. Summoned by King Togwaggle.",i:394},x01s:{k:"unit",n:"Murg",d:"Fast, but strong. Summoned by King Togwaggle.",i:394},x01t:{k:"unit",n:"Polo",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:1018},x01u:{k:"unit",n:"Jinto",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:715},x01v:{k:"unit",n:"Orc Spearthrower",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:735},x01w:{k:"unit",n:"Fire Panda",i:942},x01x:{k:"unit",n:"Earth Panda",i:1019},x01y:{k:"unit",n:"Wind Panda",i:1020},x01z:{k:"unit",n:"Shui",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:1021},"x01{":{k:"unit",n:"Brewmaster",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:1019},"x01|":{k:"unit",n:"Firework Team",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:1022},"x01}":{k:"unit",n:"Sinjo",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:637},"x01~":{k:"unit",n:"Catapult",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:719},"x02!":{k:"unit",n:"Pegasus Rider",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:1023},x020:{k:"unit",n:"Mortar",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:1024},x021:{k:"unit",n:"Satyr-assasin",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:732},x022:{k:"unit",n:"Satyr Leader",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:724},x023:{k:"unit",n:"Plague Treant",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:495},x024:{k:"unit",n:"Illusionist",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:936},x026:{k:"unit",n:"Obscure Dragon",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:667},x027:{k:"unit",n:"Spoiled Treant",i:263},x028:{k:"unit",n:"Risen Treant",i:263},x029:{k:"unit",n:"Pandarian Hall (Lv1)",i:1025},x02a:{k:"unit",n:"Pandarian Hall (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:1025},x02b:{k:"unit",n:"Pandarian Hall (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:1025},x02c:{k:"unit",n:"Pandarian Hall (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:1025},x02d:{k:"unit",n:"Elemental Shrine",i:1026},x02e:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},x02f:{k:"unit",n:"Arakkoa Tower",i:1027},x02g:{k:"unit",n:"Flames Totem",i:294},x02h:{k:"unit",n:"Flames Totem",i:294},x02i:{k:"unit",n:"Flames Totem",i:294},x02j:{k:"unit",n:"Flames Totem",i:294},x02k:{k:"unit",n:"Flames Totem",i:294},x02l:{k:"unit",n:"Flames Totem",i:294},x02m:{k:"unit",n:"Flames Totem",i:294},x02n:{k:"unit",n:"Shadow",i:596},x02o:{k:"unit",n:"Dark Spirit",i:596},x02p:{k:"unit",n:"Percy",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:743},x02q:{k:"unit",n:"Arakkoa Hall (Lv1)",i:1028},x02r:{k:"unit",n:"Arakkoa Hall (Lv2)",d:`Gives:
Can train Heroes
+575 hit points
+250 mana points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:1028},x02s:{k:"unit",n:"Arakkoa Hall (Lv3)",d:`Gives:
Can train Special Unit
+575 hit points
+250 mana points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:1028},x02t:{k:"unit",n:"Arakkoa Hall (Lv4)",d:`Gives:
+575 hit points
+250 mana points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:1028},x02u:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},x02v:{k:"unit",n:"Voron",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:1029},x02w:{k:"unit",n:"Featherstrike",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:1030},x02x:{k:"unit",n:"Mercenary Camp (Lv1)",i:1031},x02y:{k:"unit",n:"Mercenary Camp (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:1031},x02z:{k:"unit",n:"Mercenary Camp (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:1031},"x02{":{k:"unit",n:"Mercenary Camp (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:1031},"x02|":{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},"x02}":{k:"unit",n:"Mortar Tower",i:918},"x02~":{k:"unit",n:"Dark Spirit",i:596},x030:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},x031:{k:"unit",n:"Soul Stealer",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:1032},x032:{k:"unit",n:"Trickster",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:1033},x033:{k:"unit",n:"Defiler",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:1034},x034:{k:"unit",n:"Knight Of Nightmares",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:1035},x035:{k:"unit",n:"Corrupted Ancient Defender",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:943},x036:{k:"unit",n:"Void",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:777},x037:{k:"unit",n:"Void",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:779},x038:{k:"unit",n:"Nightmare Dragon",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:1036},x039:{k:"unit",n:"Drone",d:"A kamikaze drone launched by Helga; explodes on contact for 150-300 damage.",i:696},x03a:{k:"unit",n:"Pivoyar, the Beer Praiser",d:`Summoned Unit
Blesses your organic units with 25 Beer effects when he arrives
(-15 HP/sec, every Beer heals him for 20)`,i:133},x03b:{k:"unit",n:"Pivopolk, the Beer Bringer",d:`Summoned Unit
Blesses your organic units and Heroes with 30 Beer effects when he arrives
(-20 HP/sec, every Beer heals him for 20)`,i:133},x03d:{k:"unit",n:"King Golem",d:`Summoned Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:509},x03g:{k:"unit",n:"The Fortress of Brainstorming (Lv1)",d:`Units:
+4 armor for mechanical unit

Buildings:
+10% hit points

Upgrades:
-5% research speed

Magic:
Helper Bots (Summons 1 random bot for 30s)
Reinforcing Modules (Add random module for mechanical unit)
Reconstruction (Revives one mechanical unit)

Traits: Gnomes are unsurpassed masters in creating mechanisms. Their mechanical troops are incredibly strong, though small in number. And gnomes can use their incredible inventions for their own protection.

Difficulty: Advanced
Created: by ArhiMEN and Crow`,i:970},x03j:{k:"unit",n:"Build Cannon Turret",i:968},x03k:{k:"unit",n:"Teleporter (Lv1)",i:969},x03l:{k:"unit",n:"Teleporter (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:969},x03m:{k:"unit",n:"Teleporter (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:969},x03n:{k:"unit",n:"Teleporter (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:969},x03o:{k:"unit",n:"Scientist",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:964},x03v:{k:"unit",n:"Altar of Fangs",d:`Increases Grand Hall and Battle Priest mana by 10%. Unlocks upgrades for them inside this building. Reduces cooldowns of defensive Grand Hall spells by 30%

Type: Magic Power / Base Defence`,i:279},x03w:{k:"unit",n:"Spirit Of Corruption",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:890}};var eo={o014:{k:"unit",n:"Arrow Tower",i:919},o015:{k:"unit",n:"Cannon Turret",i:920},o016:{k:"unit",n:"Burrow",i:921},o017:{k:"unit",n:"Chaos Tower",i:922},o018:{k:"unit",n:"Ziggurat",i:923},o019:{k:"unit",n:"Ancient Protector",i:875},o01A:{k:"unit",n:"Tidal Guardian",i:924},o01B:{k:"unit",n:"Arcane Tower",i:925},o01C:{k:"unit",n:"Foundation",d:`Unlocked upgrades:
+1 level of Proof of Strength

Kodo Beast replaces Wyvern
Air Unit (Melee)
+15% attack rate
+300 HP
+3 armor
Abilities:
Fear Aura (Disable Aura)
(20% damage reduction)
Upgrades used:
Melee Weapons
Arcanite Armor
Crucial Hit
Indomitable Will
Fire Shatter

Type: Unit Power`,i:338},o01D:{k:"unit",n:"Battle Standard",i:281},o01E:{k:"unit",n:"Battle Standard",i:281},o01F:{k:"unit",n:"Battle Standard",i:281},o01G:{k:"unit",n:"Sentry Gun I",i:926},o01H:{k:"unit",n:"Sentry Gun II",i:926},o01I:{k:"unit",n:"Sentry Gun III",i:926},o01J:{k:"unit",n:"Sentry Gun IV",i:926},o01K:{k:"unit",n:"Sentry Gun V",i:926},o01L:{k:"unit",n:"Foundation",d:`Unlocked upgrades:
+1 level of Proof of Strength

Kodo Beast replaces Wyvern
Air Unit (Melee)
+15% attack rate
+300 HP
+3 armor
Abilities:
Fear Aura (Disable Aura)
(20% damage reduction)
Upgrades used:
Melee Weapons
Arcanite Armor
Crucial Hit
Indomitable Will
Fire Shatter

Type: Unit Power`,i:338},o01M:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},o01N:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},o01O:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},o01P:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},o01Q:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},o01R:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},o01S:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},o01T:{k:"unit",n:"Ghost Spirit",i:87},o01U:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},o01V:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},o01W:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},o01X:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},o01Z:{k:"unit",n:"Sentry Gun I",i:926},o020:{k:"unit",n:"Sentry Gun II",i:926},o021:{k:"unit",n:"Sentry Gun III",i:926},o022:{k:"unit",n:"Sentry Gun IV",i:926},o023:{k:"unit",n:"Sentry Gun V",i:926},o024:{k:"unit",n:"Sentry Gun VI",i:926},o025:{k:"unit",n:"Sentry Gun VII",i:926},o026:{k:"unit",n:"Sentry Gun VI",i:926},o027:{k:"unit",n:"Sentry Gun VII",i:926},o028:{k:"unit",n:"Battle Standard",i:281},o029:{k:"unit",n:"Battle Standard",i:281},o02B:{k:"unit",n:"Scrap Mine",i:781},o02C:{k:"unit",n:"Fort (Lv1)",d:`Units:
-30% buy cost
-2 armor

Buildings:
+100 attack range

Upgrades:
+3Lv Unit Damage

Traits: Cheap and abundant units with significant battle experience. Trained to fight without any honour and show no mercy. But there is a limit what skill can do and the lack of high quality gear has its toll.

Difficulty: Advanced`,i:37},o02D:{k:"unit",n:"Sentry Gun I",i:926},o02E:{k:"bonus",n:"Totemic Catapult",d:`Unlocked upgrades:
+1 level of Impaling Force

Totemic Catapult replaces Slingshot
Siege Unit (Range)
+55% attack rate
+800 HP
Abilities:
Cracked Stones (Orb Effect)
(20 damage/sec for 10 sec)
(35% to splash in 175 AoE)
(does not affect Special unit)
Grim Omen (Damage Spell)
(deals 750 damage to Hero unit)
Upgrades used:
Ranged Weapons
Arcanite Armor
Impaling Force

Type: Late Game Push / Unit Power`,i:927},o02F:{k:"unit",n:"Dragon Keep (Lv1)",d:`Units:
+5% attack rate

Buildings:
+20% damage
-5% cost
-12.5% mana

Upgrades:
-1Lv Magic (Blue Aspect unlocks Lv3)
+10% research speed

Aspects: after the start choose the Blue (magic), Black (heroes) or Green (army) Aspect: it decides the Special Unit and the unique Tower upgrade

Traits: Drakonid are mortals empowered by the dragons they serve. This faction is great in the early game but due to the lack of magic, it starts to lose heavily later on. Strong heroes that constantly increase their power are the key to dominating the map.

Difficulty: Advanced
Created: by Ksay
Reworked: by Yoba`,i:36},o02G:{k:"unit",n:"Dragon Keep (Lv2)",d:`Gives:
Can train Heroes
+5000 Dragon Keep hit points
+200 Dragon Keep mana
+4 Dragon Keep armor`,i:928},o02H:{k:"unit",n:"Dragon Keep (Lv3)",d:`Gives:
Can train Special Unit
+5000 Dragon Keep hit points
+200 Dragon Keep mana
+4 Dragon Keep armor`,i:929},o02I:{k:"unit",n:"Draconid Warrior",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:930},o02J:{k:"unit",n:"Draconid Archer",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:931},o02K:{k:"unit",n:"Draconid Mage",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:932},o02L:{k:"unit",n:"Draconid Champion",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:737},o02M:{k:"unit",n:"Black Drake",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:725},o02N:{k:"unit",n:"Black Dragon",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:933},o02O:{k:"unit",n:"Draconid Tower",i:934},o02P:{k:"unit",n:"Barracks (Lv1)",i:935},o02Q:{k:"unit",n:"Barracks (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:935},o02R:{k:"unit",n:"Barracks (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:935},o02S:{k:"unit",n:"Barracks (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:935},o02T:{k:"unit",n:"Dragon Banner",i:281},o02U:{k:"unit",n:"Dragon Infernal",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:639},o02V:{k:"bonus",n:"Illusion Master",d:`Unlocked upgrades:
+1 level of Battle Rage
+1 level of Lust for Power

Illusionist replaces Trickster
Ranged Unit
+20% attack rate
+75 HP
Abilities:
Haze (Disable Spell)
(gives enemy 15% chance to miss)
(affects organic units only)
Master Of Illusions (Passive Skill)
(summons 1 illusion)
Upgrades used:
Curse Blade
Corrupted Armor
Cursed Blood

Type: Unit Power`,i:936},o02W:{k:"unit",n:"Drakeadon",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:749},o02Z:{k:"unit",n:"Ranger",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:937},o030:{k:"unit",n:"Vulpera Сhemist",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:938},o031:{k:"unit",n:"Hyena Rider",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:939},o032:{k:"unit",n:"Vulture",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:940},o033:{k:"unit",n:"Fire Tail",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:941},o034:{k:"unit",n:"Rider",i:684},o035:{k:"unit",n:"Serpent",i:942},o03A:{k:"unit",n:"Divine Golem",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:644},o03C:{k:"unit",n:"Corrupted Ancient Protector",i:943},o03E:{k:"unit",n:"Dark Spirit",i:596},o03F:{k:"unit",n:"Veteran Ogre Magi",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:843},o03G:{k:"unit",n:"Ogre Magi",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:944},o03H:{k:"unit",n:"Black Drake",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:725},o03I:{k:"unit",n:"Fighter",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:945},o03J:{k:"unit",n:"Poacher",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:946},o03K:{k:"unit",n:"Shaman",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:947},o03L:{k:"unit",n:"Hog Rider",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:948},o03M:{k:"unit",n:"Hawk Rider",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:949},o03N:{k:"unit",n:"Stonecrusher",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:950},o03O:{k:"unit",n:"Savage Tower",i:951},o03P:{k:"unit",n:"Mud Golem",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:952},o03Q:{k:"unit",n:"Earth Elemental",i:952},o03R:{k:"unit",n:"Troll Hexer",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:894},o03S:{k:"unit",n:"Blackpaw Warrior",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:763},o03T:{k:"unit",n:"Palemane Ranger",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:764},o03U:{k:"unit",n:"Treasure Hunter",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:765},o03V:{k:"unit",n:"Riverpaw Veteran",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:482},o03W:{k:"unit",n:"Redridge Shaman",d:`Support Unit
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:767},o03X:{k:"unit",n:"Dire Gnoll",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:768},o03Y:{k:"unit",n:"Scavenger",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:953},o03Z:{k:"unit",n:"Defias's Catapult",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:769},o04A:{k:"unit",n:"Totemic Catapult",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:927},o04B:{k:"bonus",n:"Guff Runetotem",d:`Guff replaces Bovan

Hero Unit (Ranged)
-10% buy cooldown
Gets special items at Lv4/8/14/20
Role: Nuker

Can learn:
Volcano (Damage Spell)
225-375 damage in an area
(30 second cooldown)

Endurance Aura (Support Aura)
8-14% attack, move speed bonus

Impale (Orb Effect)
15-27% for 150 damage in line
(stuns for 1.5 sec)
(half duration on Heroes)

Nature's Wrath (Damage Spell)
225-375 damage in 3 lines
(750-900 wave distance)
(100 second cooldown)

Type: Hero Power`,i:180},o04D:{k:"unit",n:"Troll Manticore",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:746},o04E:{k:"unit",n:"Abomination",i:952},o04F:{k:"unit",n:"Pig Farm",d:`Unlocked upgrades:
+1 level of Proof of Strength

Kodo Beast replaces Wyvern
Air Unit (Melee)
+15% attack rate
+300 HP
+3 armor
Abilities:
Fear Aura (Disable Aura)
(20% damage reduction)
Upgrades used:
Melee Weapons
Arcanite Armor
Crucial Hit
Indomitable Will
Fire Shatter

Type: Unit Power`,i:954},o04G:{k:"unit",n:"Obsidian Dragon",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:752},o04H:{k:"bonus",n:"Gul'dan",d:`Gul'dan replaces Gorr

Hero Unit (Ranged)
-10% buy cooldown
Gets special items at Lv4/8/14/20
Role: Nuker

Can learn:
Fel Wave (Damage Spell)
100-250 damage in an line
(500-800 wave distance)
(15 second cooldown)

Horror (Disable Spell)
disorientates units for 2-4 sec
(45 second cooldown)

Fel Rain (Damage Spell)
150-450 damage in area
(45 second cooldown)

Rain of Chaos (Summoning Spell)
summons 1 Infernals for 60s

Type: Hero Power`,i:181},o04I:{k:"unit",n:"Shadow Ward",i:781},o04J:{k:"unit",n:"Walking Barracks",d:`Unlocked upgrades:
+1 level of Proof of Strength

Kodo Beast replaces Wyvern
Air Unit (Melee)
+15% attack rate
+300 HP
+3 armor
Abilities:
Fear Aura (Disable Aura)
(20% damage reduction)
Upgrades used:
Melee Weapons
Arcanite Armor
Crucial Hit
Indomitable Will
Fire Shatter

Type: Unit Power`,i:955},o04K:{k:"unit",n:"Scout Tower",d:`Unlocked upgrades:
+1 level of Proof of Strength

Kodo Beast replaces Wyvern
Air Unit (Melee)
+15% attack rate
+300 HP
+3 armor
Abilities:
Fear Aura (Disable Aura)
(20% damage reduction)
Upgrades used:
Melee Weapons
Arcanite Armor
Crucial Hit
Indomitable Will
Fire Shatter

Type: Unit Power`,i:956},o04L:{k:"unit",n:"Fountain",d:`Unlocked upgrades:
+1 level of Proof of Strength

Kodo Beast replaces Wyvern
Air Unit (Melee)
+15% attack rate
+300 HP
+3 armor
Abilities:
Fear Aura (Disable Aura)
(20% damage reduction)
Upgrades used:
Melee Weapons
Arcanite Armor
Crucial Hit
Indomitable Will
Fire Shatter

Type: Unit Power`,i:338},o04M:{k:"unit",n:"Murloc Tower",i:957},o04N:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},o04P:{k:"unit",n:"Fort (Lv2)",d:`Gives:
Can train Heroes
+5000 Fort hit points
+200 Fort mana
+4 Fort armor`,i:958},o04Q:{k:"unit",n:"Pandarian Sanctuary (Lv2)",d:`Gives:
Can train Heroes
+5000 Pandarian Sanctuary hit points
+200 Pandarian Sanctuary mana
+4 Pandarian Sanctuary armor`,i:959},o04R:{k:"unit",n:"Arakkoa Sanctuary (Lv2)",d:`Gives:
Can train Heroes
+5000 Arakkoa Sanctuary hit points
+200 Arakkoa Sanctuary mana
+4 Arakkoa Sanctuary armor`,i:960},o04S:{k:"unit",n:"Arcane Golem",i:639},o04T:{k:"bonus",n:"Dalaran's Assistance",d:`Unlocked upgrades:
+1 level of Call to Arms

Mages of Dalaran hold many secrets of arcane arts, some of which are very powerful to use in the conflict

Type: Unique Bonus`,i:961},o04V:{k:"unit",n:"Dark Spirit",i:596},o04W:{k:"bonus",n:"Deep Dark Fantasy",d:`Mustakrakish replaces Neptulon

Special Unit (Melee)
Gets special items at Lv4/8/14/20

Role: Can learn:
Deep Call (Summoning Spell)
summons 2-8 Crabs, Hydras, Gybka's
(90 second cooldown)

Greater Eruption (Damage Spell)
250-400 damage, 3-9s stun
(45 second cooldown)

Water Spit (Damage Spell)
325-475 damage
(450-600 area of effect)
(45 second cooldown)

Ancient Vitality (Passive Skill)
12-30% chance to block attack

Type: Late Game Push`,i:147},o04X:{k:"bonus",n:"Raven Queen",d:`Anzu replaces Apex

Special Unit (Melee)
Gets special items at Lv4/8/14/20

Role: Can learn:
Paralyzing Screech (Damage Spell)
250-400 damage, 3-9s stun
(300-600 area of effect)
(45 second cooldown)

God's Blood (Passive Skill)
10-40 HP/s regeneration bonus

Anzu Followers (Summoning Spell)
Summons 3-6 Primal Arakkoa for 30-60 seconds
(60-90 second cooldown)

Take Flight (Damage Spell)
deals 80-140 dmg to enemies over 10s
(700 area of effect)
(90 second cooldown)
Type: Late Game Push`,i:182},o050:{k:"unit",n:"Footman",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:962},o051:{k:"unit",n:"Rifleman",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:963},o052:{k:"unit",n:"Sorcerer",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:964},o053:{k:"unit",n:"Guardsman",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:965},o054:{k:"unit",n:"Flibuster",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:966},o055:{k:"unit",n:"Cannoneer Team",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:967},o056:{k:"unit",n:"Cannon Turret",i:968},o057:{k:"unit",n:"Barracks (Lv1)",i:969},o058:{k:"unit",n:"Barracks (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:969},o059:{k:"unit",n:"Barracks (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:969},o05A:{k:"unit",n:"Barracks (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:969},o05B:{k:"unit",n:"Castle (Lv1)",d:`Units:
+2 armor

Buildings:
Improved main building Auras

Upgrades:
-5% cost
+1 start Amulet of Vitality level

Magic:
Tidal Weight (Slows enemy unit by 15%)
Water Bomb (Deals 200 dmg to a unit after 5s)
Tidal Burst (Deals 150 damage in 200 AoE)

Traits: Kul'Tiras is deeply connected with the sea, so even in ground battles they rely on their knowledge of sea power. Admiralty is akin to a wave, the more power they gain against their foes, the higher they will rise

Difficulty: Advanced
Created: by Snupi`,i:970},o05C:{k:"unit",n:"Castle (Lv2)",d:`Gives:
Can train Heroes
+5000 Castle hit points
+200 Castle mana
+4 Castle armor`,i:971},o05D:{k:"unit",n:"Castle (Lv3)",d:`Gives:
Can train Special Unit
+5000 Castle hit points
+200 Castle mana
+4 Castle armor`,i:972},o05E:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},o05F:{k:"bonus",n:"Trained Knights",d:`Unlocked upgrades:
+1 level of Reinforced Blade

Knight replaces Guardsman
Siege Unit
+150 HP
+3 armor
Abilities:
Swift Strikes (Passive Skill)
(15% chance to attack twice)
Upgrades used:
Kultiras Sword
Marine Armor
Heavy Armor
Mighty Swing

Type: Mid Game Push / Unit Power`,i:973},o05G:{k:"unit",n:"Knight",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:973},o05H:{k:"bonus",n:"Veteran Rifleman",d:`Unlocked upgrades:
+1 level of Piercing Cartridge

Veteran Rifleman replaces Rifleman
Range Unit
+10 damage
+75 HP
Abilities:
Bleed (Orb Effect)
(25% for 10 dmg/s, -4 armor for 6s)
(does not affect Special unit)
Upgrades used:
Gunpowder
Marine Armor
Piercing Cartridge
Healing Hand

Type: Unit Power`,i:974},o05I:{k:"unit",n:"Veteran Rifleman",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:974},o05J:{k:"bonus",n:"Royal Guards",d:`Unlocked upgrades:
+1 level of Steel Linings

Royal Guards replaces Footman
Melee Unit
+10% attack rate
+125 HP
Abilities:
Incredible Agility (Passive Skill)
(10% to dodge an attack)
Mighty Strike (Passive Skill)
(every 8th attack deals 50 extra dmg)
(does not affect Special unit)
Upgrades used:
Kultiras Sword
Marine Armor
Heavy Armor
Healing Hand
Prediction

Type: Early Push / Unit Power`,i:975},o05K:{k:"unit",n:"Royal Guards",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:975},o05L:{k:"bonus",n:"Water Power",d:`Unlocked upgrades:
+1 level of Heavy Armor
+1 level of Healing Hand

Reduces spell damage to Footman and Guardsman by 25% and increases HP by 50 and armor by 2

Type: Anti Magic Damage / Unit Power`,i:976},o05M:{k:"bonus",n:"Air Support",d:`Unlocked upgrades:
+1 level of Amulet of Vitality

Spawn 1 Airship every 2 wave
Abilities:
Cargo Compartment (Support Aura)
(Amulet of Vitality restores +1 charge in 500 AoE)
Start Kit (Support Spell)
(+2 charges to units in 500 AoE)
(can be used only once)
(works even if Innate Skill is not researched yet)
Upgrades used:
Gunpowder
Marine Armor

Type: Unit Power`,i:977},o05O:{k:"bonus",n:"Dwarven Mechanisms",d:`Unlocked upgrades:
+1 level of Experimental Rounds

Ground Machine replaces Cannoneer Team
Siege Unit (Range)
+55% attack rate
+200 HP
Abilities:
Driver Cleric (Summoning Spell)
(resurrects 1 friendly units)
(90 seconds cooldown)
Holy Aura (Support Aura)
(+3 HP/sec bonus regeneration)
Upgrades used:
Gunpowder
Marine Armor
Experimental Rounds

Type:  Late Game Push / Unit Power`,i:978},o05P:{k:"unit",n:"Ground Machine",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:978},o05Q:{k:"bonus",n:"Ironforge Mercenaries",d:`Unlocked upgrades:
+1 level of Stunning Powder

Dwarf Mercenary replaces Flibuster
Air Unit
-200 HP
Abilities:
Large Caliber (Damage Spell)
(400 damage to Air unit)
Imported Weapons (Passive Skill)
(Stunning Powder is 100% more effective)
Upgrades used:
Gunpowder
Marine Armor
Stunning Powder
Heavy Armor

Type:  Air Power / Anti Air`,i:694},o05S:{k:"bonus",n:"Fleet Medics",d:`Unlocked upgrades:
+1 level of Power Stone
(+1 start level)

Fleet Medics replaces Sorcerer
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Water Missile (Passive Skill)
(deals 40 dmg to 1/2/3/4 targets)
(50% chance upon casting any ability)
Dispel Magic (Disable Spell)
(dispels buffs in 175 AoE)
(restores 10/20/30/40 mana)
Upgrades used:
Sea Magic (Upgrades Abilities)
Marine Armor
Power Stone
Healing Hand

Type: Unit Power`,i:979},o05T:{k:"unit",n:"Fleet Medics",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:979},o05U:{k:"bonus",n:"Source of Magic",d:`Increases Castle and Sorcerer mana by 10%. Unlocks upgrades for them inside this building. Reduces cooldowns of defensive Castle spells by 30%.

Type: Magic Power / Base Defence`,i:279},o05V:{k:"bonus",n:"Anduin",d:`Hero Unit (Melee)
-10% buy cooldown
Gets special items at Lv4/8/14/20
Role: Hybrid (Tank/Support)

Can learn:
Holy Light (Healing Spell)
200-500 HP to 3 units
(25 second cooldown)

Heavy Shield (Passive Skill)
16-40% to block an attack
(8-20% if attacked by Special Unit)

To me Guards! (Sumonning Spell)
summons 3 King's Guards for 30-60 sec
(60-30 second cooldown)

Stand as One! (Support Spell)
40-100 HP/sec, 6-12 bonus armor to units for 10s
(Anduin gets +20 armor during this)
(900 area of effect)
(60 second cooldown)

Type: Hero Power`,i:179},o05W:{k:"unit",n:"BUUBY Trep",i:781},o05X:{k:"unit",n:"Royal Capitan",i:772},o05Y:{k:"bonus",n:"Expeditions",d:`The world still holds many dangers, which can be either worth the risk, or be our doom

Type: Unique Bonus`,i:704},o1zg:{k:"unit",n:"Troll Turtle",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:668},oalt:{k:"bonus",n:"Orc Warlock",d:`Unlocked upgrades:
+1 level of Seasoned Troops

Warlock replaces Shaman
Spellcaster
+2 MP/sec
+25 HP
+100 MP
Abilities:
Feral Spirit (Summoning Spell)
(summons Wolf Spirit for 15/20/25/30 sec)
Concussion (Disable Spell)
(Gives enemy 25% chance to miss)
(affects organic units only)
(affects non-Hero units only)
Upgrades used:
Shamanism (Upgrades Abilities)
Arcanite Armor
Lightning Bolt
Feral Instincts
Seasoned Troops

Type: Unit Power`,i:747},obar:{k:"bonus",n:"Frostwolf Elites",d:`Unlocked upgrades:
+1 level of Feral Instincts
+1 level of Taste for Blood

Reduces spell damage to Grunt, Scout, Shaman and Raider by 20% and increases their hit points by 50.

Type: Anti Magic / Unit Power`,i:281},obea:{k:"bonus",n:"Horde Warmachine",d:`Unlocked upgrades:
+1 level of Flaming Attack

Horde Warmachine replaces Catapult
Siege Unit (Range)
+20% attack rate
+800 HP
Abilities:
Firing Position (Self Spell)
(+40% bonus attack rate for 30 seconds)
Powerful Fire (Orb Effect)
(20% chance for 125 damage in 250 AoE)
(40% when in Firing Position)
Upgrades used:
Ranged Weapons
Arcanite Armor
Flaming Attack

Type: Late Game Push / Unit Power`,i:736},ocat:{k:"unit",n:"Demolisher",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:769},ocbw:{k:"bonus",n:"Veteran Headhunter",d:`Unlocked upgrades:
+1 level of Shredder Spears

Veteran Headhunter replaces Headhunter
Ranged Unit
+20% attack rate
+75 HP
Abilities:
Bleed (Disable Spell)
(25% to reduce speed by 25%)
(does not affect Special unit)
Weak Spot (Passive Skill)
(20% to do 3x damage)
Upgrades used:
Arcanite Blades
Arcanite Armor
Troll Regeneration
Shredder Spears
Berserk

Type: Minor Anti Hero / Unit Power`,i:856},odkt:{k:"unit",n:"Elder Shaman",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:824},odoc:{k:"unit",n:"Witch Doctor",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:980},oeye:{k:"unit",n:"Battle Standard",i:281},ofor:{k:"bonus",n:"Source of Magic",d:`Unlocked upgrades:
+1 level of Kodo Celebrities

Icreases Chief's Hall and Spirit Medium mana by 10%. Unlocks upgrades for them inside this building. Reduces cooldowns of defensive Chief's Hall spells by 30%.

Type: Magic Power / Base Defence`,i:80},ofrt:{k:"bonus",n:"Orc Warlord",d:`Voltrak replaces Rexxar

Hero Unit (Melee)
-10% buy cooldown
Gets special items at Lv4/8/14/20

Role: Hybrid (Tank/Fighter)

Can learn:
Deafening Roar (Damage Spell)
175-325 damage, 10-22% slow
(250-400 area of effect)
(30 second cooldown)

Inner Vitality (Self Spell)
500-2000 HP over 10s, 10-22 bonus HP/s for 15-33s
(45 second cooldown)

Shield Slam (Passive Skill)
18-30% for 1.3-1.9s stun

Heavy Shield (Passive Skill)
16-40% to block an attack
(8-20% if attacked by Special Unit)

Type: Hero Power`,i:572},ogre:{k:"bonus",n:"Kodo Beast",d:`Unlocked upgrades:
+1 level of Proof of Strength

Kodo Beast replaces Wyvern
Air Unit (Melee)
+15% attack rate
+300 HP
+3 armor
Abilities:
Fear Aura (Disable Aura)
(20% damage reduction)
Upgrades used:
Melee Weapons
Arcanite Armor
Crucial Hit
Indomitable Will
Fire Shatter

Type: Unit Power`,i:981},ogrk:{k:"unit",n:"Skullsplinter",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:982},ogru:{k:"unit",n:"Grunt",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:983},ohun:{k:"unit",n:"Headhunter",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:984},okod:{k:"unit",n:"Horde Warmachine",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:736},onzg:{k:"unit",n:"Beastrider",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:884},oosc:{k:"unit",n:"Kodo Beast",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:981},orai:{k:"unit",n:"Raider",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:985},oshm:{k:"unit",n:"Shaman",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:986},oshy:{k:"bonus",n:"Bwonsamdi, Loa of Death",d:`Bwonsamdi replaces Zul'Jin

Special Unit (Ranged)
Gets special items at Lv4/8/14/20
Special Unit (Ranged)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Spirit Volley (Damage Spell)
325-475 damage to 4 targets
(each volley bounces 4 times)
(35 second cooldown)

Shadow Projection (Summoning Spell)
creates 12-32 Shadow Clones of enemy units
(540 area of effect, organic units only)
(4-10 sec duration, 20 second cooldown)

Loa's Judgement (Passive Skill)
every 40-22 sec dispels debuffs from allies
also dispels buffs from enemies
(400-700 area of effect)
(400-1000 dmg to summons)

Soul Bound (Disable Spell)
drains 30-100 HP/s for 15 sec
steals 2 random stats
(8-14% AS, damage, armor or 15-45 HP regen)
(affects Heroes and Special units only)
(45 second cooldown)`,i:116},osp2:{k:"unit",n:"Healing Ward",i:733},ospm:{k:"unit",n:"Spirit Walker",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:282},ospw:{k:"unit",n:"Spirit Medium",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:987},ostr:{k:"bonus",n:"Spirit Wyvern",d:`Unlocked upgrades:
+1 level of Fire Shatter

Spirit Wyvern replaces Wyvern
Air Unit
+200 HP
Abilities:
Spell Drain (Passive Skill)
(restores 45 HP per cast nearby)
Astral Touch(Passive Skill)
(25% to deal 50 damage)
(affects non-Hero units only)
Upgrades used:
Ranged Weapons
Arcanite Armor
Fire Shatter

Type: Air Power`,i:988},osw1:{k:"unit",n:"Veteran Raider",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:822},osw2:{k:"unit",n:"Frost Wolf",i:989},oswy:{k:"unit",n:"Spirit Wyvern",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:988},otau:{k:"unit",n:"Champion",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:990},otbr:{k:"unit",n:"Batrider",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:991},otrb:{k:"bonus",n:"Biggest Baddest Voodoo",d:`Every 60 seconds summons random positive or negative aura that affects all units on the map.

Type: Trolling / Unique Bonus`,i:992},otto:{k:"bonus",n:"Fade Walkers",d:`Unlocked upgrades:
+1 level of Earth's Shield

Spirit Walker replaces Medium
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Earthquakes (Damage Spell)
(40/60/80/100 dmg in 125 AoE, -20% speed for 3s)
Nature's Wrath (Damage Spell)
(300-450 damage to Air unit)
Upgrades used:
Spiritism (Upgrades Abilities)
Arcanite Armor
Spirit Realm
Earth's Shield

Type: Unit Power`,i:282},ovln:{k:"bonus",n:"High Priest",d:`Unlocked upgrades:
+1 level of Mind Control

High Priest replaces Witch Doctor
Spellcaster
+20% attack rate
+50 HP
+75 MP
Abilities:
Magic Shield (Support Spell)
(absorbs spell damage)
(75/125/175/225 dmg)
Battle Trance (Cast Spell)
(25% chance to give 18% attack rate for 90 sec)
(does not affect Special unit)
Upgrades used:
Voodoo (Upgrades Abilities)
Arcanite Armor
Troll Regeneration
Mind Control

Type: Anti Magic`,i:869},owar:{k:"unit",n:"Berserker",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:846},ownr:{k:"unit",n:"Wyvern",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:993},owyv:{k:"unit",n:"Wind Rider",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:994},pivo:{k:"unit",n:"Pivoslav the Beer Elemental",d:`Summoned Unit
Appears when a dwarf drinks 10 Mugs of Beer
Every beer he gets also affects own units around him (500 AoE, not Heroes)
(+25 HP, +2 armor per Iron Armor level)`,i:133},seg0:{k:"unit",n:"Sentry Gun I",i:926},u001:{k:"unit",n:"Voodoo Spirit",i:995},u002:{k:"unit",n:"Ghost Spirit",i:87},u003:{k:"unit",n:"Voodoo Spirit",i:995}};var no={ndh0:{k:"bonus",n:"Recycling Factory",d:`Repurposes your destoryed mechanical units, allowing you to use them again in different ways

Type: Unit Utility / Unique Bonus`,i:445},ndh1:{k:"bonus",n:"Master Blaster",d:`Unlocked upgrades:
+1 level of Inspiration Aura
+1 level of Scrap Salvage

Scrap Bot replaces Blaster
Siege Unit
+3 armor
+150 HP
Abilities:
Metal Harvester (Passive Skill)
(restores 25/50/75/100/125 HP on kill)
Upgrades used:
Scrap Salvage  (Upgrades Abilities)
Mylee Wypons
Leather Armor
Inspiration Aura
Spere Parts

Type: Mid Game Push / Unit Power`,i:836},ndmu:{k:"unit",n:"Zombie",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:669},ndqn:{k:"unit",n:"Succubus",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:837},ndqt:{k:"unit",n:"Vile Succubus",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:838},ndrb:{k:"bonus",n:"Dark Troll Berserker",d:`Unlocked upgrades:
+1 level of Berserk

Berserker replaces Skullsplinter
Melee Unit
+10% attack rate
+125 HP
Abilities:
Battle Trance (Passive Skill)
(+200% attack rate for 6 sec)
Lightning Reflexes (Passive Skill)
(evasion increased by 10%)
Upgrades used:
Arcanite Blades
Arcanite Armor
Troll Regeneration
Berserk

Type: Early Push / Unit Power`,i:839},ndrg:{k:"unit",n:"Goblin Laboratory",i:840},ndrk:{k:"unit",n:"Workshop",i:841},ndro:{k:"unit",n:"Sacrificial Altar",i:634},ndrr:{k:"unit",n:"Marketplace",i:444},ndrz:{k:"unit",n:"Fountain of Mana",i:279},ndtr:{k:"unit",n:"Tech Geek",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:689},nef0:{k:"bonus",n:"Item Merchant",d:`Your heroes will receive a random item for hero kill by them or your units and every 4 level. Items can combine into many combinations. You can sell random items to free up inventory slots.

Type: Hero Power / Economy Boost`,i:842},nef2:{k:"bonus",n:"Veteran Ogre Magi",d:`Unlocked upgrades:
+1 level of Demon Blood

Veteran Ogre Magi replaces Ogre Magi
Support Unit
+100 HP
+50 range
+10 damage
Abilities:
Devour Magic (Disable Spell)
(dispels buffs in 150 AoE)
(restores 50 HP per buff)
Cry of Annihilation (Support/Disable Spell)
(+13% damage in 600 AoE for 20 sec)
(-13% damage for enemies)
Upgrades used:
Fel Magic
Chaos Armor
Demon Blood
Ogre Magic Bonk

Type: Unit Power`,i:843},nef3:{k:"bonus",n:"Kil'jaeden the Deceiver",d:`Kil'jaeden replaces Mannoroth

Special Unit (Ranged)
Gets special items at Lv4/8/14/20
Role: Pusher

Can learn:
Armageddon (Damage Spell)
250-500 damage
(700 area of effect)
(45 second cooldown)

Soul Destruction (Disable Spell)
disarms enemies, 10-30 dmg/s for 6-8s
silences enemy Heroes
(700 area of effect)
(has half duration on Heroes)
(doesn't affect Special unit)
(28-34 second cooldown)

Chaos Rift (Summoning Spell)
summons a Fel reinforcement wave every 15s
(60-90 second cooldown)

Fel Corruption (Self Spell)
-6 to -14 armor on attack
(2x fel missiles, 150 dmg each, every 2s)
(10s buff, 30s cooldown)

Type: Late Game Push`,i:154},nef4:{k:"bonus",n:"Big Game Hunters",d:`Unlocked upgrades:
+1 level of Burning Arrows

Fel Orc Spearthrower replaces Crossbowman
Ranged Unit
+20% attack rate
+6 damage
+75 HP
Abilities:
Fel Shot (Damage Spell)
(400 damage to Air unit)
Critical Strike (Passive Skill)
(15% to deal 2.5x damage)
Upgrades used:
Chaos Weapons
Chaos Armor
Burning Arrows
Demon Blood
Power from Pain
Type: Unit Power`,i:721},nef5:{k:"bonus",n:"Fel Cultist",d:`Unlocked upgrades:
+1 level of Fel Mark

Fel Cultist replaces Warlock
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Magic Bullet (Passive Skill)
(15/20/25/30% for 15/30/45/60 damage)
Necrotic Ritual (Summoning Spell)
(resurrects 1 unit for 10/15/20/25 sec)
Upgrades used:
Fel Magic (Upgrades Abilities)
Chaos Armor
Fel Mark
Demon Blood

Type:  Unit Power`,i:844},nef6:{k:"bonus",n:"Fel Hound Rider",d:`Unlocked upgrades:
+1 level of Chaotic Attack
+1 level of Power from Pain

Fel Hound Rider replaces Raider
Siege Unit
+3 armor
+150 HP
+15% attack rate
-8 damage
Abilities:
Spell Resistance (Passive Skill)
(30% spell damage reduction)
Glory Kill (Passive Skill)
(restores 75 HP on kill)
Upgrades used:
Chaos Weapons
Chaos Armor
Demon Blood
Chaotic Attack

Type: Mid Game Push / Unit Power`,i:845},nefm:{k:"bonus",n:"Bombardier",d:`Unlocked upgrades:
+1 level of Flamable Stuff

Bombardier replaces Alchemist
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Fire Grenade (Damage Spell)
(3/6/9/12 dmg for 10 sec in 200 AoE)
(Un)stable Bot (Summoning Spell)
(summons 1 Goblin Bot for 25 sec)
(deals 20/30/40/50 dmg in 200 AoE on death)
Upgrades used:
Alchemy (Upgrades Abilities)
Leather Armor
Flamable Stuff

Type: Unit Power`,i:744},negm:{k:"bonus",n:"Battle Trance",d:`Unlocked upgrades:
+1 level of Fel Blades

Berserker replaces Slasher
Melee Unit
+10% attack rate
+125 HP
Abilities:
Berserk (Self Spell)
(+20% attack rate for 15 sec)
Crucial Hit (Pasive Skill)
(10% for 2x dmg and 0.6s stun)
(affects organic units only)
(affects non-Hero units only)
Upgrades used:
Chaos Weapons
Chaos Armor
Demon Blood
Fel Blades

Type: Early Push / Unit Power`,i:846},nelb:{k:"unit",n:"Lesser Water Elemental",i:775},nele:{k:"unit",n:"Water Elemental",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:775},nemi:{k:"unit",n:"Mage",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:847},nenf:{k:"unit",n:"Enforcer",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:848},nerd:{k:"unit",n:"Man'ari Diabolist",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:849},ners:{k:"unit",n:"Eredar Warlock",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:850},nerw:{k:"unit",n:"Eredar Witch",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:851},nfel:{k:"unit",n:"Fel Stalker",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:809},nfgl:{k:"unit",n:"Flesh Giant",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:677},nfh0:{k:"unit",n:"Workshop",d:`Unlocked upgrades:
+1 level of Repair Bots

Your chosen barracks will permanently spawn two Flame Tanks with each spawn wave.
Flame Tank is a short range unit. It has Burning attack ability which sets buildings on fire dealing 20 damage per sec for 15 seconds. It can use Composite Armor and Repair Bots upgrades.
(can capture neutral buildings)

Type: Early Push / Revenge on Friend`,i:852},nfod:{k:"unit",n:"Purple Makura",i:305},nfoh:{k:"unit",n:"War Mill",i:853},nfot:{k:"unit",n:"Faceless Terror",d:`Air Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:854},nfrl:{k:"unit",n:"Brawler",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:855},nft1:{k:"bonus",n:"Earth Elemental",d:`Rock replaces Sparky

Special Unit (Melee)
Gets special items at Lv4/8/14/20
Role: Pusher

Can learn:
Earth Shield (Self Spell)
10-16 bonus armor
(15 second cooldown)

Craggy Skin (Passive Skill)
40-70 dmg to melee attacker

Pulverize (Passive Skill)
15-27% for 140-260 area damage

Great Impale (Damage Spell)
250-400 damage, 3-9s stun
(45 second cooldown)

Type: Late Game Push`,i:188},nftb:{k:"unit",n:"Veteran Headhunter",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:856},nftr:{k:"unit",n:"Sapper",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:857},nftt:{k:"unit",n:"Berserker",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:839},nfv0:{k:"bonus",n:"Imprisoned Neptulon",d:`Icreases Shrine of Azshara and Gorgon mana by 10%. Unlocks more upgrades inside this building. Reduces cooldowns of defensive Shrine spells by 30%.

Type: Magic Power / Base Defence`,i:858},nfv2:{k:"bonus",n:"Arcane Mastery",d:`Unlocked upgrades:
+1 level of Mana Shield

Reduces spell damage to Strider, Archer, Guardian, Sorceress, Bladedancer and Dragonhawk Rider by 20% and increases their hit point regeneration by 1.5 HP/s.

Type: Anti Magic / Unit Power`,i:327},nfv3:{k:"bonus",n:"N'raqi Terror",d:`Unlocked upgrades:
+1 level of Cleaving Attack

Faceless Terror replaces Couatl
Air Unit (Ground/Melee)
+15% attack rate
+300 HP
+3 armor
Abilities:
Nightmare Blast (Disable Spell)
(disorientates for 2s)
Veil Tear (Summoning Spell)
(deals damage to spellcasters)
(1.5x damage per spent MP)
Upgrades used:
Coral Blades
Razorspine Scales
Cleaving Attack
Highborne Blood
Adaptation

Type:  Unit Power`,i:854},nfv4:{k:"bonus",n:"Blood Priest",d:`Unlocked upgrades:
+1 level of Persistent Missiles

Blood Priest replaces Sorceress
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Healing Hand (Passive Skill)
(heals 40/60/80/100/120 HP to 3 units on cast )
Ignite (Damage Spell)
(300/350/400/450/500 dmg)
(to a single Air unit)
Upgrades used:
Blood Magic (Upgrades Abilities)
Silverite Armor
Persistent Missiles

Type: Strong Anti Air / Unit Power`,i:831},ngad:{k:"unit",n:"Forge",i:859},nggr:{k:"unit",n:"Tauren Veteran",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:860},ngir:{k:"unit",n:"Stym Roller",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:861},nglm:{k:"unit",n:"BUUBY Trep",i:781},ngme:{k:"unit",n:"Lumber Mill",i:771},ngna:{k:"unit",n:"Crossbowman",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:862},ngns:{k:"unit",n:"Crossbowman",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:863},ngnw:{k:"unit",n:"Pikeslinger",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:864},ngrk:{k:"unit",n:"Abyssal",d:`Summoned Unit (Melee)
Strong Vs Ground Units
Weak Vs Air, Heroes

Summoned by: Inferno, Abyssal Guards

Empowered by Abyssal Guards:
Lv2: Chaotic Attack - 225 AoE splash
Lv3: +300 HP, +15% attack speed
Lv4: 60% spell resist, 25% to block an attack`,i:565},ngsp:{k:"unit",n:"Demolition Team",i:865},ngwr:{k:"bonus",n:"Devil's Tongue",d:`Unlocked upgrades:
+1 level of Demolition Egspert

Stym Roller replaces Rocket Buggy
Siege Unit (Ranged)
+55% attack rate
+800 HP
Abilities:
Flame Tongue (Damage Spell)
(200 damage in a line)
Repair Bots (Self Spell)
(15 HP/s if not under attack)
Upgrades used:
BOOMpowder
Leather Armor
BOOM Rounds
Spere Parts
KABOOM

Type: Late Game Push / Unit Power`,i:861},nhea:{k:"unit",n:"Water Elemental",i:775},nhef:{k:"unit",n:"Swordsman",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:866},nhew:{k:"unit",n:"Engineer",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:835},nhyc:{k:"unit",n:"Sea Turtle",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:780},nhyh:{k:"unit",n:"Hydra Hatchling",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:834},nhym:{k:"unit",n:"Wizard",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:828},nina:{k:"unit",n:"Juggernaut",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:867},ninc:{k:"unit",n:"Infernal Contraption",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:868},ninf:{k:"unit",n:"Infernal",i:639},nith:{k:"unit",n:"High Priest",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:869},nitt:{k:"unit",n:"Engineer",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:857},nitw:{k:"unit",n:"Wardbearer",i:258},njg1:{k:"unit",n:"Ancient of Lore",i:613},njga:{k:"unit",n:"Ancient of Wind",i:870},njgb:{k:"unit",n:"Ancient of Earth",i:871},njks:{k:"unit",n:"Knight",i:684},nkog:{k:"unit",n:"Ragetotem Skirmisher",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:872},nlld:{k:"unit",n:"Black Knight",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:665},nlv1:{k:"unit",n:"Fire Elemental",i:826},nlv2:{k:"unit",n:"Fire Elemental",i:826},nlv3:{k:"unit",n:"Fire Elemental",i:826},nmed:{k:"unit",n:"Rogue Wizard",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:873},nmer:{k:"bonus",n:"Maximum Offensive",d:`Unlocked upgrades:
+1 level of Advanced Guns

Assault Buggy replaces Steam Tank
Siege Unit
-100 HP
-2 armor
+100 range
+40% attack rate
Abilities:
Homing Missile (Damage Spell)
(deals 200 damage to Air unit)
Dragondust Rounds (Passive Skill)
(20% to deal 30 bonus dmg and stun for 0.6 sec)
Upgrades used:
Gunpowder
Mithril Armor
Missile Launchers
Composite Armor
Advanced Guns
Rocket Barrage
Spare Parts

Type: Mid Game Push / Unit Power`,i:687},nmfs:{k:"unit",n:"Murloc Nightcrawler",i:601},nmoo:{k:"unit",n:"Gem Mine",i:874},nmpe:{k:"unit",n:"Ancient Defender",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:875},nmr0:{k:"bonus",n:"Ragetotem Skirmisher",d:`Unlocked upgrades:
+1 level of Power Throw

Skirmisher replaces Pikeslinger
Ranged Unit
+20% attack rate
+75 HP
Abilities:
Battle Cry (Support Spell)
(+15% damage in 500 AoE for 20 sec)
(does not affect Special unit)
Massive Spear (Damage Spell)
(75 dmg, binds for 10s)
(affects non-Hero units only)
Upgrades used:
Ranged Weapons
Arcanite Armor
Impaling Force
Power Throw

Type: Unit Power`,i:872},nmr2:{k:"unit",n:"Metal Mine",i:874},nmr3:{k:"bonus",n:"Grenadiers",d:`Unlocked upgrades:
+1 level of Flaming Rounds
+1 level of Grenade Belt
(+1 start level)

Grenadier replaces Rifleman
Ranged Unit
-125 range
+12 damage
+100 HP
Abilities:
Grenade Belt (Passive Skill)
(has all 3 grenades on spawn)
Upgrades used:
Gunpowder
Mithril Armor
Shiny Treasure
Grenade Kit
Flaming Rounds (150 AoE, magic damage)

Type: Unit Power`,i:818},nmr4:{k:"bonus",n:"Hidden and Dangerous",d:`Unlocked upgrades:
+1 level of Pointy Rounds

Reduces spell damage to Brawler, Engineer, Sapper, Alchemist and Blaster by 20%. Your units become invisible. Unit Evasion is increased by 5%.

Type: Anti Magic / Unit Power`,i:288},nmr5:{k:"bonus",n:"Advanced Alchemy",d:`Icreases Outpost and Alchemist mana by 10%. Unlocks upgrades for them inside this building. Reduces cooldowns of defensive Outpost spells by 30%.

Type: Magic Power / Base Defence`,i:876},nmr6:{k:"bonus",n:"Malorne, the Wild God",d:`Malorne replaces Cenarius

Gets special items at Lv4/8/14/20

Special Unit (Melee)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Trample (Damage Spell)
325-475 damage, 3-9s stun
charges an enemy Hero within 700 range
(45 second cooldown)

Wild Renewal (Healing Spell)
350-700 HP to 6-12 units over 5s
(affects organic units only)
(20 second cooldown)

Obscuring Mist (Support Spell)
+100% move speed, +10-25% AS, 40-70% evasion
(friendly units only, not Heroes)
(6-10 sec, 800-1500 area of effect)
(40 second cooldown)

Wrath of the Wild God (Self Spell)
+1500-3000 HP, +6-12 armor, +80-200 damage,
100% magic resistance for 20 sec
(90 second cooldown)

Type: Anti Hero / Hero Power`,i:117},nmr7:{k:"bonus",n:"Veteran Footmen",d:`Unlocked upgrades:
+1 level of Defend

Swordsman replaces Footman
Melee Unit
+50 HP
+2 armor
Abilities:
Retaliation (Passive Skill)
(30 melee / 15 ranged damage return)
Upgrades used:
Steel Swords
Steel Armor
Defend
Critical Strike

Type: Early Push / Unit Power`,i:866},nmr9:{k:"bonus",n:"Mother Earth's Power",d:`Unlocked upgrades:
+1 level of Pulverize

Tauren Veteran replaces Champion
Siege Unit
+3 armor
+150 HP
Abilities:
Rock Solid (Passive Skill)
(25% for 15 dmg, 2s stun to the attacker)
(has half duration on Heroes)
(does not affect Special Unit)
(when taking damage)
Gravity Pull (Disable Spell)
(-10% attack, -30% move speed)
(has half duration on Heroes)
(does not affect Special Unit)
Upgrades used:
Melee Weapons
Arcanite Armor
Pulverize
Indomitable Will

Type:  Mid Game Push`,i:860},nmra:{k:"bonus",n:"Sargeras First Chosen",d:`Unlocked upgrades:
+1 level of Death Curse

Eredar Witch replaces Diabolist
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Finger of Death (Damage Spell)
(100/125/150/175 dmg to 1 unit)
Void Rift (Summoning Spell)
(1 unit for 20/25/30/35s)
Upgrades used:
Fel Magic (Upgrades Abilities)
Corrupted Armor
Death Curse

Type: Unit Power`,i:851},nmrb:{k:"bonus",n:"Void Creatures",d:`Unlocked upgrades:
+1 level of Hysteria

Nether Drake replaces Destroyer
Air Unit
+100 HP
+8 damage
+15% attack rate
+75 range
Abilities:
Critical Strike (Passive Skill)
(15% to deal 3x damage)
Veil Tear (Summoning Spell)
(deals damage to spellcasters)
(1x damage per spent MP)
Upgrades used:
Corrupted Strength
Corrupted Armor
Hysteria

Type: Air Power`,i:773},nmrc:{k:"bonus",n:"Reign of Chaos",d:`Unlocked upgrades:
+1 level of Soul Echo

After 180 seconds you can drop Infernals manualy.
(can be upgraded inside this building)

Type: Unit Power / Unique Bonus`,i:877},nmrf:{k:"bonus",n:"Orb of Corruption",d:`Increases Felguard, Diabolist and Fel Stalker attack rate by 7% and allows them to reduce their target's armor by 4/6/8 for 45 seconds.
(upgrades together with Chaos Citadel)
(does not affect Special unit)

Type: Unit Power`,i:878},nmrk:{k:"bonus",n:"Pureblood Kaldorei",d:`Unlocked upgrades:
+1 level of Mighty Blow

Royal Guard replaces Myrmidon
Siege Unit
+3 armor
+150 HP
Abilities:
Spell Resistance (Passive Skill)
(20% spell damage reduction)
Glory of Battle (Passive Skill)
(+1 HP/sec, +2 armor after a kill)
(stacks 4 times)
Upgrades used:
Coral Blades
Razorspine Scales
Cleaving Attack
Hardened Scales
Mighty Blow
Highborne Blood

Type: Mid Game Push / Unit Power`,i:879},nmsn:{k:"unit",n:"Mur'gul Caster",i:785},nmyr:{k:"unit",n:"Siren",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:777},nndk:{k:"unit",n:"Nether Drake",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:773},nnmg:{k:"unit",n:"Rocket Buggy",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:880},nnrg:{k:"unit",n:"Myrmidon",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:778},nnrs:{k:"unit",n:"Royal Guard",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:879},nnsu:{k:"unit",n:"Fury",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:621},nnsw:{k:"unit",n:"Gorgon",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:881},nntr:{k:"unit",n:"Axe Thrower",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:754},nnwr:{k:"unit",n:"Corruptor",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:672},nomg:{k:"unit",n:"Fel Cultist",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:844},npfl:{k:"unit",n:"Fel Ravager",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:882},npfm:{k:"unit",n:"Fel Hound",i:809},npgf:{k:"bonus",n:"Amani Shieldmasta",d:`Kul'ghan replaces Zul'kis

Hero Unit (Melee)
-10% buy cooldown
Gets special items at Lv4/8/14/20
Role: Tank
Can learn:
Regeneration (Self Spell)
500-2000 HP over 10s, 10-22 bonus HP/s for 15-33s
(45 second cooldown)

Spear Spin (Passive Skill)
15% to retaliate 90-150 damage

Thorns Aura (Support Aura)
20-50 damage to melee attacker

Heavy Shield (Passive Skill)
16-40% to block an attack
(8-20% if attacked by Special Unit)

Type: Hero Power`,i:195},npgr:{k:"bonus",n:"Source of Magic",d:`Icreases Fortress and Shaman mana by 10%. Unlocks upgrades for them inside this building. Reduces cooldowns of defensive Fortress spells by 30%.

Type: Magic Power / Base Defence`,i:883},nplb:{k:"unit",n:"Bear Cub",i:884},nplg:{k:"unit",n:"Angry Polar Bear",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:829},nqb3:{k:"unit",n:"Quilbeast",i:885},nrel:{k:"unit",n:"Voidwalker",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:596},nrig:{k:"unit",n:"Brigand",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:663},nrog:{k:"unit",n:"Brigand",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:848},nsel:{k:"unit",n:"Flame of Azzinoth",i:596},nsgg:{k:"unit",n:"Scrap Bot",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:836},nshp:{k:"bonus",n:"The Betrayer's Forces",d:`Illidan

Hero Unit (Melee/Ranged)
-10% buy cooldown
Gets special items at Lv4/8/12/16/20/28
Role: Fighter

Can learn:
Null Field (Disable Spell)
silences for 20-32s
(doesn't affect Special unit)
(also affects buildings)
(60 second cooldown)

Double Blades (Passive Spell)
Chance for double attack 10-70%

Flames of Azzinoth (Summoning Spell)
summons 2 Demons for 60-90s
(60 second cooldown)

Metamorphosis (Self Spell)
600-1800 HP, 25% AS bonus, +50 damage
(lasts 45s, has 100s cooldown)

Type: Hero Power`,i:886},nshr:{k:"unit",n:"Shrine of Misfortune",i:887},nska:{k:"unit",n:"Skeleton Archer",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:261},nskf:{k:"unit",n:"Skeleton Crossbowman",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:261},nskm:{k:"unit",n:"Marksman",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:827},nsko:{k:"unit",n:"Warrior",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:825},nslr:{k:"unit",n:"Fel Hound Rider",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:845},nsnp:{k:"unit",n:"Snap Dragon",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:779},nsog:{k:"unit",n:"Skeleton Axeman",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:888},nspp:{k:"unit",n:"Boar",i:766},nsra:{k:"unit",n:"Alchemist",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:889},nssn:{k:"unit",n:"Lava Spawn",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:826},nsts:{k:"unit",n:"Satyr",i:890},nthr:{k:"unit",n:"Lesser Phoenix",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:891},nttt:{k:"bonus",n:"Widowmaker",d:`Unlocked upgrades:
+1 level of Field Upgrade

Widowmaker replaces Mortar
Siege Unit (Range)
+800 HP
-250 range
Abilities:
Multishot (Orb Effect)
(attacks can hit 3 targets)
Blood and Plunder (Support Spell)
(gives friendly units in 650 AoE random items)
Upgrades used:
Gunpowder
Leather Armor
HE Rounds
Field Upgrade

Type: Late Game Push / Unit Power`,i:652},nvdd:{k:"unit",n:"Epic Voidwraith",i:467},nvde:{k:"unit",n:"Elder Voidwraith",i:467},nvdg:{k:"unit",n:"Greater Voidwraith",i:467},nvdl:{k:"unit",n:"Voidwraith",i:467},nvdw:{k:"unit",n:"Lesser Voidwraith",i:467},nvr0:{k:"bonus",n:"Phoenix Eggs",d:`Unlocked upgrades:
+1 level of Vorpal Missiles

Phoenix replaces Dragonhawk Rider
Air Unit
+200 HP
Abilities:
Spell Block (Self Spell)
(Blocks targeted ability every 5 sec)
Phoenix Feathers (Passive Skill)
(30% to deal 100/125/150/175/200 dmg)
Upgrades used:
Vorpal Missiles (Upgrades Abilities)
Blood Magic
Silverite Armor

Type: Air Power`,i:458},nvr1:{k:"bonus",n:"Phoenix Archer",d:`Unlocked upgrades:
+1 level of Incinerating Arrows

Phoenix Archer replaces Archer
Ranged Unit
+20% attack rate
+75 HP
Abilities:
Heart Strike (Passive Skill)
(15% to deal 2.5x damage)
Elven Archery (Passive Skill)
(15% to attack twice)
Upgrades used:
Silverite Weapons
Silverite Armor
Incinerating Arrows

Type: Unit Power`,i:649},nvr2:{k:"bonus",n:"Orb of Fire",d:`Increases Bladedancer and Strider attack rate by 7% and gives them 20/25/30% to curse an enemy, reducing their armor by 4/6/8 and exploding upon death, dealing 30/40/50 dmg.
(upgrades together with Arcane Sanctum)

Type: Unit Power`,i:892},nwc1:{k:"bonus",n:"Voodoo Experts",d:`Unlocked upgrades:
+1 level of Voodoo Wardbearer

Icreases Stronghold and Witch Doctor mana by 10%. Unlocks more upgrades inside this building. Reduces cooldowns of defensive Stronghold spells by 30%.

Type: Magic Power / Base Defence`,i:893},nwc2:{k:"bonus",n:"Troll Hexer",d:`Unlocked upgrades:
+1 level of Troll Regeneration

Troll Hexer replaces Batrider
Support Unit (Ground/Melee)
+15% attack rate
+300 HP
+3 armor
Abilities:
Sticky Webs (Damage Spell)
(50 dmg, -15% speed in 250 AoE)
Fear Aura (Disable Aura)
(20% dmg reduction in 500 AoE)
(does not affect Special unit)
Upgrades used:
Voodoo
Arcanite Armor
Troll Regeneration
Impenetrable Hide
Mighty Blow

Type: Unit Power`,i:894},nwen:{k:"unit",n:"Void Golem",i:639},nwgs:{k:"unit",n:"Couatl",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:895},nwgt:{k:"unit",n:"Potions Hut",i:896},nwrg:{k:"unit",n:"Blaster",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:836},nws1:{k:"unit",n:"Flying Machine",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:694},nwwg:{k:"unit",n:"Fire Tank",i:852},nyym:{k:"unit",n:"Sorcerer",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:664},nzep:{k:"unit",n:"Zeppelin",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:897},nzom:{k:"unit",n:"Zombie",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:669},o000:{k:"unit",n:"Grand Hall (Lv3)",d:`Gives:
Can train Special Unit
+5500 Grand Hall hit points
+200 Grand Hall mana
+4 Grand Hall armor`,i:898},o001:{k:"unit",n:"Foundation",d:`Unlocked upgrades:
+1 level of Proof of Strength

Kodo Beast replaces Wyvern
Air Unit (Melee)
+15% attack rate
+300 HP
+3 armor
Abilities:
Fear Aura (Disable Aura)
(20% damage reduction)
Upgrades used:
Melee Weapons
Arcanite Armor
Crucial Hit
Indomitable Will
Fire Shatter

Type: Unit Power`,i:338},o002:{k:"unit",n:"Castle (Lv1)",d:`Units:
+5% attack rate

Buildings:
+1 armor
+5% attack rate

Upgrades:
+3Lv Unit Armor

Traits: Jacks of all trades but masters of none. Very basic and simple, but versatile and adaptive. Good in every situation, foolproof and idiotfriendly. Easy to play and very boring. Recomended for total Noobs.

Difficulty: Beginner`,i:899},o003:{k:"unit",n:"Castle (Lv2)",d:`Gives:
Can train Heroes
+5000 Castle hit points
+200 Castle mana
+4 Castle armor`,i:900},o004:{k:"unit",n:"Castle (Lv3)",d:`Gives:
Can train Special Unit
+5000 Castle hit points
+200 Castle mana
+4 Castle armor`,i:900},o005:{k:"unit",n:"Grand Hall (Lv1)",d:`Units:
+10% hit points
+2 armor
-10% attack rate

Buildings:
+2 armor
Barracks' attacks bounce once (35% dmg loss)

Upgrades:
+2Lv Building Armor

Traits: What they lack in magic and spells, Dwarves make it up in their ingenuity. Weak starting units, but powerful late game mechanical contraptions that are resistant to almost all magic effects.

Difficulty: Nightmare
Created: by Balkron`,i:901},o006:{k:"unit",n:"Grand Hall (Lv2)",d:`Gives:
Can train Heroes
+5500 Grand Hall hit points
+200 Grand Hall mana
+4 Grand Hall armor`,i:901},o007:{k:"unit",n:"Outpost (Lv1)",d:`Units:
-30% buy cost
-5% hit points

Buildings:
+10% attack rate

Upgrades:
+3Lv Ranged Weapons

Traits: Goblins have frail little bodies so they have to relay on their wits and more or less powerful mechanical contraptions. And, of course, explosions. Lots and lots and lots of EXPLOSIONS.

Difficulty: Advanced`,i:902},o008:{k:"unit",n:"Outpost (Lv2)",d:`Gives:
Can train Heroes
+5000 Outpost hit points
+200 Outpost mana
+4 Outpost armor`,i:902},o009:{k:"unit",n:"Outpost (Lv3)",d:`Gives:
Can train Special Unit
+5000 Outpost hit points
+200 Outpost mana
+4 Outpost armor`,i:902},o00A:{k:"unit",n:"Chief's Hall (Lv1)",d:`Units:
+15% hit points
-10% attack rate

Buildings:
+20% damage
-5% cost

Upgrades:
+3Lv Melee Weapons

Traits: Slow and steady wins the race! It is not about dealing damage, its about outliving enemy. Damage output rises slowly and peaks in late game. It depends on brute force and so cannot be denied or dispelled.

Difficulty: Advanced`,i:903},o00B:{k:"unit",n:"Fortress (Lv1)",d:`Units:
+12% damage

Buildings:
+20% damage

Upgrades:
+2Lv Building Armor

Traits: Basic at a first glance, but actually far more tricky to play. Easy to learn, but difficult to master. Very buff and aura dependent race. Augments troop damage output with blind rage and frenzy.

Difficulty: Skilled`,i:904},o00C:{k:"unit",n:"Fortress (Lv2)",d:`Gives:
Can train Heroes
+5000 Fortress hit points
+200 Fortress mana
+4 Fortress armor`,i:904},o00D:{k:"unit",n:"Fortress (Lv3)",d:`Gives:
Can train Special Unit
+5000 Fortress hit points
+200 Fortress mana
+4 Fortress armor`,i:904},o00E:{k:"unit",n:"Stronghold (Lv1)",d:`Units:
+5% evasion
-5% hit points

Buildings:
+10% attack rate
+10% hit points

Upgrades:
+3Lv Ranged Weapons

Traits: Why so serious? Come and have a smoke with us! Fragile in early game, unpredictable in late game. Debilitates and confuses enemy. You won't win all games, but you will have fun in every single one.

Difficulty: Skilled`,i:905},o00F:{k:"unit",n:"Stronghold (Lv2)",d:`Gives:
Can train Heroes
+5500 Stronghold hit points
+200 Stronghold mana
+4 Stronghold armor`,i:906},o00G:{k:"unit",n:"Keep (Lv2)",d:`Gives:
Can train Heroes
+5000 Keep hit points
+200 Keep mana
+4 Keep armor`,i:907},o00H:{k:"unit",n:"Chief's Hall (Lv3)",d:`Gives:
Can train Special Unit
+5000 Chief's Hall hit points
+200 Chief's Hall mana
+4 Chief's Hall armor`,i:908},o00I:{k:"unit",n:"Chief's Hall (Lv2)",d:`Gives:
Can train Heroes
+5000 Chief's Hall hit points
+200 Chief's Hall mana
+4 Chief's Hall armor`,i:903},o00J:{k:"unit",n:"Stronghold (Lv3)",d:`Gives:
Can train Special Unit
+5500 Stronghold hit points
+200 Stronghold mana
+4 Stronghold armor`,i:909},o00K:{k:"unit",n:"Necropolis (Lv1)",d:`Units:
-30% buy cost
-30% buy cooldown
-12% damage
-2 armor

Buildings:
+12.5% mana

Upgrades:
-5% cost

Traits: Quantity over quality. With the exception of a few dedicated damage sponges, most units are very weak and depend on high numbers rather than strength. Try to spawn them often.

Difficulty: Expert`,i:910},o00L:{k:"unit",n:"Necropolis (Lv2)",d:`Gives:
Can train Heroes
+5000 Necropolis hit points
+225 Necropolis mana
+4 Necropolis armor`,i:910},o00M:{k:"unit",n:"Necropolis (Lv3)",d:`Gives:
Can train Special Unit
+5000 Necropolis hit points
+225 Necropolis mana
+4 Necropolis armor`,i:910},o00N:{k:"unit",n:"Chaos Citadel (Lv1)",d:`Units:
+12% damage
-5% attack rate
+30% buy cost

Buildings:
+0.5 HP/sec regeneration

Upgrades:
+3Lv Building Damage

Traits: Extremely powerful with no real weaknesses. Demons reign in their realm virtually unchalanged. Luckily this is not their realm and keeping dimensional portals open for the supplylines is very expensive.

Difficulty: Beginer`,i:911},o00O:{k:"unit",n:"Chaos Citadel (Lv2)",d:`Gives:
Can train Heroes
+5000 Citadel hit points
+200 Citadel mana
+4 Citadel armor`,i:911},o00P:{k:"unit",n:"Chaos Citadel (Lv3)",d:`Gives:
Can train Special Unit
+5000 Citadel hit points
+200 Citadel mana
+4 Citadel armor`,i:911},o00Q:{k:"unit",n:"Keep (Lv1)",d:`Units:
+10% attack rate

Buildings:
+100 attack range

Upgrades:
+10% research speed

Traits: Its more about making your enemies weaker than increasing your own strength. Lots of debilitating effects susceptible to buff dispels. Overfocused on offence and thus lacking in defence.

Difficulty: Skilled`,i:907},o00R:{k:"unit",n:"Keep (Lv3)",d:`Gives:
Can train Special Unit
+5000 Keep hit points
+200 Keep mana
+4 Keep armor`,i:907},o00S:{k:"unit",n:"Shrine of Azshara (Lv3)",d:`Gives:
Can train Special Unit
+5000 Shrine of Azshara hit points
+200 Shrine of Azshara mana
+4 Shrine of Azshara armor`,i:912},o00T:{k:"unit",n:"Shrine of Azshara (Lv1)",d:`Units:
+2 armor
+15% buy cooldown

Buildings:
+1 armor

Upgrades:
+3Lv Unit Armor

Traits: Strong race, proficient in ancient arcane arts and magic neutralization. Yet it struggles to establish foothold on surface world. Unit supply is limited and buildings lack solid foundations.

Difficulty: Skilled`,i:913},o00U:{k:"unit",n:"Shrine of Azshara (Lv2)",d:`Gives:
Can train Heroes
+5000 Shrine of Azshara hit points
+200 Shrine of Azshara mana
+4 Shrine of Azshara armor`,i:914},o00V:{k:"unit",n:"Arcane Sanctum (Lv3)",d:`Gives:
Can train Special Unit
+5000 Arcane Sanctum hit points
+225 Arcane Sanctum mana
+4 Arcane Sanctum armor`,i:915},o00W:{k:"unit",n:"Arcane Sanctum (Lv1)",d:`Units:
+5% evasion
-20% spell cooldown
-12% damage
-10% hit points

Buildings:
+12.5% mana

Upgrades:
+1Lv Magic

Traits: Glass cannons. Extremely weak starting units. Very fragile even in late game. Heavily relies on special upgrades inside towers. Delivers short outbursts of damage. Strong against buff dependent races.

Difficulty: Expert`,i:915},o00X:{k:"unit",n:"Arcane Sanctum (Lv2)",d:`Gives:
Can train Heroes
+5000 Arcane Sanctum hit points
+225 Arcane Sanctum mana
+4 Arcane Sanctum armor`,i:915},o00Y:{k:"unit",n:"Foundation",d:`Unlocked upgrades:
+1 level of Proof of Strength

Kodo Beast replaces Wyvern
Air Unit (Melee)
+15% attack rate
+300 HP
+3 armor
Abilities:
Fear Aura (Disable Aura)
(20% damage reduction)
Upgrades used:
Melee Weapons
Arcanite Armor
Crucial Hit
Indomitable Will
Fire Shatter

Type: Unit Power`,i:338},o00Z:{k:"unit",n:"Battle Standard",i:281},o010:{k:"unit",n:"Spear Tower",i:916},o011:{k:"unit",n:"Pike Tower",i:917},o012:{k:"unit",n:"Crossbow Tower",i:917},o013:{k:"unit",n:"Gun Turret",i:918}};var ao={n01B:{k:"unit",n:"CATACLYSM",d:`The cultists discovered an ancient Artifact, planning to research it's potential. They are sure nothing dangerous will happen...

Type: Unique Bonus`,i:734},n01D:{k:"bonus",n:"Orc Spearthrower",d:`Unlocked upgrades:
+1 level of Slow Poison

Orc Spearthrower replaces Scout
Range Unit
+20% attack rate
+50 HP
+4 damage
Abilities:
Acid Bomb (Disable Spell)
(-4 armor in 200 AoE)
(does not affect Special unit)
Land Mine (Summoning Spell)
(100 damage in 200 AoE)
Upgrades used:
Arcanite Tips
Arcanite Armor
Slow Poison
Seasoned Troops

Type: Unit Power`,i:735},n01E:{k:"unit",n:"Horde Warmachine",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:736},n01F:{k:"unit",n:"Dark Spirit",i:596},n01G:{k:"unit",n:"Draconid Champion",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:737},n01J:{k:"unit",n:"Vulpera Sniper",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:738},n01K:{k:"bonus",n:"Vulpera Snipers",d:`Unlocked upgrades:
+1 level of Fast Paws

Fury Snipers replaces Ranger
Ranged Unit
+75 HP
+150 range
Abilities:
Rapidshot (Self Spell)
(+80% AS and -40% armor)
Special Training (Passive Skill)
(10% to deal 2x damage)
(The damage from Tricky upgrade is doubled)
Upgrades used:
Vulper Bow
Vulper Armor
Fast Paws
Tricky (+1 start level)
Spare Potion

Type: Unit Power`,i:738},n01L:{k:"unit",n:"Triceratop",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:646},n01M:{k:"bonus",n:"Source of Magic",d:`Unlocked upgrades:
+1 level of Cunning Plans

Icreases Fury Town and Fury Сhemist mana by 10%. Unlocks upgrades for them inside this building. Reduces cooldowns of defensive Vulpera Town spells by 30%

Type: Magic Power / Base Defence`,i:521},n01N:{k:"unit",n:"Murloc Figther",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:739},n01O:{k:"unit",n:"Caravan",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:740},n01P:{k:"bonus",n:"Vixen Diplomacy",d:`Unlocked upgrades:
+1 level of Careful Investments

Spawns 1 Vulpera Caravan every 2 waves
Melee Unit
Abilities:
Supplies (Passive Skill)
(grants 1 random item to allies every 60 sec)
(upgrades with magic)
A Fair Trade (Economy Boost)
(on death: 30 gold to the killer, 20 gold to you)

(Good Business can be used inside this building)

Type: Early Push / Economy Boost`,i:740},n01Q:{k:"bonus",n:"Altar of Gold",d:`Our scouts have discovered this ancient Altar on one of their missions. It seems it demands some rituals to be completed in order to power up. We are sure if we complete all the rituals, the reward for our efforts will be mighty worth it...

Type:  Unique Bonus / Economy Boost`,i:741},n01R:{k:"unit",n:"Vulpera Tower",i:742},n01S:{k:"unit",n:"Shadow",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:743},n01T:{k:"unit",n:"Sky Hydra",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:609},n01U:{k:"unit",n:"Bombardier",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:744},n01V:{k:"unit",n:"Corrupted Tree of Life (Lv2)",d:`Gives:
Can train Heroes
+5500 Corrupted Tree of Life hit points
+200 Corrupted Tree of Life mana
+4 Corrupted Tree of Life armor`,i:745},n01W:{k:"unit",n:"Corrupted Tree of Life (Lv3)",d:`Gives:
Can train Special Unit
+5500 Corrupted Tree of Life hit points
+200 Corrupted Tree of Life mana
+4 Corrupted Tree of Life armor`,i:745},n01X:{k:"bonus",n:"Tavern Brawl",d:`Increases Zealot, Rifleman and Battle Priest attack rate by 10%.
Organic units get Beer buff on attack.

Abilities:
Mug of Beer (Passive Skill)
10-20% chance to get positive Beer buff, 5% to get Beer debuff
(each effect of Beer modifies 2 random stats)
(+/-2 dmg, +/-2% AS, +/-1 armor, +/-1 HP/sec)
on 10 Beer effects unit gets Pivoslav Blessing
and Pivoslav the Beer Elemental arrives
(Mug of Beer works on him with x2 chance)
(every Beer he gets also hits own non-Hero units
around him)
(every Pivoslav gives 1 mana to the Tavern Brawl)

Pivoslav Blessing
(gives own organic units in 900 AoE 20 random Beer effects;
blessed units can't summon Pivoslav)

(upgrades together with Grand Hall)

Type: Unit Power`,i:420},n01Y:{k:"bonus",n:"Troll Manticore",d:`Unlocked upgrades:
+1 level of Burning Oil

Troll Manticore replaces Batrider
Air Unit
+400 HP
Abilities:
Burning Net  (Damage Spell)
(500 damage, 5 sec stun)
(affects Air units only)
Rider's Gifts (Passive Skill)
(75 damage every 3s)
Upgrades used:
Voodoo
Arcanite Armor
Troll Regeneration
Impenetrable Hide
Burning Oil

Type: Air Power`,i:746},n020:{k:"unit",n:"Demon Worshipper",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:666},n021:{k:"bonus",n:"Arksay",d:`Arksay replaces Jenoth

Hero Unit (Range)
-10% buy cooldown
Gets special items at Lv4/8/14/20
Role: Hybrid (Summoner/Disabler)

Can learn:
A Small Contract (Summoning Spell)
summons 2 Hellhounds for 12-18 seconds
(45 second cooldown)

Dark Portal (Summoning Spell)
summons a random Void every 5s. Lasts 30-60s
(60-90 second cooldown)

Void Grip Aura (Disable Aura)
9-15% attack, move slow
(doesn't affect Special unit)

Siphoning Life (Damage Spell)
drains 1000-7000 HP over 8 seconds
(affects Heroes only)
(90 second cooldown)

Type: Hero Power`,i:169},n022:{k:"unit",n:"Warlock",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:747},n023:{k:"unit",n:"Lesser White Wolf",i:648},n024:{k:"bonus",n:"WAAAAAAAAAAAAAAGH",d:`Embrace the rage, enjoy the chaos! Orcs were born for WAAAR!

Type: Unique Bonus`,i:748},n025:{k:"unit",n:"Leokk",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:743},n026:{k:"bonus",n:"Arcane Guardian",d:`Unlocked upgrades:
+1 level of Blood Sacrifice

Arcane Guardian replaces Glaive Thrower
Siege Unit (Melee/Mechanical)
+125% attack rate
+600 HP
+3 armor
Abilities:
Magical Core (Passive Skill)
(40 damage to target every 0.5 sec)
(affects non-Hero units only)
Arcane Body (Passive Skill)
(60% spell damage reduction)
Upgrades used:
Silverite Weapons
Silverite Armor
Energy Absorption
Mana Shield

Type: Late Game Push / Unit Power`,i:651},n027:{k:"unit",n:"Bandit Mage",d:`Support Unit
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:654},n028:{k:"unit",n:"Turtlerider",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:656},n029:{k:"unit",n:"Worg Riders",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:653},n02A:{k:"unit",n:"Storm Elemental",i:596},n02B:{k:"bonus",n:"Drakeadons",d:`Unlocked upgrades:
+1 level of Dragon's Blood

Drakeadon replaces Black Dragon
Siege Unit (Melee)
Trained every wave from every barracks
+1200 HP
+3 armor
Abilities:
Devour (Damage Spell)
(instantly kills an enemy non-Hero unit)
(20 sec cooldown)
Outer Spikes (Passive Skill)
(returns 100 damage to melee attacker)
Upgrades used:
Draconid Blade
Draconid Scale
Dragon's Blood
Devour (x2 effect)

Type: Late Game Push / Unit Power`,i:749},n02C:{k:"bonus",n:"Nefarian",d:`Nefarian replaces Ashmaw

Hero Unit (Melee)
Gets special items at Lv4/8/14/20
Role: Pusher

Can learn:
Fire Breath (Damage Spell)
325-475 damage in a line
(750-900 wave distance)
(45 second cooldown)

Flight (Damage Spell)
deals 400-700 dmg in 300 AoE
(deals 250-400 in 500, and 150-300 in 700)
(45 seconds cooldown)

Beast's Strength (Passive Skill)
50% chance to blocks 20-50 damage

Draconic Slash (Passive Skill)
15-27% to attack twice
(also deals 70-130 dmg in 350 AoE)

Type: Hero Power / Unique Bonus`,i:570},n02D:{k:"unit",n:"Crusader",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:750},n02E:{k:"bonus",n:"Poisoned Blades",d:`Increases Enforcer and Marauder attack rate by 5% and allows them to poison their target dealing 4/8/12 damage per second.
(affects organic units only)
(upgrades together with Fort)

Type: Magic Damage`,i:341},n02F:{k:"bonus",n:"Cataclysm",d:`Unlocked upgrades:
+1 level of your Aspect Upgrade

Void Rift in the middle of the map: your Heroes take control of it and its powers serve you

Rift Essence:
While you control the Rift, every enemy killed in the middle gives 1 Essence
Any enemy Hero killed gives 50 Essence, a Special Unit 100
+10 Essence every minute while you control the Rift
Type: Unique Bonus`,i:751},n02G:{k:"bonus",n:"Dragon Nest",d:`Unlocked upgrades:
+1 level of Dancing Fire

Obsidian Dragon replaces Black Dragon
Siege Unit (Range)
+55% attack rate
+800 HP
Abilities:
Leader's Call (Summoning Spell)
(summons 1 of the Lizardmen units)
Healing Wave(Healing Spell)
(restore 100 health for 5 units)
Upgrades used:
Draconid Fire
Draconid Scale
Dancing Fire

Type: Late Game Push / Unit Power`,i:752},n02I:{k:"unit",n:"Totem of Dragons",i:223},n02J:{k:"bonus",n:"Crusader",d:`Unlocked upgrades:
+1 level of Arcane Aura

Crusader replaces Strider
Siege Unit
+5% attack rate
+3 armor
+150 HP
Abilities:
Magic Steel (Passive Skill)
(20% spell damage reduction)
Arcane Aura (Support Aura)
(+2 MP regeneration in 500 AoE)
Upgrades used:
Arcane Aura
Silverite Armor
Silverite Weapons
Energy Absorption
Magic Shield

Type: Mid Game Push / Unit Power`,i:750},n02K:{k:"bonus",n:"The Great Gladiator",d:`Valeera replaces Lorhtemar

Hero Unit (Melee)
-10% buy cooldown
Gets special items at Lv4/8/14/20
Role: Assassin

Can learn:
Whirlwind (Damage Spell)
250-400 damage
(300 area of effect)
(30 second cooldown)

Valeera's Wrath (Passive Skill)
20-50% to do 5x damage
(does not affect Special unit)

Evasion (Passive Skill)
13-25% to evade an attack

Gladiator's Grip (Disable mini Aura)
18-30% AS, 32-50% MS reduction
(affects organic units only)
(doesn't affect Special unit)

Type: Hero Power / Anti Hero`,i:113},n02L:{k:"bonus",n:"Arcane Annihilator",d:`Unlocked upgrades:
+1 level of Spell Resistance

Arcane Annihilator replaces Featherstrike
Siege Unit (Ranged)
+30% attack rate
+800 HP
Abilities:
Dark Protection (Support Spell)
(blocks 200 spell damage)
Golem Creation (Summoning Spell)
(summons an Arcane Golem for 45 sec)
Upgrades used:
Void Sword
Arakkoa Armor
Stormstrike
Spell Resistance

Type: Late Game Push / Unit Power`,i:753},n02M:{k:"bonus",n:"Source of Magic",d:`Icreases Pandarian Sanctuary and Brewmaster mana by 10%. Unlocks upgrades for them inside this building. Reduces cooldowns of defensive Pandarian Sanctuary spells by 30%

Type: Magic Power / Base Defence`,i:279},n02N:{k:"bonus",n:"Kirian",d:`Kirian replaces Hong

Hero Unit (Ranged)
-10% buy cooldown
Gets special items at Lv4/8/14/20
Role: Summoner

Can learn:
Bondage Blue (Damage Spell)
175-325 damage, 2.5-4s stun
(250-400 area of effect)
(30 second cooldown)

Green Dragons  (Summoning Spell)
summons 2 Green Dragon for 30-60 seconds
(110-75 second cooldown)

Yellow Dragons (Summoning Spell)
summons 2 Yellow Dragon for 30-60 seconds
(110-75 second cooldown)

Storm Reinforcement (Passive Skill)
10-40% to summon a Storm on kill

Type: Hero Power`,i:114},n02O:{k:"bonus",n:"Axemen",d:`Unlocked upgrades:
+1 level of Throwing Knives
+1 level of Critical Hit

Axe Thrower replaces Javelineer
Ranged Unit
+20% attack rate
+75 HP
Abilities:
Acid Spitball (Damage Spell)
(400 damage to Air unit)
Crucial Hit (Passive Skill)
(20% for 30 damage, 0.8s stun)
(affects organic units only)
(has half duration on Heroes)
(doesn't affect Special unit)
Upgrades used:
Steel Knives
Leather Armor
Critical Hit
Shield Training
Field Upgrade
Throwing Knives

Type: Minor Anti Air / Unit Power`,i:754},n02P:{k:"bonus",n:"Iskar",d:`Iskar replaces Reshad

Hero Unit (Ranged)
-10% buy cooldown
Gets special items at Lv4/8/14/20

Role: Summoner

Can learn:
Void Rain (Damage Spell)
225-375 damage
(300-450 area of effect)
(20 second cooldown)

Secrets of Void (Orb Effect)
10-70% to spawn Shadow on kill
(affects organic units only)
(40 second life)

Stasis Field (Self Spell)
heals 8000-14000 HP over 5s

Ancestral Spirit (Summoning Spell)
Summons 3 shadow assassins for 20 seconds
(120 second cooldown)
Type: Hero Power`,i:109},n02Q:{k:"unit",n:"Doombringer",i:755},n02R:{k:"unit",n:"Corrupted Ogre Magi",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:756},n02S:{k:"unit",n:"Barracks (Lv1)",i:757},n02T:{k:"unit",n:"Barracks (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:757},n02U:{k:"unit",n:"Barracks (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:757},n02V:{k:"unit",n:"Barracks (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:757},n02W:{k:"unit",n:"Arcane Annihilator",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:753},n02X:{k:"unit",n:"Arcane Golem",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:758},n02Y:{k:"unit",n:"Camp Gnoll (Lv1)",d:`Units:
+12% damage

Buildings:
+20% damage

Upgrades:
+2Lv Building Armor

Traits: Basic at a first glance, but actually far more tricky to play. Easy to learn, but difficult to master. Very buff and aura dependent race. Augments troop damage output with blind rage and frenzy.

Difficulty: Skilled`,i:759},n02Z:{k:"unit",n:"Camp Gnoll (Lv2)",d:`Gives:
Can train Heroes
+5000 Fortress hit points
+200 Fortress mana
+4 Fortress armor`,i:760},n030:{k:"unit",n:"Camp Gnoll (Lv3)",d:`Gives:
Can train Special Unit
+5000 Fortress hit points
+200 Fortress mana
+4 Fortress armor`,i:761},n031:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},n032:{k:"bonus",n:"Masters of Ambush",d:`Unlocked upgrades:
+1 level of Ground Slam

Reduces spell damage to Fighter, Poacher, Shaman and Hog Rider by 20% and increases HP by 25 and 2 armor. Your units become invisible.

Type: Anti Magic Damage / Unit Power`,i:762},n033:{k:"bonus",n:"Armed to the Fangs",d:`Unlocked upgrades:
+1 level of Horrendous Bite

Blackpaw Warrior replaces Fighter
Melee Unit
+125 HP
Abilities:
Bash (Passive Skill)
(20% to deal 15 dmg, 1 sec stun)
(does not affect Special Unit)
(has half duration on Heroes)
Shield (Passive Skill)
(20% to block an attack)
Upgrades used:
Brass Blades
Scavenged Armor
Feeding Frenzy
Shield Shatter
Horrendous Bite

Type: Early Push / Unit Power`,i:763},n034:{k:"bonus",n:"Death from Shadows",d:`Unlocked upgrades:
+1 level of Heavy Ammunition

Palemane Ranger replaces Poacher
Range Unit
+20% attack rate
+75 HP
Abilities:
Envenomed Arrows (Orb Effect)
(10 dmg/sec for 10s)
Land Mine (Summoning Spell)
(100 damage in 200 AoE)
Upgrades used:
Brass Ranged Weapons
Scavenged Armor
Heavy Ammunition

Type: Unit Power`,i:764},n035:{k:"bonus",n:"Finders of Shiny",d:`Unlocked upgrades:
+1 level of Earth Shield

Treasure Hunter replaces Shaman
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Profit Aura (Support Aura)
(extra 1/2/3/4 Gold from kill)
Overcharged Attack (Orb Effect)
(15/30/45/60% to slow enemy by for 2/4/6/8 sec)
(affects non-Hero units only)
Upgrades used:
Shamanism (Upgrades Abilities)
Scavenged Armor
Earth Shield

Type: Unit Power / Economy Boost`,i:765},n036:{k:"bonus",n:"Experienced Fighters",d:`Unlocked upgrades:
+1 level of Shield Shatter

Riverpaw Veteran replaces Hog Rider
Siege Unit
+150 HP
+3 armor
Abilities:
Survival Instincts (Passive Skill)
(restore 2% max HP per sec)
(when below 50% HP)
Heavy Breaker (Passive Skill)
(+30% damage vs Heavy armor)
Upgrades used:
Brass Blades
Scavenged Armor
Feeding Frenzy
Animal Synergy
Horrendous Bite
Shield Shatter (75% chance)

Type: Mid Game Push / Unit Power`,i:482},n037:{k:"bonus",n:"Trained War Hogs",d:`Unlocked upgrades:
+1 level of Bestial Agillity

Gives 30/50/70% chance that Boar will dismount when his Hog Rider is killed. Unmounted Boar has the same damage and health but reduced evasion. It can use Feeding Frenzy and Bestial Agility upgrades.
(can be upgraded inside this building)

Type: Mid Game Push / Unit Power`,i:766},n038:{k:"bonus",n:"Mystweavers",d:`Unlocked upgrades:
+1 level of Feeding Frenzy

Redridge Shaman replaces Hawk Rider
Support Unit (Ground/Range)
+16 damage
+200 HP
+2 armor
Abilities:
Endurance Aura (Support Aura)
(bonus 10% attack rate in 500 AoE)
(does not affect Special Unit)
Covering Mist (Support Spell)
(+5 HP/sec in 500 AoE for 20 sec)
Upgrades used:
Brass Ranged Weapons
Scavenged Armor
Feeding Frenzy
Animal Synergy
Toy goes BOOM

Type:  Unit Power`,i:767},n039:{k:"bonus",n:"Distant Relatives",d:`Unlocked upgrades:
+1 level of Mockery

Dire Gnoll replaces Stonecrusher
Siege Unit (Melee)
+250 HP
+3 armor
Abilities:
Wide Swing (Passive Skill)
(20% to do 150 damage in 175 AoE)
Spell Resistance (Passive Skill)
(60% spell damage reduction)
(25% to block an attack)
Upgrades used:
Brass Blades
Scavenged Armor
Feeding Frenzy
Mockery
Ground Slam

Type:  Late Game Push / Unit Power`,i:768},n03A:{k:"bonus",n:"Help from Friendies",d:`Unlocked upgrades:
+1 level of Toy goes BOOM

Defias's Catapult replaces Stonecrusher
Siege Unit (Range)
+20% attack rate
+200 HP
+500 range
Abilities:
Burning Oil (Orb Effect)
(20 damage/sec for 3 seconds)
Special Ammunition (Damage Skill)
(deals 600 dmg to 1 Air unit)
(10 seconds cooldown)
Upgrades used:
Brass Ranged Weapons
Scavenged Armor
Heavy Ammunition
Toy goes BOOM

Type:  Late Game Push / Unit Power`,i:769},n03B:{k:"bonus",n:"Scavenging Nature",d:`Your units can loot items on kills. Only 1 item per kill.

Type: Unit Power`,i:393},n03C:{k:"bonus",n:"Kobold Slaves",d:`Gain ability to call for a surprise attack by underground group of Kobolds within 3500 of your base. The size, power and availability of this group can be upgraded in this building. You can also pay a tribute to get Kobold King himself to assist this group each time it is called

Type: Unique Bonus`,i:124},n03H:{k:"unit",n:"N'zoth Tentacle",i:770},n03I:{k:"unit",n:"Vulpera Tent",i:771},n03J:{k:"unit",n:"C'thun Tentacle",i:770},n03K:{k:"unit",n:"Yogg-Saron Tentacle",i:770},n03L:{k:"unit",n:"Void Golem",i:639},n03M:{k:"unit",n:"Dire Wolf",i:772},n03P:{k:"unit",n:"N'zoth Tentacle Eye",i:770},n03Q:{k:"unit",n:"Voidwraith",i:467},n03R:{k:"unit",n:"Voidwalker",i:596},n03S:{k:"unit",n:"Nether Dragon",i:773},n03T:{k:"unit",n:"Druid Bear",d:`Unlocked upgrades:
+1 level of Bear Form
(+1 start level)

Druid Bear replaces Transmorph
Melee Unit
+10% attack rate
Upgrades used:
Shapeshift (x2 effect)
Moon's Wrathh
Moon Armor
Strength of the Wild

Type:  Early Push / Unit Power`,i:537},n03U:{k:"unit",n:"Goblin Bot",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:758},n03V:{k:"unit",n:"Goblin Shooter",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:698},n03W:{k:"unit",n:"Fel Overlord",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:583},n03X:{k:"unit",n:"Core Hound",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:774},n03Y:{k:"unit",n:"Water Elemental",i:775},n03Z:{k:"unit",n:"Death Knight",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:674},n040:{k:"unit",n:"Sphinx",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:676},n041:{k:"bonus",n:"Ancient Hydra",d:`Unlocked upgrades:
+1 level of Adaptation

Ancient Hydra replaces Sea Turtle
Siege Unit (Ranged)
+55% attack rate
+800 HP
Abilities:
Concentrated Acid (Damage Spell)
(deals extra 225 dmg per attack every 15 sec)
Massive Spit (Damage Spell)
(attack 125 extra dmg every 20 sec)
Upgrades used:
Venom Glands
Razorspine Scales
Adaptation
Highborne Blood

Type: Late Game Push / Unit Power`,i:776},n042:{k:"unit",n:"Ancient Hydra",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:776},n043:{k:"unit",n:"Void",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:777},n044:{k:"unit",n:"Void",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:778},n045:{k:"unit",n:"Void",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:779},n046:{k:"unit",n:"Void",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:780},n047:{k:"unit",n:"Giant Hydra",i:103},n048:{k:"unit",n:"Egg",i:781},n049:{k:"unit",n:"Giant Hydra",i:103},n04A:{k:"unit",n:"Giant Hydra",i:103},n04C:{k:"unit",n:"Murloc Spear Thrower",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:782},n04D:{k:"unit",n:"Murloc Mage",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:783},n04E:{k:"unit",n:"Murloc Tiderunner",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:784},n04F:{k:"unit",n:"Murloc Sage",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:785},n04G:{k:"unit",n:"Murloc Catapult",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:786},n04I:{k:"unit",n:"Murloc Scout",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:787},n04J:{k:"unit",n:"Murloc Stalker",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:788},n04K:{k:"unit",n:"Pocket Factory",i:445},n04L:{k:"unit",n:"Ziggurat",i:789},n04M:{k:"bonus",n:"Archdruids",d:`Unlocked upgrades:
+1 level of Force of Nature

Archdruid replaces Druid of the Talon
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Faerie Dust (Support Spell)
(+25% damage for 120 sec)
Mana Flare (Summoning Spell)
(deals damage to spellcasters)
(1.5x damage per spent MP)
Upgrades used:
Druidism
Moon Armor
Force of Nature
Shapeshift (Unlock Abilities)
Strength of the Wild

Type: Unit Power`,i:790},n04N:{k:"unit",n:"Fel Overlord",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:791},n04O:{k:"unit",n:"Crab",i:596},n04P:{k:"unit",n:"Hydra",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:743},n04R:{k:"bonus",n:"Questionable Evolution",d:`Unlocked upgrades:
+1 level of Ocean Spill

Allows you to make a quick evolutionary leap with possible defects

Type: Unique Bonus`,i:792},n04S:{k:"unit",n:"Peka",i:596},n04T:{k:"unit",n:"Butthurt",i:596},n04U:{k:"unit",n:"Royal Guard Golem",i:596},n04V:{k:"unit",n:"AssFUcker",i:596},n04W:{k:"unit",n:"Your Mother Fuck",i:596},n04X:{k:"unit",n:"Ancient of Life",i:596},n04Y:{k:"unit",n:"The Greater Chlen",i:596},n04Z:{k:"unit",n:"Felguard",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:793},n050:{k:"unit",n:"Samuro",i:192},n051:{k:"unit",n:"Jubei'Thos",i:156},n052:{k:"unit",n:"Daelin Proudmoore",i:794},n054:{k:"unit",n:"Venthyr Town (Lv1)",d:`Units:
+10% life steal
-10% attack rate

Buildings:
+0.5 HP/sec regeneration

Upgrades:
+2Lv Building Armors
-10% research speed

Traits: Venhtyr from Revendreth are one of the four covenants in Shadowlands. They feast upon the souls of prideful and vain in their gothic kingdom of wealth and suffering. The race is hard to understand at first, while being rather weak at the start of the game. With the help of researches, slaves and cheap defensive abilities perform efficiently at withstanding enemy's offensives. Become more powerful in the late game once they have access to more slaves, souls and blood to satiate their thirst. Main bulk of units is small in numbers but great in strength.

Difficulty: Skilled
Created: by Ksay`,i:795},n055:{k:"unit",n:"Venthyr Town (Lv2)",d:`Gives:
Can train Heroes
+5000 Venthyr Town hit points
+200 Venthyr Town mana
+4 Venthyr Town armor`,i:795},n056:{k:"unit",n:"Venthyr Town (Lv3)",d:`Gives:
Can train Special Unit
+5000 Venthyr Town hit points
+200 Venthyr Town mana
+4 Venthyr Town armor`,i:795},n057:{k:"unit",n:"Venthyr Warrior",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:796},n058:{k:"unit",n:"Slaver",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:797},n059:{k:"unit",n:"Blood Knight",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:798},n05A:{k:"unit",n:"Soul Master",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:799},n05B:{k:"unit",n:"Screamer Bat",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:800},n05C:{k:"unit",n:"Bloodapult",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:769},n05D:{k:"unit",n:"Venthyr Tower",i:801},n05E:{k:"unit",n:"Venthyr Barrack (Lv1)",i:802},n05F:{k:"unit",n:"Venthyr Barrack (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:802},n05G:{k:"unit",n:"Venthyr Barrack (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:802},n05H:{k:"unit",n:"Venthyr Barrack (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+2 Siege Unit`,i:802},n05I:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},n05J:{k:"bonus",n:"Vethyr Statue",d:`Unlocked upgrades:
+1 level of Slaves for Eternity

Slaver, Soul Master and Blood Knight get +50 HP
Abilities:
Crimson Mirror (Passive Skill)
(blocks a targeted spell every 15 sec)

Type: Anti Magic Damage / Unit Power`,i:803},n05O:{k:"unit",n:"Acolyte",i:437},n05P:{k:"unit",n:"Jailers",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:804},n05Q:{k:"bonus",n:"Jailers",d:`Unlocked upgrades:
+1 level of Royal Cohort

Jailers replaces Slaver
Ranged Unit
+20% attack rate
+55 HP
Abilities:
Swift Ranger (Passive Skill)
(15% to attack twice)
Binding Arrow (Damage Spell)
(400 damage to Air unit)
Upgrades used:
Venthyr Spear
Venthyr Armor
Blood Throne
Crimson Madness
Royal Cohort
Slaves for Eternity

Type: Unit Power`,i:804},n05R:{k:"unit",n:"Royal Blood Knight",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:805},n05S:{k:"bonus",n:"Royal Blood Knight",d:`Unlocked upgrades:
+1 level of Dark Terror

Royal Blood Knight replaces Blood Knight
Siege Unit
+10% attack rate
+100 HP
Abilities:
Sunder (Orb Effect)
(-4 armor to target)
(does not affect on Special Unit)
Berserk (Self Spell)
(+10% attack rate for 15 sec)
Upgrades used:
Venthyr Blade
Venthyr Armor
Blood Throne
Crimson Madness
Royal Cohort
Slaves for Eternity
Dark Terror

Type: Mid Game Push / Unit Power`,i:805},n05T:{k:"unit",n:"Armored Blood Knight",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:806},n05U:{k:"bonus",n:"Armored Blood Knight",d:`Unlocked upgrades:
+1 level of Loyal Servant

Armored Blood Knight replaces Blood Knight
Siege Unit
+200 HP
+2 armor
Abilities:
Nathrezim Armor (Passive Skill)
(20% spell resistance)
Spiky Armor (Passive Skill)
(25 melee damage return)
Upgrades used:
Venthyr Blade
Venthyr Armor
Blood Throne
Crimson Madness
Royal Cohort
Slaves for Eternity
Dark Terror

Type: Mid Game Push / Unit Power`,i:806},n05V:{k:"bonus",n:"Stone Legion Veteran",d:`Unlocked upgrades:
+1 level of Deafening Shriek

Stone Legion Veteran replaces Screamer Bat
Support Unit (Ground/Melee)
+30% attack rate
+300 HP
+3 armor
Abilities:
Crushing Voice (Passive Skill)
(Deafening Shriek applies -3-12 HP/sec to enemies)
Big Swing (Passive Skill)
(20% area damage in 250 AoE)
Upgrades used:
Crimson Blood Magic
Venthyr Armor
Blood Throne
Dark Terror
Deafening Shriek
Crimson Madness

Type: Unit Power`,i:606},n05W:{k:"unit",n:"Blood Chariot",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:807},n05X:{k:"bonus",n:"Blood Chariot",d:`Unlocked upgrades:
+1 level of Infused Stones

Blood Chariot replaces Bloodapult
Siege Unit (Range)
+55% attack rate
+800 HP
Abilities:
Burning Oil (Orb Effect)
(30 damage/sec for 25 sec)
(affects buildings only)
Gory Kill (Passive Skill)
(scare units on kill in 200 AoE)
Upgrades used:
Venthyr Spear
Venthyr Armor
Blood Throne
Infused Stones

Type: Late Game Push / Unit Power`,i:807},n05Y:{k:"unit",n:"Venthyr Nightblade",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:808},n05Z:{k:"bonus",n:"Venthyr Nightblade",d:`Unlocked upgrades:
+1 level of Crimson Madness
(+1 start level)

Venthyr Nightblade replaces Venthyr Warrior
Melee Unit
+10% attack rate
+125 HP
Abilities:
Cleaving Strike (Passive Skill)
(15% for 30 dmg in 125 AoE)
Upgrades used:
Venthyr Blade
Venthyr Armor
Blood Throne
Crimson Madness

Type: Early Push / Unit Power`,i:808},n060:{k:"unit",n:"Fel Hound",i:809},n061:{k:"bonus",n:"Soul Lord",d:`Unlocked upgrades:
+1 level of Unchained Soul

Soul Lord replaces Soul Master
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Condemned to Death (Damage Spell)
(deals 5-20 dmg for 30s, summons Ghost on death)
(also restored 2-8 HP to allies within 350 AoE)
Upgrades used:
Crimson Blood Magic  (Upgrades Abilities)
Venthyr Armor
Blood Throne
Crimson Madness
Unchained Soul
Slaves for Eternity

Type: Unit Power`,i:810},n062:{k:"unit",n:"Soul Lord",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:810},n064:{k:"bonus",n:"Source Of Magic",d:`Icreases Soul Master and Venthyr Town mana by 10%. Unlocks more upgrades inside this building.

Type: Magic Power / Base Defence`,i:811},n065:{k:"bonus",n:"Orb of Blood",d:`Increases Venthyr Warrior, Slaver, Soul Master and Blood Knight attack rate by 7% and after kill increases max amount of HP on 20/40/60
(affects organic units only)
(upgrades together with Venthyr Town)

Type: Unit Power`,i:812},n066:{k:"bonus",n:"Glory for Anime",d:`Unlocked upgrades:
+1 level of Blood Throne

Venthyr are an aristocratic race, in charge of souls burdened with anger and pride. While they are sending them to the harsh route of salvation, they also gather precious Anima. And said Anima can be used for our own gain...

Type: Unique Bonus`,i:813},n06C:{k:"unit",n:"Wraith",i:775},n08T:{k:"bonus",n:"Rock and Stone",d:`Unlocked upgrades:
+1 level of Solid Boulders
(+1 start level)

Living Rock replaces Transmorph
Melee Unit
+125 HP
+4 armor
-5% evasion
Abilities:
Stone Skin (Passive Spell)
(20% chance to block 20 damage)
(20% spell resistance)
Rock Solid (Passive Skill)
(25% for 15 dmg, 2s stun to the attacker)
(does not affect Heroes)
(when taking damage)
Upgrades used:
Moon's Wrathh
Moon Armor(Half Effiency)
Solid Boulders

Type:  Early Push / Unit Power`,i:679},n991:{k:"bonus",n:"Ambush Tactics",d:`Unlocked upgrades:
+1 level of Critical Strike

Reduces spell damage to Enforcer, Javelineer, Rogue Wizard and Marauder by 20% and increases their hit points by 25 and armor by 2. Your units become invisible.

Type: Anti Magic Damage / Unit Power`,i:814},nano:{k:"unit",n:"Marauder",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:815},nass:{k:"unit",n:"Scout",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:816},nban:{k:"unit",n:"Axeman",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:817},nbee:{k:"unit",n:"Grenadier",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:818},nbel:{k:"unit",n:"Bladedancer",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:819},nbld:{k:"unit",n:"Black Knight",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:665},nbrg:{k:"unit",n:"Javelineer",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:820},ncat:{k:"unit",n:"Catapult",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:821},ncaw:{k:"unit",n:"Ancient of War",i:313},ncb0:{k:"bonus",n:"Wolf Rider",d:`Unlocked upgrades:
+1 level of Endurance Aura
(+1 start level)
+1 level of Pillage

Veteran Raider replaces Raider
Siege Unit
+3 armor
+150 HP
Abilities:
Feral Howl (Disable Spell)
(-15% speed for 5 seconds)
(affects organic units only)
Bonk (Passive Skill)
(30% chance for 50 dmg, 0.5 stun)
(affect mechanical units only)
(affect non-hero units only)
Upgrades used:
Arcanite Blades
Arcanite Armor
Feral Instincts
Battle Frenzy
Endurance Aura
Pillage
Seasoned Troops

Type: Mid Game Push / Unit Power`,i:822},ncb1:{k:"bonus",n:"Orb of Lightning",d:`Increases Grunt, Raider and Shaman attack rate by 7% and gives them 14%/18%/22% chance to deal 25 damage up to 3 units with each attack.
(upgrades together with Fortress)

Type: Unit Power`,i:823},ncb2:{k:"bonus",n:"Elder Shaman",d:`Unlocked upgrades:
+1 level of Lightning bolt

Elder Shaman replaces Shaman
Spellcaster
+10% attack rate
+75 MP
Abilities:
Fireball (Damage Spell)
(300-450 damage to Air unit)
Healing Ward (Summoning Spell)
(8 HP/sec for 6/8/10/12 seconds)
Upgrades used:
Shamanism (Upgrades Abilities)
Arcanite Armor
Lightning Bolt
Seasoned Troops

Type: Strong Anti Air / Unit Power`,i:824},ncb3:{k:"bonus",n:"Veteran Troops",d:`Unlocked upgrades:
+1 level of Battle Frenzy

Warrior replaces Grunt
Melee Unit
-20% attack rate
+125 HP
Abilities:
Inner Vitality (Self Spell)
(Heals 200 HP over 10s)
Bash (Passive Skill)
(35% for 25 dmg, 1 sec stun)
(does not affect Special unit)
Upgrades used:
Arcanite Blades
Arcanite Armor
Seasoned Troops
Battle Frenzy

Type: Early Push / Unit Power`,i:825},ncb4:{k:"bonus",n:"Paladin Elites",d:`Unlocked upgrades:
+1 level of Energy Absorption

Blood Knight replaces Bladedancer
Melee Unit
+10% attack rate
+125 HP
Abilities:
Defend (Self Spell)
(20% to block an attack)
Shield Bash (Passive Skill)
(15% for 20 dmg, 1 sec stun)
(affects non-Hero units only)
Upgrades used:
Silverite Weapons
Silverite Armor
Energy Absorption
Magic Shield

Type: Early Push / Unit Power`,i:622},ncb6:{k:"bonus",n:"Source of Magic",d:`Unlocked upgrades:
+1 level of Battle Mage

Icreases Arcane Sanctum and Sorceress mana by 10%. Unlocks more upgrades inside this building. Reduces cooldowns of defensive Sanctum spells by 30%.

Type: Magic Power / Base Defence`,i:734},ncb7:{k:"bonus",n:"Lava Spawn",d:`Unlocked upgrades:
+1 level of Charged Glaives

Lava Spawn replaces Glaive Thrower
Siege Unit (Ranged)
+55% attack rate
+800 HP
Abilities:
Magma Aura (Support/Disable Aura)
(+6 and -6 armor in 600 AoE)
Magma Eruption (Damage Spell)
(deals 125 dmg in 250 AoE, 1s stun on death)
Upgrades used:
Silverite Weapons
Silverite Armor
Charged Glaives
Blood Sacrifice

Type: Late Game Push / Unit Power`,i:826},ncb8:{k:"bonus",n:"Veteran Marksmen",d:`Unlocked upgrades:
+1 level of Explosive Shot

Marksman replaces Crossbowman
Ranged Unit
-5% attack rate
+8 damage
+50 HP
Abilities:
Power Shot (Damage Spell)
(deals 10 dmg/s and reduce 4 armor for 5 sec)
Multishot (Orb Effect)
(can hit 3 targets)
Upgrades used:
Steel Arrowheads
Steel Armor
Advanced Ballistics

Type: Unit Power`,i:827},ncb9:{k:"bonus",n:"Grand Wizard",d:`Unlocked upgrades:
+1 level of Inner Fire

Wizard replaces Mage
Spellcaster
+15% attack rate
Abilities:
Orb of Fire (Orb Effect)
(10/15/20/25% for 40 area dmg)
(slows units for 0.3s)
Dispel Magic (Disable Spell)
(dispels buffs in 175 AoE)
(restores 10/20/30/40 mana/hp)
Upgrades used:
White Magic (Upgrades Abilities)
Steel Armor
Inner Fire

Type: Anti Buff`,i:828},ncba:{k:"bonus",n:"Water Elemental",d:`Unlocked upgrades:
+1 level of Advanced Ballistics

Water Elemental replaces Ballista
Siege Unit (Ranged)
+55% attack rate
+800 HP
Abilities:
Split (Passive Skill)
(spawns 2 elementals on death)
Crushing Wave (Damage Spell)
(125 damage in a line)
Upgrades used:
White Magic
Steel Armor
Advanced Ballistics

Type: Late Game Push / Unit Power`,i:775},ncbb:{k:"bonus",n:"Big Angry Polar Bear",d:`Unlocked upgrades:
+1 level of Mighty Blow
+1 level of Impenetrable Hide

Polar Bear replaces Demolisher
Siege Unit (Melee)
+60% attack rate
+1200 HP
+3 armor
Abilities:
Cleaving Attack (Passive Skill)
(50% area damage)
Upgrades used:
Arcanite Blades
Arcanite Armor
Mighty Blow
Feral Roar
Impenetrable Hide
Berserk

Type: Late Game Push / Unit Power`,i:829},ncbc:{k:"bonus",n:"Bloodhoof Veterans",d:`Unlocked upgrades:
+1 level of Indomitable Will

Reduces spell damage to Axeman, Pikeslinger, Spirit Medium and Champion by 20%, increases their hit points by 25 and armor by 2.

Type: Anti Magic / Unit Power`,i:223},ncbd:{k:"bonus",n:"Warior",d:`Unlocked upgrades:
+1 level of Crucial Hit

Thunderhorn Warrior replaces Axeman
Melee Unit
+15% attack rate
+50 HP
Abilities:
Battle Rush (Self Spell)
(+30% damage for 10 sec)
Bash (Passive Skill)
(15% for 25 dmg, 1 sec stun)
(has half duration on Heroes)
(does not affect Special Unit)
Upgrades used:
Melee Weapons
Arcanite Armor
Crucial Hit
Indomitable Will

Type: Early Push / Unit Power`,i:720},nchg:{k:"unit",n:"Slasher",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:830},nchp:{k:"unit",n:"Blood Priest",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:831},nchr:{k:"unit",n:"Raider",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:832},nchw:{k:"unit",n:"Warlock",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:833},ncnt:{k:"bonus",n:"Spawns of Darkness",d:`Unlocked upgrades:
+1 level of Fear Aura

Voidwalker replaces Fel Stalker
Siege Unit (Melee)
+100 HP
+5% Evasion
Abilities:
Devour Magic (Disable Spell)
(dispels buffs on target)
(restores 50 HP per buff)
Demonic Conversion (Passive Skill)
(50% to spawn Epic Voidwrath upon death)
Upgrades used:
Corrupted Strength
Corrupted Armor
Fear Aura
Vile Blood
Spiked Skin
Soul Harvest
Soul Collapse

Type: Mid Game Push / Unit Power`,i:596},nct1:{k:"bonus",n:"Hydra Hatchlings",d:`Unlocked upgrades:
+1 level of Mild Acid
+1 level of High Preasure Glands

Hydra replaces Snap Dragon
Ranged Unit
+10% attack rate
+12 damage
Abilities:
Acid Spitball (Damage Spell)
(400 damage to Air unit)
Unstoppable Rage (Passive Skill)
(+70% attack rate after a kill)
Upgrades used:
Venom Glands
Razorspine Scales
Mild Acid
High Preasure Glands
Adaptation

Type: Strong Anti Air / Unit Power`,i:834},nct2:{k:"bonus",n:"Combat Engineers",d:`Unlocked upgrades:
+1 level of Spare Parts

Engineer replaces Battle Priest
Spellcaster
+5% attack rate
+25 HP
+75 MP
Abilities:
Fast Repair (Repair Spell)
(150 HP to a friendly mechanical unit)
Sentry Gun (Sumonning Spell)
(summons 1 turret for 45 second)
Upgrades used:
Rune Magic
Mithril Armor
Shiny Treasure
Rune Mastery

Type: Unit Power`,i:835},ndch:{k:"bonus",n:"Dark Iron War Machine",d:`Unlocked upgrades:
+1 level of Missile Launchers

Dark Iron War Machine replaces Mortar Buggy
Siege Unit (Ranged)
-350 range
-66% damage
+150% attack rate
+800 HP
Abilities:
Doomcannon (Damage Spell)
(deals 666 damage to enemy Hero)
Hellfire Core (Orb Effect)
(deals 22 damage/sec for 3 sec)
Upgrades used:
Gunpowder
Mithril Armor
Composite Armor
Missile Launchers
Advanced Guns
Spare Parts

Type: Late Game Push / Unit Power`,i:688}};var to={h01R:{k:"bonus",n:"Vulpera Asassins",d:`Unlocked upgrades:
+1 level of Tricky

Vulpera Asassins replaces Scavenger
Melee Unit
+10% attack rate
+125 HP
Abilities:
Vampirism (Passive Spell)
(steals life equal to 20% of damage dealt)
Poisoned Daggers (Orb Effect)
(deals 6 dmg/s for 10 sec)
Upgrades used:
Vulper Knifes
Vulpera Armor
Finders Keepers
Tricky
Cleaving Attack
Spare Potion

Type: Early Push / Unit Power`,i:643},h01S:{k:"unit",n:"Vulpera Asassins",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:643},h01T:{k:"bonus",n:"Divine Golem",d:`Unlocked upgrades:
+1 level of Cleaving Attack

Divine Golem replaces Fire Tail
Siege Unit (Melee)
+60% attack rate
+600 HP
+3 armor
Abilities:
Overcharge (Self Spell)
(+250% attack rate for 5 seconds)
Stomp (Disable Spell)
(stuns enemies in 200 AoE for 3s)
(1s duration on Heroes)
(doesn't affect Special unit)
Upgrades used:
Vulpera Bow
Vulper Armor
Cleaving Attack
Out in the Wilds

Type: Late Game Push / Unit Power`,i:644},h01U:{k:"bonus",n:"Hide in the Sands!",d:`Unlocked upgrades:
+1 level of Spare Potion

Reduces spell damage to Scavenger, Ranger, Fury Сhemist, Rider and Hyena Rider by 20% and increases HP by 25 and 2 armor. Your units become invisible.

Type: Anti Magic Damage / Unit Power`,i:645},h01V:{k:"bonus",n:"Triceratop",d:`Unlocked upgrades:
+1 level of Out in the Wilds

Triceratop replaces Vulture
Air Unit (Melee/Ground)
+15% attack rate
+300 HP
+3 armor
Abilities:
Cleaving Attack (Passive Skill)
(20% area damage in 250 AoE)
Adaptation (Self Spell)
(Restore full HP when below 30% HP)
Upgrades used:
Potion Mastery
Vulpera Armor
Out in the Wilds

Type: Unit Power`,i:646},h01W:{k:"bonus",n:"Eudora",d:`Eudora replaces Nisha

Hero Unit (Melee)
-10% buy cooldown
Gets special items at Lv4/8/14/20
Role: Assassin

Can learn:
Feed the Fish (Economy Boost)
kills an enemy, gains 20-110 extra Gold
(affects non-Hero units only)
(30 second cooldown)

Heave Ho! (Self Spell)
100% chance to dodge an attack for 6-12 sec
(24-30 second cooldown)

Critical Strike (Passive Skill)
27-45% to do 4x damage
(affects Heroes only)
(doesn't affect Special unit)

Make Yer Choice Skallywag! (???)
You can choose Eudora's 4th ability

Type: Hero Power`,i:170},h01X:{k:"unit",n:"Corrupted Tree of War (Lv1)",i:647},h01Y:{k:"unit",n:"Corrupted Tree of War (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:647},h01Z:{k:"unit",n:"Vulpera Town (Lv1)",d:`Units:
+5% damage
+5% evasion

Buildings:
+10% attack speed

Upgrades:
+3 Lv Ranged Weapons
Mana Stone's cost and MP given is halved

Traits: Vulpera are a race based on pace, if they can overtake opponents in strength and amount of gold, they will become a very serious opponent. Vulpera love to hoard gold and have plenty to spend it on. The troops, although not very strong, have many tricks to gain an advantage, especially defending the base and crushing the sidelines.

Difficulty: Advanced
Created: by Ksay`,i:38},h020:{k:"unit",n:"Corrupted Tree of War (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:647},h021:{k:"unit",n:"Corrupted Tree of War (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:647},h022:{k:"unit",n:"White Wolf",i:648},h023:{k:"unit",n:"Greater White Wolf",i:648},h024:{k:"unit",n:"Elder White Wolf",i:648},h025:{k:"unit",n:"Phoenix Archer",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:649},h026:{k:"unit",n:"Lordaeron Knight",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:650},h027:{k:"unit",n:"Arcane Guardian",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:651},h029:{k:"unit",n:"Widowmaker",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:652},h02A:{k:"bonus",n:"Worg Riders",d:`Unlocked upgrades:
+1 level of Pounce
+1 level of Finders Keepers

Worg Riders replaces Hyena Rider
Siege Unit
+3 armor
+150 HP
Abilities:
Spell Resistance (Passive Skill)
(20% spell damage reduction)
Healing Potion (Healing Spell)
(Heals 100 HP over 10s)
Upgrades used:
Vulper Knifes
Vulpera Armor
Finders Keepers
Pounce
Cleaving Attack
Spare Potion

Type: Mid Game Push / Unit Power`,i:653},h02B:{k:"bonus",n:"Bandit Mage",d:`Unlocked upgrades:
+1 level of HE Rounds

Bandit Mage replaces Pegasus Rider
Support Unit (Ground/Range)
+15% attack rate
+300 HP
Abilities:
Acid Bomd (Disable Spell)
(-6 armor in 350 AoE)
(does not affect Special unit)
Demoralising Scream (Disable Spell)
(-15% damage in 900 AoE)
(does not affect Special unit)
Upgrades used:
Steel Knives
Leather Armor
Critical Hit
Animal War Training
Field Upgrade

Type: Unit Power`,i:654},h02C:{k:"unit",n:"Foundation",d:`Unlocked upgrades:
+1 level of Proof of Strength

Kodo Beast replaces Wyvern
Air Unit (Melee)
+15% attack rate
+300 HP
+3 armor
Abilities:
Fear Aura (Disable Aura)
(20% damage reduction)
Upgrades used:
Melee Weapons
Arcanite Armor
Crucial Hit
Indomitable Will
Fire Shatter

Type: Unit Power`,i:338},h02D:{k:"unit",n:"Pandaren Sage",d:`Support Unit
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:655},h02E:{k:"bonus",n:"Pandaren Sage",d:`Unlocked upgrades:
+1 level of Ying and Yang

Pandaren Sage replaces Owl Rider
Support Unit (Ground/Range)
+15% attack rate
+300 HP
Abilities:
Chi Power (Support Spell)
(+10% dmg, +2 HP reg in 600 AoE for 20 sec)
Spell Shield (Support Spell)
(blocks 150 spell damage)
(affects organic units only)
(doesn't affect Special unit)
Upgrades used:
Elemental Mix
Pandarian Armor
Ying and Yang
Sharp Eye
Drunkmaster
WINE WINE

Type: Unit Power`,i:655},h02F:{k:"bonus",n:"Turtlerider",d:`Unlocked upgrades:
+1 level of Homing Missiles

Turtlerider replaces Firework Team
Siege Unit (Melee)
+60% attack rate
+1200 HP
+3 armor
Abilities:
Spiked Carapace (Passive Skill)
(60 damage to melee attacker)
Spell Resistance (Passive Skill)
(60% spell damage reduction)
(25% to block an attack)
Upgrades used:
Bamboo Stick
Pandarian Armor
Homing Missiles
WINE WINE
Fire Breath
Drunkmaster

Type: Late Game Push / Unit Power`,i:656},h02L:{k:"unit",n:"N'zoth",i:657},h02M:{k:"unit",n:"Yogg-Saron",i:657},h02N:{k:"unit",n:"Murloc Barrack (Lv1)",i:658},h02O:{k:"unit",n:"Elder One",i:657},h02Q:{k:"unit",n:"Goblin Demolisher",d:`Support Unit
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:659},h02R:{k:"bonus",n:"Orb of Darkness",d:`Increases Initiate, Scout, Oracle and Ravenguard attack rate by 7% and gives 10/20/30% chance to spawn Void Wisp on kill. Darkness Mastery also refreshes Void Wisp cooldowns
(upgrades together with Arakkoa Sanctuary)

Type: Unit Power`,i:476},h02S:{k:"bonus",n:"Goblin Demolisher",d:`Unlocked upgrades:
+1 level of Spere Parts

Goblin Demolisher replaces Zeppelin
Support Unit (Ground/Range)
+15% attack rate
+300 HP
Abilities:
It Just Works (Support Aura)
(+3 HP/sec regeneration aura)
(affects mechanical units only)
Field Modernization (Support Spell)
(give Pointy Rounds ability on target)
Upgrades used:
BOOMpowder
Leather Armor
BOOM Rounds
Spere Parts

Type: Unit Power`,i:659},h02T:{k:"unit",n:"C'thun",i:657},h02U:{k:"unit",n:"Murloc Barrack (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:658},h02V:{k:"unit",n:"Murloc Barrack (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:658},h02W:{k:"unit",n:"Murloc Barrack (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:658},h02X:{k:"bonus",n:"Talon Lords",d:`Unlocked upgrades:
+1 level of Darkness Enthroned

Talon Lord replaces Initiate
Melee Unit
+10% attack rate
+125 HP
Abilities:
Vampirism (Passive Skill)
(steals life equal to 25% of damage dealt)
Battle Rush (Self Spell)
(+30% damage for 10 sec)
Upgrades used:
Void Sword
Arakkoa Armor
Darkness Enthroned
Night's Embrace
Spell Resistance

Type: Early Push / Unit Power`,i:660},h02Y:{k:"bonus",n:"Source of Magic",d:`Unlocked upgrades:
+1 level of Nights Embrace

Icreases Arakkoa Sanctuary and Oracle mana by 10%. Unlocks upgrades for them inside this building. Reduces cooldowns of defensive Arakkoa Sanctuary spells by 30%

Type: Magic Power / Base Defence`,i:279},h02Z:{k:"bonus",n:"Yogg-Saron Mystery Box",d:`Unlocked upgrades:
+1 level of Stormstrike

Receive the BEST box. Only strong stuff. Highly recommend.

Type: Trolling / Unique Bonus/ Economy Boost`,i:661},h030:{k:"bonus",n:"Technological Breakthrought",d:`X0-Z9 replaces Attack Bot 2000

Special Unit (Melee/Mechanical)
Gets special items at Lv4/8/14/20
Role: Pusher

Can learn:
Flamethrower (Damage Spell)
325-475 damage in an area
(30 second cooldown)

Pocket Factory (Summoning Spell)
summons Goblin reinforcement every 15s
(60-90 second cooldown)

Heavy Bash (Passive Skill)
15-27% to stun for 1.4-2s

Overclocked (Self Spell)
20-50% bonus AS in 20s
(45 second cooldown)

Type: Late Game Push`,i:110},h031:{k:"unit",n:"Dimensional Portal",d:`Treasures left by Warlord of past long forgotten were discovered while raiding old ruins. It seems this item is extremely potent, but requires more power infusion, having lost majority of it to time. We are sure it's power will be very useful.

Type: Unique Bonus`,i:662},h032:{k:"bonus",n:"Veteran Scum",d:`Unlocked upgrades:
+1 level of Shield Training

Brigand replaces Enforcer
Melee Unit
+125 HP
+10% attack rate
Abilities:
Flurry (Self Spell)
(+20% attack rate for 15 sec)
Cleaving Strike (Passive Skill)
(15% for 30 dmg in 125 AoE)
Upgrades used:
Critical Strike
Steel Knives
Leather Armor
Shield Training
Field Upgrade

Type: Early Push / Unit Power`,i:663},h033:{k:"bonus",n:"Banished Sorcerers",d:`Unlocked upgrades:
+1 level of Bandit

Sorcerer replaces Wizard
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Divine Shield (Support Spell)
(+200 armor to friendly unit for 3/4/5/6 sec)
(affects non-Hero units only)
Upgrades used:
Black Magic (Upgrades Abilities)
Leather Armor
Shield Training
Field Upgrade

Type: Unit Power`,i:664},h034:{k:"bonus",n:"Dishonored Knights",d:`Unlocked upgrades:
+1 level of Inspiration Aura

Black Knight replaces Marauder
Siege Unit
+3 armor
+150 HP
Abilities:
Rallying Cry (Support Spell)
(+4 armor in 500 AoE)
(affects organic units only)
(does not affect Special unit)
Spell Resistance (Passive Skill)
(30% spell damage reduction)
Upgrades used:
Steel Knives
Leather Armor
Critical Strike
Inspiration Aura
Animal War Training
Field Upgrade

Type: Mid Game Push / Unit Power`,i:665},h035:{k:"bonus",n:"Stolen Relic",d:`Cursed Relic, capable of healing your units. It is activated by killing enemy heroes, or performing a blood ritual. The missing parts of the Relic can be stolen from other players, or bought on black market. The Relic is a powerful artefact, but beware, it's bloodlust is insatiable.

Type: Unit Utility / Unique Bonus`,i:33},h036:{k:"bonus",n:"Keeper Of The Emerald Dream",d:`Ysera replaces Kepereter

Hero Unit (Ranged)
-10% buy cooldown
Gets special items at Lv4/8/14/20
Role: Disabler

Can learn:
Greater Hex (Disable Spell)
disables unit for 3-9s
(doesn't affect Special unit)
(23-29 second cooldown)

Nightmare (Damage Spell)
250-400 damage
(900 area of effect)
(30 second cooldown)

Sleep Aura (Disable Aura)
9-15% attack, move slow
(doesn't affect Special unit)

Emerald Dream (Disable Spell)
8-20s stun
(900 area of effect)
(has half duration on Heroes)
(60 second cooldown)

Type: Hero Power`,i:112},h037:{k:"bonus",n:"Defender Of The Nation",d:`Iglarion replaces Eleret

Hero Unit (Melee)
-10% buy cooldown
Gets special items at Lv4/8/14/20
Role: Assassin

Can learn:
Battle Cry (Support Spell)
12-30% damage bonus
(400-700 area of effect)
(affects organic units only)
(80 second cooldown)

Berserk (Self Spell)
10-70% attack rate bonus
(60 second cooldown)

Masterful Parry (Self Spell)
blocks all attacks for 2 sec
(15-9 second cooldown)

Crucial Hit (Passive Skill)
20-50% for 5x damage, 2s stun
(doesn't affect Special unit)

Type: Hero Power`,i:111},h038:{k:"bonus",n:"Acolytes of Chaos",d:`Unlocked upgrades:
+1 level of Shadow Armor

Demon Worshipper replaces Defiler
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Acid Spitball (Damage Spell)
(400 damage to Air unit)
Healing Ward (Summoning Spell)
(8 HP/sec for 6/8/10/12 seconds)
Upgrades used:
Cursed Magic (Upgrades Abilities)
Corrupted Armor
Cursed Blood
Shadow Armor

Type: Unit Power`,i:666},h039:{k:"bonus",n:"The Portal To The Nightmare",d:`Unlocked upgrades:
+1 level of Toxic Fire

Obscure Dragon replaces Nightmare Dragon
Air Unit
+200 HP
Abilities:
Void Boulders (Damage Spell)
(deals 100 damage in 200 AoE)
Devour Magic (Disable Spell)
(dispels buffs in 150 AoE)
(restores 50 HP per buff)
Upgrades used:
Cursed Magic
Corrupted Armor
Toxic Fire

Type: Air Power / Anti Buff`,i:667},h03A:{k:"bonus",n:"Guardians Of The Cursed Forest",d:`Unlocked upgrades:
+1 level of Fertile Ground

Plague Treant replaces Corrupted Ancient Defender
Siege Unit (Melee)
+60% attack rate
+1200 HP
+3 armor
Abilities:
Sharp Branches (Self Spell)
(60 damage to melee attacker)
Strong Bark (Passive Skill)
(60% spell damage reduction)
(24% to block an attack)
Organic Harvest (Passive Skill)
(restore 50 HP on kill)
(affects organic units only)
Upgrades used:
Cursed Claws
Corrupted Armor
Critical Strike
Legendary Root System

Type: Late Game Push / Unit Power`,i:495},h03B:{k:"bonus",n:"Source of Magic",d:`Unlocked upgrades:
+1 level of Critical Strike

Icreases Corrupted Tree Of Life and Defiler mana by 10%. Unlocks upgrades for them inside this building. Reduces cooldowns of defensive Corrupted Tree Of Life spells by 30%.

Type: Magic Power / Base Defence`,i:80},h03C:{k:"bonus",n:"TrollTurtle",d:`Unlocked upgrades:
+1 level of Feral Roar

Troll Turtle replaces Beastrider
Siege Unit
+150 HP
+3 armor
Abilities:
Spiked Carapace (Passive Skill)
(20 dmg to melee attacker)
Upgrades used:
Feral Roar (also gives +0.75/1.5/2.25/3 HP/sec)
Arcanite Blades
Arcanite Armor
Mighty Blow
Impenetrable Hide

Type: Mid Game Push / Unit Power`,i:668},h03D:{k:"bonus",n:"Zombie",d:`Unlocked upgrades:
+1 level of Life Steal

Zombie replaces Ghoul
Melee Unit
+10% attack rate
2x unit spawn
-50% HP
Abilities:
Infectious Bite (Orb Power)
(10% to infect an enemy)
(affects organic units only)
(summons Zombie on death)
Neurotic Toxins (Passive Spell)
(deals 15 dmg on death in 175 AoE)
Upgrades used:
Unholy Strength
Unholy Armor
Disease Cloud
Life Steal
Impenetrable Flesh  (only spell resist)

Type: Early Push / Unit Power`,i:669},h03E:{k:"bonus",n:"Blood Mage",d:`Talnos replaces Kel'Thuzad

Hero Unit (Ranged)
-10% buy cooldown
Gets special items at Lv4/8/14/20
Role: Nuker

Talnos does not have abilities, but you can cast 12 different spells from bonus building. When Talnos gets 4/8/14 level, you get additional spells unlocked. The spells can be cast even if Talnos is stunned or silenced.`,i:115},h03F:{k:"unit",n:"Gybka",i:596},h03G:{k:"bonus",n:"The Hut Rising!",d:`Unlocked upgrades:
+1 level of High Population

After 180 seconds you can spawn Murloc Hut which pereodically spawn murlocs, after 15 seconds spawn huge wave of murlocs and disappears.
(can be upgraded inside this building)

Type: Unit Power / Unique Bonus`,i:670},h03H:{k:"unit",n:"Hunt",i:605},h03I:{k:"unit",n:"Drop Pod",i:605},h03J:{k:"bonus",n:"The King is Back!",d:`Thebis'Ahn replaces Bonelord

Special Unit (Melee)
Gets special items at Lv4/8/14/20
Role: Pusher
Can learn:
Scorpion infection (Summoning/Passive Skill)
summons 2 Scorpions for 60-90 sec
(10-16% for summon 1 on kill)

Screech (Disable Spell)
22-40% damage reduction
(affects organic units only)
(30 second cooldown)

Acid Splash (Damage Spell)
15-45 dmg/s, 4-10 armor penalty
(60 second cooldown)

Great Impale (Damage Spell)
250-400 damage, 3-9s stun
(45 second cooldown)

Type: Late Game Push`,i:579},h03K:{k:"bonus",n:"The Frozen Throne",d:`The Frozen Throne calls for it's best champions to come!

Type: Hero Power  / Unique Bonus`,i:671},h03L:{k:"bonus",n:"Lordaeron Knights",d:`Unlocked upgrades:
+1 level of Critical Strike

Lordaeron Knight replaces Knight
Siege Unit
+6 damage
+50 HP
Abilities:
Cleaving Attack (Passive Skill)
(15% area damage)
Dalaran Armor (Passive Skill)
(20% spell resistance)
Upgrades used:
Steel Swords
Steel Armor
Critical Strike
Animal War Training
Devotion Aura

Type: Mid Game Push / Unit Power`,i:650},h03M:{k:"bonus",n:"Nerubian Corruptor",d:`Unlocked upgrades:
+1 level of Web

Corruptor replaces Crypt Fiend
Ranged Unit
+20% attack rate
+75 HP
Abilities:
Parasite (Summoning Spell)
(10 dmg, spawn 1 Scarab for 60 sec)
(infected lasts for 60 sec)
(affects non-Hero units)
Acid Spitball (Damage Spell)
(400 damage to Air unit)
Upgrades used:
Unholy Strength
Unholy Armor
Web
Light Weight

Type: Strong Anti Air / Unit Power`,i:672},h03N:{k:"bonus",n:"Howling Banshees",d:`Unlocked upgrades:
+1 level of Crippling Frost
+1 level of Dead Animation

Banshee replaces Necromancer
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Dark Spirit (Sumonning Spell)
(1/2/3/4 spirits for 25 sec)
Upgrades used:
Necromancy (Upgrades Abilities)
Unholy Armor
Crippling Frost
Dead Animation

Type: Unit Power`,i:673},h03O:{k:"bonus",n:"Death Knight",d:`Unlocked upgrades:
+1 level of Corruption Aura
+1 level of Impenetrable Flesh

Death Knight replaces Abomination
Siege Unit
+100 HP
+2 armor
Abilities:
Death Coil (Support Spell)
(restores 125 HP to 1 friendly unit)
(if enemy is a target, deals 125 dmg instead)
(doesn't affect Special unit)
Unholy Aura (Support Aura)
(+2 HP/sec in 500 AoE)
Upgrades used:
Unholy Strength
Unholy Armor
Corruption Aura
Disease Cloud
Impenetrable Flesh
Life Steal

Type: Mid Game Push / Unit Power`,i:674},h03P:{k:"bonus",n:"The Dragonblight",d:`Unlocked upgrades:
+1 level of Soul Rip

Frost Wyrm replaces Gargoyle
Air Unit
+5% attack rate
+100 range
+8 damage
Abilities:
Dragon Heritage (Passive Skill)
(has Chaos attack type)
Freezing Aura (Disable Spell)
(-15% attack speed in 700 AoE)
(affects buildings as well)
Upgrades used:
Unholy Strength
Unholy Armor
Light Weight

Type: Air Power / Anti Building`,i:675},h03R:{k:"bonus",n:"Sphinx",d:`Unlocked upgrades:
+1 level of Light Weight

Sphinx replaces Gargoyle
Air Unit
+150 HP
+10% attack rate
Abilities:
Magic Surge (Orb Effect)
(deals 35 dmg in 200 AoE on attack)
(costs 50 mana)
Gory Kill (Passive Skill)
(scare units on kill in 200 AoE)
Devour Magic (Disable Spell)
(dispels any buffs in AoE)
(restores 30 mana for each)
Upgrades used:
Unholy Strength
Unholy Armor
Light Weight

Type: Air Power / Anti Buff`,i:676},h03S:{k:"bonus",n:"Heap of Flesh",d:`Unlocked upgrades:
+1 level of Disease Cloud

Flesh Giant replaces Meat Wagon
Siege Unit (Melee)
+60% attack rate
+1200 HP
+3 armor
Abilities:
Carrion Swarm (Damage Spell)
(125 damage in a line)
Spell Resistance (Passive Skill)
(60% spell damage reduction)
(25% to block an attack)
Upgrades used:
Unholy Strength
Unholy Armor
Disease Cloud
Corruption Aura

Type: Late Game Push / Unit Power`,i:677},h03U:{k:"bonus",n:"Advanced Necromancy",d:`The Scourge gained access to many powerful sources of necrotic power, which in turn made their casters capable of raising even more undead soldiers!

Type: Unique Bonus`,i:678},h03Y:{k:"unit",n:"Foundation Undead",d:"Upgrades into other structures.",i:338},h04P:{k:"unit",n:"Living Rock",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:679},h0BQ:{k:"bonus",n:"Corrupted Rangers",d:`Unlocked upgrades:
+1 level of Vorpal Daggers

Demon Archer replaces Succubus
Ranged Unit
+75 range
+8 damage
Abilities:
Soulrender (Disable Spell)
(-6 armor to target for 30 sec)
(affects Heroes only)
Multishot (Orb Effect)
(can hit 3 targets)
Upgrades used:
Corrupted Strength
Corrupted Armor
Vorpal Daggers
Soul Harvest
Soul Collapse

Type: Unit Power`,i:680},h0RU:{k:"bonus",n:"Thieves' Guild",d:`Choose among 2 paths of how to use the power of the Relic you found
(mana bar = enemy Heroes killed, a new stage every 5 kills)

Type:  Unique Bonus`,i:681},halt:{k:"bonus",n:"Air Fortress",d:`Unlocked upgrades:
+1 level of BOOM Rounds

Airship replaces Zeppelin
Air Unit
+10% attack rate
+200 HP
Abilities:
AA Heatseekers (Damage Spell)
(400 damage to Air unit)
Last Landing (Passive Skill)
(drops 1 Demolition Team on death)
Upgrades used:
BOOMpowder
Leather Armor
BOOM Rounds
Spere Parts

Type: Air Power / Anti Air`,i:682},harm:{k:"bonus",n:"Siege Engines",d:`Unlocked upgrades:
+1 level of Composite Armor

Siege Engine replaces Steam Tank
Siege Unit
+125 HP
Abilities:
Hand Job (Passive Skill)
(45 dmg in 300 AoE on death)
Handmade Armor (Passive Skill)
(blocks 20 damage)
(20% Spell Resistanse)
(has 20 charges)
Upgrades used:
Gunpowder
Mithril Armor
Missile Launchers
Composite Armor
Advanced Guns
Rocket Barrage
Spare Parts

Type: Mid Game Push / Unit Power`,i:683},hars:{k:"bonus",n:"Source of Magic",d:`Icreases Castle and Mage mana by 10%. Unlocks upgrades for them inside this building. Reduces cooldowns of defensive Castle spells by 30%.

Type: Magic Power / Base Defence`,i:279},hbar:{k:"bonus",n:"Elite Knights",d:`Unlocked upgrades:
+1 level of Devotion Aura

Gives 30/50/70% chance that Knight will dismount when his horse is killed. Unmounted Knight has the same damage and health but reduced evasion. It can use Critical Strike and Devotion Aura upgrades.
(can be upgraded inside this building)

Type: Mid Game Push / Unit Power`,i:684},hbew:{k:"unit",n:"Mortar Buggy",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:685},hbla:{k:"bonus",n:"Wildhammer Clan",d:`Replaces Zealot on Barbarian, Rifleman on Axethrower and Steam Tank on Bear Rider.
Wildhammer Dwarves have all racial advantages without weaknesses.

Barbarian
Abilities:
Bash (Passive Skill)
(20% to deal 20 bonus dmg and stun for 0.5 sec)
Spiked Shield (Passive Skill)
(25 melee damage return)

Axethrower
Abilities:
Critical Hit (Passive Skill)
(20% to deal 2x dmg)

Bear Rider
Abilities:
Block (Passive Skill)
(20% to block 20 dmg)
Deafening Roar (Damage Spell)
(50 dmg in 250 AoE, 10% slow for 5 sec)

Research: Combat Training (in Towers, replaces Grenade Kit)

Type: Early Push / Unit Power`,i:686},hboq:{k:"unit",n:"Assault Buggy",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:687},hbot:{k:"unit",n:"Siege Engine",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:683},hbsh:{k:"unit",n:"Dark Iron War Machine",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:688},hcas:{k:"bonus",n:"Mega Nerd",d:`Unlocked upgrades:
+1 level of KABOOM

Tech Geek replaces Brawler
Melee Unit
+10% attack rate
+125 HP
Abilities:
Si-Fi Blades (Passive Skill)
(10% to do 25 damage)
Si-Fi Shield (Passive Skill)
(20% to block an attack)
Gold Disappearance (Passive Skill)
(waste 3/6/9/12 gold from kill)
Upgrades used:
Scrap Salvage (Upgrades Abilities)
Mylee Wypons
Leather Armor
Got Wrencz

Type: Early Push / Unit Power`,i:689},hcth:{k:"unit",n:"Battle Priest",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:690},hctq:{k:"unit",n:"Iron Guardian",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:691},hctw:{k:"bonus",n:"Iron Guardians",d:`Unlocked upgrades:
+1 level of Rune Mastery

Iron Guardian replaces Battle Priest
Spellcaster
-10% Spell Cooldown
+25 HP
+100 MP
Abilities:
Rune Golem (Summoning Spell)
(summons Rune Golem)
(deals 30 dmg in 200 AoE on death)
Petrify (Disable Spell)
(stuns 1 unit for 10 seconds)
(doesn't affect Heroes)
Upgrades used:
Rune Magic
Mithril Armor
Shiny Treasure
Rune Mastery

Type: Early Push / Unit Power`,i:691},hdhw:{k:"unit",n:"Dragonhawk Rider",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:692},hfoo:{k:"unit",n:"Footman",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:693},hgra:{k:"bonus",n:"Flying Machines",d:`Unlocked upgrades:
+1 level of Rocket Barrage

Flying Machine replaces Gyrocopter
Air Unit
+200 HP
Abilities:
AA Heatseekers (Damage Spell)
(400 damage to Air unit)
Gatling Gun (Passive Skill)
(+70% attack rate after a kill)
Upgrades used:
Gunpowder
Mithril Armor
Flaming Rounds
Advanced Guns
Missile Launchers
Rocket Barrage
Composite Armor
Spare Parts

Type: Air Power / Anti Air`,i:694},hgry:{k:"unit",n:"Gryphon Rider",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:695},hgtw:{k:"bonus",n:"Pegasus",d:`Unlocked upgrades:
+1 level of Storm Hammers

Pegasus replaces Gryphon Rider
Air Unit
+250 HP
+125 range
+16 damage
+4 armor
Abilities:
Spear Strike (Passive Skill)
(50% to deal 400 extra damage)
(Affects air units only)
Triumphant State (Self Spell)
(+35% AS for 10 sec)
Upgrades used:
Steel Swords
Steel Armor
Animal War Training
Storm Hammers

Type: Air Power`,i:638},hgyr:{k:"unit",n:"Gyrocopter",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:696},hhes:{k:"unit",n:"Zealot",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:697},hkni:{k:"unit",n:"Knight",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:684},hlum:{k:"bonus",n:"Goblin Shooter",d:`Unlocked upgrades:
+1 level of Got Wrencz

Goblin Shooter replaces Engineer
Range Unit
+20% attack rate
+75 HP
+8 damage
Abilities:
Found on Ground ammo (Orb Effect)
(-3/-5/-7/-9/-12 armor reduction for 6 sec)
(does not affect Special unit)
(has half duration on Heroes)
PUR Gel (Disable Spell)
(dispels buffs, slows for 5s)
Upgrades used:
Got Wrencz (Upgrades Abilities)
BOOMpowder
Leather Armor
Pointy Rounds

Type: Unit Power`,i:698},hmil:{k:"unit",n:"Rifleman",i:699},hmpr:{k:"unit",n:"Strider",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:700},hmtt:{k:"unit",n:"Steam Tank",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:701},hrif:{k:"unit",n:"Rifleman",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:702},hrtt:{k:"unit",n:"Ballista",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:703},hshy:{k:"unit",n:"Shipyard",i:704},hsor:{k:"unit",n:"Sorceress",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:705},hspt:{k:"unit",n:"Guardian",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:706},hvlt:{k:"bonus",n:"Arcane Academy",d:`Khadgar replaces Antonidas

Hero Unit (Ranged)
-10% buy cooldown
Gets special items at Lv4/8/14/20
Role: Hybrid (Nuker/Disabler)

Can learn:
Magic Surge (Damage Spell)
225-375 damage in a line
(700-1000 wave distance)
(30 second cooldown)

Mass Hex (Disable Spell)
hexes enemies in 400 AoE for 4-10s
(has half duration on Heroes)
(doesn't affect Special unit)
(45 second cooldown)

Dancing Flames (Passive Skill)
40-100 dmg every 1s

Magic Nova (Damage Spell)
200-350 damage in an area
(30 second cooldown)

Type: Hero Power`,i:142},hwat:{k:"unit",n:"Ancient Water Elemental",i:103},hwt2:{k:"unit",n:"Ancient Water Elemental",i:103},hwt3:{k:"unit",n:"Ancient Water Elemental",i:103},hwtw:{k:"bonus",n:"Templar Order",d:`Unlocked upgrades:
+1 level of Animal War Training

Reduces spell damage to Footman, Crossbowman, Mage and Knight by 20%, increases their hit points by 25 and armor by 2

Type: Anti Magic / Unit Power`,i:707},"legacy0:AM2t":{k:"upgrade",n:"Pick Aura",d:"Lets you to choose Aura.",i:1037},"legacy0:R05Q":{k:"upgrade",n:"Basic Dragon Lance",d:`Gives:
+8 Black Drake damage
+12 Black Dragon damage
+15 Draconid Tower damage
+15 Barracks damage`,i:351},"legacy0:RM1f":{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Oracle damage
-10% Oracle spell cooldown
Concussion +10% chance to miss
Slow Poison +2 damage and -5 mana cost
Shadow Strike +25 damage
Final Sacrifice -25 mana cost`,i:332},"legacy0:RM1g":{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Sorceress damage`,i:300},"legacy0:RM1j":{k:"upgrade",n:"Bloodhoof Veterans",d:"Increase chance to 10%",i:476},"legacy0:RM1l":{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Brewmaster damage
-10% Brewmaster spell cooldown
Healing Wave +1 bounce
Blessed Lands +2.5% attack rate, +2 hp regeneration, +2.5% attack damage and +2 armor
Nature Blast +50 damage`,i:332},"legacy0:x00z":{k:"unit",n:"Dark Spirit",i:596},"legacy0:x010":{k:"unit",n:"Basic Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},"legacy0:x011":{k:"unit",n:"Small Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},"legacy0:x012":{k:"bonus",n:"Large Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},"legacy0:x013":{k:"unit",n:"Medium Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},"legacy0:x014":{k:"unit",n:"Colossal Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},"legacy0:x016":{k:"unit",n:"Basic Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},"legacy0:x018":{k:"unit",n:"Large Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},"legacy0:x019":{k:"unit",n:"Colossal Golem",d:`Forged Unit
Strong Vs Melee Unit
Weak Vs Spellcaster`,i:997},"legacy0:x01a":{k:"unit",n:"Golem",d:`Summoned Unit (Melee)
Strong Vs Ground Units
Weak Vs Air, Heroes

Summoned by: Inferno, Abyssal Guards

Empowered by Abyssal Guards:
Lv2: Chaotic Attack - 225 AoE splash
Lv3: +300 HP, +15% attack speed
Lv4: 60% spell resist, 25% to block an attack`,i:997},"legacy0:x01b":{k:"unit",n:"Golem",d:`Summoned Unit (Melee)
Strong Vs Ground Units
Weak Vs Air, Heroes

Summoned by: Inferno, Abyssal Guards

Empowered by Abyssal Guards:
Lv2: Chaotic Attack - 225 AoE splash
Lv3: +300 HP, +15% attack speed
Lv4: 60% spell resist, 25% to block an attack`,i:997},"legacy0:x01c":{k:"unit",n:"Golem",d:`Summoned Unit (Melee)
Strong Vs Ground Units
Weak Vs Air, Heroes

Summoned by: Inferno, Abyssal Guards

Empowered by Abyssal Guards:
Lv2: Chaotic Attack - 225 AoE splash
Lv3: +300 HP, +15% attack speed
Lv4: 60% spell resist, 25% to block an attack`,i:997},"legacy0:x01d":{k:"unit",n:"Golem",d:`Summoned Unit (Melee)
Strong Vs Ground Units
Weak Vs Air, Heroes

Summoned by: Inferno, Abyssal Guards

Empowered by Abyssal Guards:
Lv2: Chaotic Attack - 225 AoE splash
Lv3: +300 HP, +15% attack speed
Lv4: 60% spell resist, 25% to block an attack`,i:997},"legacy0:x01z":{k:"unit",n:"Catapult",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:719},"legacy0:x02c":{k:"other",n:"Flames Totem",i:294},"legacy0:x02d":{k:"unit",n:"Flames Totem",i:294},"legacy0:x02e":{k:"unit",n:"Flames Totem",i:294},"legacy0:x02f":{k:"unit",n:"Flames Totem",i:294},"legacy0:x02j":{k:"unit",n:"Shadow",i:596},"legacy0:x02k":{k:"unit",n:"Dark Spirit",i:596},"legacy0:x02z":{k:"other",n:"Voidwraith",i:467},"legacy0:x02{":{k:"other",n:"Voidwalker",i:596},"legacy0:x02|":{k:"unit",n:"Nether Dragon",i:773},"legacy1:AM2s":{k:"upgrade",n:"Azure Focus",i:289},"legacy1:R05Q":{k:"upgrade",n:"Basic Dragon Lance",d:`Gives:
+8 Black Drake damage
+12 Black Dragon damage
+15 Draconid Tower damage
+15 Barracks damage`,i:351},"legacy1:x00o":{k:"unit",n:"Voidwraith",i:467},"legacy1:x00p":{k:"unit",n:"Voidwalker",i:596},"legacy1:x00q":{k:"unit",n:"Nether Dragon",i:773},"legacy1:x026":{k:"other",n:"Pandarian Hall (Lv2)",i:667},"legacy1:x027":{k:"other",n:"Pandarian Hall (Lv3)",i:263},"legacy1:x028":{k:"other",n:"Pandarian Hall (Lv4)",i:263},"legacy1:x02n":{k:"other",n:"Arakkoa Hall (Lv2)",i:596},"legacy1:x02o":{k:"other",n:"Arakkoa Hall (Lv3)",i:596},"legacy1:x02p":{k:"other",n:"Arakkoa Hall (Lv4)",i:743},n000:{k:"unit",n:"Voodoo Ward",i:708},n001:{k:"unit",n:"Voodoo Ward",i:708},n005:{k:"unit",n:"Totem of Might",i:223},n006:{k:"unit",n:"Totem of Might",i:223},n007:{k:"unit",n:"Totem of Might",i:223},n008:{k:"unit",n:"Totem of Might",i:223},n00A:{k:"bonus",n:"Royal Guard",d:`Unlocked upgrades:
+1 level of Battle Wisdom
+1 level of Adaptation

Royal Guard replaces Ravenguard
Siege Unit
+3 armor
+150 HP
Abilities:
Void Slash (Passive Skill)
(25% to deal 30 damage in 175 AoE)
Upgrades used:
Void Sword
Arakkoa Armor
Deep Slash
Adaptation
Night's Embrace
Spell Resistance

Type: Mid Game Push / Unit Power`,i:709},n00B:{k:"bonus",n:"Veilweaver",d:`Unlocked upgrades:
+1 level of Void Wisp

Veilweaver replaces Voron
Air Unit
+200 HP
Abilities:
Void Burst (Passive Skill)
(50% to deal 400 extra damage)
(Affects air units only)
Revenge (Damage Spell)
(Deals 150 dmg in 200 AoE around the killer)
Upgrades used:
Void Magic
Arakkoa Armor
Night's Embrace
Spell Resistance
Winged Arrows

Type: Air Power`,i:710},n00C:{k:"bonus",n:"Highborn Scouts",d:`Unlocked upgrades:
+1 level of Winged Arrows

Highborn Scouts replaces Scout
Ranged Unit
+20% attack rate
+75 HP
Abilities:
Crucial Hit (Passive Skill)
(20% for 30 damage, 0.8s stun)
(affects organic units only)
(has half duration on Heroes)
(doesn't affect Special unit)
Multishot (Passive Spell)
(20% to attack 2 extra targets)
Upgrades used:
Void Arrows
Arakkoa Armor
Winged Arrows
Night's Embrace
Spell Resistance

Type: Unit Power`,i:711},n00D:{k:"bonus",n:"Exalted Oracle",d:`Unlocked upgrades:
+1 level of Darkness Master

Exalted Oracle replaces Oracle
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Orb of Fire (Orb Effect)
(10/15/20/25/30% for 40 area dmg)
(slows units for 0.3s)
Healing Shadow (Healing Spell)
(75/100/125/150/175 HP to a friendly unit)
Upgrades used:
Void Magic (Upgrades Abilities)
Arakkoa Armor
Darkness Master
Night's Embrace
Spell Resistance

Type: Unit Power`,i:712},n00E:{k:"bonus",n:"Kesha",d:`Unlocked upgrades:
+1 level of Magic Shuriken

Kesha replaces Shui
Ranged Unit
+20% attack rate
+75 HP
Abilities:
Spell Steal (Disable Spell)
(steals buffs from enemy units)
Spell Reflection (Disable Spell)
(Returns debuffs to enemy units)
Upgrades used:
Elemental Mix
Pandarian Armor
Magic Shuriken (10% damage loss per bounce)
Sharp Eye
WINE WINE

Type: Unit Power`,i:713},n00F:{k:"bonus",n:"Tamers of Felhounds",d:`Satyr Beastmaster replaces Knight Of Nightmares
Siege Unit (Range)
+300 range
-3 armor
-150 HP
Abilities:
Corrupted Pets (Summoning Spell)
(summons 2 Vile Hounds)
(can be used only once)
Upgrades used:
Curse Blade
Corrupted Armor
Cursed Blood

Type: Mid Game Push / Unit Power`,i:714},n00G:{k:"bonus",n:"Jinto",d:`Unlocked upgrades:
+1 level of Fire Breath

Jinto replaces Polo
Siege Unit
+3 armor
+150 HP
Abilities:
Drunk Reaction (Passive Skill)
(20% chance for 20 dmg)
(150 area of effect)
(when taking damage)
Spell Resistance (Passive Skill)
(20% spell resistance)
Upgrades used:
Fire Breath
Bamboo Stick
Pandarian Armor
Ying and Yang
Drunkmaster
WINE WINE

Type: Mid Game Push / Unit Power`,i:715},n00H:{k:"bonus",n:"Bronze Dragon",d:`Unlocked upgrades:
+1 level of Sharp Eye

Bronze Dragon replaces Owl Rider
Air Unit
+200 HP
Abilities:
Lightning Attack (Orb Effect)
(15% to deal 100 damage to 4 units)
Upgrades used:
Elemental Mix
Pandarian Armor
Sharp Eye
Drunkmaster
WINE WINE

Type: Air Power`,i:716},n00I:{k:"bonus",n:"Pandaren Stealth",d:`Unlocked upgrades:
+1 level of WINE WINE

Reduces spell damage to Mushi, Shui, Brewmaster and Polo by 20% and increases HP by 25. Your units become invisible.

Type: Anti Magic Damage / Unit Power`,i:717},n00J:{k:"bonus",n:"Masha",d:`Unlocked upgrades:
+1 level of Battle Trophies

Masha replaces Mushi
Melee Unit
+10% attack rate
+125 HP
Abilities:
Hammer (Passive Skill)
(20% to do 25 dmg, stuns 1 sec, 0.5 sec for heroes)
Inner Vitality (Self Spell)
(Heals 200 HP over 10s)
Upgrades used:
Bamboo Stick
Pandarian Armor
Battle Trophies
Drunkmaster
WINE WINE

Type: Early Push / Unit Power`,i:718},n00K:{k:"bonus",n:"Catapult",d:`Unlocked upgrades:
+1 level of Drunkmaster

Catapult replaces Firework Team
Siege Unit (Range)
+55% attack rate
+800 HP
Abilities:
Burning Fireworks (Damage Spell)
(-4 armor and 20 dmg/s for 15 sec)
(affects buildings only)
Cannonball Rain (Damage Spell)
(150 damage in 300 AoE)
Upgrades used:
Elemental Mix
Pandarian Armor
Homing Missiles
Drunkmaster

Type: Late Game Push / Unit Power`,i:719},n00L:{k:"unit",n:"Thunderhorn Warrior",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:720},n00M:{k:"unit",n:"Naga-Witch",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:624},n00N:{k:"unit",n:"Fel Orc Spearthrower",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:721},n00O:{k:"unit",n:"Mushi",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:722},n00P:{k:"unit",n:"Masha",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:718},n00Q:{k:"unit",n:"Owl Rider",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:723},n00R:{k:"unit",n:"Bronze Dragon",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:716},n00S:{k:"bonus",n:"Good Commander",d:`Unlocked upgrades:
+1 level of Instilling Fear

Satyr Leader replaces Knight Of Nightmares
Siege Unit
+3 armor
+150 HP
Abilities:
Cleaving Attack (Passive Skill)
(20-32% to deal 20-40 damage in 175 AoE)
Upgrades used:
Instilling Fear (Upgrades Abilities)
Curse Blade
Corrupted Armor
Cursed Blood

Type: Mid Game Push / Unit Power`,i:724},n00T:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},n00U:{k:"unit",n:"Black Dragon",d:`Summoned Unit (Melee)
Strong Vs Ground Units
Weak Vs Air, Heroes

Summoned by: Inferno, Abyssal Guards

Empowered by Abyssal Guards:
Lv2: Chaotic Attack - 225 AoE splash
Lv3: +300 HP, +15% attack speed
Lv4: 60% spell resist, 25% to block an attack`,i:725},n00V:{k:"unit",n:"Lizardman Archer",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:726},n00W:{k:"unit",n:"Dragon Fly Stinger",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:727},n00X:{k:"unit",n:"Elite Ambusher",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:728},n00Y:{k:"bonus",n:"Darkbreed Assassins",d:`Unlocked upgrades:
+1 level of Devour

Darkbreed Assassins replaces Draconid Warrior
Melee Unit
+10% attack rate
+125 HP
Abilities:
Assassins Dexterity (Passive Skill)
(10% evasion)
Cleaving Slash (Passive Skill)
(15% to deal 40 damage in 125 AoE)
Upgrades used:
Draconid Blade
Dragon Scale
Devour
Dragon's Blood
Dragon Hide

Type: Early Push / Unit Power`,i:589},n00Z:{k:"bonus",n:"Elite Ambushers",d:`Unlocked upgrades:
+1 level of Enkindling

Ambushers replaces Draconid Archer
Ranged Unit
+20% attack rate
+75 HP
Abilities:
Critical Strike (Passive Skill)
(25% to deal 2.5x damage)
Sniper Shot (Damage Spell)
(75 damage, -15% speed for 10s)
(30 second cooldown)
Upgrades used:
Draconid Blade
Draconid Scales
Enkindling
Devour
Dragon Hide
Melting Armour

Type: Unit Power`,i:728},n010:{k:"unit",n:"Lavablood Chosen",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:729},n011:{k:"bonus",n:"Lavablood Chosen",d:`Unlocked upgrades:
+1 level of Dragon Scale Shield

Lavablood Chosen replaces Draconid Champion
Siege Unit
+3 armor
+150 HP
Abilities:
Rallying Cry (Support Spell)
(+4 armor in 500 AoE)
(affects organic units only)
(does not affect Special unit)
Molten Reaction (Passive Skill)
(20% chance for 20 dmg)
(150 area of effect)
(when taking damage)
Upgrades used:
Draconid Blade
Draconid Scale
Devour
Dragon Scale Shield
Dragon Hide
Dragon's Blood

Type: Mid Game Push / Unit Power`,i:729},n012:{k:"unit",n:"Ancient Drake",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:730},n013:{k:"bonus",n:"Ancient Drakes",d:`Unlocked upgrades:
+1 level of Melting Armour

Ancient Drakes replaces Black Drake
Air Unit
+10% attack rate
+200 HP
Abilities:
Ancient Fury (Passive Skill)
(15% to deal 2x damage)
Spell Block (Self Spell)
(Blocks targeted ability every 5 sec)
Upgrades used:
Draconid Fire
Draconid Scale
Dragon's Blood
Melting Armour
Dancing Fire

Type: Air Power`,i:730},n014:{k:"bonus",n:"Fire Cult Shamans",d:`Unlocked upgrades:
+1 level of Lurking Stalker

Fire Cult Shamans replaces Draconid Mage
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Fireball (Damage Spell)
(300-400 damage to Air unit)
Fire Spark (Passive Spell)
(10/15/20% for 6/8/10 dmg/s, 2/3/4 armor penalty)
(splashes in 200 AoE for 5 seconds)
Upgrades used:
Corrupted Dragon (Upgrades Abilities)
Dracon Scales
Tempest Sorcery
Dragon Hide

Type: Unit Power`,i:731},n015:{k:"unit",n:"Fire Cult Shaman",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:731},n016:{k:"bonus",n:"Galakrond",d:`Galakrond gets his artifacts

Special Unit (Melee)
Gets special items at Lv4/8/14/20/24/28
Role: Hybrid

Type: Late Game Push / Unique Bonus`,i:571},n017:{k:"unit",n:"Demon Archer",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:680},n018:{k:"bonus",n:"Death In The Shadow",d:`Unlocked upgrades:
+1 level of Cursed Blood

Satyr Assassin replaces Soul Stealer
Melee Unit
+10% attack rate
+125 HP
Abilities:
Shadow Strike (Damage Spell)
(65 dmg and 20% slow for 15 sec)
(affects organic units only)
(affects non-Hero units only)
Assasins Dexterity (Pasive Skill)
(evasion increased by 10%)
Upgrades used:
Curse Blade
Corrupted Armor
Cursed Blood

Type: Early Push / Unit Power`,i:732},n019:{k:"unit",n:"Healing Ward",i:733},n01A:{k:"unit",n:"Bandit",i:339}};var so={Ropg:{k:"upgrade",n:"Brass Blades (Lv1)",d:`Gives:
+4 Grunt damage
+6 Raider damage
+15 Barracks damage
+20 Fortress damage`,i:543},Ropm:{k:"upgrade",n:"Spiked Barricades (Lv1)",d:`Gives:
Voodoo Lounge
(Grants 25 gold every 30 seconds)
Spiked Barricades
(Deals 25 dmg to melee attacker)
+500 Building hit points
+1 Building armor`,i:544},Rora:{k:"upgrade",n:"Brass Ranged Weapons (Lv1)",d:`Gives:
+4 Scout damage
+8 Wind Rider damage
+12 Catapult damage
+8 Crossbow Tower damage`,i:309},Rorb:{k:"upgrade",n:"Taste for Blood (Lv1)",d:`Gives: individual Hero empowerment on Hero kill
Affects: Your Heroes
(Rexxar, Samuro, Thrall, Kor'Gall accordingly)

Lv1: +125 HP, +6 dmg, +0.2 MP regen, +3 dmg
Lv2: +250 HP, +9 dmg, +0.4 MP regen, +6 dmg
Lv3: +375 HP, +12 dmg, +0.6 MP regen, +9 dmg
Lv4: +500 HP, +15 dmg, +0.8 MP regen, +12 dmg`,i:545},Rosp:{k:"upgrade",n:"Spiked Barricades (Lv1)",d:`Gives:
War Mill
(Grants 25 gold every 30 seconds)
Spiked Barricades
(Deals 25 dmg to melee attacker)
+500 Building hit points
+1 Building armor`,i:546},Rotr:{k:"upgrade",n:"Brass Armor (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:547},Rovs:{k:"upgrade",n:"Slow Poison (Lv1)",d:`Gives: deals damage over time
Affects: Scout and Wind Rider
(affects organic units only)

Lv1: 6 damage/sec for 10 seconds
Lv2: 12 damage/sec for 12 seconds
Lv3: 18 damage/sec for 14 seconds
Lv4: 24 damage/sec for 16 seconds`,i:503},Rowd:{k:"upgrade",n:"Voodoo (Lv1)",d:`Gives:
Witch Doc can cast Healing Wave
Heals 60 HP for 2 units
(affects organic units only)
+12 Witch Doc damage
+0.5 MP/sec Witch Doc mana reg
+24 Batrider damage`,i:548},Rows:{k:"upgrade",n:"Brass Spearheads (Lv1)",d:`Gives:
+4 Headhunter damage
+4 Wardbearer damage
+15 Spear Tower damage
+15 Voodoo Hut damage`,i:549},Rowt:{k:"upgrade",n:"Spiritism (Lv1)",d:`Gives:
Medium can cast Spirit Protection
20% physical dmg reduction in 200 AoE
(affects organic units only)
(affects non-Hero units only)
+12 Medium damage
+0.5 MP/sec Medium mana reg
+45 Tribal Totem damage`,i:550},Ruac:{k:"upgrade",n:"Plague (Lv1)",d:`Gives:
+15 Ziggurat damage
+15 Graveyard damage
+20 Necropolis damage`,i:551},Ruar:{k:"upgrade",n:"Corrupted Armor (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:552},Ruba:{k:"upgrade",n:"Fel Magic (Lv1)",d:`Gives:
Diabolist can cast Death Coil
Instantly heals unit for 125 HP
(affects organic units only)
(affects non-Hero units only)
+12 Diabolist damage
+0.5 MP/sec Diabolist mana reg`,i:553},Rubu:{k:"upgrade",n:"Gate (Lv1)",d:`Gives:
+12 Juggernaut damage
+15 Chaos Tower damage
+15 Chaos Spire damage
+20 Chaos Citadel damage`,i:554},Rucr:{k:"upgrade",n:"Soul Harvest (Lv1)",d:`Gives: stacking buffs on kills
Affects: Felguard, Succubus, Man'ari Diabolist, Fel Stalker, Infernal

Lv1: gain +3 HP/sec, max 1 stacks
Lv2: also gain +6 dmg, max 1 stacks
Lv3: also gain +2 armor, max 2 stacks
Lv4: also gain +6% AS, max 2 stacks`,i:555},Ruex:{k:"upgrade",n:"Cursed Stones (Lv1)",d:`Gives:
Soul Refinery
(Grants 25 gold every 30 seconds)
Decay Aura
(Deals 10 dmg/sec)
+500 Building hit points
+1 Building armor`,i:556},Rufb:{k:"upgrade",n:"Cursed Stones (Lv1)",d:`Gives:
Sacrificial Pit
(Grants 25 gold every 30 seconds)
Decay Aura
(Deals 10 dmg/sec)
+500 Building hit points
+1 Building armor`,i:557},Rugf:{k:"upgrade",n:"Cursed Stones (Lv1)",d:`Gives:
Chaos Forge
(Grants 25 gold every 30 seconds)
Decay Aura
(Deals 10 dmg/sec)
+500 Building hit points
+1 Building armor`,i:558},Rume:{k:"upgrade",n:"Corrupted Strength (Lv1)",d:`Gives:
+4 Felguard damage
+4 Succubus damage
+6 Fel Stalker damage
+8 Destroyer damage`,i:559},Rune:{k:"upgrade",n:"Necromancy (Lv1)",d:`Gives:
Necromancer can cast Raise Dead
Raises Skeleton Warrior for 20s
+12 Necromancer damage
+0.5 MP/sec Necromancer mana reg`,i:560},Rupc:{k:"upgrade",n:"Disease Cloud (Lv1)",d:`Gives: damage/sec in 175 AoE
Affects: Ghoul and Abomination

Lv1: 8 damage per second
Lv2: 16 damage per second
Lv3: 24 damage per second
Lv4: 32 damage per second`,i:561},Rupm:{k:"upgrade",n:"Fel Magic (Lv1)",d:`Gives:
Warlock can cast Cripple
Reduces unit's damage by 25%
(affects organic units only)
(affects non-Hero units only)
+12 Warlock damage
+24 Ogre Magi damage
+0.5 MP/sec Warlock and Ogre Magi mana reg`,i:553},Rura:{k:"upgrade",n:"Gate (Lv1)",d:`Gives:
+12 Infernal Contraption damage
+15 Burrow damage
+15 Portal damage
+20 Keep damage`,i:554},Rusf:{k:"upgrade",n:"Wicked Armor (Lv1)",d:`Gives:
+20 Unit hit points
+2 Unit armor`,i:562},Rusl:{k:"upgrade",n:"Thorium Weapons (Lv1)",d:`Gives:
+4 Slasher damage
+4 Crossbowman damage
+6 Raider damage`,i:563},Rusm:{k:"upgrade",n:"Thorium Armor (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:564},Rusp:{k:"upgrade",n:"Abyssal Guards (Lv1)",d:`Gives: improves the Abyssal summon
Affects: Heroes

Lv1: has Abyssal Summon (summoning spell)
heroes can summon one Abyssal for 45s
Lv2: has Chaotic Abyssals (area splash)
(gains Chaotic Attack ability)
Lv3: has Empowered Abyssals (bonus stats)
(gains +300 HP and +15% attack speed)
Lv4: has Warded Abyssals (block and resist)
(gains 60% spell resist and 25% to block an attack)`,i:565},Ruwb:{k:"upgrade",n:"Wicked Strength (Lv1)",d:`Gives:
+4 Ghoul damage
+4 Crypt Fiend damage
+6 Abomination damage
+8 Gargoyle damage
+12 Meat Wagon damage`,i:566},Rwdm:{k:"upgrade",n:"Brass Armor (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:536},U00A:{k:"hero",n:"The Steelbender",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
War Stomp (Damage Spell)
175-325 damage, 2.5-4s stun
(250-400 area of effect)
(30 second cooldown)

Howl of Terror (Disable Spell)
12-30% damage reduction
(affects organic units only)
(45 second cooldown)

Aura of Thirst (Disable Aura)
1-7 MP/sec reduction
(affects organic units only)
(doesn't affect Special unit)

Hardened Scales (Passive Skil)
16-40% to block an attack
(8-20% if attacked by Special Unit)

Draconic Regeneration (Self Spell)
1200 HP over 12s
(Kings of Slaughter Lv1)`,i:567},U00B:{k:"hero",n:"Matriarch",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Assassin

Can learn:
Fire Grenade (Damage Spell)
Deals 175-325 dmg in 225-325 AoE
(30 second cooldown)

Bounty Hunter (Passive Skill)
get extra gold for a kill
(40-70% chance to get 3-15 gold per unit)
(50-200 gold per Hero)

Sharp Arrows (Passive Skill)
27-45% to do 2.5x damage
(affects Heroes only)
(does not affect Special unit)

Multishot (Passive Skill)
20-32% chance to attacks 2 extra targets

Corroding Aura (Disable Aura)
-6 armor to enemies
(Kings of Slaughter Lv1)`,i:568},U00C:{k:"hero",n:"Ashmaw",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Assassin

Can learn:
Dracon Scales (Passive Skill)
20-32% to deal 180-300 AoE damage
(when attacked by Heroes)

Strong Strike (Passive Skill)
10-22% for 0.7-1.3s stun

Rare Venom (Orb Effect)
20-50% to poison for 60s
(affects organic Heroes only)
(doesn't affect Special unit)

Regeneration (Self Spell)
600-3000 HP over 10s
(45 second cooldown)

Shadow Leap (Disable Spell)
leaps to an enemy Hero, -6 armor, 4s stun
(Kings of Slaughter Lv1)`,i:569},U00D:{k:"hero",n:"Golden Gargantuan",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs heroes

Role: Pusher

Can learn:
Seismic Wave (Damage Spell)
250-400 damage, 3-9s stun
(45 second cooldown)

Flame Totem(Summoning Spell)
18-30 damage/sec for 30 seconds
(450-600 area of effect)
(doesn't affect buildings)
(31 second cooldown)

Stone Skin (Passive Skill)
12-30% chance to block an attack

Shadow Reinforcement (Summoning Spell)
10 - 17% to summon shadow on unit kill`,i:108},U00E:{k:"hero",n:"Prince of Dragons",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Pusher

Can learn:
Fire Breath (Damage Spell)
325-475 damage in a line
(750-900 wave distance)
(45 second cooldown)

Flight (Damage Spell)
deals 400-700 dmg in 300 AoE
(deals 250-400 in 500, and 150-300 in 700)
(45 seconds cooldown)

Beast's Strength (Passive Skill)
50% chance to blocks 20-50 damage

Draconic Slash (Passive Skill)
15-27% to attack twice
(also deals 70-130 dmg in 350 AoE)`,i:570},U00G:{k:"hero",n:"The Unbreakable",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs heroes

Role: Hybrid (Pusher/Tank)

Can learn:
Shockwave (Damage Spell)
325-475 damage in a line
(750-900 wave distance)
(30 second cooldown)

Reptile Evasion (Passive Skill)
12-30% to evade an attack

Pulverize (Passive Skill)
15-27% for 140-260 area damage

Great Fire (Damage Spell)
325-475 damage, 3-9s stun
(45 second cooldown)`,i:571},U00H:{k:"hero",n:"The Tempest",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs heroes

Role: Hybrid (Pusher/Nuker)

Can learn:
Storm Elemental (Sumonning Spell)
Summons 2-5 Storm Elementals for 30-60 seconds
(80 second cooldown)

Lightning Attack (Orb Effect)
30-60% for 150 damage
(hits up to 6 units)

Reptile Evasion (Passive Skill)
12-30% to evade an attack

Merciless Storm (Damage Spell)
65-125 dmg every 0.5s, 1 sec stun, lasts 15 sec
(has half duration on Heroes)
(Doesn't affect Special Unit)
(60 second cooldown)`,i:571},U00I:{k:"hero",n:"The Unspeakable",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs heroes

Role: Hybrid (Pusher/Disabler)

Can learn:
Ancient Blood (Passive Skill)
10-40 HP/s regeneration bonus

Crushing Wave (Damage Spell)
325-475 damage in a line
(750-900 wave distance)
(45 second cooldown)

Mind Control (Disable Spell)
Takes over enemy units in 300 AoE
(60 second cooldown)

All-consuming Despair (Disable Spell)
Soul Burns enemy, deals 20-80 dmg/s. If their HP drops below 10%, afflict them with a random Shard effect
(60 second cooldown)`,i:571},U00J:{k:"hero",n:"The Wretched",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs heroes

Role: Hybrid (Pusher/Support)

Can learn:
Corrosive Spit (Damage Spell)
325-475 damage
(750-900 area of effect)
(45 second cooldown)

Resurrection (Summoning Spell)
revives 7-13 dead units
(60 second cooldown)

Arcane Aura (Support Aura)
6-12 HP/s regeneration bonus
(affects organic units only)

Dragon Lord's Banner (Summoning Spell)
+40-100% dmg, lasts 30-60s
allied units can't die for the first 10s
(900 area of effect)
(doesn't affect Heroes, Special units and Ancients)
(60 second cooldown)`,i:571},U00L:{k:"hero",n:"The Warlord",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Hybrid (Tank/Fighter)

Can learn:
Deafening Roar (Damage Spell)
175-325 damage, 10-22% slow
(250-400 area of effect)
(30 second cooldown)

Inner Vitality (Self Spell)
500-2000 HP over 10s, 10-22 bonus HP/s for 15-33s
(45 second cooldown)

Shield Slam (Passive Skill)
18-30% for 1.3-1.9s stun

Heavy Shield (Passive Skill)
16-40% to block an attack
(8-20% if attacked by Special Unit)`,i:572},U00M:{k:"hero",n:"The Whole Circus",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs heroes

Role: Circus

Can learn:
HEYYEYAAEYAAAEYAEYAA (Damage Spell)
Deals 325-475 dmg in 500 AoE. Also heals friendy units for 325-475 HP
(45 second cooldown)

My Little Pony (Sumonning Spell)
Summons 2-6 Rainbow Ponies for 30-60 seconds
(80 second cooldown)

Fisting (Passive Spell)
2-8% chance to deal x4-8 damage

I Activate Pot of Greed! (Economy Boost)
Kills all enemy units in 900 AoE. Grants 10 extra Gold for each unit
(90 second cooldown)`,i:571},U010:{k:"hero",n:"Ghost Lich",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Summoner

Can learn:
Chilling Winds (Orb Effect)
15-27% for 150 area damage
(350 area of effect)

Carrion Swarm (Damage Spell)
225-375 damage in a line
(700-1000 wave distance)
(30 second cooldown)

Grafted Monster (Summoning Spell)
summons 1 Bloated Abomination
(60 second cooldown)

New Students (Summoning Spell)
transforms enemy units in Zombies
(450 area of effect)
(affects organic units only)
(80 second cooldown)`,i:573},U01Z:{k:"hero",n:"The Nightmare",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs heroes

Role: Hybrid (Pusher/Asassins)

Can learn:
Corrosive Spit (Damage Spell)
55-85 dmg/s for 30 seconds
(affects organic units only)
(45 second cooldown)

Dragon Power (Passive Skill)
18-24% chance to do 2x damage

Cleaving Attack (Active Skill)
10-16% area damage for 10 seconds
(30 second cooldown)

Finger Of Death (Damage Spell)
1000-7000 damage to hero
(90 second cooldown)`,i:571},U04Z:{k:"hero",n:"Pozor Surva",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Ground Slam (Damage Spell)
250-400 damage, 3-9s stun
(300-600 area of effect)
(45 second cooldown)

Doom Minions (Summoning Spell)
summons 2 Demons for 60-90 seconds
(60 second cooldown)

Doomlord's Will (Passive Skill)
returns 60-120 dmg, +10-34 HP/sec regeneration
(Active when below 50% of max HP)

Soul Burn (Damage Spell)
30-60 damage per sec
(affects organic Heroes only)
(doesn't affect Special unit)
(30 second cooldown)`,i:574},Uanb:{k:"hero",n:"Nerubian King",d:`Hero Unit (Melee)
Strong Vs Heroes
Weak Vs All Units, Buildings

Role: Assassin

Can learn:
Impale (Damage Spell)
175-325 damage, 2.5-4s stun
(30 second cooldown)

Venom of Nerub (Orb Effect)
30-60% to poison for 30s
(affects organic Heroes only)
(doesn't affect Special unit)

Spiked Carapace (Passive Skill)
1-7 bonus armor and 2-14 HP/s

Cocoon (Disable Spell)
10-16 second stun
(250-400 area of effect)
(doesn't affect Special unit)
(60-66 second cooldown)`,i:575},Ucrl:{k:"hero",n:"Doom Lord",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
War Stomp (Damage Spell)
175-325 damage, 2.5-4s stun
(250-400 area of effect)
(30 second cooldown)

Burning Blade (DamageSpell)
400-1000 damage and 1 sec stun to 1 enemy
(8-14% chance to proc on attack with 50% efficiency)
(affects Heroes/Special Unit only)
(45 second cooldown)

Demonlord Willl (Passive Skill)
has 15-45% bonus AS above 50% HP
(has +5-35 HP/sec below 50%)

Soul Burn (Damage Spell)
30 dmg/s in 500 AoE for 8-14s
(doesn't affect Special unit)
(65-30 second cooldown)`,i:576},Udea:{k:"hero",n:"Death Knight",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Support

Can learn:
Plague (Orb Effect)
10-70% to spawn Zombie on kill
(affects organic units only)
(40 second life)

Death Coil (Healing Spell)
200-500 HP to 3 units
(25 second cooldown)

Vampiric Aura (Support Aura)
18-30% melee lifesteal
(doesn't affect Special unit)

Animate Dead (Summoning Spell)
raises 3-9 units for 60-90s
(90-120 second cooldown)`,i:577},Udre:{k:"hero",n:"Dreadlord",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Support

Can learn:
Carrion Swarm (Damage Spell)
225-375 damage in a line
(700-1000 wave distance)
(30 second cooldown)

Death Coil (Healing Spell)
200-500 HP to 3 units
(25 second cooldown)

Vampiric Aura (Support Aura)
18-30% melee lifesteal
(doesn't affect Special unit)

Demonic Fortitude (Damage Skill)
Blocks dmg for 7s, then deals 175-325 dmg
(40 second cooldown)`,i:578},Udth:{k:"hero",n:"Arachnathid King",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Scorpion infection (Summoning/Passive Skill)
summons 2 Scorpions for 60-90 sec
(10-16% for summon 1 on kill)

Screech (Disable Spell)
22-40% damage reduction
(affects organic units only)
(30 second cooldown)

Acid Splash (Damage Spell)
15-45 dmg/s, 4-10 armor penalty
(60 second cooldown)

Great Impale (Damage Spell)
250-400 damage, 3-9s stun
(45 second cooldown)`,i:579},Uktl:{k:"hero",n:"The Skeleton Lord",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs heroes

Role: Pusher

Can learn:
Vile Wave (Damage Spell)
325-475 damage, 3-9s stun
(750-900 wave distance)
(45 second cooldown)

Fear the Reaper (Disable Spell)
12-30% damage, -8-14 armor in 600 AoE
(30 second cooldown)

Unholy Aura (Support Aura)
4-10 HP/s regeneration bonus
(affects organic units only)

Howling Ghosts (Damage Spell)
8-14 ghosts for 15-27 seconds
(60 second cooldown)`,i:580},Ulic:{k:"hero",n:"Prime Lich",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Disabler

Can learn:
Frost Nova (Damage Spell)
200-350 damage, 10% slow
(200-350 area of effect)
(affects organic units only)
(30 second cooldown)

Frost Missile (Orb Effect)
9-15% attack, move slow
(affects organic units only)

Frost Aura (Disable Aura)
9-15% attack, move slow
(doesn't affect Special unit)

Ice Prison (Damage Spell)
14-26 second stun and deals 150-300 dmg
(350-650 area of effect)
(doesn't affect Special unit)
(84-96 second cooldown)`,i:581},Uwar:{k:"hero",n:"Archdemon",d:`Special Unit (Ranged)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Finger of Death (Damage Spell)
400-550 damage, 10-16 units
(45 second cooldown)

Chaos Rift (Summoning Spell)
summons Demon reinforcement every 15s
(60-90 second cooldown)

Intimidation Aura (Disable Aura)
13-25% attack rate reduction
(doesn't affect Special unit)

Rain of Chaos (Summoning Spell)
summons 3 Infernals for 60-90s
(120 second cooldown)`,i:582},bshi:{k:"bonus",n:"Rathorian's Squad",d:`Unlocked upgrades:
+1 level of Soul Collapse

Fel Overlord replaces Felguard
Melee Unit
+125 HP
Abilities:
Fel Might (Passive Skill)
(10% to attack twice)
Cleaving Attack (Passive Skill)
(15% area damage)
Upgrades used:
Corrupted Strength
Corrupted Armor
Soul Collapse
Soul Harvest
Vile Blood

Type: Early Push / Unit Power`,i:583},darc:{k:"unit",n:"Deer Rider",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:584},durg:{k:"unit",n:"Rune Golem",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster
(deals 30 dmg in 200 AoE on death)`,i:565},dwhm:{k:"unit",n:"Barbarian",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:585},dwhr:{k:"unit",n:"Axethrower",d:`Melee Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:586},dwhs:{k:"unit",n:"Bear Rider",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:587},e000:{k:"unit",n:"Tree of Life (Lv3)",d:`Gives:
Can train Special Unit
+5000 Tree of Life hit points
+200 Tree of Life mana
+4 Tree of Life armor`,i:588},e001:{k:"unit",n:"Tree of Life (Lv1)",d:`Units:
+1.5 HP/sec regeneration

Buildings:
+1 HP/sec regeneration

Upgrades:
+3Lv Building Damage
-10% research speed

Traits: Dedicated and specialized units, trained to fulfil their role to the max. Balanced and strong race without apparent weaknesses. Its full potential is impresive but it rises slowly and can be hard to reach.

Difficulty: Skilled`,i:43},e002:{k:"unit",n:"Tree of Life (Lv2)",d:`Gives:
Can train Heroes
+5000 Tree of Life hit points
+200 Tree of Life mana
+4 Tree of Life armor`,i:588},e003:{k:"unit",n:"Ancient Treant",i:263},e005:{k:"unit",n:"Greater Treant",i:263},e006:{k:"unit",n:"Darkbreed Assassin",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:589},e00B:{k:"unit",n:"Dragon Egg",i:458},e00C:{k:"unit",n:"Steam Spider",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:590},e00D:{k:"unit",n:"Mounted Huntress",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:591},e00E:{k:"unit",n:"Murloc Hall (Lv1)",d:`Units:
All units except Artillery Units have a 5% chance to deal 1.75x damage
Drunkmaster(Upgrades Abilities)

Buildings:
+10% attack rate

Upgrades:
+1Lv Bamboo Stick
+1Lv Elemental Mix
+1Lv Pandarian Armor

Traits: Strength in beer. All around strong race on all stages of the game. The more pandarens drink, the stronger they get.

Difficulty: Advanced`,i:592},e00F:{k:"unit",n:"Murloc Hall (Lv2)",d:`Gives:
Can train Heroes
+5000 Murloc Hall hit points
+200 Murloc Hall mana
+4 Murloc Hall armor`,i:593},e00G:{k:"unit",n:"Murloc Hall (Lv3)",d:`Gives:
Can train Special Unit
+5000 Murloc Hall hit points
+200 Murloc Hall mana
+4 Murloc Hall armor`,i:594},e00H:{k:"unit",n:"Shieldbreaker",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:595},e00I:{k:"bonus",n:"Shieldbreaker",d:`Unlocked upgrades:
+1 level of Shiny Treasure

Shieldbreaker replaces Zealot
Melee Unit
+100 HP
Abilities:
Sharp Runeshields (Passive Skill)
(15 damage melee return)
Battle Trance (Self Spell)
(+5 armor, +4 HP/sec when HP below 75%)
Upgrades used:
Mithril Axes
Mithril Armor
Shiny Treasure
Grenade Kit

Type: Early Push / Unit Power`,i:595},e00N:{k:"unit",n:"Dark Spirit",i:596},e00Q:{k:"bonus",n:"Alpha Leaders",d:`Unlocked upgrades:
+1 level of Open Wounds

Murloc Alpha replaces Murloc Fighter
Melee Unit
+10% attack rate
+125 HP
Abilities:
Alpha Aura (Support Aura)
(bonus +8 attack in 700 AoE)
Upgrades used:
Finmade Weapons
Murloc Scale
Water Synergy
Open Wounds
MRLGRL Dance

Type: Early Push / Unit Power`,i:597},e00R:{k:"unit",n:"Murloc Alpha",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:597},e00S:{k:"bonus",n:"Help from Future",d:`Murloc Space Marine replaces Murloc Spear Thrower
Range Unit (Mechanical)
+50% attack rate
-8 damage
Abilities:
Headshot (Passive Skill)
(20% to deal x3 damage)
Laser Weapon (Passive Skill)
(has Hero attack type)
Upgrades used:
Finmade Weapons
Murloc Scale

Type: Unit Power`,i:598},e00T:{k:"unit",n:"Murloc Space Marine",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:598},e00U:{k:"unit",n:"Plague Medic",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:599},e00V:{k:"bonus",n:"Plague Call",d:`Unlocked upgrades:
+1 level of Poisoned Weapons

Plague Medic replaces Murloc Mage
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Poison Wortex (Damage Spell)
(deals 15 dmg/s in 75 AoE for 15 sec)
Poison Blast (Damage Spell)
(deals 400 damage to Air unit)
Upgrades used:
Ocean Shamanism
Poisined Weapons
Murloc Scales
MRLGRL Dance
Water Dome

Type: Unit Power`,i:599},e00W:{k:"bonus",n:"Bleesed Priests",d:`Unlocked upgrades:
+1 level of Water Dome

Blessed Mages replaces Murloc Mage
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Hydro Blast (Orb Effect)
(10/15/20/25% for 40 area dmg)
Freezing Skin (Support Spell)
(+3/5/7/9 armor for 60/80/100/120 sec)
Upgrades used:
Ocean Shamanism (Upgrades Abilities)
Murloc Scales
MRLGRL Dance
Water Dome

Type: Unit Power`,i:600},e00X:{k:"unit",n:"Blessed Mages",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:600},e00Y:{k:"bonus",n:"Experienced Veterans",d:`Unlocked upgrades:
+1 level of Water Synergy
(+1 start level)

Murloc Veteran replaces Murloc Tiderunner
Siege Unit
+150 HP
+3 armor
Abilities:
Adaptation (Passive Skill)
(20% chance to restore 16 hp and deal 16 dmg)
(150 area of effect)
(when taking damage)
Upgrades used:
Finmade Weapons
Murloc Scale
MRLGRL Dance
Water Sunergy

Type: Mid Game Push / Unit Power`,i:601},e00Z:{k:"unit",n:"Murloc Veteran",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:601},e010:{k:"bonus",n:"Coral Rebellion",d:`Unlocked upgrades:
+1 level of MRLGRL Dance

Coral Golem replaces Murloc Catapult
Siege Unit (Melee)
+40% attack rate
+400 HP
Abilities:
Second Breath (Self Spell)
(when hp drops below 20% restores to full HP)
Deep Fisting (Passive Skill)
(20% chance to deal 300 dmg, stun for 3 sec)
Upgrades used:
Finmade Weapons
Murloc Scales
MRLGRL Dance

Type: Late Game Push / Unit Power`,i:602},e011:{k:"unit",n:"Coral Golem",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:602},e012:{k:"unit",n:"Murloc Spell Singer",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:603},e013:{k:"bonus",n:"Chosen by Water Lord",d:`Unlocked upgrades:
+1 level of Ancient Knowlenge

Murloc Spell Singer replaces Murloc Catapult
Spellcaster (Range)
+20% attack rate
-250 attack range
Abilities:
Water Vortex Buster (Damage Spell)
(deals 1000 damage to Hero unit)
Upgrades used:
Ocean Shamanism
Murloc Scales
MRLGRL Dance
Ancient Knowlenge

Type: Anti Hero / Unit Power`,i:603},e014:{k:"unit",n:"Hippogryph Rider",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:604},e015:{k:"bonus",n:"Flying Forces",d:`Unlocked upgrades:
+1 level of Hunting Instinct

Hippogryph Rider replaces Murloc Sage
Air Unit
+15% attack rate
+100 attack range
+8 damage
Abilities:
Huntress Chakrum (Passive Skill)
(attacks bounce 2 times)
(50% damage loss per bounce)
Dexterity (Passive Skill)
(15/20/25/30/35% chance to attack twice)
Upgrades used:
Hunting Instinct (Upgrades Abilities)
Finmade Weapons
Murloc Scales
Water Synergy
MRLGRL Dance

Type: Air Power`,i:604},e016:{k:"unit",n:"Teleporting...",i:605},e017:{k:"unit",n:"Death Barrack Left",i:605},e018:{k:"unit",n:"Death Barrack Mid",i:605},e019:{k:"unit",n:"Death Barrack Right",i:605},e01A:{k:"unit",n:"Murloc Space Marine",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:598},e01C:{k:"unit",n:"Ghost",i:467},e01D:{k:"unit",n:"Stone Legion Veteran",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:606},e020:{k:"unit",n:"Teleporting...",i:605},e066:{k:"unit",n:"Ironwood Treant",i:263},e067:{k:"unit",n:"Ironwood Treant",i:263},eaoe:{k:"bonus",n:"Dryad Allies",d:`Unlocked upgrades:
+1 level of Critical Hit

Dryad replaces Archer
Ranged Unit
+10% attack rate
+4 damage
+75 HP
Abilities:
Abolish Magic (Disable Spell)
(dispels buffs from units)
Spell Resistance (Passive Skill)
(20% spell damage reduction)
Upgrades used:
Moon's Wrath
Moon Armor
Critical Hit
Slow Poison

Type: Anti Buff`,i:607},eaom:{k:"bonus",n:"Shadowmeld",d:`Unlocked upgrades:
+1 level of Strength of the Wild
+1 level of Shapeshift

Reduces spell damage to Archer, Druid, Huntress and Transmorph by 20%. Your units become invisible. Unit Evasion is increased by 5%.

Type: Anti Magic / Unit Power`,i:285},eaow:{k:"bonus",n:"Naisha",d:`Naisha replaces Tyrande

Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Lucent Beam (Orb Effect)
15-27% for 150-300 damage

Elune Grace (Support Aura)
8-14% attack, move speed bonus

Elune Blessing (Self Spell)
500-2000 HP, 18-30% AS for 15 sec
(45 second cooldown)

Moonstorm (Damage Spell)
225-375 damage, 50-80% miss chance for 11-18 sec
(750 area of effect)
(30 second cooldown)

Type: Hero Power`,i:84},earc:{k:"unit",n:"Archer",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:608},eate:{k:"bonus",n:"Sky Hydra",d:`Unlocked upgrades:
+1 level of Corrosive Spit

Sky Hydra replaces Couatl
Air Unit
+200 HP
Abilities:
Spell Block (Self Spell)
(Blocks targeted ability every 5 sec)
More Heads (Passive Skill)
(15% chance to attack twice)
Strong Spit (Passive Skill)
(20% chance to do 2.5 damage)
Upgrades used:
Venom Glands
Razorspine Scales
Corrosive Spit
High Preasure Glands

Type: Air Power`,i:609},ebal:{k:"unit",n:"Glaive Thrower",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:610},echm:{k:"unit",n:"Chimaera",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:611},edab:{k:"bonus",n:"Maximum Offence",d:`Unlocked upgrades:
+1 level of Animal War Training

Black Gryphon replaces Pegasus Rider
Air Unit
+200 HP
Abilities:
Storm Hammer (Orb Effect)
(gives 50% chance to do 75 damage in 200 AoE)
(does not affect Special unit)
Upgrades used:
Steel Knives
Leather Armor
Critical Hit
Animal War Training

Type: Air Power`,i:612},edcm:{k:"unit",n:"Transmorph",d:`Melee Unit
Strong Vs Ranged and Siege Units
Weak Vs Spellcaster`,i:537},eden:{k:"bonus",n:"Mounted Huntress",d:`Unlocked upgrades:
+1 level of Ricochet

Mounted Huntress replaces Huntress
Siege Unit
+6 damage
+100 HP
Abilities:
On the Hunt (Self Spell)
(+25% AS after a kill)
Elune's Blessing (Passive Skill)
(20% spell resistance)
Upgrades used:
Moon's Wrath
Moon Armor
Ricochet (15% damage loss per bounce)
Animal Synergy

Type: Mid Game Push / Unit Power`,i:591},edob:{k:"bonus",n:"Teldrassil, The World Tree",d:`Unlocked upgrades:
+1 level of Vengeance
(+1 start level)

By Elune, may the Teldrassil protect us from our enemies. The World Tree will be our key to getting the upper hand, it's influence, though small is present at the start. However, it needs some time before we could use the Tree's full powers to our advantage.

Type: Unique Bonus`,i:613},edoc:{k:"unit",n:"Transmorph",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:614},edos:{k:"bonus",n:"Chimaera Allies",d:`Unlocked upgrades:
+1 level of Slow Poison

Chimaera replaces Hippogryph
Air Unit
+200 HP
Abilities:
Acid Splash (Disable Spell)
(-6 armor and 18 dmg/s)
(doesn't affect Special unit)
Acid Burn (Passive Skill)
(50% to deal 400 extra damage)
(Affects air units only)
Upgrades used:
Moon's Wrath
Moon Armor
Critical Hit
Slow Poison
Animal Synergy

Type: Air Power / Strong Anti Air`,i:611},edot:{k:"unit",n:"Druid of the Talon",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:615},edrr:{k:"unit",n:"Elite Archer",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:616},edry:{k:"unit",n:"Dryad",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:607},edtm:{k:"unit",n:"Druid of the Talon",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:617},efdr:{k:"unit",n:"Druid",d:`Spellcaster
Strong Vs Melee Unit
Weak Vs Ranged Unit`,i:618},efon:{k:"unit",n:"Lesser Treant",i:263},ehpr:{k:"unit",n:"Hippogryph Rider",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:619},eilw:{k:"unit",n:"Slingshot",d:`Artillery Unit
Strong Vs Buildings
Weak Vs All Units`,i:620},emow:{k:"bonus",n:"Mage Slayers",d:`Unlocked upgrades:
+1 level of Highborne Blood

Fury replaces Siren
Melee Unit
+15% attack rate
+125 HP
Abilities:
Offensive Stance (Passive Skill)
(15% for 2x dmg )
Upgrades used:
Coral Blades
Razorspine Scales
Cleaving Attack
Hardened Scales
Highborne Blood

Type: Early Push / Unit Power`,i:621},enec:{k:"unit",n:"Blood Knight",d:`Melee Unit
Strong Vs Ranged Unit
Weak Vs Spellcaster`,i:622},ensh:{k:"unit",n:"Huntress",i:623},esen:{k:"unit",n:"Huntress",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:623},eshd:{k:"unit",n:"Archer",d:`Ranged Unit
Strong Vs Spellcaster
Weak Vs Melee Unit`,i:616},etoa:{k:"bonus",n:"Naga-Witch",d:`Unlocked upgrades:
+1 level of Purple Makrura

Naga-Witch replaces Gorgon
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Power Surge (Support Spell)
(+10/15/20/25% damage)
(affects organic units only)
(affects non-Hero units only)
Concussion (Disable Spell)
(Gives enemy 25% chance to miss)
(affects organic units only)
(affects non-Hero units only)
Upgrades used:
Arcane Magic (Upgrades Abilities)
Razorspine Scales
Highborne Blood

Type: Unit Power`,i:624},etoe:{k:"bonus",n:"Nazjatar Gate",d:`Our Queen Azshara, in pursuit of power has gone too far. However, she managed to make a deal with the Old Gods, saving us. Or perhaps, dooming us?

Type: Unique Bonus`,i:625},etol:{k:"bonus",n:"Source of Magic",d:`Icreases Tree of Life and Druid mana by 10%. Unlocks upgrades for them inside this building. Reduces cooldowns of defensive Tree of Life spells by 30%.

Type: Magic Power / Base Defence`,i:279},etrp:{k:"bonus",n:"Mounted Force",d:`Unlocked upgrades:
+1 level of Animal Synergy

Replace Archer on Deer Rider that can use Animal Synergy. Gives 15/25/35% chance that Huntress and Deer Rider will dismount when her mount is killed.
(can be upgraded inside this building)

Type: Mid Game Push / Unit Power`,i:623},h000:{k:"unit",n:"Voodoo Hut (Lv1)",i:626},h001:{k:"unit",n:"Barracks (Lv1)",i:627},h002:{k:"unit",n:"Armory (Lv1)",i:628},h003:{k:"unit",n:"Hall of Warriors (Lv1)",i:629},h004:{k:"unit",n:"Barracks (Lv1)",i:630},h005:{k:"unit",n:"Tribal Totem (Lv1)",i:631},h006:{k:"unit",n:"Graveyard (Lv1)",i:632},h007:{k:"unit",n:"Chaos Spire (Lv1)",i:633},h008:{k:"unit",n:"Portal (Lv1)",i:634},h009:{k:"unit",n:"Temple of Tides (Lv1)",i:635},h00A:{k:"unit",n:"Ancient of War (Lv1)",i:313},h00B:{k:"unit",n:"Barracks (Lv1)",i:636},h00C:{k:"unit",n:"Barracks (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:627},h00D:{k:"unit",n:"Barracks (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:627},h00E:{k:"unit",n:"Barracks (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:630},h00F:{k:"unit",n:"Hall of Warriors (Lv2)",d:`Gives:
Can train Heroes
+825 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:629},h00G:{k:"unit",n:"Hall of Warriors (Lv3)",d:`Gives:
Can train Special Unit
+825 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:629},h00H:{k:"unit",n:"Barracks (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:630},h00I:{k:"unit",n:"Tribal Totem (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:631},h00J:{k:"unit",n:"Armory (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:628},h00K:{k:"unit",n:"Armory (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:628},h00L:{k:"unit",n:"Tribal Totem (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:631},h00M:{k:"unit",n:"Voodoo Hut (Lv2)",d:`Gives:
Can train Heroes
+825 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:626},h00N:{k:"unit",n:"Voodoo Hut (Lv3)",d:`Gives:
Can train Special Unit
+825 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:626},h00O:{k:"unit",n:"Chaos Spire (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:633},h00P:{k:"unit",n:"Chaos Spire (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:633},h00Q:{k:"unit",n:"Graveyard (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:632},h00R:{k:"unit",n:"Graveyard (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:632},h00S:{k:"unit",n:"Portal (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:634},h00T:{k:"unit",n:"Portal (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:634},h00U:{k:"unit",n:"Ancient of War (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:313},h00V:{k:"unit",n:"Ancient of War (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:313},h00W:{k:"unit",n:"Temple of Tides (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:635},h00X:{k:"unit",n:"Temple of Tides (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:635},h00Y:{k:"unit",n:"Barracks (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:636},h00Z:{k:"unit",n:"Barracks (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:636},h010:{k:"unit",n:"Barracks (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:627},h011:{k:"unit",n:"Hall of Warriors (Lv4)",d:`Gives:
+825 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:629},h012:{k:"unit",n:"Armory (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:628},h013:{k:"unit",n:"Barracks (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:630},h014:{k:"unit",n:"Tribal Totem (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:631},h015:{k:"unit",n:"Voodoo Hut (Lv4)",d:`Gives:
+825 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:626},h016:{k:"unit",n:"Chaos Spire (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:633},h017:{k:"unit",n:"Graveyard (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:632},h018:{k:"unit",n:"Portal (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:634},h019:{k:"unit",n:"Ancient of War (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:313},h01A:{k:"unit",n:"Temple of Tides (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:635},h01B:{k:"unit",n:"Barracks (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:636},h01C:{k:"bonus",n:"Sinjo",d:`Unlocked upgrades:
+1 level of More Beer

Sinjo replaces Brewmaster
Spellcaster
+5% attack rate
+50 HP
+75 MP
Abilities:
Dispel Magic (Disable Spell)
(dispels buffs in 175 AoE)
(restores 10/20/30/40 mana)
Lightning Paw Style (Passive Skill)
(30% to for 60-90 dmg to 4 targets on cast)
Upgrades used:
Ancient Knowledge (Upgrades Abilities)
Pandarian Armor
Battle Trophies
More Beer
Drunkmaster
WINE WINE

Type: Unit Power`,i:637},h01E:{k:"unit",n:"Pegasus",d:`Air Unit
Strong Vs Spellcaster
Weak Vs Heroes`,i:638},h01F:{k:"unit",n:"Stalker",i:348},h01G:{k:"unit",n:"My Little Pony",i:596},h01H:{k:"unit",n:"Pocket Factory",i:294},h01I:{k:"unit",n:"Arakkoa Infernal",d:`Siege Unit
Strong Vs Buildings
Weak Vs Spellcaster`,i:639},h01K:{k:"unit",n:"Vulpera Town (Lv2)",d:`Gives:
Can train Heroes
+5000 Vulper Town hit points
+200 Vulper Town mana
+4 Vulper Town armor`,i:640},h01L:{k:"unit",n:"Vulpera Town (Lv3)",d:`Gives:
Can train Special Unit
+5000 Vulper Town hit points
+200 Vulper Town mana
+4 Vulper Town armor`,i:641},h01M:{k:"unit",n:"Foundation",d:"Upgrades into other structures.",i:338},h01N:{k:"unit",n:"Vulpera Village (Lv1)",i:642},h01O:{k:"unit",n:"Vulpera Village (Lv2)",d:`Gives:
Can train Heroes
+750 hit points
+2 armor
+7% unit spawning rate
+1 Melee Unit
+2 Siege Units`,i:642},h01P:{k:"unit",n:"Vulpera Village (Lv3)",d:`Gives:
Can train Special Unit
+750 hit points
+2 armor
+6% unit spawning rate
+1 Ranged Unit
+1 Spellcaster
+1 Air Unit`,i:642},h01Q:{k:"unit",n:"Vulpera Village (Lv4)",d:`Gives:
+750 hit points
+2 armor
+5% unit spawning rate
+1 Artillery Unit
+1 Melee Unit
+1 Siege Unit`,i:642}};var ro={R09Y:{k:"upgrade",n:"High Population (Lv1)",d:`Gives: extra units in each wave
Affects: All Barracks

Lv1: 1 Murloc Scout
Lv2: 1 Murloc Scout and 1 Murloc Stalker
Lv3: 2 Murloc Scout and 1 Murloc Stalker
Lv4: 2 Murloc Scout and 2 Murloc Stalker`,i:373},R09Z:{k:"upgrade",n:"High Population (Lv1)",d:`Gives: extra units in each wave
Affects: All Barracks

Lv1: 1 Murloc Scout
Lv2: 1 Murloc Scout and 1 Murloc Stalker
Lv3: 2 Murloc Scout and 1 Murloc Stalker
Lv4: 2 Murloc Scout and 2 Murloc Stalker`,i:373},R0A0:{k:"upgrade",n:"High Population (Lv1)",d:`Gives: extra units in each wave
Affects: All Barracks

Lv1: 1 Murloc Scout
Lv2: 1 Murloc Scout and 1 Murloc Stalker
Lv3: 2 Murloc Scout and 1 Murloc Stalker
Lv4: 2 Murloc Scout and 2 Murloc Stalker`,i:373},R0A1:{k:"upgrade",n:"High Population (Lv1)",d:`Gives: extra units in each wave
Affects: All Barracks

Lv1: 1 Murloc Scout
Lv2: 1 Murloc Scout and 1 Murloc Stalker
Lv3: 2 Murloc Scout and 1 Murloc Stalker
Lv4: 2 Murloc Scout and 2 Murloc Stalker`,i:373},R0A2:{k:"upgrade",n:"High Population (Lv1)",d:`Gives: extra units in each wave
Affects: All Barracks

Lv1: 1 Murloc Scout
Lv2: 1 Murloc Scout and 1 Murloc Stalker
Lv3: 2 Murloc Scout and 1 Murloc Stalker
Lv4: 2 Murloc Scout and 2 Murloc Stalker`,i:373},R0A3:{k:"upgrade",n:"High Population (Lv1)",d:`Gives: extra units in each wave
Affects: All Barracks

Lv1: 1 Murloc Scout
Lv2: 1 Murloc Scout and 1 Murloc Stalker
Lv3: 2 Murloc Scout and 1 Murloc Stalker
Lv4: 2 Murloc Scout and 2 Murloc Stalker`,i:373},R0A4:{k:"upgrade",n:"Adaptation (Lv1)",d:`Gives: bonus hit points and hp regeneration
Affects: Ravenguard and Oracle`,i:418},R0A5:{k:"upgrade",n:"15 Research",i:326},R0A6:{k:"upgrade",n:"20 Research",i:326},R0A7:{k:"upgrade",n:"Basic Marine Armor",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:401},R0A8:{k:"upgrade",n:"High Population (Lv1)",d:`Gives: extra units in each wave
Affects: All Barracks

Lv1: 1 Murloc Scout
Lv2: 1 Murloc Scout and 1 Murloc Stalker
Lv3: 2 Murloc Scout and 1 Murloc Stalker
Lv4: 2 Murloc Scout and 2 Murloc Stalker`,i:373},R0A9:{k:"upgrade",n:"Ancient Knowledge (Lv1)",d:`Gives: increases damage and unlock new abilities
Affects: Murloc Sage

Lv1: +12 damage, has Ray of Negation
dispels buffs on 2/3/4/5 units
(affects organic units only)
Lv2: +24 damage, has Ocean Embrace Aura
+2/+3/+4 armor in 500 AoE
Lv3: +36 damage, has Chain Lightning
100/140 damage to 5 units
Lv4: +48 damage, has Water Shield
absorbs 100 magic damage in AoE`,i:415},R0AA:{k:"upgrade",n:"Venthyr Blade (Lv1)",d:`Gives:
+4 Venthyr Warrior damage
+6 Blood Knight damage
+8 Venthyr Barrack damage`,i:426},R0AB:{k:"upgrade",n:"Adaptation (Lv1)",d:`Gives: bonus hit points and hp regeneration
Affects: Ravenguard and Oracle`,i:418},R0AD:{k:"upgrade",n:"Legendary Root System (Lv1)",d:`Gives: heals your buildings on kill, bonus armor
Affects: Your Buildings and Corrupted Defender

Lv0: restores 4/3 HP per kill
Lv1: restores 8/6 HP per kill, +1 armor
Lv2: restores 12/9 HP per kill, +2 armor
Lv3: restores 16/12 HP per kill, +3 armor
Lv4: restores 20/16 HP per kill, +4 armor`,i:427},R0AE:{k:"upgrade",n:"Venthyr Spear (Lv1)",d:`Gives:
+4 Slaver damage
+8 Venthyr Tower damage
+10 Venthyr Town damage
+12 Bloodapult damage`,i:428},R0AF:{k:"upgrade",n:"Venthyr Armor (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:429},R0AG:{k:"upgrade",n:"Venthyr Masonry (Lv1)",d:`Gives:
Crimson Masonry
(Grants 25 gold every 30 seconds)
(Red Splinters/Horrow Wave cost 4/10 less mana)
+500 Building hit points
+1 Building armor`,i:430},R0AH:{k:"upgrade",n:"Crimson Blood Magic (Lv1)",d:`Gives:
Soul Master can cast False Life
Resurrects 1 friendly unit for 20s
(doesn't affect Venthyr Warrior and Acolyte)
+12 Soul Master damage
+0.5 MP/sec Soul Master mana reg
+24 Screamer Bat damage`,i:431},R0AI:{k:"upgrade",n:"Blood Throne (Lv1)",d:`Gives: army boost for 60s
Affects: all non-Hero units
(army lifesteal is doubled during this)

Lv1: extra 2 HP/sec regen after killing 500 enemies
Lv2: extra 4 HP/sec regen after killing 400 enemies
Lv3: extra 6 HP/sec regen after killing 300 enemies
Lv4: extra 8 HP/sec regen after killing 200 enemies`,i:432},R0AJ:{k:"upgrade",n:"Blood Throne (Lv1)",d:`Gives: army boost for 60s
Affects: All non-Hero units
(army lifesteal is doubled during this)
(heroes can use 5th ability during this)

Lv1: +5 HP/sec after killing 500 enemies
Lv2: +10 HP/sec after killing 400 enemies
Lv3: +15 HP/sec after killing 300 enemies
Lv4: +20 HP/sec after killing 200 enemies`,i:433},R0AK:{k:"upgrade",n:"Infused Stones (Lv1)",d:`Gives: splash attacks
Affects: Bloodapult, Venthyr Tower
(30% to deal bonus damage in 200 AoE)

Lv1: 30 dmg
Lv2: 60 dmg
Lv3: 90 dmg
Lv4: 120 dmg`,i:434},R0AL:{k:"upgrade",n:"Crimson Madness (Lv1)",d:`Gives: extra dmg after hit
Affects: Slaver, Soul Master, Blood Knight

Lv1: +30% extra dmg, lose 4 HP/sec for 10 sec
Lv2: +60% extra dmg, lose 6 HP/sec for 10 sec
Lv3: +90% extra dmg, lose 8 HP/sec for 10 sec
Lv4: +120% extra dmg, lose 10 HP/sec for 10 sec`,i:435},R0AM:{k:"upgrade",n:"Royal Cohort (Lv1)",d:`Gives: bonus damage on each attack
Affects: Blood Knight and Slaver

Lv1: 10% to deal 2x dmg
Lv2: 20% to deal 2.5x dmg
Lv3: 30% to deal 3x dmg
Lv4: 40% to deal 3.5x dmg`,i:436},R0AN:{k:"upgrade",n:"Loyal Servant (Lv1)",d:`Gives: extra unit in each wave
Affects: All Barracks
(Anima Infusion triggers unused Dagger)

Lv1: has Donation (gives gold)
(receive 20/30/40/50 gold)
Lv2: has Anima Recovery (heals allies)
(heals 3/6/9 target for 100 HP on death)
Lv3: has Ritual Dagger (bonus damage, slow)
(100/150 dmg, 15% slow for 60s)
Lv4: has Explosive Mission (stuns enemies)
(3 second stun in 450 AoE)`,i:437},R0AO:{k:"upgrade",n:"Slaves for Eternity (Lv1)",d:`Gives: decreases/increases HP and armor
Affects: Venthyr Warrior, Acolyte, Slaver, Soul Master and Blood Knight

Lv1: lose/gain 100/200 HP, 2/4 armor
Lv2: lose/gain 150/300 HP, 4/8 armor
Lv3: lose/gain 200/400 HP, 6/12 armor
Lv4: lose/gain 250/500 HP, 8/16 armor`,i:438},R0AP:{k:"upgrade",n:"Dark Terror (Lv1)",d:`Gives: bonus damage, stun and heal on attack
Affects: Blood Knight
(has half duration on Heroes)
(does not affect Special Unit)

Lv1: 9% for 20 dmg, 1 sec stun, restore 40 HP
Lv2: 18% for 20 dmg, 1 sec stun, restore 80 HP
Lv3: 27% for 20 dmg, 1 sec stun, restore 120 HP
Lv4: 36% for 20 dmg, 1 sec stun, restore 160 HP`,i:439},R0AQ:{k:"upgrade",n:"Deafening Shriek (Lv1)",d:`Gives: damage reduction
Affects: Screamer Bat
(affects non-Hero units only)

Lv1: reduce dmg by 15% in 750 AoE
Lv2: reduce dmg by 25% in 750 AoE
Lv3: reduce dmg by 35% in 750 AoE
Lv4: reduce dmg by 45% in 750 AoE`,i:440},R0AR:{k:"upgrade",n:"Basic Blood Fields",d:"Gives: 10 damage per second in 1200 AoE around main building",i:441},R0AS:{k:"upgrade",n:"Unchained Soul (Lv1)",d:`Gives: empowers Anima Infusion
Affects: Soul Master

Lv1: 40 damage in 500 AoE
Lv2: 80 damage in 500 AoE
Lv3: 120 damage in 500 AoE
Lv4: 160 damage in 500 AoE`,i:442},R0AT:{k:"upgrade",n:"Slaves for Eternity (Lv1)",d:`Gives: decreases/increases HP and armor
Affects: Venthyr Warrior, Acolyte, Slaver, Soul Master and Blood Knight

Lv1: lose/gain 125 HP, 4 armor
Lv2: lose/gain 250 HP, 8 armor
Lv3: lose/gain 375 HP, 12 armor
Lv4: lose/gain 500 HP, 16 armor`,i:438},R0AU:{k:"upgrade",n:"Slaves for Eternity (Lv1)",d:`Gives: decreases/increases HP and armor
Affects: Venthyr Warrior, Acolyte, Slaver, Soul Master and Blood Knight

Lv1: lose/gain 125 HP, 4 armor
Lv2: lose/gain 250 HP, 8 armor
Lv3: lose/gain 375 HP, 12 armor
Lv4: lose/gain 500 HP, 16 armor`,i:438},R0AV:{k:"upgrade",n:"Blood Throne (Lv1)",d:`Gives: army boost for 60s
Affects: All non-Hero units
(army lifesteal is doubled during this)
(heroes can use 5th ability during this)

Lv1: +5 HP/sec after killing 500 enemies
Lv2: +10 HP/sec after killing 400 enemies
Lv3: +15 HP/sec after killing 300 enemies
Lv4: +20 HP/sec after killing 200 enemies`,i:433},R0AW:{k:"upgrade",n:"Anima Infused Weapons (Lv1)",i:433},R0AX:{k:"upgrade",n:"Anima Infused Armor (Lv1)",i:433},R0AY:{k:"upgrade",n:"Kodo Celebrities (Lv1)",d:`Gives: 5th ability
Affects: All your Heroes

Lv1: Minor strength of abilities
Lv2: Medium strength of abilities
Lv3: Greater strength of abilities
Lv4: Peak strength of abilities`,i:224},R100:{k:"upgrade",n:"Adaptation (Lv1)",d:`Gives: bonus hit points and hp regeneration
Affects: Ravenguard and Oracle`,i:418},R139:{k:"upgrade",n:"Upgrade Relic",d:`Gives:
Increases the passive regeneration to 6 HP/second, and blood loss to 30 HP/second. Increases the chance of Blood Drain.`,i:443},R239:{k:"upgrade",n:"Black Market",d:`Gives:
Buy the missing parts on the Black Market (Can only be bought once!).`,i:444},R339:{k:"upgrade",n:"Upgrade the Recycling Factory",d:`Gives:
Upgrades the abilities of the Factory`,i:445},RGPW:{k:"upgrade",n:"Grenade Kit (Lv1)",d:`Gives: random Grenade on spawn:
Explosive - dmg, 200 AoE
Flashbang - 100% miss, 300 AoE
Incendiary - dps, -armor 10s, 350 AoE
Affects: Zealot and Rifleman
(40 seconds cooldown)

Lv1: 75 dmg, 4s miss, 8 dps, -4 arm
Lv2: 100 dmg, 5s miss, 12 dps, -6 arm
Lv3: 125 dmg, 6s miss, 16 dps, -8 arm
Lv4: 150 dmg, 7s miss, 20 dps, -10 arm`,i:446},RM01:{k:"upgrade",n:"Void Sword (Lv1)",d:`Gives:
+4 Initiate damage
+6 Ravenguard damage
+12 Featherstrike damage
+20 Arakkoa Sanctuary damage`,i:447},RM02:{k:"upgrade",n:"Void Arrows (Lv1)",d:`Gives:
+4 Scout damage
+15 Arakkoa Tower damage
+15 Arakkoa Hall damage`,i:448},RM03:{k:"upgrade",n:"Arakkoa Armor (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:449},RM04:{k:"upgrade",n:"Arakkoa Masonry (Lv1)",d:`Gives:
Magic Market
(Grants 25 gold every 30 seconds)
Arcane Aura
(+0.25 MP/s to all units and barracks)
(1500 range)
+500 Building hit points
+1 Building armor`,i:450},RM05:{k:"upgrade",n:"Elven Masonry (Lv1)",d:`Gives:
Mage Guild
(Grants 25 gold every 30 seconds)
+500 Building hit points
+2 Building armor`,i:377},RM06:{k:"upgrade",n:"Void Magic (Lv1)",d:`Gives:
Oracle can cast Concussion
Gives enemy 25% chance to miss
(affects organic units only)
(affects non-Hero units only)
+12 Oracle damage
+24 Voron damage
+0.5 MP/sec Oracle mana reg`,i:451},RM09:{k:"upgrade",n:"Basic Storage Stone",d:`Gives:
+0.5 HP/sec All Buildings`,i:293},RM0a:{k:"upgrade",n:"Basic Magic Torrent",d:`Gives:
Eruption
-5 mana cost
-5s cooldown
Void Tide
-10 mana cost
-20s cooldown`,i:291},RM0b:{k:"upgrade",n:"Source of Magic",i:279},RM0c:{k:"upgrade",n:"Adaptation (Lv1)",d:`Gives: bonus hit points and hp regeneration
Affects: Ravenguard and Oracle

Lv1: 30 HP and +2.5 HP/s
Lv2: 60 HP and +5.0 HP/s
Lv3: 90 HP and +7.5 HP/s
Lv4: 120 HP and +10.0 HP/s`,i:418},RM0d:{k:"upgrade",n:"Bamboo Stick (Lv1)",d:`Gives:
+4 Mushi damage
+6 Polo damage`,i:452},RM0e:{k:"upgrade",n:"Elemental Mix (Lv1)",d:`Gives:
+4 Shui damage
+8 Owlrider damage
+12 FireworkTeam damage
+15 Pandarian Shrine damage
+15 Pandarian Hall damage
+20 Pandarian Sanctuary damage`,i:453},RM0f:{k:"upgrade",n:"Pandarian Armor (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:454},RM0g:{k:"upgrade",n:"Pandarian Masonry (Lv1)",d:`Gives:
Brewery
(Grants 25 gold every 30 seconds)
Earth Aura
(Increases hp regeneration to units by 1.5)
(1500 range)
+500 Building hit points
+1 Building armor`,i:455},RM0h:{k:"upgrade",n:"Ancient Knowledge (Lv1)",d:`Gives:
Brewmaster can cast Healing Wave
Heals 60 HP for 2 units
(affects organic units only)
+12 Brewmaster damage
+0.5 MP/sec Brewmaster mana reg`,i:456},RM0i:{k:"upgrade",n:"Basic Storage Stone",d:`Gives:
+0.1 MP/sec Pandarian Sanctuary  mana reg`,i:293},RM0j:{k:"upgrade",n:"Basic Magic Torrent",d:`Gives:
Arrow Voley
-5 mana cost
-5s cooldown
Fiery Tide
-10 mana cost
-20s cooldown`,i:291},RM0k:{k:"upgrade",n:"Source of Magic",i:279},RM0l:{k:"upgrade",n:"Frostwolf Elites",i:281},RM0m:{k:"upgrade",n:"Dragon Staff",i:281},RM0n:{k:"upgrade",n:"Blue Aspect",d:"Blue Aspect",i:338},RM0o:{k:"upgrade",n:"Black Aspect",d:"Black Aspect",i:338},RM0p:{k:"upgrade",n:"Green Aspect",d:"Green Aspect",i:338},RM0q:{k:"upgrade",n:"Tempest Sorcery (Lv1)",d:`Gives: magic empowerment
Affects: Draconid Mage
(Empowers: Fire Bolt, Reinforcements, Thunderstorm)

Lv1: +25 dmg, +1 summon type, +15 dmg
Lv2: +1 target, +2 summon types, +30 dmg
Lv3: +50 dmg, +3 summon types, +45 dmg
Lv4: +2 targets, +4 summon types, +60 dmg`,i:457},RM0r:{k:"upgrade",n:"Tempest Sorcery",d:"Tempest Sorcery",i:457},RM0s:{k:"upgrade",n:"Blue Aspect Mana",d:"+150 Dragon Keep mana",i:338},RM0t:{k:"upgrade",n:"Brood of the Green (Lv1)",d:`Gives: kills leave Dragon Eggs (hatch in 10s or when killed)
Affects: Draconid Warrior and Draconid Champion

Lv1: 5% chance on kill, hatches a Warrior
Lv2: 7% chance on kill, hatches any T1 unit
Lv3: 9% chance on kill, hatches also T2 units
Lv4: 11% chance on kill, hatches also Air units and Lizardmen`,i:458},RM0u:{k:"upgrade",n:"Dragon Scale Shield (Lv1)",d:`Gives: chance to block damage from attacks
Affects: Draconid Warrior and Draconid Champion

Lv1: 15% chance to block 20 damage
Lv2: 20% chance to block 30 damage
Lv3: 25% chance to block 40 damage
Lv4: 30% chance to block 50 damage`,i:459},RM0v:{k:"upgrade",n:"Dragon Hide (Lv1)",d:`Gives: spell resistance and hit point regeneration
Affects: Draconid Warrior and Draconid Champion

Lv1: -5% spell damage taken, +1.5 HP/sec
Lv2: -10% spell damage taken, +3 HP/sec
Lv3: -15% spell damage taken, +4.5 HP/sec
Lv4: -20% spell damage taken, +6 HP/sec`,i:354},RM0w:{k:"upgrade",n:"Curse Blade (Lv1)",d:`Gives:
+4 Soul Stealer damage
+4 Trickster damage
+6 Knight Of Nightmares damage`,i:460},RM0x:{k:"upgrade",n:"Cursed Armor (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:461},RM0y:{k:"upgrade",n:"Cursed Claws (Lv1)",d:`Gives:
+12 Corrupted Ancient Defender damage
+15 Corrupted Ancient Protector damage
+15 Corrupted Ancient War damage
+20 Corrupted Tree Of Life damage`,i:462},RM0z:{k:"upgrade",n:"Corrupted Living Armor (Lv1)",d:`Gives:
Herb Shop
(Grants 25 gold every 30 seconds)
Decay Aura
(Deals 10 dmg/sec)
+500 Building hit points
+1 Building armor`,i:463},"RM0{":{k:"upgrade",n:"Cursed Magic (Lv1)",d:`Gives:
Defiler can cast Cursed Power
25% to do 1.5x damage
(affects non-Hero units only)
+12 Defiler damage
+0.5 MP/sec Defiler mana reg
+24 Nightmare Dragon damage`,i:464},"RM0|":{k:"upgrade",n:"Basic Storage Stone",d:`Gives:
+0.1 MP/sec Corrupted Tree Of Life  mana reg`,i:293},"RM0}":{k:"upgrade",n:"Basic Magic Torrent",d:`Gives:
Prickly Roots
-5 mana cost
-5s cooldown
Decay Aura
-10 mana cost
-20s cooldown`,i:291},"RM0~":{k:"upgrade",n:"Source of Magic",i:279},"RM1!":{k:"upgrade",n:"Lust for Power (Lv1)",d:`Gives: unit spawning rate
Affects: All Barracks

Lv1: +5% spawning rate
Lv2: +10% spawning rate
Lv3: +15% spawning rate
Lv4: +20% spawning rate`,i:465},RM10:{k:"upgrade",n:"Darkbreed Assassins",d:"Darkbreed Assassins",i:338},RM11:{k:"upgrade",n:"Elite Ambushers",d:"Elite Ambushers",i:338},RM12:{k:"upgrade",n:"Drakeadons",d:"Drakeadons",i:338},RM13:{k:"upgrade",n:"Lavablood Chosen",d:"Lavablood Chosen",i:338},RM14:{k:"upgrade",n:"Lavablood Hurler",d:"Lavablood Hurler",i:338},RM15:{k:"upgrade",n:"Ancient Drakes",d:"Ancient Drakes",i:338},RM16:{k:"upgrade",n:"Fire Cult Shamans",d:"Fire Cult Shamans",i:338},RM17:{k:"upgrade",n:"Dragon Nest (Obsidian Dragon)",d:"Dragon Nest (Obsidian Dragon)",i:338},RM18:{k:"upgrade",n:"Dragon Forge Mastery",d:"+1 attack upgrade level",i:466},RM19:{k:"upgrade",n:"Dragon Forge Mastery",d:"+1 armor upgrade level, +25 hit points",i:466},RM1a:{k:"upgrade",n:"Basic Desecration",d:`Gives:
Increases chance to 5%, Slasher, Raider and Crossbowman have chanse of being reborn into Voidwraith after death`,i:467},RM1b:{k:"upgrade",n:"Steel Knives (Lv1)",d:`Gives:
+4 Enforcer damage
+4 Javelineer damage
+6 Marauder damage
+8 Pegasus Rider damage`,i:468},RM1c:{k:"upgrade",n:"Leather Armor (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:469},RM1d:{k:"upgrade",n:"Gunpowder (Lv1)",d:`Gives:
+12 Mortar damage
+15 Mortar Tower damage
+15 Training Camp damage
+20 Fort damage`,i:470},RM1e:{k:"upgrade",n:"Fortifications (Lv1)",d:`Gives:
Marketplace
(Grants 25 gold every 30 seconds)
+500 Building hit points
+2 Building armor`,i:338},RM1f:{k:"upgrade",n:"Spell Resistance (Lv1)",d:`Gives: increased spell resistance
Affects: All Units

Lv1: +5% spell resist
Lv2: +10% spell resist
Lv3: +15% spell resist
Lv4: +20% spell resist`,i:471},RM1g:{k:"upgrade",n:"Winged Arrows (Lv1)",d:`Gives: bonus damage on each attack
Affects: Scout and Voron

Lv1: 10% to do 2.75x damage
Lv2: 20% to do 3x damage
Lv3: 30% to do 3.25x damage
Lv4: 40% to do 3.5x damage`,i:472},RM1h:{k:"upgrade",n:"Throwing Knives (Lv1)",d:`Gives: 2 knifes every 10 sec
Affects: Javelineer
(affects organic units only)

Lv1: 30 damage per knife
Lv2: 60 damage per knife
Lv3: 90 damage per knife
Lv4: 120 damage per knife`,i:473},RM1i:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Oracle damage
-10% Oracle spell cooldown
Concussion +10% chance to miss
Slow Poison +2 damage and -5 mana cost
Shadow Strike +25 damage
Final Sacrifice -25 mana cost`,i:332},RM1j:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Sorceress damage`,i:300},RM1k:{k:"upgrade",n:"Critical Strike",i:474},RM1l:{k:"upgrade",n:"Void Wisp (Lv1)",d:`Gives: chance to spawn a Wisp
Affects: Your dying units

Lv1: 10% chance, has Healing Wave
heals 20/40/60/80 HP to 3 units
Lv2: 12% chance, has Breaking Armor
-2/-4/-6 armor
Lv3: 14% chance, has Spell Steal
20/10 sec cooldown
Lv4: 16% chance, has Rage
+15% attack rate for 60s`,i:475},RM1m:{k:"upgrade",n:"Bloodhoof Veterans",d:"Increase chance to 10%",i:476},RM1n:{k:"upgrade",n:"Critical Strike (Lv1)",d:`Gives: bonus damage on each attack
Affects: Enforcer, Marauder and Bandit

Lv1: 10% to do 2x damage
Lv2: 20% to do 2x damage
Lv3: 30% to do 2x damage
Lv4: 35% to do 2.5x damage`,i:477},RM1o:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Brewmaster damage
-10% Brewmaster spell cooldown
Healing Wave +1 bounce
Blessed Lands +2.5% attack rate, +2 hp regeneration, +2.5% attack damage and +2 armor
Nature Blast +50 damage`,i:332},RM1q:{k:"upgrade",n:"Runic Furnace - [Level 1]",d:`Gives:
+25 Forge max mana
+0.25 Forge mana per second
Opens the 3rd option of every Golem Workshop`,i:478},RM1r:{k:"upgrade",n:"Magic Shuriken (Lv1)",d:`Gives: bouncing projectyles
Affects: Shui and Elemental Shrine
(20%/55% damage loss per bounce)
(does not affect buildings)

Lv1: can bounce 1 time
Lv2: can bounce 2 times
Lv3: can bounce 3 times
Lv4: can bounce 4 times`,i:479},RM1s:{k:"upgrade",n:"Drunkmaster (Lv1)",d:`Gives: bonus damage
Affects: All Units

Lv0: 5% chance to deal 1.75x damage
Lv1: 10% chance to deal 2x damage
Lv2: 15% chance to deal 2.25x damage
Lv3: 20% chance to deal 2.5x damage
Lv4: 25% chance to deal 2.75x damage`,i:480},RM1t:{k:"upgrade",n:"WINE WINE (Lv1)",d:`Gives: increases base evasion
Affects: All Units

Lv1: +5% evasion
Lv2: +10% evasion
Lv3: +15% evasion
Lv4: +20% evasion`,i:481},RM1u:{k:"upgrade",n:"Sharp Eye (Lv1)",d:`Gives: bonus damage, range and attack rate
Affects: Owl Rider and Shui

Lv1: +4/8 attack, +25 range, +5% attack rate
Lv2: +8/16 attack, +50 range, +10% attack rate
Lv3: +12/24 attack, +75 range, +15% attack rate
Lv4: +16/32 attack, +100 range, +20% attack rate`,i:346},RM1v:{k:"upgrade",n:"the King",d:`Pay a tribute of 7500 Gold, and in return King Togwaggle will personally assist your plans
(comes with every Call; revived if dead, teleported to the next Call if alive)`,i:124},RM1w:{k:"upgrade",n:"Master Looters",d:"Your units loot Lv4 items.",i:393},RM1x:{k:"upgrade",n:"Trophies of the Pack",d:`Your Heroes get one trophy each:
Garfang - Gnoll Hunger: killing a unit restores 500 HP and gives +30% attack speed for 10 sec (20 sec cooldown)
Hogger - Call of the Pack: every 60 sec 6 Gnoll bonus units join him
Sagepaw - Aura of Renewal: +5 HP/sec to nearby allies`,i:482},RM1y:{k:"upgrade",n:"30 researches",i:393},RM1z:{k:"upgrade",n:"Ying and Yang (Lv1)",d:`Gives: bonus armor and reduces armor to units
Affects: Polo
(doesn't affect enemy Special unit)
(affects friendly Special unit)

Lv1: +1.5 and -1.5 armor in 500 AoE
Lv2: +3 and -3 armor in 500 AoE
Lv3: +4.5 and -4.5 armor in 500 AoE
Lv4: +6  and -6 armor in 500 AoE`,i:483},"RM1{":{k:"upgrade",n:"Mage Slayers or Sashj'tar Brute",d:"Mage Slayers or Sashj'tar Brute",i:338},"RM1|":{k:"upgrade",n:"Pandaren Power (Lv1)",i:34},"RM1}":{k:"upgrade",n:"More Beer (Lv1)",d:`Gives: reduces target's speed in an area
Affects: Brewmaster
(affects organic units only)
(does not affect Special unit)
(250 area of effect)

Lv1: -8% attack rate, -10% move for 10 sec
Lv2: -16% attack rate, -15% move for 10 sec
Lv3: -24% attack rate, -20% move for 10 sec
Lv4: -32% attack rate, -25% move for 10 sec`,i:133},"RM1~":{k:"upgrade",n:"Homing Missiles (Lv1)",d:`Gives: spell damage to air unit
Affects: Firework Team

Lv1: 250 damage
Lv2: 500 damage
Lv3: 750 damage
Lv4: 1000 damage`,i:484},RM20:{k:"upgrade",n:"Cursed Blood (Lv1)",d:`Gives: health regeneration and HP
Affects: Soul Stealer, Trickster, Defiler and Knight Of Nigntmares

Lv1: +1.5 HP/s, +25 HP
Lv2: +3 HP/s, +50 HP
Lv3: +4.5 HP/s, +75 HP
Lv4: +6 HP/s, +100 HP`,i:485},RM21:{k:"upgrade",n:"Instilling Fear (Lv1)",d:`Gives: chance to kill units
Affects: Knight Of Nightmares
(affects non-Hero units only)

Lv1: 5% chance on each attack
Lv2: 10% chance on each attack
Lv3: 15% chance on each attack
Lv4: 20% chance on each attack`,i:486},RM22:{k:"upgrade",n:"Critical Strike (Lv1)",d:`Gives: bonus damage on each attack
Affects: Corrupted Ancient Protector and Corrupted Ancient Defender

Lv1: 10% to do 2.5x damage
Lv2: 20% to do 2.5x damage
Lv3: 30% to do 2.5x damage
Lv4: 40% to do 2.5x damage`,i:487},RM23:{k:"upgrade",n:"Toxic Fire (Lv1)",d:`Gives: deals damage over time
Affects: Nightmare Dragon

Lv1: 6 damage/sec for 2 seconds
Lv2: 12 damage/sec for 3 seconds
Lv3: 18 damage/sec for 4 seconds
Lv4: 24 damage/sec for 5 seconds`,i:488},RM24:{k:"upgrade",n:"Battle Trophies (Lv1)",d:`Gives: upgrade after a kill
Affects: Mushi and Brewmaster

Lv1: can get Lv1 items
Lv2: can get Lv2 items
Lv3: can get Lv3 items
Lv4: can get Lv4 items`,i:489},RM25:{k:"upgrade",n:"Darkness Enthroned (Lv1)",d:`Gives: revives with 50% HP, bonus dmg and attack rate
Affects: Initiate

Lv1: lasts for 5 sec, +8 damage, +10% attack rate
Lv2: lasts for 6 sec, +16 damage, +20% attack rate
Lv3: lasts for 7 sec, +24 damage, +30% attack rate
Lv4: lasts for 8 sec, +32 damage, +40% attack rate`,i:490},RM26:{k:"upgrade",n:"Night's Embrace (Lv1)",d:`Gives: bonus regeneration to All Units/Buildings
Affects: All Units/Buildings
(buildings are invisible during the effect)

Lv1: +4/1 HP/sec for 50s, 4 min cooldown
Lv2: +6/2 HP/sec for 50s, 3 min cooldown
Lv3: +8/3 HP/sec for 50s, 2 min cooldown
Lv4: +10/4 HP/sec for 50s, 1 min cooldown`,i:491},RM27:{k:"upgrade",n:"Darkness Mastery (Lv1)",d:`Gives: chance to refresh cooldowns and restore mana upon casting
Affects: Oracle

Lv1: 5% chance, 18 mana
Lv2: 9% chance, 22 mana
Lv3: 12% chance, 26 mana
Lv4: 14% chance, 30 mana`,i:492},RM28:{k:"upgrade",n:"Battle Wisdom (Lv1)",d:`Gives: bonus damage to nearby units
Affects: Ravenguard

Lv1: +10% damage in 400 AoE
Lv2: +20% damage in 500 AoE
Lv3: +30% damage in 600 AoE
Lv4: +40% damage in 700 AoE`,i:493},RM29:{k:"upgrade",n:"Inspiration Aura (Lv1)",d:`Gives: bonus damage to nearby units
Affects: Marauder

Lv1: +10% damage in 400 AoE
Lv2: +20% damage in 500 AoE
Lv3: +30% damage in 600 AoE
Lv4: +40% damage in 700 AoE`,i:16},RM2a:{k:"upgrade",n:"Battle Rage (Lv1)",d:`Gives: boost to your standing forces
Affects: Killed enemy Heroes
(affects organic units only)
(affects non-Hero units only)

Lv1: +20% damage for 60 seconds
Lv2: +40% damage for 120 seconds
Lv3: +60% damage for 180 seconds
Lv4: +80% damage for 240 seconds`,i:494},RM2b:{k:"upgrade",n:"Fertile Ground (Lv1)",d:`Gives: chance to spawn a Spoiled Treant
Affects: Your dying units

Lv1: 10% chance, has Entangled Roots
deals 20/40/60/80 dmg, 2/4/6/8 sec stun
Lv2: 12% chance, has Cripple
reduces unit's damage by 20%/40%/60%
Lv3: 14% chance, has Spoilage
reduces unit's armor by 6/12
Lv4: 16% chance, has Recovery
2% chance to spawn a Plague Treant`,i:495},RM2c:{k:"upgrade",n:"Shadow Armor (Lv1)",d:`Gives: armor increase ability
Affects: Defiler

Lv1: +3 armor for 60 seconds
Lv2: +6 armor for 80 seconds
Lv3: +9 armor for 100 seconds
Lv4: +12 armor for 120 seconds`,i:496},Recb:{k:"upgrade",n:"Small Venom Glands (Lv1)",d:`Gives:
+4 Snap Dragon damage
+8 Couatl damage
+12 Sea Turtle damage
+15 Tidal Guardian damage`,i:497},Redc:{k:"upgrade",n:"Blood Magic (Lv1)",d:`Gives:
Sorceress can cast Slow
Slows enemy unit by 15%
(affects organic units only)
(affects non-Hero units only)
+24 Dragonhawk Rider damage
+12 Sorceress damage
+0.5 MP/sec Sorceress mana reg`,i:498},Redt:{k:"upgrade",n:"Druidism (Lv1)",d:`Gives:
Druid can cast Rejuvenation
Heals 125 HP over 5s
(affects organic units only)
(affects non-Hero units only)
+12 Druid damage
+0.5 MP/sec Druid mana reg`,i:499},Reeb:{k:"upgrade",n:"Strength of the Wild (Lv1)",d:`Gives: additional abilities
Affects: Druid of the Claw and Druid of the Talon
(Claw Druid might 1.2s Bash on attack)
(Talon Druid might use Faerie Fire on cast)

Lv1: 10% for 10 dmg / 10% on -3 armor for 60 sec
Lv2: 20% for 20 dmg / 20% on -6 armor for 80 sec
Lv3: 30% for 30 dmg / 30% on -9 armor for 100 sec
Lv4: 40% for 40 dmg / 40% on -12 armor for 120 sec`,i:500},Reec:{k:"upgrade",n:"Animal Synergy (Lv1)",d:`Gives: bonus attack rate and evasion
Affects: Huntress and Hippogryph Rider

Lv1: +5% attack rate, +5% evasion
Lv2: +10% attack rate, +10% evasion
Lv3: +15% attack rate, +15% evasion
Lv4: +20% attack rate, +20% evasion`,i:501},Rehs:{k:"upgrade",n:"Shapeshift (Lv1)",d:`Gives: ability to transform into animal
Affects: Druid of the Claw and Druid of the Talon
(animal form gives bonus stats)

Lv1: +6 damage, +25 hit points and +2 armor
Lv2: +12 damage, +50 hit points and +4 armor
Lv3: +18 damage, +75 hit points and +6 armor
Lv4: +24 damage, +100 hit points and +8 armor`,i:422},Reht:{k:"upgrade",n:"Ancient Masonry (Lv1)",d:`Gives:
Spawning Pool
(Grants 25 gold every 30 seconds)
+500 Building hit points
+2 Building armor`,i:502},Reib:{k:"upgrade",n:"Slow Poison (Lv1)",d:`Gives: deals damage over time
Affects: Archer and Hippogryph Rider
(affects organic units only)

Lv1: 6 damage/sec for 10 seconds
Lv2: 12 damage/sec for 12 seconds
Lv3: 18 damage/sec for 14 seconds
Lv4: 24 damage/sec for 16 seconds`,i:503},Rema:{k:"upgrade",n:"Earth Armor (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:504},Remg:{k:"upgrade",n:"Ricochet (Lv1)",d:`Gives: bouncing and damage
Affects: Huntress
(20% damage loss per bounce)
(does not affect buildings)

Lv1: 1 bounce and +6 damage
Lv2: 2 bounce and +12 damage
Lv3: 3 bounce and +18 damage
Lv4: 4 bounce and +24 damage`,i:368},Remk:{k:"upgrade",n:"Critical Hit (Lv1)",d:`Gives: bonus damage on each attack
Affects: Archer and Hippogryph Rider

Lv1: 10% to do 2.75x damage
Lv2: 20% to do 3x damage
Lv3: 30% to do 3.25x damage
Lv4: 40% to do 3.5x damage`,i:505},Renb:{k:"upgrade",n:"Living Armor (Lv1)",d:`Gives:
Herb Shop
(Grants 25 gold every 30 seconds)
+500 Building hit points
+0.2 HP/s life regeneration
+1 Building armor`,i:506},Repb:{k:"upgrade",n:"Mighty Blow (Lv1)",d:`Gives: chance to stun with extra dmg
Affects: Myrmidon and Purple Makrura
(does not affect Special unit)
(has 0.5s duration on Heroes)

Lv1: 10% for 10 damage, 1.2s stun
Lv2: 20% for 20 damage, 1.4s stun
Lv3: 30% for 30 damage, 1.6s stun
Lv4: 40% for 40 damage, 1.8s stun`,i:507},Repm:{k:"upgrade",n:"Iron Armor (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:508},Rerh:{k:"upgrade",n:"Solid Boulders (Lv1)",d:`Gives: chance to stun on each attack
Affects: Ancient Defender and Ancient Protector
(does not affect on Special Unit)

Lv1: 15% chance for 2.2 sec stun
Lv2: 25% chance for 2.4 sec stun
Lv3: 35% chance for 2.6 sec stun
Lv4: 45% chance for 2.8 sec stun`,i:509},Rers:{k:"upgrade",n:"Mana Pool (Lv1)",d:`Gives:
+15 Arcane Tower damage
+15 Barracks damage
+20 Arcane Sanctum damage`,i:510},Resc:{k:"upgrade",n:"Iron Weapons (Lv1)",d:`Gives:
+4 Bladedancer damage
+4 Archer damage
+4 Guardian damage
+6 Strider damage
+12 Glaive Thrower damage`,i:511},Resi:{k:"upgrade",n:"Elven Masonry (Lv1)",d:`Gives:
Mage Guild
(Grants 25 gold every 30 seconds)
+500 Building hit points
+2 Building armor`,i:377},Resm:{k:"upgrade",n:"Moon's Chant (Lv1)",d:`Gives:
+4 Transmorph damage
+4 Archer damage
+6 Huntress damage
+8 Hippogryph Rider damage`,i:512},Resw:{k:"upgrade",n:"Wild Wrath (Lv1)",d:`Gives:
+12 Ancient Defender damage
+15 Ancient Protector damage
+15 Ancient of War damage
+20 Tree of Life damage`,i:513},Reuv:{k:"upgrade",n:"High Preasure Glands (Lv1)",d:`Gives: bonus range and attack rate
Affects: Snap Dragon and Couatl

Lv1: +25 range, +6% attack rate
Lv2: +50 range, +12% attack rate
Lv3: +75 range, +18% attack rate
Lv4: +100 range, +24% attack rate`,i:514},Rews:{k:"upgrade",n:"Highborne Blood (Lv1)",d:`Gives: bonus HP and regeneration
Affects: Myrmidon, Gorgon and Siren

Lv1: +20 hit points and +1.5 HP/s
Lv2: +40 hit points and +3 HP/s
Lv3: +60 hit points and +4.5 HP/s
Lv4: +80 hit points and +6 HP/s`,i:515},Rgfo:{k:"upgrade",n:"Vengeance (Lv1)",d:`Gives: chance to spawn a Wisp
Affects: Your dying units

Lv1: 10% chance, has Healing Wave
heals 50/75/100/125 HP to 3 units
Lv2: 12% chance, has Mana Burn
burns 20/40/60 mana
Lv3: 14% chance, has Silence
silences for 10/20 seconds
Lv4: 16% chance, has Faerie Dust
+15% damage to 1 unit`,i:516},Rguv:{k:"upgrade",n:"Keep Lock",i:517},Rhac:{k:"upgrade",n:"Human Masonry (Lv1)",d:`Gives:
Marketplace
(Grants 25 gold every 30 seconds)
+500 Building hit points
+2 Building armor`,i:325},Rhan:{k:"upgrade",n:"Animal War Training (Lv1)",d:`Gives: bonus hit points and attack rate
Affects: Knight and Gryphon Rider

Lv1: +25 hit points, +5% attack rate
Lv2: +50 hit points, +10% attack rate
Lv3: +75 hit points, +15% attack rate
Lv4: +100 hit points, +20% attack rate`,i:518},Rhar:{k:"upgrade",n:"Brass Armor (Lv1)",d:`Gives:
+20 Unit hit points
+2 Unit armor`,i:324},Rhcd:{k:"upgrade",n:"Rune Engraving (Lv1)",d:`Gives:
Battle Priest can use Lv1Runes
Lv1 runes:
Rune #1 Heals one organic unit for 90 HP
Rune #2 Shield on friendly unit, blocks 90 magic damage
Rune #3 +20% AS to friendly unit for 60 sec
Rune #4 Deals 30 dmg and stuns 3 times in 250 AoE
Rune #5 Summons Spirit with aura for 15 sec
(+3 HP/sec)
+12 Battle Priest damage
+0.5 MP/sec Battle Priest mana reg`,i:519},Rhde:{k:"upgrade",n:"Defend (Lv1)",d:`Gives: chance to block an attack, bonus HP/sec
Affects: Footman

Lv1: 10% chance and +2 HP/s
Lv2: 20% chance and +4 HP/s
Lv3: 30% chance and +6 HP/s
Lv4: 40% chance and +8 HP/s`,i:520},Rhfc:{k:"upgrade",n:"Alchemy (Lv1)",d:`Gives:
Alchemist can use Concussion Potion
Gives enemy 25% chance to miss
(affects organic units only)
(affects non-Hero units only)
+12 Alchemist damage
+0.5 MP/sec Alchemist mana reg`,i:521},Rhfl:{k:"upgrade",n:"Explosive Shot (Lv1)",d:`Gives: chance to deal AoE dmg
Affects: Arrow Tower

Lv1: 15% to deal 30 dmg in 125 AoE
Lv2: 30% to deal 40 dmg in 150 AoE
Lv3: 45% to deal 50 dmg in 175 AoE
Lv4: 60% to deal 60 dmg in 200 AoE`,i:522},Rhfs:{k:"upgrade",n:"Missile Launchers (Lv1)",d:`Gives: 50% chance on hit to launch missiles
Affects: All Mechanical non-Hero units
(each missile deals 40 damage)
(deals half damage to buildings)
(5 seconds cooldown on proc)

Lv1: launches 1 missile
Lv2: launches 2 missile
Lv3: launches 3 missile
Lv4: launches 4 missile`,i:523},Rhgb:{k:"upgrade",n:"Advanced Guns (Lv1)",d:`Gives: bonus damage and attack rate
Affects: All Mechanical units

Lv1: +6/8/12 damage, +5% attack rate
Lv2: +12/16/24 damage, +10% attack rate
Lv3: +18/24/36 damage, +15% attack rate
Lv4: +24/32/48 damage, +20% attack rate`,i:524},Rhhb:{k:"upgrade",n:"Punchers (Lv1)",d:`Gives:
+4 Brawler damage
+6 Blaster damage`,i:525},Rhla:{k:"upgrade",n:"Leather Armor (Lv1)",d:`Gives:
+20 Unit hit points
+2 Unit armor`,i:526},Rhlh:{k:"upgrade",n:"Brass Arrowheads (Lv1)",d:`Gives:
+4 Crossbowman damage
+4 Rifleman damage
+12 Ballista damage
+15 Arrow Tower damage
+15 Barracks damage
+20 Castle damage`,i:527},Rhme:{k:"upgrade",n:"Brass Swords (Lv1)",d:`Gives:
+4 Footman damage
+6 Knight damage
+8 Gryphon Rider damage`,i:308},Rhpm:{k:"upgrade",n:"Iron Armor (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:528},Rhpt:{k:"upgrade",n:"White Magic (Lv1)",d:`Gives:
Mage can cast Holy Light
Instantly heals unit for 100 HP
(affects organic units only)
(affects non-Hero units only)
+12 Mage damage
+0.5 MP/sec Mage mana reg`,i:529},Rhra:{k:"upgrade",n:"Crude Gunpowder (Lv1)",d:`Gives:
+4 Rifleman damage
+6 Steam Tank damage
+8 Gyrocopter damage
+12 Mortar Buggy damage
+15 Cannon Turret damage
+20 Grand Hall damage`,i:530},Rhri:{k:"upgrade",n:"Fortifications (Lv1)",d:`Gives:
Merchant Camp
(Grants 25 gold every 30 seconds)
+500 Building hit points
+2 Building armor`,i:338},Rhrt:{k:"upgrade",n:"Iron Hammers (Lv1)",d:`Gives:
+4 Zealot damage
+15 Hall of Warriors damage`,i:531},Rhse:{k:"upgrade",n:"Stone Craftsmanship (Lv1)",d:`Gives:
Foundry
(Grants 25 gold every 30 seconds)
+500 Building hit points
+2 Building armor`,i:338},Rhss:{k:"upgrade",n:"Combat Training (Lv1)",d:`Gives: bonus damage, attack rate and HP regeneration
Affects: Barbarian, Axethrower and Bear Rider

Lv1: +4/6 dmg, +5% AS and +2 HP/sec
Lv2: +8/12 dmg, +10% AS and +4 HP/sec
Lv3: +12/18 dmg, +15% AS and +6 HP/sec
Lv4: +16/24 dmg, +20% AS and +8 HP/sec`,i:320},Rhst:{k:"upgrade",n:"Crude BOOMpowder (Lv1)",d:`Gives:
+4 Engineer damage
+4 Sapper damage
+8 Zeppelin damage
+12 Rocket Buggy damage
+15 Armory damage
+15 Gun Turret damage
+20 Outpost damage`,i:530},Rnam:{k:"upgrade",n:"Coral Scales (Lv1)",d:`Gives:
+20 Unit hit points
+2 Unit armor`,i:532},Rnat:{k:"upgrade",n:"Coral Blades (Lv1)",d:`Gives:
+4 Siren damage
+4 Purple Makrura damage
+6 Myrmidon damage`,i:533},Rnen:{k:"upgrade",n:"Noob Barracks",i:325},Rnsb:{k:"upgrade",n:"Maxed Out",i:534},Rnsi:{k:"upgrade",n:"Sentry",i:535},Rnsw:{k:"upgrade",n:"Arcane Magic (Lv1)",d:`Gives:
Gorgon can cast Abolish Magic
Dispels buffs from units
(affects non-Hero units only)
+12 Gorgon damage
+0.5 MP/sec Gorgon mana reg
+45 Temple of Tides damage
+60 Shrine of Azshara damage`,i:250},Roar:{k:"upgrade",n:"Brass Armor (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:536},Robf:{k:"upgrade",n:"Feral Instincts (Lv1)",d:`Gives: increases base evasion
Affects: Raider, Wind Rider and Shaman
(affects Rexxar's summons)

Lv1: +5% evasion
Lv2: +10% evasion
Lv3: +15% evasion
Lv4: +20% evasion`,i:537},Robk:{k:"upgrade",n:"Spiked Barricades (Lv1)",d:`Gives:
Tannery
(Grants 25 gold every 30 seconds)
Spiked Barricades
(Deals 25 dmg to melee attacker)
+500 Building hit points
+1 Building armor`,i:538},Robs:{k:"upgrade",n:"Brass Ranged Weapons (Lv1)",d:`Gives:
+4 Pikeslinger damage
+8 Wyvern damage
+12 Slingshot damage
+15 Pike Tower damage
+20 Chief's Hall damage`,i:539},Roen:{k:"upgrade",n:"Seasoned Troops (Lv1)",d:`Gives: health regeneration and HP
Affects: Grunt, Scout, Shaman and Raider

Lv1: +1.5 HP/s, +25 HP
Lv2: +3 HP/s, +50 HP
Lv3: +4.5 HP/s, +75 HP
Lv4: +6 HP/s, +100 HP`,i:540},Rolf:{k:"upgrade",n:"Brass Blades (Lv1)",d:`Gives:
+4 Scullsplinter damage
+6 Beastrider damage
+12 Demolisher damage
+20 Stronghold damage`,i:541},Rome:{k:"upgrade",n:"Brass Melee Weapons (Lv1)",d:`Gives:
+4 Axeman damage
+6 Champion damage`,i:542}};var oo={R04K:{k:"upgrade",n:"Demolition Egspert (Lv1)",d:`Gives: extra unit in each wave
Affects: All Barracks
(can capture neutral buildings)

Lv1: has BUUBY Trep (invisible damage trap)
100/200/300/400 damage
Lv2: has Scrap Mine (invisible stun trap)
30/60/90 sec duration, 2/3/4 sec stun
Lv3: has Demolition Aura (reduces armor)
-3/-6 armor to buildings
Lv4: has Sentry Gun (attacks enemies)
summons 1 turret`,i:318},R04L:{k:"upgrade",n:"Call to Arms (Lv1)",d:`Gives: extra unit in each wave
Affects: All Barracks
(can capture neutral buildings)

Lv1: has Liquid Fire (deals damage over time)
10/20/30/40 damage/sec for 10/12/14/16 seconds
(affects buildings only)
Lv2: has Endurance Aura (bonus attack rate)
+4%/+8%/+12% in 700 AoE
Lv3: has Critical Strike (bonus damage on attack)
10/20% chance to x2.5/x3.5 damage
Lv4: has Inspiraton Aura (bonus damage)
+15% damage in 700 AoE
(doesn't affect Special unit)`,i:319},R04M:{k:"upgrade",n:"Melee Drills",d:`Gives:
Increases chance to 20%`,i:320},R04N:{k:"upgrade",n:"Pillage (Lv1)",d:`Gives: bonus gold with each attack
Affects: Raider
(affects buildings and mechanical units)

Lv1: 3 and 1 gold per hit
Lv2: 6 and 2 gold per hit
Lv3: 9 and 3 gold per hit
Lv4: 12 and 4 gold per hit`,i:321},R04O:{k:"upgrade",n:"Melee Drills",i:322},R04P:{k:"upgrade",n:"Source of Magic",i:279},R04Q:{k:"upgrade",n:"Proof of Strength (Lv1)",d:`Gives: bonus damage in 1500 AoE
Affects: Killed enemy Heroes

Lv1: +20% damage for 45 seconds
Lv2: +40% damage for 95 seconds
Lv3: +60% damage for 145 seconds
Lv4: +80% damage for 195 seconds`,i:323},R04R:{k:"upgrade",n:"Armor lv1",i:324},R04S:{k:"upgrade",n:"Masonry lv1",i:325},R04T:{k:"upgrade",n:"Magic lv1",i:326},R04U:{k:"upgrade",n:"Arcane Mastery",i:327},R04V:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Sorceress damage`,i:300},R04W:{k:"upgrade",n:"Adaptation (Lv1)",d:`Gives: bonus damage and HP regeneration
Affects: Snap Dragon, Sea Turtle and Sashj'tar Brute

Lv1: +4/12 dmg, +1.5 HP/s
Lv2: +8/24 dmg, +3 HP/s
Lv3: +12/36 dmg, +4.5 HP/s
Lv4: +16/48 dmg, +6 HP/s`,i:328},R04X:{k:"upgrade",n:"Basic Power Generator",d:`Gives:
+0.1 MP/sec Outpost mana reg`,i:329},R04Y:{k:"upgrade",n:"Basic Refinement",d:`Gives:
+5% building attack rate
+15 Gun Turret damage
+15 Armory damage
+20 Outpost damage`,i:330},R04Z:{k:"upgrade",n:"Dragon Blade (Lv1)",d:`Gives:
+4 Draconid Warrior damage
+4 Draconid Archer damage
+6 Draconid Champion damage
+20 Dragon Keep damage`,i:331},R050:{k:"upgrade",n:"Basic Storage Stone",d:`Gives:
+0.1 MP/sec Grand Hall  mana reg`,i:293},R051:{k:"upgrade",n:"Basic Magic Torrent",d:`Gives:
Cannon Barrage
-5 mana cost
-5s cooldown
Rocket Barrage
-10 mana cost
-20s cooldown`,i:291},R052:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Battle Priest damage
-10% Battle Priest spell cooldown
Ironskin +2 armor
Thunder Wave +25 damage
Repair +50 HP heals`,i:332},R053:{k:"upgrade",n:"Source of Magic",i:279},R054:{k:"upgrade",n:"Draconid Fire (Lv1)",d:`Gives:
+8 Black Drake damage
+12 Black Dragon damage
+15 Draconid Tower damage
+15 Barracks damage`,i:333},R055:{k:"upgrade",n:"Critical Hit (Lv1)",d:`Gives: bonus damage on each attack
Affects: Javelineer and Pegasus Rider

Lv1: 10% to do 2.25x damage
Lv2: 20% to do 2.25x damage
Lv3: 30% to do 2.25x damage
Lv4: 35% to do 2.75x damage`,i:334},R056:{k:"upgrade",n:"Shield Training (Lv1)",d:`Gives: increases base evasion and bonus HP
Affects: Enforcer, Javelineer, Rogue Wizard and Bandit

Lv1: +5% evasion and 25 HP
Lv2: +10% evasion and 50 HP
Lv3: +15% evasion and 75 HP
Lv4: +20% evasion and 100 HP`,i:335},R057:{k:"upgrade",n:"Dragon Scale (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:336},R058:{k:"upgrade",n:"Animal War Training (Lv1)",d:`Gives: bonus hit points and attack rate
Affects: Marauder and Pegasus Rider

Lv1: +25 hit points, +5% attack rate
Lv2: +50 hit points, +10% attack rate
Lv3: +75 hit points, +15% attack rate
Lv4: +100 hit points, +20% attack rate`,i:337},R059:{k:"upgrade",n:"Dragon Masonry (Lv1)",d:`Gives:
Dragon Forge
(Grants 25 gold every 30 seconds)
Decay Aura
(Deals 10 dmg/sec)
+500 Building hit points
+1 Building armor`,i:338},R05A:{k:"upgrade",n:"HE Rounds (Lv1)",d:`Gives: chance to stun on each attack
Affects: Mortar and Mortar Tower
(does not affect Special unit)

Lv1: 15% chance for 2.2 sec stun
Lv2: 30% chance for 2.4 sec stun
Lv3: 45% chance for 2.6 sec stun
Lv4: 60% chance for 2.8 sec stun`,i:211},R05B:{k:"upgrade",n:"Bandit (Lv1)",d:`Gives: extra unit in each wave
Affects: All Barracks
(can capture neutral buildings)

Lv1: has Profit Aura (bonus gold)
+1/+2/+3/+4 gold per kill
Lv2: has Bleed (reduce unit's speed)
15%/30%/45% chance, -25% speed for 60 sec
Lv3: has Big Smoke Grenade (chance to miss)
45%/60% miss for 6/8 sec in 175 AoE
Lv4: has Bribe (controls enemy units)
One enemy unit every 60 sec`,i:339},R05C:{k:"upgrade",n:"Field Upgrade (Lv1)",d:`Gives: upgrade after a kill
Affects: All non-Hero organic units

Lv1: can get Lv1 items
Lv2: can get Lv2 items
Lv3: can get Lv3 items
Lv4: can get Lv4 items`,i:340},R05D:{k:"upgrade",n:"Potency",d:`Gives:
3 damage per second`,i:341},R05E:{k:"upgrade",n:"Corrupted Dragon (Lv1)",d:`Gives:
Draconid Mage can cast Fire Bolt
Stuns the target for 3 seconds
(has 1.5s duration on Heroes)
+18 Draconid Mage damage
+0.5 MP/sec Draconid Mage mana reg`,i:342},R05F:{k:"upgrade",n:"Enkindling (Lv1)",d:`Gives: damage over time
Affects: Draconid Archer
(affects buildings only)

Lv1: 10 damage/sec for 10 seconds
Lv2: 20 damage/sec for 12 seconds
Lv3: 30 damage/sec for 14 seconds
Lv4: 40 damage/sec for 16 seconds`,i:343},R05G:{k:"upgrade",n:"Melting Armour (Lv1)",d:`Gives: chance, reduce target's armor on attack
Affects: Draconid Tower, Black Drake and Elite Ambusher
(doesn't affect Special unit)

Lv1: 20% chance, -3 armor for 3 sec
Lv2: 40% chance, -6 armor for 4 sec
Lv3: 60% chance, -9 armor for 5 sec
Lv4: 80% chance, -12 armor for 6 sec`,i:344},R05H:{k:"upgrade",n:"Devour (Lv1)",d:`Gives: bonus attack rate and heals after a kill
Affects: Draconid Warrior and Draconid Champion

Lv1: 50 HP and +10% attack rate for 10 seconds
Lv2: 80 HP and +20% attack rate for 10 seconds
Lv3: 120 HP and +30% attack rate for 10 seconds
Lv4: 150 HP and +40% attack rate for 10 seconds`,i:345},R05I:{k:"upgrade",n:"Dragon's Blood (Lv1)",d:`Gives: bonus armor and hit points
Affects: Draconid Warrior, Draconid Champion and Black Drake

Lv1: +2 armor, +40 HP
Lv2: +4 armor, +80 HP
Lv3: +6 armor, +120 HP
Lv4: +8 armor, +160 HP`,i:346},R05J:{k:"upgrade",n:"Dancing Fire (Lv1)",d:`Gives: area damage
Affects: Black Dragon

Lv1: 80 damage in 300 AoE
Lv2: 160 damage in 300 AoE
Lv3: 240 damage in 300 AoE
Lv4: 320 damage in 300 AoE`,i:347},R05L:{k:"upgrade",n:"Lurking Stalker (Lv1)",d:`Gives: extra unit in each wave
Affects: All Barracks
(can capture neutral buildings)

Lv1: has Shadow Strike (dmg to ranged units)
30/60/90/120 damage
Lv2: has Endurance Aura (bonus attack rate)
+4%/+8%/+12% in 700 AoE
Lv3: has Chain Lightning (damage spell)
100/140 damage to 7 units
Lv4: has Critical Strike (bonus damage on attack)
15% chance for 4x damage`,i:348},R05N:{k:"upgrade",n:"Kings of Slaughter (Lv1)",d:`Gives: Power from Hero kills, unlocks 5th abilities
Affects: Heroes

Lv1: heals 5% HP, +1 main stat
Lv2: heals 10% HP, +1 to all stats
Lv3: heals 10% HP, give a Spell Shield Amulet
Lv4: heals 15% HP, +1 main stat`,i:349},R05O:{k:"upgrade",n:"Dragon Staff",i:281},R05P:{k:"upgrade",n:"Vulpera Knives (Lv1)",d:`Gives:
+4 Scavenger damage
+6 Hyena Rider damage
+15 Vulpera Village damage
+20 Vulpera Town damage`,i:350},R05Q:{k:"upgrade",n:"Basic Draconid Fire",d:`Gives:
+8 Black Drake damage
+12 Black Dragon damage
+15 Draconid Tower damage
+15 Barracks damage`,i:351},R05R:{k:"upgrade",n:"Vulpera Bow (Lv1)",d:`Gives:
+4 Ranger damage
+12 Fire Tail damage
+15 Vulpera Tower damage`,i:352},R05S:{k:"upgrade",n:"Vulpera Armor (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:353},R05T:{k:"upgrade",n:"Basic Dragon Scale",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:354},R05U:{k:"upgrade",n:"Vulpera Masonry (Lv1)",d:`Gives:
Trading Caravan
(Grants 25 gold every 30 seconds)
Sand Aura
(-5% Paralysis Aura)
(1500 range)
+500 Building hit points
+1 Building armor`,i:355},R05V:{k:"upgrade",n:"Potion Mastery (Lv1)",d:`Gives:
Fury Сhemist can cast Living Flames Potion
15 dmg/s for 20s to 1 unit
(affects organic units only)
(affects non-Hero units only)
+12 Vulpera Сhemist damage
+0.5 MP/sec Vulpera Сhemist mana reg
+24 Vulture damage`,i:356},R05W:{k:"upgrade",n:"Basic Dragon Scale",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:354},R05X:{k:"upgrade",n:"Runed Armor",i:357},R05Y:{k:"upgrade",n:"Out in the Wilds (Lv1)",d:`Gives: bonus dmg and attack rate, heal
Affects: Vulture, Fire Tail
(Heals when they pass any neutral building)

Lv1: +10 dmg, +5% attack rate, restores 25% HP
Lv2: +20 dmg, +10% attack rate, restores 50% HP
Lv3: +30 dmg, +15% attack rate, restores 75% HP
Lv4: +40 dmg, +20% attack rate, restores 100% HP`,i:358},R05Z:{k:"upgrade",n:"Pounce (Lv1)",d:`Gives: chance to dismount instead of dying
Affects: Hyena Rider

Lv1: 10%, has Savings (gives gold upon dying)
(deals 8/16/24/32 gold when this unit dies)
Lv2: 20%, has Bleed (reduce unit's speed)
(15%/30%/45% chance, -25% speed for 60 sec)
Lv3: 30%, has Inspiration Aura (damage aura)
(10%/20% damage bonus)
Lv4: 40%, has Serpent Ward (summons a unit)
(Summons a Serpent Ward)`,i:359},R060:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Defiler damage
-10% Defiler spell cooldown
Cursed power +0.5x
Void Rain +40 damage
Shadow Word DEATH -25 mana cost`,i:360},R061:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus attack rate, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate +2 Mana Stone upgrade
Lv3: +30% attack rate +3 Mana Stone upgrade
Lv4: +40% attack rate +4 Mana Stone upgrade`,i:304},R062:{k:"upgrade",n:"Use Mana Stone",d:"Restores 125 mana.",i:361},R063:{k:"upgrade",n:"Careful Investitions (Lv1) [|cffffcc0R]",d:`Gives: economy boost, late game power
Affects: None

Lv1: +50 Gold per min, +1 Mana Stone upgrade
Lv2: +100 Gold per min, +2 Mana Stone upgrade
Lv3: +150 Gold per min, +3 Mana Stone upgrade
Lv4: +200 Gold per min, +4 Mana Stone upgrade`,i:304},R064:{k:"upgrade",n:"Careful Investitions (Lv1) [|cffffcc0R]",d:`Gives: economy boost, late game power
Affects: None

Lv1: +50 Gold per min, +1 Mana Stone upgrade
Lv2: +100 Gold per min, +2 Mana Stone upgrade
Lv3: +150 Gold per min, +3 Mana Stone upgrade
Lv4: +200 Gold per min, +4 Mana Stone upgrade`,i:304},R065:{k:"upgrade",n:"Basic Dragon Scale",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:354},R066:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Vulpera Сhemist damage
-10% Vulpera Сhemist spell cooldown
Living Flames Potion +5 damage
Questionable Medicine +2% attack rate, +20 HP, +2.5% damage, +1 armor
Fire Wave +25 damage`,i:332},R067:{k:"upgrade",n:"Careful Investitions (Lv1) [|cffffcc0R]",d:`Gives: economy boost, late game power
Affects: None

Lv1: +50 Gold per min, +1 Mana Stone upgrade
Lv2: +100 Gold per min, +2 Mana Stone upgrade
Lv3: +150 Gold per min, +3 Mana Stone upgrade
Lv4: +200 Gold per min, +4 Mana Stone upgrade`,i:304},R068:{k:"upgrade",n:"Spare Potion (Lv1)",d:`Gives: self-healing ability
Affects: Scavenger, Ranger, Chemist, Riders

Lv1: restores 40 HP
Lv2: restores 80 HP
Lv3: restores 120 HP
Lv4: restores 160 HP`,i:362},R069:{k:"upgrade",n:"Cleaving Attack (Lv1)",d:`Gives: area damage on each attack
Affects: Scavenger, Hyena Rider

Lv1: 8% to do 20 damage in 200 AoE
Lv2: 16% to do 30 damage in 200 AoE
Lv3: 24% to do 40 damage in 200 AoE
Lv4: 32% to do 50 damage in 200 AoE`,i:363},R06A:{k:"upgrade",n:"Tricky (Lv1)",d:`Gives: bonus damage on each attack
Affects: Scavenger, Ranger

Lv1: 10% to do 1.75x extra dmg
Lv2: 20% to do 2x extra dmg
Lv3: 30% to do 2.25х extra dmg
Lv4: 40% to do 2.5x extra dmg`,i:364},R06B:{k:"upgrade",n:"Fast Paws (Lv1)",d:`Gives: chance to attack twice
Affects: Fury Ranger, Vulpera Tower

Lv1: 8% chance
Lv2: 16% chance
Lv3: 24% chance
Lv4: 32% chance`,i:365},R06C:{k:"upgrade",n:"Finders Keepers (Lv1)",d:`Gives: ability to steal gold on kill, increased dmg
Affects: Scavenger, Hyenas Rider
(Type -rob to see how much Gold you stole)

Lv1: 3 Gold per kill, +2 dmg
Lv2: 6 Gold per kill, +4 dmg
Lv3: 9 Gold per kill, +6 dmg
Lv4: 12 Gold per kill, +8 dmg`,i:366},R06D:{k:"upgrade",n:"Cunning Plans (Lv1)",d:`Gives: side-lane power, army power
Affects: Neutral buildings
(Neutral buildings grant double effect to you)

Lv1: spawn a random unit every 80 seconds
Lv2: spawn a random unit every 65 seconds
Lv3: spawn a random unit every 50 seconds
Lv4: spawn a random unit every 35 seconds`,i:367},R06E:{k:"upgrade",n:"Ricochet (Lv1)",d:`Gives: bouncing projectyles
Affects: Huntress
(20% damage loss per bounce)
(does not affect buildings)

Lv1: can bounce 1 time
Lv2: can bounce 2 times
Lv3: can bounce 3 times
Lv4: can bounce 4 times`,i:368},R06F:{k:"upgrade",n:"Basic Storage Stone",d:`Gives:
+0.1 MP/sec Vulpera Town mana reg`,i:293},R06G:{k:"upgrade",n:"Basic Magic Torrent",d:`Gives:
Arrow Voley
+70 AoE
Living Sands
+1000 AoE`,i:291},R06H:{k:"upgrade",n:"Source of Magic",i:279},R06I:{k:"upgrade",n:"Devour (Lv1)",d:`Gives: bonus attack rate and heals after a kill
Affects: Draconid Warrior and Champion

Lv1: 30 HP and +10% attack rate for 10 seconds
Lv2: 60 HP and +20% attack rate for 10 seconds
Lv3: 90 HP and +30% attack rate for 10 seconds
Lv4: 120 HP and +40% attack rate for 10 seconds`,i:345},R06J:{k:"upgrade",n:"Water Spear (Lv1)",d:`Gives:
+12 Murloc Catapult damage
+15 Murloc Barracks damage
+15 Murloc Tower damage
+20 Murloc Hall damage`,i:369},R06K:{k:"upgrade",n:"Basic Storage Stone",d:`Gives:
+0.1 MP/sec Venthyr Town mana reg`,i:289},R06L:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R06M:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R06N:{k:"upgrade",n:"Pandaren Power (Lv1)",i:34},R06O:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R06P:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R06Q:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R06R:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R06S:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R06T:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R06U:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R06V:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R06W:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R06X:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Soul Master damage
-10% Soul Master spell cooldown
False Life +5s duration
Fire Rain +25 damage
Anima Infusion +5 HP/sec, +3 target`,i:302},R06Y:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R06Z:{k:"upgrade",n:"Pandaren Power (Lv1)",i:34},R070:{k:"upgrade",n:"Pandaren Power (Lv1)",i:34},R071:{k:"upgrade",n:"Shamanism (Lv1)",d:`Gives:
Shaman can cast Bloodlust
+13% attack rate for 60s
(affects organic units only)
(affects non-Hero units only)
+12 Shaman damage
+0.5 MP/sec Shaman mana reg`,i:284},R072:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R073:{k:"upgrade",n:"Pandaren Power (Lv1)",i:34},R074:{k:"upgrade",n:"Pandaren Power (Lv1)",i:34},R075:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R076:{k:"upgrade",n:"Murloc Scale (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:370},R077:{k:"upgrade",n:"Hut Masonry (Lv1)",d:`Gives:
Traiding Grounds
(Grants 25 gold every 30 seconds)
Thick Fog
(+4% Evasion)
+500 Building hit points
+1 Building armor`,i:371},R078:{k:"upgrade",n:"Ocean Shamanism (Lv1)",d:`Gives:
Murloc Mage can cast Water Shackles
Slows enemy unit by 15%
(affects organic units only)
(affects non-Hero units only)
+12 Murloc Mage damage
+0.5 MP/sec Murloc Mage mana reg`,i:372},R079:{k:"upgrade",n:"High Population (Lv1)",d:`Gives: extra units in each wave
Affects: All Barracks

Lv1: 1 Murloc Scout
Lv2: 1 Murloc Scout and 1 Murloc Stalker
Lv3: Extra Scout gains Open Wounds
Lv4: Extra Stalker gains Poisoned Weapons`,i:373},R07A:{k:"upgrade",n:"Brass Blades (Lv1)",d:`Gives:
+4 Fighter damage
+6 Hog Rider damage
+12 Stonecrusher damage
+15 Barracks damage`,i:374},R07B:{k:"upgrade",n:"Brass Ranged Weapons (Lv1)",d:`Gives:
+4 Poacher damage
+8 Hawk Rider damage
+15 Savage Tower damage
+20 Camp Gnoll damage`,i:375},R07C:{k:"upgrade",n:"Scavenged Armor (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:376},R07D:{k:"upgrade",n:"Fortifications (Lv1)",d:`Gives:
War Mill
(Grants 25 gold every 30 seconds)
+500 Building hit points
+2 Building armor`,i:377},R07E:{k:"upgrade",n:"Shamanism (Lv1)",d:`Gives:
Shaman can cast Fear
Reduces unit's damage by 25%
(affects organic units only)
(affects non-Hero units only)
+12 Shaman damage
+0.5 MP/sec Shaman mana reg`,i:378},R07F:{k:"upgrade",n:"Hunting Instinct (Lv1)",d:`Gives: bonus damage, range and attack rate
Affects: Murloc Spear Thrower and Murloc Stalker

Lv1: +8 damage, +25 range, +5% attack rate
Lv2: +16 damage, +50 range, +10% attack rate
Lv3: +24 damage, +75 range, +15% attack rate
Lv4: +32 damage, +100 range, +20% attack rate`,i:379},R07G:{k:"upgrade",n:"Bestial Agility (Lv1)",d:`Gives: bonus attack rate and evasion
Affects: Fighter, Hog Rider and Stonecrusher
(affects summoned Timber Wolves)

Lv1: +3% attack rate, +3% evasion
Lv2: +6% attack rate, +6% evasion
Lv3: +9% attack rate, +9% evasion
Lv4: +12% attack rate, +12% evasion`,i:380},R07H:{k:"upgrade",n:"Ground Slam (Lv1)",d:`Gives: damage and stun ability
Affects: Stonecrusher and DeathPaw

Lv1: 100 dmg, 3 sec stun, 350 AoE
Lv2: 150 dmg, 3 sec stun, 350 AoE
Lv3: 200 dmg, 3 sec stun, 350 AoE
Lv4: 250 dmg, 3 sec stun, 450 AoE`,i:381},R07I:{k:"upgrade",n:"Earth Shield (Lv1)",d:`Gives: spell shield ability
Affects: Shaman and Sagepaw
(affects organic units only)
(does not affect Special unit)
(works in 350 AoE for Sagepaw)

Lv1: blocks 75 spell damage
Lv2: blocks 150 spell damage
Lv3: blocks 225 spell damage
Lv4: blocks 300 spell damage`,i:382},R07J:{k:"upgrade",n:"Feeding Frenzy (Lv1)",d:`Gives: bonus attack rate and 120 HP heal on kill
Affects: Fighter, Hog Rider and Stonecrusher
(5% chance to get -10 armor penalty)

Lv1: +10% attack rate for 15 seconds
Lv2: +20% attack rate for 15 seconds
Lv3: +30% attack rate for 15 seconds
Lv4: +40% attack rate for 15 seconds`,i:383},R07K:{k:"upgrade",n:"Heavy Ammunition (Lv1)",d:`Gives: critical hit chance
Affects: Poacher and Savage Tower

Lv1: 10% for 2.25x damage
Lv2: 20% for 2.5x damage
Lv3: 30% for 2.75x damage
Lv4: 40% for 3x damage`,i:384},R07L:{k:"upgrade",n:"Mockery (Lv1)",d:`Gives: taunt and bonus armor
Affects: Stonecrusher and Your melee Heroes
(affects organic units only)

Lv1: +15 bonus armor for 8 seconds
Lv2: +20 bonus armor for 7 seconds
Lv3: +25 bonus armor for 6 seconds
Lv4: +30 bonus armor for 5 seconds`,i:385},R07M:{k:"upgrade",n:"Shield Shatter (Lv1)",d:`Gives: 30% to reduce armor on hit
Affects: Fighter
(100% chance for Hogger)
(does not affect Special unit)
(has half duration on Heroes)

Lv1: -5 armor for 4 seconds
Lv2: -8 armor for 6 seconds
Lv3: -11 armor for 8 seconds
Lv4: -14 armor for 10 seconds`,i:386},R07N:{k:"upgrade",n:"Horrendous Bite (Lv1)",d:`Gives: damage and slow ability
Affects: Fighter and Hog Rider
(affects organic units only)

Lv1: 50 dmg, 15% slow for 10s
Lv2: 100 dmg, 25% slow for 10s
Lv3: 150 dmg, 35% slow for 10s
Lv4: 200 dmg, 45% slow for 10s`,i:387},R07O:{k:"upgrade",n:"Toy goes BOOM (Lv1)",d:`Gives: damage/slow/miss 275 AoE ability
Affects: Hawk Rider
(Only 1 effect happens at a time)

Lv1: 75 dmg, -10% slow, 10% miss, 5 sec
Lv2: 125 dmg, -20% slow, 20% miss, 6 sec
Lv3: 175 dmg, -30% slow, 30% miss, 7 sec
Lv4: 225 dmg, -40% slow, 40% miss, 8 sec`,i:388},R07P:{k:"upgrade",n:"MRLGRL Dance (Lv1)",d:`Gives: increases base evasion
Affects: All Units

Lv1: +5% evasion
Lv2: +10% evasion
Lv3: +15% evasion
Lv4: +20% evasion`,i:389},R07Q:{k:"upgrade",n:"Pandaren Power (Lv1)",i:34},R07R:{k:"upgrade",n:"Ocean Spill (Lv1)",d:`Gives: increase selected Aura power
Affects: Fortress

Lv1: +0.5x gold and +1500 AoE, +50 range and +1500 AoE, +5% chance
Lv2: +1x gold and +3000 AoE, +100 range and +3000 AoE, +10% chance
Lv3: +1.5x gold and +4500 AoE, +150 range and +4500 AoE, +15% chance
Lv4: +2x gold and +6000 AoE, +200 range and +6000 AoE, +20% chance`,i:390},R07S:{k:"upgrade",n:"Melee Drills",d:`Gives:
Increases chance to 20%`,i:391},R07T:{k:"upgrade",n:"Deeper Tunnels (Lv1)",d:`Reduce the cooldown of The Call by 1 minute and increase its radius by 500
(6 min cooldown, 4000 radius)`,i:392},R07U:{k:"upgrade",n:"Looting Expertise",d:`Gives:
Get better items`,i:393},R07V:{k:"upgrade",n:"Kobold Tribe (Lv1)",d:`Add 4 Kobold Sergeants to The Call.
The Call now summons 4 Sergeants, 4 Warriors, 5 Recruits`,i:394},R07W:{k:"upgrade",n:"Pandaren Power (Lv1)",i:34},R07X:{k:"upgrade",n:"Open Wounds (Lv1)",d:`Gives: reduce attack and move speed
Affects: Murloc Fighter and Murloc Scout
(affects organic units only)

Lv1: 15% chance to -15% speed
Lv2: 25% chance to -20% speed
Lv3: 35% chance to -25% speed
Lv4: 45% chance to -30% speed`,i:395},R07Y:{k:"upgrade",n:"Kobold Tactics (Lv1)",d:"The Sergeants gain Crucial Hit ability: 35% for 40 extra damage and 1 sec stun",i:396},R07Z:{k:"upgrade",n:"Poisoned Weapons (Lv1)",d:`Gives: deals damage over time
Affects: Murloc Spear Thrower and Murloc Tower
(affects organic units only)

Lv1: 6 damage/sec for 10 seconds
Lv2: 12 damage/sec for 12 seconds
Lv3: 18 damage/sec for 14 seconds
Lv4: 24 damage/sec for 16 seconds`,i:397},R080:{k:"upgrade",n:"Water Dome (Lv1)",d:`Gives: increase HP regeneration in AoE
Affects: Murloc Mage

Lv1: +4 HP/s in 250 AoE
Lv2: +6 HP/s in 300 AoE
Lv3: +8 HP/s in 350 AoE
Lv4: +10 HP/s in 400 AoE`,i:398},R081:{k:"upgrade",n:"Kultiras Sword (Lv1)",d:`Gives:
+4 Footman damage
+6 Guardsman damage
+8 Flibuster damage
+20 Castle damage`,i:399},R082:{k:"upgrade",n:"Gunpowder (Lv1)",d:`Gives:
+4 Rifleman damage
+12 Cannoneer Team damage
+15 Cannon Tower damage
+15 Barracks damage`,i:400},R083:{k:"upgrade",n:"Marine Armor (Lv1)",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:401},R084:{k:"upgrade",n:"Kultiras Masonry (Lv1)",d:`Gives:
Marketplace
(Grants 25 gold every 30 seconds)
+500 Building hit points
+2 Building armor`,i:377},R085:{k:"upgrade",n:"Sea Magic (Lv1)",d:`Gives:
Sorcerer can cast Tidal Weight
Slows enemy unit by 15%
(affects organic units only)
(affects non-Hero units only)
+12 Sorcerer damage
+0.5 MP/sec Sorcerer mana reg`,i:402},R087:{k:"upgrade",n:"Stunning Powder (Lv1)",d:`Gives: 75 damage and 2 sec stun each attack
Affects: Flibuster
(has half duration on Heroes)
(Innate Skill)

Lv1: Spawns with 4 max charges
Lv2: Spawns with 6 max charges
Lv3: Spawns with 8 max charges
Lv4: Spawns with 10 max charges`,i:403},R088:{k:"upgrade",n:"Power Stone (Lv1)",d:`Gives: Empowers magic each cast
Affects: Sorcerer
(+1 target for Tidal Weight)
(+1 target for Water Bomb)
(+50 AoE for Tidal Burst)
(Innate Skill)

Lv1: Spawns with 1 max charge
Lv2: Spawns with 2 max charge
Lv3: Spawns with 3 max charge
Lv4: Spawns with 4 max charge`,i:404},R089:{k:"upgrade",n:"Amulet of Vitality (Lv1)",d:`Gives: replenish unit ammunition every 15 seconds
Affects: All Units
(Innate Skill)

Lv1: Restores 1 charge
Lv2: Restores 2 charge
Lv3: Restores 3 charge
Lv4: Restores 4 charge`,i:405},R08A:{k:"upgrade",n:"Pandaren Power (Lv1)",i:34},R08B:{k:"upgrade",n:"Healing Hand (Lv1)",d:`Gives: healing ability
Affects: Footman, Rifleman and Sorcerer
(25 sec cooldown)

Lv1: heals 40 HP
Lv2: heals 70 HP
Lv3: heals 100 HP
Lv4: heals 130 HP`,i:406},R08C:{k:"upgrade",n:"Heavy Armor (Lv1)",d:`Gives: armor, HP bonus and attack rate
Affects: Footman, Guardsman and Flibuster

Lv1: +40 HP, +2 armor, +5% attack rate
Lv2: +65 HP, +4 armor, +8% attack rate
Lv3: +90 HP, +6 armor, +11% attack rate
Lv4: +115 HP, +8 armor, +14% attack rate`,i:407},R08D:{k:"upgrade",n:"Piercing Cartridge (Lv1)",d:`Gives: Attacks deals spell damage
Affects: Rifleman
(Innate Skill)

Lv1: Spawns with 4 max charges
Lv2: Spawns with 6 max charges
Lv3: Spawns with 8 max charges
Lv4: Spawns with 10 max charges`,i:408},R08E:{k:"upgrade",n:"Reinforced Blade (Lv1)",d:`Gives: 30 dmg in 175 AoE each attack
Affects: Guardsman
(Innate Skill)

Lv1: Spawns with 4 max charges
Lv2: Spawns with 6 max charges
Lv3: Spawns with 8 max charges
Lv4: Spawns with 10 max charges`,i:409},R08F:{k:"upgrade",n:"Steel Linings (Lv1)",d:`Gives: blocks 30 dmg
Affects: Footman
(Innate Skill)

Lv1: Spawns with 4 max charges
Lv2: Spawns with 6 max charges
Lv3: Spawns with 8 max charges
Lv4: Spawns with 10 max charges`,i:410},R08G:{k:"upgrade",n:"Experimental Rounds (Lv1)",d:`Gives: bonus effect each attack
Affects: Cannoneer Team
(Also increases stun chance for Cannon Turret)
(Innate Skill)

Lv1: Spawns with 1 max charge, 15% for 0.5s stun
Lv2: Spawns with 2 max charge, 30% for 1s stun
Lv3: Spawns with 3 max charge, 45% for 1.5s stun
Lv4: Spawns with 4 max charge, 60% for 2s stun`,i:411},R08H:{k:"upgrade",n:"Frostwolf Elites",i:281},R08I:{k:"upgrade",n:"Source of Magic",i:279},R08J:{k:"upgrade",n:"Basic Storage Stone",d:`Gives:
+0.1 MP/sec Castle mana reg`,i:293},R08K:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Sorcerer damage
-10% Sorcerer spell cooldown
Tidal Weight -10 mana cost, -5% AS and MS
Water Bomb +50 damage
Tidal Burst +25 damage`,i:332},R08L:{k:"upgrade",n:"Basic Arcane Powder",d:`Gives:
+5% building attack rate
+15 Cannon Turret damage
+15 Barracks damage
+20 Castle damage`,i:412},R08M:{k:"upgrade",n:"Water Synergy (Lv1)",d:`Gives: bonus damage and HP
Affects: Murloc Fighter, Murloc Tiderunner, Murloc Scout and Murloc Stalker

Lv1: +25 HP, +4/6 damage
Lv2: +50 HP, +8/12 damage
Lv3: +75 HP, +12/18 damage
Lv4: +100 HP, +16/24 damage`,i:413},R08N:{k:"upgrade",n:"Pandaren Power (Lv1)",i:34},R08O:{k:"upgrade",n:"Build new docks (Lv1)",d:"Upgrade your Harbor",i:414},R08P:{k:"upgrade",n:"Build new docks (Lv1)",d:"Upgrade your Harbor",i:414},R08Q:{k:"upgrade",n:"Build new docks (Lv1)",d:"Upgrade your Harbor",i:414},R08R:{k:"upgrade",n:"Build new docks (Lv1)",d:"Upgrade your Harbor",i:414},R08S:{k:"upgrade",n:"Build new docks (Lv1)",d:"Upgrade your Harbor",i:414},R08T:{k:"upgrade",n:"Basic Discharge",d:`Gives:
Increases chance to 10%`,i:299},R08U:{k:"upgrade",n:"Build new docks (Lv1)",d:"Upgrade your Harbor",i:414},R08V:{k:"upgrade",n:"Build new docks (Lv1)",d:"Upgrade your Harbor",i:414},R08W:{k:"upgrade",n:"Build new docks (Lv1)",d:"Upgrade your Harbor",i:414},R08X:{k:"upgrade",n:"Build new docks (Lv1)",d:"Upgrade your Harbor",i:414},R08Y:{k:"upgrade",n:"Basic Discharge",d:`Gives:
Increases chance to 10%`,i:299},R08Z:{k:"upgrade",n:"Pandaren Power (Lv1)",i:34},R090:{k:"upgrade",n:"Ancient Knowledge (Lv1)",d:`Gives: increases damage and unlock new abilities
Affects: Murloc Sage

Lv1: +12 damage, has Ray of Negation
dispels buffs on 2/3/4/5 units
(affects organic units only)
Lv2: +24 damage, has Ocean Embrace Aura
+2/+3/+4 armor in 500 AoE
Lv3: +36 damage, has Chain Lightning
100/140 damage to 5 units
Lv4: +48 damage, has Water Shield
absorbs 100 magic damage in AoE`,i:415},R092:{k:"upgrade",n:"Spread the Worshipping",d:"+1 MP per 300 seconds",i:416},R093:{k:"upgrade",n:"Basic Kultiras Sword",d:`Gives:
+4 Footman damage
+6 Guardsman damage
+8 Pegasus Knight damage
+20 Castle damage`,i:399},R094:{k:"upgrade",n:"Basic Marine Armor",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:401},R095:{k:"upgrade",n:"Basic Marine Armor",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:401},R096:{k:"upgrade",n:"Basic Marine Armor",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:401},R097:{k:"upgrade",n:"Basic Kultiras Sword",d:`Gives:
+4 Footman damage
+6 Guardsman damage
+8 Pegasus Knight damage
+20 Castle damage`,i:399},R098:{k:"upgrade",n:"Basic Marine Armor",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:401},R099:{k:"upgrade",n:"Impress the Entities",d:"Reduce the timer by 30 seconds",i:417},R09A:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R09B:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R09C:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R09D:{k:"upgrade",n:"Adaptation (Lv1)",d:`Gives: bonus hit points and hp regeneration
Affects: Ravenguard and Oracle`,i:418},R09E:{k:"upgrade",n:"Water Sunergy (Lv1)",d:`Gives: bonus damage and HP
Affects: Murloc Fighter and Murloc Tiderunner
(Murloc Scout and Murloc Stalker with 50% efficiency)

Lv1: +25 HP, +4/6 damage
Lv2: +50 HP, +8/12 damage
Lv3: +75 HP, +12/18 damage
Lv4: +100 HP, +16/24 damage`,i:413},R09F:{k:"upgrade",n:"Adaptation (Lv1)",d:`Gives: bonus hit points and hp regeneration
Affects: Ravenguard and Oracle`,i:418},R09G:{k:"upgrade",n:"Basic Kultiras Sword",d:`Gives:
+4 Footman damage
+6 Guardsman damage
+8 Pegasus Knight damage
+20 Castle damage`,i:399},R09H:{k:"upgrade",n:"Basic Marine Armor",d:`Gives:
+25 Unit hit points
+2 Unit armor`,i:401},R09I:{k:"upgrade",n:"Adaptation (Lv1)",d:`Gives: bonus hit points and hp regeneration
Affects: Ravenguard and Oracle`,i:418},R09K:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R09L:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R09M:{k:"upgrade",n:"Adaptation (Lv1)",d:`Gives: bonus hit points and hp regeneration
Affects: Ravenguard and Oracle`,i:418},R09N:{k:"upgrade",n:"Adaptation (Lv1)",d:`Gives: bonus hit points and hp regeneration
Affects: Ravenguard and Oracle`,i:418},R09O:{k:"upgrade",n:"Magic Adept (Lv1)",d:"Increase mana gains by 1/2",i:419},R09P:{k:"upgrade",n:"Mug of Beer (Lv1)",d:`Gives:
10% chance to increase and 5% chance to decrease a random stat on attack`,i:420},R09Q:{k:"upgrade",n:"Bigger Hut (Lv1)",d:"Increases spawn rate and number of units in huge wave",i:421},R09R:{k:"upgrade",n:"Shapeshift (Lv1)",d:`Gives: ability to transform into animal
Affects: Druid of the Claw and Druid of the Talon
(animal form gives bonus stats)

Lv1: +6 damage, +25 hit points and +2 armor
Lv2: +12 damage, +50 hit points and +4 armor
Lv3: +18 damage, +75 hit points and +6 armor
Lv4: +24 damage, +100 hit points and +8 armor`,i:422},R09S:{k:"upgrade",n:"Dancing Fire (Lv1)",d:`Gives: area damage
Affects: Heavy Gunner

Lv1: 80 damage in 300 AoE
Lv2: 160 damage in 300 AoE
Lv3: 240 damage in 300 AoE
Lv4: 320 damage in 300 AoE`,i:347},R09T:{k:"upgrade",n:"Fast Build (Lv1)",d:"Reduce cooldown on 30/60/90/120 sec",i:423},R09U:{k:"upgrade",n:"Neptulon's Blessing",d:"Replaces spawned units with their stronger version",i:424},R09V:{k:"upgrade",n:"Elite Team",d:"Send bonus unit wave with every hero send",i:425},R09W:{k:"upgrade",n:"High Population (Lv1)",d:`Gives: extra units in each wave
Affects: All Barracks

Lv1: 1 Murloc Scout
Lv2: 1 Murloc Scout and 1 Murloc Stalker
Lv3: 2 Murloc Scout and 1 Murloc Stalker
Lv4: 2 Murloc Scout and 2 Murloc Stalker`,i:373},R09X:{k:"upgrade",n:"High Population (Lv1)",d:`Gives: extra units in each wave
Affects: All Barracks

Lv1: 1 Murloc Scout
Lv2: 1 Murloc Scout and 1 Murloc Stalker
Lv3: 2 Murloc Scout and 1 Murloc Stalker
Lv4: 2 Murloc Scout and 2 Murloc Stalker`,i:373}};var io={O040:{k:"hero",n:"Bilge Rats Captain",d:`Hero Unit (Melee)
Strong Vs Heroes
Weak Vs Buildings

Role: Assassin

Can learn:
Feed the Fish (Economy Boost)
kills an enemy, gains 20-110 extra Gold
(affects non-Hero units only)
(30 second cooldown)

Heave Ho! (Self Spell)
100% chance to block an attack for 4-10 sec
(24-30 second cooldown)

Critical Strike (Passive Skill)
27-45% to do 4x damage
(affects Heroes only)
(doesn't affect Special unit)

Make Yer Choice Skallywag! (???)
You can choose Eudora's 4th ability`,i:170},O041:{k:"hero",n:"Gnoll Leader",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Pulverize (Passive Skill)
15-27% for 120-240 area damage

Slice'n'Dice (Damage Spell)
600-900 dmg, if target dies, +100 dmg, +20% AS
(otherwise gain 15 armor, 30 HP/sec)
(affects organic units only)
(20s duration, 30s cooldown)

Today We Feast! (Support Aura)
18-30% melee lifesteal
(doesn't affect Special unit)

Tough as Nails (Passive Skill)
16-40% to block an attack
(8-20% if attacked by Special Unit)`,i:171},O042:{k:"hero",n:"Scourge of Elwynn",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Shockwave (Damage Spell)
175-325 damage, 2.5-4s stun
(30 second cooldown)

Hogg Wild (Damage Spell)
100-160 damage/sec for 5s
(gains +30% MS while spinning)
(50 second cooldown)

Axe Throw (Damage Spell)
800-2000 dmg to 1-4 non-Hero unit
(20 second cooldown)

Tasty Meat (Self Spell)
restores 5% HP, 200 MP
(15 second cooldown)`,i:172},O043:{k:"hero",n:"Shaman Chieftain",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Support

Can learn:
Shockwave (Damage Spell)
225-375 damage in a line
(700-1000 wave distance)
(30 second cooldown)

Healing Wave (Healing Spell)
200-500 HP to 3 units
(25 second cooldown)

Inspiration Aura (Support Aura)
13-25% damage bonus

Earth Elemental (Summoning Spell)
summons 1 Stone Golem for 30-60 sec
(60-90 second cooldown)`,i:173},O044:{k:"hero",n:"Black Ravager",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs heroes

Role: Pusher

Can learn:
Deafening Roar (Damage Spell)
250-400 damage, 14-26% slow
(300-600 area of effect)
(45 second cooldown)

Beastial Agility (Passive Skill)
12-30% evasion

Timber Wolves (Summoning Spell)
summons 3 Wolves for 30-60 seconds
(45 second cooldown)

Critical Strike (Passive Skill)
18-24% to deal 2x damage`,i:174},O045:{k:"hero",n:"Commander",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Thunder Clap (Damage Spell)
175-325 damage, 10-22% slow
(250-400 area of effect)
(30 second cooldown)

Crucial Hit (Passive Skill)
18-36% to deal extra 200-800 dmg, stun for 0.3s
(does not affect Special unit)

Evasion (Passive Skill)
10-40% to evade an attack

Might of the Seas (Orb Effect)
15-27% chance to deal 100 dmg in a line
(400 wave distance)`,i:175},O046:{k:"hero",n:"Grand Admiral",d:`Hero Unit (Melee)
Strong Vs Heroes
Weak Vs All Units, Buildings

Role: Assassin

Can learn:
Shockwave (Damage Spell)
225-375 damage in a line
(700-1000 wave distance)
(30 second cooldown)

Thrill of Battle (Passive Skill)
10-28% area damage

Critical Strike (Passive Skill)
27-45% to do 4x damage
(affects Heroes only)
(doesn't affect Special unit)

Evasion (Passive Skill)
13-25% to evade an attack`,i:176},O047:{k:"hero",n:"Lord-Admiral",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Nuker

Can learn:
Blizzard (Damage Spell)
225-375 damage in an area
(200-350 area of effect)
(30 second cooldown)

Fear Aura (Disable Aura)
10-40% dmg reduction
(doesn't affect Special unit)

Thick Fog (Disable Spell)
15-27% AS slow in an area for 20 sec
(doesn't affect Special unit)
(60 second cooldown)

Tsunami (Damage Spell)
100-250 damage in 3 lines
(750-900 wave distance)
(100 second cooldown)`,i:177},O048:{k:"hero",n:"Kul'Tiran Flagship",d:`Special Unit (Ranged/Mechanical)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Metal Platings (Passive Skill)
50% chance to blocks 20-50 damage

Inspiration Aura (Support Aura)
8-32% damage bonus

Overclocked (Self Spell)
12-30% attack rate bonus
(lasts 15s, 60-30 second cooldown)

Fire All Guns! (Orb Effect)
140-260 dmg in a line,stuns 1-4 sec
(250 mana costs, 5 sec cooldown)
(enemies dying in 400 AoE give 25 mana)
(500 wave distance)`,i:178},O049:{k:"hero",n:"King of the Alliance",d:`Hero Unit (Melee)
Strong Vs Heroes
Weak Vs All Units, Buildings

Role: Hybrid (Tank/Support)

Can learn:
Holy Light (Healing Spell)
200-500 HP to 3 units
(25 second cooldown)

Heavy Shield (Passive Skill)
16-40% to block an attack
(8-20% if attacked by Special Unit)

To me Guards! (Sumonning Spell)
summons 3 King's Guards for 30-60 sec
(60-30 second cooldown)

Stand as One! (Support Spell)
40-100 HP/sec, 6-12 bonus armor to units for 10s
(Anduin gets +20 armor during this)
(900 area of effect)
(60 second cooldown)`,i:179},O04C:{k:"hero",n:"High Druid",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Nuker

Can learn:
Volcano (Damage Spell)
225-375 damage in an area
(30 second cooldown)

Endurance Aura (Support Aura)
8-14% attack, move speed bonus

Impale (Orb Effect)
15-27% for 150 damage in line
(stuns for 1.5 sec)
(half duration on Heroes)

Nature's Wrath (Damage Spell)
225-375 damage in 3 lines
(750-900 wave distance)
(100 second cooldown)

Brilliance Aura  (Support Aura)
+2/3/4/5 MP/sec aura`,i:180},O04O:{k:"hero",n:"Fel Warlock",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Nuker

Can learn:
Fel Wave (Damage Spell)
100-250 damage in an line
(500-800 wave distance)
(15 second cooldown)

Horror (Disable Spell)
disorientates units for 2-4 sec
(45 second cooldown)

Fel Rain (Damage Spell)
150-450 damage in area
(45 second cooldown)

Rain of Chaos (Summoning Spell)
summons 1 Infernals for 60s`,i:181},O04U:{k:"hero",n:"Raven Queen",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs heroes

Role: Pusher

Can learn:
Paralyzing Screech (Damage Spell)
250-400 damage, 3-9s stun
(300-600 area of effect)
(45 second cooldown)

God's Blood (Passive Skill)
10-40 HP/s regeneration bonus

Anzu Followers (Summoning Spell)
Summons 3-6 Primal Arakkoa for 30-60 seconds
(60-90 second cooldown)

Take Flight (Damage Spell)
deals 80-140 dmg to enemies over 10s
(700 area of effect)
(90 second cooldown)`,i:182},O04Y:{k:"hero",n:"Ancient Hydra",d:`Special Unit (Ranged)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Acid Splash (Damage Spell)
15-45 dmg/s, 4-10 armor penalty
(60 second cooldown)

Bouncing Acid (Passive Skill)
attacks deal 150 magic dmg to 2-5 enemies

Evasion (Passive Skill)
12-30% to evade an attack

Hydra Heads (Passive Spell)
Summons 2-4 Giant Hydras upon death`,i:183},O04Z:{k:"hero",n:"The Mercenary Captain",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
Intimitation (Disable Spell)
20-32% slow for 8-20s
(250-400 area of effect)
(has half duration on Heroes)
(30 second cooldown)

Retaliation (Passive Skill)
15% to retaliate 90-150 damage

Endurance Aura (Support Aura)
8-14% attack, move speed bonus

Heavy Shield (Passive Skill)
26-50% to block an attack`,i:184},O05N:{k:"hero",n:"Blood Champion",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Null Field (Disable Spell)
silences for 20-32s
(doesn't affect Special unit)
(also affects buildings)
(65-77 second cooldown)

Pulverize (Passive Skill)
15-27% for 120-240 area damage

Vampiric Aura (Support Aura)
18-30% melee lifesteal
(doesn't affect Special unit)

Mana Shield (Self Spell)
absorbs 17-23 HP per 1 MP
(10 second cooldown)`,i:101},O060:{k:"hero",n:"Z.O.R.F",d:`Hero Unit (Melee)
Strong Vs Heroes
Weak Vs Buildings

Role: Assassin

Can learn:
Fan of Knives (Orb Effect)
15-27% for 150 area damage
(350 area of effect)

Regeneration (Self Spell)
500-2000 HP over 10s, 10-22 bonus HP/s for 15-33s
(45 second cooldown)

Critical Strike (Passive Skill)
27-45% to do 4x damage
(affects Heroes only)
(doesn't affect Special unit)

Fan of Knives (Damage Spell)
225-375 damage
(350-500 area of effect)
(30 second cooldown)`,i:185},Obla:{k:"hero",n:"Battlemasta",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Support

Can learn:
Battle Standard (Summoning Spell)
gives 15-33% bonus dmg and 25 HP/sec for 30 seconds
(900 area of effect)
(45 second cooldown)

Thunder Clap (Damage Spell)
175-325 damage, 10-22% slow
(250-400 area of effect)
(30 second cooldown)

Endurance Aura (Support Aura)
8-14% attack, move speed bonus

Big Bad Voodoo (Self Spell)
10-16 sec near invulnerability
(45 second cooldown)`,i:186},Ocb2:{k:"hero",n:"Thunder Lizard",d:`Special Unit (Short Ranged)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Lightning Attack (Orb Effect)
30-60% for 150 damage
(hits up to 6 units)

Thunder Wave (Damage Spell)
250-400 damage, 3-9s stun
(45 second cooldown)

Lightning Reflexes (Passive Skill)
12-30% to evade an attack

Forked Lightning (Damage Spell)
325-475 damage, 10-16 units
(45 second cooldown)

Lightning Shield (Self Spell)
18-30 dmg/s for 20 sec`,i:187},Ocbh:{k:"hero",n:"Ancient Earth Elemental",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Earth Shield (Self Spell)
10-16 bonus armor
(15 second cooldown)

Craggy Skin (Passive Skill)
40-70 dmg to melee attacker

Pulverize (Passive Skill)
15-27% for 140-260 area damage

Great Impale (Damage Spell)
250-400 damage, 3-9s stun
(45 second cooldown)

Earth Tremors (Damage Spell)
-80% speed, 200 DPS for 5-20s in 900 AoE`,i:188},Odrt:{k:"hero",n:"Shadow Priest",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Disabler

Can learn:
Greater Hex (Disable Spell)
disables unit for 3-9s
(doesn't affect Special unit)
(23-29 second cooldown)

Venomous Goo (Disable Spell)
15-33 dmg/s, 2-14 armor penalty
(250-400 area of effect)
(75 second cooldown)

Voodoo Aura (Disable Aura)
13-25% damage reduction
(doesn't affect Special unit)

Stasis Lock (Disable Spell)
14-26 second stun
(350-650 area of effect)
(doesn't affect Special unit)
(84-96 second cooldown)`,i:189},Ofar:{k:"hero",n:"Elder Warlock",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Nuker

Can learn:
Chain Lightning (Damage Spell)
225-375 damage, 6-12 units
(30 second cooldown)

Static Missile (Passive Skill)
18-30% for 1.3-1.9s stun
(doesn't affect Special unit)

Shockwave (Damage Spell)
225-375 damage in a line
(700-1000 wave distance)
(30 second cooldown)

Volcano (Damage Spell)
325-475 damage in an area
(300 area of effect)
(30 second cooldown)`,i:190},Ogld:{k:"hero",n:"Earth Keeper",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Support

Can learn:
Impale (Damage Spell)
175-325 damage, 2.5-4s stun
(30 second cooldown)

Healing Wave (Healing Spell)
200-500 HP to 3 units
(25 second cooldown)

Earth Mother Protects (Support Aura)
+1-7 HP/sec
(affects organic units only)

Resurrection (Summoning Spell)
revives 4-10 dead units
(60-120 second cooldown)

Tornado (Damage Spell)
8-32 dmg/s, 50% slow for 10s`,i:191},Ogrh:{k:"hero",n:"Blademaster",d:`Hero Unit (Melee)
Strong Vs Heroes
Weak Vs All Units, Buildings

Role: Assassin

Can learn:
Critical Strike (Passive Skill)
27-45% to do 4x damage
(affects Heroes only)
(doesn't affect Special unit)

Wide Slash (Passive Skill)
20-32% to deal 180-300 AoE damage
(when attacked by Heroes)

Evasion (Passive Skill)
13-25% to evade an attack

Worthy Foe (Disable Spell)
4-7 sec stun
(doesn't affect Special Unit)
(30 second cooldown)`,i:192},Opgh:{k:"hero",n:"Axemaster",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
Taunt (Disable Spell)
8 sec taunt and +4-16 armor
(600 area of effect)
(45 second cooldown)

Battle Cry (Support Spell)
12-30% damage bonus
(400-700 area of effect)
(affects organic units only)
(80 second cooldown)

Fear Aura (Disable Aura)
12-30% damage reduction
(doesn't affect Special unit)

Retaliation (Passive Skill)
15% to retaliate 90-150 damage`,i:193},Orex:{k:"hero",n:"Kodo Tower",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Deafening Roar (Damage Spell)
250-400 damage, 14-26% slow
(300-600 area of effect)
(45 second cooldown)

Spear Garrison (Passive Skill)
launches 1-7 spears at building
(50 damage for buildings)

Pulverize (Passive Skill)
15-27% for 140-260 area damage

Beast's Strength (Passive Skill)
50% chance to blocks 20-50 damage`,i:194},Orkn:{k:"hero",n:"Amani Shieldmasta",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
Regeneration (Self Spell)
500-2000 HP over 10s, 10-22 bonus HP/s for 15-33s
(45 second cooldown)

Spear Spin (Passive Skill)
15% to retaliate 70-120 damage

Thorns Aura (Support Aura)
20-50 damage to melee attacker

Heavy Shield (Passive Skill)
16-40% to block an attack
(8-20% if attacked by Special Unit)`,i:195},Osam:{k:"hero",n:"Champion",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Assassin

Can learn:
Battle Spirit (Self Spell)
20-80% bonus attack rate for 15s
(60 second cooldown)

Tauren Vitality (Self Spell)
600-3000 HP over 10s
(45 second cooldown)

Evasion (Passive Skill)
13-25% to evade an attack

Critical Strike (Passive Skill)
27-45% to do 4x damage
(affects Heroes only)
(doesn't affect Special unit)

Charrrrrrge (Disable Spell)
deals 200-350 dmg and stun in 4 sec
(affects Heroes only)`,i:196},Oshd:{k:"hero",n:"Shadow Hunter",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Nuker

Can learn:
Forked Lightning (Damage Spell)
225-375 damage, 6-12 units
(30 second cooldown)

Charged Blades (Orb Effect)
15-27% for 150 area damage
(350 area of effect)

Voodoo Spirits (Damage Spell)
6 spirits for 15-27s
(1 wisp damage in 100)
(heals 1500 hp)
(75-87 second cooldown)

Serpent Wards (Summoning Spell)
summons 1-7 wards
(70 second cooldown)`,i:197},Otch:{k:"hero",n:"Chieftain",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
War Stomp (Damage Spell)
175-325 damage, 2.5-4s stun
(250-400 area of effect)
(30 second cooldown)

Pulverize (Passive Skill)
15-27% for 120-240 area damage

Taunt (Disable Spell)
8 sec taunt and +4-16 armor
(600 area of effect)
(45 second cooldown)

Lifeguard (Self Spell)
heals 8000-14000 HP over 10s
(240 second cooldown)

Thick Hide (Passive Skill)
blocks 5-20 damage`,i:198},Othr:{k:"hero",n:"Warchief",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Nuker

Can learn:
Electrical Surge (Orb Effect)
125-275 area dmg every 10 sec
(lose 75 mana on proc)

Chain Lightning (Damage Spell)
225-375 damage, 6-12 units
(30 second cooldown)

Paralysis Aura (Disable Aura)
22-40% move speed reduction
(affects organic units only)
(doesn't affect Special unit)

Lightning Storm (Damage Spell)
30-60 damage/sec for 10s
(700 area of effect)
(100 second cooldown)`,i:199},R000:{k:"upgrade",n:"Critical Strike (Lv1)",d:`Gives: bonus damage on each attack
Affects: Footman and Knight

Lv1: 10% to do 2.5x damage
Lv2: 20% to do 2.5x damage
Lv3: 30% to do 2.5x damage
Lv4: 40% to do 3x damage`,i:200},R001:{k:"upgrade",n:"Storm Hammers (Lv1)",d:`Gives: area damage on each attack
Affects: Gryphon Rider
(affects organic units only)
(does not affect Special unit)

Lv1: 20% to do 50 damage in 150 AoE
Lv2: 40% to do 60 damage in 175 AoE
Lv3: 60% to do 70 damage in 200 AoE
Lv4: 80% to do 80 damage in 225 AoE`,i:201},R002:{k:"upgrade",n:"Advanced Ballistics (Lv1)",d:`Gives: bonus damage and attack rate
Affects: Crossbowman and Ballista

Lv1: +4 and +12 damage, +5% attack rate
Lv2: +8 and +24 damage, +10% attack rate
Lv3: +12 and +36 damage, +15% attack rate
Lv4: +16 and +48 damage, +20% attack rate`,i:202},R003:{k:"upgrade",n:"Devotion Aura (Lv1)",d:`Gives: bonus armor to nearby units
Affects: Knight

Lv1: +2 armor in 400 AoE
Lv2: +4 armor in 500 AoE
Lv3: +6 armor in 600 AoE
Lv4: +8 armor in 700 AoE`,i:203},R004:{k:"upgrade",n:"Shiny Treasure (Lv1)",d:`Gives: 1 gem every 2 minutes or when reaching Neutral Building
(4 gems maximum, 6 gems with Mining Aura)
Affects: All Organic non-Hero units

Lv1: can get Rough gems
Lv2: can get Common gems
Lv3: can get Polished gems
Lv4: can get Perfect gems`,i:204},R005:{k:"upgrade",n:"Flaming Rounds (Lv1)",d:`Gives: passive damage target/AoE
Affects: Rifleman, Gyrocopter / Cannon Tower

Lv1: 21% chance to deal 15 bonus damage
Lv2: 28% chance to deal 30 bonus damage
Lv3: 35% chance to deal 45 bonus damage
Lv4: 42% chance to deal 60 bonus damage`,i:205},R006:{k:"upgrade",n:"Composite Armor (Lv1)",d:`Gives: bonus HP and Spell Resistance
Affects: Steam Tank, Gyrocopter and Mortar Buggy

Lv1: +40 HP, +4% Spell Resistance
Lv2: +80 HP, +8% Spell Resistance
Lv3: +120 HP, +12% Spell Resistance
Lv4: +160 HP, +16% Spell Resistance`,i:206},R007:{k:"upgrade",n:"Rocket Barrage (Lv1)",d:`Gives: damage in AoE
Affects: All Mechanical units

Lv1: 60 damage in 125 AoE
Lv2: 80 damage in 150 AoE
Lv3: 100 damage in 175 AoE
Lv4: 120 damage in 200 AoE`,i:207},R008:{k:"upgrade",n:"Spere Parts (Lv1)",d:`Gives: bonus HP and regeneration
Affects: All mechanical units

Lv1: +50 hit points, +2 HP/s
Lv2: +100 hit points, +4 HP/s
Lv3: +150 hit points, +6 HP/s
Lv4: +200 hit points, +8 HP/s`,i:7},R009:{k:"upgrade",n:"Pointy Rounds (Lv1)",d:`Gives: bonus damage on each attack
Affects: Engineer and Gun Turret
(also stuns for 0.6 sec)
(affects organic units only)
(does not affect Special unit)

Lv1: 10% chance for 15 damage
Lv2: 20% chance for 30 damage
Lv3: 30% chance for 45 damage
Lv4: 40% chance for 60 damage`,i:208},R00A:{k:"upgrade",n:"KABOOM (Lv1)",d:`Gives: damage upon death
Affects: Blaster and Rocket Buggy

Lv1: 30 damage in 100 AoE
Lv2: 45 damage in 120 AoE
Lv3: 60 damage in 140 AoE
Lv4: 75 damage in 160 AoE`,i:209},R00B:{k:"upgrade",n:"Got Wrencz (Lv1)",d:`Gives: healing ability
Affects: Brawler and Engineer
(affects mechanical units only)

Lv1: restores 100 HP
Lv2: restores 200 HP
Lv3: restores 300 HP
Lv4: restores 400 HP`,i:210},R00C:{k:"upgrade",n:"BOOM Rounds (Lv1)",d:`Gives: chance to stun on each attack
Affects: Zeppelin, Sapper and Rocket Buggy
(does not affect Special unit)
(has 0.5s duration on Heroes)

Lv1: 12% chance for 1.2 sec stun
Lv2: 24% chance for 1.4 sec stun
Lv3: 36% chance for 1.6 sec stun
Lv4: 48% chance for 1.8 sec stun`,i:211},R00D:{k:"upgrade",n:"Inspiration Aura (Lv1)",d:`Gives: bonus damage to nearby units
Affects: Blaster

Lv1: +10% damage in 400 AoE
Lv2: +20% damage in 500 AoE
Lv3: +30% damage in 600 AoE
Lv4: +40% damage in 700 AoE`,i:16},R00E:{k:"upgrade",n:"Scrap Salvage (Lv1)",d:`Gives: bonus gold for a kill
Affects: Blaster

Lv1: 6 gold per kill
Lv2: 12 gold per kill
Lv3: 18 gold per kill
Lv4: 24 gold per kill`,i:212},R00F:{k:"upgrade",n:"Battle Frenzy (Lv1)",d:`Gives: bonus damage ability
Affects: Grunt and Raider
(affects Rexxar's summons)

Lv1: +12% damage for 5 seconds
Lv2: +24% damage for 10 seconds
Lv3: +36% damage for 15 seconds
Lv4: +48% damage for 20 seconds`,i:213},R00G:{k:"upgrade",n:"Endurance Aura (Lv1)",d:`Gives: bonus speed to nearby units
Affects: Raider

Lv1: +5% attack, +3% move, 400 AoE
Lv2: +10% attack, +6% move, 500 AoE
Lv3: +15% attack, +9% move, 600 AoE
Lv4: +20% attack, +12% move, 700 AoE`,i:9},R00H:{k:"upgrade",n:"Flaming Attack (Lv1)",d:`Gives: deals damage over time
Affects: Catapult
(affects buildings only)

Lv1: 8 damage/sec for 20 seconds
Lv2: 16 damage/sec for 25 seconds
Lv3: 24 damage/sec for 30 seconds
Lv4: 32 damage/sec for 35 seconds`,i:214},R00I:{k:"upgrade",n:"Feral Roar (Lv1)",d:`Gives: bonus damage to nearby units
Affects: Beastrider
(affects organic units only)

Lv1: +10% damage for 20 sec
Lv2: +20% damage for 25 sec
Lv3: +30% damage for 30 sec
Lv4: +40% damage for 35 sec`,i:215},R00J:{k:"upgrade",n:"Troll Regeneration (Lv1)",d:`Gives: health regeneration
Affects: Skullsplinter, Headhunter, Witch Doctor and Wardbearer

Lv1: +1.5 HP/sec regeneration
Lv2: +3 HP/sec regeneration
Lv3: +4.5 HP/sec regeneration
Lv4: +6 HP/sec regeneration`,i:216},R00K:{k:"upgrade",n:"Shredder Spears (Lv1)",d:`Gives: passive damage AoE/target
Affects: Spear Tower and Headhun
(chance half as much on Spear Tower)

Lv1: 15% chance for 20 damage
Lv2: 30% chance for 30 damage
Lv3: 45% chance for 40 damage
Lv4: 60% chance for 50 damage`,i:217},R00L:{k:"upgrade",n:"Berserk (Lv1)",d:`Gives: chance to attack twice
Affects: Skullsplinter and Headhunter

Lv1: 22% chance
Lv2: 28% chance
Lv3: 34% chance
Lv4: 40% chance`,i:218},R00M:{k:"upgrade",n:"Mighty Blow (Lv1)",d:`Gives: chance to stun on each attack
Affects: Beastrider
(does not affect Special unit)
(has 0.5s duration on Heroes)

Lv1: 10% chance for 1.2 sec stun
Lv2: 20% chance for 1.4 sec stun
Lv3: 30% chance for 1.6 sec stun
Lv4: 40% chance for 1.8 sec stun`,i:219},R00N:{k:"upgrade",n:"Impenetrable Hide (Lv1)",d:`Gives: attack block and spell resistance
Affects: Beastrider and Batrider

Lv1: 6% to block, -15% spell damage
Lv2: 12% to block, -30% spell damage
Lv3: 18% to block, -45% spell damage
Lv4: 24% to block, -60% spell damage`,i:220},R00O:{k:"upgrade",n:"Burning Oil (Lv1)",d:`Gives: deals damage over time
Affects: Batrider and Demolisher

Lv1: 6 damage/sec for 2 seconds
Lv2: 12 damage/sec for 3 seconds
Lv3: 18 damage/sec for 4 seconds
Lv4: 24 damage/sec for 5 seconds`,i:221},R00P:{k:"upgrade",n:"Crucial Hit (Lv1)",d:`Gives: bonus damage and attack rate
Affects: Axeman

Lv1: 10% for 2.75x damage, +3% attack rate
Lv2: 20% for 3x damage, +6% attack rate
Lv3: 30% for 3.25x damage, +9% attack rate
Lv4: 40% for 3.5x damage, +12% attack rate`,i:222},R00Q:{k:"upgrade",n:"Bloodhoof Veterans",i:223},R00R:{k:"upgrade",n:"Kodo Celebrities (Lv1)",d:`Gives: 5th ability
Affects: All your Heroes

Lv1: Minor strength of abilities
Lv2: Medium strength of abilities
Lv3: Greater strength of abilities
Lv4: Peak strength of abilities`,i:224},R00S:{k:"upgrade",n:"Impaling Force (Lv1)",d:`Gives: bonus damage
Affects: Pikeslinger, Pike Tower

Lv1: 10% for 1.75x damage
Lv2: 20% for 2x damage
Lv3: 30% for 2.25x damage
Lv4: 40% for 2.5x damage`,i:225},R00T:{k:"upgrade",n:"Pulverize (Lv1)",d:`Gives: area damage on each attack
Affects: Champion

Lv1: 10% to do, 25 damage in 225 AoE
Lv2: 20% to do, 35 damage in 225 AoE
Lv3: 30% to do, 45 damage in 225 AoE
Lv4: 40% to do, 55 damage in 225 AoE`,i:226},R00U:{k:"upgrade",n:"Power Throw (Lv1)",d:`Gives: bonus damage, range and attack rate
Affects: Pikeslinger

Lv1: +8 damage, 25 range +5% attack rate
Lv2: +16 damage, 50 range +10% attack rate
Lv3: +24 damage, 75 range +15% attack rate
Lv4: +32 damage, 100 range +20% attack rate`,i:227},R00V:{k:"upgrade",n:"Earth's Shield (Lv1)",d:`Gives: armor, HP regeneration for 60 sec
Affects: Spirit Medium
(affects organic units only)
(does not affect Special Unit)

Lv1: +2 armor, +2 HP/sec
Lv2: +4 armor, +4 HP/sec
Lv3: +6 armor, +6 HP/sec
Lv4: +8 armor, +8 HP/sec`,i:228},R00W:{k:"upgrade",n:"Vile Blood (Lv1)",d:`Gives: damage/sec in 175 AoE
Affects: Felguard, Fel Stalker

Lv1: 8 damage per second
Lv2: 16 damage per second
Lv3: 24 damage per second
Lv4: 32 damage per second`,i:229},R00X:{k:"upgrade",n:"Vorpal Daggers (Lv1)",d:`Gives: ability to hinder enemy units
Affects: Succubus
(does not affect Special Unit)

Lv1: 75 dmg, 15% slow for 10 sec, 50 CD
Lv2: 125 dmg, 15% slow for 10 sec, 40 CD
Lv3: 175 dmg, 15% slow for 10 sec, 30 CD
Lv4: 225 dmg, 15% slow for 10 sec, 20 CD`,i:230},R00Y:{k:"upgrade",n:"Death Curse (Lv1)",d:`Gives: curses enemies on attack
Affects: Diabolist
(affects organic units only)
(affects non-Hero units only)

Lv1: 10% to 1 target, 30% miss for 20s
Lv2: 15% to 2 target, 30% miss for 20s
Lv3: 20% to 3 target, 30% miss for 20s
Lv4: 25% to 4 target, 30% miss for 20s`,i:231},R00Z:{k:"upgrade",n:"Fear Aura (Lv1)",d:`Gives: reduces enemy damage
Affects: Fel Stalker
(affects non-Hero units only)

Lv1: -10% damage in 400 AoE
Lv2: -20% damage in 500 AoE
Lv3: -30% damage in 600 AoE
Lv4: -40% damage in 700 AoE`,i:232},R010:{k:"upgrade",n:"Spiked Skin (Lv1)",d:`Gives: armor and damage return
Affects: Fel Stalker, Doombringer
(affects organic units only)

Lv1: +2 armor, 10 damage to melee attacker
Lv2: +4 armor, 20 damage to melee attacker
Lv3: +6 armor, 30 damage to melee attacker
Lv4: +8 armor, 40 damage to melee attacker`,i:233},R011:{k:"upgrade",n:"Hysteria (Lv1)",d:`Gives: reduces target's attack rate
Affects: Destroyer, Chaos Tower
(affects organic units only)
(does not affect Special Unit)

Lv1: -10% attack rate for 10 seconds
Lv2: -20% attack rate for 12 seconds
Lv3: -30% attack rate for 14 seconds
Lv4: -40% attack rate for 16 seconds`,i:234},R012:{k:"upgrade",n:"Life Steal (Lv1)",d:`Gives: life steal ability
Affects: Ghoul and Abomination
(affects organic units only)

Lv1: 20% of dealt damage
Lv2: 30% of dealt damage
Lv3: 40% of dealt damage
Lv4: 50% of dealt damage`,i:235},R013:{k:"upgrade",n:"Light Weight (Lv1)",d:`Gives: increases base evasion and bonus HP
Affects: All Summons and Skeletons

Lv1: +5% evasion, +50 HP
Lv2: +10% evasion, +100 HP
Lv3: +15% evasion, +150 HP
Lv4: +20% evasion, +200 HP`,i:236},R014:{k:"upgrade",n:"Web (Lv1)",d:`Gives: catches enemies in webs with 12 DPS
Affects: Crypt Fiend
(affects non-Hero units only)

Lv1: lasts 8 seconds, +4 damage
Lv2: lasts 12 seconds, +8 damage
Lv3: lasts 16 seconds, +12 damage
Lv4: lasts 20 seconds, +16 damage`,i:237},R015:{k:"upgrade",n:"Corruption Aura (Lv1)",d:`Gives: reduces enemy armor
Affects: Abomination
(does not affect Special unit)

Lv1: -2 armor in 400 AoE
Lv2: -4 armor in 500 AoE
Lv3: -6 armor in 600 AoE
Lv4: -8 armor in 700 AoE`,i:11},R016:{k:"upgrade",n:"Impenetrable Flesh (Lv1)",d:`Gives: attack block and spell resistance
Affects: Abomination

Lv1: 6% to block, -15% spell damage
Lv2: 12% to block, -30% spell damage
Lv3: 18% to block, -45% spell damage
Lv4: 24% to block, -60% spell damage`,i:238},R017:{k:"upgrade",n:"Crippling Frost (Lv1)",d:`Gives: slows targeted unit
Affects: Necromancer and Ziggurat
(affects organic units only)
(does not affect Special unit)

Lv1: 5% slow for 10 seconds
Lv2: 10% slow for 12 seconds
Lv3: 15% slow for 14 seconds
Lv4: 20% slow for 16 seconds`,i:239},R018:{k:"upgrade",n:"Fel Blades (Lv1)",d:`Gives: reduces target's armor
Affects: Slasher
(does not affect Special Unit)
(has half duration on Heroes)

Lv1: -3 armor for 4 seconds
Lv2: -6 armor for 6 seconds
Lv3: -9 armor for 8 seconds
Lv4: -12 armor for 10 seconds`,i:240},R019:{k:"upgrade",n:"Demon Blood (Lv1)",d:`Gives: health regeneration and attack rate
Affects: All non-Hero units

Lv1: +1 HP/sec regeneration, +3% attack rate
Lv2: +2 HP/sec regeneration, +6% attack rate
Lv3: +3 HP/sec regeneration, +9% attack rate
Lv4: +4 HP/sec regeneration, +12% attack rate`,i:241},R01A:{k:"upgrade",n:"Burning Arrows (Lv1)",d:`Gives: deals damage over time
Affects: Crossbowman
(affects buildings only)

Lv1: 10 damage/sec for 10 seconds
Lv2: 20 damage/sec for 12 seconds
Lv3: 30 damage/sec for 14 seconds
Lv4: 40 damage/sec for 16 seconds`,i:242},R01B:{k:"upgrade",n:"Power from Pain (Lv1)",d:`Gives: attack speed that grows with its wounds
Affects: Slasher and Raider

Lv1: +4% attack speed, +4% more per 30% HP lost
Lv2: +6% attack speed, +6% more per 30% HP lost
Lv3: +8% attack speed, +8% more per 30% HP lost
Lv4: +10% attack speed, +10% more per 30% HP lost`,i:243},R01C:{k:"upgrade",n:"Chaotic Attack (Lv1)",d:`Gives: area damage on each attack
Affects: Raider

Lv1: 10% to do 25 damage in 225 AoE
Lv2: 20% to do 35 damage in 225 AoE
Lv3: 30% to do 45 damage in 225 AoE
Lv4: 40% to do 55 damage in 225 AoE`,i:244},R01D:{k:"upgrade",n:"Ogre Magic Bonk (Lv1)",d:`Gives: power up for a unit
Affects: Ogre Magi

Lv1: has Bloodlust (attack speed buff)
+15% attack speed for 10/15/20/25s
(affects non-Hero units only)
Lv2: has Spell Shield (blocks spell damage)
75/125/175 spell block to 1 unit
Lv3: has Fel Shackles (slows enemies)
15% slow for 90/120s
Lv4: has Bonk (chance to recast)
25% to refresh a spell's cooldown and refund mana`,i:245},R01E:{k:"upgrade",n:"Hardened Scales (Lv1)",d:`Gives: damage block
Affects: Siren and Myrmidon

Lv1: 20% to block 30 damage
Lv2: 35% to block 40 damage
Lv3: 50% to block 40 damage
Lv4: 65% to block 50 damage`,i:246},R01F:{k:"upgrade",n:"Cleaving Attack (Lv1)",d:`Gives: splash damage in AoE
Affects: Siren and Myrmidon

Lv1: 8% area damage
Lv2: 16% area damage
Lv3: 24% area damage
Lv4: 32% area damage`,i:247},R01G:{k:"upgrade",n:"Mild Acid (Lv1)",d:`Gives: damage and movement slow
Affects: Snap Dragon and Tidal Guardian

Lv1: 6 dmg/s, 5% slow for 5 sec
Lv2: 12 dmg/s, 10% slow for 6 sec
Lv3: 18 dmg/s, 15% slow for 7 sec
Lv4: 24 dmg/s, 20% slow for 8 sec`,i:248},R01H:{k:"upgrade",n:"Corrosive Spit (Lv1)",d:`Gives: acid spit ability
Affects: Couatl
(splashes in 300 AoE)
(does not affect Special unit)

Lv1: -2 armor, 4 dmg/s for 12 sec
Lv2: -4 armor, 8 dmg/s for 14 sec
Lv3: -6 armor, 12 dmg/s for 16 sec
Lv4: -8 armor, 16 dmg/s for 18 sec`,i:249},R01I:{k:"upgrade",n:"Basic Arcane Magic",d:`Gives:
+60 Shrine of Azshara damage`,i:250},R01J:{k:"upgrade",n:"Mana Shield  (Lv1)",d:`Gives: Activates a shield
Affects: Bladedancer, Strider and Guardian

Lv1: 0.5 damage per point of mana
Lv2: 0.75 damage per point of mana
Lv3: 1 damage per point of mana
Lv4: 1.25 damage per point of mana`,i:1},R01K:{k:"upgrade",n:"Vorpal Missiles (Lv1)",d:`Gives: burns mana on each attack
Affects: Dragonhawk Rider
(does not affect Special unit)

Lv1: burns 15 mana per hit
Lv2: burns 30 mana per hit
Lv3: burns 45 mana per hit
Lv4: burns 60 mana per hit`,i:251},R01L:{k:"upgrade",n:"Charged Glaives (Lv1)",d:`Gives: attack rate and bouncing
Affects: Guardian and Glaive Thrower
(20%/40% damage loss per bounce)
(does not affect buildings)

Lv1: +5% attack rate, 1 bounce
Lv2: +10% attack rate, 2 bounces
Lv3: +15% attack rate, 3 bounces
Lv4: +20% attack rate, 4 bounces`,i:252},R01M:{k:"upgrade",n:"Battle Mage (Lv1)",d:`Gives: extra unit in each wave
Affects: All Barracks
(can capture neutral buildings)

Lv1: has Spell Steal (steals buffs)
has 20/15/10/5 sec cooldown
Lv2: has Silence (block abilities)
silences for 10/15/20 seconds
Lv3: has Defend (blocks damage)
30%/40% chance to block
Lv4: has Mindblast (stuns units)
stuns for 3 sec in 450 AoE`,i:253},R01N:{k:"upgrade",n:"Arcane Aura (Lv1)",d:`Gives: HP regeneration to nearby units
Affects: Strider
(affects organic units only)

Lv1: +2 HP/s in 400 AoE
Lv2: +4 HP/s in 500 AoE
Lv3: +6 HP/s in 600 AoE
Lv4: +8 HP/s in 700 AoE`,i:5},R01O:{k:"upgrade",n:"Energy Absorption (Lv1)",d:`Gives: restores MP on kill
Affects: Bladedancer, Strider and Guardian
(450 area of effect)

Lv1: restores 5 MP
Lv2: restores 10 MP
Lv3: restores 15 MP
Lv4: restores 20 MP`,i:12},R01P:{k:"upgrade",n:"Incinerating Arrows (Lv1)",d:`Gives: chance to splash fire
Affects: Archer
(splashes in 200 AoE for 10s)
(does not affect Special unit)

Lv1: 10% chance, -2 armor, 6 dmg/s
Lv2: 20% chance, -4 armor, 12 dmg/s
Lv3: 30% chance, -6 armor, 18 dmg/s
Lv4: 40% chance, -8 armor, 24 dmg/s`,i:254},R01Q:{k:"upgrade",n:"Inner Fire (Lv1)",d:`Gives: extra dmg and armor buff
Affects: Mage
(affects non-Hero units only)

Lv1: +5% damage, +1 armor
Lv2: +10% damage, +2 armor
Lv3: +15% damage, +3 armor
Lv4: +20% damage, +4 armor`,i:255},R01R:{k:"upgrade",n:"Rune Mastery (Lv1)",d:`Gives: new Magic Runes
Affects: Battle Priest
Only 1 rune effect can be cast at once
Healing Rune is unlocked by Rune Magic Lv1

Lv1: unlocks Shield Rune (Rune #2)
Lv2: unlocks Speed Rune (Rune #3)
Lv3: unlocks Earthquake Rune (Rune #4)
Lv4: unlocks Ancestral Spirit Rune (Rune #5)`,i:256},R01S:{k:"upgrade",n:"Flamable Stuff (Lv1)",d:`Gives: deals damage over time
Affects: Alchemist
(affects buildings only)

Lv1: 10 damage/sec for 10 seconds
Lv2: 20 damage/sec for 12 seconds
Lv3: 30 damage/sec for 14 seconds
Lv4: 40 damage/sec for 16 seconds`,i:221},R01T:{k:"upgrade",n:"Lightning Bolt (Lv1)",d:`Gives: chance to stun and damage on each attack
Affects: Shaman
(does not affect Special unit)
(has 0.5s duration on Heroes)

Lv1: 10% chance for 1.1 sec stun, 10 dmg
Lv2: 20% chance for 1.2 sec stun, 15 dmg
Lv3: 30% chance for 1.3 sec stun, 20 dmg
Lv4: 40% chance for 1.4 sec stun, 25 dmg`,i:257},R01U:{k:"upgrade",n:"Voodoo Wardbearer (Lv1)",d:`Gives: extra unit in each wave
Affects: All Barracks
(can capture neutral buildings)

Lv1: has Corruption Ward (reduces armor)
-2/-4/-6/-8 armor in 900 AoE
Lv2: has Stasis Ward (invisible stun trap)
30/60/90 sec duration, 2/3/4 sec stun
Lv3: has Voodoo Ward (reduces damage)
-15%/-20% damage in 900 AoE
Lv4: has Serpent Ward (attacks enemies)
summons 1 ward`,i:258},R01V:{k:"upgrade",n:"Fire Shatter (Lv1)",d:`Gives: area damage on each attack
Affects: Wyvern
(affects organic units only)
(does not affect Special Unit)

Lv1: 15% to do 50 damage, in 150 AoE
Lv2: 30% to do 60 damage, in 175 AoE
Lv3: 45% to do 70 damage, in 200 AoE
Lv4: 60% to do 80 damage, in 225 AoE`,i:259},R01W:{k:"upgrade",n:"Soul Collapse (Lv1)",d:`Gives: extra Chaos damage each attack
Affects: Felguard, Succubus, Fel Stalker, Infernal
(heals for 100% extra dmg dealt)

Lv1: extra 5 damage
Lv2: extra 10 damage
Lv3: extra 15 damage
Lv4: extra 20 damage`,i:260},R01X:{k:"upgrade",n:"Dead Animation (Lv1)",d:`Gives: improves raise dead ability
Affects: Necromancer
(each level upgrades Archer arrows)

Lv1: +7 sec duration, -10% mana cost
can raise one Skeleton Archer
(has several different arrows)
Lv2: +14 sec duration, -20% mana cost
can raise one Skeletal Mage
(can use Frost Armor and Frost Nova)
Lv3: +21 sec duration, -30% mana cost
can raise two Skeleton Archers
Lv4: +28 sec duration, -40% mana cost
can raise two Skeleton Warriors`,i:261},R01Y:{k:"upgrade",n:"Liquid Fire (Lv1)",d:`Gives: deals damage over time
Affects: Infernal Contraption and Burrow

Lv1: 6 damage/sec for 2 seconds
Lv2: 12 damage/sec for 3 seconds
Lv3: 18 damage/sec for 4 seconds
Lv4: 24 damage/sec for 5 seconds`,i:262},R01Z:{k:"upgrade",n:"Force of Nature (Lv1)",d:`Gives: summoning ability
Affects: Druid

Lv1: summons Lesser Treant for 20 sec
(has no abilities)
Lv2: summons Treant for 30 sec
(has 60% Spell Resist)
Lv3: summons Greater Treant for 40 sec
(has 20% block)
Lv4: summons Ancient Treant for 50 sec
(has Solid Boulders)`,i:263},R020:{k:"upgrade",n:"Stormstrike (Lv1)",d:`Gives: chance to cast Chain Lightning
Affects: Arakkoa Tower and Featherstrike
(hits up to 3 units)

Lv1: 15% chance, 40 damage
Lv2: 25% chance, 60 damage
Lv3: 35% chance, 80 damage
Lv4: 45% chance, 100 damage`,i:264},R021:{k:"upgrade",n:"Persistent Missiles (Lv1)",d:`Gives: bouncing projectyles
Affects: Sorceress and Arcane Tower
(40/50% damage loss per bounce)
(does not affect buildings)

Lv1: can bounce 1 time
Lv2: can bounce 2 times
Lv3: can bounce 3 times
Lv4: can bounce 4 times`,i:265},R022:{k:"upgrade",n:"Ultimate Weapon",d:`Unlocks ultimate weapons.
Reveals entire map.`,i:266},R023:{k:"upgrade",n:"Ultimate Weapon",d:`Unlocks ultimate weapons.
Reveals entire map.`,i:267},R024:{k:"upgrade",n:"Ultimate Weapon",d:`Unlocks ultimate weapons.
Reveals entire map.`,i:268},R025:{k:"upgrade",n:"Ultimate Weapon",d:`Unlocks ultimate weapons.
Reveals entire map.`,i:269},R026:{k:"upgrade",n:"Use Magic Rune",d:"Restores 200 mana.",i:270},R027:{k:"upgrade",n:"Ultimate Weapon",d:`Unlocks ultimate weapons.
Reveals entire map.`,i:271},R028:{k:"upgrade",n:"Ultimate Weapon",d:`Unlocks ultimate weapons.
Reveals entire map.`,i:272},R029:{k:"upgrade",n:"Ultimate Weapon",d:`Unlocks ultimate weapons.
Reveals entire map.`,i:273},R02A:{k:"upgrade",n:"Ultimate Weapon",d:`Unlocks ultimate weapons.
Reveals entire map.`,i:274},R02B:{k:"upgrade",n:"Ultimate Weapon",d:`Unlocks ultimate weapons.
Reveals entire map.`,i:275},R02C:{k:"upgrade",n:"Ultimate Weapon",d:`Unlocks ultimate weapons.
Reveals entire map.`,i:276},R02D:{k:"upgrade",n:"Ultimate Weapon",d:`Unlocks ultimate weapons.
Reveals entire map.`,i:277},R02E:{k:"upgrade",n:"Basic Radiance",d:`Gives:
Increases chance to 10%`,i:278},R02F:{k:"upgrade",n:"Source of Magic",i:279},R02H:{k:"upgrade",n:"Finmade Weapons (Lv1)",d:`Gives:
+4 Murloc Fighter damage
+4 Murloc Spear Thrower damage
+4 Murloc Scout damage
+4 Murloc Stalker damage
+6 Murloc Tiderunner damage`,i:280},R02I:{k:"upgrade",n:"Frostwolf Elites",i:281},R02J:{k:"upgrade",n:"Spiritual Empowerment",i:282},R02K:{k:"upgrade",n:"Source of Magic",i:279},R02L:{k:"upgrade",n:"Mind Control (Lv1)",d:`Gives: chance to take over units
Affects: Witch Doctor

Lv1: 2% chance on each attack
Lv2: 4% chance on each attack
Lv3: 6% chance on each attack
Lv4: 8% chance on each attack`,i:283},R02N:{k:"upgrade",n:"Source of Magic",i:279},R02O:{k:"upgrade",n:"Ethereal Energy",d:`Gives:
+500 missile damage`,i:87},R02P:{k:"upgrade",n:"Source of Magic",i:279},R02Q:{k:"upgrade",n:"Bloodlust",i:284},R02R:{k:"upgrade",n:"Source of Magic",i:279},R02S:{k:"upgrade",n:"Blend In",i:285},R02U:{k:"upgrade",n:"Basic Radiance",d:`Gives:
Increases chance to 15%`,i:278},R02V:{k:"upgrade",n:"Basic Voodoo Concoction",d:`Gives:
Increases chance to 10%`,i:286},R02W:{k:"upgrade",n:"Fel Mark (Lv1)",d:`Gives: summons a Hound upon enemy death
Affects: Warlock
(mark lasts for 60 sec)
(affects non-Hero units only)

Lv1: 5 dmg/s, spawns 1 Hound for 20 sec
(has no abilities)
Lv2: 10 dmg/s, spawns 1 Hound for 30 sec
(has 20% block)
Lv3: 15 dmg/s, spawns 1 Hound for 40 sec
(has 60% Spell Resist)
Lv4: 20 dmg/s, spawns 2 Hound for 50 sec`,i:287},R02X:{k:"upgrade",n:"Void Breach",i:80},R02Z:{k:"upgrade",n:"Camouflage",i:288},R030:{k:"upgrade",n:"Basic Storage Stone",d:`Gives:
+0.1 MP/sec Tree of Life mana reg`,i:289},R031:{k:"upgrade",n:"Fire Breath (Lv1)",d:`Gives: damaging ability
Affects: Polo

Lv1: 50 damage in 150 AoE
Lv2: 75 damage in 200 AoE
Lv3: 100 damage in 250 AoE
Lv4: 125 damage in 300 AoE`,i:290},R032:{k:"upgrade",n:"Flaming Attack (Lv1)",d:"Catapult deals 15 damage/sec to buildings for 25 seconds.",i:214},R033:{k:"upgrade",n:"Basic Magic Torrent",d:`Gives:
Fel Fire
-5 mana cost
-5s cooldown
Rain of Fel
-10 mana cost
-20s cooldown`,i:291},R034:{k:"upgrade",n:"Basic Magic Torrent",d:`Gives:
+60 Shrine of Azshara damage
+1 Shrine of Azshara missile bounce
+45 Temple of Tides damage
+1 Temple of Tides missile bounce`,i:291},R036:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Warlock damage
-10% Warlock spell cooldown
Cripple +10% damage reduction
Searing Flame +2 armor reduction
Fel Boulders +50 damage`,i:292},R037:{k:"upgrade",n:"Basic Storage Stone",d:`Gives:
+0.1 MP/sec Citadel mana reg`,i:293},R038:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Diabolist damage
-10% Diabolist spell cooldown
Death Coil +50 HP heal
Rain of Fel +50 damage
Animate Dead +10s duration`,i:294},R039:{k:"upgrade",n:"Basic Dropsites Sites",d:`Gives:
-20 seconds drop cooldown
+2 Infernal armor`,i:295},R03A:{k:"upgrade",n:"Basic Extra Shards",d:`Gives:
+1 Infernal drop
+200 Infernal hit points`,i:275},R03B:{k:"upgrade",n:"Basic Rain of Chaos",d:`Gives:
+12 Infernal damage
+6% Infernal attack rate`,i:296},R03C:{k:"upgrade",n:"Basic Storage Stone",d:`Gives:
+0.1 MP/sec Keep mana reg`,i:293},R03D:{k:"upgrade",n:"Basic Magic Torrent",d:`Gives:
+50 building attack range
+15 Burrow damage
+15 Portal damage
+20 Keep damage`,i:291},R03F:{k:"upgrade",n:"Spare Parts (Lv1)",d:`Gives: bonus HP regeneration
Affects: All Mechanical units

Lv1: regenerates 2.5 HP/s
Lv2: regenerates 5 HP/s
Lv3: regenerates 7.5 HP/s
Lv4: regenerates 10 HP/s`,i:297},R03G:{k:"upgrade",n:"Basic Corruption",d:`Gives:
2 armor reduction`,i:22},R03H:{k:"upgrade",n:"Source of Magic",i:279},R03I:{k:"upgrade",n:"Basic Storage Stone",d:`Gives:
+0.1 MP/sec Shrine of Azshara mana reg`,i:289},R03J:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Gorgon damage
-10% Gorgon spell cooldown
Abolish Magic -10 MP cost
Mana Burn +30 burns mana
Water Splash +25 damage`,i:298},R03K:{k:"upgrade",n:"Basic Discharge",d:`Gives:
Increases chance to 10%`,i:299},R03L:{k:"upgrade",n:"Pandaren Power (Lv1)",i:34},R03M:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Sorceress damage
Incinerate +20 damage
Slow -10 MP cost
Polymorph +1s duration
Phoenix Spirit +25 damage`,i:300},R03N:{k:"upgrade",n:"Basic Storage Stone",d:`Gives:
+0.1 MP/sec Arcane Sanctum mana reg`,i:293},R03O:{k:"upgrade",n:"Source of Magic",i:279},R03P:{k:"upgrade",n:"Basic Magic Torrent",d:`Gives:
+15 Arcane Tower damage
+15 Way Gate damage
+20 Arcane Sanctum damage`,i:291},R03Q:{k:"upgrade",n:"Advanced Ballistics (Lv1)",i:301},R03R:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Mage damage
-10% Mage spell cooldown
Holy Light +30 HP heal
Blizzard +35 damage
Resurrection -50 MP cost`,i:300},R03S:{k:"upgrade",n:"Basic Storage Stone",d:`Gives:
+0.1 MP/sec Castle mana reg`,i:289},R03T:{k:"upgrade",n:"Basic Magic Torrent",d:`Gives:
Arrow Voley
-5 mana cost
-5s cooldown
Holy Fire
-10 mana cost
-20s cooldown`,i:291},R03U:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Witch Doctor damage
-10% Witch Doctor spell cooldown
Healing Wave +1 bounce
Hex +2% attack rate, +5% damage
Forked Lightning +1 max target`,i:302},R03V:{k:"upgrade",n:"Basic Voodoo Power",d:`Gives:
Witch Doctor has 15% to cast any ability twice`,i:303},R03W:{k:"upgrade",n:"Basic Storage Stone",d:`Gives:
+0.1 MP/sec Stronghold mana reg`,i:289},R03X:{k:"upgrade",n:"Careful Investments (Lv1)",d:`Gives: bonus hp regen, late game power
Affects: Your Buildings

Lv1: +10% attack rate, +1 Mana Stone upgrade
Lv2: +20% attack rate, +2 Mana Stone upgrade
Lv3: +30% attack rate, +3 Mana Stone upgrade
Lv4: +40% attack rate, +4 Mana Stone upgrade`,i:304},R03Y:{k:"upgrade",n:"Purple Makrura (Lv1)",d:`Gives: extra unit in each wave
Affects: All Barracks
(can capture neutral buildings)

Lv1: has Crab Meat (heals allies)
restores 30/60/90/120 HP upon death
Lv2: has Bleed (reduce unit's speed)
15%/30%/45% chance, -25% speed for 60 sec
Lv3: has Deathrattle (AoE increase damage)
+15/25% damage in 500 AoE upon death
(does not affect Special unit)
Lv4: has Giant Claw (chance to kill)
20% to instantly kill an enemy`,i:305},R03Z:{k:"upgrade",n:"Indomitable Will (Lv1)",d:`Gives: bonus hit points and damage block
Affects: Axeman, Champion

Lv1: +25 hit points, 20% to block 20 damage
Lv2: +50 hit points, 25% to block 30 damage
Lv3: +75 hit points, 30% to block 40 damage
Lv4: +100 hit points, 35% to block 50 damage`,i:306},R040:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Medium damage
-10% Medium spell cooldown
Spirit Protection +8% physical damage reduction
Impale +35 damage
Ancestral Spirit -50 MP cost`,i:307},R041:{k:"upgrade",n:"Basic Storage Stone",d:`Gives:
+0.1 MP/sec Chief's Hall mana reg`,i:289},R042:{k:"upgrade",n:"Basic Magic Torrent",d:`Gives:
Catapult Barrage
-5 mana cost
-5s cooldown
Shockwaves
-10 mana cost
-20s cooldown`,i:291},R043:{k:"upgrade",n:"Melee Damage lv1",i:308},R044:{k:"upgrade",n:"Ranged Damage lv1",i:309},R045:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Druid damage
-10% Druid spell cooldown
Rejuvenation +25 HP heal
Entangling Roots +1 second
Lesser Starfall +25 damage`,i:310},R046:{k:"upgrade",n:"Basic Root Energizing",d:`Gives:
+250 Building hit points
+50 building attack range`,i:311},R047:{k:"upgrade",n:"Source of Magic",i:279},R048:{k:"upgrade",n:"Basic Storage Stone",d:`Gives:
+0.1 MP/sec Fortress mana reg`,i:289},R049:{k:"upgrade",n:"Basic Empowerment",d:`Gives:
+12 Shaman damage
-10% Shaman spell cooldown
Bloodlust +15s duration
Purge -10 MP cost
Chain Lightning +25 damage, +1 target`,i:312},R04A:{k:"upgrade",n:"Basic Magic Torrent",d:`Gives:
Arrow Voley
-5 mana cost
-5s cooldown
Lightning Storm
-10 mana cost
-20s cooldown`,i:291},R04B:{k:"upgrade",n:"Rise of Ancients",i:313},R04C:{k:"upgrade",n:"Basic Potent Stuff",d:`Gives:
+12 Alchemist damage
-10% Alchemist spell cooldown
Concussion Potion +10% miss chance
Rage Potion +5% attack rate
Grenade +50 damage`,i:314},R04D:{k:"upgrade",n:"Source of Magic",i:279},R04E:{k:"upgrade",n:"Bigger Payload",d:`Gives:
+500 missile damage`,i:211},R04F:{k:"upgrade",n:"Ice Armor",i:274},R04G:{k:"upgrade",n:"Bigger Payload",d:`Gives:
+600 missile damage`,i:211},R04H:{k:"upgrade",n:"Soul Rip (Lv1)",d:`Gives: restore mana to Necropolis
Affects: Killed enemy Heroes
(affects organic Heroes only)

Lv1: +10 mana for a kill
Lv2: +20 mana for a kill
Lv3: +30 mana for a kill
Lv4: +40 mana for a kill`,i:315},R04I:{k:"upgrade",n:"Blood Sacrifice (Lv1)",d:`Gives: boost to your standing forces
Affects: Your dying Heroes
(affects organic units only)
(affects non-Hero units only)

Lv1: +25% damage for 60 seconds
Lv2: +50% damage for 120 seconds
Lv3: +75% damage for 180 seconds
Lv4: +100% damage for 240 seconds`,i:316},R04J:{k:"upgrade",n:"Soul Echo (Lv1)",d:`Gives: area damage when killed
Affects: Your Heroes
(affects organic units only)

Lv1: 9*hero level damage, 2s stun
Lv2: 18*hero level damage, 3s stun
Lv3: 27*hero level damage, 4s stun
Lv4: 36*hero level damage, 5s stun`,i:317}};var lo={A04A:{k:"aura",n:"Trade Routes Aura",d:`+30% move speed, x2 income from neutral buildings
(doesn't affect Shrines)
(4500 range)

Utility Aura`,i:0},A06F:{k:"ultimate",n:"Mana Shield UW",d:`Uses mana to negate 80% of damage.
Blocks 100 damage per point of mana.
Cooldown: 2 seconds.`,i:1},A09T:{k:"aura",n:"Devotion Aura",d:`+6 unit armor
(3500 range)

Lane Push Aura`,i:2},A0A8:{k:"aura",n:"Sharpshooter Aura",d:`+20% building damage and +10% attack rate
(1500 range)

Base Defence Aura`,i:3},A0A9:{k:"aura",n:"Brilliance Aura",d:`+0.1 MP/s to units and buildings
(4500 range)

Utility Aura`,i:4},A0AC:{k:"aura",n:"Arcane Aura",d:`+6 HP/s unit regeneration
(affects organic units only)
(3500 range)

Lane Push Aura`,i:5},A0AE:{k:"aura",n:"True Aim Aura",d:`+20% ranged unit and structure damage
(2500 range)

Lane Push Aura`,i:6},A0AQ:{k:"aura",n:"Reconstruction Aura",d:`+1 HP/s building regeneration
(4500 range)

Utility Aura`,i:7},A0AR:{k:"aura",n:"Restoring Mojo Aura",d:`+0.05 MP/sec and +0.5 HP/sec to buildings
(4500 range)

Utility Aura`,i:8},A0AT:{k:"aura",n:"Endurance Aura",d:`+25% unit attack speed
(1500 range)

Base Defence Aura`,i:9},A0AU:{k:"aura",n:"Vampiric Aura",d:`20% melee lifesteal
(2500 range)

Lane Push Aura`,i:10},A0AW:{k:"aura",n:"Corruption Aura",d:`-8 unit armor, +100 range buldings
(does not affect Special unit)
(1500 range)

Base Defence Aura`,i:11},A0AY:{k:"aura",n:"Soul Harvest",d:`+20% life steal, +10% damage
(3500 range)

Lane Push Aura`,i:12},A0AZ:{k:"aura",n:"Thorns Aura",d:`35 damage return shield
(units and buildings)
(1500 range)

Base Defence Aura`,i:13},A0B9:{k:"aura",n:"Endurance Aura",d:`+15% unit attack speed
(3500 range)

Lane Push Aura`,i:14},A0HW:{k:"ultimate",n:"Reroll",d:`Change the Shrine abilities, capture Shrine
Cooldown: 300 seconds.`,i:15},A0IE:{k:"aura",n:"Inspiration Aura",d:`+20% unit damage
(3500 range)

Lane Push Aura`,i:16},A0JY:{k:"aura",n:"Cursed Lands",d:`+750 decay aura range

Base Defence Aura`,i:17},A0MJ:{k:"ultimate",n:"Emergency Repair",d:`Restores 3250 HP over 10s.
Cooldown: 120 seconds.`,i:18},A0MM:{k:"ultimate",n:"Global UW",d:`Damages all buildings of all enemies.
Deals 2750 damage.
Damage delay: 3 seconds.
Cooldown: 210 seconds.`,i:19},A0OB:{k:"ultimate",n:"Precision Ultimate Weapon",d:`Damage: 3750
Target: One building
Mana Cost: 300
Damage delay: 3 seconds.
Cooldown: 60 seconds`,i:20},A0OC:{k:"ultimate",n:"Teleport / Shiny Bag",d:`Effect: Teleport target
Target: Ally Hero
Mana Cost: 50
Cooldown: 100 seconds

Effect: Gives random items
Target: Allied,Enemy Hero
Mana Cost: 100
Cooldown: 90 seconds

(Increases cd and manacost by 100% if target is Special Unit)
(can't be used while a Void is within 700 range of the target)`,i:21},A0OD:{k:"ultimate",n:"Global Ultimate Weapon",d:`Damage: 2750 / 3250
Target: All opponents / One Player
Mana Cost: 550 / 500
Damage delay: 3 seconds
Cooldown: 210 / 180 seconds

(Transforms into Focused Ultimate Weapon when only 2 players remain)`,i:19},A0OL:{k:"ultimate",n:"Precision UW",d:`Violently strikes target building by a power of Odin.
Deals 3750 damage.
Damage delay: 3 seconds.
Cooldown: 60 seconds.`,i:20},A0PQ:{k:"ultimate",n:"No One Escapes Death UW",d:`Effect: Mass infection of any unit in the area
Target: Every non-Hero unit in 700 AoE
Mana Cost: 225
Cooldown: 270 seconds`,i:22},A0Q0:{k:"ultimate",n:"No One Escapes Death",d:`Mass infection of any unit in the area
(doesn't infect units summoned by this)
Cooldown: 270 seconds.`,i:22},A0QW:{k:"ultimate",n:"Mana Burn / Reroll",d:`Effect: Combusts 150 mana
Target: Enemy Castle
Mana Cost: 55
Cooldown: 60 seconds

Effect: Change the abilities, capture
Target: Shrine
Mana Cost: 75
Cooldown: 300 seconds`,i:23},A0R2:{k:"ultimate",n:"Mana Steal / Masterful Cloning",d:`Effect: Drains 2 MP/sec Lasts 45 sec
Target: One building
Mana Cost: 10
Cooldown: 150 seconds

Effect: Summon a wave of units
Target: Allied barrack
Mana Cost: 90
Cooldown: 120 seconds`,i:24},A0R5:{k:"ultimate",n:"Teleport",d:`Teleports target to any allied barrack
Cooldown: 100 seconds.

(Increases cd and manacost by 100% if target is Special Unit)
(can't be used while a Void is within 700 range of the target)`,i:25},A0R6:{k:"ultimate",n:"Mana Shield UW/ Absorb Magic UW",d:`Effect: blocks 100 damage per point of mana
Target: Your Keep
Mana Cost: 5
Cooldown: 10 seconds

Effect: Drain and burn mana
Target: Any Hero
Mana Cost:  0
Cooldown:  300 seconds`,i:26},A0SF:{k:"ultimate",n:"Spell Shield / Magic Shield",d:`Effect: blocks 5000 spell damage
Duration: 120 seconds
Target: All your buildings
Mana Cost: 100
Cooldown: 210 seconds

Effect: Blocks 60000 spell damage for 150 sec
Target: your standing Heroes
Mana Cost: 100
Cooldown: 180 seconds`,i:27},A0V7:{k:"aura",n:"Slow Aura",d:`-15% unit attack speed
(3500 range)

Lane Push Aura`,i:28},A0V9:{k:"aura",n:"Vampiric Aura",d:`30% melee lifesteal
(1500 range)

Base Defence Aura`,i:10},A0VV:{k:"ultimate",n:"Emergency Repair / Energy Barrier",d:`Effect: heals 3250 HP for 10 sec
Target: One building
Mana Cost: 200
Cooldown: 120 seconds

Effect: give +500 armor for 120 sec
Target: One building
Mana Cost: 100
Cooldown: 120 seconds`,i:29},A0YX:{k:"ultimate",n:"Absorb Magic",d:`Drains 100 mana from Hero.
Then burns 100 additional mana.
Cooldown: 300 seconds.`,i:30},A103:{k:"aura",n:"Mana Leak Aura",d:`-10 MP/sec regeneration
(affects non-Hero units only)
(4500 range)

Utility Aura`,i:31},A104:{k:"aura",n:"Flame Attack",d:`+100 building range
Towers and Barracks gain splash

Base Defence Aura`,i:32},A18E:{k:"aura",n:"Unholy Aura",d:`+30% move speed, x2 income from neutral buildings
(doesn't affect Shrines)
(4500 range)

Lane Push Aura`,i:33},A190:{k:"race",n:"Pandaren",d:`Units:
All units except Artillery Units have a 5% chance to deal 1.75x damage
Drunkmaster(Upgrades Abilities)

Buildings:
+10% attack rate

Upgrades:
+1Lv Bamboo Stick
+1Lv Elemental Mix
+1Lv Pandarian Armor

Magic:
Healing Wave (Heals 60 HP for 2 units)
Blessed Lands (Random buff to an ally)
Nature Blast (Deals 150 damage in 200 AoE)

Traits: Strength in beer. All around strong race on all stages of the game. The more pandarens drink, the stronger they get.

Difficulty: Advanced`,i:34},A191:{k:"race",n:"Arakkoa",d:`Units:
-10% HP
+5% evasion
+2 MP regeneration

Buildings:
-5% HP for Barracks
Barracks have mana shield, instead of Repair

Upgrades:
+1Lv Magic

Magic:
Concussion (Gives enemy 25% chance to miss)
Slow Poison (Deals 12 damage/sec for 15 seconds)
Shadow Strike (Deals 125 damage in 200 AoE)
Final Sacrifice (Kills an enemy non-mechanical unit, gives 0.5 mana to main building)

Traits: Arakkoa are humanoid avians ready to defend their territory no matter what. Few have remained faithful to the light, most have harnessed the darkness and use it on the battlefield. While their initital weakness is a big flaw, it is compensated with strong magic and tough units in the late game

Difficulty: Expert
Created: by Ksay`,i:35},A192:{k:"race",n:"Draconid",d:`Units:
+5% attack rate

Buildings:
+20% damage
-5% cost
-12.5% mana

Upgrades:
-1Lv Magic
+10% research speed

Magic:
Fire Bolt (Stuns the target for 3 seconds)
Reinforcements (Summons Lizardman Warrior for 20 seconds)

Traits: Draconid are mortals empowered by the dragons they serve. This faction is great in the early game but due to the lack of magic, it starts to lose heavily later on. Strong heroes that constantly increase their power are the key to dominating the map.

Difficulty: Advanced
Created: by Ksay
Reworked: by Yoba`,i:36},A193:{k:"race",n:"Rogue",d:`Units:
-30% buy cost
-2 armor

Buildings:
+100 attack range

Upgrades:
+3Lv Unit Damage

Magic:
Curse (Gives 1 enemy 25% chance to miss)
Rage (+15% attack rate for 60s)
Shockwave (Deals 125 dmg in a line)

Traits: Cheap and abundant units with significant battle experience. Trained to fight without any honour and show no mercy. But there is a limit what skill can do and the lack of high quality gear has its toll.

Difficulty: Advanced`,i:37},A194:{k:"race",n:"Vulpera",d:`Units:
+5% damage
+5% evasion

Buildings:
+10% attack speed

Upgrades:
+3 Lv Ranged Weapons
Mana Stone's cost and MP given is halved

Magic:
Living Flames Potion (15 dmg/s for 20s to 1 unit)
Weird Stuff (Random buff to an ally)
Fire Wave (Deals 125 dmg in a line)

Traits: Vulpera are a race based on pace, if they can overtake opponents in strength and amount of gold, they will become a very serious opponent. Vulpera love to hoard gold and have plenty to spend it on. The troops, although not very strong, have many tricks to gain an advantage, especially defending the base and crushing the sidelines.

Difficulty: Advanced
Created: by Ksay`,i:38},A195:{k:"race",n:"Satyr",d:`Units:
+10% spell resist
-10% hit points

Buildings:
+5% attack rate
+2 armor
No Repair

Upgrades:
+3Lv Unit Damage
+1 start Legendary Root System level

Magic:
Cursed Power (25% to do 1.5x damage)
Void Rain (Deals 100 damage in 200 AoE)
Shadow Word DEATH (Kills an enemy unit)

Traits: The power of demons has increased their resistance to magic, and the flesh of their enemies will fertilize the cursed forests in which they habit. Their strength is growing every minute, be afraid!

Difficulty: Expert`,i:39},A196:{k:"race",n:"Human",d:`Units:
+5% attack rate

Buildings:
+1 armor
+5% attack rate

Upgrades:
+3Lv Unit Armor

Magic:
Holy Light (Instantly heals unit for 100 HP)
Blizzard (Deals 100 damage in 200 AoE)
Resurrection (Revives one unit)

Traits: Jacks of all trades but masters of none. Very basic and simple, but versatile and adaptive. Good in every situation, foolproof and idiotfriendly. Easy to play and very boring. Recomended for total Noobs.

Difficulty: Beginner`,i:40},A197:{k:"race",n:"Orc",d:`Units:
+12% damage

Buildings:
+20% damage

Upgrades:
+2Lv Building Armor

Magic:
Bloodlust (+13% attack rate for 60s)
Purge (Slows and removes buffs)
Chain Lightning (Deals 150 damage to 8 units)

Traits: Basic at a first glance, but actually far more tricky to play. Easy to learn, but difficult to master. Very buff and aura dependent race. Augments troop damage output with blind rage and frenzy.

Difficulty: Skilled`,i:41},A198:{k:"race",n:"Dwarf",d:`Units:
+2 armor
+10% hit points
-10% attack speed

Buildings:
+10% hit points
Barracks attacks bounce once (35% dmg loss)

Upgrades:
+2Lv Building Armor

Magic:
Rune Engraving (casts a random unlocked rune, up to 3 charges)
Rune #1 Heals one organic unit for 90-150 HP
Rune #2 Shield on friendly unit, blocks 90-150 magic damage
Rune #3 +20% AS to friendly unit for 60-120 sec
Rune #4 Deals 30 dmg and stuns 3-5 times in 250 AoE
Rune #5 Summons Spirit with aura for 15 sec
(+3 HP/sec / +20% damage / +15% AS)

Traits: What they lack in magic and spells, Dwarves make it up in their ingenuity. Weak starting units, but powerful late game mechanical contraptions that are resistant to almost all magic effects.

Difficulty: Nightmare
Created: by Balkron`,i:42},A199:{k:"race",n:"Night Elf",d:`Units:
+1.5 HP/sec regeneration

Buildings:
+0.5 HP/sec regeneration

Upgrades:
+3Lv Building Damage

Magic:
Rejuvenation (Heals 125 HP over 5s)
Entangling Roots (Deals 25 dmg/sec for 4s)
Lesser Starfall (Deals 150 damage in 200 AoE)

Traits: Dedicated and specialized units, trained to fulfil their role to the max. Balanced and strong race without apparent weaknesses. Its full potential is impresive but it rises slowly and can be hard to reach.

Difficulty: Skilled`,i:43},A19A:{k:"race",n:"Tauren",d:`Units:
+15% hit points
-10% attack rate

Buildings:
+20% damage
-5% cost

Upgrades:
+3Lv Melee Weapons

Magic:
Spirit Protection (20% physical dmg reduction in 200 AoE)
Impale (Deals 100 dmg and stuns for 1s)
Ancestral Spirit (Revives one unit)

Traits: Slow and steady wins the race! It is not about dealing damage, its about outliving enemy. Damage output rises slowly and peaks in late game. It depends on brute force and so cannot be denied or dispelled.

Difficulty: Advanced`,i:44},A19B:{k:"race",n:"Blood Elf",d:`Units:
+5% evasion
-20% spell cooldown
-12% damage
-10% hit points

Buildings:
+12.5% mana

Upgrades:
+1Lv Magic

Magic:
Slow (Slows enemy unit by 15%)
Incinerate (Deals 100 damage to unit)
Polymorph (Disables enemy unit for 4s)
Phoenix Spirit (Deals 150 damage in a line)

Traits: Glass cannons. Extremely weak starting units. Very fragile even in late game. Heavily relies on special upgrades inside towers. Delivers short outbursts of damage. Strong against buff dependent races.

Dificulty: Expert`,i:45},A19C:{k:"race",n:"Goblin",d:`Units:
-30% buy cost

Buildings:
+10% attack rate

Upgrades:
+3Lv Ranged Weapons

Magic:
Concussion (Gives enemy 25% chance to miss)
Rage Potion (+15% attack rate for 60s)
Grenade (Deals 150 damage in 200 AoE)

Traits: Goblins have frail little bodies so they have to relay on their wits and more or less powerful mechanical contraptions. And, of course, explosions. Lots and lots and lots of EXPLOSIONS.

Difficulty: Advanced`,i:46},A19D:{k:"race",n:"Troll",d:`Units:
+5% evasion
-5% hit points

Buildings:
+10% attack rate
+10% hit points

Upgrades:
+3Lv Ranged Weapons
-5% costs in Main building

Magic:
Healing Wave (Heals 60 HP for 2 units)
Hex (Reduces target's dmg by -15%, AS by -8%)
Forked Lightning (Deals 200 damage to 6 units)

Traits: Why so serious? Come and have a smoke with us! Fragile in early game, unpredictable in late game. Debilitates and confuses enemy. You won't win all games, but you will have fun in every single one.

Difficulty: Skilled`,i:47},A19E:{k:"race",n:"Demon",d:`Units:
+12% damage
-5% attack rate
+30% buy cost

Buildings:
+2 armor

Upgrades:
+3Lv Building Damage
+10% cost

Magic:
Death Coil (Instantly heals unit for 125 HP)
Rain of Fel (Deals 100 damage in 200 AoE)
Animate Dead (Raises 1 dead unit for 30s)

Traits: Extremely powerful with no real weaknesses. Demons reign in their realm virtually unchalanged. Luckily this is not their realm and keeping dimensional portals open for the supplylines is very expensive.

Difficulty: Beginner`,i:48},A19F:{k:"race",n:"Fel Orc",d:`Units:
+10% attack rate

Buildings:
+100 attack range

Upgrades:
+10% research speed

Magic:
Cripple (Reduces unit's damage by 25%)
Searing Flame (Reduces unit's armor by 6)
Fel Boulders (Deals 150 damage in 200 AoE)

Traits: Its more about making your enemies weaker than increasing your own strength. Lots of debilitating effects susceptible to buff dispels. Overfocused on offence and thus lacking in defence.

Difficulty: Skilled`,i:49},A19G:{k:"race",n:"Undead",d:`Units:
-30% buy cost
-30% buy cooldown
-12% damage
-2 armor

Buildings:
+12.5% mana

Upgrades:
-5% cost

Magic:
Raise Dead (Raises Skeleton Warrior for 20s)
Frost Armor (+4 cold armor to friendly unit)
Frost Nova (Deals 90 damage and slows for 5s)

Traits: Quantity over quality. With the exception of a few dedicated damage sponges, most units are very weak and depend on high numbers rather than strength. Try to spawn them often.

Difficulty: Expert`,i:50},A19H:{k:"race",n:"Naga",d:`Units:
+2 armor
+15% buy cooldown

Buildings:
+1 armor

Upgrades:
+3Lv Unit Armor

Magic:
Abolish Magic (Dispels buffs from units)
Mana Burn (Burns 100 mana to 1 units)
Water Splash (Deals 125 damage in line)

Traits: Strong race, proficient in ancient arcane arts and magic neutralization. Yet it struggles to establish foothold on surface world. Unit supply is limited and buildings lack solid foundations.

Difficulty: Skilled`,i:51},A19I:{k:"race",n:"Gnoll",d:`Units:
+10% attack rate
-30% buy cooldown

Buildings:
+20% damage
-5% cost

Upgrades:
+3Lv Melee Weapons

Magic:
Fear (Reduces unit's damage by 25%)
Golem Summon (Summons 1 Mud Golem for 30s)
Electroshock (Deals 150 damage in 200 AoE)

Traits: A very primitive and brutal race, Gnolls thrive in causing as much havoc as possible, while avoiding the big fight. Due to the lack of intelligence among Gnolls, their magic is rather weak, however they compensate for it with their physical power.

Difficulty: Beginner
Created: by Artimenius1307`,i:52},A19J:{k:"race",n:"Admiralty of Kul'Tiras",d:`Units:
+2 armor

Buildings:
Improved main building Auras

Upgrades:
-5% cost
+1 start Amulet of Vitality level

Magic:
Tidal Weight (Slows enemy unit by 15%)
Water Bomb (Deals 150 dmg to a unit after 5s)
Tidal Burst (Deals 150 damage in 200 AoE)

Traits: Kul'Tiras is deeply connected with the sea, so even in ground battles they rely on their knowledge of sea power. Admiralty is akin to a wave, the more power they gain against their foes, the higher they will rise

Difficulty: Advanced
Created: by Snupi`,i:53},A19K:{k:"race",n:"Murloc",d:`Units:
+5% damage
-30% buy cooldown
-3 hp regeneration

Buildings:
+10% attack rate

Upgrades:
+10% research speed

Magic:
Water Shackles (Slows enemy unit by 15%)
Rage (+15% attack rate for 60s)
Tidal Wave (Deals 100 damage in line)

Traits: Murlocs are a very ancient race of Azeroth which evolved to survive in Azeroth's dangerous aquatic environment.Ancient murlocs lived in the ocean's depths and therefore were never known to the world's early land-dwelling races. Though they are not very strong individually, they compensate it with their huge numbers and powerful sea sorcery

Difficulty: Advanced
Created: by Crow`,i:54},A19L:{k:"race",n:"Venthyr",d:`Units:
+10% life steal (affects organic units only)
-10% attack rate

Buildings:
+0.5 HP/sec regeneration

Upgrades:
+2Lv Building Armors
-10% research speed

Magic:
False Life (Resurrects 1 friendly unit for 20s)  (doesn't affect Venthyr Warrior and Acolyte)
Fire Rain (Deals 100 damage in AoE)
Anima Infusion (dispels upgrades penalty from 1 Venthyr Warrior)  (transforms Acolyte into Blood Knight)

Traits: Venhtyr from Revendreth are one of the four covenants in Shadowlands. They feast upon the souls of prideful and vain in their gothic kingdom of wealth and suffering. The race is hard to understand at first, while being rather weak at the start of the game. With the help of researches, slaves and cheap defensive abilities perform efficiently at withstanding enemy's offensives. Become more powerful in the late game once they have access to more slaves, souls and blood to satiate their thirst. Main bulk of units is small in numbers but great in strength.

Difficulty: Skilled`,i:55},A19P:{k:"aura",n:"Trade Routes Aura",d:`+30% move speed, x2 income from neutral buildings
(1500 range)

Base Defence Aura`,i:56},A19R:{k:"aura",n:"Corruption Aura",d:`-8 unit armor, +100 range buldings
(does not affect Special unit)
(1500 range)

Base Defence Aura`,i:57},A19T:{k:"aura",n:"Neptulon's Blessing",d:`Your units have 10% chance to gain a random bonus effect when they spawn from barracks

Base Defence Aura`,i:58},A1BW:{k:"aura",n:"Protective Voodoo Aura",d:`+3 HP/s to allies, -3 HP/s to enemies
(affects organic units only)
(3500 range)

Lane Push Aura`,i:59},A1C0:{k:"aura",n:"Dark Spears Aura",d:`+100 building range
Towers and Barracks gain splash

Base Defence Aura`,i:60},A1DW:{k:"aura",n:"Desperate Measures Aura",d:`Changes the Grand Hall T1 spell

Cannon Barrage will be replaced by King Golem

(summons a King Golem for 90 seconds)

Base Defence Aura`,i:61},A1DY:{k:"aura",n:"Mining Aura",d:`Gives all organic units 1 random Gem on spawn.
Now units can have up to 6 Gems.

Unique Aura`,i:62},A1EA:{k:"aura",n:"Corruption Aura",d:`-6 unit armor
(does not affect Special unit)
(3500 range)

Lane Push Aura`,i:11},A1EC:{k:"aura",n:"Inspiration Aura",d:`+40% extra dmg for Heroes
(1500 range)

Base Defence Aura`,i:63},A211:{k:"aura",n:"Fierce Sea Aura",d:`+2 HP/s unit regeneration, -15% dmg reduction
x2 income from neutral buildings
(doesn't affect Shrines)
(doesn't affect enemy Special unit)
(4500 range)

Utility Aura`,i:64},A214:{k:"aura",n:"Admiral's Inspiration",d:`+15% attack rate, +4 armor to units
(3500 range)

Lane Push Aura`,i:65},A215:{k:"aura",n:"Cannon Expertise",d:`-8 armor, +150 range and +20% dmg
(affects your buildings)
(1500 range)

Base Defence Aura`,i:66},A24L:{k:"ultimate",n:"Shiny Bag",d:`Fills 1 Hero's inventory with random items until death
Cooldown: 90 seconds.

(Increases cd and manacost by 100% if target is Special Unit)`,i:67},A24M:{k:"ultimate",n:"Energy Barrier",d:`Give +500 armor for 120 sec.
Cooldown: 180 seconds.`,i:68},A24O:{k:"ultimate",n:"Masterful Cloning",d:`Summons a wave of units from chosen barrack
Cooldown: 120 seconds.`,i:69},A24P:{k:"ultimate",n:"Smite",d:`Effect: Deals 40000 damage to target
Target: Any Hero or Special Unit
Mana Cost: 300
Cooldown: 300 seconds`,i:70},A24R:{k:"ultimate",n:"Smite",d:`Deals 40000 damage to target
Cooldown: 300 seconds.`,i:70},A24X:{k:"ultimate",n:"Void?",d:`Effect: Only good things
Target: Any allied non-Hero unit
Mana Cost: 200
Cooldown: 300 seconds`,i:71},A24Y:{k:"ultimate",n:"Void? - Tier",d:`Only good things
Cooldown: 300 seconds.`,i:71},A25K:{k:"ultimate",n:"Magic Shield",d:`Blocks 40000 spell damage all Heroes for 300 sec
Cooldown: 180 seconds.`,i:72},A299:{k:"ultimate",n:"Mass Hysteria",d:`Takes control over enemy non-hero units in area
(300 sec cooldown)`,i:73},A34G:{k:"aura",n:"Possessing Spirits",d:`30% to summon Shadow on kill
(affects Heroes only)

Unique Aura`,i:74},A34Z:{k:"upgrade",n:"Acid Blood (Pick Bonus)",d:`(Gain 9 mana)
(10% chance to poison attacked unit. 4 dmg/sec 5 sec)
Affects: Figther, Spear Thrower and Tiderunner`,i:75},A350:{k:"upgrade",n:"Blue Scales (Pick Bonus)",d:`(Gain 9 mana)
(+4% Spell Resitance)
Affects: Figther, Spear Thrower, Mage and Tiderunner`,i:76},A351:{k:"upgrade",n:"Blind Rage (Pick Bonus)",d:`(Gain 9 mana)
(+3% Vampirism Aura)
Affects: Figther and Tiderunner`,i:77},A352:{k:"upgrade",n:"Tidal Force (Pick Bonus)",d:`(Gain 9 mana)
(+5% Cleave attack)
Affects: Figther and Tiderunner`,i:78},ACsm:{k:"ultimate",n:"Siphon Mana",d:`Drains 2 MP/sec. Lasts 45 sec
Cooldown: 150 seconds.`,i:79},AM2s:{k:"other",n:"Tentacle",i:80},AM2t:{k:"other",n:"Intimidation Aura",d:"Reduces nearby enemy unit's attack rate by 20%.",i:81},AM2v:{k:"upgrade",n:"Black Magic (Lv1)",d:`Gives:
Wizard can use Curse
Gives 1 enemy 25% chance to miss
(affects organic units only)
(affects non-Hero units only)
+12 Wizard damage
+0.5 MP/sec Wizard mana reg`,i:82},E007:{k:"hero",n:"Chief Of Amani",d:`Special Unit (Ranged)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Berserker (Passive Skill)
1 stack per 5% missing HP
each stack +1-3% base damage
(up to 20 stacks)

Grievous Throw (Damage Spell)
325-475 damage in a line
+1 throw per 5 Berserker stacks
(30 second cooldown)

Taz'dingo! (Passive Skill)
+12-30% AS upon cast of any ability by enemy Heroes
(3 sec +1 sec per 5 stacks)
(20 second cooldown)

Amani Rage (Self Spell)
sacrifices 50% HP, restores it over 10 sec
max Berserker stacks, 40-100% spell resistance until restored
(60-42 second cooldown)`,i:83},E009:{k:"hero",n:"Watcher",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Lucent Beam (Orb Effect)
15-27% for 150-300 damage

Elune Grace (Support Aura)
8-14% attack, move speed bonus

Elune Blessing (Self Spell)
500-2000 HP, 18-30% AS for 15 sec
(45 second cooldown)

Moonstorm (Damage Spell)
225-375 damage, 50-80% miss chance for 11-18 sec
(750 area of effect)
(30 second cooldown)`,i:84},E00J:{k:"hero",n:"Murloc Turant",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
Devour (Self Spell)
kills an ally, heals for 100-170% of it's HP
(affects non-Hero units only)
(affects organic units only)
(20 second cooldown)

Cornified Scale (Passive Skill)
8-20% chance to block attack

Pulverize (Passive Skill)
15-27% for 120-240 area damage

Eruption (Damage Spell)
175-325 damage, 2.5-4s stun
(250-400 area of effect)
(30 second cooldown)`,i:85},E00K:{k:"hero",n:"Murloc Warlock",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Nuker

Can learn:
Acid (Damage Spell)
40-70 dmg/s for 30 sec
(Affect Hero units only)
(60 second cooldown)

Pufferfish (Damage Spell)
250-400 dmg after 3 sec delay
(400 area of effect)
(30 second cooldown)

Hex (Disable Spell)
disables enemy unit for 4-8 seconds
(affects Hero units only)
(23-29 second cooldown)

Murloc Rush (Damage Spell)
50-120 damage per murloc hit
(lasts 30 seconds)
(90 second cooldown)`,i:86},E00M:{k:"hero",n:"Sea Witch",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Hybrid (Nuker/Assassin)

Can learn:
Crushing Wave (Damage Spell)
225-375 damage in a line
(700-1000 wave distance)
(30 second cooldown)

Bog Creature (Summoning Spell)
summons 5 Sludge Monsters for 20 sec
(45 second cooldown)

Ritual Dagger (Disable Spell)
400-1000 dmg, 25% slow for 10 sec
(affects Hero units only)
(16-9 second cooldown)

Ritual Sacrifice (Damage Spell)
slowly kills a target over 30s
(affects Hero units below 30% HP only)
(grants 12-18% speed in 900 AoE during this)
(restore full HP to allies after Ritual is over)
(120-90 second cooldown)`,i:87},E00O:{k:"hero",n:"Water Lord",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs heroes

Role: Pusher

Can learn:
Frost Aura (Disable Aura)
11-17% attack, move slow

Deep Pressure (Passive Skill)
12-18% to 170-350 dmg and stun for 1s

Frostshard Armor (Self Spell)
4-10 bonus armor, 20-50 dmg to melee attacker
(30 second cooldown)

Consuming Waves (Damage Spell)
325-475 damage
(450-600 area of effect)
(45 second cooldown)`,i:88},E00P:{k:"hero",n:"Demon Lord",d:`Hero Unit (Melee/Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Null Field (Disable Spell)
silences for 20-32s
(doesn't affect Special unit)
(also affects buildings)
(60 second cooldown)

Double Blades (Passive Spell)
Chance for double attack 20-50%

Flames of Azzinoth (Summoning Spell)
summons 2 Demons for 60-90s
(60 second cooldown)

Metamorphosis (Self Spell)
600-1800 HP, 25% AS bonus, +50 damage
(lasts 45s, has 100s cooldown)`,i:89},E01B:{k:"hero",n:"Demon Lord",d:`Hero Unit (Melee/Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Null Field (Disable Spell)
silences for 20-32s
(doesn't affect Special unit)
(also affects buildings)
(65-77 second cooldown)

Immolation (Damage Spell)
10-22 damage/sec
(300-600 area of effect)
(doesn't affect buildings)

Flames of Azzinoth (Summoning Spell)
summons 2 Demons for 60-90s
(50-110 second cooldown)

Metamorphosis (Self Spell)
600-1800 HP, 25% AS bonus, +50 damage
(lasts 45s, has 100s cooldown)`,i:89},Edem:{k:"hero",n:"Vashj'ir Champion",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
Eruption (Damage Spell)
175-325 damage, 2.5-4s stun
(250-400 area of effect)
(30 second cooldown)

Frost Armor (Self Spell)
1-7 bonus armor
(30 second cooldown)

Hard Scales (Passive Skill)
8-20% to block an attack

Retaliation (Passive Skill)
15% to retaliate 90-150 damage`,i:90},Edmm:{k:"hero",n:"Demon Lord",d:`Hero Unit (Melee/Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Null Field (Disable Spell)
silences for 20-32s
(doesn't affect Special unit)
(also affects buildings)
(65-77 second cooldown)

Immolation (Damage Spell)
10-22 damage/sec
(300-600 area of effect)
(doesn't affect buildings)

Flames of Azzinoth (Summoning Spell)
summons 2 Demons for 60-90s
(50-110 second cooldown)

Metamorphosis (Self Spell)
600-1800 HP, 25% AS bonus, +50 damage
(lasts 45s, has 100s cooldown)`,i:89},Eevi:{k:"hero",n:"Demon Lord",d:`Hero Unit (Melee/Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Null Field (Disable Spell)
silences for 20-32s
(doesn't affect Special unit)
(also affects buildings)
(60 second cooldown)

Double Blades (Passive Spell)
Chance for double attack 10-70%

Flames of Azzinoth (Summoning Spell)
summons 2 Demons for 60-90s
(60 second cooldown)

Metamorphosis (Self Spell)
600-1800 HP, 25% AS bonus, +50 damage
(lasts 45s, has 100s cooldown)`,i:89},Efur:{k:"hero",n:"Archdruid",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Support

Can learn:
Impale (Damage Spell)
175-325 damage, 2.5-4s stun
(30 second cooldown)

Force of Nature (Summoning Spell)
summons Ironwood Treant for 30-60s
(30 second cooldown)

Thorns Aura (Support Aura)
20-50 damage to melee attacker

Tranquility (Healing Spell)
40-70 HP/s in an area for 10s
(900 area of effect)
(60 second cooldown)`,i:91},Eill:{k:"hero",n:"Blood Knight",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
Burning Spirit (Damage/Healing Spell)
restores 150-300 HP, or deals 150-300 dmg in 450 AoE
(10 second cooldown)

Mana Leech (Passive Skill)
heals 30-60 HP for each enemy spell
(restores 50% to allies withing 600 AoE)

Inspiration Aura (Support Aura)
8-32 damage bonus

Heavy Shield (Passive Skill)
16-40% to block an attack
(8-20% if attacked by Special Unit)`,i:92},Eilm:{k:"hero",n:"Dragon Turtle",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Deafening Roar (Damage Spell)
250-400 damage, 14-26% slow
(300-600 area of effect)
(affects organic units only)

Craggy Skin (Passive Skill)
40-70 dmg to melee attacker

Gory Kill (Passive Skill)
14-20% to scare units on kill
(100% chance on Hero kills)
(affects organic units only)
(affects non-Hero units only)

Stone Skin (Passive Skill)
12-30% to block an attack`,i:93},Ekee:{k:"hero",n:"Demigod",d:`Special Unit (Ranged)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Mass Entangle (Disable Spell)
18-30 second stun
(500-800 area of effect)
(60 second cooldown)

Force of Nature (Summoning Spell)
summons 2-4 Treants for 30-60 sec
(60 second cooldown)

Wisp Stampede (Damage Spell)
Wisps rush forward, 40-80 damage each
(90 second cooldown)

Ancient Sprout (Summoning Spell)
summons 2 Ancients for 70-130 sec
(120 second cooldown)`,i:94},Ekgg:{k:"hero",n:"Warden",d:`Hero Unit (Melee)
Strong Vs Heroes
Weak Vs All Units, Buildings

Role: Assassin

Can learn:
Execution (Passive Skill)
27-45% to do 5x damage
(does not affect Special unit)
(affects Heroes only)
(doesn't affect Special unit)

Fan of Knives (Damage Spell)
225-375 damage
(350-500 area of effect)
(30 second cooldown)

Warden's Grip (Disable mini Aura)
18-30% AS, 32-50% MS reduction
(affects organic Heroes only)
(doesn't affect Special unit)

Spirit of Vengeance (Self Spell)
600-1800 HP, 25% AS bonus
(lasts 30s, has 150s cooldown)`,i:95},Em1s:{k:"hero",n:"Last Guardian",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Nuker

Can learn:
Void Rain (Damage Spell)
225-375 damage
(300-450 area of effect)
(30 second cooldown)

Void Leech (Damage Spell)
250-400 damage over 5s
(250-400 area of effect)
(45 second cooldown)

Greater Hex (Disable Spell)
disables enemy Hero for 3-9s
(doesn't affect Special unit)
(23-29 second cooldown)

Void Golem (Summoning Spell)
summons Golem for 30-90s
(60-120 second cooldown)`,i:96},Emfr:{k:"hero",n:"Tidemistress",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Nuker

Can learn:
Crushing Wave (Damage Spell)
225-375 damage in a line
(700-1000 wave distance)
(30 second cooldown)

Tide Wave (Damage Spell)
175-325 damage, 2.5-4s stun
(30 second cooldown)

Water Elemental (Summoning Spell)
summons 2 Elementals for 60-90s
(30-90 second cooldown)

Tornado (Damage Spell)
30 dmg/s, 50% slow for 10-22s
(100-112 second cooldown)`,i:97},Emns:{k:"hero",n:"Sea Giant Behemoth",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Crushing Wave (Damage Spell)
325-475 damage in a line
(750-900 wave distance)
(45 second cooldown)

Water Smash (Passive Skill)
8-20% for 85-185 area damage
(When taking any damage)
(3 second cooldown)

Evasion (Passive Skill)
12-30% to evade an attack

Great Eruption (Damage Spell)
250-400 damage, 3-9s stun
(45 second cooldown)`,i:98},Emoo:{k:"hero",n:"Priestess",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Support

Can learn:
Rejuvenation (Healing Spell)
500-800 HP to 3-9 unit over 5s
(affects organic units only)
(30 second cooldown)

Elite Reinforcements (Summoning Spell)
summons 1-3 Elite Archers for 60-120s
(50-80 second cooldown)

True Aim Aura (Support Aura)
13-25% ranged damage bonus

Starfall (Damage Spell)
30-60 damage/sec for 10s
(700 area of effect)
(100 second cooldown)`,i:99},Etyr:{k:"hero",n:"Phoenix Chimaera",d:`Special Unit (Ranged)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Rekindle (Healing Spell)
700-1000 HP to 6-12 unit over 5s
(affects organic units only)
(20 second cooldown)

Eternal Flame (Support Aura)
+75-375 max HP to allied units in 900 AoE
(30x that amount for In'thul)
(doesn't affect allied Heroes)

Resurrection (Summoning Spell)
revives 7-13 dead units
(60 second cooldown)

Soul Burn (Damage Spell)
30-60 damage per sec
(affects organic Heroes only)
(doesn't affect Special unit)
(30 second cooldown)`,i:100},Ewar:{k:"hero",n:"Phantom Warrior",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Null Field (Disable Spell)
silences for 20-32s
(doesn't affect Special unit)
(also affects buildings)
(65-77 second cooldown)

Pulverize (Passive Skill)
15-27% for 120-240 area damage

Vampiric Aura (Support Aura)
18-30% melee lifesteal
(doesn't affect Special unit)

Mana Shield (Self Spell)
absorbs 17-23 HP per 1 MP
(10 second cooldown)`,i:101},Ewrd:{k:"hero",n:"Warden",d:`Hero Unit (Melee)
Strong Vs Heroes
Weak Vs All Units, Buildings

Role: Fighter

Can learn:
Fan of Knives (Damage Spell)
225-375 damage
(350-500 area of effect)
(30 second cooldown)

Shadow Orb (Orb Effect)
18-30% lifesteal, 20 mana burn
(doesn't affect Special unit)

Warden's Grip (Disable mini Aura)
18-30% AS, 32-50% MS reduction
(affects organic units only)
(doesn't affect Special unit)

Avatar of Vengeance (Self Spell)
800-2000 HP, 10% AS bonus, +10% evasion, +30% spell resistance
(lasts 30s, has 90s cooldown)
(has 25% to summon Spirit of Vengeance on kill)`,i:95},H01D:{k:"hero",n:"Mountain King",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
Storm Bolt (Damage Spell)
175-325 damage in a line, 1.5-4 sec stun
(45 second cooldown)

Mountain Protection (Self Spell)
+10-16 armor, +6-24 HP/sec for 15 sec
(45 second cooldown)

Retaliation (Passive Skill)
12-30% to stun for 0.75-2 sec, deal 110-170 dmg
(has half duration on Heroes)
(when taking damage)

Avatar (Self Spell)
40% spell resistance, +4-10 armor, +4-20 HP/sec
improves Storm Bolt, Mountain Protection, Retaliation
(lasts 30s, has 90s cooldown)`,i:102},H01J:{k:"hero",n:"Ancient Water Elemental",d:`Special Unit (Ranged)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Crushing Wave (Damage Spell)
325-475 damage in a line
(750-900 wave distance)
(45 second cooldown)

Eruption (Damage Spell)
250-400 damage, 3-9s stun
(300-600 area of effect)
(45 second cooldown)

Liquid Form (Passive Skill)
12-30% to evade an attack

Bouncing Water (Passive Skill)
attacks deal 150 magic dmg to 2-5 enemies
(affects non-Hero units only)`,i:103},H028:{k:"hero",n:"Blood Mage",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Nuker

Can learn:
Convection (Damage Spell)
225-375 damage in an area
(200-350 area of effect)
(30 second cooldown)

Living Bomb (Orb Effect)
30-90 damage on unit kill
(150-300 area of effect)
(affects organic units only)

Pyroblast (Damage Spell)
225-375 damage in a line
(700-1000 wave distance)
(30 second cooldown)

Phoenix Spirit (Summoning Spell)
summons Phoenix for 30-90s
(60-120 second cooldown)`,i:104},H02G:{k:"hero",n:"Talon King",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Double Slice (Passive Spell)
Chance for double attack 20-80%

Reflective Storm (Damage Skill)
Blocks dmg for 7s, then deals 175-325 dmg
(40 second cooldown)

Wind Dance (Passive Spell)
10-40% to evade an attack

Sharp Wings (Passive Skill)
15-27% for 120-240 area damage`,i:105},H02H:{k:"hero",n:"High Sage",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Nuker

Can learn:
Dark Eruption (Damage Spell)
Deals 250-350 damage
(200-300 area of effect)
(30 second cooldown)

Shadow Hex (Disable Spell)
Disables enemy unit for 4-8 seconds
(affects Hero units only)
(23-29 second cooldown)

Sticky Darkness (Disable Aura)
Slows enemy movement speed by 22-44%

Void Rain (Damage Spell)
260-500 damage in 600 AoE
(60 second cooldown)`,i:106},H02I:{k:"hero",n:"Scrolkeeper",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Summoner

Can learn:
Charged Orb (Orb Effect)
15-27% for 150 area damage

Loyal Warriors  (Summoning Spell)
Summons 2 Arakkoa Renegades for 30-60 seconds
(60-90 second cooldown)

Shield Aura (Support Aura)
2-8 armor bonus

Ancestral Spirit (Summoning Spell)
Summon shadow crow for 30 seconds
(10-4 second cooldown)`,i:107},H02J:{k:"hero",n:"The Skyreach Ancient",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs heroes

Role: Pusher

Can learn:
Seismic Wave (Damage Spell)
250-400 damage, 3-9s stun
(45 second cooldown)

Flame Totem(Summoning Spell)
18-30 damage/sec for 30 seconds
(450-600 area of effect)
(doesn't affect buildings)
(31 second cooldown)

Stone Skin (Passive Skill)
12-30% chance to block an attack

Creatures of Darkness (Summoning/Passive Skill)
summons 3 Shadows for 60-90 sec`,i:108},H02K:{k:"hero",n:"The Shadow Lord",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Summoner

Can learn:
Void Rain (Damage Spell)
225-375 damage
(300-450 area of effect)
(20 second cooldown)

Secrets of Void (Orb Effect)
10-70% to spawn Shadow on kill
(affects organic units only)
(40 second life)

Stasis Field (Self Spell)
heals 8000-14000 HP over 5s

Ancestral Spirit (Summoning Spell)
Summons 3 shadow assassins for 10-28 seconds
(120 second cooldown)`,i:109},HGXZ:{k:"hero",n:"Goblin Reaver",d:`Special Unit (Melee/Mechanical)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Flamethrower (Damage Spell)
325-475 damage in an area
(30 second cooldown)

Pocket Factory (Summoning Spell)
summons Goblin reinforcement every 15s
(60-90 second cooldown)

Heavy Bash (Passive Skill)
15-27% to stun for 1.4-2s

Overclocked (Self Spell)
20-50% bonus AS in 20s
(45 second cooldown)`,i:110},HM01:{k:"hero",n:"Hero Of The Race",d:`Hero Unit (Melee)
Strong Vs Heroes
Weak Vs All Units, Buildings

Role: Assassin

Can learn:
Battle Cry (Support Spell)
12-30% damage bonus
(400-700 area of effect)
(affects organic units only)
(80 second cooldown)

Berserk (Self Spell)
10-70% attack rate bonus
(60 second cooldown)

Masterful Parry (Self Spell)
blocks all attacks for 2 sec
(15-9 second cooldown)

Crucial Hit (Passive Skill)
20-50% for 5x damage, 2s stun
(doesn't affect Special unit)`,i:111},HM02:{k:"hero",n:"Defiled Aspect",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Disabler
Can learn:
Greater Hex (Disable Spell)
disables unit for 3-9s
(doesn't affect Special unit)
(23-29 second cooldown)

Nightmare (Damage Spell)
250-400 damage
(900 area of effect)
(30 second cooldown)

Sleep Aura (Disable Aura)
9-15% attack, move slow
(doesn't affect Special unit)

Emerald Dream (Disable Spell)
8-20s stun
(900 area of effect)
(has half duration on Heroes)
(60 second cooldown)`,i:112},HM03:{k:"hero",n:"Gladiator",d:`Hero Unit (Melee)
Strong Vs Heroes
Weak Vs All Units, Buildings

Role: Assassin

Can learn:
Whirlwind (Damage Spell)
250-400 damage
(300 area of effect)
(30 second cooldown)

Valeera's Wrath (Passive Skill)
20-50% to do 5x damage
(does not affect Special unit)

Evasion (Passive Skill)
10-40% to evade an attack

Gladiator's Grip (Disable mini Aura)
18-30% AS, 32-50% MS reduction
(affects organic units only)
(doesn't affect Special unit)`,i:113},HM04:{k:"hero",n:"Stormstout",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Summoner

Can learn:
Bondage Blue (Damage Spell)
175-325 damage, 2.5-4s stun
(250-400 area of effect)
(30 second cooldown)

Green Dragons  (Summoning Spell)
summons 2 Green Dragon for 30-60 seconds
(110-75 second cooldown)

Yellow Dragons (Summoning Spell)
summons 2 Yellow Dragon for 30-60 seconds
(110-75 second cooldown)

Storm Reinforcement (Passive Skill)
10-40% to summon a Storm on kill`,i:114},HM05:{k:"hero",n:"Blood Mage",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings
Role: Nuker

Talnos does not have abilities, but you can cast 12 different spells from bonus building. When Talnos gets 4/8/14 level, you get additional spells unlocked. The spells can be cast even if Talnos is stunned or silenced.`,i:115},HM06:{k:"hero",n:"Loa of Death",d:`Special Unit (Ranged)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Spirit Volley (Damage Spell)
325-475 damage to 4 targets
(each volley bounces 4 times)
(35 second cooldown)

Shadow Projection (Summoning Spell)
creates 12-32 Shadow Clones of enemy units
(540 area of effect, organic units only)
(4-10 sec duration, 20 second cooldown)

Loa's Judgement (Passive Skill)
every 40-22 sec dispels debuffs from allies
also dispels buffs from enemies
(400-700 area of effect)
(400-1000 dmg to summons)

Soul Bound (Disable Spell)
drains 30-100 HP/s for 15 sec
steals 2 random stats
(8-14% AS, damage, armor or 15-45 HP regen)
(affects Heroes and Special units only)
(45 second cooldown)`,i:116},HM07:{k:"hero",n:"Wild God",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Trample (Damage Spell)
325-475 damage, 3-9s stun
charges an enemy Hero within 700 range
(45 second cooldown)

Wild Renewal (Healing Spell)
350-700 HP to 6-12 units over 5s
(affects organic units only)
(20 second cooldown)

Obscuring Mist (Support Spell)
+100% move speed, +10-25% AS, 40-70% evasion
(friendly units only, not Heroes)
(6-10 sec, 800-1500 area of effect)
(40 second cooldown)

Wrath of the Wild God (Self Spell)
+1500-3000 HP, +6-12 armor, +80-200 damage,
100% magic resistance for 20 sec
(90 second cooldown)`,i:117},HM08:{k:"hero",n:"Bounty Hunter",d:`Hero Unit (Melee)
Strong Vs Heroes
Weak Vs All Units, Buildings

Role: Assassin

Can learn:
Bounty Hunter (Passive Skill)
get extra gold for a kill
(40-70% chance to get 3-15 gold per unit)
(50-200 gold per Hero)

Rare Venom (Orb Effect)
20-50% to poison for 60s
(affects organic Heroes only)
(doesn't affect Special unit)

Stun Grenade (Damage Spell)
125-250 damage, 5.5-7s stun
(250-400 area of effect)
(45 second cooldown)

Evasion (Passive Skill)
10-40% to evade an attack`,i:118},HM09:{k:"hero",n:"Dark Knight",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
War Stomp (Damage Spell)
175-325 damage, 2.5-4s stun
(250-400 area of effect)
(30 second cooldown)

Battle Cry (Support Spell)
12-30% damage bonus
(200-500 area of effect)
(affects organic units only)
(80 second cooldown)

Devotion Aura (Support Aura)
2-8 armor bonus

Heavy Shield (Passive Skill)
16-40% to block an attack
(8-20% if attacked by Special Unit)`,i:119},HM0a:{k:"hero",n:"Earthsong",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
Deafening Roar (Damage Spell)
175-325 damage, 10-22% slow
(250-400 area of effect)
(30 second cooldown)

Pulverize (Passive Skill)
15-27% for 120-240 area damage

Sumo Strength (Passive Skill)
35% to block 10-40 damage

Earth Shield (Self Spell)
2-14 bonus armor
(15 second cooldown)`,i:120},HM0b:{k:"hero",n:"Nightmare Lord",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
Howl of Terror (Disable Spell)
12-30% damage reduction
(affects organic units only)
(45 second cooldown)

Pulverize (Passive Skill)
15-27% for 120-240 area damage

Death Pact (Self Spell)
kills an ally, heals for 90-150% of it's HP
(affects non-Hero units only)
(affects organic units only)
(20 second cooldown)

Demonic Fortitude (Self Spell)
100% damage reduction for 6-12s
(75 second cooldown)`,i:121},HM0c:{k:"hero",n:"Defiled Druid",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Assassin

Can learn:
Dark Eruption (Damage Spell)
Deals 250-350 damage
(200-300 area of effect)
(30 second cooldown)

Cursed Roots (Damage Spell)
100 damage/sec, 4-10s stun
(affects Heroes only)
(20 second cooldown)

Aura of Thirst (Disable Aura)
1-7 MP/sec reduction
(affects organic units only)
(doesn't affect Special unit)

Finger Of Death (Damage Spell)
1000-7000 damage
(affects Heroes only)
(90 second cooldown)`,i:122},HM0d:{k:"hero",n:"Ogre Overlord",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Ground Slam (Damage Spell)
250-400 damage, 3-9s stun
(300-600 area of effect)

Bloodlust (Self Spell)
13-25% attack rate bonus

Pulverize (Passive Skill)
15-27% for 140-260 area damage

Beast's Strength (Passive Skill)
35% to block 20-50 damage`,i:123},HM0e:{k:"hero",n:"Kobold King",d:`Hero Unit (Melee)
Comes with every The Call.`,i:124},HM0f:{k:"hero",n:"Hong",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Support

Can learn:
Green Blast (Damage Spell)
Deals 200-350 damage
(200-300 area of effect)
(30 second cooldown)

Healing Wave (Healing Spell)
200-500 HP to 3 units
(25 second cooldown)

Endurance Aura (Support Aura)
8-14% attack, move speed bonus

Resurrection (Summoning Spell)
revives 4-10 dead units
(60-120 second cooldown)`,i:125},HM0g:{k:"hero",n:"Brewer",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Fire Breathe (Damage Spell)
175-325 damage in 500 AoE
(30 second cooldown)

Wine Vapours (Disable Spell)
-10-70% MS, -5-35% AS, 5-35% miss chance
(affects organic units only)
(does not affect Special unit)
(30 second cooldown)

Drunk Master (Passive Skill)
13-25% evasion, 10-40% to deal 4x damage
(does not affect Special unit)

Three Elements (Sumonning Skill)
Summons 3 Elementals for 18-36 seconds
(60-90 second cooldown)`,i:126},HM0h:{k:"hero",n:"Wukong",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs heroes

Role: Pusher

Can learn:
Ground Slam (Damage Spell)
250-400 damage, 3-9s stun
(300-600 area of effect)
(45 second cooldown)

Cleaving Attack (Passive Skill)
10-16% area damage

Drunk Master (Passive Skill)
6-18% evasion, 18-24% to deal 2x damage

Conflagrate (Damage Spell)
325-475 damage
(450-600 area of effect)
(45 second cooldown)`,i:127},HM0i:{k:"hero",n:"High Inquisitor",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Support

Can learn:
Inquisition (Damage Spell)
225-375 damage, 6-12 units
(affects organic units only)
(20 second cooldown)

Holy Light (Healing Spell)
200-500 HP to 3 units
(25 second cooldown)

Pyroblast (Damage Spell)
225-375 damage in a line
(700-1000 wave distance)
(30 second cooldown)

Scarlet Aegis (Support Spell)
4-10 armor bonus
(550-700 area of effect)
(affects organic units only)
(45 second cooldown)`,i:128},HM0j:{k:"hero",n:"Siege Tower",d:`Special Unit (Ranged/Mechanical)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Rain of Arrows (Damage Spell)
325-475 damage
(600 area of effect)
(45 second cooldown)

Spear Garrison (Passive Skill)
launches 1-7 spears at units
(50 damage for buildings)

Attack Order (Summoning Spell)
15-45% chance to summons a melee unit with 50% HP on attack

Hidden Troops (Summoning Spell)
summons 6-12 units on death
(also deals 30*level damage in 500 AoE)

Explosive Ammo (Orb Effect)
30% to deal 40% attack dmg in 175 AoE
(20% dmg in 350 AoE)`,i:129},HM0k:{k:"hero",n:"Heart of Corruption",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Bloodlust (Passive Skill)
8-14% to chance to increase attack rate on kill
(100% chance on Hero kills)
(100% attack rate)

Cleaving Attack (Passive Skill)
10-16% area damage

Ground Slam (Damage Spell)
250-400 damage, 3-9s stun
(300-600 area of effect)
(45 second cooldown)

Corrosive Spit (Damage Spell)
325-475 damage
(750-900 area of effect)
(45 second cooldown)`,i:130},HM0l:{k:"hero",n:"Elder Satyr",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Summoner

Can learn:
Dark Spirits (Summoning Spell)
summons 2 Spirits for 60-90s
(100 second cooldown)

Desecration Of Soul (Orb Effect)
10-70% to spawn Skeleton Warrior on kill
(affects organic units only)
(40 second life)

Dark Ritual (Summoning Spell)
kills a unit, gains 9-15% of it's HP as mana
(killed unit becomes ally Skeleton Warrior)
(48-30 second cooldown)

Army Of The Dead (Summoning Spell)
summons 4-10 Skeleton Warriors
(80 second cooldown)`,i:131},HM0m:{k:"hero",n:"Queen of the Naga",d:`Special Unit (Ranged)
Strong Vs All Units
Weak Vs Heroes

Role: Hybrid (Pusher/Disabler)

Can learn:
Tidal Wave (Damage Spell)
325-475 damage in a line, throws away creeps
(750-900 wave distance)
(45 second cooldown)

Mind Control (Passive Skill)
each spell takes over 1-4 random units
(900 area of effect)

Arcane Orbs (Damage Spell)
Marks 7 enemies for 8-14 sec, marked units explode on death for 80-200 dmg
(900 AoE, 250 explosion AoE)
(30 second cooldown)

Ritual (Aura Spell)
-10 MP/s, +10-30% magic dmg to attacks, +5 MP per kill, every enemy creep killed turns into a Void
(500 AoE, costs 10 MP/s, up to 30 sec)
(80 second cooldown)`,i:132},HM0n:{k:"hero",n:"The Beer God",d:`Hero Unit (Ranged)
Summoned by the Tavern Brawl`,i:133},HSar:{k:"hero",n:"The Fallen Titan",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs heroes

Role: Pusher

Can learn:
Decimation (Damage Spell)
325-475 damage in a wide line, 6-12s stun, 5-35 DPS for 10s
(1000 range)
(30s cooldown)

Mass Life Drain (Damage Spell)
48-120 DPS to all enemies for 3s, heals by 35% of damage dealt
(900 area of effect)
(45s cooldown)

Burning Blade (Damage Spell)
400-1600 damage and 2s stun to 1 enemy
(8-22% chance to proc on attack with 50% efficiency)
(affects Heroes/Special Unit only)
(45s cooldown)

Dark Deconstruction (Passive Skill)
raises 3-5 dead units on cast of any ability
(900 area of effect)

Titanes Spell Block (Blocks targeted spells)
(25/22/19/17/15/13/12...1 cooldown)
(levels up every 5 hero levels)`,i:134},HTyr:{k:"hero",n:"Titan-Forged Keeper",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs heroes

Role: Pusher

Can learn:
Holy Radiance (Passive Skill)
13-25% to 90-150 dmg and 90-150 heal
(450 area of effect)

Essence of Light (Passive Skill)
restores 40-100 HP per every cast of Holy spells
(by allies in range of 900)

Air Pressure (Passive Skill)
12-18% to 100 dmg and stun for 2s

Divine Nova (Damage Spell)
325-475 damage
(450-600 area of effect)
(45 second cooldown)`,i:135},Hamg:{k:"hero",n:"Archmage",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Nuker

Can learn:
Shockwave (Damage Spell)
225-375 damage in a line
(700-1000 wave distance)
(30 second cooldown)

Water Elemental (Summoning Spell)
summons 2 Elementals for 60-90s
(30-90 second cooldown)

Greater Hex (Disable Spell)
disables unit for 3-9s
(doesn't affect Special unit)
(23-29 second cooldown)

Great Blizzard (Damage Spell)
260-500 damage in 600 AoE
(80 second cooldown)`,i:136},Hant:{k:"hero",n:"Diamond King",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Azeroth Energy (Damage/Healing Spell)
150-300 dmg to enemies, 150-300 healing to allies
(450 area of effect)
(40 second cooldown)

Azerith Torrent (Damage/Healing Spell)
3 waves per second, 60-120 dmg and healing each
(lasts 20 sec, 500 area of effect)
(30 second cooldown)

Energy Overcharge (Support Spell)
+2-8 armor, +12-30% dmg to allies for 20 sec
(500 area of effect)
(50 second cooldown)

Gathering Power (Passive Skill)
4-7% max HP, +12-30% AS for 5 sec
(when casting any ability)`,i:137},Hapm:{k:"hero",n:"Grand King",d:`Hero Unit (Melee)
Strong Vs Heroes
Weak Vs All Units, Buildings

Role: Assassin

Can learn:
Thunder Clap (Damage Spell)
175-325 damage, 10-22% slow
(250-400 area of effect)
(30 second cooldown)

Critical Strike (Passive Skill)
27-45% to do 4x damage
(affects Heroes only)
(doesn't affect Special unit)

Masterful Parry (Self Spell)
blocks all attacks for 2 sec
(15-9 second cooldown)

Colossus Scream (Disable Spell)
6-18 armor penalty to target and stun 4-7 sec
(affects Heroes only)
(doesn't affect Special Unit)
(30 second cooldown)`,i:138},Harf:{k:"hero",n:"Lich King",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
Breath of Frost (Damage Spell)
225-375 damage in a line
(700-1000 wave distance)
(30 second cooldown)

Devotion Aura (Support Aura)
2-8 armor bonus

Ice Shell (Self Spell)
heals 8000-14000 HP over 10s
(300 second cooldown)

Sapphiron (Summoning Spell)
summons Dragon for 30-90s
(60-120 second cooldown)`,i:139},Hdgo:{k:"hero",n:"Goblin Robot",d:`Special Unit (Melee/Mechanical)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Electroshock (Damage Spell)
200-350 damage, 20-32% slow 6-12 sec, purges buffs
(350-500 area of effect)
(45 second cooldown)

Composite Armor (Passive Skill)
12-30% to block an attack

Overclocked (Self Spell)
60-120 dmg every 1s for 5s, 12-30% bonus AS
(60 second cooldown)

Cleaving Attack (Passive Skill)
10-16% area damage`,i:140},Hgam:{k:"hero",n:"Ancient Water Elemental",d:`Special Unit (Ranged)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Crushing Wave (Damage Spell)
325-475 damage in a line
(750-900 wave distance)
(45 second cooldown)

Eruption (Damage Spell)
250-400 damage, 3-9s stun
(300-600 area of effect)
(45 second cooldown)

Liquid Form (Passive Skill)
12-30% to evade an attack

Bouncing Water (Passive Skill)
attacks deal 100 magic dmg to 2-5 enemies`,i:103},Hhkl:{k:"hero",n:"Siege Fortress",d:`Special Unit (Ranged/Mechanical)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Burst Barrage (Self Spell)
+200% attack speed for 4-10 attacks
(attack kills a non-Hero unit)
(+200 magic dmg to Heroes)
(30 second cooldown)

Electroshock (Damage Spell)
200-350 dmg, 20-32% slow 6-12 sec, purges buffs
(350-500 area of effect)
(45 second cooldown)

Air Squadron (Summoning Spell)
1-4 Drones every 2 sec, 150-300 dmg on contact
(20% dmg in 250 AoE)
(heals 60-200 HP to allied mech unit on death)
(700 area of effect)
(20 sec duration, 90 second cooldown)

Flak Cannon (Passive Skill)
20-32% chance to attack 2 extra targets on attack
(rockets get the Burst Barrage effect)`,i:141},Hjai:{k:"hero",n:"Last Guardian",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Hybrid (Nuker/Disabler)

Can learn:
Magic Surge (Damage Spell)
225-375 damage in a line
(700-1000 wave distance)
(30 second cooldown)

Mass Hex (Disable Spell)
hexes enemies in 400 AoE for 4-10s
(has half duration on Heroes)
(doesn't affect Special unit)
(45 second cooldown)

Dancing Flames (Passive Skill)
40-100 dmg every 1s

Magic Nova (Damage Spell)
200-350 damage in an area
(30 second cooldown)`,i:142},Hkal:{k:"hero",n:"Adventurer",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Headshot (Passive Skill)
20-50% for 400-800 bonus dmg and 1 sec stun
(0.1 sec stun on Heroes)

Blinding Shot (Disable Spell)
-15-30% AS and dmg, burns 15-30 MP/sec
(affects Hero units only, half duration on SU)
(30 second cooldown)

Shooting Aura (Support Aura)
+8-20% dmg, +4-10% AS to ranged allies
(650 area of effect)

Rapid Fire (Self Spell)
+40-100% attack speed for 10 sec
(60 second cooldown)`,i:143},Hlgr:{k:"hero",n:"Dark Knight",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
War Stomp (Damage Spell)
175-325 damage, 2.5-4s stun
(250-400 area of effect)

Battle Cry (Support Spell)
12-30% damage bonus
(400-700 area of effect)
(affects organic units only)

Devotion Aura (Support Aura)
2-8 armor bonus

Heavy Shield (Passive Skill)
16-28% to block an attack`,i:119},Hmgd:{k:"hero",n:"Shadow Dancer",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Whirlwind (Passive Skill)
10% to retaliate 80-140 damage

Smoke Bomb (Disable Spell)
-50% MS, 22-34% miss chance
(doesn't affect Special unit)
(45 second cooldown)

Evasion (Passive Skill)
10-40% to evade an attack

Shadow Dance (Self Spell)
illusion for 10-22s
(illusion deal 25% damage)
(illusion takes 1x damage)
(25-37 second cooldown)`,i:144},Hmkg:{k:"hero",n:"Mountain King",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
Storm Bolt (Damage Spell)
175-325 damage in a line, 1.5-4 sec stun
(45 second cooldown)

Mountain Protection (Self Spell)
+10-16 armor, +6-24 HP/sec for 15 sec
(45 second cooldown)

Retaliation (Passive Skill)
12-30% to stun for 0.75-2 sec, deal 110-170 dmg
(has half duration on Heroes)
(when taking damage)

Avatar (Self Spell)
40% spell resistance, +4-10 armor, +4-20 HP/sec
improves Storm Bolt, Mountain Protection, Retaliation
(lasts 30s, has 90s cooldown)`,i:102},Hpal:{k:"hero",n:"Holy Paladin",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
War Stomp (Damage Spell)
175-325 damage, 2.5-4s stun
(250-400 area of effect)
(30 second cooldown)

Holy Light (Healing Spell)
200-500 HP to 3 units
(25 second cooldown)

Divine Shield (Self Spell)
6-12 sec near invulnerability
(35 second cooldown)

Resurrection (Summoning Spell)
revives 4-10 dead units
(60-120 second cooldown)`,i:145},InAu:{k:"aura",n:"Inspiration Aura",d:`+20% unit damage
(1500 range)

Base Defence Aura`,i:16},N01I:{k:"hero",n:"Ogre Giant",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Ground Slam (Damage Spell)
250-400 damage, 3-9s stun
(300-600 area of effect)
(45 second cooldown)

Bloodlust (Self Spell)
12-30% attack rate bonus
(60 second cooldown)

Pulverize (Passive Skill)
15-27% for 140-260 area damage

Beast's Strength (Passive Skill)
35% chance to blocks 20-50 damage`,i:146},N04N:{k:"hero",n:"Deep Sea Horror",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs heroes

Role: Pusher

Deep Call (Summoning Spell)
summons 2-8 Crabs, Hydras, Gybka's
(90 second cooldown)

Greater Eruption (Damage Spell)
250-400 damage, 3-9s stun
(45 second cooldown)

Water Spit (Damage Spell)
325-475 damage
(450-600 area of effect)
(45 second cooldown)

Ancient Vitality (Passive Skill)
12-30% chance to block attack`,i:147},N04Z:{k:"hero",n:"Ogre Giant",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Ground Slam (Damage Spell)
250-400 damage, 3-9s stun
(300-600 area of effect)
(45 second cooldown)

Bloodlust (Self Spell)
12-30% attack rate bonus
(60 second cooldown)

Pulverize (Passive Skill)
15-27% for 140-260 area damage

Beast's Strength (Passive Skill)
35% chance to blocks 20-50 damage`,i:123},N053:{k:"hero",n:"Alchemist",d:`Hero Unit (Range)
Strong Vs All Units
Weak Vs Buildings

Role: Support

Can learn:
Healing Potion (Healing Spell)
500-800 HP to 3-9 units
(30 second cooldown)

Overload (Support Spell)
10-22% attack rate bonus
(affects mechanical units only)
(60 second cooldown)

Fire Grenade (Damage Spell)
Deals 175-325 dmg in 225-325 AoE
(30 second cooldown)

Transmutation (Economy Boost)
turns 1 enemy unit into 75-225 gold
(30 second cooldown)`,i:148},N05K:{k:"hero",n:"The Darkwing General",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Tank

Can learn:
Vampire Skin (Passive Skill)
8-20% to block an attack

Pulverize (Passive Skill)
15-27% for 120-240 area damage

Blood Shield (Self Spell)
2-14 bonus armor
(15 second cooldown)

Howling Ghosts (Damage Spell)
8 ghosts for 15-30 seconds
(80 second cooldown)

Stoneborn Fury (Damage Spell)
250 damage in a line`,i:149},N05L:{k:"hero",n:"The Accuser",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Nuker

Can learn:
Blood Shockwave (Damage Spell)
225-375 damage in a line
(700-1000 wave distance)
(30 second cooldown)

Dark Wraith (Summoning Spell)
summons 2 Wraiths for 60-90s
(30-90 second cooldown)

Paralysis Aura (Disable Aura)
22-40% move speed reduction
(affects organic units only)
(doesn't affect Special unit)

Fire Shower (Damage Spell)
260-500 damage in 600 AoE
(80 second cooldown)`,i:150},N05M:{k:"hero",n:"The First Blooded",d:`Special Unit (Ranged)
Strong Vs All Units
Weak Vs heroes

Role: Pusher

Can learn:
Anima Explosion (Orb Effect)
110-180 damage on unit kill
(300 area of effect)
(500 damage on Hero kill in 500 AoE)

Blood Strike (Passive Skill)
18-24% to deal 2x damage

Soul Drain (Damage Spell)
steals 6-12% max HP of target
(affects enemy Heroes/Special Unit only)
(60 second cooldown)

Remornia (Unique Spell)
has own unique abilities
(restores 1 MP per hit on Hero and per kill)
(+1 MP/sec during Blood Throne)`,i:151},N05N:{k:"hero",n:"The Fallen Prince",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
War Stomp (Damage Spell)
175-325 damage, 2.5-4s stun
(250-400 area of effect)
(30 second cooldown)

Anima Siphon (Orb Effect)
22-44% lifesteal

Overpower (Self Spell)
10-70% attack rate bonus
(60 second cooldown)

Blood Lightning (Orb Effect)
15-27% for 200-350 damage, 4-10 units

Vorpalia Blade (Disable Spell)
deals 1500 damage, -20% speed for 30 seconds`,i:152},N067:{k:"hero",n:"Agent ZORF",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Assassin

Can learn:
Dark Eruption (Damage Spell)
Deals 250-350 damage
(200-300 area of effect)
(30 second cooldown)

Cursed Roots (Damage Spell)
100 damage/sec, 4-10s stun
(affects Heroes only)
(20 second cooldown)

Aura of Thirst (Disable Aura)
1-7 MP/sec reduction
(affects organic units only)
(doesn't affect Special unit)

Finger Of Death (Damage Spell)
1000-7000 damage
(affects Heroes only)
(90 second cooldown)`,i:153},N0KJ:{k:"hero",n:"Kil'jaeden the Deceiver",d:`Special Unit (Ranged)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Armageddon (Damage Spell)
250-500 damage
(700 area of effect)
(45 second cooldown)

Soul Destruction (Disable Spell)
disarms enemies, 10-30 dmg/s for 6-8s
silences enemy Heroes
(700 area of effect)
(has half duration on Heroes)
(doesn't affect Special unit)
(28-34 second cooldown)

Chaos Rift (Summoning Spell)
summons a Fel reinforcement wave every 15s
(60-90 second cooldown)

Fel Corruption (Self Spell)
-6 to -14 armor on attack
(2x fel missiles, 150 dmg each, every 2s)
(10s buff, 30s cooldown)`,i:154},Nalc:{k:"hero",n:"Alchemist",d:`Hero Unit (Range)
Strong Vs All Units
Weak Vs Buildings

Role: Support

Can learn:
Healing Potion (Healing Spell)
500-800 HP to 3-9 units
(30 second cooldown)

Overload (Support Spell)
10-22% attack rate bonus
(affects mechanical units only)
(60 second cooldown)

Fire Grenade (Damage Spell)
Deals 175-325 dmg in 225-325 AoE
(30 second cooldown)

Transmutation (Economy Boost)
turns 1 enemy unit into 75-225 gold
(30 second cooldown)`,i:155},Nbbc:{k:"hero",n:"Blademaster",d:`Hero Unit (Melee)
Strong Vs Heroes
Weak Vs All Units, Buildings

Role: Assassin

Can learn:
Searing Blade (Disable mini Aura)
6-12 armor reduction
(affects Heroes only)
(doesn't affect Special unit)

Blood Frenzy (Self Spell)
30-100% attack rate bonus
(lasts 15s)
(60 second cooldown)

Defiled Reaction (Self Spell)
100% chance to block an attack 6-12s
(24-30 second cooldown)

Crippling Wound (Orb Effect)
20-50% to reduce speed by 50%
(affects organic Heroes only)
(doesn't affect Special unit)`,i:156},Nbrn:{k:"hero",n:"Dark Ranger",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Disabler

Can learn:
Silence (Disable Spell)
silences for 26-50s
(200-350 area of effect)
(36-60 second cooldown)

Curse of the Banshee (Orb Effect)
10-70% to spawn Abomination on kill
(affects organic units only)
(40 second life)

Stunning Arrow (Disable Spell)
200-500 damage, 3-6 second stun
(affects Heroes only)
(30 second cooldown)

Banshee Queen (Damage Spell)
10-70% bonus AS, 20-80 dmg every 0.2s
(lasts 10s)
(60 second cooldown)`,i:157},Nbst:{k:"hero",n:"Beastmaster",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Deafening Roar (Damage Spell)
175-325 damage, 10-22% slow
(250-400 area of effect)
(30 second cooldown)

Ogre's Strength (Passive Skill)
35% to block 10-40 damage

Taunt (Disable Spell)
8 sec taunt and +4-16 armor
(600 area of effect)
(45 second cooldown)

Animal Companion (Summoning Spell)
summon 2-5 random beast for 30-90s
(60-120 second cooldown)`,i:158},Nfir:{k:"hero",n:"Firelord",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Nuker

Can learn:
Fireblast (Damage Spell)
175-325 damage, 2.5-4s stun
(30 second cooldown)

Living Bomb (Orb Effect)
30-90 damage on unit kill
(150-300 area of effect)
(affects organic units only)

Lava Spawn  (Summoning Spell)
Summons 2 Lava Spawns for 30-60 seconds
(60-90 second cooldown)

Infernal Rain (Damage Spell)
300-650 damage in 3-5 waves
(400-700 area of effect)
(60 second cooldown)`,i:159},Nman:{k:"hero",n:"Legion's Champion",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Ground Slam (Damage Spell)
250-400 damage, 3-9s stun
(300-600 area of effect)
(45 second cooldown)

Cleaving Attack (Passive Skill)
10-16% area damage

Corruption Aura (Disable Aura)
4-10 armor reduction

Rain of Chaos (Summoning Spell)
summons 3 Infernals for 60-90s
(120 second cooldown)`,i:160},Nngs:{k:"hero",n:"Sea Witch",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Nuker

Can learn:
Forked Lightning (Damage Spell)
225-375 damage to 6-12 targets
(30 second cooldown)

Frost Arrows (Orb Effect)
9-15% attack, move slow
(affects organic units only)

Water Elemental (Summoning Spell)
summons 2 Elementals for 60-90s
(30-90 second cooldown)

Tornado (Damage Spell)
30 dmg/s, 50% slow for 10-22s
(100-112 second cooldown)`,i:161},Npld:{k:"hero",n:"Chaos Rider",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Hybrid (Fighter/Tank)

Can learn:
Intimidation (Disable Spell)
10-30% slow for 15s

Pulverize (Passive Skill)
15-27% for 150-250 area damage

Heavy Bash (Passive Skill)
18-30% for 1.6-2s stun

Heavy Shield (Passive Skill)
18-30% to block an attack`,i:162},Nplh:{k:"hero",n:"Pit Lord",d:`Hero Unit (Melee)
Strong Vs All Units
Weak Vs Buildings

Role: Fighter

Can learn:
Cleaving Attack (Passive Skill)
10-28% area damage

Cruel Master (Self Spell)
kills ally to gain 10-40% dmg for 20 sec
(affects non-Hero units only)
(also heals equal to 100% of target HP)
(60 second cooldown)

Legion's Fury (Support Spell)
22-40% bonus AS in 500 AoE for 10s
(but also deals 15 HP/sec)
(affects organic units only)
(60 second cooldown)

Inferno (Summoning Spell)
summons Infernal for 30-90s
(60-120 second cooldown)`,i:162},Nrob:{k:"hero",n:"Goblin Basher",d:`Hero Unit (Melee/Mechanical)
Strong Vs All Units
Weak Vs Buildings

Role: Hybrid (Tank/Fighter)

Can learn:
Electroshock (Damage Spell)
125-275 damage, 20-32% slow
(250-400 area of effect)
(30 second cooldown)

Pulverize (Passive Skill)
15-27% for 120-240 area damage

STRAPON ArmorKit (Passive Skill)
8-20% to block an attack

Emergency Repairs (Self Spell)
restores 400-1000 HP over 10s
(45 second cooldown)`,i:163},Nsjs:{k:"hero",n:"Ogre Giant",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Ground Slam (Damage Spell)
250-400 damage, 3-9s stun
(300-600 area of effect)
(45 second cooldown)

Bloodlust (Self Spell)
12-30% attack rate bonus
(60 second cooldown)

Pulverize (Passive Skill)
15-27% for 140-260 area damage

Beast's Strength (Passive Skill)
50% chance to blocks 20-50 damage`,i:146},Ntin:{k:"hero",n:"Tinker",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Demolisher

Can learn:
ROCKit Rain (Damage Spell)
225-375 damage
(300-450 area of effect)
(30 second cooldown)

Sentry Gun (Summoning Spell)
summons 3 immobile unit
(30 second cooldown)

Demolition Aura (Disable Aura)
1-7 mechanical armor reduction

Goblin Mine (Damage Spell)
250-550 damage in an area 5s stun
(300-600 area of effect)
(does not affect Special unit)
(80 second cooldown)`,i:164},O02X:{k:"hero",n:"Snake Charmer",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Disabler

Can learn:
Fire Grenade (Damage Spell)
Deals 175-325 dmg in 225-325 AoE
(30 second cooldown)

Dreaming Potion (Disable Spell)
disables for 8-20s
(affects organic Heroes only)
(doesn't affect Special unit)
(33-45 second cooldown)

Frost Missile (Orb Effect)
9-15% attack, move slow
(affects organic units only)

King Cobra (Summoning Spell)
Summons a Grand Serpent for 30-60 sec
(60-90 second cooldown)`,i:165},O02Y:{k:"hero",n:"Sea Giant Imperator",d:`Special Unit (Melee)
Strong Vs All Units
Weak Vs Heroes

Role: Pusher

Can learn:
Crushing Wave (Damage Spell)
325-475 damage in a line
(750-900 wave distance)
(45 second cooldown)

Water Smash (Passive Skill)
8-20% for 120-240 area damage
(When taking any damage)
(3 second cooldown)

Evasion (Passive Skill)
12-30% to evade an attack

Great Eruption (Damage Spell)
250-400 damage, 3-9s stun
(45 second cooldown)`,i:98},O037:{k:"hero",n:"Freedom Fighter",d:`Hero Unit (Melee)
Strong Vs Heroes
Weak Vs Buildings

Role: Assassin

Can learn:
Fan of Knives (Orb Effect)
15-27% for 150 area damage
(350 area of effect)

Regeneration (Self Spell)
500-2000 HP over 10s, 10-22 bonus HP/s for 15-33s
(45 second cooldown)

Critical Strike (Passive Skill)
27-45% to do 4x damage
(affects Heroes only)
(doesn't affect Special unit)

Fan of Knives (Damage Spell)
225-375 damage
(350-500 area of effect)
(30 second cooldown)`,i:166},O038:{k:"hero",n:"Caravan Leader",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Support

Can learn:
Rejuvenation (Healing Spell)
500-800 HP to 3-9 unit over 5s
(affects organic units only)
(30 second cooldown)

Devotion Aura (Support Aura)
2-8 bonus armor

Blood and Plunder (Support Spell)
gives friendly units in 900 AoE random items
(40 second cooldown)

Resurrection (Summoning Spell)
revives 4-10 dead units
(60-120 second cooldown)`,i:167},O039:{k:"hero",n:"Lord of Beasts",d:`Special Unit (Range)
Strong Vs All Units
Weak Vs heroes

Role: Pusher

Can learn:
Great Stomp (Disable Spell)
3-9 sec stun in 900 AoE
(65 second cooldown)

Pulverize (Passive Skill)
15-27% for 140-260 area damage

Loa's Wrath (Passive Skill)
18-24% to deal 2x damage

Shattering Claws (Orb Effect)
6-14 armor penalty to target`,i:168},O03D:{k:"hero",n:"The Hallowed",d:`Hero Unit (Ranged)
Strong Vs All Units
Weak Vs Buildings

Role: Hybrid (Summoner/Disabler)

Can learn:
A Small Contract (Summoning Spell)
Summons 2 Hellhounds for 12-18 seconds
(45 second cooldown)

Dark Portal (Summoning Spell)
Summons a random Void every 5s. Lasts 30-60s
(60-90 second cooldown)

Void Grip Aura (Disable Aura)
9-15% attack, move slow
(doesn't affect Special unit)

Siphoning Life (Damage Spell)
drains 1000-7000 HP over 8 seconds
(affects Heroes only)
(90 second cooldown)`,i:169}};var co=48;var uo=24;var go={A190:["HM0a","HM0f","HM0g","HM0h"],A191:["H02G","H02H","H02I","H02J","O04U"],A192:["U00A","U00B","U00C","U00E","U00H"],A193:["Em1s","HM08","HM09","HM0j"],A194:["O02X","O037","O038","O039","O03D","O040"],A195:["HM0b","HM0c","HM0k","HM0l"],A196:["HTyr","Hamg","Hapm","Hpal"],A197:["Nbst","Nsjs","Ogrh","Othr"],A198:["Hant","Hhkl","Hkal","Hmkg"],A199:["Efur","Ekee","Emoo","Ewrd"],A19A:["O04C","Ocb2","Ogld","Osam","Otch"],A19B:["Eill","Etyr","Ewar","H028"],A19C:["HGXZ","Hdgo","Nalc","Nrob","Ntin"],A19D:["E007","Obla","Odrt","Oshd"],A19E:["Nfir","Nplh","Ucrl","Uwar"],A19F:["N0KJ","Nbbc","Nman","O04O","Ofar","Opgh"],A19G:["HM05","Nbrn","Udea","Udth","Uktl","Ulic"],A19H:["E00P","Edem","Eevi","HM0m","Nngs"],A19J:["O045","O046","O047","O048","O049"],A19I:["O041","O042","O043","O044"],A19K:["E00J","E00K","E00M","E00O","N04N"],A19L:["N05K","N05L","N05M","N05N"]};var po={A190:{castle1:"x008",castle2:"o04Q",castle3:"x009",barrack1:"x029",barrack2:"x02a",barrack3:"x02b",barrack4:"x02c"},A191:{castle1:"x002",castle2:"o04R",castle3:"x003",barrack1:"x02q",barrack2:"x02r",barrack3:"x02s",barrack4:"x02t"},A192:{castle1:"o02F",castle2:"o02G",castle3:"o02H",barrack1:"o02P",barrack2:"o02Q",barrack3:"o02R",barrack4:"o02S"},A193:{castle1:"o02C",castle2:"o04P",castle3:"x00q",barrack1:"x02x",barrack2:"x02y",barrack3:"x02z",barrack4:"x02{"},A194:{castle1:"h01Z",castle2:"h01K",castle3:"h01L",barrack1:"h01N",barrack2:"h01O",barrack3:"h01P",barrack4:"h01Q"},A195:{castle1:"u99T",castle2:"n01V",castle3:"n01W",barrack1:"h01X",barrack2:"h01Y",barrack3:"h020",barrack4:"h021"},A196:{castle1:"o002",castle2:"o003",castle3:"o004",barrack1:"h001",barrack2:"h00D",barrack3:"h00C",barrack4:"h010"},A197:{castle1:"o00B",castle2:"o00C",castle3:"o00D",barrack1:"h004",barrack2:"h00E",barrack3:"h00H",barrack4:"h013"},A198:{castle1:"o005",castle2:"o006",castle3:"o000",barrack1:"h003",barrack2:"h00F",barrack3:"h00G",barrack4:"h011"},A199:{castle1:"e001",castle2:"e002",castle3:"e000",barrack1:"h00A",barrack2:"h00V",barrack3:"h00U",barrack4:"h019"},A19A:{castle1:"o00A",castle2:"o00I",castle3:"o00H",barrack1:"h005",barrack2:"h00I",barrack3:"h00L",barrack4:"h014"},A19B:{castle1:"o00W",castle2:"o00X",castle3:"o00V",barrack1:"h00B",barrack2:"h00Z",barrack3:"h00Y",barrack4:"h01B"},A19C:{castle1:"o007",castle2:"o008",castle3:"o009",barrack1:"h002",barrack2:"h00J",barrack3:"h00K",barrack4:"h012"},A19D:{castle1:"o00E",castle2:"o00F",castle3:"o00J",barrack1:"h000",barrack2:"h00M",barrack3:"h00N",barrack4:"h015"},A19E:{castle1:"o00N",castle2:"o00O",castle3:"o00P",barrack1:"h007",barrack2:"h00P",barrack3:"h00O",barrack4:"h016"},A19F:{castle1:"o00Q",castle2:"o00G",castle3:"o00R",barrack1:"h008",barrack2:"h00T",barrack3:"h00S",barrack4:"h018"},A19G:{castle1:"o00K",castle2:"o00L",castle3:"o00M",barrack1:"h006",barrack2:"h00Q",barrack3:"h00R",barrack4:"h017"},A19H:{castle1:"o00T",castle2:"o00U",castle3:"o00S",barrack1:"h009",barrack2:"h00W",barrack3:"h00X",barrack4:"h01A"},A19J:{castle1:"o05B",castle2:"o05C",castle3:"o05D",barrack1:"o057",barrack2:"o058",barrack3:"o059",barrack4:"o05A"},A19I:{castle1:"n02Y",castle2:"n02Z",castle3:"n030",barrack1:"n02S",barrack2:"n02T",barrack3:"n02U",barrack4:"n02V"},A19K:{castle1:"e00E",castle2:"e00F",castle3:"e00G",barrack1:"h02N",barrack2:"h02U",barrack3:"h02V",barrack4:"h02W"},A19L:{castle1:"n054",castle2:"n055",castle3:"n056",barrack1:"n05E",barrack2:"n05F",barrack3:"n05G",barrack4:"n05H"}};var mo=[{id:"legacy0",map:"SurvivalChaosReforgedRank_1.59.w3x",sha256:"97af2ae1fde672844fc87ed22e1b8b26afbca068c8ce7d5e99a57f2677c79daf",races:{A190:{auraPickId:"AM0|",raceInfoId:"AM0{",hero1:"HM0a",hero2:"HM0g",hero3:"HM0f",hero4:"HM0h",castle1:"x008",castle2:"o04Q",castle3:"x009",barrack1:"x025",barrack2:"x026",barrack3:"x027",barrack4:"x028",tower:"x029",bonusBuilding:"x02a",t1Melee:"n00O",t1Range:"x01v",t1Mage:"x01w",t2Siege:"x01p",t3Air:"n00Q",t4Art:"x01x",meleeUp:"RM0d",rangeUp:"RM0e",magicUp:"RM0h",armorUp:"RM0f",stenkaUp:"RM0g","research[0]":"R031","research[1]":"RM1q","research[2]":"RM1p","research[3]":"RM1x","research[4]":"RM1s","research[5]":"RM1{","research[6]":"RM22","research[7]":"RM1z","research[8]":"RM1r","bonus[0]":"n02N","bonus[1]":"n00I","bonus[2]":"n00J","bonus[3]":"n00E","bonus[4]":"h01C","bonus[5]":"n00G","bonus[6]":"n00H","bonus[7]":"h02E","bonus[8]":"n00K","bonus[9]":"h02F","bonus[10]":"n02M","bonus[11]":"nef0"},A191:{auraPickId:"AM0a",raceInfoId:"AM09",hero1:"H02G",hero2:"H02H",hero3:"H02I",hero4:"H02J",castle1:"x002",castle2:"o04R",castle3:"x003",barrack1:"x02m",barrack2:"x02n",barrack3:"x02o",barrack4:"x02p",tower:"x02b",bonusBuilding:"x02q",t1Melee:"x00t",t1Range:"x00v",t1Mage:"x00w",t2Siege:"x00u",t3Air:"x02r",t4Art:"x02s",meleeUp:"RM01",rangeUp:"RM02",magicUp:"RM06",armorUp:"RM03",stenkaUp:"RM04","research[0]":"RM1d","research[1]":"RM0c","research[2]":"RM23","research[3]":"RM25","research[4]":"RM24","research[5]":"RM1c","research[6]":"RM1i","research[7]":"RM26","research[8]":"R020","bonus[0]":"o04X","bonus[1]":"n02P","bonus[2]":"h02R","bonus[3]":"h02X","bonus[4]":"n00C","bonus[5]":"n00D","bonus[6]":"n00A","bonus[7]":"n00B","bonus[8]":"n02L","bonus[9]":"h02Y","bonus[10]":"h02Z","bonus[11]":"nef0"},A192:{auraPickId:"A0V5",raceInfoId:"A0V4",hero1:"U00A",hero2:"U00B",hero3:"U00C",hero4:"U00E",castle1:"o02F",castle2:"o02G",castle3:"o02H",barrack1:"o02P",barrack2:"o02Q",barrack3:"o02R",barrack4:"o02S",tower:"o02O",bonusBuilding:"n00T",t1Melee:"o02I",t1Range:"o02J",t1Mage:"o02K",t2Siege:"o02L",t3Air:"o02M",t4Art:"o02N",meleeUp:"R04Z",rangeUp:"R054",magicUp:"R05E",armorUp:"R057",stenkaUp:"R059","research[0]":"R05F","research[1]":"R05G","research[2]":"R05H","research[3]":"R05I","research[4]":"R05J","research[5]":"RM0v","research[6]":"R05L","research[7]":"RM0u","research[8]":"","bonus[0]":"n016","bonus[1]":"n02C","bonus[2]":"n00Y","bonus[3]":"n00Z","bonus[4]":"n014","bonus[5]":"n011","bonus[6]":"n013","bonus[7]":"n02B","bonus[8]":"n02G","bonus[9]":"x00|","bonus[10]":"n02F","bonus[11]":"nef0"},A193:{auraPickId:"AM2t",raceInfoId:"x00n",hero1:"HM09",hero2:"HM08",hero3:"Em1s",hero4:"HM0j",castle1:"o02C",castle2:"o04P",castle3:"x00m",barrack1:"x02t",barrack2:"x02u",barrack3:"x02v",barrack4:"x02w",tower:"x02y",bonusBuilding:"x02x",t1Melee:"nenf",t1Range:"nbrg",t1Mage:"nmed",t2Siege:"nano",t3Air:"x01{",t4Art:"x01|",meleeUp:"RM18",rangeUp:"RM1a",magicUp:"AM2s",armorUp:"RM19",stenkaUp:"RM1b","research[0]":"R055","research[1]":"RM1k","research[2]":"R05C","research[3]":"RM27","research[4]":"R058","research[5]":"R05A","research[6]":"RM1e","research[7]":"R056","research[8]":"R05B","bonus[0]":"h0RU","bonus[1]":"n991","bonus[2]":"n02E","bonus[3]":"h032","bonus[4]":"n02O","bonus[5]":"h033","bonus[6]":"h034","bonus[7]":"edab","bonus[8]":"h02B","bonus[9]":"nttt","bonus[10]":"h035","bonus[11]":"nef0"},A194:{auraPickId:"A107",raceInfoId:"A106",hero1:"O02X",hero2:"O037",hero3:"O038",hero4:"O039",castle1:"h01Z",castle2:"h01K",castle3:"h01L",barrack1:"h01N",barrack2:"h01O",barrack3:"h01P",barrack4:"h01Q",tower:"n01R",bonusBuilding:"h01M",t1Melee:"o03Y",t1Range:"o02Z",t1Mage:"o030",t2Siege:"o031",t3Air:"o032",t4Art:"o033",meleeUp:"R05P",rangeUp:"R05R",magicUp:"R05V",armorUp:"R05S",stenkaUp:"R05U","research[0]":"R05Y","research[1]":"R05Z","research[2]":"R061","research[3]":"R068","research[4]":"R069","research[5]":"R06A","research[6]":"R06B","research[7]":"R06C","research[8]":"R06D","bonus[0]":"h01W","bonus[1]":"n021","bonus[2]":"h01U","bonus[3]":"h01R","bonus[4]":"n01K","bonus[5]":"h02A","bonus[6]":"h01V","bonus[7]":"h01T","bonus[8]":"n01M","bonus[9]":"n01P","bonus[10]":"n01Q","bonus[11]":"nef0"},A195:{auraPickId:"AM2b",raceInfoId:"AM7x",hero1:"HM0b",hero2:"HM0l",hero3:"HM0c",hero4:"HM0k",castle1:"u99T",castle2:"n01V",castle3:"n01W",barrack1:"h01X",barrack2:"h01Y",barrack3:"h020",barrack4:"h021",tower:"o03C",bonusBuilding:"x030",t1Melee:"x031",t1Range:"x032",t1Mage:"x033",t2Siege:"x034",t3Air:"x038",t4Art:"x035",meleeUp:"RM0w",rangeUp:"RM0y",magicUp:"RM0{",armorUp:"RM0x",stenkaUp:"RM0z","research[0]":"RM28","research[1]":"RM2a","research[2]":"RM21","research[3]":"RM1!","research[4]":"R0AD","research[5]":"RM1~","research[6]":"RM2!","research[7]":"RM20","research[8]":"RM29","bonus[0]":"h036","bonus[1]":"h037","bonus[2]":"n018","bonus[3]":"o02V","bonus[4]":"h038","bonus[5]":"n00S","bonus[6]":"n00F","bonus[7]":"h039","bonus[8]":"h03A","bonus[9]":"h03B","bonus[10]":"u012","bonus[11]":"nef0"},A196:{auraPickId:"A06L",raceInfoId:"A0NY",hero1:"Hpal",hero2:"Hapm",hero3:"Hamg",hero4:"HTyr",castle1:"o002",castle2:"o003",castle3:"o004",barrack1:"h001",barrack2:"h00D",barrack3:"h00C",barrack4:"h010",tower:"o014",bonusBuilding:"o01M",t1Melee:"hfoo",t1Range:"ngna",t1Mage:"nemi",t2Siege:"hkni",t3Air:"hgry",t4Art:"hrtt",meleeUp:"Rhme",rangeUp:"Rhlh",magicUp:"Rhpt",armorUp:"Rhar",stenkaUp:"Rhac","research[0]":"R000","research[1]":"Rhde","research[2]":"R001","research[3]":"R002","research[4]":"R003","research[5]":"Rhan","research[6]":"Rhfl","research[7]":"R01Q","research[8]":"R04L","bonus[0]":"hvlt","bonus[1]":"hwtw","bonus[2]":"nmr7","bonus[3]":"ncb8","bonus[4]":"ncb9","bonus[5]":"hbar","bonus[6]":"h03L","bonus[7]":"hgtw","bonus[8]":"ncba","bonus[9]":"hars","bonus[10]":"o04T","bonus[11]":"nef0"},A197:{auraPickId:"A0AI",raceInfoId:"A0O1",hero1:"Nbst",hero2:"Ogrh",hero3:"Othr",hero4:"Nsjs",castle1:"o00B",castle2:"o00C",castle3:"o00D",barrack1:"h004",barrack2:"h00E",barrack3:"h00H",barrack4:"h013",tower:"o012",bonusBuilding:"o01P",t1Melee:"ogru",t1Range:"nass",t1Mage:"oshm",t2Siege:"orai",t3Air:"owyv",t4Art:"ncat",meleeUp:"Ropg",rangeUp:"Rora",magicUp:"R071",armorUp:"Roar",stenkaUp:"Rosp","research[0]":"R00F","research[1]":"Roen","research[2]":"Rovs","research[3]":"Rorb","research[4]":"R00G","research[5]":"Robf","research[6]":"R00H","research[7]":"R01T","research[8]":"R04N","bonus[0]":"ofrt","bonus[1]":"obar","bonus[2]":"ncb1","bonus[3]":"ncb3","bonus[4]":"n01D","bonus[5]":"ncb2","bonus[6]":"oalt","bonus[7]":"ncb0","bonus[8]":"obea","bonus[9]":"npgr","bonus[10]":"n024","bonus[11]":"nef0"},A198:{auraPickId:"A0AB",raceInfoId:"A0O0",hero1:"Hant",hero2:"Hmkg",hero3:"Hkal",hero4:"Hhkl",castle1:"o005",castle2:"o006",castle3:"o000",barrack1:"h003",barrack2:"h00F",barrack3:"h00G",barrack4:"h011",tower:"o015",bonusBuilding:"o01N",t1Melee:"hhes",t1Range:"hrif",t1Mage:"hcth",t2Siege:"hmtt",t3Air:"hgyr",t4Art:"hbew",meleeUp:"Rhrt",rangeUp:"Rhra",magicUp:"Rhcd",armorUp:"Rhpm",stenkaUp:"Rhse","research[0]":"R004","research[1]":"RGPW","research[2]":"R005","research[3]":"Rhgb","research[4]":"Rhfs","research[5]":"R006","research[6]":"R007","research[7]":"R01R","research[8]":"R03F","bonus[0]":"hbla","bonus[1]":"n01X","bonus[2]":"hctw","bonus[3]":"e00I","bonus[4]":"nmr3","bonus[5]":"nct2","bonus[6]":"harm","bonus[7]":"hgra","bonus[8]":"nmer","bonus[9]":"ndch","bonus[10]":"u022","bonus[11]":"nef0"},A199:{auraPickId:"A0AN",raceInfoId:"A0O7",hero1:"Ewrd",hero2:"Emoo",hero3:"Efur",hero4:"Ekee",castle1:"e001",castle2:"e002",castle3:"e000",barrack1:"h00A",barrack2:"h00V",barrack3:"h00U",barrack4:"h019",tower:"o019",bonusBuilding:"o01V",t1Melee:"edoc",t1Range:"earc",t1Mage:"edot",t2Siege:"esen",t3Air:"ehpr",t4Art:"nmpe",meleeUp:"Resm",rangeUp:"Resw",magicUp:"Redt",armorUp:"Rema",stenkaUp:"Renb","research[0]":"Reeb","research[1]":"Rehs","research[2]":"Remk","research[3]":"Reib","research[4]":"Remg","research[5]":"Reec","research[6]":"Rerh","research[7]":"R01Z","research[8]":"Rgfo","bonus[0]":"nmr6","bonus[1]":"eaow","bonus[2]":"eaom","bonus[3]":"n08T","bonus[4]":"eaoe","bonus[5]":"n04M","bonus[6]":"etrp","bonus[7]":"eden","bonus[8]":"edos","bonus[9]":"etol","bonus[10]":"edob","bonus[11]":"nef0"},A19A:{auraPickId:"A0AK",raceInfoId:"A0O3",hero1:"Otch",hero2:"Osam",hero3:"Ogld",hero4:"Ocb2",castle1:"o00A",castle2:"o00I",castle3:"o00H",barrack1:"h005",barrack2:"h00I",barrack3:"h00L",barrack4:"h014",tower:"o011",bonusBuilding:"o01R",t1Melee:"nban",t1Range:"ngnw",t1Mage:"ospw",t2Siege:"otau",t3Air:"ownr",t4Art:"eilw",meleeUp:"Rome",rangeUp:"Robs",magicUp:"Rowt",armorUp:"Rotr",stenkaUp:"Robk","research[0]":"R00P","research[1]":"R03Z","research[2]":"R00S","research[3]":"R00U","research[4]":"R00T","research[5]":"R00R","research[6]":"R00V","research[7]":"R01V","research[8]":"R04Q","bonus[0]":"nft1","bonus[1]":"o04B","bonus[2]":"ncbc","bonus[3]":"ncbd","bonus[4]":"nmr0","bonus[5]":"otto","bonus[6]":"nmr9","bonus[7]":"ostr","bonus[8]":"ogre","bonus[9]":"o02E","bonus[10]":"ofor","bonus[11]":"nef0"},A19B:{auraPickId:"A0AH",raceInfoId:"A0O9",hero1:"Eill",hero2:"Ewar",hero3:"H028",hero4:"Etyr",castle1:"o00W",castle2:"o00X",castle3:"o00V",barrack1:"h00B",barrack2:"h00Z",barrack3:"h00Y",barrack4:"h01B",tower:"o01B",bonusBuilding:"o01X",t1Melee:"nbel",t1Range:"eshd",t1Mage:"hsor",t2Siege:"hmpr",t3Air:"hdhw",t4Art:"ebal",meleeUp:"Resc",rangeUp:"Rers",magicUp:"Redc",armorUp:"Repm",stenkaUp:"Resi","research[0]":"R01J","research[1]":"R01K","research[2]":"R01L","research[3]":"R01M","research[4]":"R01N","research[5]":"R01O","research[6]":"R01P","research[7]":"R021","research[8]":"R04I","bonus[0]":"n02K","bonus[1]":"nfv2","bonus[2]":"nvr2","bonus[3]":"ncb4","bonus[4]":"nvr1","bonus[5]":"nfv4","bonus[6]":"n02J","bonus[7]":"nvr0","bonus[8]":"n026","bonus[9]":"ncb7","bonus[10]":"ncb6","bonus[11]":"nef0"},A19C:{auraPickId:"A0AF",raceInfoId:"A0NZ",hero1:"Nrob",hero2:"Nalc",hero3:"Ntin",hero4:"Hdgo",castle1:"o007",castle2:"o008",castle3:"o009",barrack1:"h002",barrack2:"h00J",barrack3:"h00K",barrack4:"h012",tower:"o013",bonusBuilding:"o01O",t1Melee:"nfrl",t1Range:"nitt",t1Mage:"nsra",t2Siege:"nwrg",t3Air:"nzep",t4Art:"nnmg",meleeUp:"Rhhb",rangeUp:"Rhst",magicUp:"Rhfc",armorUp:"Rhla",stenkaUp:"Rhri","research[0]":"R00A","research[1]":"R00B","research[2]":"R00C","research[3]":"R00D","research[4]":"R00E","research[5]":"R008","research[6]":"R009","research[7]":"R01S","research[8]":"R04K","bonus[0]":"h030","bonus[1]":"nmr4","bonus[2]":"hcas","bonus[3]":"hlum","bonus[4]":"nefm","bonus[5]":"ndh1","bonus[6]":"h02S","bonus[7]":"halt","bonus[8]":"ngwr","bonus[9]":"nmr5","bonus[10]":"ndh0","bonus[11]":"nef0"},A19D:{auraPickId:"A0AG",raceInfoId:"A0O2",hero1:"Obla",hero2:"Oshd",hero3:"Odrt",hero4:"E007",castle1:"o00E",castle2:"o00F",castle3:"o00J",barrack1:"h000",barrack2:"h00M",barrack3:"h00N",barrack4:"h015",tower:"o010",bonusBuilding:"o01Q",t1Melee:"ogrk",t1Range:"ohun",t1Mage:"odoc",t2Siege:"onzg",t3Air:"otbr",t4Art:"ocat",meleeUp:"Rolf",rangeUp:"Rows",magicUp:"Rowd",armorUp:"Rwdm",stenkaUp:"Ropm","research[0]":"R00I","research[1]":"R00J","research[2]":"R00K","research[3]":"R00L","research[4]":"R00M","research[5]":"R00N","research[6]":"R00O","research[7]":"R01U","research[8]":"R02L","bonus[0]":"oshy","bonus[1]":"npgf","bonus[2]":"ndrb","bonus[3]":"ocbw","bonus[4]":"ovln","bonus[5]":"h03C","bonus[6]":"nwc2","bonus[7]":"n01Y","bonus[8]":"ncbb","bonus[9]":"nwc1","bonus[10]":"otrb","bonus[11]":"nef0"},A19E:{auraPickId:"A0AL",raceInfoId:"A0O4",hero1:"Nplh",hero2:"Ucrl",hero3:"Nfir",hero4:"Uwar",castle1:"o00N",castle2:"o00O",castle3:"o00P",barrack1:"h007",barrack2:"h00P",barrack3:"h00O",barrack4:"h016",tower:"o017",bonusBuilding:"o01S",t1Melee:"n04Z",t1Range:"ndqn",t1Mage:"nerd",t2Siege:"nfel",t3Air:"ubsp",t4Art:"nina",meleeUp:"Rume",rangeUp:"Rubu",magicUp:"Ruba",armorUp:"Ruar",stenkaUp:"Ruex","research[0]":"Rucr","research[1]":"R00W","research[2]":"R00X","research[3]":"R00Y","research[4]":"R00Z","research[5]":"R010","research[6]":"R011","research[7]":"R01W","research[8]":"R04J","bonus[0]":"usap","bonus[1]":"ugrv","bonus[2]":"nmrf","bonus[3]":"bshi","bonus[4]":"h0BQ","bonus[5]":"nmra","bonus[6]":"u00R","bonus[7]":"ncnt","bonus[8]":"nmrb","bonus[9]":"uaod","bonus[10]":"nmrc","bonus[11]":"nef0"},A19F:{auraPickId:"A0AM",raceInfoId:"A0O6",hero1:"Opgh",hero2:"Nbbc",hero3:"Ofar",hero4:"Nman",castle1:"o00Q",castle2:"o00G",castle3:"o00R",barrack1:"h008",barrack2:"h00T",barrack3:"h00S",barrack4:"h018",tower:"o016",bonusBuilding:"o01U",t1Melee:"nchg",t1Range:"ngns",t1Mage:"nchw",t2Siege:"nchr",t3Air:"o03G",t4Art:"ninc",meleeUp:"Rusl",rangeUp:"Rura",magicUp:"Rupm",armorUp:"Rusm",stenkaUp:"Rugf","research[0]":"R018","research[1]":"R019","research[2]":"R01A","research[3]":"R01B","research[4]":"R01C","research[5]":"Rusp","research[6]":"R01D","research[7]":"R01Y","research[8]":"R02W","bonus[0]":"nef3","bonus[1]":"o04H","bonus[2]":"negm","bonus[3]":"nef4","bonus[4]":"nef5","bonus[5]":"nef6","bonus[6]":"nef2","bonus[7]":"unp1","bonus[8]":"ugol","bonus[9]":"unp2","bonus[10]":"ushp","bonus[11]":"nef0"},A19G:{auraPickId:"A0AO",raceInfoId:"A0O5",hero1:"Udea",hero2:"Nbrn",hero3:"Ulic",hero4:"Uktl",castle1:"o00K",castle2:"o00L",castle3:"o00M",barrack1:"h006",barrack2:"h00Q",barrack3:"h00R",barrack4:"h017",tower:"o018",bonusBuilding:"h03Y",t1Melee:"ugho",t1Range:"ucry",t1Mage:"unec",t2Siege:"uabo",t3Air:"ugar",t4Art:"umtw",meleeUp:"Ruwb",rangeUp:"Ruac",magicUp:"Rune",armorUp:"Rusf",stenkaUp:"Rufb","research[0]":"R012","research[1]":"Rupc","research[2]":"R014","research[3]":"R013","research[4]":"R015","research[5]":"R016","research[6]":"R017","research[7]":"R01X","research[8]":"R04H","bonus[0]":"h03J","bonus[1]":"h03K","bonus[2]":"h03D","bonus[3]":"h03M","bonus[4]":"h03N","bonus[5]":"h03O","bonus[6]":"h03P","bonus[7]":"h03R","bonus[8]":"h03S","bonus[9]":"h03E","bonus[10]":"h03U","bonus[11]":"nef0"},A19H:{auraPickId:"A0AJ",raceInfoId:"A0O8",hero1:"Edem",hero2:"Eevi",hero3:"Nngs",hero4:"HM0m",castle1:"o00T",castle2:"o00U",castle3:"o00S",barrack1:"h009",barrack2:"h00W",barrack3:"h00X",barrack4:"h01A",tower:"o01A",bonusBuilding:"o01W",t1Melee:"nmyr",t1Range:"nsnp",t1Mage:"nnsw",t2Siege:"nnrg",t3Air:"nwgs",t4Art:"nhyc",meleeUp:"Rnat",rangeUp:"Recb",magicUp:"Rnsw",armorUp:"Rnam",stenkaUp:"Reht","research[0]":"Repb","research[1]":"R01E","research[2]":"R01G","research[3]":"Reuv","research[4]":"Rews","research[5]":"R01F","research[6]":"R01H","research[7]":"R04W","research[8]":"R03Y","bonus[0]":"nshp","bonus[1]":"emow","bonus[2]":"nct1","bonus[3]":"etoa","bonus[4]":"nmrk","bonus[5]":"eate","bonus[6]":"nfv3","bonus[7]":"x00~","bonus[8]":"n041","bonus[9]":"nfv0","bonus[10]":"etoe","bonus[11]":"nef0"},A19J:{auraPickId:"A213",raceInfoId:"A210",hero1:"O045",hero2:"O046",hero3:"O047",hero4:"O048",castle1:"o05B",castle2:"o05C",castle3:"o05D",barrack1:"o057",barrack2:"o058",barrack3:"o059",barrack4:"o05A",tower:"o056",bonusBuilding:"o05E",t1Melee:"o050",t1Range:"o051",t1Mage:"o052",t2Siege:"o053",t3Air:"o054",t4Art:"o055",meleeUp:"R081",rangeUp:"R082",magicUp:"R085",armorUp:"R083",stenkaUp:"R084","research[0]":"R08F","research[1]":"R087","research[2]":"R088","research[3]":"R089","research[4]":"R08G","research[5]":"R08B","research[6]":"R08C","research[7]":"R08D","research[8]":"R08E","bonus[0]":"o05V","bonus[1]":"o05L","bonus[2]":"o05M","bonus[3]":"o05J","bonus[4]":"o05H","bonus[5]":"o05S","bonus[6]":"o05F","bonus[7]":"o05Q","bonus[8]":"o05O","bonus[9]":"o05U","bonus[10]":"o05Y","bonus[11]":"nef0"},A19I:{auraPickId:"A18A",raceInfoId:"A189",hero1:"O041",hero2:"O042",hero3:"O043",hero4:"O044",castle1:"n02Y",castle2:"n02Z",castle3:"n030",barrack1:"n02S",barrack2:"n02T",barrack3:"n02U",barrack4:"n02V",tower:"o03O",bonusBuilding:"n031",t1Melee:"o03I",t1Range:"o03J",t1Mage:"o03K",t2Siege:"o03L",t3Air:"o03M",t4Art:"o03N",meleeUp:"R07A",rangeUp:"R07B",magicUp:"R07E",armorUp:"R07C",stenkaUp:"R07D","research[0]":"R07G","research[1]":"R07H","research[2]":"R07I","research[3]":"R07J","research[4]":"R07K","research[5]":"R07L","research[6]":"R07M","research[7]":"R07N","research[8]":"R07O","bonus[0]":"n032","bonus[1]":"n033","bonus[2]":"n034","bonus[3]":"n035","bonus[4]":"n036","bonus[5]":"n037","bonus[6]":"n038","bonus[7]":"n039","bonus[8]":"n03A","bonus[9]":"n03B","bonus[10]":"n03C","bonus[11]":"nef0"},A19K:{auraPickId:"A18B",raceInfoId:"A187",hero1:"E00J",hero2:"E00K",hero3:"E00M",hero4:"E00O",castle1:"e00E",castle2:"e00F",castle3:"e00G",barrack1:"h02N",barrack2:"h02U",barrack3:"h02V",barrack4:"h02W",tower:"o04M",bonusBuilding:"o04N",t1Melee:"n01N",t1Range:"n04C",t1Mage:"n04D",t2Siege:"n04E",t3Air:"n04F",t4Art:"n04G",meleeUp:"R02H",rangeUp:"R06J",magicUp:"R078",armorUp:"R076",stenkaUp:"R077","research[0]":"R090","research[1]":"R079","research[2]":"R07F","research[3]":"R07P","research[4]":"R07R","research[5]":"R07Z","research[6]":"R08M","research[7]":"R07X","research[8]":"R080","bonus[0]":"o04W","bonus[1]":"e00Q","bonus[2]":"e00S","bonus[3]":"e00V","bonus[4]":"e00W","bonus[5]":"e00Y","bonus[6]":"e015","bonus[7]":"e010","bonus[8]":"e013","bonus[9]":"h03G","bonus[10]":"n04R","bonus[11]":"nef0"},A19L:{auraPickId:"A1DT",raceInfoId:"A1EW",hero1:"N05K",hero2:"N05N",hero3:"N05L",hero4:"N05M",castle1:"n054",castle2:"n055",castle3:"n056",barrack1:"n05E",barrack2:"n05F",barrack3:"n05G",barrack4:"n05H",tower:"n05D",bonusBuilding:"n05I",t1Melee:"n057",t1Range:"n058",t1Mage:"n05A",t2Siege:"n059",t3Air:"n05B",t4Art:"n05C",meleeUp:"R0AA",rangeUp:"R0AE",magicUp:"R0AH",armorUp:"R0AF",stenkaUp:"R0AG","research[0]":"R0AJ","research[1]":"R0AK","research[2]":"R0AL","research[3]":"R0AN","research[4]":"R0AM","research[5]":"R0AO","research[6]":"R0AP","research[7]":"R0AQ","research[8]":"R0AS","bonus[0]":"n065","bonus[1]":"n05J","bonus[2]":"n05Z","bonus[3]":"n05Q","bonus[4]":"n061","bonus[5]":"n05S","bonus[6]":"n05U","bonus[7]":"n05V","bonus[8]":"n05X","bonus[9]":"n064","bonus[10]":"n066","bonus[11]":"nef0"}},codes:{A04A:"A04A",A09T:"A09T",A0A8:"A0A8",A0A9:"A0A9",A0AC:"A0AC",A0AE:"A0AE",A0AQ:"A0AQ",A0AR:"A0AR",A0AT:"A0AT",A0AU:"A0AU",A0AW:"A0AW",A0AZ:"A0AZ",A0IE:"A0IE",A0JY:"A0JY",A0MJ:"A0MJ",A0MM:"A0MM",A0OB:"A0OB",A0OD:"A0OD",A0OL:"A0OL",A0PQ:"A0PQ",A0Q0:"A0Q0",A0R2:"A0R2",A0R6:"A0R6",A0V7:"A0V7",A0V9:"A0V9",A0VV:"A0VV",A0YX:"A0YX",A104:"A104",A18E:"A18E",A190:"A190",A191:"A191",A192:"A192",A193:"A193",A194:"A194",A195:"A195",A196:"A196",A197:"A197",A198:"A198",A199:"A199",A19A:"A19A",A19B:"A19B",A19C:"A19C",A19D:"A19D",A19E:"A19E",A19F:"A19F",A19G:"A19G",A19H:"A19H",A19I:"A19I",A19J:"A19J",A19K:"A19K",A19L:"A19L",A19P:"A19P",A19R:"A19R",A19T:"A19T",A1BW:"A1BW",A1C0:"A1C0",A1DW:"A1DW",A1DY:"A1DY",A211:"A211",A214:"A214",A215:"A215",A24O:"A24O",A24P:"A24P",A24R:"A24R",A24X:"A24X",A24Y:"A24Y",A299:"A299",A34G:"A34G",A350:"A350",A351:"A351",ACsm:"ACsm",AM2s:"AM2v",AM2t:"legacy0:AM2t",E007:"E007",E009:"E009",E00J:"E00J",E00K:"E00K",E00M:"E00M",E00O:"E00O",E00P:"E00P",E01B:"E01B",Edem:"Edem",Edmm:"Edmm",Eevi:"Eevi",Efur:"Efur",Eill:"Eill",Eilm:"Eilm",Ekee:"Ekee",Ekgg:"Ekgg",Em1s:"Em1s",Emfr:"Emfr",Emns:"Emns",Emoo:"Emoo",Etyr:"Etyr",Ewar:"Ewar",Ewrd:"Ewrd",H01D:"H01D",H01J:"H01J",H028:"H028",H02G:"H02G",H02H:"H02H",H02I:"H02I",H02J:"H02J",H02K:"H02K",HGXZ:"HGXZ",HM01:"HM01",HM02:"HM02",HM03:"HM03",HM04:"HM04",HM05:"HM05",HM06:"HM06",HM07:"HM07",HM08:"HM08",HM09:"HM09",HM0a:"HM0a",HM0b:"HM0b",HM0c:"HM0c",HM0d:"HM0d",HM0e:"HM0e",HM0f:"HM0f",HM0g:"HM0g",HM0h:"HM0h",HM0i:"HM0i",HM0j:"HM0j",HM0k:"HM0k",HM0l:"HM0l",HM0m:"HM0m",HSar:"HSar",HTyr:"HTyr",Hamg:"Hamg",Hant:"Hant",Hapm:"Hapm",Harf:"Harf",Hdgo:"Hdgo",Hgam:"Hgam",Hhkl:"Hhkl",Hjai:"Hjai",Hkal:"Hkal",Hlgr:"Hlgr",Hmgd:"Hmgd",Hmkg:"Hmkg",Hpal:"Hpal",InAu:"InAu",N01I:"N01I",N04N:"N04N",N04Z:"N04Z",N053:"N053",N05K:"N05K",N05L:"N05L",N05M:"N05M",N05N:"N05N",N067:"N067",N0KJ:"N0KJ",Nalc:"Nalc",Nbbc:"Nbbc",Nbrn:"Nbrn",Nbst:"Nbst",Nfir:"Nfir",Nman:"Nman",Nngs:"Nngs",Npld:"Npld",Nplh:"Nplh",Nrob:"Nrob",Nsjs:"Nsjs",Ntin:"Ntin",O02X:"O02X",O02Y:"O02Y",O037:"O037",O038:"O038",O039:"O039",O03D:"O03D",O040:"O040",O041:"O041",O042:"O042",O043:"O043",O044:"O044",O045:"O045",O046:"O046",O047:"O047",O048:"O048",O049:"O049",O04C:"O04C",O04O:"O04O",O04U:"O04U",O04Y:"O04Y",O04Z:"O04Z",O05N:"O05N",O060:"O060",Obla:"Obla",Ocb2:"Ocb2",Ocbh:"Ocbh",Odrt:"Odrt",Ofar:"Ofar",Ogld:"Ogld",Ogrh:"Ogrh",Opgh:"Opgh",Orex:"Orex",Orkn:"Orkn",Osam:"Osam",Oshd:"Oshd",Otch:"Otch",Othr:"Othr",R000:"R000",R001:"R001",R002:"R002",R003:"R003",R004:"R004",R005:"R005",R006:"R006",R007:"R007",R008:"R008",R009:"R009",R00A:"R00A",R00B:"R00B",R00C:"R00C",R00D:"R00D",R00E:"R00E",R00F:"R00F",R00G:"R00G",R00H:"R00H",R00I:"R00I",R00J:"R00J",R00K:"R00K",R00L:"R00L",R00M:"R00M",R00N:"R00N",R00O:"R00O",R00P:"R00P",R00Q:"R00Q",R00R:"R00R",R00S:"R00S",R00T:"R00T",R00U:"R00U",R00V:"R00V",R00W:"R00W",R00X:"R00X",R00Y:"R00Y",R00Z:"R00Z",R010:"R010",R011:"R011",R012:"R012",R013:"R013",R014:"R014",R015:"R015",R016:"R016",R017:"R017",R018:"R018",R019:"R019",R01A:"R01A",R01B:"R01B",R01C:"R01C",R01D:"R01D",R01E:"R01E",R01F:"R01F",R01G:"R01G",R01H:"R01H",R01I:"R01I",R01J:"R01J",R01K:"R01K",R01L:"R01L",R01M:"R01M",R01N:"R01N",R01O:"R01O",R01P:"R01P",R01Q:"R01Q",R01R:"R01R",R01S:"R01S",R01T:"R01T",R01U:"R01U",R01V:"R01V",R01W:"R01W",R01X:"R01X",R01Y:"R01Y",R01Z:"R01Z",R020:"R020",R021:"R021",R022:"R022",R023:"R023",R024:"R024",R025:"R025",R026:"R026",R027:"R027",R028:"R028",R029:"R029",R02A:"R02A",R02B:"R02B",R02C:"R02C",R02D:"R02D",R02E:"R02E",R02F:"R02F",R02H:"R02H",R02I:"R02I",R02J:"R02J",R02K:"R02K",R02L:"R02L",R02N:"R02N",R02O:"R02O",R02P:"R02P",R02Q:"R02Q",R02R:"R02R",R02S:"R02S",R02U:"R02U",R02V:"R02V",R02W:"R02W",R02X:"R02X",R02Z:"R02Z",R030:"R030",R031:"R031",R032:"R032",R033:"R033",R034:"R034",R036:"R036",R037:"R037",R038:"R038",R039:"R039",R03A:"R03A",R03B:"R03B",R03C:"R03C",R03D:"R03D",R03F:"R03F",R03G:"R03G",R03H:"R03H",R03I:"R03I",R03J:"R03J",R03K:"R03K",R03L:"R03L",R03M:"R03M",R03N:"R03N",R03O:"R03O",R03P:"R03P",R03Q:"R03Q",R03R:"R03R",R03S:"R03S",R03T:"R03T",R03U:"R03U",R03V:"R03V",R03W:"R03W",R03X:"R03X",R03Y:"R03Y",R03Z:"R03Z",R040:"R040",R041:"R041",R042:"R042",R043:"R043",R044:"R044",R045:"R045",R046:"R046",R047:"R047",R048:"R048",R049:"R049",R04A:"R04A",R04B:"R04B",R04C:"R04C",R04D:"R04D",R04E:"R04E",R04F:"R04F",R04G:"R04G",R04H:"R04H",R04I:"R04I",R04J:"R04J",R04K:"R04K",R04L:"R04L",R04M:"R04M",R04N:"R04N",R04O:"R04O",R04P:"R04P",R04Q:"R04Q",R04R:"R04R",R04S:"R04S",R04T:"R04T",R04U:"R04U",R04V:"R04V",R04W:"R04W",R04X:"R04X",R04Y:"R04Y",R04Z:"R04Z",R050:"R050",R051:"R051",R052:"R052",R053:"R053",R054:"R054",R055:"R055",R056:"R056",R057:"R057",R058:"R058",R059:"R059",R05A:"R05A",R05B:"R05B",R05C:"R05C",R05D:"R05D",R05E:"R05E",R05F:"R05F",R05G:"R05G",R05H:"R05H",R05I:"R05I",R05J:"R05J",R05L:"R05L",R05N:"R05N",R05O:"R05O",R05P:"R05P",R05Q:"legacy0:R05Q",R05R:"R05R",R05S:"R05S",R05T:"R05T",R05U:"R05U",R05V:"R05V",R05W:"R05W",R05X:"R05X",R05Y:"R05Y",R05Z:"R05Z",R060:"R060",R061:"R061",R062:"R062",R063:"R063",R064:"R064",R065:"R065",R066:"R066",R067:"R067",R068:"R068",R069:"R069",R06A:"R06A",R06B:"R06B",R06C:"R06C",R06D:"R06D",R06E:"R06E",R06F:"R06F",R06G:"R06G",R06H:"R06H",R06I:"R06I",R06J:"R06J",R06K:"R06K",R06L:"R06L",R06M:"R06M",R06N:"R06N",R06O:"R06O",R06P:"R06P",R06Q:"R06Q",R06R:"R06R",R06S:"R06S",R06T:"R06T",R06U:"R06U",R06V:"R06V",R06W:"R06W",R06X:"R06X",R06Y:"R06Y",R06Z:"R06Z",R070:"R070",R071:"R071",R072:"R072",R073:"R073",R074:"R074",R075:"R075",R076:"R076",R077:"R077",R078:"R078",R079:"R079",R07A:"R07A",R07B:"R07B",R07C:"R07C",R07D:"R07D",R07E:"R07E",R07F:"R07F",R07G:"R07G",R07H:"R07H",R07I:"R07I",R07J:"R07J",R07K:"R07K",R07L:"R07L",R07M:"R07M",R07N:"R07N",R07O:"R07O",R07P:"R07P",R07Q:"R07Q",R07R:"R07R",R07S:"R07S",R07T:"R07T",R07U:"R07U",R07V:"R07V",R07W:"R07W",R07X:"R07X",R07Y:"R07Y",R07Z:"R07Z",R080:"R080",R081:"R081",R082:"R082",R083:"R083",R084:"R084",R085:"R085",R087:"R087",R088:"R088",R089:"R089",R08A:"R08A",R08B:"R08B",R08C:"R08C",R08D:"R08D",R08E:"R08E",R08F:"R08F",R08G:"R08G",R08H:"R08H",R08I:"R08I",R08J:"R08J",R08K:"R08K",R08L:"R08L",R08M:"R08M",R08N:"R08N",R08O:"R08O",R08P:"R08P",R08Q:"R08Q",R08R:"R08R",R08S:"R08S",R08T:"R08T",R08U:"R08U",R08V:"R08V",R08W:"R08W",R08X:"R08X",R08Y:"R08Y",R08Z:"R08Z",R090:"R090",R092:"R092",R093:"R093",R094:"R094",R095:"R095",R096:"R096",R097:"R097",R098:"R098",R099:"R099",R09A:"R09A",R09B:"R09B",R09C:"R09C",R09D:"R09D",R09E:"R09E",R09F:"R09F",R09G:"R09G",R09H:"R09H",R09I:"R09I",R09K:"R09K",R09L:"R09L",R09M:"R09M",R09N:"R09N",R09O:"R09O",R09P:"R09P",R09Q:"R09Q",R09R:"R09R",R09S:"R09S",R09T:"R09T",R09U:"R09U",R09V:"R09V",R09W:"R09W",R09X:"R09X",R09Y:"R09Y",R09Z:"R09Z",R0A0:"R0A0",R0A1:"R0A1",R0A2:"R0A2",R0A3:"R0A3",R0A4:"R0A4",R0A5:"R0A5",R0A6:"R0A6",R0A7:"R0A7",R0A8:"R0A8",R0A9:"R0A9",R0AA:"R0AA",R0AB:"R0AB",R0AD:"R0AD",R0AE:"R0AE",R0AF:"R0AF",R0AG:"R0AG",R0AH:"R0AH",R0AI:"R0AI",R0AJ:"R0AJ",R0AK:"R0AK",R0AL:"R0AL",R0AM:"R0AM",R0AN:"R0AN",R0AO:"R0AO",R0AP:"R0AP",R0AQ:"R0AQ",R0AR:"R0AR",R0AS:"R0AS",R0AT:"R0AT",R0AU:"R0AU",R0AV:"R0AV",R0AW:"R0AW",R0AX:"R0AX",R0AY:"R0AY",R100:"R100",R139:"R139",R239:"R239",R339:"R339",RGPW:"RGPW",RM01:"RM01",RM02:"RM02",RM03:"RM03",RM04:"RM04",RM05:"RM05",RM06:"RM06",RM09:"RM09",RM0a:"RM0a",RM0b:"RM0b",RM0c:"RM0c",RM0d:"RM0d",RM0e:"RM0e",RM0f:"RM0f",RM0g:"RM0g",RM0h:"RM0h",RM0i:"RM0i",RM0j:"RM0j",RM0k:"RM0k",RM0l:"RM0l",RM0m:"RM0m",RM0n:"RM0n",RM0o:"RM0o",RM0p:"RM0p",RM0q:"RM0q",RM0r:"RM0r",RM0s:"RM0s",RM0t:"RM0t",RM0u:"RM0u",RM0v:"RM0v",RM0w:"RM0w",RM0x:"RM0x",RM0y:"RM0y",RM0z:"RM0z","RM0{":"RM0{","RM0|":"RM0|","RM0}":"RM0}","RM0~":"RM0~","RM1!":"RM1!",RM10:"RM10",RM11:"RM11",RM12:"RM12",RM13:"RM13",RM14:"RM14",RM15:"RM15",RM16:"RM16",RM17:"RM17",RM18:"RM1b",RM19:"RM1c",RM1a:"RM1d",RM1b:"RM1e",RM1c:"RM1f",RM1d:"RM1g",RM1e:"RM1h",RM1f:"legacy0:RM1f",RM1g:"legacy0:RM1g",RM1i:"RM1l",RM1j:"legacy0:RM1j",RM1k:"RM1n",RM1l:"legacy0:RM1l",RM1n:"RM1q",RM1o:"RM1a",RM1p:"RM1r",RM1q:"RM1s",RM1r:"RM1t",RM1s:"RM1u",RM1t:"RM1v",RM1u:"RM1w",RM1v:"RM1x",RM1w:"RM1y",RM1x:"RM1z",RM1y:"RM1{",RM1z:"RM1|","RM1{":"RM1}","RM1|":"RM1~","RM1~":"RM20","RM2!":"RM21",RM20:"RM22",RM21:"RM23",RM22:"RM24",RM23:"RM25",RM24:"RM26",RM25:"RM27",RM26:"RM28",RM27:"RM29",RM28:"RM2a",RM29:"RM2b",RM2a:"RM2c",Recb:"Recb",Redc:"Redc",Redt:"Redt",Reeb:"Reeb",Reec:"Reec",Rehs:"Rehs",Reht:"Reht",Reib:"Reib",Rema:"Rema",Remg:"Remg",Remk:"Remk",Renb:"Renb",Repb:"Repb",Repm:"Repm",Rerh:"Rerh",Rers:"Rers",Resc:"Resc",Resi:"Resi",Resm:"Resm",Resw:"Resw",Reuv:"Reuv",Rews:"Rews",Rgfo:"Rgfo",Rguv:"Rguv",Rhac:"Rhac",Rhan:"Rhan",Rhar:"Rhar",Rhcd:"Rhcd",Rhde:"Rhde",Rhfc:"Rhfc",Rhfl:"Rhfl",Rhfs:"Rhfs",Rhgb:"Rhgb",Rhhb:"Rhhb",Rhla:"Rhla",Rhlh:"Rhlh",Rhme:"Rhme",Rhpm:"Rhpm",Rhpt:"Rhpt",Rhra:"Rhra",Rhri:"Rhri",Rhrt:"Rhrt",Rhse:"Rhse",Rhss:"Rhss",Rhst:"Rhst",Rnam:"Rnam",Rnat:"Rnat",Rnen:"Rnen",Rnsb:"Rnsb",Rnsi:"Rnsi",Rnsw:"Rnsw",Roar:"Roar",Robf:"Robf",Robk:"Robk",Robs:"Robs",Roen:"Roen",Rolf:"Rolf",Rome:"Rome",Ropg:"Ropg",Ropm:"Ropm",Rora:"Rora",Rorb:"Rorb",Rosp:"Rosp",Rotr:"Rotr",Rovs:"Rovs",Rowd:"Rowd",Rows:"Rows",Rowt:"Rowt",Ruac:"Ruac",Ruar:"Ruar",Ruba:"Ruba",Rubu:"Rubu",Rucr:"Rucr",Ruex:"Ruex",Rufb:"Rufb",Rugf:"Rugf",Rume:"Rume",Rune:"Rune",Rupc:"Rupc",Rupm:"Rupm",Rura:"Rura",Rusf:"Rusf",Rusl:"Rusl",Rusm:"Rusm",Rusp:"Rusp",Ruwb:"Ruwb",Rwdm:"Rwdm",U00A:"U00A",U00B:"U00B",U00C:"U00C",U00D:"U00D",U00E:"U00E",U00G:"U00G",U00H:"U00H",U00I:"U00I",U00J:"U00J",U00L:"U00L",U00M:"U00M",U010:"U010",U01Z:"U01Z",U04Z:"U04Z",Uanb:"Uanb",Ucrl:"Ucrl",Udea:"Udea",Udre:"Udre",Udth:"Udth",Uktl:"Uktl",Ulic:"Ulic",Uwar:"Uwar",bshi:"bshi",darc:"darc",durg:"durg",dwhm:"dwhm",dwhr:"dwhr",dwhs:"dwhs",e000:"e000",e001:"e001",e002:"e002",e003:"e003",e004:"efon",e005:"e005",e006:"e006",e00B:"e00B",e00C:"e00C",e00D:"e00D",e00E:"e00E",e00F:"e00F",e00G:"e00G",e00H:"e00H",e00I:"e00I",e00N:"e00N",e00Q:"e00Q",e00R:"e00R",e00S:"e00S",e00T:"e00T",e00U:"e00U",e00V:"e00V",e00W:"e00W",e00X:"e00X",e00Y:"e00Y",e00Z:"e00Z",e010:"e010",e011:"e011",e012:"e012",e013:"e013",e014:"e014",e015:"e015",e016:"e016",e017:"e017",e018:"e018",e019:"e019",e01A:"e01A",e01C:"e01C",e01D:"e01D",e020:"e020",e066:"e066",e067:"e067",eaoe:"eaoe",eaom:"eaom",eaow:"eaow",earc:"earc",eate:"eate",ebal:"ebal",echm:"echm",edab:"edab",edcm:"edcm",eden:"eden",edob:"edob",edoc:"edoc",edos:"edos",edot:"edot",edrr:"edrr",edry:"edry",edtm:"edtm",efdr:"efdr",efon:"efon",ehpr:"ehpr",eilw:"eilw",emow:"emow",enec:"enec",ensh:"ensh",esen:"esen",eshd:"eshd",etoa:"etoa",etoe:"etoe",etol:"etol",etrp:"etrp",h000:"h000",h001:"h001",h002:"h002",h003:"h003",h004:"h004",h005:"h005",h006:"h006",h007:"h007",h008:"h008",h009:"h009",h00A:"h00A",h00B:"h00B",h00C:"h00C",h00D:"h00D",h00E:"h00E",h00F:"h00F",h00G:"h00G",h00H:"h00H",h00I:"h00I",h00J:"h00J",h00K:"h00K",h00L:"h00L",h00M:"h00M",h00N:"h00N",h00O:"h00O",h00P:"h00P",h00Q:"h00Q",h00R:"h00R",h00S:"h00S",h00T:"h00T",h00U:"h00U",h00V:"h00V",h00W:"h00W",h00X:"h00X",h00Y:"h00Y",h00Z:"h00Z",h010:"h010",h011:"h011",h012:"h012",h013:"h013",h014:"h014",h015:"h015",h016:"h016",h017:"h017",h018:"h018",h019:"h019",h01A:"h01A",h01B:"h01B",h01C:"h01C",h01E:"h01E",h01F:"h01F",h01G:"h01G",h01H:"h01H",h01I:"h01I",h01K:"h01K",h01L:"h01L",h01M:"h01M",h01N:"h01N",h01O:"h01O",h01P:"h01P",h01Q:"h01Q",h01R:"h01R",h01S:"h01S",h01T:"h01T",h01U:"h01U",h01V:"h01V",h01W:"h01W",h01X:"h01X",h01Y:"h01Y",h01Z:"h01Z",h020:"h020",h021:"h021",h022:"h022",h023:"h023",h024:"h024",h025:"h025",h026:"h026",h027:"h027",h029:"h029",h02A:"h02A",h02B:"h02B",h02C:"h02C",h02D:"h02D",h02E:"h02E",h02F:"h02F",h02L:"h02L",h02M:"h02M",h02N:"h02N",h02O:"h02O",h02Q:"h02Q",h02R:"h02R",h02S:"h02S",h02T:"h02T",h02U:"h02U",h02V:"h02V",h02W:"h02W",h02X:"h02X",h02Y:"h02Y",h02Z:"h02Z",h030:"h030",h031:"h031",h032:"h032",h033:"h033",h034:"h034",h035:"h035",h036:"h036",h037:"h037",h038:"h038",h039:"h039",h03A:"h03A",h03B:"h03B",h03C:"h03C",h03D:"h03D",h03E:"h03E",h03F:"h03F",h03G:"h03G",h03H:"h03H",h03I:"h03I",h03J:"h03J",h03K:"h03K",h03L:"h03L",h03M:"h03M",h03N:"h03N",h03O:"h03O",h03P:"h03P",h03R:"h03R",h03S:"h03S",h03U:"h03U",h03Y:"h03Y",h04P:"h04P",h0BQ:"h0BQ",h0RU:"h0RU",halt:"halt",harm:"harm",hars:"hars",hbar:"hbar",hbew:"hbew",hbla:"hbla",hboq:"hboq",hbot:"hbot",hbsh:"hbsh",hcas:"hcas",hcth:"hcth",hctq:"hctq",hctw:"hctw",hdhw:"hdhw",hfoo:"hfoo",hgra:"hgra",hgry:"hgry",hgtw:"hgtw",hgyr:"hgyr",hhes:"hhes",hkni:"hkni",hlum:"hlum",hmil:"hmil",hmpr:"hmpr",hmtt:"hmtt",hrif:"hrif",hrtt:"hrtt",hshy:"hshy",hsor:"hsor",hspt:"hspt",hvlt:"hvlt",hwat:"hwat",hwt2:"hwt2",hwt3:"hwt3",hwtw:"hwtw",n000:"n000",n001:"n001",n005:"n005",n006:"n006",n007:"n007",n008:"n008",n00A:"n00A",n00B:"n00B",n00C:"n00C",n00D:"n00D",n00E:"n00E",n00F:"n00F",n00G:"n00G",n00H:"n00H",n00I:"n00I",n00J:"n00J",n00K:"n00K",n00L:"n00L",n00M:"n00M",n00N:"n00N",n00O:"n00O",n00P:"n00P",n00Q:"n00Q",n00R:"n00R",n00S:"n00S",n00T:"n00T",n00U:"n00U",n00V:"n00V",n00W:"n00W",n00X:"n00X",n00Y:"n00Y",n00Z:"n00Z",n010:"n010",n011:"n011",n012:"n012",n013:"n013",n014:"n014",n015:"n015",n016:"n016",n017:"n017",n018:"n018",n019:"n019",n01A:"n01A",n01B:"n01B",n01D:"n01D",n01E:"n01E",n01F:"n01F",n01G:"n01G",n01J:"n01J",n01K:"n01K",n01L:"n01L",n01M:"n01M",n01N:"n01N",n01O:"n01O",n01P:"n01P",n01Q:"n01Q",n01R:"n01R",n01S:"n01S",n01T:"n01T",n01U:"n01U",n01V:"n01V",n01W:"n01W",n01X:"n01X",n01Y:"n01Y",n020:"n020",n021:"n021",n022:"n022",n023:"n023",n024:"n024",n025:"n025",n026:"n026",n027:"n027",n028:"n028",n029:"n029",n02A:"n02A",n02B:"n02B",n02C:"n02C",n02D:"n02D",n02E:"n02E",n02F:"n02F",n02G:"n02G",n02I:"n02I",n02J:"n02J",n02K:"n02K",n02L:"n02L",n02M:"n02M",n02N:"n02N",n02O:"n02O",n02P:"n02P",n02Q:"n02Q",n02R:"n02R",n02S:"n02S",n02T:"n02T",n02U:"n02U",n02V:"n02V",n02W:"n02W",n02X:"n02X",n02Y:"n02Y",n02Z:"n02Z",n030:"n030",n031:"n031",n032:"n032",n033:"n033",n034:"n034",n035:"n035",n036:"n036",n037:"n037",n038:"n038",n039:"n039",n03A:"n03A",n03B:"n03B",n03C:"n03C",n03H:"n03H",n03I:"n03I",n03J:"n03J",n03K:"n03K",n03L:"n03L",n03M:"n03M",n03P:"n03P",n03Q:"n03Q",n03R:"n03R",n03S:"n03S",n03T:"n03T",n03U:"n03U",n03V:"n03V",n03W:"n03W",n03X:"n03X",n03Y:"n03Y",n03Z:"n03Z",n040:"n040",n041:"n041",n042:"n042",n043:"n043",n044:"n044",n045:"n045",n046:"n046",n047:"n047",n048:"n048",n049:"n049",n04A:"n04A",n04C:"n04C",n04D:"n04D",n04E:"n04E",n04F:"n04F",n04G:"n04G",n04I:"n04I",n04J:"n04J",n04K:"n04K",n04L:"n04L",n04M:"n04M",n04N:"n04N",n04O:"n04O",n04P:"n04P",n04R:"n04R",n04S:"n04S",n04T:"n04T",n04U:"n04U",n04V:"n04V",n04W:"n04W",n04X:"n04X",n04Y:"n04Y",n04Z:"n04Z",n050:"n050",n051:"n051",n052:"n052",n054:"n054",n055:"n055",n056:"n056",n057:"n057",n058:"n058",n059:"n059",n05A:"n05A",n05B:"n05B",n05C:"n05C",n05D:"n05D",n05E:"n05E",n05F:"n05F",n05G:"n05G",n05H:"n05H",n05I:"n05I",n05J:"n05J",n05O:"n05O",n05P:"n05P",n05Q:"n05Q",n05R:"n05R",n05S:"n05S",n05T:"n05T",n05U:"n05U",n05V:"n05V",n05W:"n05W",n05X:"n05X",n05Y:"n05Y",n05Z:"n05Z",n060:"n060",n061:"n061",n062:"n062",n064:"n064",n065:"n065",n066:"n066",n06C:"n06C",n08T:"n08T",n991:"n991",nano:"nano",nass:"nass",nban:"nban",nbee:"nbee",nbel:"nbel",nbld:"nbld",nbrg:"nbrg",ncat:"ncat",ncaw:"ncaw",ncb0:"ncb0",ncb1:"ncb1",ncb2:"ncb2",ncb3:"ncb3",ncb4:"ncb4",ncb6:"ncb6",ncb7:"ncb7",ncb8:"ncb8",ncb9:"ncb9",ncba:"ncba",ncbb:"ncbb",ncbc:"ncbc",ncbd:"ncbd",nchg:"nchg",nchp:"nchp",nchr:"nchr",nchw:"nchw",ncnt:"ncnt",nct1:"nct1",nct2:"nct2",ndch:"ndch",ndh0:"ndh0",ndh1:"ndh1",ndmu:"ndmu",ndqn:"ndqn",ndqt:"ndqt",ndrb:"ndrb",ndrg:"ndrg",ndrk:"ndrk",ndro:"ndro",ndrr:"ndrr",ndrz:"ndrz",ndtr:"ndtr",nef0:"nef0",nef2:"nef2",nef3:"nef3",nef4:"nef4",nef5:"nef5",nef6:"nef6",nefm:"nefm",negm:"negm",nelb:"nelb",nele:"nele",nemi:"nemi",nenf:"nenf",nerd:"nerd",ners:"ners",nerw:"nerw",nfel:"nfel",nfgl:"nfgl",nfh0:"nfh0",nfod:"nfod",nfoh:"nfoh",nfot:"nfot",nfrl:"nfrl",nft1:"nft1",nftb:"nftb",nftr:"nftr",nftt:"nftt",nfv0:"nfv0",nfv2:"nfv2",nfv3:"nfv3",nfv4:"nfv4",ngad:"ngad",nggr:"nggr",ngir:"ngir",nglm:"nglm",ngme:"ngme",ngna:"ngna",ngns:"ngns",ngnw:"ngnw",ngrk:"ngrk",ngsp:"ngsp",ngwr:"ngwr",nhea:"nhea",nhef:"nhef",nhew:"nhew",nhyc:"nhyc",nhyh:"nhyh",nhym:"nhym",nina:"nina",ninc:"ninc",ninf:"ninf",nith:"nith",nitt:"nitt",nitw:"nitw",njg1:"njg1",njga:"njga",njgb:"njgb",njks:"njks",nkog:"nkog",nlld:"nlld",nlv1:"nlv1",nlv2:"nlv2",nlv3:"nlv3",nmed:"nmed",nmer:"nmer",nmfs:"nmfs",nmoo:"nmoo",nmpe:"nmpe",nmr0:"nmr0",nmr2:"nmr2",nmr3:"nmr3",nmr4:"nmr4",nmr5:"nmr5",nmr6:"nmr6",nmr7:"nmr7",nmr9:"nmr9",nmra:"nmra",nmrb:"nmrb",nmrc:"nmrc",nmrf:"nmrf",nmrk:"nmrk",nmsn:"nmsn",nmyr:"nmyr",nndk:"nndk",nnmg:"nnmg",nnrg:"nnrg",nnrs:"nnrs",nnsu:"nnsu",nnsw:"nnsw",nntr:"nntr",nnwr:"nnwr",nomg:"nomg",npfl:"npfl",npfm:"npfm",npgf:"npgf",npgr:"npgr",nplb:"nplb",nplg:"nplg",nqb3:"nqb3",nrel:"nrel",nrig:"nrig",nrog:"nrog",nsel:"nsel",nsgg:"nsgg",nshp:"nshp",nshr:"nshr",nska:"nska",nskf:"nskf",nskm:"nskm",nsko:"nsko",nslr:"nslr",nsnp:"nsnp",nsog:"nsog",nspp:"nspp",nsra:"nsra",nssn:"nssn",nsts:"nsts",nthr:"nthr",nttt:"nttt",nvdd:"nvdd",nvde:"nvde",nvdg:"nvdg",nvdl:"nvdl",nvdw:"nvdw",nvr0:"nvr0",nvr1:"nvr1",nvr2:"nvr2",nwc1:"nwc1",nwc2:"nwc2",nwen:"nwen",nwgs:"nwgs",nwgt:"nwgt",nwrg:"nwrg",nws1:"nws1",nwwg:"nwwg",nyym:"nyym",nzep:"nzep",nzom:"nzom",o000:"o000",o001:"o001",o002:"o002",o003:"o003",o004:"o004",o005:"o005",o006:"o006",o007:"o007",o008:"o008",o009:"o009",o00A:"o00A",o00B:"o00B",o00C:"o00C",o00D:"o00D",o00E:"o00E",o00F:"o00F",o00G:"o00G",o00H:"o00H",o00I:"o00I",o00J:"o00J",o00K:"o00K",o00L:"o00L",o00M:"o00M",o00N:"o00N",o00O:"o00O",o00P:"o00P",o00Q:"o00Q",o00R:"o00R",o00S:"o00S",o00T:"o00T",o00U:"o00U",o00V:"o00V",o00W:"o00W",o00X:"o00X",o00Y:"o00Y",o00Z:"o00Z",o010:"o010",o011:"o011",o012:"o012",o013:"o013",o014:"o014",o015:"o015",o016:"o016",o017:"o017",o018:"o018",o019:"o019",o01A:"o01A",o01B:"o01B",o01C:"o01C",o01D:"o01D",o01E:"o01E",o01F:"o01F",o01G:"o01G",o01H:"o01H",o01I:"o01I",o01J:"o01J",o01K:"o01K",o01L:"o01L",o01M:"o01M",o01N:"o01N",o01O:"o01O",o01P:"o01P",o01Q:"o01Q",o01R:"o01R",o01S:"o01S",o01T:"o01T",o01U:"o01U",o01V:"o01V",o01W:"o01W",o01X:"o01X",o01Z:"o01Z",o020:"o020",o021:"o021",o022:"o022",o023:"o023",o024:"o024",o025:"o025",o026:"o026",o027:"o027",o028:"o028",o029:"o029",o02B:"o02B",o02C:"o02C",o02D:"o02D",o02E:"o02E",o02F:"o02F",o02G:"o02G",o02H:"o02H",o02I:"o02I",o02J:"o02J",o02K:"o02K",o02L:"o02L",o02M:"o02M",o02N:"o02N",o02O:"o02O",o02P:"o02P",o02Q:"o02Q",o02R:"o02R",o02S:"o02S",o02T:"o02T",o02U:"o02U",o02V:"o02V",o02W:"o02W",o02Z:"o02Z",o030:"o030",o031:"o031",o032:"o032",o033:"o033",o034:"o034",o035:"o035",o03A:"o03A",o03C:"o03C",o03E:"o03E",o03F:"o03F",o03G:"o03G",o03H:"o03H",o03I:"o03I",o03J:"o03J",o03K:"o03K",o03L:"o03L",o03M:"o03M",o03N:"o03N",o03O:"o03O",o03P:"o03P",o03Q:"o03Q",o03R:"o03R",o03S:"o03S",o03T:"o03T",o03U:"o03U",o03V:"o03V",o03W:"o03W",o03X:"o03X",o03Y:"o03Y",o03Z:"o03Z",o04A:"o04A",o04B:"o04B",o04D:"o04D",o04E:"o04E",o04F:"o04F",o04G:"o04G",o04H:"o04H",o04I:"o04I",o04J:"o04J",o04K:"o04K",o04L:"o04L",o04M:"o04M",o04N:"o04N",o04P:"o04P",o04Q:"o04Q",o04R:"o04R",o04S:"o04S",o04T:"o04T",o04V:"o04V",o04W:"o04W",o04X:"o04X",o050:"o050",o051:"o051",o052:"o052",o053:"o053",o054:"o054",o055:"o055",o056:"o056",o057:"o057",o058:"o058",o059:"o059",o05A:"o05A",o05B:"o05B",o05C:"o05C",o05D:"o05D",o05E:"o05E",o05F:"o05F",o05G:"o05G",o05H:"o05H",o05I:"o05I",o05J:"o05J",o05K:"o05K",o05L:"o05L",o05M:"o05M",o05O:"o05O",o05P:"o05P",o05Q:"o05Q",o05S:"o05S",o05T:"o05T",o05U:"o05U",o05V:"o05V",o05W:"o05W",o05X:"o05X",o05Y:"o05Y",o1zg:"o1zg",oalt:"oalt",obar:"obar",obea:"obea",ocat:"ocat",ocbw:"ocbw",odkt:"odkt",odoc:"odoc",oeye:"oeye",ofor:"ofor",ofrt:"ofrt",ogre:"ogre",ogrk:"ogrk",ogru:"ogru",ohun:"ohun",okod:"okod",onzg:"onzg",oosc:"oosc",orai:"orai",oshm:"oshm",oshy:"oshy",osp2:"osp2",ospm:"ospm",ospw:"ospw",ostr:"ostr",osw1:"osw1",osw2:"osw2",oswy:"oswy",otau:"otau",otbr:"otbr",otrb:"otrb",otto:"otto",ovln:"ovln",owar:"owar",ownr:"ownr",owyv:"owyv",pivo:"pivo",seg0:"seg0",u001:"u001",u002:"u002",u003:"u003",u004:"u004",u009:"u009",u00O:"u00O",u00P:"u00P",u00Q:"u00Q",u00R:"u00R",u00S:"u00S",u00T:"u00T",u00U:"u00U",u00V:"u00V",u00W:"u00W",u00X:"u00X",u00Y:"u00Y",u00Z:"u00Z",u012:"u012",u013:"u013",u014:"u014",u015:"u015",u016:"u016",u017:"u017",u018:"u018",u019:"u019",u01A:"u01A",u01C:"u01C",u020:"u020",u021:"u021",u022:"u022",u04U:"u04Z",u04X:"u04Z",u04Z:"u04Z",u99T:"u99T",uabo:"uabo",uaod:"uaod",uarb:"uarb",uban:"uban",ubsp:"ubsp",ucry:"ucry",ufro:"ufro",ugar:"ugar",ugho:"ugho",ugol:"ugol",ugrv:"ugrv",umtw:"umtw",unec:"unec",unp1:"unp1",unp2:"unp2",usap:"usap",ushp:"ushp",uzg4:"uzg4",uzg5:"uzg5",uzg6:"uzg6",x002:"x002",x003:"x003",x007:"x007",x008:"x008",x009:"x009",x00a:"x00a",x00b:"x00b",x00c:"x00c",x00d:"x00d",x00e:"x00e",x00f:"x00f",x00g:"x00g",x00h:"x00h",x00i:"x00i",x00j:"x00j",x00k:"x00k",x00l:"x00l",x00m:"x00q",x00o:"x00s",x00p:"x00t",x00q:"x00u",x00s:"x00w",x00t:"x00x",x00u:"x00y",x00v:"x00z",x00w:"x00{",x00y:"x00}",x00z:"legacy0:x00z","x00{":"x01!","x00|":"x010","x00}":"x011","x00~":"x012","x01!":"x013",x010:"legacy0:x010",x011:"legacy0:x011",x012:"legacy0:x012",x013:"legacy0:x013",x014:"legacy0:x014",x015:"x015",x016:"legacy0:x016",x017:"x017",x018:"legacy0:x018",x019:"legacy0:x019",x01a:"legacy0:x01a",x01b:"legacy0:x01b",x01c:"legacy0:x01c",x01d:"legacy0:x01d",x01e:"x01e",x01f:"x01f",x01g:"x01k",x01h:"x01l",x01i:"x01m",x01j:"x01n",x01k:"x01o",x01l:"x01p",x01m:"x01q",x01n:"x01r",x01o:"x01s",x01p:"x01t",x01q:"x01u",x01r:"x01v",x01s:"x01w",x01t:"x01x",x01u:"x01y",x01v:"x01z",x01w:"x01{",x01x:"x01|",x01y:"x01}",x01z:"legacy0:x01z","x01{":"x02!","x01|":"x020","x01}":"x021","x01~":"x022","x02!":"x023",x020:"x024",x022:"x026",x023:"x027",x024:"x028",x025:"x029",x026:"x02a",x027:"x02b",x028:"x02c",x029:"x02d",x02a:"x02e",x02b:"x02f",x02c:"legacy0:x02c",x02d:"legacy0:x02d",x02e:"legacy0:x02e",x02f:"legacy0:x02f",x02g:"x02g",x02h:"x02h",x02i:"x02i",x02j:"legacy0:x02j",x02k:"legacy0:x02k",x02l:"x02p",x02m:"x02q",x02n:"x02r",x02o:"x02s",x02p:"x02t",x02q:"x02u",x02r:"x02v",x02s:"x02w",x02t:"x02x",x02u:"x02y",x02v:"x02z",x02w:"x02{",x02x:"x02|",x02y:"x02}",x02z:"legacy0:x02z","x02{":"legacy0:x02{","x02|":"legacy0:x02|","x02}":"x00p","x02~":"x02~",x030:"x030",x031:"x031",x032:"x032",x033:"x033",x034:"x034",x035:"x035",x036:"x036",x037:"x037",x038:"x038",x039:"x039",x03a:"x03d",x03d:"x03g",x03g:"x03j",x03h:"x03k",x03i:"x03l",x03j:"x03m",x03k:"x03n",x03l:"x03o",x03s:"x03v",x03t:"x03w"}},{id:"legacy1",map:"SurvivalChaosReforgedRank_1.59a_MMD_candidate.w3x",sha256:"76e1b92f9cfeec3dff60c3b2ca155630f7b2559dd28f0decd4fee600addefbc6",races:{A190:{auraPickId:"AM0|",raceInfoId:"AM0{",hero1:"HM0a",hero2:"HM0g",hero3:"HM0f",hero4:"HM0h",castle1:"x008",castle2:"o04Q",castle3:"x009",barrack1:"x029",barrack2:"x02a",barrack3:"x02b",barrack4:"x02c",tower:"x02d",bonusBuilding:"x02e",t1Melee:"n00O",t1Range:"x01z",t1Mage:"x01{",t2Siege:"x01t",t3Air:"n00Q",t4Art:"x01|",meleeUp:"RM0d",rangeUp:"RM0e",magicUp:"RM0h",armorUp:"RM0f",stenkaUp:"RM0g","research[0]":"R031","research[1]":"RM1s","research[2]":"RM1r","research[3]":"RM1z","research[4]":"RM1u","research[5]":"RM1}","research[6]":"RM24","research[7]":"RM1|","research[8]":"RM1t","bonus[0]":"n02N","bonus[1]":"n00I","bonus[2]":"n00J","bonus[3]":"n00E","bonus[4]":"h01C","bonus[5]":"n00G","bonus[6]":"n00H","bonus[7]":"h02E","bonus[8]":"n00K","bonus[9]":"h02F","bonus[10]":"n02M","bonus[11]":"nef0"},A191:{auraPickId:"AM0a",raceInfoId:"AM09",hero1:"H02G",hero2:"H02H",hero3:"H02I",hero4:"H02J",castle1:"x002",castle2:"o04R",castle3:"x003",barrack1:"x02q",barrack2:"x02r",barrack3:"x02s",barrack4:"x02t",tower:"x02f",bonusBuilding:"x02u",t1Melee:"x00x",t1Range:"x00z",t1Mage:"x00{",t2Siege:"x00y",t3Air:"x02v",t4Art:"x02w",meleeUp:"RM01",rangeUp:"RM02",magicUp:"RM06",armorUp:"RM03",stenkaUp:"RM04","research[0]":"RM1g","research[1]":"RM0c","research[2]":"RM25","research[3]":"RM27","research[4]":"RM26","research[5]":"RM1f","research[6]":"RM1l","research[7]":"RM28","research[8]":"R020","bonus[0]":"o04X","bonus[1]":"n02P","bonus[2]":"h02R","bonus[3]":"h02X","bonus[4]":"n00C","bonus[5]":"n00D","bonus[6]":"n00A","bonus[7]":"n00B","bonus[8]":"n02L","bonus[9]":"h02Y","bonus[10]":"h02Z","bonus[11]":"nef0"},A192:{auraPickId:"A0V5",raceInfoId:"A0V4",hero1:"U00A",hero2:"U00B",hero3:"U00C",hero4:"U00E",castle1:"o02F",castle2:"o02G",castle3:"o02H",barrack1:"o02P",barrack2:"o02Q",barrack3:"o02R",barrack4:"o02S",tower:"o02O",bonusBuilding:"n00T",t1Melee:"o02I",t1Range:"o02J",t1Mage:"o02K",t2Siege:"o02L",t3Air:"o02M",t4Art:"o02N",meleeUp:"R04Z",rangeUp:"R054",magicUp:"R05E",armorUp:"R057",stenkaUp:"R059","research[0]":"R05F","research[1]":"R05G","research[2]":"R05H","research[3]":"R05I","research[4]":"R05J","research[5]":"RM0v","research[6]":"R05L","research[7]":"RM0u","research[8]":"","bonus[0]":"n016","bonus[1]":"n02C","bonus[2]":"n00Y","bonus[3]":"n00Z","bonus[4]":"n014","bonus[5]":"n011","bonus[6]":"n013","bonus[7]":"n02B","bonus[8]":"n02G","bonus[9]":"x010","bonus[10]":"n02F","bonus[11]":"nef0"},A193:{auraPickId:"AM2u",raceInfoId:"x00n",hero1:"HM09",hero2:"HM08",hero3:"Em1s",hero4:"HM0j",castle1:"o02C",castle2:"o04P",castle3:"x00m",barrack1:"x02x",barrack2:"x02y",barrack3:"x02z",barrack4:"x02{",tower:"x02}",bonusBuilding:"x02|",t1Melee:"nenf",t1Range:"nbrg",t1Mage:"nmed",t2Siege:"nano",t3Air:"x02!",t4Art:"x020",meleeUp:"RM1a",rangeUp:"RM1c",magicUp:"AM2t",armorUp:"RM1b",stenkaUp:"RM1d","research[0]":"R055","research[1]":"RM1n","research[2]":"R05C","research[3]":"RM29","research[4]":"R058","research[5]":"R05A","research[6]":"RM1h","research[7]":"R056","research[8]":"R05B","bonus[0]":"h0RU","bonus[1]":"n991","bonus[2]":"n02E","bonus[3]":"h032","bonus[4]":"n02O","bonus[5]":"h033","bonus[6]":"h034","bonus[7]":"edab","bonus[8]":"h02B","bonus[9]":"nttt","bonus[10]":"h035","bonus[11]":"nef0"},A194:{auraPickId:"A107",raceInfoId:"A106",hero1:"O02X",hero2:"O037",hero3:"O038",hero4:"O039",castle1:"h01Z",castle2:"h01K",castle3:"h01L",barrack1:"h01N",barrack2:"h01O",barrack3:"h01P",barrack4:"h01Q",tower:"n01R",bonusBuilding:"h01M",t1Melee:"o03Y",t1Range:"o02Z",t1Mage:"o030",t2Siege:"o031",t3Air:"o032",t4Art:"o033",meleeUp:"R05P",rangeUp:"R05R",magicUp:"R05V",armorUp:"R05S",stenkaUp:"R05U","research[0]":"R05Y","research[1]":"R05Z","research[2]":"R061","research[3]":"R068","research[4]":"R069","research[5]":"R06A","research[6]":"R06B","research[7]":"R06C","research[8]":"R06D","bonus[0]":"h01W","bonus[1]":"n021","bonus[2]":"h01U","bonus[3]":"h01R","bonus[4]":"n01K","bonus[5]":"h02A","bonus[6]":"h01V","bonus[7]":"h01T","bonus[8]":"n01M","bonus[9]":"n01P","bonus[10]":"n01Q","bonus[11]":"nef0"},A195:{auraPickId:"AM2c",raceInfoId:"AM7y",hero1:"HM0b",hero2:"HM0l",hero3:"HM0c",hero4:"HM0k",castle1:"u99T",castle2:"n01V",castle3:"n01W",barrack1:"h01X",barrack2:"h01Y",barrack3:"h020",barrack4:"h021",tower:"o03C",bonusBuilding:"x030",t1Melee:"x031",t1Range:"x032",t1Mage:"x033",t2Siege:"x034",t3Air:"x038",t4Art:"x035",meleeUp:"RM0w",rangeUp:"RM0y",magicUp:"RM0{",armorUp:"RM0x",stenkaUp:"RM0z","research[0]":"RM2a","research[1]":"RM2c","research[2]":"RM23","research[3]":"RM1!","research[4]":"R0AD","research[5]":"RM20","research[6]":"RM21","research[7]":"RM22","research[8]":"RM2b","bonus[0]":"h036","bonus[1]":"h037","bonus[2]":"n018","bonus[3]":"o02V","bonus[4]":"h038","bonus[5]":"n00S","bonus[6]":"n00F","bonus[7]":"h039","bonus[8]":"h03A","bonus[9]":"h03B","bonus[10]":"u012","bonus[11]":"nef0"},A196:{auraPickId:"A06L",raceInfoId:"A0NY",hero1:"Hpal",hero2:"Hapm",hero3:"Hamg",hero4:"HTyr",castle1:"o002",castle2:"o003",castle3:"o004",barrack1:"h001",barrack2:"h00D",barrack3:"h00C",barrack4:"h010",tower:"o014",bonusBuilding:"o01M",t1Melee:"hfoo",t1Range:"ngna",t1Mage:"nemi",t2Siege:"hkni",t3Air:"hgry",t4Art:"hrtt",meleeUp:"Rhme",rangeUp:"Rhlh",magicUp:"Rhpt",armorUp:"Rhar",stenkaUp:"Rhac","research[0]":"R000","research[1]":"Rhde","research[2]":"R001","research[3]":"R002","research[4]":"R003","research[5]":"Rhan","research[6]":"Rhfl","research[7]":"R01Q","research[8]":"R04L","bonus[0]":"hvlt","bonus[1]":"hwtw","bonus[2]":"nmr7","bonus[3]":"ncb8","bonus[4]":"ncb9","bonus[5]":"hbar","bonus[6]":"h03L","bonus[7]":"hgtw","bonus[8]":"ncba","bonus[9]":"hars","bonus[10]":"o04T","bonus[11]":"nef0"},A197:{auraPickId:"A0AI",raceInfoId:"A0O1",hero1:"Nbst",hero2:"Ogrh",hero3:"Othr",hero4:"Nsjs",castle1:"o00B",castle2:"o00C",castle3:"o00D",barrack1:"h004",barrack2:"h00E",barrack3:"h00H",barrack4:"h013",tower:"o012",bonusBuilding:"o01P",t1Melee:"ogru",t1Range:"nass",t1Mage:"oshm",t2Siege:"orai",t3Air:"owyv",t4Art:"ncat",meleeUp:"Ropg",rangeUp:"Rora",magicUp:"R071",armorUp:"Roar",stenkaUp:"Rosp","research[0]":"R00F","research[1]":"Roen","research[2]":"Rovs","research[3]":"Rorb","research[4]":"R00G","research[5]":"Robf","research[6]":"R00H","research[7]":"R01T","research[8]":"R04N","bonus[0]":"ofrt","bonus[1]":"obar","bonus[2]":"ncb1","bonus[3]":"ncb3","bonus[4]":"n01D","bonus[5]":"ncb2","bonus[6]":"oalt","bonus[7]":"ncb0","bonus[8]":"obea","bonus[9]":"npgr","bonus[10]":"n024","bonus[11]":"nef0"},A198:{auraPickId:"A0AB",raceInfoId:"A0O0",hero1:"Hant",hero2:"Hmkg",hero3:"Hkal",hero4:"Hhkl",castle1:"o005",castle2:"o006",castle3:"o000",barrack1:"h003",barrack2:"h00F",barrack3:"h00G",barrack4:"h011",tower:"o015",bonusBuilding:"o01N",t1Melee:"hhes",t1Range:"hrif",t1Mage:"hcth",t2Siege:"hmtt",t3Air:"hgyr",t4Art:"hbew",meleeUp:"Rhrt",rangeUp:"Rhra",magicUp:"Rhcd",armorUp:"Rhpm",stenkaUp:"Rhse","research[0]":"R004","research[1]":"RGPW","research[2]":"R005","research[3]":"Rhgb","research[4]":"Rhfs","research[5]":"R006","research[6]":"R007","research[7]":"R01R","research[8]":"R03F","bonus[0]":"hbla","bonus[1]":"n01X","bonus[2]":"hctw","bonus[3]":"e00I","bonus[4]":"nmr3","bonus[5]":"nct2","bonus[6]":"harm","bonus[7]":"hgra","bonus[8]":"nmer","bonus[9]":"ndch","bonus[10]":"u022","bonus[11]":"nef0"},A199:{auraPickId:"A0AN",raceInfoId:"A0O7",hero1:"Ewrd",hero2:"Emoo",hero3:"Efur",hero4:"Ekee",castle1:"e001",castle2:"e002",castle3:"e000",barrack1:"h00A",barrack2:"h00V",barrack3:"h00U",barrack4:"h019",tower:"o019",bonusBuilding:"o01V",t1Melee:"edoc",t1Range:"earc",t1Mage:"edot",t2Siege:"esen",t3Air:"ehpr",t4Art:"nmpe",meleeUp:"Resm",rangeUp:"Resw",magicUp:"Redt",armorUp:"Rema",stenkaUp:"Renb","research[0]":"Reeb","research[1]":"Rehs","research[2]":"Remk","research[3]":"Reib","research[4]":"Remg","research[5]":"Reec","research[6]":"Rerh","research[7]":"R01Z","research[8]":"Rgfo","bonus[0]":"nmr6","bonus[1]":"eaow","bonus[2]":"eaom","bonus[3]":"n08T","bonus[4]":"eaoe","bonus[5]":"n04M","bonus[6]":"etrp","bonus[7]":"eden","bonus[8]":"edos","bonus[9]":"etol","bonus[10]":"edob","bonus[11]":"nef0"},A19A:{auraPickId:"A0AK",raceInfoId:"A0O3",hero1:"Otch",hero2:"Osam",hero3:"Ogld",hero4:"Ocb2",castle1:"o00A",castle2:"o00I",castle3:"o00H",barrack1:"h005",barrack2:"h00I",barrack3:"h00L",barrack4:"h014",tower:"o011",bonusBuilding:"o01R",t1Melee:"nban",t1Range:"ngnw",t1Mage:"ospw",t2Siege:"otau",t3Air:"ownr",t4Art:"eilw",meleeUp:"Rome",rangeUp:"Robs",magicUp:"Rowt",armorUp:"Rotr",stenkaUp:"Robk","research[0]":"R00P","research[1]":"R03Z","research[2]":"R00S","research[3]":"R00U","research[4]":"R00T","research[5]":"R00R","research[6]":"R00V","research[7]":"R01V","research[8]":"R04Q","bonus[0]":"nft1","bonus[1]":"o04B","bonus[2]":"ncbc","bonus[3]":"ncbd","bonus[4]":"nmr0","bonus[5]":"otto","bonus[6]":"nmr9","bonus[7]":"ostr","bonus[8]":"ogre","bonus[9]":"o02E","bonus[10]":"ofor","bonus[11]":"nef0"},A19B:{auraPickId:"A0AH",raceInfoId:"A0O9",hero1:"Eill",hero2:"Ewar",hero3:"H028",hero4:"Etyr",castle1:"o00W",castle2:"o00X",castle3:"o00V",barrack1:"h00B",barrack2:"h00Z",barrack3:"h00Y",barrack4:"h01B",tower:"o01B",bonusBuilding:"o01X",t1Melee:"nbel",t1Range:"eshd",t1Mage:"hsor",t2Siege:"hmpr",t3Air:"hdhw",t4Art:"ebal",meleeUp:"Resc",rangeUp:"Rers",magicUp:"Redc",armorUp:"Repm",stenkaUp:"Resi","research[0]":"R01J","research[1]":"R01K","research[2]":"R01L","research[3]":"R01M","research[4]":"R01N","research[5]":"R01O","research[6]":"R01P","research[7]":"R021","research[8]":"R04I","bonus[0]":"n02K","bonus[1]":"nfv2","bonus[2]":"nvr2","bonus[3]":"ncb4","bonus[4]":"nvr1","bonus[5]":"nfv4","bonus[6]":"n02J","bonus[7]":"nvr0","bonus[8]":"n026","bonus[9]":"ncb7","bonus[10]":"ncb6","bonus[11]":"nef0"},A19C:{auraPickId:"A0AF",raceInfoId:"A0NZ",hero1:"Nrob",hero2:"Nalc",hero3:"Ntin",hero4:"Hdgo",castle1:"o007",castle2:"o008",castle3:"o009",barrack1:"h002",barrack2:"h00J",barrack3:"h00K",barrack4:"h012",tower:"o013",bonusBuilding:"o01O",t1Melee:"nfrl",t1Range:"nitt",t1Mage:"nsra",t2Siege:"nwrg",t3Air:"nzep",t4Art:"nnmg",meleeUp:"Rhhb",rangeUp:"Rhst",magicUp:"Rhfc",armorUp:"Rhla",stenkaUp:"Rhri","research[0]":"R00A","research[1]":"R00B","research[2]":"R00C","research[3]":"R00D","research[4]":"R00E","research[5]":"R008","research[6]":"R009","research[7]":"R01S","research[8]":"R04K","bonus[0]":"h030","bonus[1]":"nmr4","bonus[2]":"hcas","bonus[3]":"hlum","bonus[4]":"nefm","bonus[5]":"ndh1","bonus[6]":"h02S","bonus[7]":"halt","bonus[8]":"ngwr","bonus[9]":"nmr5","bonus[10]":"ndh0","bonus[11]":"nef0"},A19D:{auraPickId:"A0AG",raceInfoId:"A0O2",hero1:"Obla",hero2:"Oshd",hero3:"Odrt",hero4:"E007",castle1:"o00E",castle2:"o00F",castle3:"o00J",barrack1:"h000",barrack2:"h00M",barrack3:"h00N",barrack4:"h015",tower:"o010",bonusBuilding:"o01Q",t1Melee:"ogrk",t1Range:"ohun",t1Mage:"odoc",t2Siege:"onzg",t3Air:"otbr",t4Art:"ocat",meleeUp:"Rolf",rangeUp:"Rows",magicUp:"Rowd",armorUp:"Rwdm",stenkaUp:"Ropm","research[0]":"R00I","research[1]":"R00J","research[2]":"R00K","research[3]":"R00L","research[4]":"R00M","research[5]":"R00N","research[6]":"R00O","research[7]":"R01U","research[8]":"R02L","bonus[0]":"oshy","bonus[1]":"npgf","bonus[2]":"ndrb","bonus[3]":"ocbw","bonus[4]":"ovln","bonus[5]":"h03C","bonus[6]":"nwc2","bonus[7]":"n01Y","bonus[8]":"ncbb","bonus[9]":"nwc1","bonus[10]":"otrb","bonus[11]":"nef0"},A19E:{auraPickId:"A0AL",raceInfoId:"A0O4",hero1:"Nplh",hero2:"Ucrl",hero3:"Nfir",hero4:"Uwar",castle1:"o00N",castle2:"o00O",castle3:"o00P",barrack1:"h007",barrack2:"h00P",barrack3:"h00O",barrack4:"h016",tower:"o017",bonusBuilding:"o01S",t1Melee:"n04Z",t1Range:"ndqn",t1Mage:"nerd",t2Siege:"nfel",t3Air:"ubsp",t4Art:"nina",meleeUp:"Rume",rangeUp:"Rubu",magicUp:"Ruba",armorUp:"Ruar",stenkaUp:"Ruex","research[0]":"Rucr","research[1]":"R00W","research[2]":"R00X","research[3]":"R00Y","research[4]":"R00Z","research[5]":"R010","research[6]":"R011","research[7]":"R01W","research[8]":"R04J","bonus[0]":"usap","bonus[1]":"ugrv","bonus[2]":"nmrf","bonus[3]":"bshi","bonus[4]":"h0BQ","bonus[5]":"nmra","bonus[6]":"u00R","bonus[7]":"ncnt","bonus[8]":"nmrb","bonus[9]":"uaod","bonus[10]":"nmrc","bonus[11]":"nef0"},A19F:{auraPickId:"A0AM",raceInfoId:"A0O6",hero1:"Opgh",hero2:"Nbbc",hero3:"Ofar",hero4:"Nman",castle1:"o00Q",castle2:"o00G",castle3:"o00R",barrack1:"h008",barrack2:"h00T",barrack3:"h00S",barrack4:"h018",tower:"o016",bonusBuilding:"o01U",t1Melee:"nchg",t1Range:"ngns",t1Mage:"nchw",t2Siege:"nchr",t3Air:"o03G",t4Art:"ninc",meleeUp:"Rusl",rangeUp:"Rura",magicUp:"Rupm",armorUp:"Rusm",stenkaUp:"Rugf","research[0]":"R018","research[1]":"R019","research[2]":"R01A","research[3]":"R01B","research[4]":"R01C","research[5]":"Rusp","research[6]":"R01D","research[7]":"R01Y","research[8]":"R02W","bonus[0]":"nef3","bonus[1]":"o04H","bonus[2]":"negm","bonus[3]":"nef4","bonus[4]":"nef5","bonus[5]":"nef6","bonus[6]":"nef2","bonus[7]":"unp1","bonus[8]":"ugol","bonus[9]":"unp2","bonus[10]":"ushp","bonus[11]":"nef0"},A19G:{auraPickId:"A0AO",raceInfoId:"A0O5",hero1:"Udea",hero2:"Nbrn",hero3:"Ulic",hero4:"Uktl",castle1:"o00K",castle2:"o00L",castle3:"o00M",barrack1:"h006",barrack2:"h00Q",barrack3:"h00R",barrack4:"h017",tower:"o018",bonusBuilding:"h03Y",t1Melee:"ugho",t1Range:"ucry",t1Mage:"unec",t2Siege:"uabo",t3Air:"ugar",t4Art:"umtw",meleeUp:"Ruwb",rangeUp:"Ruac",magicUp:"Rune",armorUp:"Rusf",stenkaUp:"Rufb","research[0]":"R012","research[1]":"Rupc","research[2]":"R014","research[3]":"R013","research[4]":"R015","research[5]":"R016","research[6]":"R017","research[7]":"R01X","research[8]":"R04H","bonus[0]":"h03J","bonus[1]":"h03K","bonus[2]":"h03D","bonus[3]":"h03M","bonus[4]":"h03N","bonus[5]":"h03O","bonus[6]":"h03P","bonus[7]":"h03R","bonus[8]":"h03S","bonus[9]":"h03E","bonus[10]":"h03U","bonus[11]":"nef0"},A19H:{auraPickId:"A0AJ",raceInfoId:"A0O8",hero1:"Edem",hero2:"Eevi",hero3:"Nngs",hero4:"HM0m",castle1:"o00T",castle2:"o00U",castle3:"o00S",barrack1:"h009",barrack2:"h00W",barrack3:"h00X",barrack4:"h01A",tower:"o01A",bonusBuilding:"o01W",t1Melee:"nmyr",t1Range:"nsnp",t1Mage:"nnsw",t2Siege:"nnrg",t3Air:"nwgs",t4Art:"nhyc",meleeUp:"Rnat",rangeUp:"Recb",magicUp:"Rnsw",armorUp:"Rnam",stenkaUp:"Reht","research[0]":"Repb","research[1]":"R01E","research[2]":"R01G","research[3]":"Reuv","research[4]":"Rews","research[5]":"R01F","research[6]":"R01H","research[7]":"R04W","research[8]":"R03Y","bonus[0]":"nshp","bonus[1]":"emow","bonus[2]":"nct1","bonus[3]":"etoa","bonus[4]":"nmrk","bonus[5]":"eate","bonus[6]":"nfv3","bonus[7]":"x012","bonus[8]":"n041","bonus[9]":"nfv0","bonus[10]":"etoe","bonus[11]":"nef0"},A19J:{auraPickId:"A213",raceInfoId:"A210",hero1:"O045",hero2:"O046",hero3:"O047",hero4:"O048",castle1:"o05B",castle2:"o05C",castle3:"o05D",barrack1:"o057",barrack2:"o058",barrack3:"o059",barrack4:"o05A",tower:"o056",bonusBuilding:"o05E",t1Melee:"o050",t1Range:"o051",t1Mage:"o052",t2Siege:"o053",t3Air:"o054",t4Art:"o055",meleeUp:"R081",rangeUp:"R082",magicUp:"R085",armorUp:"R083",stenkaUp:"R084","research[0]":"R08F","research[1]":"R087","research[2]":"R088","research[3]":"R089","research[4]":"R08G","research[5]":"R08B","research[6]":"R08C","research[7]":"R08D","research[8]":"R08E","bonus[0]":"o05V","bonus[1]":"o05L","bonus[2]":"o05M","bonus[3]":"o05J","bonus[4]":"o05H","bonus[5]":"o05S","bonus[6]":"o05F","bonus[7]":"o05Q","bonus[8]":"o05O","bonus[9]":"o05U","bonus[10]":"o05Y","bonus[11]":"nef0"},A19I:{auraPickId:"A18A",raceInfoId:"A189",hero1:"O041",hero2:"O042",hero3:"O043",hero4:"O044",castle1:"n02Y",castle2:"n02Z",castle3:"n030",barrack1:"n02S",barrack2:"n02T",barrack3:"n02U",barrack4:"n02V",tower:"o03O",bonusBuilding:"n031",t1Melee:"o03I",t1Range:"o03J",t1Mage:"o03K",t2Siege:"o03L",t3Air:"o03M",t4Art:"o03N",meleeUp:"R07A",rangeUp:"R07B",magicUp:"R07E",armorUp:"R07C",stenkaUp:"R07D","research[0]":"R07G","research[1]":"R07H","research[2]":"R07I","research[3]":"R07J","research[4]":"R07K","research[5]":"R07L","research[6]":"R07M","research[7]":"R07N","research[8]":"R07O","bonus[0]":"n032","bonus[1]":"n033","bonus[2]":"n034","bonus[3]":"n035","bonus[4]":"n036","bonus[5]":"n037","bonus[6]":"n038","bonus[7]":"n039","bonus[8]":"n03A","bonus[9]":"n03B","bonus[10]":"n03C","bonus[11]":"nef0"},A19K:{auraPickId:"A18B",raceInfoId:"A187",hero1:"E00J",hero2:"E00K",hero3:"E00M",hero4:"E00O",castle1:"e00E",castle2:"e00F",castle3:"e00G",barrack1:"h02N",barrack2:"h02U",barrack3:"h02V",barrack4:"h02W",tower:"o04M",bonusBuilding:"o04N",t1Melee:"n01N",t1Range:"n04C",t1Mage:"n04D",t2Siege:"n04E",t3Air:"n04F",t4Art:"n04G",meleeUp:"R02H",rangeUp:"R06J",magicUp:"R078",armorUp:"R076",stenkaUp:"R077","research[0]":"R090","research[1]":"R079","research[2]":"R07F","research[3]":"R07P","research[4]":"R07R","research[5]":"R07Z","research[6]":"R08M","research[7]":"R07X","research[8]":"R080","bonus[0]":"o04W","bonus[1]":"e00Q","bonus[2]":"e00S","bonus[3]":"e00V","bonus[4]":"e00W","bonus[5]":"e00Y","bonus[6]":"e015","bonus[7]":"e010","bonus[8]":"e013","bonus[9]":"h03G","bonus[10]":"n04R","bonus[11]":"nef0"},A19L:{auraPickId:"A1DT",raceInfoId:"A1EW",hero1:"N05K",hero2:"N05N",hero3:"N05L",hero4:"N05M",castle1:"n054",castle2:"n055",castle3:"n056",barrack1:"n05E",barrack2:"n05F",barrack3:"n05G",barrack4:"n05H",tower:"n05D",bonusBuilding:"n05I",t1Melee:"n057",t1Range:"n058",t1Mage:"n05A",t2Siege:"n059",t3Air:"n05B",t4Art:"n05C",meleeUp:"R0AA",rangeUp:"R0AE",magicUp:"R0AH",armorUp:"R0AF",stenkaUp:"R0AG","research[0]":"R0AJ","research[1]":"R0AK","research[2]":"R0AL","research[3]":"R0AN","research[4]":"R0AM","research[5]":"R0AO","research[6]":"R0AP","research[7]":"R0AQ","research[8]":"R0AS","bonus[0]":"n065","bonus[1]":"n05J","bonus[2]":"n05Z","bonus[3]":"n05Q","bonus[4]":"n061","bonus[5]":"n05S","bonus[6]":"n05U","bonus[7]":"n05V","bonus[8]":"n05X","bonus[9]":"n064","bonus[10]":"n066","bonus[11]":"nef0"}},codes:{A04A:"A04A",A09T:"A09T",A0A8:"A0A8",A0A9:"A0A9",A0AC:"A0AC",A0AE:"A0AE",A0AQ:"A0AQ",A0AR:"A0AR",A0AT:"A0AT",A0AU:"A0AU",A0AW:"A0AW",A0AZ:"A0AZ",A0IE:"A0IE",A0JY:"A0JY",A0MJ:"A0MJ",A0MM:"A0MM",A0OB:"A0OB",A0OD:"A0OD",A0OL:"A0OL",A0PQ:"A0PQ",A0Q0:"A0Q0",A0R2:"A0R2",A0R6:"A0R6",A0V7:"A0V7",A0V9:"A0V9",A0VV:"A0VV",A0YX:"A0YX",A104:"A104",A18E:"A18E",A190:"A190",A191:"A191",A192:"A192",A193:"A193",A194:"A194",A195:"A195",A196:"A196",A197:"A197",A198:"A198",A199:"A199",A19A:"A19A",A19B:"A19B",A19C:"A19C",A19D:"A19D",A19E:"A19E",A19F:"A19F",A19G:"A19G",A19H:"A19H",A19I:"A19I",A19J:"A19J",A19K:"A19K",A19L:"A19L",A19P:"A19P",A19R:"A19R",A19T:"A19T",A1BW:"A1BW",A1C0:"A1C0",A1DW:"A1DW",A1DY:"A1DY",A211:"A211",A214:"A214",A215:"A215",A24O:"A24O",A24P:"A24P",A24R:"A24R",A24X:"A24X",A24Y:"A24Y",A299:"A299",A34G:"A34G",A350:"A350",A351:"A351",ACsm:"ACsm",AM2s:"legacy1:AM2s",AM2t:"AM2v",E007:"E007",E009:"E009",E00J:"E00J",E00K:"E00K",E00M:"E00M",E00O:"E00O",E00P:"E00P",E01B:"E01B",Edem:"Edem",Edmm:"Edmm",Eevi:"Eevi",Efur:"Efur",Eill:"Eill",Eilm:"Eilm",Ekee:"Ekee",Ekgg:"Ekgg",Em1s:"Em1s",Emfr:"Emfr",Emns:"Emns",Emoo:"Emoo",Etyr:"Etyr",Ewar:"Ewar",Ewrd:"Ewrd",H01D:"H01D",H01J:"H01J",H028:"H028",H02G:"H02G",H02H:"H02H",H02I:"H02I",H02J:"H02J",H02K:"H02K",HGXZ:"HGXZ",HM01:"HM01",HM02:"HM02",HM03:"HM03",HM04:"HM04",HM05:"HM05",HM06:"HM06",HM07:"HM07",HM08:"HM08",HM09:"HM09",HM0a:"HM0a",HM0b:"HM0b",HM0c:"HM0c",HM0d:"HM0d",HM0e:"HM0e",HM0f:"HM0f",HM0g:"HM0g",HM0h:"HM0h",HM0i:"HM0i",HM0j:"HM0j",HM0k:"HM0k",HM0l:"HM0l",HM0m:"HM0m",HM0n:"HM0n",HSar:"HSar",HTyr:"HTyr",Hamg:"Hamg",Hant:"Hant",Hapm:"Hapm",Harf:"Harf",Hdgo:"Hdgo",Hgam:"Hgam",Hhkl:"Hhkl",Hjai:"Hjai",Hkal:"Hkal",Hlgr:"Hlgr",Hmgd:"Hmgd",Hmkg:"Hmkg",Hpal:"Hpal",InAu:"InAu",N01I:"N01I",N04N:"N04N",N04Z:"N04Z",N053:"N053",N05K:"N05K",N05L:"N05L",N05M:"N05M",N05N:"N05N",N067:"N067",N0KJ:"N0KJ",Nalc:"Nalc",Nbbc:"Nbbc",Nbrn:"Nbrn",Nbst:"Nbst",Nfir:"Nfir",Nman:"Nman",Nngs:"Nngs",Npld:"Npld",Nplh:"Nplh",Nrob:"Nrob",Nsjs:"Nsjs",Ntin:"Ntin",O02X:"O02X",O02Y:"O02Y",O037:"O037",O038:"O038",O039:"O039",O03D:"O03D",O040:"O040",O041:"O041",O042:"O042",O043:"O043",O044:"O044",O045:"O045",O046:"O046",O047:"O047",O048:"O048",O049:"O049",O04C:"O04C",O04O:"O04O",O04U:"O04U",O04Y:"O04Y",O04Z:"O04Z",O05N:"O05N",O060:"O060",Obla:"Obla",Ocb2:"Ocb2",Ocbh:"Ocbh",Odrt:"Odrt",Ofar:"Ofar",Ogld:"Ogld",Ogrh:"Ogrh",Opgh:"Opgh",Orex:"Orex",Orkn:"Orkn",Osam:"Osam",Oshd:"Oshd",Otch:"Otch",Othr:"Othr",R000:"R000",R001:"R001",R002:"R002",R003:"R003",R004:"R004",R005:"R005",R006:"R006",R007:"R007",R008:"R008",R009:"R009",R00A:"R00A",R00B:"R00B",R00C:"R00C",R00D:"R00D",R00E:"R00E",R00F:"R00F",R00G:"R00G",R00H:"R00H",R00I:"R00I",R00J:"R00J",R00K:"R00K",R00L:"R00L",R00M:"R00M",R00N:"R00N",R00O:"R00O",R00P:"R00P",R00Q:"R00Q",R00R:"R00R",R00S:"R00S",R00T:"R00T",R00U:"R00U",R00V:"R00V",R00W:"R00W",R00X:"R00X",R00Y:"R00Y",R00Z:"R00Z",R010:"R010",R011:"R011",R012:"R012",R013:"R013",R014:"R014",R015:"R015",R016:"R016",R017:"R017",R018:"R018",R019:"R019",R01A:"R01A",R01B:"R01B",R01C:"R01C",R01D:"R01D",R01E:"R01E",R01F:"R01F",R01G:"R01G",R01H:"R01H",R01I:"R01I",R01J:"R01J",R01K:"R01K",R01L:"R01L",R01M:"R01M",R01N:"R01N",R01O:"R01O",R01P:"R01P",R01Q:"R01Q",R01R:"R01R",R01S:"R01S",R01T:"R01T",R01U:"R01U",R01V:"R01V",R01W:"R01W",R01X:"R01X",R01Y:"R01Y",R01Z:"R01Z",R020:"R020",R021:"R021",R022:"R022",R023:"R023",R024:"R024",R025:"R025",R026:"R026",R027:"R027",R028:"R028",R029:"R029",R02A:"R02A",R02B:"R02B",R02C:"R02C",R02D:"R02D",R02E:"R02E",R02F:"R02F",R02H:"R02H",R02I:"R02I",R02J:"R02J",R02K:"R02K",R02L:"R02L",R02N:"R02N",R02O:"R02O",R02P:"R02P",R02Q:"R02Q",R02R:"R02R",R02S:"R02S",R02U:"R02U",R02V:"R02V",R02W:"R02W",R02X:"R02X",R02Z:"R02Z",R030:"R030",R031:"R031",R032:"R032",R033:"R033",R034:"R034",R036:"R036",R037:"R037",R038:"R038",R039:"R039",R03A:"R03A",R03B:"R03B",R03C:"R03C",R03D:"R03D",R03F:"R03F",R03G:"R03G",R03H:"R03H",R03I:"R03I",R03J:"R03J",R03K:"R03K",R03L:"R03L",R03M:"R03M",R03N:"R03N",R03O:"R03O",R03P:"R03P",R03Q:"R03Q",R03R:"R03R",R03S:"R03S",R03T:"R03T",R03U:"R03U",R03V:"R03V",R03W:"R03W",R03X:"R03X",R03Y:"R03Y",R03Z:"R03Z",R040:"R040",R041:"R041",R042:"R042",R043:"R043",R044:"R044",R045:"R045",R046:"R046",R047:"R047",R048:"R048",R049:"R049",R04A:"R04A",R04B:"R04B",R04C:"R04C",R04D:"R04D",R04E:"R04E",R04F:"R04F",R04G:"R04G",R04H:"R04H",R04I:"R04I",R04J:"R04J",R04K:"R04K",R04L:"R04L",R04M:"R04M",R04N:"R04N",R04O:"R04O",R04P:"R04P",R04Q:"R04Q",R04R:"R04R",R04S:"R04S",R04T:"R04T",R04U:"R04U",R04V:"R04V",R04W:"R04W",R04X:"R04X",R04Y:"R04Y",R04Z:"R04Z",R050:"R050",R051:"R051",R052:"R052",R053:"R053",R054:"R054",R055:"R055",R056:"R056",R057:"R057",R058:"R058",R059:"R059",R05A:"R05A",R05B:"R05B",R05C:"R05C",R05D:"R05D",R05E:"R05E",R05F:"R05F",R05G:"R05G",R05H:"R05H",R05I:"R05I",R05J:"R05J",R05L:"R05L",R05N:"R05N",R05O:"R05O",R05P:"R05P",R05Q:"legacy1:R05Q",R05R:"R05R",R05S:"R05S",R05T:"R05T",R05U:"R05U",R05V:"R05V",R05W:"R05W",R05X:"R05X",R05Y:"R05Y",R05Z:"R05Z",R060:"R060",R061:"R061",R062:"R062",R063:"R063",R064:"R064",R065:"R065",R066:"R066",R067:"R067",R068:"R068",R069:"R069",R06A:"R06A",R06B:"R06B",R06C:"R06C",R06D:"R06D",R06E:"R06E",R06F:"R06F",R06G:"R06G",R06H:"R06H",R06I:"R06I",R06J:"R06J",R06K:"R06K",R06L:"R06L",R06M:"R06M",R06N:"R06N",R06O:"R06O",R06P:"R06P",R06Q:"R06Q",R06R:"R06R",R06S:"R06S",R06T:"R06T",R06U:"R06U",R06V:"R06V",R06W:"R06W",R06X:"R06X",R06Y:"R06Y",R06Z:"R06Z",R070:"R070",R071:"R071",R072:"R072",R073:"R073",R074:"R074",R075:"R075",R076:"R076",R077:"R077",R078:"R078",R079:"R079",R07A:"R07A",R07B:"R07B",R07C:"R07C",R07D:"R07D",R07E:"R07E",R07F:"R07F",R07G:"R07G",R07H:"R07H",R07I:"R07I",R07J:"R07J",R07K:"R07K",R07L:"R07L",R07M:"R07M",R07N:"R07N",R07O:"R07O",R07P:"R07P",R07Q:"R07Q",R07R:"R07R",R07S:"R07S",R07T:"R07T",R07U:"R07U",R07V:"R07V",R07W:"R07W",R07X:"R07X",R07Y:"R07Y",R07Z:"R07Z",R080:"R080",R081:"R081",R082:"R082",R083:"R083",R084:"R084",R085:"R085",R087:"R087",R088:"R088",R089:"R089",R08A:"R08A",R08B:"R08B",R08C:"R08C",R08D:"R08D",R08E:"R08E",R08F:"R08F",R08G:"R08G",R08H:"R08H",R08I:"R08I",R08J:"R08J",R08K:"R08K",R08L:"R08L",R08M:"R08M",R08N:"R08N",R08O:"R08O",R08P:"R08P",R08Q:"R08Q",R08R:"R08R",R08S:"R08S",R08T:"R08T",R08U:"R08U",R08V:"R08V",R08W:"R08W",R08X:"R08X",R08Y:"R08Y",R08Z:"R08Z",R090:"R090",R092:"R092",R093:"R093",R094:"R094",R095:"R095",R096:"R096",R097:"R097",R098:"R098",R099:"R099",R09A:"R09A",R09B:"R09B",R09C:"R09C",R09D:"R09D",R09E:"R09E",R09F:"R09F",R09G:"R09G",R09H:"R09H",R09I:"R09I",R09K:"R09K",R09L:"R09L",R09M:"R09M",R09N:"R09N",R09O:"R09O",R09P:"R09P",R09Q:"R09Q",R09R:"R09R",R09S:"R09S",R09T:"R09T",R09U:"R09U",R09V:"R09V",R09W:"R09W",R09X:"R09X",R09Y:"R09Y",R09Z:"R09Z",R0A0:"R0A0",R0A1:"R0A1",R0A2:"R0A2",R0A3:"R0A3",R0A4:"R0A4",R0A5:"R0A5",R0A6:"R0A6",R0A7:"R0A7",R0A8:"R0A8",R0A9:"R0A9",R0AA:"R0AA",R0AB:"R0AB",R0AD:"R0AD",R0AE:"R0AE",R0AF:"R0AF",R0AG:"R0AG",R0AH:"R0AH",R0AI:"R0AI",R0AJ:"R0AJ",R0AK:"R0AK",R0AL:"R0AL",R0AM:"R0AM",R0AN:"R0AN",R0AO:"R0AO",R0AP:"R0AP",R0AQ:"R0AQ",R0AR:"R0AR",R0AS:"R0AS",R0AT:"R0AT",R0AU:"R0AU",R0AV:"R0AV",R0AW:"R0AW",R0AX:"R0AX",R0AY:"R0AY",R100:"R100",R139:"R139",R239:"R239",R339:"R339",RGPW:"RGPW",RM01:"RM01",RM02:"RM02",RM03:"RM03",RM04:"RM04",RM05:"RM05",RM06:"RM06",RM09:"RM09",RM0a:"RM0a",RM0b:"RM0b",RM0c:"RM0c",RM0d:"RM0d",RM0e:"RM0e",RM0f:"RM0f",RM0g:"RM0g",RM0h:"RM0h",RM0i:"RM0i",RM0j:"RM0j",RM0k:"RM0k",RM0l:"RM0l",RM0m:"RM0m",RM0n:"RM0n",RM0o:"RM0o",RM0p:"RM0p",RM0q:"RM0q",RM0r:"RM0r",RM0s:"RM0s",RM0t:"RM0t",RM0u:"RM0u",RM0v:"RM0v",RM0w:"RM0w",RM0x:"RM0x",RM0y:"RM0y",RM0z:"RM0z","RM0{":"RM0{","RM0|":"RM0|","RM0}":"RM0}","RM0~":"RM0~","RM1!":"RM1!",RM10:"RM10",RM11:"RM11",RM12:"RM12",RM13:"RM13",RM14:"RM14",RM15:"RM15",RM16:"RM16",RM17:"RM17",RM18:"RM18",RM19:"RM19",RM1a:"RM1b",RM1b:"RM1c",RM1c:"RM1d",RM1d:"RM1e",RM1e:"RM1a",RM1f:"RM1f",RM1g:"RM1g",RM1h:"RM1h",RM1i:"RM1i",RM1j:"RM1j",RM1k:"RM1k",RM1l:"RM1l",RM1m:"RM1m",RM1n:"RM1n",RM1o:"RM1o",RM1q:"RM1q",RM1r:"RM1r",RM1s:"RM1s",RM1t:"RM1t",RM1u:"RM1u",RM1v:"RM1v",RM1w:"RM1w",RM1x:"RM1x",RM1y:"RM1y",RM1z:"RM1z","RM1{":"RM1{","RM1|":"RM1|","RM1}":"RM1}","RM1~":"RM1~",RM20:"RM20",RM21:"RM21",RM22:"RM22",RM23:"RM23",RM24:"RM24",RM25:"RM25",RM26:"RM26",RM27:"RM27",RM28:"RM28",RM29:"RM29",RM2a:"RM2a",RM2b:"RM2b",RM2c:"RM2c",Recb:"Recb",Redc:"Redc",Redt:"Redt",Reeb:"Reeb",Reec:"Reec",Rehs:"Rehs",Reht:"Reht",Reib:"Reib",Rema:"Rema",Remg:"Remg",Remk:"Remk",Renb:"Renb",Repb:"Repb",Repm:"Repm",Rerh:"Rerh",Rers:"Rers",Resc:"Resc",Resi:"Resi",Resm:"Resm",Resw:"Resw",Reuv:"Reuv",Rews:"Rews",Rgfo:"Rgfo",Rguv:"Rguv",Rhac:"Rhac",Rhan:"Rhan",Rhar:"Rhar",Rhcd:"Rhcd",Rhde:"Rhde",Rhfc:"Rhfc",Rhfl:"Rhfl",Rhfs:"Rhfs",Rhgb:"Rhgb",Rhhb:"Rhhb",Rhla:"Rhla",Rhlh:"Rhlh",Rhme:"Rhme",Rhpm:"Rhpm",Rhpt:"Rhpt",Rhra:"Rhra",Rhri:"Rhri",Rhrt:"Rhrt",Rhse:"Rhse",Rhss:"Rhss",Rhst:"Rhst",Rnam:"Rnam",Rnat:"Rnat",Rnen:"Rnen",Rnsb:"Rnsb",Rnsi:"Rnsi",Rnsw:"Rnsw",Roar:"Roar",Robf:"Robf",Robk:"Robk",Robs:"Robs",Roen:"Roen",Rolf:"Rolf",Rome:"Rome",Ropg:"Ropg",Ropm:"Ropm",Rora:"Rora",Rorb:"Rorb",Rosp:"Rosp",Rotr:"Rotr",Rovs:"Rovs",Rowd:"Rowd",Rows:"Rows",Rowt:"Rowt",Ruac:"Ruac",Ruar:"Ruar",Ruba:"Ruba",Rubu:"Rubu",Rucr:"Rucr",Ruex:"Ruex",Rufb:"Rufb",Rugf:"Rugf",Rume:"Rume",Rune:"Rune",Rupc:"Rupc",Rupm:"Rupm",Rura:"Rura",Rusf:"Rusf",Rusl:"Rusl",Rusm:"Rusm",Rusp:"Rusp",Ruwb:"Ruwb",Rwdm:"Rwdm",U00A:"U00A",U00B:"U00B",U00C:"U00C",U00D:"U00D",U00E:"U00E",U00G:"U00G",U00H:"U00H",U00I:"U00I",U00J:"U00J",U00L:"U00L",U00M:"U00M",U010:"U010",U01Z:"U01Z",U04Z:"U04Z",Uanb:"Uanb",Ucrl:"Ucrl",Udea:"Udea",Udre:"Udre",Udth:"Udth",Uktl:"Uktl",Ulic:"Ulic",Uwar:"Uwar",bshi:"bshi",darc:"darc",durg:"durg",dwhm:"dwhm",dwhr:"dwhr",dwhs:"dwhs",e000:"e000",e001:"e001",e002:"e002",e003:"e003",e004:"efon",e005:"e005",e006:"e006",e00B:"e00B",e00C:"e00C",e00D:"e00D",e00E:"e00E",e00F:"e00F",e00G:"e00G",e00H:"e00H",e00I:"e00I",e00N:"e00N",e00Q:"e00Q",e00R:"e00R",e00S:"e00S",e00T:"e00T",e00U:"e00U",e00V:"e00V",e00W:"e00W",e00X:"e00X",e00Y:"e00Y",e00Z:"e00Z",e010:"e010",e011:"e011",e012:"e012",e013:"e013",e014:"e014",e015:"e015",e016:"e016",e017:"e017",e018:"e018",e019:"e019",e01A:"e01A",e01C:"e01C",e01D:"e01D",e020:"e020",e066:"e066",e067:"e067",eaoe:"eaoe",eaom:"eaom",eaow:"eaow",earc:"earc",eate:"eate",ebal:"ebal",echm:"echm",edab:"edab",edcm:"edcm",eden:"eden",edob:"edob",edoc:"edoc",edos:"edos",edot:"edot",edrr:"edrr",edry:"edry",edtm:"edtm",efdr:"efdr",efon:"efon",ehpr:"ehpr",eilw:"eilw",emow:"emow",enec:"enec",ensh:"ensh",esen:"esen",eshd:"eshd",etoa:"etoa",etoe:"etoe",etol:"etol",etrp:"etrp",h000:"h000",h001:"h001",h002:"h002",h003:"h003",h004:"h004",h005:"h005",h006:"h006",h007:"h007",h008:"h008",h009:"h009",h00A:"h00A",h00B:"h00B",h00C:"h00C",h00D:"h00D",h00E:"h00E",h00F:"h00F",h00G:"h00G",h00H:"h00H",h00I:"h00I",h00J:"h00J",h00K:"h00K",h00L:"h00L",h00M:"h00M",h00N:"h00N",h00O:"h00O",h00P:"h00P",h00Q:"h00Q",h00R:"h00R",h00S:"h00S",h00T:"h00T",h00U:"h00U",h00V:"h00V",h00W:"h00W",h00X:"h00X",h00Y:"h00Y",h00Z:"h00Z",h010:"h010",h011:"h011",h012:"h012",h013:"h013",h014:"h014",h015:"h015",h016:"h016",h017:"h017",h018:"h018",h019:"h019",h01A:"h01A",h01B:"h01B",h01C:"h01C",h01E:"h01E",h01F:"h01F",h01G:"h01G",h01H:"h01H",h01I:"h01I",h01K:"h01K",h01L:"h01L",h01M:"h01M",h01N:"h01N",h01O:"h01O",h01P:"h01P",h01Q:"h01Q",h01R:"h01R",h01S:"h01S",h01T:"h01T",h01U:"h01U",h01V:"h01V",h01W:"h01W",h01X:"h01X",h01Y:"h01Y",h01Z:"h01Z",h020:"h020",h021:"h021",h022:"h022",h023:"h023",h024:"h024",h025:"h025",h026:"h026",h027:"h027",h029:"h029",h02A:"h02A",h02B:"h02B",h02C:"h02C",h02D:"h02D",h02E:"h02E",h02F:"h02F",h02L:"h02L",h02M:"h02M",h02N:"h02N",h02O:"h02O",h02Q:"h02Q",h02R:"h02R",h02S:"h02S",h02T:"h02T",h02U:"h02U",h02V:"h02V",h02W:"h02W",h02X:"h02X",h02Y:"h02Y",h02Z:"h02Z",h030:"h030",h031:"h031",h032:"h032",h033:"h033",h034:"h034",h035:"h035",h036:"h036",h037:"h037",h038:"h038",h039:"h039",h03A:"h03A",h03B:"h03B",h03C:"h03C",h03D:"h03D",h03E:"h03E",h03F:"h03F",h03G:"h03G",h03H:"h03H",h03I:"h03I",h03J:"h03J",h03K:"h03K",h03L:"h03L",h03M:"h03M",h03N:"h03N",h03O:"h03O",h03P:"h03P",h03R:"h03R",h03S:"h03S",h03U:"h03U",h03Y:"h03Y",h04P:"h04P",h0BQ:"h0BQ",h0RU:"h0RU",halt:"halt",harm:"harm",hars:"hars",hbar:"hbar",hbew:"hbew",hbla:"hbla",hboq:"hboq",hbot:"hbot",hbsh:"hbsh",hcas:"hcas",hcth:"hcth",hctq:"hctq",hctw:"hctw",hdhw:"hdhw",hfoo:"hfoo",hgra:"hgra",hgry:"hgry",hgtw:"hgtw",hgyr:"hgyr",hhes:"hhes",hkni:"hkni",hlum:"hlum",hmil:"hmil",hmpr:"hmpr",hmtt:"hmtt",hrif:"hrif",hrtt:"hrtt",hshy:"hshy",hsor:"hsor",hspt:"hspt",hvlt:"hvlt",hwat:"hwat",hwt2:"hwt2",hwt3:"hwt3",hwtw:"hwtw",n000:"n000",n001:"n001",n005:"n005",n006:"n006",n007:"n007",n008:"n008",n00A:"n00A",n00B:"n00B",n00C:"n00C",n00D:"n00D",n00E:"n00E",n00F:"n00F",n00G:"n00G",n00H:"n00H",n00I:"n00I",n00J:"n00J",n00K:"n00K",n00L:"n00L",n00M:"n00M",n00N:"n00N",n00O:"n00O",n00P:"n00P",n00Q:"n00Q",n00R:"n00R",n00S:"n00S",n00T:"n00T",n00U:"n00U",n00V:"n00V",n00W:"n00W",n00X:"n00X",n00Y:"n00Y",n00Z:"n00Z",n010:"n010",n011:"n011",n012:"n012",n013:"n013",n014:"n014",n015:"n015",n016:"n016",n017:"n017",n018:"n018",n019:"n019",n01A:"n01A",n01B:"n01B",n01D:"n01D",n01E:"n01E",n01F:"n01F",n01G:"n01G",n01J:"n01J",n01K:"n01K",n01L:"n01L",n01M:"n01M",n01N:"n01N",n01O:"n01O",n01P:"n01P",n01Q:"n01Q",n01R:"n01R",n01S:"n01S",n01T:"n01T",n01U:"n01U",n01V:"n01V",n01W:"n01W",n01X:"n01X",n01Y:"n01Y",n020:"n020",n021:"n021",n022:"n022",n023:"n023",n024:"n024",n025:"n025",n026:"n026",n027:"n027",n028:"n028",n029:"n029",n02A:"n02A",n02B:"n02B",n02C:"n02C",n02D:"n02D",n02E:"n02E",n02F:"n02F",n02G:"n02G",n02I:"n02I",n02J:"n02J",n02K:"n02K",n02L:"n02L",n02M:"n02M",n02N:"n02N",n02O:"n02O",n02P:"n02P",n02Q:"n02Q",n02R:"n02R",n02S:"n02S",n02T:"n02T",n02U:"n02U",n02V:"n02V",n02W:"n02W",n02X:"n02X",n02Y:"n02Y",n02Z:"n02Z",n030:"n030",n031:"n031",n032:"n032",n033:"n033",n034:"n034",n035:"n035",n036:"n036",n037:"n037",n038:"n038",n039:"n039",n03A:"n03A",n03B:"n03B",n03C:"n03C",n03H:"n03H",n03I:"n03I",n03J:"n03J",n03K:"n03K",n03L:"n03L",n03M:"n03M",n03P:"n03P",n03Q:"n03Q",n03R:"n03R",n03S:"n03S",n03T:"n03T",n03U:"n03U",n03V:"n03V",n03W:"n03W",n03X:"n03X",n03Y:"n03Y",n03Z:"n03Z",n040:"n040",n041:"n041",n042:"n042",n043:"n043",n044:"n044",n045:"n045",n046:"n046",n047:"n047",n048:"n048",n049:"n049",n04A:"n04A",n04C:"n04C",n04D:"n04D",n04E:"n04E",n04F:"n04F",n04G:"n04G",n04I:"n04I",n04J:"n04J",n04K:"n04K",n04L:"n04L",n04M:"n04M",n04N:"n04N",n04O:"n04O",n04P:"n04P",n04R:"n04R",n04S:"n04S",n04T:"n04T",n04U:"n04U",n04V:"n04V",n04W:"n04W",n04X:"n04X",n04Y:"n04Y",n04Z:"n04Z",n050:"n050",n051:"n051",n052:"n052",n054:"n054",n055:"n055",n056:"n056",n057:"n057",n058:"n058",n059:"n059",n05A:"n05A",n05B:"n05B",n05C:"n05C",n05D:"n05D",n05E:"n05E",n05F:"n05F",n05G:"n05G",n05H:"n05H",n05I:"n05I",n05J:"n05J",n05O:"n05O",n05P:"n05P",n05Q:"n05Q",n05R:"n05R",n05S:"n05S",n05T:"n05T",n05U:"n05U",n05V:"n05V",n05W:"n05W",n05X:"n05X",n05Y:"n05Y",n05Z:"n05Z",n060:"n060",n061:"n061",n062:"n062",n064:"n064",n065:"n065",n066:"n066",n06C:"n06C",n08T:"n08T",n991:"n991",nano:"nano",nass:"nass",nban:"nban",nbee:"nbee",nbel:"nbel",nbld:"nbld",nbrg:"nbrg",ncat:"ncat",ncaw:"ncaw",ncb0:"ncb0",ncb1:"ncb1",ncb2:"ncb2",ncb3:"ncb3",ncb4:"ncb4",ncb6:"ncb6",ncb7:"ncb7",ncb8:"ncb8",ncb9:"ncb9",ncba:"ncba",ncbb:"ncbb",ncbc:"ncbc",ncbd:"ncbd",nchg:"nchg",nchp:"nchp",nchr:"nchr",nchw:"nchw",ncnt:"ncnt",nct1:"nct1",nct2:"nct2",ndch:"ndch",ndh0:"ndh0",ndh1:"ndh1",ndmu:"ndmu",ndqn:"ndqn",ndqt:"ndqt",ndrb:"ndrb",ndrg:"ndrg",ndrk:"ndrk",ndro:"ndro",ndrr:"ndrr",ndrz:"ndrz",ndtr:"ndtr",nef0:"nef0",nef2:"nef2",nef3:"nef3",nef4:"nef4",nef5:"nef5",nef6:"nef6",nefm:"nefm",negm:"negm",nelb:"nelb",nele:"nele",nemi:"nemi",nenf:"nenf",nerd:"nerd",ners:"ners",nerw:"nerw",nfel:"nfel",nfgl:"nfgl",nfh0:"nfh0",nfod:"nfod",nfoh:"nfoh",nfot:"nfot",nfrl:"nfrl",nft1:"nft1",nftb:"nftb",nftr:"nftr",nftt:"nftt",nfv0:"nfv0",nfv2:"nfv2",nfv3:"nfv3",nfv4:"nfv4",ngad:"ngad",nggr:"nggr",ngir:"ngir",nglm:"nglm",ngme:"ngme",ngna:"ngna",ngns:"ngns",ngnw:"ngnw",ngrk:"ngrk",ngsp:"ngsp",ngwr:"ngwr",nhea:"nhea",nhef:"nhef",nhew:"nhew",nhyc:"nhyc",nhyh:"nhyh",nhym:"nhym",nina:"nina",ninc:"ninc",ninf:"ninf",nith:"nith",nitt:"nitt",nitw:"nitw",njg1:"njg1",njga:"njga",njgb:"njgb",njks:"njks",nkog:"nkog",nlld:"nlld",nlv1:"nlv1",nlv2:"nlv2",nlv3:"nlv3",nmed:"nmed",nmer:"nmer",nmfs:"nmfs",nmoo:"nmoo",nmpe:"nmpe",nmr0:"nmr0",nmr2:"nmr2",nmr3:"nmr3",nmr4:"nmr4",nmr5:"nmr5",nmr6:"nmr6",nmr7:"nmr7",nmr9:"nmr9",nmra:"nmra",nmrb:"nmrb",nmrc:"nmrc",nmrf:"nmrf",nmrk:"nmrk",nmsn:"nmsn",nmyr:"nmyr",nndk:"nndk",nnmg:"nnmg",nnrg:"nnrg",nnrs:"nnrs",nnsu:"nnsu",nnsw:"nnsw",nntr:"nntr",nnwr:"nnwr",nomg:"nomg",npfl:"npfl",npfm:"npfm",npgf:"npgf",npgr:"npgr",nplb:"nplb",nplg:"nplg",nqb3:"nqb3",nrel:"nrel",nrig:"nrig",nrog:"nrog",nsel:"nsel",nsgg:"nsgg",nshp:"nshp",nshr:"nshr",nska:"nska",nskf:"nskf",nskm:"nskm",nsko:"nsko",nslr:"nslr",nsnp:"nsnp",nsog:"nsog",nspp:"nspp",nsra:"nsra",nssn:"nssn",nsts:"nsts",nthr:"nthr",nttt:"nttt",nvdd:"nvdd",nvde:"nvde",nvdg:"nvdg",nvdl:"nvdl",nvdw:"nvdw",nvr0:"nvr0",nvr1:"nvr1",nvr2:"nvr2",nwc1:"nwc1",nwc2:"nwc2",nwen:"nwen",nwgs:"nwgs",nwgt:"nwgt",nwrg:"nwrg",nws1:"nws1",nwwg:"nwwg",nyym:"nyym",nzep:"nzep",nzom:"nzom",o000:"o000",o001:"o001",o002:"o002",o003:"o003",o004:"o004",o005:"o005",o006:"o006",o007:"o007",o008:"o008",o009:"o009",o00A:"o00A",o00B:"o00B",o00C:"o00C",o00D:"o00D",o00E:"o00E",o00F:"o00F",o00G:"o00G",o00H:"o00H",o00I:"o00I",o00J:"o00J",o00K:"o00K",o00L:"o00L",o00M:"o00M",o00N:"o00N",o00O:"o00O",o00P:"o00P",o00Q:"o00Q",o00R:"o00R",o00S:"o00S",o00T:"o00T",o00U:"o00U",o00V:"o00V",o00W:"o00W",o00X:"o00X",o00Y:"o00Y",o00Z:"o00Z",o010:"o010",o011:"o011",o012:"o012",o013:"o013",o014:"o014",o015:"o015",o016:"o016",o017:"o017",o018:"o018",o019:"o019",o01A:"o01A",o01B:"o01B",o01C:"o01C",o01D:"o01D",o01E:"o01E",o01F:"o01F",o01G:"o01G",o01H:"o01H",o01I:"o01I",o01J:"o01J",o01K:"o01K",o01L:"o01L",o01M:"o01M",o01N:"o01N",o01O:"o01O",o01P:"o01P",o01Q:"o01Q",o01R:"o01R",o01S:"o01S",o01T:"o01T",o01U:"o01U",o01V:"o01V",o01W:"o01W",o01X:"o01X",o01Z:"o01Z",o020:"o020",o021:"o021",o022:"o022",o023:"o023",o024:"o024",o025:"o025",o026:"o026",o027:"o027",o028:"o028",o029:"o029",o02B:"o02B",o02C:"o02C",o02D:"o02D",o02E:"o02E",o02F:"o02F",o02G:"o02G",o02H:"o02H",o02I:"o02I",o02J:"o02J",o02K:"o02K",o02L:"o02L",o02M:"o02M",o02N:"o02N",o02O:"o02O",o02P:"o02P",o02Q:"o02Q",o02R:"o02R",o02S:"o02S",o02T:"o02T",o02U:"o02U",o02V:"o02V",o02W:"o02W",o02Z:"o02Z",o030:"o030",o031:"o031",o032:"o032",o033:"o033",o034:"o034",o035:"o035",o03A:"o03A",o03C:"o03C",o03E:"o03E",o03F:"o03F",o03G:"o03G",o03H:"o03H",o03I:"o03I",o03J:"o03J",o03K:"o03K",o03L:"o03L",o03M:"o03M",o03N:"o03N",o03O:"o03O",o03P:"o03P",o03Q:"o03Q",o03R:"o03R",o03S:"o03S",o03T:"o03T",o03U:"o03U",o03V:"o03V",o03W:"o03W",o03X:"o03X",o03Y:"o03Y",o03Z:"o03Z",o04A:"o04A",o04B:"o04B",o04D:"o04D",o04E:"o04E",o04F:"o04F",o04G:"o04G",o04H:"o04H",o04I:"o04I",o04J:"o04J",o04K:"o04K",o04L:"o04L",o04M:"o04M",o04N:"o04N",o04P:"o04P",o04Q:"o04Q",o04R:"o04R",o04S:"o04S",o04T:"o04T",o04V:"o04V",o04W:"o04W",o04X:"o04X",o050:"o050",o051:"o051",o052:"o052",o053:"o053",o054:"o054",o055:"o055",o056:"o056",o057:"o057",o058:"o058",o059:"o059",o05A:"o05A",o05B:"o05B",o05C:"o05C",o05D:"o05D",o05E:"o05E",o05F:"o05F",o05G:"o05G",o05H:"o05H",o05I:"o05I",o05J:"o05J",o05K:"o05K",o05L:"o05L",o05M:"o05M",o05O:"o05O",o05P:"o05P",o05Q:"o05Q",o05S:"o05S",o05T:"o05T",o05U:"o05U",o05V:"o05V",o05W:"o05W",o05X:"o05X",o05Y:"o05Y",o1zg:"o1zg",oalt:"oalt",obar:"obar",obea:"obea",ocat:"ocat",ocbw:"ocbw",odkt:"odkt",odoc:"odoc",oeye:"oeye",ofor:"ofor",ofrt:"ofrt",ogre:"ogre",ogrk:"ogrk",ogru:"ogru",ohun:"ohun",okod:"okod",onzg:"onzg",oosc:"oosc",orai:"orai",oshm:"oshm",oshy:"oshy",osp2:"osp2",ospm:"ospm",ospw:"ospw",ostr:"ostr",osw1:"osw1",osw2:"osw2",oswy:"oswy",otau:"otau",otbr:"otbr",otrb:"otrb",otto:"otto",ovln:"ovln",owar:"owar",ownr:"ownr",owyv:"owyv",pivo:"pivo",seg0:"seg0",u001:"u001",u002:"u002",u003:"u003",u004:"u004",u009:"u009",u00O:"u00O",u00P:"u00P",u00Q:"u00Q",u00R:"u00R",u00S:"u00S",u00T:"u00T",u00U:"u00U",u00V:"u00V",u00W:"u00W",u00X:"u00X",u00Y:"u00Y",u00Z:"u00Z",u012:"u012",u013:"u013",u014:"u014",u015:"u015",u016:"u016",u017:"u017",u018:"u018",u019:"u019",u01A:"u01A",u01C:"u01C",u020:"u020",u021:"u021",u022:"u022",u04U:"u04Z",u04X:"u04Z",u04Z:"u04Z",u99T:"u99T",uabo:"uabo",uaod:"uaod",uarb:"uarb",uban:"uban",ubsp:"ubsp",ucry:"ucry",ufro:"ufro",ugar:"ugar",ugho:"ugho",ugol:"ugol",ugrv:"ugrv",umtw:"umtw",unec:"unec",unp1:"unp1",unp2:"unp2",usap:"usap",ushp:"ushp",uzg4:"uzg4",uzg5:"uzg5",uzg6:"uzg6",x002:"x002",x003:"x003",x007:"x007",x008:"x008",x009:"x009",x00a:"x00a",x00b:"x00b",x00c:"x00c",x00d:"x00d",x00e:"x00e",x00f:"x00f",x00g:"x00g",x00h:"x00h",x00i:"x00i",x00j:"x00j",x00k:"x00k",x00l:"x00l",x00m:"x00q",x00o:"legacy1:x00o",x00p:"legacy1:x00p",x00q:"legacy1:x00q",x00r:"x00p",x00s:"x00s",x00t:"x00t",x00u:"x00u",x00v:"x00v",x00w:"x00w",x00x:"x00x",x00y:"x00y",x00z:"x00z","x00{":"x00{","x00|":"x010","x00}":"x00}","x00~":"x00~","x01!":"x01!",x010:"x010",x011:"x011",x012:"x012",x013:"x013",x014:"x014",x015:"x015",x016:"x016",x017:"x017",x018:"x018",x019:"x019",x01a:"x01a",x01b:"x01b",x01c:"x01c",x01d:"x01d",x01e:"x01e",x01f:"x01f",x01g:"x01g",x01h:"x01h",x01i:"x01i",x01j:"x01j",x01k:"x01k",x01l:"x01l",x01m:"x01m",x01n:"x01n",x01o:"x01o",x01p:"x01p",x01q:"x01q",x01r:"x01r",x01s:"x01s",x01t:"x01t",x01u:"x01u",x01v:"x01v",x01w:"x01w",x01x:"x01x",x01y:"x01y",x01z:"x01z","x01{":"x01{","x01|":"x01|","x01}":"x01}","x01~":"x01~","x02!":"x02!",x020:"x020",x021:"x021",x022:"x022",x023:"x023",x024:"x024",x026:"legacy1:x026",x027:"legacy1:x027",x028:"legacy1:x028",x029:"x029",x02a:"x02a",x02b:"x02b",x02c:"x02c",x02d:"x02d",x02e:"x02e",x02f:"x02f",x02g:"x02g",x02h:"x02h",x02i:"x02i",x02j:"x02j",x02k:"x02k",x02l:"x02l",x02m:"x02m",x02n:"legacy1:x02n",x02o:"legacy1:x02o",x02p:"legacy1:x02p",x02q:"x02q",x02r:"x02r",x02s:"x02s",x02t:"x02t",x02u:"x02u",x02v:"x02v",x02w:"x02w",x02x:"x02x",x02y:"x02y",x02z:"x02z","x02{":"x02{","x02|":"x02|","x02}":"x02}","x02~":"x02~",x030:"x030",x031:"x031",x032:"x032",x033:"x033",x034:"x034",x035:"x035",x036:"x036",x037:"x037",x038:"x038",x039:"x039",x03a:"x03a",x03b:"x03b",x03d:"x03d",x03g:"x03g",x03j:"x03j",x03k:"x03k",x03l:"x03l",x03m:"x03m",x03n:"x03n",x03o:"x03o",x03v:"x03v",x03w:"x03w"}},{id:"current",map:"SurvivalChaosReforgedRank_1.59a.w3x",sha256:"0a5a0438692db6159c8d4c2f6a0ffc79927bef2ad0da31f42887230c2a71b4ec",races:{A190:{auraPickId:"AM0|",raceInfoId:"AM0{",hero1:"HM0a",hero2:"HM0g",hero3:"HM0f",hero4:"HM0h",castle1:"x008",castle2:"o04Q",castle3:"x009",barrack1:"x029",barrack2:"x02a",barrack3:"x02b",barrack4:"x02c",tower:"x02d",bonusBuilding:"x02e",t1Melee:"n00O",t1Range:"x01z",t1Mage:"x01{",t2Siege:"x01t",t3Air:"n00Q",t4Art:"x01|",meleeUp:"RM0d",rangeUp:"RM0e",magicUp:"RM0h",armorUp:"RM0f",stenkaUp:"RM0g","research[0]":"R031","research[1]":"RM1s","research[2]":"RM1r","research[3]":"RM1z","research[4]":"RM1u","research[5]":"RM1}","research[6]":"RM24","research[7]":"RM1|","research[8]":"RM1t","bonus[0]":"n02N","bonus[1]":"n00I","bonus[2]":"n00J","bonus[3]":"n00E","bonus[4]":"h01C","bonus[5]":"n00G","bonus[6]":"n00H","bonus[7]":"h02E","bonus[8]":"n00K","bonus[9]":"h02F","bonus[10]":"n02M","bonus[11]":"nef0"},A191:{auraPickId:"AM0a",raceInfoId:"AM09",hero1:"H02G",hero2:"H02H",hero3:"H02I",hero4:"H02J",castle1:"x002",castle2:"o04R",castle3:"x003",barrack1:"x02q",barrack2:"x02r",barrack3:"x02s",barrack4:"x02t",tower:"x02f",bonusBuilding:"x02u",t1Melee:"x00x",t1Range:"x00z",t1Mage:"x00{",t2Siege:"x00y",t3Air:"x02v",t4Art:"x02w",meleeUp:"RM01",rangeUp:"RM02",magicUp:"RM06",armorUp:"RM03",stenkaUp:"RM04","research[0]":"RM1g","research[1]":"RM0c","research[2]":"RM25","research[3]":"RM27","research[4]":"RM26","research[5]":"RM1f","research[6]":"RM1l","research[7]":"RM28","research[8]":"R020","bonus[0]":"o04X","bonus[1]":"n02P","bonus[2]":"h02R","bonus[3]":"h02X","bonus[4]":"n00C","bonus[5]":"n00D","bonus[6]":"n00A","bonus[7]":"n00B","bonus[8]":"n02L","bonus[9]":"h02Y","bonus[10]":"h02Z","bonus[11]":"nef0"},A192:{auraPickId:"A0V5",raceInfoId:"A0V4",hero1:"U00A",hero2:"U00B",hero3:"U00C",hero4:"U00E",castle1:"o02F",castle2:"o02G",castle3:"o02H",barrack1:"o02P",barrack2:"o02Q",barrack3:"o02R",barrack4:"o02S",tower:"o02O",bonusBuilding:"n00T",t1Melee:"o02I",t1Range:"o02J",t1Mage:"o02K",t2Siege:"o02L",t3Air:"o02M",t4Art:"o02N",meleeUp:"R04Z",rangeUp:"R054",magicUp:"R05E",armorUp:"R057",stenkaUp:"R059","research[0]":"R05F","research[1]":"R05G","research[2]":"R05H","research[3]":"R05I","research[4]":"R05J","research[5]":"RM0v","research[6]":"R05L","research[7]":"RM0u","research[8]":"","bonus[0]":"n016","bonus[1]":"n02C","bonus[2]":"n00Y","bonus[3]":"n00Z","bonus[4]":"n014","bonus[5]":"n011","bonus[6]":"n013","bonus[7]":"n02B","bonus[8]":"n02G","bonus[9]":"x010","bonus[10]":"n02F","bonus[11]":"nef0"},A193:{auraPickId:"AM2w",raceInfoId:"x00r",hero1:"HM09",hero2:"HM08",hero3:"Em1s",hero4:"HM0j",castle1:"o02C",castle2:"o04P",castle3:"x00q",barrack1:"x02x",barrack2:"x02y",barrack3:"x02z",barrack4:"x02{",tower:"x02}",bonusBuilding:"x02|",t1Melee:"nenf",t1Range:"nbrg",t1Mage:"nmed",t2Siege:"nano",t3Air:"x02!",t4Art:"x020",meleeUp:"RM1b",rangeUp:"RM1d",magicUp:"AM2v",armorUp:"RM1c",stenkaUp:"RM1e","research[0]":"R055","research[1]":"RM1n","research[2]":"R05C","research[3]":"RM29","research[4]":"R058","research[5]":"R05A","research[6]":"RM1h","research[7]":"R056","research[8]":"R05B","bonus[0]":"h0RU","bonus[1]":"n991","bonus[2]":"n02E","bonus[3]":"h032","bonus[4]":"n02O","bonus[5]":"h033","bonus[6]":"h034","bonus[7]":"edab","bonus[8]":"h02B","bonus[9]":"nttt","bonus[10]":"h035","bonus[11]":"nef0"},A194:{auraPickId:"A107",raceInfoId:"A106",hero1:"O02X",hero2:"O037",hero3:"O038",hero4:"O039",castle1:"h01Z",castle2:"h01K",castle3:"h01L",barrack1:"h01N",barrack2:"h01O",barrack3:"h01P",barrack4:"h01Q",tower:"n01R",bonusBuilding:"h01M",t1Melee:"o03Y",t1Range:"o02Z",t1Mage:"o030",t2Siege:"o031",t3Air:"o032",t4Art:"o033",meleeUp:"R05P",rangeUp:"R05R",magicUp:"R05V",armorUp:"R05S",stenkaUp:"R05U","research[0]":"R05Y","research[1]":"R05Z","research[2]":"R061","research[3]":"R068","research[4]":"R069","research[5]":"R06A","research[6]":"R06B","research[7]":"R06C","research[8]":"R06D","bonus[0]":"h01W","bonus[1]":"n021","bonus[2]":"h01U","bonus[3]":"h01R","bonus[4]":"n01K","bonus[5]":"h02A","bonus[6]":"h01V","bonus[7]":"h01T","bonus[8]":"n01M","bonus[9]":"n01P","bonus[10]":"n01Q","bonus[11]":"nef0"},A195:{auraPickId:"AM2c",raceInfoId:"AM7y",hero1:"HM0b",hero2:"HM0l",hero3:"HM0c",hero4:"HM0k",castle1:"u99T",castle2:"n01V",castle3:"n01W",barrack1:"h01X",barrack2:"h01Y",barrack3:"h020",barrack4:"h021",tower:"o03C",bonusBuilding:"x030",t1Melee:"x031",t1Range:"x032",t1Mage:"x033",t2Siege:"x034",t3Air:"x038",t4Art:"x035",meleeUp:"RM0w",rangeUp:"RM0y",magicUp:"RM0{",armorUp:"RM0x",stenkaUp:"RM0z","research[0]":"RM2a","research[1]":"RM2c","research[2]":"RM23","research[3]":"RM1!","research[4]":"R0AD","research[5]":"RM20","research[6]":"RM21","research[7]":"RM22","research[8]":"RM2b","bonus[0]":"h036","bonus[1]":"h037","bonus[2]":"n018","bonus[3]":"o02V","bonus[4]":"h038","bonus[5]":"n00S","bonus[6]":"n00F","bonus[7]":"h039","bonus[8]":"h03A","bonus[9]":"h03B","bonus[10]":"u012","bonus[11]":"nef0"},A196:{auraPickId:"A06L",raceInfoId:"A0NY",hero1:"Hpal",hero2:"Hapm",hero3:"Hamg",hero4:"HTyr",castle1:"o002",castle2:"o003",castle3:"o004",barrack1:"h001",barrack2:"h00D",barrack3:"h00C",barrack4:"h010",tower:"o014",bonusBuilding:"o01M",t1Melee:"hfoo",t1Range:"ngna",t1Mage:"nemi",t2Siege:"hkni",t3Air:"hgry",t4Art:"hrtt",meleeUp:"Rhme",rangeUp:"Rhlh",magicUp:"Rhpt",armorUp:"Rhar",stenkaUp:"Rhac","research[0]":"R000","research[1]":"Rhde","research[2]":"R001","research[3]":"R002","research[4]":"R003","research[5]":"Rhan","research[6]":"Rhfl","research[7]":"R01Q","research[8]":"R04L","bonus[0]":"hvlt","bonus[1]":"hwtw","bonus[2]":"nmr7","bonus[3]":"ncb8","bonus[4]":"ncb9","bonus[5]":"hbar","bonus[6]":"h03L","bonus[7]":"hgtw","bonus[8]":"ncba","bonus[9]":"hars","bonus[10]":"o04T","bonus[11]":"nef0"},A197:{auraPickId:"A0AI",raceInfoId:"A0O1",hero1:"Nbst",hero2:"Ogrh",hero3:"Othr",hero4:"Nsjs",castle1:"o00B",castle2:"o00C",castle3:"o00D",barrack1:"h004",barrack2:"h00E",barrack3:"h00H",barrack4:"h013",tower:"o012",bonusBuilding:"o01P",t1Melee:"ogru",t1Range:"nass",t1Mage:"oshm",t2Siege:"orai",t3Air:"owyv",t4Art:"ncat",meleeUp:"Ropg",rangeUp:"Rora",magicUp:"R071",armorUp:"Roar",stenkaUp:"Rosp","research[0]":"R00F","research[1]":"Roen","research[2]":"Rovs","research[3]":"Rorb","research[4]":"R00G","research[5]":"Robf","research[6]":"R00H","research[7]":"R01T","research[8]":"R04N","bonus[0]":"ofrt","bonus[1]":"obar","bonus[2]":"ncb1","bonus[3]":"ncb3","bonus[4]":"n01D","bonus[5]":"ncb2","bonus[6]":"oalt","bonus[7]":"ncb0","bonus[8]":"obea","bonus[9]":"npgr","bonus[10]":"n024","bonus[11]":"nef0"},A198:{auraPickId:"A0AB",raceInfoId:"A0O0",hero1:"Hant",hero2:"Hmkg",hero3:"Hkal",hero4:"Hhkl",castle1:"o005",castle2:"o006",castle3:"o000",barrack1:"h003",barrack2:"h00F",barrack3:"h00G",barrack4:"h011",tower:"o015",bonusBuilding:"o01N",t1Melee:"hhes",t1Range:"hrif",t1Mage:"hcth",t2Siege:"hmtt",t3Air:"hgyr",t4Art:"hbew",meleeUp:"Rhrt",rangeUp:"Rhra",magicUp:"Rhcd",armorUp:"Rhpm",stenkaUp:"Rhse","research[0]":"R004","research[1]":"RGPW","research[2]":"R005","research[3]":"Rhgb","research[4]":"Rhfs","research[5]":"R006","research[6]":"R007","research[7]":"R01R","research[8]":"R03F","bonus[0]":"hbla","bonus[1]":"n01X","bonus[2]":"hctw","bonus[3]":"e00I","bonus[4]":"nmr3","bonus[5]":"nct2","bonus[6]":"harm","bonus[7]":"hgra","bonus[8]":"nmer","bonus[9]":"ndch","bonus[10]":"u022","bonus[11]":"nef0"},A199:{auraPickId:"A0AN",raceInfoId:"A0O7",hero1:"Ewrd",hero2:"Emoo",hero3:"Efur",hero4:"Ekee",castle1:"e001",castle2:"e002",castle3:"e000",barrack1:"h00A",barrack2:"h00V",barrack3:"h00U",barrack4:"h019",tower:"o019",bonusBuilding:"o01V",t1Melee:"edoc",t1Range:"earc",t1Mage:"edot",t2Siege:"esen",t3Air:"ehpr",t4Art:"nmpe",meleeUp:"Resm",rangeUp:"Resw",magicUp:"Redt",armorUp:"Rema",stenkaUp:"Renb","research[0]":"Reeb","research[1]":"Rehs","research[2]":"Remk","research[3]":"Reib","research[4]":"Remg","research[5]":"Reec","research[6]":"Rerh","research[7]":"R01Z","research[8]":"Rgfo","bonus[0]":"nmr6","bonus[1]":"eaow","bonus[2]":"eaom","bonus[3]":"n08T","bonus[4]":"eaoe","bonus[5]":"n04M","bonus[6]":"etrp","bonus[7]":"eden","bonus[8]":"edos","bonus[9]":"etol","bonus[10]":"edob","bonus[11]":"nef0"},A19A:{auraPickId:"A0AK",raceInfoId:"A0O3",hero1:"Otch",hero2:"Osam",hero3:"Ogld",hero4:"Ocb2",castle1:"o00A",castle2:"o00I",castle3:"o00H",barrack1:"h005",barrack2:"h00I",barrack3:"h00L",barrack4:"h014",tower:"o011",bonusBuilding:"o01R",t1Melee:"nban",t1Range:"ngnw",t1Mage:"ospw",t2Siege:"otau",t3Air:"ownr",t4Art:"eilw",meleeUp:"Rome",rangeUp:"Robs",magicUp:"Rowt",armorUp:"Rotr",stenkaUp:"Robk","research[0]":"R00P","research[1]":"R03Z","research[2]":"R00S","research[3]":"R00U","research[4]":"R00T","research[5]":"R00R","research[6]":"R00V","research[7]":"R01V","research[8]":"R04Q","bonus[0]":"nft1","bonus[1]":"o04B","bonus[2]":"ncbc","bonus[3]":"ncbd","bonus[4]":"nmr0","bonus[5]":"otto","bonus[6]":"nmr9","bonus[7]":"ostr","bonus[8]":"ogre","bonus[9]":"o02E","bonus[10]":"ofor","bonus[11]":"nef0"},A19B:{auraPickId:"A0AH",raceInfoId:"A0O9",hero1:"Eill",hero2:"Ewar",hero3:"H028",hero4:"Etyr",castle1:"o00W",castle2:"o00X",castle3:"o00V",barrack1:"h00B",barrack2:"h00Z",barrack3:"h00Y",barrack4:"h01B",tower:"o01B",bonusBuilding:"o01X",t1Melee:"nbel",t1Range:"eshd",t1Mage:"hsor",t2Siege:"hmpr",t3Air:"hdhw",t4Art:"ebal",meleeUp:"Resc",rangeUp:"Rers",magicUp:"Redc",armorUp:"Repm",stenkaUp:"Resi","research[0]":"R01J","research[1]":"R01K","research[2]":"R01L","research[3]":"R01M","research[4]":"R01N","research[5]":"R01O","research[6]":"R01P","research[7]":"R021","research[8]":"R04I","bonus[0]":"n02K","bonus[1]":"nfv2","bonus[2]":"nvr2","bonus[3]":"ncb4","bonus[4]":"nvr1","bonus[5]":"nfv4","bonus[6]":"n02J","bonus[7]":"nvr0","bonus[8]":"n026","bonus[9]":"ncb7","bonus[10]":"ncb6","bonus[11]":"nef0"},A19C:{auraPickId:"A0AF",raceInfoId:"A0NZ",hero1:"Nrob",hero2:"Nalc",hero3:"Ntin",hero4:"Hdgo",castle1:"o007",castle2:"o008",castle3:"o009",barrack1:"h002",barrack2:"h00J",barrack3:"h00K",barrack4:"h012",tower:"o013",bonusBuilding:"o01O",t1Melee:"nfrl",t1Range:"nitt",t1Mage:"nsra",t2Siege:"nwrg",t3Air:"nzep",t4Art:"nnmg",meleeUp:"Rhhb",rangeUp:"Rhst",magicUp:"Rhfc",armorUp:"Rhla",stenkaUp:"Rhri","research[0]":"R00A","research[1]":"R00B","research[2]":"R00C","research[3]":"R00D","research[4]":"R00E","research[5]":"R008","research[6]":"R009","research[7]":"R01S","research[8]":"R04K","bonus[0]":"h030","bonus[1]":"nmr4","bonus[2]":"hcas","bonus[3]":"hlum","bonus[4]":"nefm","bonus[5]":"ndh1","bonus[6]":"h02S","bonus[7]":"halt","bonus[8]":"ngwr","bonus[9]":"nmr5","bonus[10]":"ndh0","bonus[11]":"nef0"},A19D:{auraPickId:"A0AG",raceInfoId:"A0O2",hero1:"Obla",hero2:"Oshd",hero3:"Odrt",hero4:"E007",castle1:"o00E",castle2:"o00F",castle3:"o00J",barrack1:"h000",barrack2:"h00M",barrack3:"h00N",barrack4:"h015",tower:"o010",bonusBuilding:"o01Q",t1Melee:"ogrk",t1Range:"ohun",t1Mage:"odoc",t2Siege:"onzg",t3Air:"otbr",t4Art:"ocat",meleeUp:"Rolf",rangeUp:"Rows",magicUp:"Rowd",armorUp:"Rwdm",stenkaUp:"Ropm","research[0]":"R00I","research[1]":"R00J","research[2]":"R00K","research[3]":"R00L","research[4]":"R00M","research[5]":"R00N","research[6]":"R00O","research[7]":"R01U","research[8]":"R02L","bonus[0]":"oshy","bonus[1]":"npgf","bonus[2]":"ndrb","bonus[3]":"ocbw","bonus[4]":"ovln","bonus[5]":"h03C","bonus[6]":"nwc2","bonus[7]":"n01Y","bonus[8]":"ncbb","bonus[9]":"nwc1","bonus[10]":"otrb","bonus[11]":"nef0"},A19E:{auraPickId:"A0AL",raceInfoId:"A0O4",hero1:"Nplh",hero2:"Ucrl",hero3:"Nfir",hero4:"Uwar",castle1:"o00N",castle2:"o00O",castle3:"o00P",barrack1:"h007",barrack2:"h00P",barrack3:"h00O",barrack4:"h016",tower:"o017",bonusBuilding:"o01S",t1Melee:"n04Z",t1Range:"ndqn",t1Mage:"nerd",t2Siege:"nfel",t3Air:"ubsp",t4Art:"nina",meleeUp:"Rume",rangeUp:"Rubu",magicUp:"Ruba",armorUp:"Ruar",stenkaUp:"Ruex","research[0]":"Rucr","research[1]":"R00W","research[2]":"R00X","research[3]":"R00Y","research[4]":"R00Z","research[5]":"R010","research[6]":"R011","research[7]":"R01W","research[8]":"R04J","bonus[0]":"usap","bonus[1]":"ugrv","bonus[2]":"nmrf","bonus[3]":"bshi","bonus[4]":"h0BQ","bonus[5]":"nmra","bonus[6]":"u00R","bonus[7]":"ncnt","bonus[8]":"nmrb","bonus[9]":"uaod","bonus[10]":"nmrc","bonus[11]":"nef0"},A19F:{auraPickId:"A0AM",raceInfoId:"A0O6",hero1:"Opgh",hero2:"Nbbc",hero3:"Ofar",hero4:"Nman",castle1:"o00Q",castle2:"o00G",castle3:"o00R",barrack1:"h008",barrack2:"h00T",barrack3:"h00S",barrack4:"h018",tower:"o016",bonusBuilding:"o01U",t1Melee:"nchg",t1Range:"ngns",t1Mage:"nchw",t2Siege:"nchr",t3Air:"o03G",t4Art:"ninc",meleeUp:"Rusl",rangeUp:"Rura",magicUp:"Rupm",armorUp:"Rusm",stenkaUp:"Rugf","research[0]":"R018","research[1]":"R019","research[2]":"R01A","research[3]":"R01B","research[4]":"R01C","research[5]":"Rusp","research[6]":"R01D","research[7]":"R01Y","research[8]":"R02W","bonus[0]":"nef3","bonus[1]":"o04H","bonus[2]":"negm","bonus[3]":"nef4","bonus[4]":"nef5","bonus[5]":"nef6","bonus[6]":"nef2","bonus[7]":"unp1","bonus[8]":"ugol","bonus[9]":"unp2","bonus[10]":"ushp","bonus[11]":"nef0"},A19G:{auraPickId:"A0AO",raceInfoId:"A0O5",hero1:"Udea",hero2:"Nbrn",hero3:"Ulic",hero4:"Uktl",castle1:"o00K",castle2:"o00L",castle3:"o00M",barrack1:"h006",barrack2:"h00Q",barrack3:"h00R",barrack4:"h017",tower:"o018",bonusBuilding:"h03Y",t1Melee:"ugho",t1Range:"ucry",t1Mage:"unec",t2Siege:"uabo",t3Air:"ugar",t4Art:"umtw",meleeUp:"Ruwb",rangeUp:"Ruac",magicUp:"Rune",armorUp:"Rusf",stenkaUp:"Rufb","research[0]":"R012","research[1]":"Rupc","research[2]":"R014","research[3]":"R013","research[4]":"R015","research[5]":"R016","research[6]":"R017","research[7]":"R01X","research[8]":"R04H","bonus[0]":"h03J","bonus[1]":"h03K","bonus[2]":"h03D","bonus[3]":"h03M","bonus[4]":"h03N","bonus[5]":"h03O","bonus[6]":"h03P","bonus[7]":"h03R","bonus[8]":"h03S","bonus[9]":"h03E","bonus[10]":"h03U","bonus[11]":"nef0"},A19H:{auraPickId:"A0AJ",raceInfoId:"A0O8",hero1:"Edem",hero2:"Eevi",hero3:"Nngs",hero4:"HM0m",castle1:"o00T",castle2:"o00U",castle3:"o00S",barrack1:"h009",barrack2:"h00W",barrack3:"h00X",barrack4:"h01A",tower:"o01A",bonusBuilding:"o01W",t1Melee:"nmyr",t1Range:"nsnp",t1Mage:"nnsw",t2Siege:"nnrg",t3Air:"nwgs",t4Art:"nhyc",meleeUp:"Rnat",rangeUp:"Recb",magicUp:"Rnsw",armorUp:"Rnam",stenkaUp:"Reht","research[0]":"Repb","research[1]":"R01E","research[2]":"R01G","research[3]":"Reuv","research[4]":"Rews","research[5]":"R01F","research[6]":"R01H","research[7]":"R04W","research[8]":"R03Y","bonus[0]":"nshp","bonus[1]":"emow","bonus[2]":"nct1","bonus[3]":"etoa","bonus[4]":"nmrk","bonus[5]":"eate","bonus[6]":"nfv3","bonus[7]":"x012","bonus[8]":"n041","bonus[9]":"nfv0","bonus[10]":"etoe","bonus[11]":"nef0"},A19J:{auraPickId:"A213",raceInfoId:"A210",hero1:"O045",hero2:"O046",hero3:"O047",hero4:"O048",castle1:"o05B",castle2:"o05C",castle3:"o05D",barrack1:"o057",barrack2:"o058",barrack3:"o059",barrack4:"o05A",tower:"o056",bonusBuilding:"o05E",t1Melee:"o050",t1Range:"o051",t1Mage:"o052",t2Siege:"o053",t3Air:"o054",t4Art:"o055",meleeUp:"R081",rangeUp:"R082",magicUp:"R085",armorUp:"R083",stenkaUp:"R084","research[0]":"R08F","research[1]":"R087","research[2]":"R088","research[3]":"R089","research[4]":"R08G","research[5]":"R08B","research[6]":"R08C","research[7]":"R08D","research[8]":"R08E","bonus[0]":"o05V","bonus[1]":"o05L","bonus[2]":"o05M","bonus[3]":"o05J","bonus[4]":"o05H","bonus[5]":"o05S","bonus[6]":"o05F","bonus[7]":"o05Q","bonus[8]":"o05O","bonus[9]":"o05U","bonus[10]":"o05Y","bonus[11]":"nef0"},A19I:{auraPickId:"A18A",raceInfoId:"A189",hero1:"O041",hero2:"O042",hero3:"O043",hero4:"O044",castle1:"n02Y",castle2:"n02Z",castle3:"n030",barrack1:"n02S",barrack2:"n02T",barrack3:"n02U",barrack4:"n02V",tower:"o03O",bonusBuilding:"n031",t1Melee:"o03I",t1Range:"o03J",t1Mage:"o03K",t2Siege:"o03L",t3Air:"o03M",t4Art:"o03N",meleeUp:"R07A",rangeUp:"R07B",magicUp:"R07E",armorUp:"R07C",stenkaUp:"R07D","research[0]":"R07G","research[1]":"R07H","research[2]":"R07I","research[3]":"R07J","research[4]":"R07K","research[5]":"R07L","research[6]":"R07M","research[7]":"R07N","research[8]":"R07O","bonus[0]":"n032","bonus[1]":"n033","bonus[2]":"n034","bonus[3]":"n035","bonus[4]":"n036","bonus[5]":"n037","bonus[6]":"n038","bonus[7]":"n039","bonus[8]":"n03A","bonus[9]":"n03B","bonus[10]":"n03C","bonus[11]":"nef0"},A19K:{auraPickId:"A18B",raceInfoId:"A187",hero1:"E00J",hero2:"E00K",hero3:"E00M",hero4:"E00O",castle1:"e00E",castle2:"e00F",castle3:"e00G",barrack1:"h02N",barrack2:"h02U",barrack3:"h02V",barrack4:"h02W",tower:"o04M",bonusBuilding:"o04N",t1Melee:"n01N",t1Range:"n04C",t1Mage:"n04D",t2Siege:"n04E",t3Air:"n04F",t4Art:"n04G",meleeUp:"R02H",rangeUp:"R06J",magicUp:"R078",armorUp:"R076",stenkaUp:"R077","research[0]":"R090","research[1]":"R079","research[2]":"R07F","research[3]":"R07P","research[4]":"R07R","research[5]":"R07Z","research[6]":"R08M","research[7]":"R07X","research[8]":"R080","bonus[0]":"o04W","bonus[1]":"e00Q","bonus[2]":"e00S","bonus[3]":"e00V","bonus[4]":"e00W","bonus[5]":"e00Y","bonus[6]":"e015","bonus[7]":"e010","bonus[8]":"e013","bonus[9]":"h03G","bonus[10]":"n04R","bonus[11]":"nef0"},A19L:{auraPickId:"A1DT",raceInfoId:"A1EW",hero1:"N05K",hero2:"N05N",hero3:"N05L",hero4:"N05M",castle1:"n054",castle2:"n055",castle3:"n056",barrack1:"n05E",barrack2:"n05F",barrack3:"n05G",barrack4:"n05H",tower:"n05D",bonusBuilding:"n05I",t1Melee:"n057",t1Range:"n058",t1Mage:"n05A",t2Siege:"n059",t3Air:"n05B",t4Art:"n05C",meleeUp:"R0AA",rangeUp:"R0AE",magicUp:"R0AH",armorUp:"R0AF",stenkaUp:"R0AG","research[0]":"R0AJ","research[1]":"R0AK","research[2]":"R0AL","research[3]":"R0AN","research[4]":"R0AM","research[5]":"R0AO","research[6]":"R0AP","research[7]":"R0AQ","research[8]":"R0AS","bonus[0]":"n065","bonus[1]":"n05J","bonus[2]":"n05Z","bonus[3]":"n05Q","bonus[4]":"n061","bonus[5]":"n05S","bonus[6]":"n05U","bonus[7]":"n05V","bonus[8]":"n05X","bonus[9]":"n064","bonus[10]":"n066","bonus[11]":"nef0"}},codes:{}}];var ho=`
<h2 id="g-about">About the game</h2>
<p>Survival Chaos is a four-player free-for-all map. Each player has a fortress, towers and barracks. Armies spawn and march on their own while you run the economy: hire heroes and special units, buy upgrades, pick bonuses and auras. Whoever's fortress stands the longest wins.</p>
<p>Reborn is <b>Stvel</b>'s version of the map with its own balance and new races. It currently has 22 races in five factions: Alliance, Horde, Chaos, Ancients and Neutral.</p>

<h2 id="g-start">How to start playing</h2>
<ol class="steps">
  <li><div>Launch <b>Warcraft III Reforged</b> and open the Custom Games list.</div></li>
  <li><div>Find the <b>[RANKED] Survival Chaos #…</b> lobby. Our bot hosts it and the number goes up with every game. The map downloads automatically when you join.</div></li>
  <li><div>Wait for four players and play the match to the end. Leaving early counts as a loss.</div></li>
  <li><div>A couple of minutes after the game, the match shows up under Matches and your MMR on the ladder. Find yourself by your full BattleTag.</div></li>
</ol>

<h2 id="g-modes">Race pick modes</h2>
<dl class="dl">
  <dt>All Random</dt><dd>Random race, with the option to reroll.</dd>
  <dt>All Pick</dt><dd>Everyone picks their own race and bonus.</dd>
  <dt>Three Race Pick</dt><dd>Choose from three random races.</dd>
  <dt>Tournament Mode</dt><dd>Players take turns banning and picking races and bonuses.</dd>
</dl>
<h3>Modifiers</h3>
<dl class="dl">
  <dt>More Gold</dt><dd>No gold penalty in the middle and more income from several sources.</dd>
  <dt>Double Bonuses</dt><dd>Lets you pick a second bonus.</dd>
  <dt>Random Bonuses</dt><dd>All bonuses are random.</dd>
  <dt>Random Bans</dt><dd>Three random bonuses are banned.</dd>
</dl>

<h2 id="g-gold">Gold and neutral buildings</h2>
<p>Some gold arrives passively. Your fortress generates gold through its HP upgrade. The real power comes from neutral buildings: a <b>hero</b> or <b>siege unit</b> captures one when no enemies are nearby, and the first capture pays bonus gold. When the players closest to a building are destroyed, its gold drops and its special bonuses grow.</p>
<dl class="dl">
  <dt>Gold Mine, Metal Mine</dt><dd>More gold over time.</dd>
  <dt>Lumber Mill</dt><dd>Faster building HP regeneration.</dd>
  <dt>War Mill</dt><dd>More unit damage.</dd>
  <dt>Forge</dt><dd>More unit armor.</dd>
  <dt>Stone Quarry</dt><dd>More building armor.</dd>
  <dt>Marketplace</dt><dd>More hero damage and armor.</dd>
  <dt>Tavern</dt><dd>Faster unit attack rate.</dd>
  <dt>Goblin Laboratory</dt><dd>Lower enemy armor.</dd>
  <dt>Fountain of Mana</dt><dd>Faster building mana regeneration.</dd>
  <dt>Sacrificial Altar</dt><dd>Lower enemy damage.</dd>
  <dt>Workshop</dt><dd>More building damage.</dd>
</dl>

<h2 id="g-cmd">Chat commands</h2>
<dl class="dl">
  <dt><code>-end</code></dt><dd>Surrender and lose your base. Works after minute 30 or once your main building falls.</dd>
  <dt><code>-random</code></dt><dd>A random bonus plus 200 gold.</dd>
  <dt><code>-clearItem</code></dt><dd>Clear items on the ground across the map.</dd>
  <dt><code>-stats</code></dt><dd>Gold from research and the middle over recent minutes.</dd>
  <dt><code>-ng</code></dt><dd>Total gold earned minus units bought.</dd>
  <dt><code>-gm</code></dt><dd>Gold per minute.</dd>
  <dt><code>-gf / -gfm / -gn / -gs / -gh</code></dt><dd>Gold from fortress, middle, neutrals, salvage and heroes.</dd>
  <dt><code>-re</code></dt><dd>Your researches.</dd>
  <dt><code>-hk / -sk</code></dt><dd>Heroes and special units killed.</dd>
  <dt><code>-rank</code></dt><dd>Player rankings in game.</dd>
  <dt><code>-snoff / -snon</code></dt><dd>Turn shrine text off or on.</dd>
</dl>

<h2 id="g-rating">How the rating works</h2>
<p>After the game, every player's client reports the result. When the reports agree, the match becomes Confirmed and the MMR of all four players is updated. While reports are still arriving the match is Pending. Disputed and test games don't count.</p>
<p>Ranked MMR starts at 1500. Three completed ranked games qualify a player for the ladder. In the current winner-pool model, the winner receives three equal stakes; each losing player pays one identical stake. Finishing order among the losing players does not change their MMR loss. Equal exact ratings share a rank. Published API settlements are authoritative.</p>
<dl class="dl">
  <dt>Confirmed</dt><dd>Result verified and counted.</dd>
  <dt>Pending</dt><dd>Player reports are still being collected.</dd>
  <dt>Void</dt><dd>The result could not be confirmed; the game does not count.</dd>
  <dt>Unranked</dt><dd>Recorded, but does not affect MMR.</dd>
</dl>

<h2 id="g-credits">Credits</h2>
<p>Survival Chaos Reborn is by <b>Stvel</b>. The original Survival Chaos is by Sur5al. Several races were created or reworked by community members: Ksay, Yoba, Snupi, Artimenius1307, Crow, Balkron. Special thanks from the map: UselessLORD, SirCattus, Snupi, regint, ANIMON, vadym2006, Krabster123, Artimenius1307, Crow, Footman, Yoba_Drake, Captain_Pozorich, Arteamy, Kirian, Vordik.</p>
`;var fo=`
<h2 id="g-about">Об игре</h2>
<p>Survival Chaos — карта на четырёх игроков, каждый сам за себя. У каждого игрока есть крепость, башни и казармы. Армии появляются и идут в бой автоматически, а вы управляете экономикой: нанимаете героев и особых юнитов, покупаете улучшения, выбираете бонусы и ауры. Побеждает тот, чья крепость простоит дольше всех.</p>
<p>Reborn — версия карты от <b>Stvel</b> с собственным балансом и новыми расами. Сейчас в ней 22 расы в пяти фракциях: Альянс, Орда, Хаос, Древние и Нейтралы.</p>

<h2 id="g-start">Как начать играть</h2>
<ol class="steps">
  <li><div>Запустите <b>Warcraft III Reforged</b> и откройте список пользовательских игр (Custom Games).</div></li>
  <li><div>Найдите лобби <b>[RANKED] Survival Chaos #…</b>. Его создаёт наш бот, номер растёт с каждой игрой. Карта скачается автоматически при входе.</div></li>
  <li><div>Дождитесь четырёх игроков и сыграйте матч до конца. Выход до конца игры засчитывается как поражение.</div></li>
  <li><div>Через пару минут после игры матч появится в разделе «Матчи», а ваш MMR — в рейтинге. Найти себя можно по полному BattleTag.</div></li>
</ol>

<h2 id="g-modes">Режимы выбора рас</h2>
<dl class="dl">
  <dt>All Random</dt><dd>Случайная раса с возможностью переброса.</dd>
  <dt>All Pick</dt><dd>Каждый сам выбирает расу и бонус.</dd>
  <dt>Three Race Pick</dt><dd>Выбор из трёх случайных рас.</dd>
  <dt>Tournament Mode</dt><dd>Игроки по очереди банят и выбирают расы и бонусы.</dd>
</dl>
<h3>Модификации</h3>
<dl class="dl">
  <dt>More Gold</dt><dd>Нет штрафа к золоту в центре, больше дохода из разных источников.</dd>
  <dt>Double Bonuses</dt><dd>Можно взять второй бонус.</dd>
  <dt>Random Bonuses</dt><dd>Все бонусы выбираются случайно.</dd>
  <dt>Random Bans</dt><dd>Три случайных бонуса запрещены.</dd>
</dl>

<h2 id="g-gold">Золото и нейтральные здания</h2>
<p>Немного золота приходит само. Крепость приносит золото за счёт улучшения её здоровья. Главный источник силы — нейтральные здания: их захватывает <b>герой</b> или <b>осадный юнит</b>, если рядом нет врагов. Первый захват даёт бонусное золото. Если ближайшие к зданию игроки уничтожены, доход с него падает, а особые бонусы растут.</p>
<dl class="dl">
  <dt>Gold Mine, Metal Mine</dt><dd>Приносят больше золота со временем.</dd>
  <dt>Lumber Mill</dt><dd>Ускоряет регенерацию здоровья зданий.</dd>
  <dt>War Mill</dt><dd>Увеличивает урон юнитов.</dd>
  <dt>Forge</dt><dd>Увеличивает броню юнитов.</dd>
  <dt>Stone Quarry</dt><dd>Увеличивает броню зданий.</dd>
  <dt>Marketplace</dt><dd>Увеличивает урон и броню героев.</dd>
  <dt>Tavern</dt><dd>Ускоряет атаку юнитов.</dd>
  <dt>Goblin Laboratory</dt><dd>Снижает броню врагов.</dd>
  <dt>Fountain of Mana</dt><dd>Ускоряет регенерацию маны зданий.</dd>
  <dt>Sacrificial Altar</dt><dd>Снижает урон врагов.</dd>
  <dt>Workshop</dt><dd>Увеличивает урон зданий.</dd>
</dl>

<h2 id="g-cmd">Команды в чате</h2>
<dl class="dl">
  <dt><code>-end</code></dt><dd>Сдаться и потерять базу. Работает после 30-й минуты или после потери главного здания.</dd>
  <dt><code>-random</code></dt><dd>Случайный бонус и 200 золота сверху.</dd>
  <dt><code>-clearItem</code></dt><dd>Убрать предметы с земли по всей карте.</dd>
  <dt><code>-stats</code></dt><dd>Золото с исследований и центра за последние минуты.</dd>
  <dt><code>-ng</code></dt><dd>Всё заработанное золото за вычетом купленных юнитов.</dd>
  <dt><code>-gm</code></dt><dd>Золото в минуту.</dd>
  <dt><code>-gf / -gfm / -gn / -gs / -gh</code></dt><dd>Золото с крепости, центра, нейтральных зданий, утилизации и героев.</dd>
  <dt><code>-re</code></dt><dd>Список исследований.</dd>
  <dt><code>-hk / -sk</code></dt><dd>Убитые герои и особые юниты.</dd>
  <dt><code>-rank</code></dt><dd>Рейтинг игроков прямо в игре.</dd>
  <dt><code>-snoff / -snon</code></dt><dd>Выключить или включить текст святилищ.</dd>
</dl>

<h2 id="g-rating">Как считается рейтинг</h2>
<p>После игры каждый участник присылает результат матча. Когда отчёты сходятся, матч получает статус «Подтверждён», и MMR всех четырёх игроков пересчитывается. Пока отчёты собираются, матч в статусе «Ожидает». Спорные и тестовые игры в рейтинг не идут.</p>
<p>Ranked MMR starts at 1500. Three completed ranked games qualify a player for the ladder. In the current winner-pool model, the winner receives three equal stakes; each losing player pays one identical stake. Finishing order among the losing players does not change their MMR loss. Equal exact ratings share a rank. Published API settlements are authoritative.</p>
<dl class="dl">
  <dt>Подтверждён</dt><dd>Результат проверен и учтён в рейтинге.</dd>
  <dt>Ожидает</dt><dd>Отчёты игроков ещё собираются.</dd>
  <dt>Аннулирован</dt><dd>Результат не удалось подтвердить, игра не учтена.</dd>
  <dt>Вне рейтинга</dt><dd>Игра записана, но не влияет на MMR.</dd>
</dl>

<h2 id="g-credits">Авторы</h2>
<p>Карта Survival Chaos Reborn — <b>Stvel</b>. Оригинальная Survival Chaos — Sur5al. Отдельные расы созданы и переработаны участниками сообщества: Ksay, Yoba, Snupi, Artimenius1307, Crow, Balkron. Благодарности из карты: UselessLORD, SirCattus, Snupi, regint, ANIMON, vadym2006, Krabster123, Artimenius1307, Crow, Footman, Yoba_Drake, Captain_Pozorich, Arteamy, Kirian, Vordik.</p>
`;window.GAMEDATA={};window.GAMEDATA.raceObjects=po;window.GAMEDATA.catalogBuilds=mo;window.GAMEDATA.raceHeroes=Object.assign({},go);window.GAMEDATA.cols=uo;window.GAMEDATA.cell=co;window.GAMEDATA.codes=Object.assign({},lo,io,oo,ro,so,to,ao,no,eo,Xr);window.GAMEDATA.races=Object.assign({},Qr,Zr);window.GAMEDATA.lines_ru=Object.assign({},Jr);window.GAMEDATA.factions_ru=Object.assign({},Yr);window.GAMEDATA.diff_ru=Object.assign({},_r);window.I18N={};window.I18N.ru=Object.assign({},qr,zr,Kr);window.I18N.en=Object.assign({},jr,Nr,Ir);window.GUIDE={en:ho,ru:fo};var bo="survival-chaos",et=Object.freeze({"survival-chaos":Object.freeze({id:"survival-chaos",name:"Survival Chaos",active:!0})});function vo(H){let m=new URLSearchParams(H).get("game");return et[m]?.active?m:bo}function fd(H,m,T){let C=new URL(H,T);if(["w3battle.net","www.w3battle.net","api.w3battle.net"].includes(C.hostname)&&C.pathname.startsWith("/exports/daily/")){let L=new URL(T);C.protocol=L.protocol,C.host=L.host}return C.origin===T&&/^\/(?:chat|forum|admin|season|streams|tournaments)(?:\/|$)/.test(C.pathname)&&C.searchParams.set("game",et[m]?.active?m:bo),C.href}function ko(H,m,T){return(C,L={})=>H(fd(C,m,T),{...L,signal:L.signal||AbortSignal.timeout(15e3)})}var nt=H=>String(H??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[m]),ss=H=>typeof H=="string"&&/^[A-Z]{2}$/.test(H)?H:null,_n=H=>String(H||"").toLowerCase();function Ro(H,m="en"){let T=ss(H);if(!T)return"";let C=T;try{C=new Intl.DisplayNames([m],{type:"region"}).of(T)}catch{}return`<img class="cflag" src="/assets/flags-v1/${T.toLowerCase()}.svg" width="20" height="15" alt="${nt(C)}" title="${nt(C)}" loading="lazy">`}function So(H,m,T="en"){let C=String(H||"");return C?`<span class="player-label" data-player-tag="${nt(C)}"><span data-country-flag>${Ro(m,T)}</span><span class="player-name">${nt(C.split("#")[0])}</span></span>`:"—"}function yo({fetcher:H,now:m=Date.now,language:T=()=>"en",ttl:C=3e5}){let L=new Map,Re=new Map,a=null;function Se(te,N){te&&ss(N)&&L.set(_n(te),{code:N,at:m()})}function ae(te){let N=L.get(_n(te));return N&&m()-N.at<C?N:null}function Le(te,N){if(!te.isConnected)return;let K=te.querySelector("[data-country-flag]");if(!K)return;let ge=Ro(N,T());K.innerHTML!==ge&&(K.innerHTML=ge),te.dataset.countryHydrated=String(m())}async function d(){let te=[...Re.values()];Re.clear();try{for(let N=0;N<te.length;N+=50){let K=te.slice(N,N+50),ge=new URLSearchParams;K.forEach(Ce=>ge.append("tag",Ce.tag));try{let Ce=await H("/community/players?"+ge,{headers:{Accept:"application/json"}});if(!Ce.ok)throw new Error("country_lookup_failed");let le=await Ce.json();if(!Array.isArray(le.players))throw new Error("invalid_country_response");let Yn=new Map(le.players.map(vn=>[_n(vn.battletag),ss(vn.country_code)]));for(let vn of K){let ze=Yn.get(_n(vn.tag))||null;L.set(_n(vn.tag),{code:ze,at:m()}),vn.labels.forEach(qe=>Le(qe,ze))}}catch{K.forEach(Ce=>Ce.labels.forEach(le=>{le.dataset.countryHydrated=String(m()-C+3e4)}))}}}finally{a=null,Re.size&&(a=Promise.resolve().then(d))}}function fe(te){for(let N of te.querySelectorAll(".player-label[data-player-tag]")){if(N.dataset.countryHydrated&&m()-Number(N.dataset.countryHydrated)<C)continue;let K=N.dataset.playerTag,ge=ae(K);if(ge){Le(N,ge.code);continue}if(!K||!K.includes("#")){Le(N,null);continue}let Ce=_n(K),le=Re.get(Ce)||{tag:K,labels:new Set};le.labels.add(N),Re.set(Ce,le),N.dataset.countryHydrated=String(m())}return Re.size&&!a&&(a=Promise.resolve().then(d)),a||Promise.resolve()}return{remember:Se,lookup:ae,hydrate:fe}}var bd=Object.freeze({UP_FORT2:"castle2",UP_FORT3:"castle3",UP_BARRACK2:"barrack2",UP_BARRACK3:"barrack3",UP_BARRACK4:"barrack4"});function Ao(H,m,T,C,L=[]){let Re=bd[H[1]];if(!Re)return H[2];let a=m.find(ae=>ae.slot===H[0])?.race;for(let ae of L){if(ae===H)break;ae[0]===H[0]&&ae[3]<=H[3]&&(ae[1]==="INITIAL_RACE"||ae[1]==="REPICK_RACE")&&(a=ae[2])}let Se=T[a]?.[Re];return Se&&C[Se]?Se:H[2]}var wo={UP_FORT2:"castle2",UP_FORT3:"castle3",UP_BARRACK2:"barrack2",UP_BARRACK3:"barrack3",UP_BARRACK4:"barrack4"};function vd(H,m){let T=m.at(-1),C=H.tl?.e||[],L=m.filter(Re=>{let a=Object.fromEntries(H.players.map(Se=>[Se.slot,Se.initRace||Se.race]));for(let Se of C){let[ae,Le,d]=Se;(Le==="INITIAL_RACE"||Le==="REPICK_RACE")&&(a[ae]=d);let fe=Re.races[a[ae]];if(fe&&(wo[Le]&&fe[wo[Le]]!==d||Le==="PICK_BONUS"&&!Object.entries(fe).some(([te,N])=>te.startsWith("bonus[")&&N===d)))return!1}for(let Se of H.players){let ae=Re.races[Se.race];if(ae&&Se.bonus.some(Le=>!Object.entries(ae).some(([d,fe])=>d.startsWith("bonus[")&&fe===Le)))return!1}return!0});return L.length===1?L[0]:L.find(Re=>Re.map.endsWith(`_${H.ver}.w3x`))||L.at(-1)||T}function Mo(H,m){let T=vd(H,m),C=L=>T.codes[L]||L;H.catalogBuild=T.id;for(let L of H.players)L.rawBonus=[...L.bonus],L.rawAura=L.aura,L.rawUltimate=L.ult,L.bonus=L.bonus.map(C),L.aura=C(L.aura),L.ult=C(L.ult);return H.tl&&(H.tl.e=H.tl.e.map(L=>[L[0],L[1],C(L[2]),L[3],L[2]])),H}(function(){"use strict";let H=window.GAMEDATA,m=(e,n=document)=>n.querySelector(e),T=m("#app"),C={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,n){try{localStorage.setItem(e,n)}catch{}}},L=C.get("lang")||"en";window.I18N[L]||(L="en");let Re=()=>window.I18N[L];function a(e,n){let t=e.split(".").reduce((s,r)=>s==null?s:s[r],Re());return typeof t!="string"?e:(n&&(t=t.replace(/\{(\w+)\}/g,(s,r)=>n[r]!=null?n[r]:"")),t)}let Se=["system","light","dark"],ae=C.get("theme")||"system";function Le(){ae==="system"?document.documentElement.removeAttribute("data-theme"):document.documentElement.setAttribute("data-theme",ae)}Le();let d=e=>String(e??"").replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n]),fe=()=>L==="ru"?"ru-RU":"en-GB",te=e=>new Intl.NumberFormat(fe()).format(e),N=(e,n)=>n?Math.round(e/n*1e3)/10:0,K=e=>e==null||isNaN(e)?"—":`${String(e).replace(".",L==="ru"?",":".")}%`;function ge(e,n){if(e==null||!isFinite(e)||e<=0)return"—";let t=Math.round(e/1e3),s=Math.floor(t/60),r=t%60;return`${n?"~":""}${s}:${String(r).padStart(2,"0")}`}let Ce=e=>e?`${Math.round(e/6e4)} ${a("common.min")}`:"—";function le(e,n=!0){if(!e)return"—";let t=new Date(e.replace(" ","T")+(/[zZ]|[+-]\d\d:?\d\d$/.test(e)?"":"Z"));return isNaN(t)?"—":new Intl.DateTimeFormat(fe(),n?{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}:{day:"numeric",month:"short"}).format(t)}function Yn(e){let n=new Date(e),t=(Date.now()-n)/1e3;if(!isFinite(t)||t<0)return le(e);let s=new Intl.RelativeTimeFormat(fe(),{numeric:"auto"});return t<3600?s.format(-Math.max(1,Math.round(t/60)),"minute"):t<86400?s.format(-Math.round(t/3600),"hour"):t<86400*7?s.format(-Math.round(t/86400),"day"):le(e,!1)}let vn=e=>e&&/^[A-Z]{2}$/.test(e)?String.fromCodePoint(...[...e].map(n=>127397+n.charCodeAt(0))):"",ze=e=>d(String(e||"").split("#")[0]),qe=e=>{let n=String(e||"").indexOf("#");return n>0?d(e.slice(n)):""},at=e=>H.races[e].en.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),Uo=e=>H.races&&H.races[e]?e:Object.keys(H.races||{}).find(n=>at(n)===String(e||"").toLowerCase()),P=(...e)=>"/"+(e[0]==="race"&&H.races&&H.races[e[1]]?[e[0],at(e[1]),...e.slice(2)]:e).map(n=>encodeURIComponent(n)).join("/"),He=()=>location.pathname,Jn=e=>({eu:"eu",us:"us",americas:"us",kr:"kr",asia:"kr",cn:"cn"})[e]||"unknown",$o=["ladder","matches","match","player","races","race","stats","guide","me","forum","admin","tournaments","tournament","lab"];function rs(e){if(typeof e!="string"||!e.startsWith("/")||e.startsWith("//"))return!1;let n=e.slice(1).split(/[/?#]/)[0];return n===""||$o.includes(n)}function be(e,n){let t=String(e||"/").replace(/^#\/?/,"/");if(!rs(t))return void location.assign(t);let s=t.replace(/[?#].*$/,"")+location.search;(s!==location.pathname+location.search||n)&&history[n?"replaceState":"pushState"](null,"",s),window.dispatchEvent(new Event("w3l:route"))}function x(e){if(!e)return"—";let n=H.races[e];if(n)return L==="ru"?n.ru:n.en;let t=H.codes[e];return t?t.n:e}function j(e,n=32,t){let s=H.codes[e],r=n===32?"":` s${n}`,o=d(t||x(e));if(!s||s.i==null)return`<span class="ic blank${r}" title="${o}" role="img" aria-label="${o}">${d(Zn(x(e)))}</span>`;let i=s.i%H.cols,l=Math.floor(s.i/H.cols);return`<span class="ic${r}" role="img" aria-label="${o}" title="${o}" style="background-size:${H.cols*n}px auto;background-position:-${i*n}px -${l*n}px"></span>`}function Zn(e){let n=String(e||"?").replace(/\(.*?\)/g,"").split(/[\s'-]+/).filter(t=>/^[\p{L}\d]/u.test(t));return((n[0]||"?")[0]+(n[1]?n[1][0]:(n[0]||"")[1]||"")).toUpperCase()}let Hn=e=>e==null||isNaN(e)?"—":e.toFixed(2).replace(".",L==="ru"?",":"."),X=(e,n)=>String(e||"").toLowerCase()===String(n||"").toLowerCase();function os(e,n){if(!n)return[0,0];let t=1.96,s=e/n,r=1+t*t/n,o=(s+t*t/(2*n))/r,i=t*Math.sqrt(s*(1-s)/n+t*t/(4*n*n))/r;return[Math.max(0,o-i)*100,Math.min(1,o+i)*100]}let Qn=864e5,kn=()=>Date.now();function tt(e){let n=new Date(Lo(e));if(isNaN(n))return"—";let t=s=>String(s).padStart(2,"0");return`${t(n.getDate())}.${t(n.getMonth()+1)} ${t(n.getHours())}:${t(n.getMinutes())}`}function Lo(e){return e?Date.parse(e.replace(" ","T")+(/[zZ]|[+-]\d\d:?\d\d$/.test(e)?"":"Z")):NaN}let cn={START:1500,MIN_GAMES:3,TZ_OFFSET_HOURS:0},st=vo(location.search),re=ko(window.fetch.bind(window),st,location.origin),rt=yo({fetcher:re,language:()=>L});function z(e,n){let t=n||pe&&pe.find(s=>X(s.tag,e))?.cc||Tn.get(String(e||"").toLowerCase())?.country_code;return rt.remember(e,t),So(e,rt.lookup(e)?.code,L)}function en(e){try{let n=new URL(e,location.origin);return["https:","http:"].includes(n.protocol)?n.href:""}catch{return""}}function Ho(){let e=m("#game-selector");e&&(e.innerHTML=Object.values(et).filter(n=>n.active).map(n=>'<option value="'+d(n.id)+'">'+d(n.name)+"</option>").join(""),e.value=st,e.onchange=()=>{let n=new URL(location.href);n.searchParams.set("game",e.value),location.assign(n.href)})}let ot=new Map;function is(e,n){return!n||n.revision!==void 0||!ot.has(e)?n:{...n,revision:ot.get(e)}}function it(e,n){Number.isSafeInteger(n?.revision)&&ot.set(e,n.revision)}function fa(e){return["revision_conflict","revision_required"].includes(e?.message)?"This record changed. Reload the page, review the latest values, and try again.":null}let Po=e=>L==="ru"&&H.lines_ru[e]||e;function ls(e){return e?Date.parse(e.replace(" ","T")+(/[zZ]|[+-]\d\d:?\d\d$/.test(e)?"":"Z")):NaN}let Pn={w3c:"W3C ",custom:"Custom "},un=e=>(Pn[e.src]||"")+"#"+(e.num??""),ds=e=>Pn[e.src]?un(e):e.num;function Xn(e){let n=/^(?:(w3c|w3champions?|custom)(?:\s+game)?\s*:?\s*)?#?\s*(\d+)$/i.exec(String(e??"").trim());return n&&{src:n[1]?/^w3c/i.test(n[1])?"w3c":"custom":"bot",num:n[2]}}let ba=(e,n)=>!!n&&(e.src||"bot")===n.src&&String(e.num)===n.num;function Bo(e){let n=e.statistics&&e.statistics.status!=="missing"&&e.statistics.players?e.statistics:null,t={};n&&n.players.forEach(o=>t[o.slot]=o);let s=e.players.map(o=>{let i=t[o.slot]||{};return{slot:o.slot,tag:o.battletag,region:o.battle_net_region,result:o.result,cc:o.country_code||null,w3c:Number.isFinite(o.w3c_mmr_before)&&Number.isFinite(o.w3c_mmr_after)?[o.w3c_mmr_before,o.w3c_mmr_after-o.w3c_mmr_before]:null,race:i.race||null,bonus:i.bonus||[],aura:i.aura||null,ult:i.ultimate||null,place:i.place||null,alive:i.time_alive_ms||null,rerolls:i.rerolls||0,initRace:i.initial_race||null,rerollRaces:i.reroll_races||[]}}),r=e.timeline&&e.timeline.events&&e.timeline.events.length?{st:e.timeline.status,e:e.timeline.events.map(o=>[o.slot,o.type,o.id,o.time])}:null;return To(Mo({id:e.id,num:e.game_number,src:e.source||"bot",name:e.game_name,ver:e.map_version,status:e.status,start:e.started_at||e.created_at,end:e.finalized_at,dur:n?n.duration_ms:null,winner:n?n.winner_slot:null,hasStats:!!n,replay:e.replay_url?en(e.replay_url):null,tl:r,players:s},H.catalogBuilds))}function To(e){let n=e.players.filter(t=>t.result==="WIN");if(e.status==="validated"?e.winner=n.length===1?n[0].slot:null:e.status==="void"||e.status==="disputed"?e.winner=null:e.winner==null&&n.length===1&&(e.winner=n[0].slot),e.players.forEach(t=>{!t.place&&t.slot===e.winner&&(t.place=1)}),e.players.sort((t,s)=>(t.place||9)-(s.place||9)||t.slot-s.slot),e.t=ls(e.start),!e.dur&&e.start&&e.end){let t=ls(e.end)-e.t;t>6e4&&t<4*36e5&&(e.dur=t,e.durApprox=!0)}return e.races=e.players.map(t=>t.race).filter(Boolean),e}let Rn=(()=>{let e=null;function n(){return e||(e=new Promise((t,s)=>{try{let r=indexedDB.open("w3ladder",1);r.onupgradeneeded=()=>r.result.createObjectStore("kv"),r.onsuccess=()=>t(r.result),r.onerror=()=>s(r.error)}catch(r){s(r)}})),e}return{async get(t){try{let s=await n();return await new Promise(r=>{let o=s.transaction("kv").objectStore("kv").get(t);o.onsuccess=()=>r(o.result),o.onerror=()=>r(void 0)})}catch{return}},async set(t,s){try{(await n()).transaction("kv","readwrite").objectStore("kv").put(s,t)}catch{}}}})();async function Sn(e,n){let t=await re(e,Object.assign({headers:{Accept:"application/json"}},n));if(!t.ok&&t.status!==304){let s=new Error("HTTP "+t.status);throw s.status=t.status,s}return t}let W={all:null,done:!1,loading:null,daysTotal:0,daysLoaded:0,onUpdate:null},va=null;Object.defineProperty(W,"list",{get(){return this.all?typeof On=="function"&&On()?this.all:((!va||va.all!==this.all)&&(va={all:this.all,list:this.all.filter(n=>n.status!=="void")}),va.list):this.all},set(e){this.all=e}});function ka(e,n){let t=[...e.values()].map(Bo).sort((s,r)=>r.t-s.t);W.list=t,W.done=n,n&&W.fullResolve(t),W.onUpdate&&W.onUpdate()}function me(e){W.loading||(W.done=!1,W.fullP=new Promise((t,s)=>{W.fullResolve=t,W.fullReject=s}),W.fullP.catch(()=>{}),W.loading=new Promise((t,s)=>{let r=!1,o=()=>{!r&&W.list&&(r=!0,t(W.list))};(async()=>{let i=new Map,l=await Rn.get("idx");if(l){for(let v of l.days){let S=await Rn.get("day:"+v.date);S&&S.data.matches.forEach(R=>i.set(R.id,R))}i.size&&(ka(i,!1),o())}let c;try{c=await(await Sn("/exports/daily/index.json",{cache:"no-cache"})).json()}catch(v){if(i.size){W.stale=!0,ka(i,!0),o();return}throw v}let g=(c.days||[]).slice().sort((v,S)=>v.date<S.date?1:-1);W.revision=c.revision,W.daysTotal=g.length,W.daysLoaded=0;let h=l&&l.revision===c.revision,p=new Map,u=0,f=!1;async function y(){for(;u<g.length;){let v=g[u++],S="day:"+v.date,R=await Rn.get(S);try{if(R&&h)R.data.matches.forEach(b=>p.set(b.id,b));else{let b=await Sn(v.url,{headers:R&&R.etag?{"If-None-Match":R.etag,Accept:"application/json"}:{Accept:"application/json"}}),k;b.status===304&&R?k=R.data:(k=await b.json(),Rn.set(S,{etag:b.headers.get("ETag"),data:k})),k.matches.forEach(A=>p.set(A.id,A))}}catch{f=!0,R&&R.data.matches.forEach(b=>p.set(b.id,b))}W.daysLoaded++,!r&&p.size&&(ka(p,!1),o())}}if(await Promise.all([y(),y(),y(),y()]),f||await Rn.set("idx",{revision:c.revision,days:g.map(v=>({date:v.date}))}),f&&!p.size&&g.length)throw new Error("match_data_unavailable");W.stale=f,ka(p,!0),o()})().catch(i=>{W.fullReject(i),W.loading=null,r||s(i)})}));let n=W.fullP;return(e?W.loading.then(()=>n):W.loading).then(()=>W.list)}let cs=e=>({rank:e.rank,tag:e.battletag,wins:e.wins,losses:e.losses,games:e.games,mmr:e.mmr,prov:e.provisional,cc:e.country_code,region:e.battle_net_region,wr:e.winrate}),pe=null,lt=0;async function De(){if(pe&&Date.now()-lt<6e4)return pe;try{let n=JSON.parse(sessionStorage.getItem("lb")||"null");if(n&&Date.now()-n.at<6e4)return lt=n.at,pe=n.rows}catch{}let e=[];for(let n=1;n<=200;n++){let t=await(await Sn(`/v1/leaderboard?limit=100&page=${n}`)).json();if(t.players.forEach(s=>e.push(cs(s))),!t.pagination||n>=t.pagination.total_pages)break}try{sessionStorage.setItem("lb",JSON.stringify({at:Date.now(),rows:e}))}catch{}return lt=Date.now(),pe=e}async function Co(e){let n=(await De().catch(()=>[])).find(t=>X(t.tag,e));try{let t=await(await Sn("/v1/players?battletag="+encodeURIComponent(e))).json();return{rank:t.rank,tag:t.battletag,wins:t.wins,losses:t.losses,games:t.games,mmr:t.mmr,prov:t.provisional,cc:t.country_code,region:t.battle_net_region||n&&n.region,wr:t.winrate,w3c:t.w3c&&t.w3c.mmr_games?{mmr:t.w3c.mmr,rank:t.w3c.rank,wins:t.w3c.wins,losses:t.w3c.losses,games:t.w3c.games,wr:t.w3c.winrate,prov:t.w3c.provisional}:null}}catch(t){if(t.status===404||t.status===400)return n||null;if(n)return n;throw t}}function gn(e){let n=new Map;return e.forEach(t=>t&&n.set(t,(n.get(t)||0)+1)),[...n.entries()].sort((t,s)=>s[1]-t[1])}function Bn(e){let n={};Object.keys(H.races).forEach(s=>n[s]={picks:0,wins:0,placeSum:0,placeN:0,aliveSum:0,aliveN:0,places:[0,0,0,0]});let t=0;return e.forEach(s=>{s.hasStats&&s.players.forEach(r=>{if(!r.race||!n[r.race])return;let o=n[r.race];t++,o.picks++,r.place===1&&o.wins++,r.place&&(o.placeSum+=r.place,o.placeN++,o.places[r.place-1]++),r.alive&&(o.aliveSum+=r.alive,o.aliveN++)})}),Object.values(n).forEach(s=>{s.wr=s.picks?N(s.wins,s.picks):null,s.place=s.placeN?s.placeSum/s.placeN:null,s.alive=s.aliveN?s.aliveSum/s.aliveN:null,s.ci=os(s.wins,s.picks)}),{R:n,total:t}}function Ra(e,n){let t=new Map;return e.forEach(s=>{s.hasStats&&s.players.forEach(r=>{(n==="bonus"?r.bonus:[n==="aura"?r.aura:r.ult]).forEach(o=>{if(!o)return;let i=t.get(o)||{picks:0,wins:0,placeSum:0,placeN:0};i.picks++,r.place===1&&i.wins++,r.place&&(i.placeSum+=r.place,i.placeN++),t.set(o,i)})})}),[...t.entries()].map(([s,r])=>({c:s,picks:r.picks,wins:r.wins,wr:N(r.wins,r.picks),place:r.placeN?r.placeSum/r.placeN:null,ci:os(r.wins,r.picks)}))}function us(e){let n={},t={};return e.forEach(s=>{if(!s.hasStats)return;let r=s.players.filter(o=>o.race&&o.place);for(let o of r)for(let i of r){if(o===i||o.race===i.race)continue;let l=o.race+"|"+i.race;t[l]=(t[l]||0)+1,o.place<i.place&&(n[l]=(n[l]||0)+1)}}),{W:n,N:t}}function Do(e,n){let t=n.filter(R=>R.players.some(b=>X(b.tag,e))),s=R=>R.players.find(b=>X(b.tag,e)),r=t.map(R=>({m:R,p:s(R)})),o=r.filter(R=>R.p.place&&R.m.hasStats),i=[0,0,0,0];o.forEach(R=>i[R.p.place-1]++);let l=o.length?o.reduce((R,b)=>R+b.p.place,0)/o.length:null,c=o.filter(R=>R.p.alive),g=c.length?c.reduce((R,b)=>R+b.p.alive,0)/c.length:null,h={};o.forEach(R=>{let b=h[R.p.race]||(h[R.p.race]={n:0,w:0,ps:0});b.n++,R.p.place===1&&b.w++,b.ps+=R.p.place});let p=Object.entries(h).map(([R,b])=>({c:R,n:b.n,w:b.w,wr:N(b.w,b.n),place:b.ps/b.n})).sort((R,b)=>b.n-R.n||R.place-b.place),u={};o.forEach(R=>R.p.bonus.forEach(b=>{let k=u[b]||(u[b]={n:0,w:0,ps:0});k.n++,R.p.place===1&&k.w++,k.ps+=R.p.place}));let f=Object.entries(u).map(([R,b])=>({c:R,n:b.n,w:b.w,wr:N(b.w,b.n),place:b.ps/b.n})).sort((R,b)=>b.n-R.n||R.place-b.place),y={};r.forEach(({m:R,p:b})=>R.players.forEach(k=>{if(X(k.tag,e))return;let A=y[k.tag]||(y[k.tag]={tag:k.tag,n:0,up:0,down:0});A.n++;let B=b.place||(b.result==="WIN"?1:null),M=k.place||(k.result==="WIN"?1:null);B&&M?B<M?A.up++:M<B&&A.down++:b.result==="WIN"?A.up++:k.result==="WIN"&&A.down++}));let v=Object.values(y).sort((R,b)=>b.n-R.n||b.up-b.down-(R.up-R.down)),S=r.filter(R=>R.p.result==="WIN"||R.p.result==="LOSS").slice(0,10);return{mine:t,rows:r,placed:o,places:i,avgPlace:l,avgAlive:g,raceList:p,bonusList:f,rivals:v,form:S,realTag:r.length?r[0].p.tag:e}}let Sa=new Map,dt=[],gs=6e4,ct=0;function ps(){for(;ct<4&&dt.length;){let e=dt.shift();ct++,e().finally(()=>{ct--,ps()})}}function ut(e){let n=W.revision??null,t=Sa.get(e);if(t&&t.revision===n&&Date.now()-t.at<gs)return t.promise;let s={at:Date.now(),revision:n,promise:null};return s.promise=new Promise(r=>{dt.push(async()=>{try{let o="rc-v2:"+e,i=await Rn.get(o);if(i&&i.revision===n&&Date.now()-i.at<gs){s.at=i.at,r(i.value);return}let l=await re("/v1/matches/"+encodeURIComponent(e),{headers:{Accept:"application/json"},cache:"no-cache"});if(!l.ok){Sa.delete(e),r(null);return}let c=await l.json(),g={};if(c.status==="validated")for(let p of c.players||[])Number.isFinite(p.mmr_before)&&Number.isFinite(p.mmr_change)&&(g[p.slot]=[p.mmr_before,p.mmr_change]);let h=Object.keys(g).length?g:null;s.at=Date.now(),await Rn.set(o,{value:h,revision:n,at:s.at}),r(h)}catch{Sa.delete(e),r(null)}}),ps()}),Sa.set(e,s),s.promise}async function ms(e,n,t=60){let s=n.filter(r=>r.status==="validated"&&r.players.some(o=>X(o.tag,e))).slice(0,t);return(await Promise.all(s.map(r=>ut(r.id).then(o=>({m:r,r:o}))))).map(({m:r,r:o})=>{let i=r.players.find(c=>X(c.tag,e)),l=o&&o[i.slot];return l?{m:r,before:l[0],change:l[1],after:l[0]+l[1],win:i.result==="WIN"}:null}).filter(Boolean).sort((r,o)=>r.m.t-o.m.t)}let hs=["ladder","w3c"],we={cur:C.get("pool")==="w3c"?"w3c":"ladder",lb:{},at:{}},yn=e=>e&&e.src==="w3c"?"w3c":"ladder",ya=e=>yn(e)===we.cur;async function pn(e=we.cur){if(e!=="w3c")return De();if(we.lb.w3c&&Date.now()-we.at.w3c<6e4)return we.lb.w3c;let n=[];for(let t=1;t<=200;t++){let s=await(await Sn(`/v1/leaderboard?pool=w3c&limit=100&page=${t}`)).json();if(s.players.forEach(r=>n.push(cs(r))),!s.pagination||t>=s.pagination.total_pages)break}return we.at.w3c=Date.now(),we.lb.w3c=n}let Vo=e=>yn(e)==="w3c"?we.lb.w3c||null:pe;function mn(){return`<div class="poolbar"><span class="lbl" aria-hidden="true">${a("pool.label")}</span><div class="seg poolsw" role="radiogroup" aria-label="${d(a("pool.label"))}" title="${d(a("pool.hint"))}">${hs.map(e=>`<button type="button" role="radio" data-pool="${e}" aria-checked="${we.cur===e}" aria-pressed="${we.cur===e}">${a("pool."+e)}</button>`).join("")}</div></div>`}function Eo(e){if(!hs.includes(e)||e===we.cur)return;we.cur=e,C.set("pool",e);let n=window.scrollY||0;_(),[60,400,1200].forEach(t=>setTimeout(()=>window.scrollY<n&&window.scrollTo(0,n),t))}document.addEventListener("click",e=>{let n=e.target.closest&&e.target.closest("[data-pool]");n&&(e.preventDefault(),Eo(n.dataset.pool))});function Aa(e){let n={validated:"ok",reported:"ok",pending:"wait",void:"bad",disputed:"bad",untracked:"off"}[e]||"off",t=a("status."+e);return`<span class="pill ${n}">${d(t==="status."+e?e:t)}</span>`}function gt(e){return e?`<span class="place p${e}" aria-label="${a("match.place")} ${e}">${e}</span>`:""}function pt(e){return e&&e<=3?`<span class="medal m${e}" title="#${e}">${e}</span>`:""}let J=()=>`<div class="loading"><span class="spin" aria-hidden="true"></span>${a("common.loading")}</div>`,de=()=>`<div class="empty err">${a("common.error")}</div>`;function ea(){return""}function Go(){return W.stale?'<p class="note">Some match data could not be refreshed. Showing available records.</p>':W.done||!W.daysTotal?"":`<p class="note" id="loadnote">${a("common.loadingDays",{a:W.daysLoaded,b:W.daysTotal})}</p>`}let nn=e=>e.src==="w3c",Wo=(e,n)=>nn(e)?Dn(n.w3c):e.status==="validated"?`<span class="dm-slot" data-s="${n.slot}"></span>`:"";function an(e){if(e.players.length!==4)return null;let n=nn(e)?null:Vo(e);if(!n&&!nn(e))return null;let t=e.players.map(s=>{if(nn(e))return s.w3c?s.w3c[0]:null;let r=n.find(o=>X(o.tag,s.tag));return r?r.mmr:null});return t.every(Number.isFinite)?Math.round(t.reduce((s,r)=>s+r,0)/t.length):null}let mt=e=>a(e?"lo.pick":"lo.random"),ht=(e,n)=>`${x(e)} (${mt(n)})`;function xo(e,n=24){if(!e.race)return"";let t=(s,r,o=i=>{})=>r.filter(Boolean).length?`<span class="lg" title="${d(s)}">${r.map((i,l)=>i?j(i,n,o(i,l)):"").join("")}</span>`:"";return`<span class="lo">${t(a("match.bonus"),e.bonus,ht)}${t(a("match.aura"),[e.aura])}${t(a("match.ult"),[e.ult])}</span>`}function ft(e,n={}){let t=n.hi,s=e.players.map(o=>`
    <div class="mpl${o.slot===e.winner?" win":""}${t&&X(o.tag,t)?" me":""}">
      ${gt(o.place)}
      ${o.race?j(o.race,32):""}
      <div class="t"><b>${z(o.tag,o.cc)}</b><span>${o.race?d(x(o.race)):o.result==="WIN"?a("match.win"):o.result==="LOSS"?a("match.loss"):"—"}</span></div>
      ${Wo(e,o)}
      ${n.loadout!==!1&&e.hasStats?xo(o,22)+Us(o):""}
    </div>`).join(""),r=an(e);return`<a class="panel match" href="${P("match",e.id)}" data-mid="${d(e.id)}">
    <div class="mh"><b>${d(un(e))}</b>
      <span class="meta"><span>${Yn(e.start)}</span><span class="dur"><span class="num">${ge(e.dur,e.durApprox)}</span>${e.dur?`<i class="durbar"><i style="width:${Math.min(100,e.dur/36e5*100)}%"></i></i>`:""}</span>
      ${r?`<span title="${d(a("matches.lobbyHint"))}">MMR <span class="num">${r}</span></span>`:""}<span>v${d(e.ver)}</span>${e.hasStats?"":`<span>${a("matches.noStats")}</span>`}</span>
      ${Aa(e.status)}</div>
    <div class="mp">${s}</div></a>`}function Oo(e){return`<span class="who"><b>${z(e.tag)}</b>${Fe(e.tag)}<span class="tag">${qe(e.tag)}</span>${e.prov?` <span class="pill wait">${a("ladder.prov")}</span>`:""}${he()&&X(he(),e.tag)?` <span class="pill ok">${a("cab.you")}</span>`:""}</span>`}function fs(e,n){return e.map(t=>`<tr data-go="${P("player",t.tag)}" tabindex="0"${he()&&X(he(),t.tag)?' class="mine"':""}>
    <td class="rank r${t.rank}">${t.rank}</td>
    <td>${Oo(t)}</td>
    ${n?`<td class="c-fav">${St(t.tag,1)}</td>`:`<td class="hide-sm muted">${d(a("regions."+Jn(t.region)))}</td><td class="hide-sm">${St(t.tag)}</td>`}
    <td class="n mmr">${t.mmr}</td>
    <td class="n hide-sm c-g">${t.games}</td>
    <td class="n wl"><span class="w">${t.wins}</span><span class="sep">–</span><span class="l">${t.losses}</span></td>
    <td class="n"><span class="wr"><span class="num">${K(t.wr)}</span><span class="wrbar hide-sm"><i style="width:${Math.min(100,t.wr||0)}%"></i></span></span></td>
  </tr>`).join("")}function bs(e){return`<thead><tr><th>${a("ladder.rank")}</th><th>${a("ladder.player")}</th>${e?`<th title="${d(a("ladder.favOneHint"))}">${a("ladder.favOne")}</th>`:`<th class="hide-sm">${a("ladder.region")}</th><th class="hide-sm">${a("ladder.fav")}</th>`}<th class="n">${a("ladder.mmr")}</th>
    <th class="n hide-sm c-g">${a("ladder.games")}</th><th class="n" title="${d(a("ladder.wlHint"))}">${a("ladder.wl")}</th><th class="n">${a("ladder.wr")}</th></tr></thead>`}function vs(e,n,t,s){return e.length?`<div class="bars">${e.map(([r,o])=>`
    <${s?`a href="${P("race",r)}"`:"div"} class="bar">${j(r,24)}<div class="name"><span>${d(x(r))}</span><span class="track"><i style="width:${Math.max(3,o/n*100)}%"></i></span></div><span class="v">${t?t(o):o}</span></${s?"a":"div"}>`).join("")}</div>`:'<div class="empty">—</div>'}function ks(e,n,t){return t?`<span class="wrci" title="${d(a("stats.ciHint",{a:Math.round(n[0]),b:Math.round(n[1])}))}"><span class="num">${K(e)}</span>
    <span class="ci"><i class="rng" style="left:${n[0]}%;width:${Math.max(1,n[1]-n[0])}%"></i><i class="pt" style="left:${e}%"></i><i class="half"></i></span></span>`:'<span class="muted">—</span>'}function Rs(e){let n=e.reduce((t,s)=>t+s,0);return n?`<span class="pbar" title="${e.map((t,s)=>`${s+1}: ${t}`).join(" · ")}">${e.map((t,s)=>t?`<i class="q${s+1}" style="width:${t/n*100}%"></i>`:"").join("")}</span>`:'<span class="muted">—</span>'}function Fo(e){return e.length?`<span class="form">${e.map(({m:n,p:t})=>`<a href="${P("match",n.id)}" class="${t.result==="WIN"?"w":"l"}" title="${d(un(n))} · ${t.place?a("match.place")+" "+t.place:""}">${t.result==="WIN"?a("cab.W"):a("cab.L")}</a>`).join("")}</span>`:""}function wa(e,n){if(!e.length)return'<div class="empty">—</div>';let t=720,s=220,r=34,o=10,i=14,l=34,c=Math.max(1,...e.map(S=>S[1])),g=Math.max(1,Math.ceil(c/4)),h=g*Math.ceil(c/g),p=(t-r-o)/e.length,u=S=>i+(s-i-l)*(1-S/h),f=e.length>16?Math.ceil(e.length/12):1,y="";for(let S=0;S<=h;S+=g)y+=`<line x1="${r}" x2="${t-o}" y1="${u(S)}" y2="${u(S)}" stroke="var(--line)" stroke-width="1"/><text x="${r-6}" y="${u(S)+4}" text-anchor="end" font-size="11" fill="var(--muted)" font-family="var(--f-data)">${S}</text>`;let v=e.map(([S,R],b)=>{let k=r+b*p+p*.16,A=p*.68;return`<g><title>${d(S)}: ${R}</title><rect x="${k}" y="${u(R)}" width="${A}" height="${Math.max(0,u(0)-u(R))}" rx="2" fill="var(--ember)" opacity="${R?.9:0}"/>
      ${b%f===0?`<text x="${k+A/2}" y="${s-l+16}" text-anchor="middle" font-size="11" fill="var(--muted)" font-family="var(--f-data)">${d(S)}</text>`:""}</g>`}).join("");return`<div class="chart"><svg viewBox="0 0 ${t} ${s}" width="100%" role="img" aria-label="${d(n)}" style="min-width:${Math.min(480,e.length*22)}px">${y}${v}</svg></div>`}let Z={user:null,available:!1,checked:!1};async function Io(){try{let e=await re("/auth/me",{credentials:"same-origin",headers:{Accept:"application/json"},cache:"no-store"});if(e.status===200){let n=await e.json();n&&n.battletag&&(Z.user=n,Z.available=!0)}else e.status===401&&(Z.available=!0)}catch{}Z.checked=!0}let he=()=>Z.user?Z.user.battletag:null,Tn=new Map,Ma=!1;async function No(){try{let e=await re("/chat/users",{headers:{Accept:"application/json"}});if(!e.ok)return;((await e.json()).users||[]).forEach(n=>Tn.set(n.bt.toLowerCase(),n)),Ma=!0}catch{}}let Cn=e=>Tn.has(String(e||"").toLowerCase()),Ss=e=>{let n=Tn.get(String(e||"").toLowerCase());return n&&n.since?le(new Date(n.since).toISOString(),!1):""},bt='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1 2.5 3v4.2c0 3.4 2.3 6.4 5.5 7.6 3.2-1.2 5.5-4.2 5.5-7.6V3z" fill="currentColor"/><path d="m5.3 8.1 1.9 1.9 3.6-3.8" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',vt='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 3.2 3.6v3.6c0 3 2 5.6 4.8 6.7 2.8-1.1 4.8-3.7 4.8-6.7V3.6z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2 1.6"/></svg>';function Fe(e){return Ma?Cn(e)?`<span class="vb ok" title="${d(a("reg.yes"))}" aria-label="${d(a("reg.yes"))}">${bt}</span>`:`<span class="vb no" title="${d(a("reg.no"))}" aria-label="${d(a("reg.no"))}">${vt}</span>`:""}let na=C.get("vfilt")||"",kt=e=>!na||(na==="ok"?Cn(e):!Cn(e));function ys(e){if(!Ma)return"";let n=e.length,t=e.filter(s=>Cn(s.tag)).length;return`<div class="vbar"><span class="vleg"><span class="vb ok">${bt}</span>${a("reg.legOk")}<span class="vb no">${vt}</span>${a("reg.legNo")}</span>
    <span class="vcount muted">${a("reg.count",{a:t,b:n})}</span>
    <span class="seg" role="group" aria-label="${d(a("reg.filter"))}">${[["",a("reg.fAll")],["ok",a("reg.fOk")],["no",a("reg.fNo")]].map(([s,r])=>`<button type="button" class="chipbtn" data-vf="${s}" aria-pressed="${na===s}">${r}</button>`).join("")}</span>
    </div>`}function As(e,n){e.querySelectorAll("[data-vf]").forEach(t=>t.onclick=()=>{na=t.dataset.vf,C.set("vfilt",na),n()})}function ws(){return"/auth/login?return="+encodeURIComponent(location.pathname+"?game="+st)}function aa(e){return Z.available?`<a class="btn bnet${e?" big":""}" href="${ws()}">${a("cab.bnet")}</a>`:""}function Ua(e){if(!Number.isFinite(e))return"—";let n=new Intl.NumberFormat(fe(),{maximumFractionDigits:3}).format(Math.abs(e));return e>0?"+"+n:e<0?"−"+n:"±0"}function Rt(e){if(!Number.isFinite(e))return"—";let n=Math.round(Math.abs(e));return e>0?"+"+n:e<0?"−"+n:"±0"}function Dn(e){if(!e)return"";let n=e[1],t=s=>new Intl.NumberFormat(fe(),{maximumFractionDigits:3}).format(s);return`<span class="dm ${n>0?"up":n<0?"down":""}" title="MMR ${t(e[0])} → ${t(e[0]+n)} (${Ua(n)})">${Rt(n)}</span>`}function Ms(e){return e?`<span class="w3cmmr" title="${d(a("match.w3cMmr"))}: ${e[0]} → ${e[0]+e[1]}"><span class="num muted small">W3C ${e[0]}</span>${Dn(e)}</span>`:""}let $a=null;function jo(e){let n=[...(e||document).querySelectorAll("[data-mid]:not([data-hyd])")];if(!n.length)return;let t=s=>{s.setAttribute("data-hyd","1"),ut(s.dataset.mid).then(r=>{!r||!s.isConnected||s.querySelectorAll("[data-s]").forEach(o=>o.outerHTML=Dn(r[o.dataset.s]))})};if(!("IntersectionObserver"in window))return n.forEach(t);$a||($a=new IntersectionObserver(s=>s.forEach(r=>{r.isIntersecting&&($a.unobserve(r.target),t(r.target))}),{rootMargin:"300px"})),n.forEach(s=>$a.observe(s))}function Ko(e){if(e.length<2)return`<div class="empty">${a("player.needGames")}</div>`;let n=[e[0].before,...e.map(k=>k.after)],t=720,s=220,r=44,o=14,i=14,l=26,c=Math.min(...n),g=Math.max(...n),h=Math.max(8,(g-c)*.12);c-=h,g+=h;let p=Math.max(5,Math.ceil((g-c)/4/5)*5);c=Math.floor(c/p)*p,g=Math.ceil(g/p)*p;let u=k=>r+k/(n.length-1)*(t-r-o),f=k=>i+(s-i-l)*(1-(k-c)/(g-c)),y="";for(let k=c;k<=g+.01;k+=p)y+=`<line x1="${r}" x2="${t-o}" y1="${f(k)}" y2="${f(k)}" stroke="var(--line)"/><text x="${r-6}" y="${f(k)+4}" text-anchor="end" font-size="11" fill="var(--muted)" font-family="var(--f-data)">${k}</text>`;let v=n.map((k,A)=>`${A?"L":"M"}${u(A).toFixed(1)},${f(k).toFixed(1)}`).join(""),S=`${v}L${u(n.length-1).toFixed(1)},${f(c)}L${u(0)},${f(c)}Z`,R=e.map((k,A)=>`<a href="${P("match",k.m.id)}"><circle cx="${u(A+1)}" cy="${f(k.after)}" r="${e.length>40?3:4.5}" fill="${k.win?"var(--good)":"var(--bad)"}" stroke="var(--surface)" stroke-width="1.5"><title>${d(un(k.m))} · ${le(k.m.start)} · ${Math.round(k.before)} → ${Math.round(k.after)} (${Ua(k.change)})</title></circle></a>`).join(""),b=e[e.length-1];return`<div class="chart"><svg viewBox="0 0 ${t} ${s}" width="100%" role="img" aria-label="${d(a("player.mmrChart"))}">${y}
    <path d="${S}" fill="var(--ember)" opacity=".12"/><path d="${v}" fill="none" stroke="var(--ember)" stroke-width="2.2" stroke-linejoin="round"/>${R}
    <text x="${u(n.length-1)-6}" y="${f(b.after)-10}" text-anchor="end" font-size="12" font-weight="700" fill="var(--fg)" font-family="var(--f-data)">${Math.round(b.after)}</text></svg></div>`}function zo(e,n){if(!e||!/^[A-Z]{2}$/.test(e))return'<span class="cflag none" aria-hidden="true"></span>';let t=e;try{t=new Intl.DisplayNames([L],{type:"region"}).of(e)}catch{}let s=d(a("ladder.country",{c:t}));return`<img class="cflag${n?" big":""}" src="/assets/flags-v1/${e.toLowerCase()}.svg" width="${n?30:20}" height="${n?22:15}" alt="${s}" title="${s}" loading="lazy">`}let tn=null;function La(e){tn=new Map,e.forEach(n=>{n.hasStats&&n.players.forEach(t=>{if(!t.race)return;let s=t.tag.toLowerCase(),r=tn.get(s)||{},o=r[t.race]||(r[t.race]={n:0,w:0});o.n++,t.place===1&&o.w++,tn.set(s,r)})})}function St(e,n=3){if(!tn)return'<span class="muted small">…</span>';let t=tn.get(String(e).toLowerCase());return t?`<span class="fav">${Object.entries(t).sort((s,r)=>r[1].n-s[1].n||r[1].w-s[1].w).slice(0,n).map(([s,r])=>`<span class="fv" title="${d(x(s))}: ${d(a("ladder.favTip",{n:r.n,w:r.w}))}">${j(s,24)}<b class="num">${r.n}</b></span>`).join("")}</span>`:'<span class="muted small">—</span>'}function Us(e){if(!e.race)return"";let n=[];return e.bonus.length&&n.push(`<span><i>${a("lo.bonus")}:</i> ${e.bonus.map((t,s)=>t?`${d(x(t))} (${mt(s)})`:"").filter(Boolean).join(", ")}</span>`),e.aura&&n.push(`<span><i>${a("lo.aura")}:</i> ${d(x(e.aura))}</span>`),n.push(`<span><i>${a("lo.ult")}:</i> ${e.ult?d(x(e.ult)):a("lo.noUlt")}</span>`),e.rerolls&&n.push(`<span><i>${a("lo.reroll")}:</i> ${d(x(e.initRace))} → ${d(x(e.race))}</span>`),`<div class="lotext">${n.join("")}</div>`}let ta={base:"/replays/",files:null};async function $s(){try{let e=await re(ta.base,{headers:{Accept:"application/json"},cache:"no-cache"});if(!e.ok)return;let n=await e.json(),t=new Map;(Array.isArray(n)?n:[]).forEach(s=>{if(!s||s.type!=="file"||!/\.w3g$/i.test(s.name))return;let r=ta.base+encodeURIComponent(s.name),o={url:r,size:s.size||0},i=s.name.match(/[0-9a-f]{32}/i);i&&t.set("i:"+i[0].toLowerCase(),o);let l=s.name.replace(/\.w3g$/i,"").match(/(\d+)(?!.*\d)/);l&&t.set("n:"+ +l[1],o)}),ta.files=t}catch{}}function qo(e){if(e.replay&&en(e.replay))return{url:en(e.replay)};let n=ta.files;return n&&(n.get("i:"+String(e.id).toLowerCase())||!Pn[e.src]&&n.get("n:"+ +e.num))||null}let Ls='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v9m0 0-3.5-3.5M10 12l3.5-3.5M4 14.5V16h12v-1.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',Hs=e=>e>=1048576?(e/1048576).toFixed(1).replace(".",L==="ru"?",":".")+" "+a("replay.mb"):Math.max(1,Math.round(e/1024))+" "+a("replay.kb");function yt(e,n){if(!ta.files&&!e.replay)return"";let t=qo(e);if(!t)return`<span class="rpbtn off${n?" big":""}" title="${d(a("replay.none"))}">${Ls}${n?`<span>${a("replay.none")}</span>`:""}</span>`;let s=`w3battle-${Pn[e.src]?e.src+"-":""}${e.num}.w3g`,r=(Pn[e.src]?`${a("replay.dl")} · ${un(e)}`:a("replay.get",{n:e.num}))+(t.size?` · ${Hs(t.size)}`:""),o=`href="${d(t.url)}" download="${d(s)}"`;return`<a class="rpbtn${n?" big":""}" ${o} title="${d(r)}" aria-label="${d(r)}">${Ls}${n?`<span>${a("replay.dl")}${t.size?` <small>${Hs(t.size)}</small>`:""}</span>`:""}</a>`}let E={last:0,msgs:[],me:null,online:null,avail:null,timer:null,busy:!1,polling:!1,presenceAt:0,features:{},styles:{},roles:{},attach:null};function Ps(){return`<section class="chat"><div class="sec-h"><h2>${a("chat.title")}</h2><span class="muted small" id="chon"></span></div>
    <div class="chwrap">
      <div class="panel chatbox">
        <div class="chlist" id="chlist" aria-live="polite">${J()}</div>
        <form class="chform" id="chform" autocomplete="off"></form>
      </div>
      <aside class="panel chside" id="chusers" aria-label="${d(a("chat.here"))}"></aside>
    </div></section>`}function _o(e){let n=pe&&pe.find(r=>X(r.tag,e.bt)),t=new Date(e.at),s=r=>String(r).padStart(2,"0");return`<div class="cm${he()&&X(he(),e.bt)?" mine":""}" data-id="${e.id}">
    <span class="ct num" title="${d(le(t.toISOString()))}">${s(t.getHours())}:${s(t.getMinutes())}</span>
    <span class="cb"><a class="cn" href="${P("player",e.bt)}">${n&&n.rank<=3?pt(n.rank):""}${Fs(e.bt)}</a>${Os(e.bt)}${n?`<span class="cr num">#${n.rank} · ${n.mmr}</span>`:""}
      ${E.me&&E.me.admin?`<button type="button" class="cdel" data-del="${e.id}" title="${d(a("chat.del"))}">✕</button><button type="button" class="cdel" data-mute="${d(e.bt)}" title="${d(a("chat.mute"))}">🔇</button><button type="button" class="cdel" data-fx="${d(e.bt)}" title="${d(a("chat.fx.edit"))}">✨</button>`:""}
      ${e.text?`<span class="cx${Xo(e.text)?" cx-emoji":""}">${d(e.text)}</span>`:""}${oi(e)}</span></div>`}function Yo(e){let n=m("#chlist");if(!n)return;let t=n.scrollHeight-n.scrollTop-n.clientHeight<40;n.innerHTML=E.msgs.length?E.msgs.map(_o).join(""):`<div class="empty">${a("chat.empty")}</div>`,(e||t)&&(n.scrollTop=n.scrollHeight),n.querySelectorAll("[data-del]").forEach(r=>r.onclick=()=>Cs("/chat/delete",{id:+r.dataset.del})),n.querySelectorAll("[data-mute]").forEach(r=>r.onclick=()=>Cs("/chat/mute",{battletag:r.dataset.mute,minutes:60})),n.querySelectorAll("[data-fx]").forEach(r=>r.onclick=()=>Mt(r.dataset.fx,r));let s=E.online;s&&(m("#chon").textContent=a("chat.online",{u:s.users.length,g:s.guests}),ii(s))}function At(){let e=m("#chform");if(e){if(E.avail===!1){e.innerHTML=`<p class="note">${a("chat.noService")}</p>`;return}if(!Z.user){e.innerHTML=`<span class="muted small">${a("chat.loginToWrite")}</span>${aa(!1)}`;return}e.innerHTML=`<label class="sr" for="chin">${a("chat.ph")}</label><div class="chattach" id="chattach" hidden></div><span class="chtools" id="chtools"></span><span class="chemo" id="chemo"><button type="button" class="chemobtn" id="chemobtn" aria-haspopup="dialog" aria-controls="chemopop" title="${d(a("chat.emoji.title"))}" aria-label="${d(a("chat.emoji.title"))}">😊</button></span><input id="chin" type="text" maxlength="300" placeholder="${a("chat.ph")}" autocomplete="off"><button class="btn primary" type="submit">${a("chat.send")}</button><span class="cherr small" id="cherr" role="status"></span>`,ni(m("#chin")),ti(m("#chin")),ci(e,m("#chin")),Ta(),e.onsubmit=async n=>{n.preventDefault(),await Ts(null)}}}function Bs(e){let n="chat.err."+(e||"other"),t=a(n);return t===n?a("chat.err.other"):t}async function Ts(e){let n=m("#chin"),t=m("#cherr"),s=n?n.value.trim():"";if(E.busy||!e&&!s&&!E.attach)return;E.busy=!0,t&&(t.textContent="");try{!e&&E.attach&&(e={image:await di()});let o=await re("/chat/send",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(e?{text:s,media:e}:{text:s})}),i=await o.json().catch(()=>({}));o.ok?(n&&(n.value=""),e&&e.image&&E.attach&&(URL.revokeObjectURL(E.attach.url),E.attach=null,Ta()),await sa(!0)):t&&(t.textContent=Bs(i.error))}catch(o){t&&(t.textContent=Bs(o&&o.code))}E.busy=!1;let r=m("#chin");r&&r.focus()}async function Cs(e,n){await re(e,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}).catch(()=>null),E.last=0,E.msgs=[],sa(!0)}async function sa(e){if(!E.polling){E.polling=!0;try{Date.now()-E.presenceAt>=6e4&&(E.presenceAt=Date.now(),re("/chat/presence",{method:"POST",credentials:"same-origin",signal:AbortSignal.timeout(5e3)}).catch(()=>{}));let n=await re("/chat/messages",{credentials:"same-origin",headers:{Accept:"application/json"},cache:"no-store"});if(n.status===404){E.avail=!1,At();let o=m("#chlist");o&&(o.innerHTML=`<div class="empty">${a("chat.noService")}</div>`);return}if(!n.ok)throw new Error("chat_unavailable");let t=await n.json();if(!Array.isArray(t.messages))throw new Error("invalid_chat_response");let s=JSON.stringify(t.features||{}),r=s!==JSON.stringify(E.features||{});E.features=t.features||{},E.styles=t.styles||{},E.roles=t.roles||{},(E.avail!==!0||r)&&(E.avail=!0,At()),E.msgs=t.messages,E.last=E.msgs.at(-1)?.id||0,E.me=t.me,E.online=t.online,Yo(e===!0)}catch{}finally{E.polling=!1}}}function Jo(){clearInterval(E.timer),E.last=0,E.msgs=[],At(),sa(!0),E.timer=setInterval(()=>{if(_.current!=="home"){clearInterval(E.timer);return}document.hidden||sa()},4e3)}let Ha=[["smileys","😀",["😀 grin smile|улыбка радость","😃 smiley happy|улыбка счастье","😄 smile laugh|смех улыбка","😁 beaming grin|ухмылка зубы","😆 laughing xd|ржу смех","😅 sweat smile|пот неловко","🤣 rofl rolling|ору катаюсь","😂 joy tears lol|слёзы смех лол","🙂 slight smile|улыбка","🙃 upside down|перевёрнутый","😉 wink|подмигивание","😊 blush|румянец мило","😇 innocent angel|ангел","🥰 hearts love|влюблён","😍 heart eyes|сердечки глаза","🤩 star struck|звёзды восторг","😘 kiss|поцелуй","😋 yum tasty|вкусно","😛 tongue|язык","😜 wink tongue|дразнит","🤪 zany crazy|безумный","😝 squint tongue|кривляется","🤑 money|деньги","🤗 hug|обнимашки","🤭 oops hand|ой","🤫 shush quiet|тихо","🤔 thinking hmm|думаю хм","🤐 zipper mouth|молчу","🤨 raised eyebrow|бровь подозрение","😐 neutral|нейтрально","😑 expressionless|без эмоций","😶 no mouth|нет слов","😏 smirk|ухмылка","😒 unamused|недоволен","🙄 eye roll|закатил глаза","😬 grimace|гримаса","😌 relieved|облегчение","😔 pensive|задумчив грусть","😪 sleepy|сонный","😴 sleeping zzz|сплю","😷 mask sick|маска болею","🤒 fever|температура","🤢 nauseated|тошнит","🤮 vomit|блюю","🥵 hot|жарко","🥶 cold freeze|холодно мороз","😵 dizzy|голова кругом","🤯 mind blown|взрыв мозга","🤠 cowboy|ковбой","🥳 party|праздник вечеринка","😎 cool sunglasses|круто очки","🤓 nerd|ботан","🧐 monocle|монокль","😕 confused|растерян","😟 worried|переживаю","🙁 frown|грустно","😮 open mouth wow|ого","😯 hushed|удивлён","😲 astonished|изумлён","😳 flushed|покраснел","🥺 pleading|умоляю","😦 frowning|хмурый","😧 anguished|страдание","😨 fearful|страшно","😰 anxious sweat|тревога","😥 sad relieved|фух","😢 cry|плачу","😭 sob|рыдаю","😱 scream|крик ужас","😖 confounded|мучение","😣 persevere|терплю","😞 disappointed|разочарован","😓 downcast sweat|устал","😩 weary|изнемог","😫 tired|устал","🥱 yawn|зеваю","😤 triumph huff|пыхтит","😡 rage|ярость","😠 angry|злой","🤬 cursing|мат ругань","😈 devil smile|чертёнок","👿 imp|бес","💀 skull dead|череп умер","☠️ skull crossbones|смерть","💩 poop|какашка","🤡 clown|клоун","👹 ogre|огр","👺 goblin|гоблин","👻 ghost|призрак","👽 alien|пришелец","👾 invader game|пиксель","🤖 robot bot|робот бот"]],["people","👍",["👍 thumbs up like|лайк класс","👎 thumbs down dislike|дизлайк","👌 ok|окей","🤌 pinched|итальянец","✌️ victory peace|мир победа","🤞 fingers crossed|удачи","🤟 love you|люблю","🤘 rock|рок","🤙 call me|позвони","👈 left|налево","👉 right|направо","👆 up|вверх","👇 down|вниз","☝️ point up|внимание","✋ hand stop|стоп","👋 wave hi bye|привет пока","🖐️ hand five|пять","🖖 vulcan|вулкан","👏 clap|аплодисменты","🙌 raise hands|ура","👐 open hands|руки","🤲 palms|ладони","🤝 handshake gg|рукопожатие","🙏 pray thanks please|спасибо пожалуйста","✊ fist|кулак","👊 punch|удар","🤛 left fist|кулак","🤜 right fist|кулак","💪 muscle strong|сила мышцы","🦾 robot arm|протез","🖕 middle finger|фак","✍️ writing|пишу","👀 eyes look|глаза смотрю","👁️ eye|глаз","🧠 brain|мозг","👅 tongue|язык","👶 baby|малыш","🧒 child|ребёнок","👦 boy|мальчик","👧 girl|девочка","🧑 person|человек","👨 man|мужчина","👩 woman|женщина","🧓 old|пожилой","🙋 raise hand|я","🙅 no|нет","🙆 ok gesture|окей","🤷 shrug|пожимаю плечами","🤦 facepalm|рукалицо","🙇 bow|поклон","💁 tipping hand|инфа","🧙 mage wizard|маг волшебник","🧛 vampire|вампир","🧟 zombie undead|зомби нежить","🧝 elf|эльф","🧌 troll|тролль","🥷 ninja|ниндзя","🦸 hero|герой","🦹 villain|злодей","👑 crown king|корона король"]],["game","⚔️",["⚔️ swords fight|мечи бой","🗡️ dagger|кинжал","🛡️ shield|щит","🏹 bow arrow|лук стрела","🪓 axe|топор","🔨 hammer|молот","🪄 wand magic|палочка магия","🔮 crystal ball|шар","🏆 trophy win|кубок победа","🥇 gold first|золото первый","🥈 silver second|серебро","🥉 bronze third|бронза","🏅 medal|медаль","🎖️ military medal|орден","🎮 game controller|игра геймпад","🕹️ joystick|джойстик","🎲 dice random|кубик рандом","♟️ chess|шахматы","🎯 target|цель","🧩 puzzle|пазл","🔥 fire lit|огонь","💥 boom|взрыв","⚡ lightning|молния","❄️ snow frost|снег мороз","🌪️ tornado|торнадо","☄️ comet|комета","💣 bomb|бомба","🧨 dynamite|динамит","🏰 castle|замок","🗼 tower|башня","⛏️ pick|кирка","💰 gold money bag|золото мешок","💎 gem|кристалл","🪙 coin|монета","🧪 potion|зелье","📜 scroll|свиток","🗺️ map|карта","🧭 compass|компас","⏳ hourglass|песочные часы","⏰ alarm|будильник","🐉 dragon|дракон","🐲 dragon face|дракон","🦄 unicorn|единорог","🐺 wolf|волк","🦅 eagle|орёл","🕷️ spider|паук","🐍 snake|змея","🦂 scorpion|скорпион","🐗 boar|кабан","🦇 bat|летучая мышь","🐻 bear|медведь","🐸 frog|лягушка","🐱 cat|кот","🐶 dog|собака","🦊 fox|лиса","🐼 panda|панда","🐔 chicken|курица","🐧 penguin|пингвин","🐢 turtle slow|черепаха","🐌 snail|улитка"]],["food","🍕",["🍺 beer|пиво","🍻 cheers|за победу","🍷 wine|вино","🥂 toast|бокалы","☕ coffee|кофе","🍵 tea|чай","🧃 juice|сок","🥤 drink|напиток","🍕 pizza|пицца","🍔 burger|бургер","🍟 fries|картошка","🌭 hotdog|хотдог","🌮 taco|тако","🍣 sushi|суши","🍜 ramen|лапша","🍝 pasta|паста","🍩 donut|пончик","🍪 cookie|печенье","🎂 cake birthday|торт","🍰 cake|пирожное","🍫 chocolate|шоколад","🍿 popcorn|попкорн","🍎 apple|яблоко","🍌 banana|банан","🍉 watermelon|арбуз","🍓 strawberry|клубника","🥩 meat|мясо","🍗 drumstick|ножка","🧀 cheese|сыр","🥚 egg|яйцо","🥕 carrot|морковь","🌶️ pepper hot|перец"]],["symbols","❤️",["❤️ red heart love|сердце любовь","🧡 orange heart|оранжевое сердце","💛 yellow heart|жёлтое сердце","💚 green heart|зелёное сердце","💙 blue heart|синее сердце","💜 purple heart|фиолетовое сердце","🖤 black heart|чёрное сердце","🤍 white heart|белое сердце","💔 broken heart|разбитое сердце","💕 two hearts|сердечки","💯 hundred|сто","💢 anger|злость","💤 zzz sleep|сон","💨 dash fast|быстро","💫 dizzy star|звёздочка","💬 speech|сообщение","✅ check yes|да галочка","❌ cross no|нет крестик","❓ question|вопрос","❗ exclamation|восклицание","‼️ double exclamation|внимание","⚠️ warning|внимание","🚫 forbidden|запрещено","⛔ no entry|нельзя","⭐ star|звезда","🌟 glowing star|сияет","✨ sparkles|блёстки","🎉 tada party|ура праздник","🎊 confetti|конфетти","🎁 gift|подарок","🔔 bell|колокол","📢 loudspeaker|объявление","🆗 ok button|ок","🆕 new|новое","🔝 top|топ","🆘 sos|помогите","➕ plus|плюс","➖ minus|минус","♻️ recycle|снова","🔁 repeat|повтор","🇷🇺 russia|россия","🇺🇦 ukraine|украина","🇧🇾 belarus|беларусь","🇰🇿 kazakhstan|казахстан","🇩🇪 germany|германия","🇫🇷 france|франция","🇺🇸 usa|сша","🇧🇷 brazil|бразилия","🇵🇱 poland|польша","🇹🇷 turkey|турция","🇨🇳 china|китай","🇰🇷 korea|корея"]]].map(([e,n,t])=>({id:e,icon:n,items:t.map(s=>{let r=s.indexOf(" "),[o,i]=s.slice(r+1).split("|");return{e:s.slice(0,r),en:o.split(" "),ru:i.split(" ")}})})),Pa=Ha.flatMap(e=>e.items),Ds="chatEmojiRecent";function wt(){try{let e=JSON.parse(C.get(Ds)||"[]");return Array.isArray(e)?e.filter(n=>typeof n=="string"&&n.length<=16).slice(0,24):[]}catch{return[]}}function Vs(e){C.set(Ds,JSON.stringify([e,...wt().filter(n=>n!==e)].slice(0,24)))}function Zo(e){return(L==="ru"?e.ru:e.en)[0]}function Es(e,n){return e.en.some(t=>t.startsWith(n))||e.ru.some(t=>t.startsWith(n))}let Qo=/^(?:\p{Extended_Pictographic}|\p{Regional_Indicator}|\uFE0F|\u200D|\p{Emoji_Modifier}|\s)+$/u;function Xo(e){return Qo.test(e)&&[...e.replace(/\s/g,"")].filter(n=>/\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(n)).length<=6}function Gs(e){return e.map(n=>`<button type="button" class="emo" data-emo="${d(n.e)}" title="${d(":"+Zo(n)+":")}">${n.e}</button>`).join("")}function ei(e){if(e){let s=Pa.filter(r=>Es(r,e));return s.length?`<div class="emogrid">${Gs(s)}</div>`:`<p class="muted small emonone">${a("chat.emoji.none")}</p>`}let n=wt().map(s=>Pa.find(r=>r.e===s)||{e:s,en:[""],ru:[""]});return(n.length?[{id:"recent",items:n},...Ha]:Ha).map(s=>`<h4 class="emoh" id="emo-${s.id}">${a("chat.emoji.cat."+s.id)}</h4><div class="emogrid">${Gs(s.items)}</div>`).join("")}function ni(e){let n=m("#chemo"),t=m("#chemobtn");if(!n||!t||!e)return;let s=document.createElement("div");s.className="emopop",s.id="chemopop",s.hidden=!0,s.setAttribute("role","dialog"),s.setAttribute("aria-label",a("chat.emoji.title")),s.innerHTML=`<input type="search" class="emosearch" placeholder="${d(a("chat.emoji.search"))}" aria-label="${d(a("chat.emoji.search"))}">
    <div class="emotabs">${[{id:"recent",icon:"🕘"},...Ha].map(g=>`<button type="button" class="emotab" data-tab="${g.id}" title="${d(a("chat.emoji.cat."+g.id))}">${g.icon}</button>`).join("")}</div>
    <div class="emobody"></div>`,n.appendChild(s);let r=s.querySelector(".emosearch"),o=s.querySelector(".emobody"),i=()=>{o.innerHTML=ei(r.value.trim().toLowerCase().replace(/^:/,"")),s.querySelector('[data-tab="recent"]').hidden=!wt().length},l=()=>{s.hidden=!0,t.setAttribute("aria-expanded","false"),document.removeEventListener("pointerdown",c,!0)},c=g=>n.contains(g.target)||l();t.setAttribute("aria-expanded","false"),t.onclick=()=>{if(!s.hidden)return l(),e.focus();r.value="",i(),s.hidden=!1,t.setAttribute("aria-expanded","true"),document.addEventListener("pointerdown",c,!0),r.focus()},r.oninput=i,s.onkeydown=g=>{g.key==="Escape"&&(g.preventDefault(),l(),e.focus())},s.querySelector(".emotabs").onclick=g=>{let h=g.target.closest("[data-tab]");if(!h)return;r.value&&(r.value="",i());let p=o.querySelector("#emo-"+h.dataset.tab);p&&(o.scrollTop=p.offsetTop)},o.onclick=g=>{let h=g.target.closest("[data-emo]");h&&(ai(e,h.dataset.emo),g.shiftKey||l())}}function ai(e,n){let t=+e.maxLength>0?+e.maxLength:300;if(e.value.length+n.length>t)return;let s=e.selectionStart??e.value.length,r=e.selectionEnd??s;e.setRangeText(n,s,r,"end"),e.focus(),Vs(n)}function ti(e){e.addEventListener("input",()=>{let n=e.selectionStart??e.value.length,s=e.value.slice(0,n).match(/(^|\s):([\p{L}\d_]{2,20}):$/u);if(!s)return;let r=s[2].toLowerCase(),o=Pa.find(l=>l.en[0]===r||l.ru[0]===r)||Pa.find(l=>Es(l,r));if(!o)return;let i=n-s[2].length-2;e.setRangeText(o.e,i,n,"end"),Vs(o.e)})}let Ws=["glow","neon","rainbow","fire","ice","gold","pulse","shadow"],Ba={streamer:"🎥",caster:"🎙️",champion:"🏆",vip:"💎",veteran:"🛡️",mapmaker:"🗺️",tester:"🧪",helper:"🤝"},si=["#ff4d4d","#ff9f1a","#ffd84d","#5cff7a","#33ccff","#4d7bff","#b84dff","#ff4dd2","#ffffff"],xs={owner:"owner",admin:"admin",moderator:"mod"};function ri(e){let n=E.styles&&E.styles[e],t=E.roles&&E.roles[e];if((!n||!n.c&&!n.fx)&&xs[t])return{cls:" nfx nfx-role nfx-"+xs[t],css:""};if(!n)return{cls:"",css:""};let s=/^#[0-9a-f]{6}$/.test(n.c||"")?n.c:"",r=Ws.includes(n.fx)?n.fx:"";return{cls:" nfx"+(r?" nfx-"+r:""),css:s?` style="--nc:${s}"`:""}}function Os(e){let n=E.styles&&E.styles[e];if(!n)return"";let t=(n.tags||[]).filter(s=>Ba[s]).map(s=>`<span class="ntag ntag-${s}" title="${d(a("chat.tag."+s))}">${Ba[s]}<b>${d(a("chat.tag."+s))}</b></span>`);return n.label&&t.push(`<span class="ntag ntag-custom">${d(n.label)}</span>`),t.length?`<span class="ntags">${t.join("")}</span>`:""}function Fs(e){let n=ri(e);return n.cls?`<span class="${n.cls.trim()}"${n.css}>${z(e)}</span>`:z(e)}function oi(e){let n=e.media;if(!n)return"";let t=Math.max(1,+n.w||1),s=Math.max(1,+n.h||1),r=`width="${t}" height="${s}" style="aspect-ratio:${t}/${s}"`;return n.t==="img"&&/^chat\/[0-9a-f]{32}\.(jpg|png|webp|gif)$/.test(n.k||"")?`<a class="cmedia" href="/chat/media/${n.k}" target="_blank" rel="noopener"><img src="/chat/media/${n.k}" alt="${d(a("chat.media.photo"))}" loading="lazy" decoding="async" ${r}></a>`:n.t==="gif"&&/^[A-Za-z0-9]{5,40}$/.test(n.id||"")?`<span class="cmedia cgif"><img src="https://i.giphy.com/media/${n.id}/giphy.webp" alt="GIF" loading="lazy" decoding="async" referrerpolicy="no-referrer" ${r}></span>`:""}function ii(e){let n=m("#chusers");if(!n||!e)return;let t=E.roles||{};n.innerHTML=`<h3 class="chside-h">${a("chat.here")} <span class="num">${e.users.length}</span></h3>
    <ul class="chside-list">${e.users.map(s=>`<li><span class="dot-me on"></span><a class="chside-n${t[s]?" role-"+t[s]:""}" href="${P("player",s)}">${Fs(s)}</a>${Os(s)}${E.me&&E.me.admin?`<button type="button" class="cfx" data-fx="${d(s)}" title="${d(a("chat.fx.edit"))}">✨</button>`:""}</li>`).join("")}</ul>
    ${e.guests?`<p class="muted small chside-g">+ ${a("chat.guests",{n:e.guests})}</p>`:""}`,n.querySelectorAll("[data-fx]").forEach(s=>s.onclick=()=>Mt(s.dataset.fx,s))}async function Mt(e,n){document.querySelector(".fxpop")?.remove();let t=E.styles&&E.styles[e],s=!1,r=!!(E.me&&["admin","owner"].includes(E.me.role));if(!t||r){let v=await re("/chat/style?battletag="+encodeURIComponent(e),{credentials:"same-origin",headers:{Accept:"application/json"}}).catch(()=>null),S=v&&v.ok?await v.json():{};t=t||S.style||{},s=!!S.lobby_admin}let o=t.c||"",i=t.fx||"",l=new Set(t.tags||[]),c=t.label||"",g=document.createElement("div");g.className="fxpop",g.setAttribute("role","dialog"),g.setAttribute("aria-label",a("chat.fx.edit"));let h=()=>{g.innerHTML=`<div class="fxprev"><span class="nfx${i?" nfx-"+i:""}"${o?` style="--nc:${o}"`:""}>${d(e.split("#")[0])}</span></div>
      <div class="fxlbl">${a("chat.fx.color")}</div>
      <div class="fxcolors">${si.map(v=>`<button type="button" class="fxc${v===o?" on":""}" data-c="${v}" style="background:${v}" aria-label="${v}"></button>`).join("")}<label class="fxc fxcustom" title="${d(a("chat.fx.custom"))}"><input type="color" value="${o||"#ffffff"}" aria-label="${d(a("chat.fx.custom"))}"></label><button type="button" class="fxc fxnone${o?"":" on"}" data-c="" aria-label="${d(a("chat.fx.noColor"))}">∅</button></div>
      <div class="fxlbl">${a("chat.fx.effect")}</div>
      <div class="fxlist">${["",...Ws].map(v=>`<button type="button" class="fxe${v===i?" on":""}" data-e="${v}"><span class="nfx${v?" nfx-"+v:""}"${o?` style="--nc:${o}"`:""}>${d(a("chat.fx.e."+(v||"none")))}</span></button>`).join("")}</div>
      <div class="fxlbl">${a("chat.tag.title")}</div>
      <div class="fxtags">${Object.keys(Ba).map(v=>`<button type="button" class="fxt${l.has(v)?" on":""}" data-t="${v}">${Ba[v]} ${d(a("chat.tag."+v))}</button>`).join("")}</div>
      ${r?`<div class="fxtags"><button type="button" class="fxt${s?" on":""}" data-la title="${d(a("chat.tag.lobbyAdminHint"))}">🎮 ${d(a("chat.tag.lobbyAdmin"))}</button></div>`:""}
      <input class="fxlabel" maxlength="16" placeholder="${d(a("chat.tag.custom"))}" aria-label="${d(a("chat.tag.custom"))}" value="${d(c)}">
      <div class="fxact"><button type="button" class="btn ghost" data-act="cancel">${a("chat.fx.cancel")}</button><button type="button" class="btn primary" data-act="save">${a("chat.fx.save")}</button></div>
      <p class="cherr small" role="status"></p>`};h(),g.onclick=async v=>{let S=v.target.closest("[data-c]"),R=v.target.closest("[data-e]"),b=v.target.closest("[data-t]"),k=v.target.closest("[data-act]");if(v.target.closest("[data-la]")){let B=await re("/chat/lobby-admin",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({battletag:e,enabled:!s})}).catch(()=>null);if(B&&B.ok)s=!s,h();else{let M=B?await B.json().catch(()=>({})):{};g.querySelector(".cherr").textContent=M.error==="user_not_found"?a("chat.fx.noAccount"):M.error==="forbidden"?a("chat.fx.forbidden"):a("chat.err.other")}}else if(b)l.has(b.dataset.t)?l.delete(b.dataset.t):l.add(b.dataset.t),h();else if(S)o=S.dataset.c,h();else if(R)i=R.dataset.e,h();else if(k&&k.dataset.act==="cancel")g.remove();else if(k){let B=await re("/chat/style",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({battletag:e,color:o||null,effect:i||null,tags:[...l],label:c.trim()||null})}).catch(()=>null);if(B&&B.ok){let M={...o?{c:o}:{},...i?{fx:i}:{},...l.size?{tags:[...l]}:{},...c.trim()?{label:c.trim()}:{}};E.styles={...E.styles,[e]:M},g.remove(),typeof Q=="function"&&_.current==="admin"&&Q(a("chat.fx.saved")),sa()}else{let M=B?await B.json().catch(()=>({})):{};g.querySelector(".cherr").textContent=M.error==="forbidden"?a("chat.fx.forbidden"):a("chat.err.other")}}},g.oninput=v=>{v.target.type==="color"?(o=v.target.value.toLowerCase(),h()):v.target.classList.contains("fxlabel")&&(c=v.target.value)},g.onkeydown=v=>v.key==="Escape"&&g.remove(),document.body.appendChild(g);let p=n.getBoundingClientRect(),u=g.offsetWidth,f=g.offsetHeight;g.style.left=Math.max(8,Math.min(window.innerWidth-u-8,p.right-u))+"px",g.style.top=Math.max(8,Math.min(window.innerHeight-f-8,p.bottom+6))+"px";let y=v=>{g.isConnected?g.contains(v.target)||v.target===n||(g.remove(),document.removeEventListener("pointerdown",y,!0)):document.removeEventListener("pointerdown",y,!0)};document.addEventListener("pointerdown",y,!0)}let Is=4*1024*1024;async function li(e){if(!/^image\/(jpeg|png|webp|gif)$/.test(e.type))throw new Error("type");if(e.type==="image/gif"){if(e.size>Is)throw new Error("size");return{blob:e,type:e.type}}let n=await createImageBitmap(e),t=Math.min(1,1600/Math.max(n.width,n.height)),s=Math.round(n.width*t),r=Math.round(n.height*t),o=document.createElement("canvas");o.width=s,o.height=r,o.getContext("2d").drawImage(n,0,0,s,r),n.close?.();for(let[i,l]of[["image/webp",.85],["image/jpeg",.85],["image/jpeg",.7]]){let c=await new Promise(g=>o.toBlob(g,i,l));if(c&&c.type===i&&c.size<=Is)return{blob:c,type:i}}throw new Error("size")}function Ut(e){let n=m("#cherr");li(e).then(t=>{E.attach&&URL.revokeObjectURL(E.attach.url),E.attach={...t,url:URL.createObjectURL(t.blob)},Ta()}).catch(t=>{n&&(n.textContent=a(t.message==="size"?"chat.media.tooBig":"chat.media.badType"))})}function Ta(){let e=m("#chattach");if(!e)return;let n=E.attach;e.hidden=!n,e.innerHTML=n?`<img src="${n.url}" alt=""><span class="muted small">${a("chat.media.ready")}</span><button type="button" class="cdel" data-unattach aria-label="${d(a("chat.media.remove"))}">✕</button>`:"",n&&(e.querySelector("[data-unattach]").onclick=()=>{URL.revokeObjectURL(n.url),E.attach=null,Ta()})}async function di(){let e=E.attach,n=await re("/chat/upload",{method:"POST",credentials:"same-origin",headers:{"Content-Type":e.type},body:e.blob}),t=await n.json().catch(()=>({}));if(!n.ok)throw Object.assign(new Error("upload"),{code:t.error||"other"});return t.key}function ci(e,n){let t=E.features||{},s=e.querySelector("#chtools");if(!s)return;s.innerHTML=`${t.images?`<label class="chtool" title="${d(a("chat.media.photo"))}"><input type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden id="chfile">📎</label>`:""}${t.gifs?'<span class="chgifw"><button type="button" class="chtool chgifbtn" id="chgifbtn" aria-haspopup="dialog" title="GIF">GIF</button></span>':""}`;let r=m("#chfile");if(r&&(r.onchange=()=>{r.files[0]&&Ut(r.files[0]),r.value=""}),t.images){n.onpaste=i=>{let l=[...i.clipboardData?.items||[]].find(c=>c.kind==="file"&&c.type.startsWith("image/"));l&&(i.preventDefault(),Ut(l.getAsFile()))};let o=e.closest(".chatbox");o&&(o.ondragover=i=>{[...i.dataTransfer.items].some(l=>l.kind==="file")&&(i.preventDefault(),o.classList.add("drop"))},o.ondragleave=i=>i.target===o&&o.classList.remove("drop"),o.ondrop=i=>{o.classList.remove("drop");let l=[...i.dataTransfer.files].find(c=>c.type.startsWith("image/"));l&&(i.preventDefault(),Ut(l))})}t.gifs&&ui(m("#chgifbtn"))}function ui(e){let n=e.parentElement,t=document.createElement("div");t.className="emopop gifpop",t.hidden=!0,t.setAttribute("role","dialog"),t.setAttribute("aria-label","GIF"),t.innerHTML=`<input type="search" class="emosearch" placeholder="${d(a("chat.gif.search"))}" aria-label="${d(a("chat.gif.search"))}"><div class="gifbody"></div><div class="gifby">Powered by GIPHY</div>`,n.appendChild(t);let s=t.querySelector(".emosearch"),r=t.querySelector(".gifbody"),o=0,i=0,l=async()=>{let h=++i;r.innerHTML=J();try{let u=await(await re("/chat/gifs?lang="+L+"&q="+encodeURIComponent(s.value.trim()),{credentials:"same-origin",headers:{Accept:"application/json"}})).json();if(h!==i)return;r.innerHTML=u.gifs&&u.gifs.length?u.gifs.map(f=>`<button type="button" class="gifitem" data-gif="${d(f.id)}"><img src="https://i.giphy.com/media/${d(f.id)}/200w.webp" alt="GIF" loading="lazy" referrerpolicy="no-referrer" width="${f.width}" height="${f.height}"></button>`).join(""):`<p class="muted small emonone">${a("chat.emoji.none")}</p>`}catch{h===i&&(r.innerHTML=`<p class="muted small emonone">${a("chat.err.other")}</p>`)}},c=()=>{t.hidden=!0,document.removeEventListener("pointerdown",g,!0)},g=h=>n.contains(h.target)||c();e.onclick=()=>{if(!t.hidden)return c();t.hidden=!1,document.addEventListener("pointerdown",g,!0),s.focus(),r.childElementCount||l()},s.oninput=()=>{clearTimeout(o),o=setTimeout(l,350)},t.onkeydown=h=>h.key==="Escape"&&c(),r.onclick=async h=>{let p=h.target.closest("[data-gif]");!p||E.busy||(c(),await Ts({gif:p.dataset.gif}))}}let ie={};ie.home=async function(){T.innerHTML=ne.on?pl():`
  <section class="hero"><div class="wrap">
    <div class="eyebrow">${a("hero.eyebrow")}</div>
    <h1>${a("hero.title")}</h1>
    <p class="lead">${a("hero.lead")}</p>
    <div class="cta"><a class="btn primary" href="/guide">${a("hero.play")}</a><a class="btn ghost" href="/ladder">${a("hero.ladder")}</a></div>
    <div class="facts" id="facts">
      <div><b>—</b><span>${a("hero.f.players")}</span></div>
      <div><b>—</b><span>${a("hero.f.today")}</span></div><div><b>—</b><span>${a("hero.f.avg")}</span></div>
    </div>
    <p class="credit">${a("credits",{v:"1.59a"})}</p>
  </div></section>
  <div class="wrap"><main class="page">
    ${ea()}
    <div id="h-me"></div>
    <div class="grid2">
      <section><div class="sec-h"><h2>${a("home.top")}</h2><a href="/ladder">${a("home.all")} →</a></div>${mn()}
        <div class="panel tablewrap" id="h-top">${J()}</div></section>
      ${Ps()}
    </div>
    <div class="grid2">
      <section><div class="sec-h"><h2>${a("home.recent")}</h2><span class="seg" id="hrt"></span><a href="/matches">${a("home.allm")} →</a></div>${mn()}
        <div class="matches c2" id="h-recent">${J()}</div></section>
      <div class="stack" style="gap:28px">
        <section><div class="sec-h"><h2>${a("home.meta")}</h2><a href="/stats">${a("nav.stats")} →</a></div>
          <div class="panel" id="h-meta">${J()}</div><p class="muted small">${a("home.metaNote",{n:3})}</p></section>
        <section><div class="sec-h"><h2>${a("home.start")}</h2><a href="/guide">${a("home.startAll")} →</a></div>
          <ol class="steps panel pad">${Re().steps.map(e=>`<li><div>${e}</div></li>`).join("")}</ol></section>
      </div>
    </div>
  </main></div>`,Jo(),qn(),ne.on&&ml();try{let[e,n]=await Promise.all([pn(),me(!0)]),t=n.filter(ya),s=Math.floor(Date.now()/Qn)*Qn,r=n.filter(k=>k.t>=s),o=r.filter(k=>yn(k)==="w3c").length,i=`${te(o)} · ${te(r.length-o)}`,l=t.filter(k=>k.hasStats&&k.dur).map(k=>k.dur),c=l.length?l.reduce((k,A)=>k+A,0)/l.length:null,g=m("#facts");g&&(g.innerHTML=`
      <div><b>${te(e.length)}</b><span>${a("hero.f.players")}</span></div>
      <div><b>${i}</b><span>${a("hero.f.today")}</span></div><div><b>${c?Math.round(c/6e4):"—"}</b><span>${a("hero.f.avg")}, ${a("common.min")}</span></div>`);let h=m("#h-top"),p=()=>{h&&h.isConnected&&(h.innerHTML=`<table class="lt lt-c">${bs(!0)}<tbody>${fs(e.slice(0,10),!0)}</tbody></table>`)};p(),me(!0).then(k=>{La(k),p()}).catch(()=>{});let u=C.get("hrec")||"stats",f=()=>{let k=m("#h-recent");if(!k)return;let A=(u==="stats"?t.filter(B=>B.hasStats):t).slice(0,4);m("#hrt").innerHTML=["stats","all"].map(B=>`<button type="button" data-r="${B}" aria-pressed="${u===B}">${a("home.rec."+B)}</button>`).join(""),m("#hrt").querySelectorAll("[data-r]").forEach(B=>B.onclick=()=>{u=B.dataset.r,C.set("hrec",u),f()}),k.innerHTML=A.map(B=>ft(B)).join("")||'<div class="panel empty">—</div>'};f();let{R:y}=Bn(t),v=Object.entries(y).filter(([,k])=>k.picks>=3).sort((k,A)=>A[1].wr-k[1].wr||A[1].picks-k[1].picks).slice(0,6),S=m("#h-meta");S&&(S.innerHTML=v.length?`<div class="bars">${v.map(([k,A])=>`
      <a class="bar" href="${P("race",k)}">${j(k,24)}<div class="name"><span>${d(x(k))}</span><span class="track"><i style="width:${A.wr}%"></i></span></div><span class="v">${K(A.wr)}</span></a>`).join("")}</div>`:`<div class="empty">${a("races.fewData")}</div>`);let R=m("#h-me"),b=we.cur==="ladder"&&he()&&e.find(k=>X(k.tag,he()));if(R&&b){let k=e.filter(A=>A.rank<b.rank).at(-1);R.innerHTML=`<a class="panel mebar" href="${P("player",b.tag)}"><span class="mebar-n">${pt(b.rank)||"#"+b.rank}</span>
        <span><b>${z(b.tag)}</b> · MMR <span class="num">${b.mmr}</span>${k?` · ${a("cab.toNext",{n:k.mmr-b.mmr+1,r:k.rank})}`:` · ${a("cab.top1")}`}</span><span class="go">${a("cab.myProfile")} →</span></a>`}}catch(e){console.error(e);let n=m("#h-top");n&&(n.innerHTML=de())}};let sn="season";ie.ladder=async function(){T.innerHTML=`<div class="wrap"><main class="page">
    <header><h1>${a("ladder.title")}</h1><p>${a("ladder.sub")}</p></header>
    ${ea()}
    ${mn()}
    <div class="ptabs" role="tablist"><button type="button" role="tab" data-lt="season" aria-selected="${sn==="season"}">${a("season.tab")}</button><button type="button" role="tab" data-lt="all" aria-selected="${sn==="all"}">${a("season.allTime")}</button></div>
    <div id="lseason" ${sn==="season"?"":"hidden"}></div>
    <div id="lall" ${sn==="all"?"":"hidden"}><div class="filters">
      <label class="sr" for="lq">${a("ladder.search")}</label><input id="lq" type="search" placeholder="${a("ladder.search")}" autocomplete="off" spellcheck="false">
      <label class="sr" for="lr">${a("ladder.region")}</label>
      <select id="lr"><option value="">${a("ladder.allRegions")}</option>${["eu","us","kr","cn","unknown"].map(g=>`<option value="${g}">${a("regions."+g)}</option>`).join("")}</select>
      ${he()?`<button class="chipbtn" id="lme" type="button">${a("cab.findMe")}</button>`:""}
    </div>
    <div id="lvb"></div><div class="panel"><div class="tablewrap" id="lt">${J()}</div><div class="pager" id="lp"></div></div></div>
  </main></div>`,T.querySelectorAll("[data-lt]").forEach(g=>g.onclick=()=>{sn=g.dataset.lt,T.querySelectorAll("[data-lt]").forEach(h=>h.setAttribute("aria-selected",h===g)),m("#lseason").hidden=sn!=="season",m("#lall").hidden=sn!=="all",sn==="season"&&!m("#lseason").innerHTML&&En(m("#lseason"))}),sn==="season"&&De().catch(()=>null).then(()=>{me(!0).then(La).catch(()=>{}),En(m("#lseason"))});let e;try{e=await pn()}catch{m("#lt").innerHTML=de();return}me(!0).then(g=>{La(g),_.current==="ladder"&&l()}).catch(()=>{});let n=25,t=1,s=m("#lq"),r=m("#lr"),o=C.get("ladderRegion");o&&(r.value=o);let i=()=>{let g=s.value.trim().toLowerCase(),h=r.value;return e.filter(p=>(!g||p.tag.toLowerCase().includes(g))&&(!h||Jn(p.region)===h)&&kt(p.tag))};function l(){let g=m("#lvb");g&&(g.innerHTML=ys(e),As(g,()=>{t=1,l()}));let h=i(),p=Math.max(1,Math.ceil(h.length/n));t>p&&(t=p),m("#lt").innerHTML=h.length?`<table class="lt">${bs()}<tbody>${fs(h.slice((t-1)*n,t*n))}</tbody></table>`:`<div class="empty">${a("ladder.none")}</div>`,m("#lp").innerHTML=p>1?`<button id="pp" ${t<=1?"disabled":""}>${a("ladder.prev")}</button><span class="muted">${a("ladder.page",{p:t,n:p})}</span><button id="pn" ${t>=p?"disabled":""}>${a("ladder.next")}</button>`:"";let u=m("#pp"),f=m("#pn");u&&(u.onclick=()=>{t--,l()}),f&&(f.onclick=()=>{t++,l()})}s.oninput=()=>{t=1,l()},s.onkeydown=g=>{g.key==="Enter"&&s.value.includes("#")&&be(P("player",s.value.trim()))},r.onchange=()=>{C.set("ladderRegion",r.value),t=1,l()};let c=m("#lme");c&&(c.onclick=()=>{s.value="",r.value="";let g=e.findIndex(p=>X(p.tag,he()));t=g>=0?Math.floor(g/n)+1:1,l();let h=m("#lt tr.mine");h&&h.scrollIntoView({block:"center"})}),l()};let G={q:"",races:[null,null,null,null],status:"",ver:"",stats:!1,sort:"new",pick:-1,view:C.get("mview")||"table",per:+(C.get("mper")||25),page:1,lo:null,hi:null},Vn=["Alliance","Horde","Chaos","Ancients","Neutral"];function gi(e,n){return`<div class="picker panel" role="dialog" aria-label="${a("matches.pickRace")}">
    <div class="picker-h"><b>${a("matches.pickRace")}</b><button type="button" class="chipbtn" data-race="">${a("matches.anyRace")}</button></div>
    ${Vn.map(t=>`<div class="pf"><span class="muted small">${a("factions."+t)}</span><div class="pg">${Object.entries(H.races).filter(([,s])=>s.f===t).map(([s])=>`<button type="button" class="pick${e===s?" on":""}" data-race="${s}" title="${d(x(s))}">${j(s,40)}<span>${d(x(s))}</span></button>`).join("")}</div></div>`).join("")}
  </div>`}ie.matches=async function(){T.innerHTML=`<div class="wrap"><main class="page">
    <header><h1>${a("matches.title")}</h1><p>${a("matches.sub")}</p></header>
    ${ea()}<div id="mnote"></div>
    ${mn()}
    <section class="panel mfilter">
      <div class="mf-row">
        <div class="mf-col"><span class="lbl">${a("matches.matchup")}</span><div class="slots" id="slots"></div></div>
        <div class="mf-col grow"><label class="lbl" for="mq">${a("matches.filter")}</label><input id="mq" type="search" placeholder="${a("matches.filterPh")}" autocomplete="off" spellcheck="false"></div>
      </div>
      <div id="pickwrap"></div>
      <div class="mf-row">
        <label class="mf-col"><span class="lbl">${a("match.status")}</span><select id="ms"><option value="">${a("matches.all")}</option>${["validated","pending","void","untracked"].map(u=>`<option value="${u}">${a("status."+u)}</option>`).join("")}</select></label>
        <label class="mf-col"><span class="lbl">${a("match.version")}</span><select id="mv"><option value="">${a("matches.allVer")}</option></select></label>
        <label class="mf-col"><span class="lbl">${a("matches.sort")}</span><select id="mo">${["new","old","long","short","mmr"].map(u=>`<option value="${u}">${a("matches.sorts."+u)}</option>`).join("")}</select></label>
        <div class="mf-col range-col"><span class="lbl">${a("matches.lobby")} <b class="num" id="rlab"></b></span>
          <div class="dual"><input type="range" id="rlo" aria-label="${a("matches.lobbyMin")}"><input type="range" id="rhi" aria-label="${a("matches.lobbyMax")}"><i class="dual-fill" id="rfill"></i></div></div>
      </div>
      <div class="mf-row">
        <label class="check"><input id="mst" type="checkbox"> ${a("matches.onlyStats")}</label>
        <button class="chipbtn" id="mreset" type="button">${a("matches.reset")}</button>
        <span class="grow"></span>
        <span class="seg" id="mview"><button type="button" data-v="table" aria-pressed="${G.view==="table"}">${a("matches.vTable")}</button><button type="button" data-v="cards" aria-pressed="${G.view==="cards"}">${a("matches.vCards")}</button></span>
        <label class="small muted">${a("matches.per")} <select id="mper">${[10,25,50,100].map(u=>`<option${G.per===u?" selected":""}>${u}</option>`).join("")}</select></label>
      </div>
    </section>
    <div class="found" id="mfound"></div>
    <div id="ml">${J()}</div><nav class="pager pages" id="mm" aria-label="${a("matches.pages")}"></nav>
  </main></div>`,m("#mq").value=G.q,m("#ms").value=G.status,m("#mo").value=G.sort,m("#mst").checked=G.stats;try{await me(),await De().catch(()=>null),await pn().catch(()=>null)}catch{m("#ml").innerHTML=de();return}function e(){let u=[...new Set(W.list.map(f=>f.ver).filter(Boolean))].sort().reverse();m("#mv").innerHTML=`<option value="">${a("matches.allVer")}</option>`+u.map(f=>`<option value="${d(f)}">${d(f)}</option>`).join(""),m("#mv").value=G.ver}let n=1400,t=1700;function s(){let u=W.list.map(an).filter(Boolean);u.length&&(n=Math.floor(Math.min(...u)/10)*10,t=Math.ceil(Math.max(...u)/10)*10),[m("#rlo"),m("#rhi")].forEach(f=>{f.min=n,f.max=t,f.step=5}),m("#rlo").value=G.lo??n,m("#rhi").value=G.hi??t,r()}function r(){let u=+m("#rlo").value,f=+m("#rhi").value;m("#rlab").textContent=`${Math.min(u,f)}–${Math.max(u,f)}`;let y=m("#rfill"),v=t-n||1;y.style.left=(Math.min(u,f)-n)/v*100+"%",y.style.width=Math.abs(f-u)/v*100+"%"}function o(){let u=+m("#rlo").value,f=+m("#rhi").value,y=Math.min(u,f),v=Math.max(u,f);G.lo=y>n?y:null,G.hi=v<t?v:null,G.page=1,r(),h()}function i(){m("#slots").innerHTML=G.races.map((f,y)=>`${y?'<span class="vs">vs</span>':""}<button type="button" class="slot s${y}b${G.pick===y?" active":""}" data-slot="${y}" aria-label="${a("matches.slot",{n:y+1})}: ${f?d(x(f)):a("matches.anyRace")}">${f?j(f,32):'<span class="ic blank">?</span>'}</button>`).join(""),m("#slots").querySelectorAll("[data-slot]").forEach(f=>f.onclick=()=>{let y=+f.dataset.slot;G.pick=G.pick===y?-1:y,i()});let u=m("#pickwrap");u.innerHTML=G.pick>=0?gi(G.races[G.pick]):"",u.querySelectorAll("[data-race]").forEach(f=>f.onclick=()=>{G.races[G.pick]=f.dataset.race||null,G.pick=-1,G.page=1,i(),h()})}function l(){let u=G.q.trim().toLowerCase(),f=Xn(u),y=G.races.filter(Boolean),v=W.list.filter(R=>{if(!ya(R)||G.status&&R.status!==G.status||G.ver&&R.ver!==G.ver||G.stats&&!R.hasStats)return!1;if(y.length){let b=R.races.slice();for(let k of y){let A=b.indexOf(k);if(A<0)return!1;b.splice(A,1)}}if(G.lo!=null||G.hi!=null){let b=an(R);if(!b||G.lo!=null&&b<G.lo||G.hi!=null&&b>G.hi)return!1}return!(u&&!(ba(R,f)||R.players.some(b=>b.tag.toLowerCase().includes(u))))}),S={new:(R,b)=>b.t-R.t,old:(R,b)=>R.t-b.t,long:(R,b)=>(b.dur||0)-(R.dur||0),short:(R,b)=>(R.dur||9e9)-(b.dur||9e9),mmr:(R,b)=>(an(b)||0)-(an(R)||0)}[G.sort];return v.sort(S)}function c(u){return`<div class="panel tablewrap"><table class="arch"><thead><tr>
      <th>${a("matches.colNum")}</th><th>${a("matches.colDate")}</th><th>${a("matches.colPlayers")}</th><th class="hide-sm">${a("matches.colGame")}</th><th>${a("match.duration")}</th><th class="hide-sm">${a("match.status")}</th><th class="rpcol" title="${d(a("replay.col"))}">${a("replay.col")}</th></tr></thead><tbody>
      ${u.map(f=>{let y=an(f);return`<tr data-go="${P("match",f.id)}" tabindex="0" data-mid="${d(f.id)}">
        <td class="num">${d(ds(f))}</td>
        <td class="num nowrap">${tt(f.start)}</td>
        <td><div class="hgrid${f.hasStats?"":" slim"}">${f.players.slice().sort((v,S)=>v.slot-S.slot).map(v=>js(f,v,he()||"",!0)).join("")}</div>${f.hasStats?"":`<div class="nostat muted small">${a("matches.noStatsLong")}</div>`}</td>
        <td class="hide-sm"><div class="gcell"><span>${d(f.name?f.name.replace(/^\[RANKED\]\s*/,""):"#"+f.num)}</span><span class="muted small">v${d(f.ver)}${y?` · <b class="lobby">MMR ${y}</b>`:""}</span></div></td>
        <td><div class="dcell"><span class="num">${ge(f.dur,f.durApprox)}</span>${f.dur?`<i class="durbar wide"><i style="width:${Math.min(100,f.dur/45e5*100)}%"></i></i>`:""}</div></td>
        <td class="hide-sm">${Aa(f.status)}</td><td class="rpcol">${yt(f)}</td></tr>`}).join("")}</tbody></table></div>`}function g(u){let f=Math.max(1,Math.ceil(u/G.per));if(G.page>f&&(G.page=f),f===1)return"";let y=G.page,v=[...new Set([1,f,y-2,y-1,y,y+1,y+2].filter(b=>b>=1&&b<=f))].sort((b,k)=>b-k),S=`<button data-pg="${y-1}" ${y<=1?"disabled":""} aria-label="${a("ladder.prev")}">‹</button>`,R=0;return v.forEach(b=>{b-R>1&&(S+='<span class="muted">…</span>'),S+=`<button data-pg="${b}"${b===y?' aria-current="page" class="on"':""}>${b}</button>`,R=b}),S+=`<button data-pg="${y+1}" ${y>=f?"disabled":""} aria-label="${a("ladder.next")}">›</button>`,S+=`<span class="jump"><label for="mjump" class="small muted">${a("matches.goto")}</label><input id="mjump" type="number" min="1" max="${f}" inputmode="numeric"><button id="mgo">${a("matches.go")}</button></span>`,S}function h(){let u=l(),f=u.slice((G.page-1)*G.per,G.page*G.per);m("#mfound").innerHTML=`<span class="lbl">${a("matches.allGames")}</span> <b class="num">${te(W.list.length)}</b>${u.length!==W.list.length?` · ${a("matches.found",{n:te(u.length),m:te(W.list.length)})}`:""}`,m("#ml").innerHTML=u.length?G.view==="table"?c(f):`<div class="matches">${f.map(R=>ft(R)).join("")}</div>`:`<div class="panel empty">${a("matches.none")}</div>`;let y=m("#mm");y.innerHTML=g(u.length),y.querySelectorAll("[data-pg]").forEach(R=>R.onclick=()=>{G.page=+R.dataset.pg,h(),m("#mfound").scrollIntoView({block:"start"})});let v=()=>{let R=+m("#mjump").value;R>=1&&(G.page=R,h(),m("#mfound").scrollIntoView({block:"start"}))},S=m("#mgo");S&&(S.onclick=v,m("#mjump").onkeydown=R=>{R.key==="Enter"&&v()}),m("#mnote").innerHTML=Go()}let p=()=>{G.page=1,h()};m("#mq").oninput=u=>{G.q=u.target.value,p()},m("#ms").onchange=u=>{G.status=u.target.value,p()},m("#mv").onchange=u=>{G.ver=u.target.value,p()},m("#mo").onchange=u=>{G.sort=u.target.value,p()},m("#mst").onchange=u=>{G.stats=u.target.checked,p()},m("#rlo").oninput=o,m("#rhi").oninput=o,m("#mper").onchange=u=>{G.per=+u.target.value,C.set("mper",G.per),p()},m("#mview").querySelectorAll("[data-v]").forEach(u=>u.onclick=()=>{G.view=u.dataset.v,C.set("mview",G.view),m("#mview").querySelectorAll("[data-v]").forEach(f=>f.setAttribute("aria-pressed",f===u)),h()}),m("#mreset").onclick=()=>{Object.assign(G,{q:"",races:[null,null,null,null],status:"",ver:"",stats:!1,sort:"new",pick:-1,page:1,lo:null,hi:null}),ie.matches()},W.onUpdate=()=>{_.current==="matches"&&(e(),s(),h())},e(),s(),i(),h()},ie.match=async function(e){T.innerHTML=`<div class="wrap"><main class="page">${J()}</main></div>`;try{await me(),await De().catch(()=>null)}catch{T.innerHTML=`<div class="wrap"><main class="page">${de()}</main></div>`;return}let n=W.list.find(c=>c.id===e);if(!n&&!W.done&&(await me(!0),n=W.list.find(c=>c.id===e)),!n){T.innerHTML=`<div class="wrap"><main class="page"><a href="/matches" class="back">${a("match.back")}</a><div class="panel empty">${a("match.notFound")}</div></main></div>`;return}yn(n)==="w3c"&&await pn("w3c").catch(()=>null);let t=an(n),s=n.status==="validated"&&!nn(n)?await ut(n.id):null,r=c=>{if(nn(n))return c.w3c?"":'<span class="muted small">—</span>';let g=s&&s[c.slot];return g?`<span class="mmrcell"><span class="num muted">${Math.round(g[0])} → <b>${Math.round(g[0]+g[1])}</b></span>${Dn(g)}</span>`:`<span class="muted small">${n.status==="pending"?a("match.rcPending"):"—"}</span>`},o=n.players.map(c=>`<tr data-go="${P("player",c.tag)}" tabindex="0">
    <td>${gt(c.place)}</td>
    <td><span class="who"><b>${z(c.tag)}</b><span class="tag">${qe(c.tag)}</span></span><div class="muted small">${d(a("regions."+Jn(c.region)))}${pe&&!nn(n)?(g=>g?` · MMR ${g.mmr}`:"")(pe.find(g=>X(g.tag,c.tag))):""}</div></td>
    <td>${c.race?`<span class="who">${j(c.race,32)}<span>${d(x(c.race))}${c.rerolls?`<div class="muted small">${a("match.from",{r:d(x(c.initRace))})}</div>`:""}</span></span>`:"—"}</td>
    <td><div class="named">${c.bonus.length?c.bonus.map((g,h)=>g?`<span class="nm">${j(g,32,ht(g,h))}<span>${d(x(g))}<div class="muted small">${mt(h)}</div></span></span>`:"").join(""):"—"}</div></td>
    <td>${c.aura?`<span class="nm">${j(c.aura,32)}<span>${d(x(c.aura))}</span></span>`:"—"}</td>
    <td>${c.ult?`<span class="nm">${j(c.ult,32)}<span>${d(x(c.ult))}</span></span>`:`<span class="muted small">${a("lo.noUlt")}</span>`}</td>
    <td class="n num hide-sm">${c.alive?ge(c.alive):"—"}</td>
    <td><div class="rescell">${c.result==="WIN"?`<span class="res-w">${a("match.win")}</span>`:c.result==="LOSS"?`<span class="res-l">${a("match.loss")}</span>`:"—"}${r(c)}${Ms(c.w3c)}</div></td>
  </tr>`).join(""),i=Math.max(...n.players.map(c=>c.alive||0),n.dur||0),l=n.hasStats&&i?`<section><div class="sec-h"><h2>${a("match.life")}</h2></div><div class="panel life">${n.players.map(c=>`
    <div class="lrow"><span class="lname">${gt(c.place)}${c.race?j(c.race,24):""}<b>${z(c.tag)}</b></span>
      <span class="ltrack"><i style="width:${(c.alive||0)/i*100}%"></i></span><span class="num muted">${ge(c.alive)}</span></div>`).join("")}</div></section>`:"";T.innerHTML=`<div class="wrap"><main class="page">
    <a href="/matches" class="back">${a("match.back")}</a>
    <header class="mhead"><h1>${d(n.name||"#"+n.num)}</h1>${yt(n,!0)}</header>
    <div class="panel kv k5">
      <div><b class="sm">${le(n.start)}</b><span>${a("match.started")}</span></div>
      <div><b>${ge(n.dur,n.durApprox)}</b><span>${a("match.duration")}</span></div>
      <div><b>${t||"—"}</b><span>${a("matches.lobby")}</span></div>
      <div><b class="sm">v${d(n.ver)}</b><span>${a("match.version")}</span></div>
      <div><b class="sm">${Aa(n.status)}</b><span>${a("match.status")}</span></div>
    </div>
    <div id="mannul"></div>
    ${n.hasStats?"":`<p class="note">${a("match.noStats")}</p>`}
    <div class="panel tablewrap"><table class="mtable"><thead><tr>
      <th>${a("match.place")}</th><th>${a("match.player")}</th><th>${a("match.race")}</th><th>${a("match.bonus")}</th><th>${a("match.aura")}</th><th>${a("match.ult")}</th>
      <th class="n hide-sm">${a("match.alive")}</th><th>${a("match.result")} · MMR</th></tr></thead><tbody>${o}</tbody></table></div>
    ${l}
    <section><div class="sec-h"><h2>${a("match.timeline")}</h2>${n.tl?`<span class="pill ${n.tl.st==="complete"?"ok":"wait"}">${n.tl.st==="complete"?a("match.tlComplete"):a("match.tlTruncated")}</span>`:""}</div>
      <div class="panel" id="tl">${n.tl?"":`<div class="empty">${a("match.tlNone")}</div>`}</div></section>
  </main></div>`,n.tl&&pi(n),kr(n)};function pi(e){let n=new Set(["INITIAL_RACE","REPICK_RACE","RACE_BAN","PICK_BONUS","PICK_AURA","PICK_ULTIMATE","USE_ULTIMATE","HERO_BUY","UP_FORT2","UP_FORT3","UP_BARRACK2","UP_BARRACK3","UP_BARRACK4"]),t={};e.players.forEach(l=>t[l.slot]=l.tag);let s="key",r=null,o=m("#tl");function i(){let l=e.tl.e.filter(c=>(s==="all"||n.has(c[1]))&&(r==null||c[0]===r));o.innerHTML=`<div class="tl-filter">
      <button data-mode="key" aria-pressed="${s==="key"}">${a("match.tlKey")}</button><button data-mode="all" aria-pressed="${s==="all"}">${a("match.tlAll")} · ${e.tl.e.length}</button>
      <span class="sp"></span>
      <button data-who="" aria-pressed="${r==null}">${a("match.tlAllPlayers")}</button>
      ${e.players.map(c=>`<button data-who="${c.slot}" aria-pressed="${r===c.slot}"><span class="dot s${c.slot%4}"></span>${z(c.tag)}</button>`).join("")}
    </div><div class="timeline">${l.map(c=>{let g=Ao(c,e.players,H.raceObjects,H.codes,e.tl.e);return`<div class="tl-row">
      <span class="time">${ge(c[3])==="—"?"0:00":ge(c[3])}</span><span class="slot s${c[0]%4}" title="${d(t[c[0]]||"")}"></span>
      <span class="txt">${j(g,24)}<span>${d(x(g))}</span><span class="kind">${d(a("ev."+c[1])==="ev."+c[1]?c[1]:a("ev."+c[1]))} · ${z(t[c[0]])}</span></span>
    </div>`}).join("")}</div>`,o.querySelectorAll("[data-mode]").forEach(c=>c.onclick=()=>{s=c.dataset.mode,i()}),o.querySelectorAll("[data-who]").forEach(c=>c.onclick=()=>{r=c.dataset.who===""?null:+c.dataset.who,i()})}i()}function mi(e){let n=e.reduce((s,r)=>s+r,0);if(!n)return'<div class="empty">—</div>';let t=Math.max(...e);return`<div class="pdist">${e.map((s,r)=>`<div class="pd"><span class="place p${r+1}">${r+1}</span><span class="track"><i class="q${r+1}" style="width:${s/t*100}%"></i></span><span class="num muted">${s} · ${K(N(s,n))}</span></div>`).join("")}</div>`}function hi(e){return e.length?`<table><thead><tr><th>${a("stats.col.race")}</th><th class="n">${a("player.games")}</th><th class="n">${a("stats.col.wr")}</th><th class="n">${a("stats.col.place")}</th></tr></thead><tbody>
    ${e.map(n=>`<tr data-go="${P("race",n.c)}" tabindex="0"><td><span class="who">${j(n.c,24)}<b>${d(x(n.c))}</b></span></td><td class="n">${n.n}</td><td class="n">${K(n.wr)}</td><td class="n">${Hn(n.place)}</td></tr>`).join("")}</tbody></table>`:'<div class="empty">—</div>'}function fi(e){return e.length?`<table><thead><tr><th>${a("player.opp")}</th><th class="n">${a("player.together")}</th><th class="n">${a("player.score")}</th></tr></thead><tbody>
    ${e.map(n=>`<tr data-go="${P("player",n.tag)}" tabindex="0"><td><span class="who"><b>${z(n.tag)}</b><span class="tag">${qe(n.tag)}</span></span></td><td class="n">${n.n}</td>
      <td class="n"><span class="${n.up>n.down?"res-w":n.up<n.down?"res-l":"muted"}">${n.up}–${n.down}</span></td></tr>`).join("")}</tbody></table>`:'<div class="empty">—</div>'}function Ns(e,n){let t=n&&n[0];if(t)return`<div class="ava">${j(t.c,96,x(t.c))}</div>`;let s=0;for(let r of String(e))s=(s*31+r.charCodeAt(0))%360;return`<div class="ava ini" style="--h:${s}"><span>${d(Zn(String(e).split("#")[0]))}</span></div>`}let se={tab:"history",q:"",per:+(C.get("pper")||10),page:1};function js(e,n,t,s){return`<div class="hp${X(n.tag,t)?" self":""}${n.slot===e.winner?" won":""}">
      <span class="hline"><i class="sq s${n.slot%4}" aria-hidden="true"></i><a href="${P("player",n.tag)}" class="hn" title="${d(n.tag)}">${n.slot===e.winner?'<span class="crown">♛</span>':""}${z(n.tag)}</a>${n.place&&e.hasStats?`<span class="pl muted small">${n.place}</span>`:""}${s&&!nn(e)&&e.status==="validated"?`<span class="dm-slot" data-s="${n.slot}"></span>`:""}${Ms(n.w3c)}</span>
      ${n.race?`<span class="hl">${j(n.race,24)}${n.bonus.map((r,o)=>r?j(r,24,ht(r,o)):"").join("")}${n.aura?`<i class="gap"></i>${j(n.aura,24)}`:""}${n.ult?j(n.ult,24):""}</span>${Us(n)}`:""}</div>`}function bi(e,n){return`<div class="panel tablewrap"><table class="htable"><thead><tr><th>${a("matches.colNum")}</th><th class="hide-sm">${a("matches.colDate")}</th><th>${a("matches.colPlayers")}</th><th class="n">ELO</th><th class="n">${a("player.time")}</th><th class="rpcol"><span class="sr">${a("replay.col")}</span></th></tr></thead><tbody>
    ${e.map(t=>{let s=t.players.find(o=>X(o.tag,n)),r=an(t);return`<tr data-go="${P("match",t.id)}" tabindex="0" data-mid="${d(t.id)}">
      <td class="num">${d(ds(t))}<div class="muted small show-sm">${tt(t.start)}</div>${t.status!=="validated"?`<div class="stmini ${t.status}">${d(a("status."+t.status))}</div>`:""}</td><td class="num nowrap hide-sm">${tt(t.start)}</td>
      <td><div class="hgrid${t.hasStats?"":" slim"}">${t.players.slice().sort((o,i)=>o.slot-i.slot).map(o=>js(t,o,n)).join("")}</div>${t.hasStats?"":`<div class="nostat muted small">${a("matches.noStatsLong")}</div>`}</td>
      <td class="n elo">${nn(t)?s&&s.w3c?Dn(s.w3c):'<span class="muted small">—</span>':t.status==="validated"&&s?`<span class="dm-slot" data-s="${s.slot}">…</span>`:`<span class="muted small">${t.status==="pending"?"⏳":"—"}</span>`}</td>
      <td class="n"><div class="tcell"><span class="num">${ge(t.dur,t.durApprox)}</span>${r?`<b class="lobby small">MMR ${r}</b>`:""}</div></td>
      <td class="rpcol">${yt(t)}</td></tr>`}).join("")}</tbody></table></div>`}ie.player=async function(e){T.innerHTML=`<div class="wrap"><main class="page">${J()}</main></div>`;let n,t;try{[n,t]=await Promise.all([Co(e),me(!0)]),await De().catch(()=>null),t.some(v=>yn(v)==="w3c"&&v.players.some(S=>X(S.tag,e)))&&await pn("w3c").catch(()=>null)}catch{T.innerHTML=`<div class="wrap"><main class="page">${de()}</main></div>`;return}let s=Do(e,t);if(!n&&!s.mine.length){T.innerHTML=`<div class="wrap"><main class="page"><a href="/ladder" class="back">${a("player.back")}</a><div class="panel empty">${a("player.notFound")}</div></main></div>`;return}let r=n?n.tag:s.realTag;n&&!n.region&&s.rows.length&&(n.region=s.rows[0].p.region);let o=he()&&X(he(),r);se.tag!==r&&(se.tag=r,se.page=1,se.q="",se.tab="history");let i=n&&n.w3c,l=(v,S,R,b)=>`<div class="srow"><span class="si" aria-hidden="true">${v}</span><span>${S}</span><b class="num"${b?` id="${b}"`:""}>${R}</b></div>`;T.innerHTML=`<div class="wrap"><main class="page">
    <a href="/ladder" class="back">${a("player.back")}</a>
    <div class="profile">
      <aside class="panel pside">
        <div class="pname">${pt(n&&n.rank)}<div><h1>${z(r,n&&n.cc)} ${Fe(r)} </h1><span class="muted small">${qe(r)}${n?" · "+d(a("regions."+Jn(n.region))):""}</span></div></div>
        ${Ns(r,s.raceList)}
        <div class="psec"><span class="lbl">${a("player.form")}</span>${s.form.length?Fo(s.form.slice().reverse()):'<span class="muted">—</span>'}
          ${s.form.length?`<span class="formbar"><i style="width:${N(s.form.filter(v=>v.p.result==="WIN").length,s.form.length)}%"></i></span>`:""}</div>
        ${i?`<span class="lbl">${a("pool.ladder")}</span>`:""}
        <div class="slist">
          ${l("⇅","MMR",n?n.mmr:"…","pmmr")}
          ${l("↶",a("player.prevMmr"),"…","pprev")}
          ${l("#",a("player.rank"),n?"#"+n.rank:"—")}
          ${l("▲",a("ladder.wins"),n?n.wins:s.rows.filter(v=>v.p.result==="WIN").length)}
          ${l("▼",a("ladder.losses"),n?n.losses:s.rows.filter(v=>v.p.result==="LOSS").length)}
          ${l("%",a("ladder.wr"),n?K(n.wr):s.form.length?K(N(s.rows.filter(v=>v.p.result==="WIN").length,s.rows.filter(v=>v.p.result).length)):"—")}
          ${l("Σ",a("ladder.games"),n?n.games:s.mine.length)}
          ${l("★",a("player.peakMmr"),"…","ppeak")}
        </div>
        ${i?`<div class="psec pw3c"><span class="lbl">${a("pool.w3c")}</span><div class="slist">
          ${l("⇅","MMR",i.mmr)}
          ${l("#",a("player.rank"),i.rank?"#"+i.rank:"—")}
          ${l("▲",a("ladder.wins"),i.wins)}
          ${l("▼",a("ladder.losses"),i.losses)}
          ${l("%",a("ladder.wr"),K(i.wr))}
          ${l("Σ",a("ladder.games"),i.games)}
          ${l("★",a("player.peakMmr"),"…","pw3peak")}
        </div>${i.prov?`<span class="pill wait">${a("ladder.prov")}</span>`:""}</div>`:""}
        ${Ma?`<div class="regline ${Cn(r)?"yes":"no"}">${Cn(r)?`${bt}<span><b>${a("reg.yes")}</b>${Ss(r)?`<small>${a("reg.since",{d:Ss(r)})}</small>`:""}</span>`:`${vt}<span><b>${a("reg.noShort")}</b><small>${a("reg.no")}</small></span>`}</div>`:""}
        ${o?`<button class="btn ghost2 wide" id="plogout" type="button">${a("cab.logout")}</button>`:""}
        ${n&&n.prov?`<span class="pill wait">${a("ladder.prov")}</span>`:""}
      </aside>
      <section class="pmain">
        ${o&&n?vi(n,pe||[],s):""}
        <div class="ptabs" role="tablist">${["history","stats","rivals","info"].map(v=>`<button type="button" role="tab" data-tab="${v}" aria-selected="${se.tab===v}">${a("player.tabs."+v)}</button>`).join("")}</div>
        <div id="ptab"></div>
      </section>
    </div>
  </main></div>`;let c=ms(r,t.filter(v=>yn(v)==="ladder"));i&&ms(r,t.filter(v=>yn(v)==="w3c")).then(v=>{let S=m("#pw3peak");S&&(S.textContent=v.length?Math.round(Math.max(...v.map(R=>R.after))):"—")}).catch(()=>{}),c.then(v=>{if(!v.length){["#pprev","#ppeak","#pmmr"].forEach(R=>{let b=m(R);b&&b.textContent==="…"&&(b.textContent="—")});return}let S=v[v.length-1];!n&&m("#pmmr")&&(m("#pmmr").textContent=Math.round(S.after)),m("#pprev")&&(m("#pprev").innerHTML=`${Math.round(S.before)} ${Dn([S.before,S.change])}`),m("#ppeak")&&(m("#ppeak").textContent=Math.round(Math.max(...v.map(R=>R.after))))});function g(){let v=m("#ptab"),S=se.q.trim().toLowerCase(),R=Xn(S),b=s.mine.filter(U=>!S||ba(U,R)||U.players.some(O=>!X(O.tag,r)&&O.tag.toLowerCase().includes(S))||U.races.some(O=>x(O).toLowerCase().includes(S))),k=Math.max(1,Math.ceil(b.length/se.per));se.page>k&&(se.page=k);let A=b.slice((se.page-1)*se.per,se.page*se.per);v.innerHTML=`<div class="filters">
        <label class="sr" for="phq">${a("player.searchHist")}</label><input id="phq" type="search" placeholder="${a("player.searchHist")}" value="${d(se.q)}" autocomplete="off" spellcheck="false">
        <label class="small muted">${a("matches.per")} <select id="pper">${[10,25,50,100].map(U=>`<option${se.per===U?" selected":""}>${U}</option>`).join("")}</select></label>
      </div>
      ${b.length?bi(A,r):`<div class="panel empty">${a("matches.none")}</div>`}
      <nav class="pager pages" id="php"></nav>`;let B=m("#php");if(k>1){let U=se.page,O=[...new Set([1,k,U-1,U,U+1].filter($=>$>=1&&$<=k))].sort(($,F)=>$-F),$e=`<button data-pg="${U-1}" ${U<=1?"disabled":""}>‹</button>`,Be=0;O.forEach($=>{$-Be>1&&($e+='<span class="muted">…</span>'),$e+=`<button data-pg="${$}"${$===U?' class="on" aria-current="page"':""}>${$}</button>`,Be=$}),B.innerHTML=$e+`<button data-pg="${U+1}" ${U>=k?"disabled":""}>›</button>`,B.querySelectorAll("[data-pg]").forEach($=>$.onclick=()=>{se.page=+$.dataset.pg,g()})}let M=m("#phq");M.oninput=()=>{se.q=M.value,se.page=1;let U=M.selectionStart;g();let O=m("#phq");O.focus(),O.setSelectionRange(U,U)},m("#pper").onchange=U=>{se.per=+U.target.value,C.set("pper",se.per),se.page=1,g()}}function h(){m("#ptab").innerHTML=`<div class="stack" style="gap:24px">
      <section><div class="sec-h"><h2 class="h3">${a("player.mmrChart")}</h2><span class="muted small" id="pmx"></span></div><div class="panel" id="pmc">${J()}</div></section>
      <div class="grid2">
        <section><div class="sec-h"><h2 class="h3">${a("player.places")}</h2></div><div class="panel">${mi(s.places)}</div></section>
        <section><div class="sec-h"><h2 class="h3">${a("player.bonuses")}</h2></div><div class="panel">${s.bonusList.length?vs(s.bonusList.slice(0,6).map(v=>[v.c,v.n]),s.bonusList[0].n,v=>a("player.played",{n:v})):'<div class="empty">—</div>'}</div></section>
      </div>
      <section><div class="sec-h"><h2 class="h3">${a("player.races")}</h2></div><div class="panel tablewrap">${hi(s.raceList)}</div></section>
    </div>`,c.then(v=>{let S=m("#pmc");if(S&&(S.innerHTML=Ko(v),v.length)){let R=v.filter(b=>kn()-b.m.t<7*Qn).reduce((b,k)=>b+k.change,0);m("#pmx").innerHTML=`${a("player.week")} <span class="dm ${R>0?"up":R<0?"down":""}" title="${Ua(R)}">${Rt(R)}</span>`}})}function p(){m("#ptab").innerHTML=`<div class="panel tablewrap">${fi(s.rivals.slice(0,40))}</div><p class="muted small">${a("player.scoreHint")}</p>`}function u(){let v=s.mine.map(O=>O.t).filter(Boolean),S=v.length?Math.min(...v):null,R=v.length?Math.max(...v):null,b=s.rows.reduce((O,$e)=>O+($e.p.alive||$e.m.dur||0),0),k=gn(s.placed.map(O=>O.p.aura)).slice(0,1)[0],A=gn(s.placed.map(O=>O.p.ult)).slice(0,1)[0],B=s.placed.filter(O=>O.p.rerolls>0).length,M=new Set(s.mine.map(O=>(O.start||"").slice(0,10))).size,U=(O,$e)=>`<div class="srow"><span>${O}</span><b>${$e}</b></div>`;m("#ptab").innerHTML=`<div class="panel slist info">
      ${U("BattleTag",z(r,n&&n.cc)+qe(r))}
      ${U(a("ladder.region"),n?d(a("regions."+Jn(n.region))):"—")}
      ${U(a("player.country"),n&&n.cc?`${zo(n.cc)} <span class="small muted">${d(a("player.countryNote"))}</span>`:"—")}
      ${U(a("player.first"),S?le(new Date(S).toISOString()):"—")}
      ${U(a("player.last"),R?le(new Date(R).toISOString()):"—")}
      ${U(a("player.daysActive"),M)}
      ${U(a("player.timePlayed"),b?Ce(b):"—")}
      ${U(a("player.avgAlive"),s.avgAlive?ge(s.avgAlive):"—")}
      ${U(a("player.avgPlace"),Hn(s.avgPlace))}
      ${U(a("player.favAura"),k?`<span class="who">${j(k[0],24)}${d(x(k[0]))}</span>`:"—")}
      ${U(a("player.favUlt"),A?`<span class="who">${j(A[0],24)}${d(x(A[0]))}</span>`:"—")}
      ${U(a("player.rerolled"),s.placed.length?`${B} / ${s.placed.length}`:"—")}
    </div>`}let f={history:g,stats:h,rivals:p,info:u};T.querySelectorAll("[data-tab]").forEach(v=>v.onclick=()=>{se.tab=v.dataset.tab,T.querySelectorAll("[data-tab]").forEach(S=>S.setAttribute("aria-selected",S===v)),f[se.tab]()}),f[se.tab]();let y=m("#plogout");y&&(y.onclick=ki)};function vi(e,n,t){let s=n.filter(g=>g.rank<e.rank).at(-1),r=n.find(g=>g.rank>e.rank),o=n.find(g=>g.rank>=10),i=kn(),l=t.rows.filter(g=>i-g.m.t<Qn),c=s?Math.max(4,Math.min(100,(e.mmr-(r?r.mmr:e.mmr-50))/Math.max(1,s.mmr-(r?r.mmr:e.mmr-50))*100)):100;return`<div class="panel cab"><div class="cab-rank">
    <div class="big-rank"><b>#${e.rank}</b><span>${a("cab.of",{n:n.length})}</span></div>
    <div class="goal">
      <div class="goal-h"><span class="eyebrow">${a("cab.progress")}</span>${s?`<span>${a("cab.toNext",{n:s.mmr-e.mmr+1,r:s.rank})} · ${z(s.tag)}</span>`:`<span>${a("cab.top1")}</span>`}</div>
      <span class="track big"><i style="width:${c}%"></i></span>
      <div class="goal-f muted small">${o&&e.rank>10?a("cab.toTop10",{n:o.mmr-e.mmr+1}):e.rank<=10?a("cab.inTop10"):""}${r?` · ${a("cab.lead",{n:e.mmr-r.mmr,who:z(r.tag)})}`:""} · ${a("cab.today")}: ${l.length}</div>
    </div></div></div>`}async function ki(){try{if(!(await re("/auth/logout",{method:"POST",credentials:"same-origin"})).ok)throw new Error("logout_failed")}catch{Q(a("common.error"));return}Z.user=null,Ln(),_()}ie.me=async function(){if(Z.user){be("/player/"+encodeURIComponent(Z.user.battletag),!0);return}T.innerHTML=`<div class="wrap"><main class="page narrow">
    <header><span class="eyebrow">Battle.net</span><h1>${a("cab.setupT")}</h1><p>${a("cab.loginP")}</p></header>
    <div class="panel pad stack login">${aa(!0)||`<p class="note">${a("cab.noService")}</p>`}<p class="muted small">${a("cab.bnetWhy")}</p></div>
  </main></div>`},ie.races=async function(e){e=Xs.includes(e)?e:"races";let n=C.get("raceFaction")||"";if(T.innerHTML=`<div class="wrap"><main class="page">
    <header><h1>${a("races.title")}</h1><p>${a("races.sub")}</p></header>
    ${Ci(e)}${e==="races"?'<div class="seg" id="rf"></div><div id="rg"></div>':'<div id="kb"></div>'}</main></div>`,e!=="races")return Di(e);let t=null;me(!0).then(r=>{t=Bn(r).R,_.current==="races"&&s()}).catch(()=>{});function s(){m("#rf").innerHTML=[""].concat(Vn).map(o=>`<button data-f="${o}" aria-pressed="${n===o}">${a(o?"factions."+o:"races.all")}</button>`).join(""),m("#rf").querySelectorAll("button").forEach(o=>o.onclick=()=>{n=o.dataset.f,C.set("raceFaction",n),s()});let r=(n?[n]:Vn).map(o=>{let i=Object.entries(H.races).filter(([,l])=>l.f===o);return`<section style="margin-top:18px"><div class="sec-h"><h2>${a("factions."+o)}</h2></div><div class="races">${i.map(([l,c])=>{let g=t&&t[l];return`<a class="panel race" href="${P("race",l)}">${j(l,56)}<div><h3>${d(L==="ru"?c.ru:c.en)}</h3>
          <div class="sub"><span class="diff d-${d(c.diff)}">${d(L==="ru"&&H.diff_ru[c.diff]||c.diff)}</span>${L==="ru"?` · ${d(c.en)}`:""}</div>
          <div class="stat muted">${g?`<span>${g.picks} ${a("races.picks")}</span><span>${g.picks?K(g.wr)+" "+a("races.wr"):""}</span>`:"&nbsp;"}</div></div></a>`}).join("")}</div></section>`}).join("");m("#rg").innerHTML=r}s()},ie.race=async function(e,n){e=Uo(e);let t=H.races[e];if(!t){be("/races");return}n=Ys.includes(n)?n:"overview";let s=n==="overview"?P("race",e):P("race",e,n);He()!==s&&history.replaceState(history.state,"",s);let r=He(),o=()=>_.current==="race"&&He()===r,i=_s(Ys.map(c=>[c,a("kb.tab."+c),c==="overview"?P("race",e):P("race",e,c)]),n,x(e)),l=["Units","Buildings","Upgrades","Magic"].filter(c=>t.sec[c]&&t.sec[c].length);T.innerHTML=`<div class="wrap"><main class="page">
    <a href="/races" class="back">${a("races.back")}</a>
    <header class="racehead">${j(e,64)}<div><h1>${d(L==="ru"?t.ru:t.en)}</h1>
      <div class="muted">${d(a("factions."+t.f))} · ${a("races.diff")}: <span class="diff d-${d(t.diff)}">${d(L==="ru"&&H.diff_ru[t.diff]||t.diff)}</span>
      ${t.by?" · "+d(a("races.by",{a:t.by})):""}${t.rw?", "+d(a("races.rw",{a:t.rw})):""}</div></div></header>
    <div class="panel kv" id="rk">${["picks","wr","place","alive"].map(c=>`<div><b>—</b><span>${a("races.k."+c)}</span></div>`).join("")}</div>
    ${i}${n==="overview"?`<div class="panel"><p class="trait">${d(t.tr[L])}</p>
      <div class="cols">${l.map(c=>`<section><h3>${d((L==="ru"?{Units:"Юниты",Buildings:"Здания",Upgrades:"Улучшения",Magic:"Магия"}:{Units:"Units",Buildings:"Buildings",Upgrades:"Upgrades",Magic:"Magic"})[c])}</h3>
        <ul>${t.sec[c].map(g=>`<li>${d(Po(g))}</li>`).join("")}</ul></section>`).join("")}</div>
    </div>`:""}
    ${n==="stats"?`<div class="grid2" id="rpop">${J()}</div>
    <section id="rmu"></section>
    <section><div class="sec-h"><h2>${a("races.recent")}</h2></div><div class="matches" id="rrec"></div></section>`:`<div id="kb"><p class="muted">${a("kb.loading")}</p></div>`}
  </main></div>`,n!=="stats"&&zs(e).then(c=>{o()&&(m("#kb").innerHTML=Hi(c,n)+`<p class="note">${a("kb.note",{v:d(c.version)})}</p>`)}).catch(()=>{o()&&(m("#kb").innerHTML=de())});try{let c=await me(!0),g=Bn(c).R[e];if(!o()||(m("#rk").innerHTML=`<div><b>${g.picks}</b><span>${a("races.k.picks")}</span></div><div><b>${g.picks?K(g.wr):"—"}</b><span>${a("races.k.wr")}</span></div>
      <div><b>${g.place?g.place.toFixed(2).replace(".",L==="ru"?",":"."):"—"}</b><span>${a("races.k.place")}</span></div><div><b>${g.alive?ge(g.alive):"—"}</b><span>${a("races.k.alive")}</span></div>`,n!=="stats"))return;let h=c.filter(M=>M.hasStats).flatMap(M=>M.players.filter(U=>U.race===e).map(U=>({p:U,m:M}))),p=gn(h.flatMap(M=>M.p.bonus)).slice(0,8),u=gn(h.map(M=>M.p.aura)).slice(0,6),f=gn(h.map(M=>M.p.ult)).slice(0,6),y=gn(c.filter(M=>M.tl).flatMap(M=>{let U=M.players.find(O=>O.race===e);return U?M.tl.e.filter(O=>O[0]===U.slot&&O[1]==="HERO_BUY").map(O=>O[2]):[]})).slice(0,8),v=(M,U)=>`<section><div class="sec-h"><h2 style="font-size:1.3rem">${M}</h2></div><div class="panel">${U.length?vs(U,U[0][1]):'<div class="empty">—</div>'}</div></section>`;m("#rpop").innerHTML=`<div class="stack">${v(a("races.pop.bonus"),p)}${v(a("races.pop.hero"),y)}</div>
      <div class="stack" style="align-content:start">${v(a("races.pop.aura"),u)}${v(a("races.pop.ult"),f)}</div>`,g.picks<10&&m("#rpop").insertAdjacentHTML("afterend",`<p class="note">${a("races.fewData")}</p>`);let{W:S,N:R}=us(c),b=Object.keys(H.races).filter(M=>M!==e&&R[e+"|"+M]).map(M=>({c:M,n:R[e+"|"+M],w:S[e+"|"+M]||0})).map(M=>({...M,v:N(M.w,M.n)})),k=b.filter(M=>M.v>=50).sort((M,U)=>U.v-M.v||U.n-M.n).slice(0,5),A=b.filter(M=>M.v<50).sort((M,U)=>M.v-U.v||U.n-M.n).slice(0,5),B=M=>M.length?`<div class="bars">${M.map(U=>`<a class="bar" href="${P("race",U.c)}">${j(U.c,24)}<div class="name"><span>${d(x(U.c))}</span><span class="track"><i style="width:${U.v}%"></i></span></div><span class="v">${U.w}/${U.n}</span></a>`).join("")}</div>`:'<div class="empty">—</div>';m("#rmu").innerHTML=`<div class="sec-h"><h2>${a("races.vs")}</h2><span class="muted small">${a("races.vsHint")}</span></div>
      <div class="grid2"><div><h3 class="lbl" style="margin:0 0 8px">${a("races.vsGood")}</h3><div class="panel">${B(k)}</div></div><div><h3 class="lbl" style="margin:0 0 8px">${a("races.vsBad")}</h3><div class="panel">${B(A)}</div></div></div>
      <div class="panel pad" style="margin-top:14px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span class="lbl">${a("stats.col.places")}</span>${Rs(g.places)}<span class="muted small">${g.places.map((M,U)=>`${U+1}: ${M}`).join(" · ")}</span></div>`,m("#rrec").innerHTML=c.filter(M=>M.players.some(U=>U.race===e)).slice(0,6).map(ft).join("")||'<div class="panel empty">—</div>'}catch{n==="stats"&&o()&&(m("#rpop").innerHTML=de())}},ie.guide=async function(){let e=["about","start","modes","gold","cmd","rating","credits"],n=L==="ru"?["Об игре","Как начать","Режимы","Золото и здания","Команды","Рейтинг","Авторы"]:["About","Getting started","Modes","Gold and buildings","Commands","Rating","Credits"];T.innerHTML=`<div class="wrap"><main class="page">
    <header><h1>${a("guide.title")}</h1><p>${a("guide.sub")}</p></header>
    <div class="guide"><nav aria-label="${a("guide.title")}">${e.map((t,s)=>`<a href="#g-${t}" data-jump="g-${t}">${n[s]}</a>`).join("")}</nav>
    <article class="prose">${window.GUIDE[L]}</article></div>
  </main></div>`,T.querySelectorAll("[data-jump]").forEach(t=>t.onclick=s=>{s.preventDefault();let r=document.getElementById(t.dataset.jump);r&&r.scrollIntoView({behavior:"smooth",block:"start"})})};let $t="/assets/site-v1/art-3499bc6283c59a9b/kb",Lt={files:{}},Ks=e=>e?`/assets/kb-v1/${encodeURIComponent(e.replace(/ /g,"-"))}`:$t;function rn(e,n=""){let t=n+"/"+e;return Lt.files[t]||(Lt.files[t]=window.fetch(Ks(n)+"/"+e+".json",{headers:{Accept:"application/json"}}).then(s=>{if(!s.ok)throw new Error("kb "+s.status);return s.json()}).then(s=>(s.base=Ks(n),s)).catch(s=>{throw delete Lt.files[t],s}))}async function zs(e,n=""){let t=await rn("index",n),s=t.races[e];if(!s)throw new Error("kb race "+e);return rn(s,n)}let Ri=/<br\s*\/?>|<hr\s*\/?>|<span class="w3-colored" style="color:\s*#([0-9a-fA-F]{6})(?:[0-9a-fA-F]{2})?;?">|<span class="diff (added|removed)">|<\/span>|<[A-Za-z0-9|~]{4},[A-Za-z0-9]+>/gi;function _e(e){e=String(e??"");let n="",t=0,s=0;for(let r of e.matchAll(Ri)){n+=d(e.slice(s,r.index)),s=r.index+r[0].length;let o=r[0].toLowerCase();o.startsWith("<br")?n+="<br>":o.startsWith("<hr")?n+='<hr class="w3hr">':o==="</span>"?t>0&&(n+="</span>",t--):r[1]?(n+=`<span class="w3c" style="--c:#${r[1].toLowerCase()}">`,t++):r[2]?(n+=`<span class="cl-${r[2].toLowerCase()}">`,t++):n+="…"}return n+d(e.slice(s))+"</span>".repeat(t)}let qs=e=>String(e??"").replace(/<[^>]*>/g,"").replace(/\s+/g," ").trim(),ce=e=>qs(e&&e.name).replace(/\s*-?\s*\[(?:Level \d+|[^\]]{1,3})\]\s*$/i,"").replace(/\s*\[[^\]]{1,3}\]\s*$/,"").trim()||e&&e.id||"",hn=e=>e&&typeof e.hotkey=="string"&&/^[A-Z]$/i.test(e.hotkey.trim())?e.hotkey.trim().toUpperCase():"";function Si(e,n){let t=e&&e.icons||{};return t[n]?n:t[n+"-1"]?n+"-1":n}function Ye(e,n,t=40,s){let r=e&&e.icons||{},o=Si(e,n),i=r[o],l=d(s||n);if(!i||!e.sprite)return`<span class="kbi blank" style="width:${t}px;height:${t}px" role="img" aria-label="${l}" title="${l}">${d(Zn(s||n))}</span>`;let c=t/i[2],g=h=>+(h*c).toFixed(2)+"px";return`<span class="kbi" role="img" aria-label="${l}" title="${l}" style="width:${t}px;height:${t}px;background-image:url(${e.base||$t}/img/${d(e.key)}.webp);background-size:${g(e.sprite.w)} ${g(e.sprite.h)};background-position:-${g(i[0])} -${g(i[1])}"></span>`}let q=e=>e==null||e===""||e===" - "||/NaN|undefined/.test(String(e))?"—":typeof e=="number"?yi(Math.round(e*100)/100):d(String(e).trim());function yi(e){return new Intl.NumberFormat(fe(),{maximumFractionDigits:2}).format(e)}let xe=(e,n)=>{let t=a("kb."+e+"."+n);return t==="kb."+e+"."+n?d(n):t};function Ca(e,n=""){let t=(e||[]).filter(s=>s!=null);return t.length?(t.every(s=>s===t[0])?[t[0]]:t).map(s=>q(s)+n).join(" / "):""}let Je=(e,n)=>`<img class="kbsi${["atk","def","weapon","baseSpeed"].includes(e)?" kbsm":""}" src="/assets/site-v1/art-3499bc6283c59a9b/img/stat-${e}.png" alt="${d(n)}" title="${d(n)}">`;function Ai(e,n){let t=[],s=(r,o,i)=>t.push([n?Je(r,o):o,i]);return e.cost&&s("cost",a("kb.s.cost"),q(e.cost)),s("hp",a("kb.s.hp"),q(e.hp)+(e.hpReg&&e.hpReg!==" - "&&+e.hpReg?` <span class="muted">+${q(e.hpReg)} ${a("kb.s.reg")}</span>`:"")),e.mp!=null&&String(e.mp).trim()!=="-"&&q(e.mp)!=="—"&&s("mp",a("kb.s.mp"),q(e.mp)+(e.mpReg&&+e.mpReg?` <span class="muted">+${q(e.mpReg)} ${a("kb.s.reg")}</span>`:"")),s("def",a("kb.s.def"),`${q(e.def)} <span class="muted">${xe("def",e.defType)}</span>`),e.atk&&String(e.atk).trim()!=="-"&&s("atk",a("kb.s.atk"),`${q(e.atk)} <span class="muted">${xe("atk",e.atkType)}</span>`),e.weaponType&&e.weaponType!=="_"&&s("weapon",a("kb.s.weapon"),xe("weapon",e.weaponType)+(e.atkRange?` · ${a("kb.s.range")} ${q(e.atkRange)}`:"")),e.atkBase&&s("baseSpeed",a("kb.s.baseSpeed"),q(e.atkBase)+" "+a("kb.s.sec")),e.atkSpeed&&s("speed",a("kb.s.speed"),q(e.atkSpeed)+" "+a("kb.s.sec")),e.bounty&&s("bounty",a("kb.s.bounty"),q(e.bounty)),`<dl class="kbstats">${t.map(([r,o])=>`<div><dt>${r}</dt><dd>${o}</dd></div>`).join("")}</dl>`}function Da(e){let n=[],t=[],s=Ca(e.cooldown),r=Ca(e.cost),o=Ca(e.area),i=Ca(e.range);return s&&s!=="0"&&!/cooldown/i.test(e.description||"")&&n.push(`${Je("time",a("kb.s.cd")).replace('class="kbsi"','class="kbsi kbsm kbinl"')} ${s} ${a("kb.s.sec")}`),r&&r!=="0"&&n.push(`${Je("mana",a("kb.s.mana")).replace('class="kbsi"','class="kbsi kbsm kbinl"')} ${r}`),i&&i!=="0"&&t.push(`${Je("weapon",a("kb.s.castRange")).replace('class="kbsi kbsm"','class="kbsi kbsm kbinl"')} ${i}`),o&&o!=="0"&&t.push(`${Je("area",a("kb.s.area")).replace('class="kbsi"','class="kbsi kbsm kbinl"')} ${o}`),[n,t].filter(l=>l.length).map(l=>`<div class="kbmeta kbmline">${l.join(" · ")}</div>`).join("")}function ra(e,n){return!n||!n.name&&!n.description?"":`<li class="kbskill">${Ye(e,n.id,28,ce(n))}<div><b>${d(ce(n))}</b>${hn(n)?` <kbd>${hn(n)}</kbd>`:""}
    ${n.description?`<div class="w3txt">${_e(n.description)}</div>`:""}${Da(n)}</div></li>`}function Te(e,n,t=""){return`<article class="kbcard">${Ye(e,n.id,48,ce(n))}<div class="kbbody">
    <h3>${d(ce(n))}${hn(n)?` <kbd>${hn(n)}</kbd>`:""}</h3>
    ${n.description?`<div class="w3txt">${_e(n.description)}</div>`:""}${t}</div></article>`}function wi(e,n){let t=(n||[]).filter(r=>r&&(r.name||r.description));if(!e.usedIds){e.usedIds=new Set;let r=(o,i)=>{if(Array.isArray(o))return o.forEach(l=>r(l,i));if(!(!o||typeof o!="object"||i==="spells")){typeof o.id=="string"&&e.usedIds.add(o.id);for(let[l,c]of Object.entries(o))r(c,l)}};r(e.data)}let s=t.filter(r=>e.usedIds.has(r.id));return s.length?s:t}function oa(e,n,t){let s=Math.max((n.cost||[]).length,(n.timers||[]).length),r=[];for(let p=0;p<s;p++)r.push(`<td class="n">${q(n.cost&&n.cost[p])}</td>`);let o=[];for(let p=0;p<s;p++)o.push(`<td class="n">${q(n.timers&&n.timers[p])}</td>`);let i=Je("cost",a("kb.s.gold")).replace('class="kbsi"','class="kbsi kbsm kbinl"'),l=Je("time",a("kb.s.time")).replace('class="kbsi"','class="kbsi kbsm kbinl"'),c=s===1?`<div class="kbmeta">${i} ${q(n.cost&&n.cost[0])}${n.timers&&n.timers.length?` · ${l} ${q(n.timers[0])} ${a("kb.s.sec")}`:""}</div>`:"",g=s>1?`<div class="kbscroll"><table class="kbtbl kbupt"><thead><tr><th>${a("kb.s.lv")}</th>${Array.from({length:s},(p,u)=>`<th class="n">${u+1}</th>`).join("")}</tr></thead>
    <tbody><tr><th>${i}</th>${r.join("")}</tr>${n.timers&&n.timers.length?`<tr><th>${l}</th>${o.join("")}</tr>`:""}</tbody></table></div>`:"";if(t&&t.length)return Te(e,n,c+g+`<ul class="kbskills kbgives">${t.map(p=>ra(e,p)).join("")}</ul>`);let h=wi(e,n.spells);return Te(e,n,c+g+(h.length?`<details class="kbmore"><summary>${a("kb.h.skills")} (${h.length})</summary><ul class="kbskills">${h.map(p=>ra(e,p)).join("")}</ul></details>`:""))}function ve(e,n,t){return n?`<section class="kbsec"><div class="sec-h"><h2>${e}</h2>${t?`<span class="muted small">${t}</span>`:""}</div>${n}</section>`:""}let Ve=e=>e.length?`<div class="kbgrid">${e.join("")}</div>`:"";function _s(e,n,t){return`<nav class="kbtabs" aria-label="${d(t)}">${e.map(([s,r,o])=>`<a href="${o}"${s===n?' aria-current="page"':""}>${r}</a>`).join("")}</nav>`}let Ys=["overview","fort","towers","bonuses","units","heroes","stats"];function Js(e){let n={};return[...Object.values(e.baseUpgrades||{}),...e.towerUpgrades||[],...e.magic||[]].forEach(t=>t&&t.id&&(n[t.id]=t)),n}function Zs(e){if(!e||!e.length)return"";let n=(t,s)=>`<tr><th>${t}</th>${e.map(r=>`<td class="n">${s(r)}</td>`).join("")}</tr>`;return`<div class="kbscroll"><table class="kbtbl kblv"><thead><tr><th></th>${e.map(t=>`<th class="n">${d(ce(t))}</th>`).join("")}</tr></thead><tbody>
    ${n(a("kb.s.hp"),t=>q(t.hp)+(t.hpReg&&+t.hpReg?`<small> +${q(t.hpReg)}</small>`:""))}
    ${n(a("kb.s.def"),t=>`${q(t.def)} <small>${xe("def",t.defType)}</small>`)}
    ${n(a("kb.s.atk"),t=>`${q(t.atk)} <small>${xe("atk",t.atkType)}</small>`)}
    ${n(a("kb.s.range"),t=>q(t.atkRange))}
    ${n(a("kb.s.speed"),t=>q(t.atkSpeed))}
    ${e.some(t=>t.cost)?n(a("kb.s.cost"),t=>q(t.cost)):""}
    ${n(a("kb.s.bounty"),t=>q(t.bounty))}</tbody></table></div>`}function ia(e,n){let t=(n||[]).filter(s=>s&&(s.name||s.description));return t.length?`<ul class="kbskills">${t.map(s=>ra(e,s)).join("")}</ul>`:""}function Va(e,n){let t=new Set,s=[];return(n||[]).forEach(r=>(r.skills||[]).forEach(o=>{let i=ce(o);o&&(o.name||o.description)&&!t.has(i)&&(t.add(i),s.push(o))})),ia(e,s)}function Mi(e,n,t){let s=(n||[]).filter(r=>t[r]);return s.length?`<div class="kbups"><span class="lbl">${a("kb.h.upgrades")}</span>${s.map(r=>Ye(e,r,28,ce(t[r]))).join("")}</div>`:""}function Ht(e,n,t){let s=(n.tags||[]).filter(r=>typeof r=="string");return Te(e,n,Ai(n)+(s.length?`<div class="kbmeta">${a("kb.s.tags")}: ${s.map(d).join(", ")}</div>`:"")+Mi(e,n.upgrades,t)+(ia(e,n.skills)?`<details class="kbmore"><summary>${a("kb.h.skills")}</summary>${ia(e,n.skills)}</details>`:""))}function Ui(e){let n=c=>c!=null&&String(c).trim()!=="-"&&q(c)!=="—",t=c=>c&&c!==" - "&&+c?` <small>+${q(c)}/${a("kb.s.sec")}</small>`:"",s=(c,g,h,p,u)=>`<div class="kbbar ${c}" title="${d(h)}">${q(p)}${t(u)}</div>`,r=(c,g,h,p)=>`<div class="kbpair" title="${d(p||g)}">${Je(c,g)}<span>${h}</span></div>`,o=c=>q(c)+" "+a("kb.s.sec"),i=[n(e.atk)&&r("atk",a("kb.s.atk"),q(e.atk),`${a("kb.s.atk")}: ${xe("atk",e.atkType)}`),r("def",a("kb.s.def"),q(e.def),`${a("kb.s.def")}: ${xe("def",e.defType)}`),e.weaponType&&e.weaponType!=="_"&&r("weapon",a("kb.s.weapon"),`${q(e.atkRange)}`,`${xe("weapon",e.weaponType)} · ${a("kb.s.range")}`),e.atkBase&&r("baseSpeed",a("kb.s.baseSpeed"),o(e.atkBase))].filter(Boolean).join(""),l=["str","agi","int"].map(c=>`<div class="kbattr${e.stat===c?" main":""}" title="${d(a("kb.s."+c)+(e.stat===c?" · "+a("kb.s.main"):""))}">${Je(c,a("kb.s."+c))}<b>${q(e[c])}<small>+${q(e[c+"Lvl"])}</small></b></div>`).join("");return`<div class="kbhs"><div class="kbbars">${s("hp","hp",a("kb.s.hp"),e.hp,e.hpReg)}${n(e.mp)?s("mp","mp",a("kb.s.mp"),e.mp,e.mpReg):""}</div>
    <div class="kbpairs">${i}</div><div class="kbattrs">${l}</div></div>`}let $i=/(?:<br\s*\/?>\s*)?<span class="w3-colored"[^>]*>\s*Roles?:\s*<\/span>(?:\s*<span class="w3-colored"[^>]*>[^<]*<\/span>)+\s*(?:<br\s*\/?>)?/i;function Li(e){let n=String(e.description||""),t=$i.exec(n),s=t?n.slice(0,t.index)+n.slice(t.index+t[0].length):n,r=(g,h,p)=>`<div class="kbhline" title="${d(h)}">${Je(g,h)}<span>${p}</span></div>`,o=(t?`<div class="kbhline">${_e(t[0].replace(/^(?:<br\s*\/?>\s*)+|(?:<br\s*\/?>\s*)+$/gi,""))}</div>`:"")+(e.cost?r("cost",a("kb.s.cost"),q(e.cost)):"")+(e.bounty?r("bounty",a("kb.s.bounty"),q(e.bounty)):""),i=/(?:<br\s*\/?>\s*){2,}/.exec(s),l=i?s.slice(0,i.index):s,c=i?s.slice(i.index+i[0].length):"";return s||o?`<div class="kbhdesc"><div class="w3txt">${_e(l)}</div>${o?`<div class="w3txt kbhside">${o}</div>`:""}</div>${c?`<div class="w3txt kbhrest">${_e(c)}</div>`:""}`:""}function Qs(e,n){let t=(n.skills||[]).filter(s=>s&&s.name);return`<article class="kbcard kbhero">${Ye(e,n.id,64,ce(n))}<div class="kbbody">
    <h3>${d(n.fullName?qs(n.fullName):ce(n))}${hn(n)?` <kbd>${hn(n)}</kbd>`:""}</h3>
    ${Li(n)}
    ${Ui(n)}
    ${t.length?`<details class="kbmore"><summary>${a("kb.h.skills")} (${t.length})</summary><ul class="kbskills">${t.map(s=>ra(e,s)).join("")}</ul></details>`:""}</div></article>`}function Hi(e,n){let t=e.data,s=Js(t),r=t.buildings||{};if(n==="overview"){let o=[t.t1spell,t.t2spell].filter(i=>i&&i.name).map(i=>Te(e,i,Da(i)));return ve(a("kb.h.spells"),Ve(o))+ve(a("kb.h.magic"),Ve((t.magic||[]).map(i=>oa(e,i))))}if(n==="fort"){let o=r.fort||[];return ve(a("kb.h.fortLv"),`<div class="panel">${Zs(o)}</div>${Va(e,o)?`<div class="panel pad">${Va(e,o)}</div>`:""}`)+ve(a("kb.h.auras"),Ve((t.auras||[]).map(i=>Te(e,i))))+ve(a("kb.h.baseUp"),Ve(Object.values(t.baseUpgrades||{}).map(i=>oa(e,i))))}if(n==="towers"){let o=r.tower;return ve(a("kb.h.tower"),o?Ve([Ht(e,o,s)]):"")+ve(a("kb.h.towerUp"),Ve((t.towerUpgrades||[]).map(i=>oa(e,i))))}if(n==="bonuses"){let o=(t.bonusBuildings||[]).map(l=>({bb:l,list:(t.bonuses||[]).filter(c=>c.buildingId===l.id)})).filter(l=>l.list.length),i=(t.bonuses||[]).filter(l=>!(t.bonusBuildings||[]).some(c=>c.id===l.buildingId));return ve(a("kb.h.bonusBld"),o.map(l=>`<h3 class="kbsub">${Ye(e,l.bb.id,28,ce(l.bb))}${d(ce(l.bb))}</h3>${Ve(l.list.map(c=>Te(e,c)))}`).join("")+(i.length?Ve(i.map(l=>Te(e,l))):""))}if(n==="units"){let o=["melee","range","mage","siege","air","catapult"],i=t.units||{},l=r.barrack||[];return ve(a("kb.h.barracks"),`<div class="panel">${Zs(l)}</div>${Va(e,l)?`<div class="panel pad">${Va(e,l)}</div>`:""}`)+ve(a("kb.h.units"),Ve(o.filter(c=>i[c]).concat(Object.keys(i).filter(c=>!o.includes(c))).map(c=>Ht(e,i[c],s))))}return n==="heroes"?ve(a("kb.h.heroes"),`<div class="kbheroes">${(t.heroes||[]).map(o=>Qs(e,o)).join("")}</div>`):""}let Xs=["races","artifacts","ultimates","misc"],er=["normal","pierce","siege","magic","chaos","hero","spells"],nr=["small","medium","large","fort","normal","hero","divine","none"],ar=[[70,"-10","",""],[80,"-20","",""],[90,"-30","+10%",""],[100,"-40","+20%","+30%"],[110,"-50","+30%","+60%"],[120,"-60","+40%","+90%"]];function Pi(e){let n=e.data.items||[],t=Object.fromEntries(n.map(l=>[l.id,l])),s=e.data.combineMap||{},r={};Object.entries(s).forEach(([l,c])=>c.forEach(g=>g.forEach(h=>(r[h]=r[h]||new Set).add(l))));let o=l=>t[l]?`<span class="kbchip">${Ye(e,l,24,ce(t[l]))}${d(ce(t[l]))}</span>`:"",i=l=>Te(e,l,(s[l.id]||[]).map(c=>`<div class="kbrec"><span class="lbl">${a("kb.h.recipes")}</span>${c.map(o).join('<span class="kbplus">+</span>')}</div>`).join("")+(r[l.id]?`<div class="kbrec"><span class="lbl">${a("kb.h.usedIn")}</span>${[...r[l.id]].map(o).join("")}</div>`:""));return[1,2,3,4].map(l=>ve(a("kb.h.level",{n:l}),Ve(n.filter(c=>c.level===l).map(i)))).join("")}function Bi(e){let n=e.data,t=n.requires||{};return ve(a("kb.sec.ultimates"),Ve((n.pickers||[]).map(s=>{let r=Object.entries(s.requires||{}).map(([i,l])=>`<span class="kbchip">${d(t[i]||i)}${l>1?` × ${l}`:""}</span>`).join(""),o=(n.spells||{})[s.id]||[];return Te(e,s,(r?`<div class="kbrec"><span class="lbl">${a("kb.h.requires")}</span>${r}</div>`:"")+(o.length?`<details class="kbmore"><summary>${a("kb.h.ultSpells")} (${o.length})</summary>${ia(e,o)}</details>`:""))})))}function Ti(e,n){let t=e.data,s=t.damage||{},r=S=>`<td class="n ${S>100?"kbgood":S<100?"kbbad":""}">${S==null?"—":S+"%"}</td>`,o=`<div class="panel"><div class="kbscroll"><table class="kbtbl"><thead><tr><th></th>${nr.map(S=>`<th class="n">${xe("def",S)}</th>`).join("")}</tr></thead>
    <tbody>${er.filter(S=>s[S]).map(S=>`<tr><th>${xe("atk",S)}</th>${s[S].map(r).join("")}</tr>`).join("")}</tbody></table></div></div>`,i=["melee","range","mage","siege","air","catapult","hero","su","tower","fort","barracks"],l=t.bounty||{},c=Object.keys(l).sort((S,R)=>Vn.indexOf((H.races[S]||{}).f)-Vn.indexOf((H.races[R]||{}).f)||x(S).localeCompare(x(R))),g=S=>Array.isArray(S)?S.length?S.map(q).join(" / "):"—":q(S),h=`<div class="panel"><div class="kbscroll"><table class="kbtbl"><thead><tr><th>${a("kb.h.race")}</th>${i.map(S=>`<th class="n">${a("kb.bounty."+S)}</th>`).join("")}</tr></thead>
    <tbody>${c.map(S=>`<tr><th><a href="${P("race",S)}">${d(x(S))}</a></th>${i.map(R=>`<td class="n">${g(l[S][R])}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`,p=`<div class="panel"><div class="kbscroll"><table class="kbtbl"><thead><tr><th>${a("kb.s.minute")}</th><th class="n">${a("kb.s.bArmor")}</th><th class="n">${a("kb.s.uMs")}</th><th class="n">${a("kb.s.uDmg")}</th></tr></thead>
    <tbody>${ar.map(S=>`<tr><th>${S[0]}</th>${S.slice(1).map(R=>`<td class="n">${R||"—"}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`,u={Q:1,E:2,W:3},f=t.shrines||[],y=[1,2,3].map(S=>{let R=f.filter(b=>u[hn(b)]===S);return R.length?`<h3 class="kbsub">${a("kb.h.tier",{n:S})}</h3>${Ve(R.map(b=>Te(e,b,Da(b))))}`:""}).join(""),v=Ve((t.neutrals||[]).map(S=>Te(e,S,ia(e,S.skills))));return ve(a("kb.h.damage"),o,a("kb.h.damageHint"))+ve(a("kb.h.triggers"),p,a("kb.h.triggersHint"))+ve(a("kb.h.shrines"),y,a("kb.h.shrineTimes"))+ve(a("kb.h.neutrals"),v)+ve(a("kb.h.bounty"),h)}function Ci(e){return _s(Xs.map(n=>[n,a("kb.sec."+n),n==="races"?"/races":P("races",n)]),e,a("nav.races"))}async function Di(e){let n=m("#kb");n.innerHTML=`<p class="muted">${a("kb.loading")}</p>`;try{let t=await rn(e);if(_.current!=="races")return;n.innerHTML=(e==="artifacts"?Pi(t):e==="ultimates"?Bi(t):Ti(t))+`<p class="note">${a("kb.note",{v:d(t.version)})}</p>`}catch{_.current==="races"&&(n.innerHTML=de())}}let ee={period:"all",ver:"",items:"bonus",min:2,sort:"picks",isort:"picks",allItems:!1};function tr(e){let n=H.codes[e]&&H.codes[e].d;return n&&n.split(`
`).map(t=>t.trim()).find(t=>t&&!/:$/.test(t)&&!/^\+?\d+ level of/i.test(t))||""}ie.stats=async function(){T.innerHTML=`<div class="wrap"><main class="page">
    <header><h1>${a("stats.title")}</h1><p>${a("stats.sub")}</p></header>${ea()}
    ${mn()}
    <div class="filters seg" id="sper"></div>
    <div id="sb">${J()}</div></main></div>`;let e,n;try{[e,n]=await Promise.all([me(!0),pn()]),e=e.filter(ya)}catch{m("#sb").innerHTML=de();return}let t=Date.now(),s=[...new Set(e.map(i=>i.ver).filter(Boolean))].sort().reverse();function r(){m("#sper").innerHTML=["all","30","7","1"].map(i=>`<button type="button" data-p="${i}" aria-pressed="${ee.period===i}">${a("stats.period."+i)}</button>`).join("")+`<span class="sp"></span><label class="sr" for="sver">${a("match.version")}</label><select id="sver"><option value="">${a("matches.allVer")}</option>${s.map(i=>`<option value="${d(i)}">${d(i)}</option>`).join("")}</select>`,m("#sver").value=ee.ver,m("#sper").querySelectorAll("[data-p]").forEach(i=>i.onclick=()=>{ee.period=i.dataset.p,r(),o()}),m("#sver").onchange=i=>{ee.ver=i.target.value,o()}}function o(){let i=e.filter($=>(ee.period==="all"||t-$.t<+ee.period*Qn)&&(!ee.ver||$.ver===ee.ver)),l=i.filter($=>$.hasStats),c=l.map($=>$.dur).filter(Boolean),g=c.length?c.reduce(($,F)=>$+F,0)/c.length:null,h=new Set(i.flatMap($=>$.players.map(F=>F.tag))).size,{R:p,total:u}=Bn(i),f=l.flatMap($=>$.players.filter(F=>F.race)),y=f.filter($=>$.rerolls>0),v=f.filter($=>!$.rerolls),S=$=>$.length?N($.filter(F=>F.place===1).length,$.length):null,R=gn(i.map($=>($.start||"").slice(0,10))).sort(($,F)=>$[0]<F[0]?-1:1),b=Array(24).fill(0);i.forEach($=>{let F=new Date($.t);isNaN(F)||b[F.getHours()]++});let k={};c.forEach($=>{let F=Math.min(90,Math.floor($/3e5)*5);k[F]=(k[F]||0)+1});let A=Object.keys(k).map(Number).sort(($,F)=>$-F),B=A.length?Array.from({length:(A[A.length-1]-A[0])/5+1},($,F)=>[A[0]+F*5,k[A[0]+F*5]||0]):[],M=gn(i.map($=>$.status)),U=l.filter($=>$.dur&&$.dur<5*6e4).length;m("#sb").innerHTML=`<div class="stack" style="gap:30px">
      <div class="panel kv k5"><div><b>${te(i.length)}</b><span>${a("stats.k.matches")}</span></div><div><b>${te(l.length)}</b><span>${a("stats.k.withStats")}</span></div>
        <div><b>${te(h)}</b><span>${a("stats.k.players")}</span></div><div><b>${Ce(g)}</b><span>${a("stats.k.avg")}</span></div>
        <div><b>${f.length?K(N(y.length,f.length)):"—"}</b><span>${a("stats.k.rerolls")}</span></div></div>
      ${l.length<100?`<p class="note">${a("stats.fewNote",{n:l.length})}</p>`:""}
      <section><div class="sec-h"><h2>${a("stats.raceTable")}</h2><span class="muted small">${a("stats.raceHint")}</span></div><div class="panel tablewrap" id="rt"></div></section>
      <section><div class="sec-h"><h2>${a("stats.matrix")}</h2><span class="muted small">${a("stats.matrixHint")}</span></div><div class="panel" id="mx"></div></section>
      <section><div class="sec-h"><h2>${a("stats.items")}</h2>
        <span class="seg" id="itabs">${["bonus","aura","ult"].map($=>`<button type="button" data-i="${$}" aria-pressed="${ee.items===$}">${a("stats.itab."+$)}</button>`).join("")}</span>
        <label class="small muted">${a("stats.minPicks")} <select id="imin">${[1,2,3,5,10].map($=>`<option${ee.min===$?" selected":""}>${$}</option>`).join("")}</select></label></div>
        <div class="panel tablewrap" id="it"></div></section>
      <div class="grid2">
        <section><div class="sec-h"><h2 class="h3">${a("stats.perDay")}</h2></div><div class="panel">${wa(R.map(([$,F])=>[le($+"T12:00:00Z",!1),F]),a("stats.perDay"))}</div></section>
        <section><div class="sec-h"><h2 class="h3">${a("stats.hours")}</h2></div><div class="panel">${wa(b.map(($,F)=>[String(F),$]),a("stats.hours"))}</div><p class="muted small">${a("stats.hoursNote")}</p></section>
      </div>
      <div class="grid2">
        <section><div class="sec-h"><h2 class="h3">${a("stats.durHist")}</h2></div><div class="panel">${wa(B.map(([$,F])=>[String($),F]),a("stats.durHist"))}</div><p class="muted small">${a("stats.durNote")}${U?" "+a("stats.shortNote",{n:U}):""}</p></section>
        <section><div class="sec-h"><h2 class="h3">${a("stats.rerollT")}</h2></div><div class="panel kv k2">
          <div><b>${K(S(y))}</b><span>${a("stats.rerollYes",{n:y.length})}</span></div><div><b>${K(S(v))}</b><span>${a("stats.rerollNo",{n:v.length})}</span></div></div>
          <div class="sec-h" style="margin-top:22px"><h2 class="h3">${a("stats.status")}</h2></div><div class="panel pad chips">${M.map(([$,F])=>`<span>${Aa($)} <span class="num">${F}</span></span>`).join("")}</div></section>
      </div>
    </div>`;function O(){let $=Object.entries(p).sort((oe,V)=>{let w=oe[1],I=V[1];return ee.sort==="wr"?(I.picks?I.ci[0]:-1)-(w.picks?w.ci[0]:-1)||I.picks-w.picks:ee.sort==="place"?(w.place??9)-(I.place??9):ee.sort==="alive"?(I.alive||0)-(w.alive||0):I.picks-w.picks}),F=(oe,V,w="")=>`<th class="n ${w}"><button class="sortb" data-sort="${oe}" aria-pressed="${ee.sort===oe}">${V}${ee.sort===oe?" ↓":""}</button></th>`;m("#rt").innerHTML=`<table class="rtable"><thead><tr><th>${a("stats.col.race")}</th>${F("picks",a("stats.col.picks"))}<th class="n hide-sm">${a("stats.col.share")}</th>
        ${F("wr",a("stats.col.wr"))}${F("place",a("stats.col.place"))}<th class="hide-sm">${a("stats.col.places")}</th>${F("alive",a("stats.col.alive"),"hide-sm")}</tr></thead><tbody>
        ${$.map(([oe,V])=>`<tr data-go="${P("race",oe)}" tabindex="0"><td><span class="who">${j(oe,24)}<b>${d(x(oe))}</b></span></td>
          <td class="n">${V.picks}</td><td class="n hide-sm">${K(N(V.picks,u))}</td><td class="n">${ks(V.wr,V.ci,V.picks)}</td>
          <td class="n">${Hn(V.place)}</td><td class="hide-sm">${Rs(V.places)}</td><td class="n hide-sm num">${V.alive?ge(V.alive):"—"}</td></tr>`).join("")}</tbody></table>`,m("#rt").querySelectorAll("[data-sort]").forEach(oe=>oe.onclick=V=>{V.stopPropagation(),ee.sort=oe.dataset.sort,O()})}function $e(){let{W:$,N:F}=us(i),oe=Object.entries(p).filter(([,V])=>V.picks>0).sort((V,w)=>w[1].picks-V[1].picks).map(([V])=>V);if(oe.length<2){m("#mx").innerHTML='<div class="empty">—</div>';return}m("#mx").innerHTML=`<div class="mxwrap"><table class="mx"><thead><tr><th></th>${oe.map(V=>`<th title="${d(x(V))}">${j(V,24)}</th>`).join("")}</tr></thead><tbody>
        ${oe.map(V=>`<tr><th title="${d(x(V))}">${j(V,24)}</th>${oe.map(w=>{if(V===w)return'<td class="self"></td>';let I=F[V+"|"+w]||0,Qe=$[V+"|"+w]||0;if(!I)return'<td class="none"></td>';let Ae=Math.round(Qe/I*100);return`<td style="--v:${Ae};--a:${Math.min(1,.35+I/8)}" title="${d(a("stats.mxCell",{a:x(V),b:x(w),w:Qe,n:I}))}">${Ae}</td>`}).join("")}</tr>`).join("")}</tbody></table></div>
        <div class="mxlegend muted small"><span class="sw lo"></span>${a("stats.mxLo")}<span class="sw hi"></span>${a("stats.mxHi")}<span>${a("stats.mxN")}</span></div>`}function Be(){let $=Ra(i,ee.items).filter(V=>V.picks>=ee.min).sort((V,w)=>ee.isort==="wr"?w.ci[0]-V.ci[0]||w.picks-V.picks:ee.isort==="place"?V.place-w.place:w.picks-V.picks),F=(V,w)=>`<th class="n"><button class="sortb" data-isort="${V}" aria-pressed="${ee.isort===V}">${w}${ee.isort===V?" ↓":""}</button></th>`;m("#it").innerHTML=$.length?`<table><thead><tr><th>${a("stats.itab."+ee.items)}</th>${F("picks",a("stats.col.picks"))}${F("wr",a("stats.col.wr"))}${F("place",a("stats.col.place"))}</tr></thead><tbody>
        ${$.slice(0,ee.allItems?400:25).map(V=>`<tr><td><span class="who">${j(V.c,24)}<b>${d(x(V.c))}</b></span>${tr(V.c)?`<div class="muted small clamp">${d(tr(V.c))}</div>`:""}</td>
          <td class="n">${V.picks}</td><td class="n">${ks(V.wr,V.ci,V.picks)}</td><td class="n">${Hn(V.place)}</td></tr>`).join("")}</tbody></table>${$.length>25&&!ee.allItems?`<div class="pager"><button id="iall">${a("stats.showAll",{n:$.length})}</button></div>`:""}`:`<div class="empty">${a("stats.noItems")}</div>`;let oe=m("#iall");oe&&(oe.onclick=()=>{ee.allItems=!0,Be()}),m("#it").querySelectorAll("[data-isort]").forEach(V=>V.onclick=()=>{ee.isort=V.dataset.isort,Be()})}m("#itabs").querySelectorAll("[data-i]").forEach($=>$.onclick=()=>{ee.items=$.dataset.i,m("#itabs").querySelectorAll("[data-i]").forEach(F=>F.setAttribute("aria-pressed",F===$)),Be()}),m("#imin").onchange=$=>{ee.min=+$.target.value,Be()},O(),$e(),Be()}r(),o()};async function sr(e,n){let t=we.cur,s=la(e,n)+"/"+t,r=rr.cache.get(s);if(r&&Date.now()-r.fetchedAt<6e4)return r;let i=await(await Sn(`/season/standings?year=${e}&quarter=${n}&pool=${t}`,{cache:"no-store"})).json();if(!Array.isArray(i.players))throw new Error("invalid_season_response");if(i.policy&&(i.policy.minGames!==3||i.policy.tzOffsetHours!==0))throw new Error("unsupported_season_policy");if(!Number.isFinite(i.policy?.start))throw new Error("invalid_season_policy");let l={players:i.players,matches:i.matches,at:i.computedAt,start:i.policy.start,server:!0,fetchedAt:Date.now()};return rr.cache.set(s,l),l}function Pt(e){let n=new Date(e+cn.TZ_OFFSET_HOURS*36e5);return{y:n.getUTCFullYear(),q:Math.floor(n.getUTCMonth()/3)+1}}function Bt(e,n){let t=cn.TZ_OFFSET_HOURS*36e5;return{from:Date.UTC(e,(n-1)*3,1)-t,to:Date.UTC(n===4?e+1:e,n===4?0:n*3,1)-t}}let la=(e,n)=>`${e}-Q${n}`,rr={cache:new Map};function or(e){let n=e.filter(r=>r.games>=cn.MIN_GAMES).map(r=>({...r})),t=e.filter(r=>r.games<cn.MIN_GAMES).map(r=>({...r,rank:null})),s=n.every(r=>Number.isInteger(r.rank));return n.sort((r,o)=>s?r.rank-o.rank:o.pts-r.pts),s||n.forEach((r,o)=>{r.rank=o&&r.pts===n[o-1].pts?n[o-1].rank:o+1}),t.sort((r,o)=>o.pts-r.pts||o.games-r.games),{q:n,nq:t}}function Ea(e){if(e<=0)return"0";let n=Math.floor(e/1e3),t=Math.floor(n/86400),s=Math.floor(n%86400/3600),r=Math.floor(n%3600/60),o=n%60;return a("season.left",{d:t,h:String(s).padStart(2,"0"),m:String(r).padStart(2,"0"),s:String(o).padStart(2,"0")})}let Ee={data:null};async function ir(){try{let e=await re("/season/prizes",{headers:{Accept:"application/json"},cache:"no-cache"});if(e.ok){let n=await e.json();Ee.data=n.prizes||{},it("season-prizes",n)}}catch{}}function Tt(e,n,t){let s=Ee.data||{},r=n?la(n,t):null;return(r&&Object.hasOwn(s,r)?s[r]:s.default)?.[e-1]||{text:"",skin:"",note:""}}let Ct=e=>e?{title:e,rarity:"",hero:""}:null,lr=(e,n,t)=>{let s=Tt(e,n??Y.y,t??Y.q),r=Ct(s.skin);return[s.text,r?r.title:""].filter(Boolean).join(" + ")||"—"},Vi=e=>{let n=Tt(e,Y.y,Y.q),t=Ct(n.skin);return n.text||(t?t.title:"—")};function dr(e,n,t){let s=Tt(e,n,t),r=Ct(s.skin);return`${s.text?`<b>${d(s.text)}</b>`:""}${r?`<span class="pskin ${r.rarity}">${j(r.hero,24)}<span>${d(r.title)}</span></span>`:""}${s.note?`<small class="muted">${d(s.note)}</small>`:""}${!s.text&&!r?"<b>—</b>":""}`}let Y={y:null,q:null};async function En(e){if(!e||!e.isConnected)return;let n=(Y.requestVersion||0)+1;Y.requestVersion=n;let t=kn(),s=Pt(t);Y.y==null&&(Y.y=s.y,Y.q=s.q);let{from:r,to:o}=Bt(Y.y,Y.q),i=t<r?"future":t>=o?"past":"live",l=Math.max(0,Math.min(100,(t-r)/(o-r)*100)),c=k=>new Intl.DateTimeFormat(fe(),{day:"numeric",month:"long",timeZone:"UTC"}).format(new Date(k));if(e.innerHTML=`
    <div class="seasons">${[1,2,3,4].map(k=>{let A=Bt(Y.y,k),B=t<A.from?"future":t>=A.to?"past":"live";return`<button type="button" class="sbtn ${B}" data-q="${k}" aria-pressed="${Y.q===k}"><b>${a("season.name",{q:k})}</b><span>${a("season.months."+k)}</span>${B==="live"?`<i class="livedot" title="${a("season.now")}"></i>`:""}</button>`}).join("")}
      <span class="syear"><button type="button" class="chipbtn" data-y="-1" aria-label="${Y.y-1}">‹</button><b class="num">${Y.y}</b><button type="button" class="chipbtn" data-y="1" aria-label="${Y.y+1}" ${Y.y>=s.y?"disabled":""}>›</button></span></div>
    <div class="panel shead">
      <div class="shead-t"><span class="eyebrow">${a(i==="live"?"season.now":i==="past"?"season.finished":"season.notYet")}</span>
        <h2>${a("season.name",{q:Y.q})} · ${Y.y}</h2><span class="muted">${c(r)} — ${c(o-1)}</span></div>
      ${i==="live"?`<div class="sprog"><span class="track big"><i style="width:${l}%"></i></span><div class="sprog-f"><b class="num">${Math.floor(l)}%</b><span id="scd" class="num">${Ea(o-t)}</span></div></div>`:""}
      <div class="prizes">${[1,2,3].map(k=>`<div class="prize p${k}"><span class="medal m${k}">${k}</span><div class="pbody"><span class="lbl">${a("season.place",{n:k})}</span>${dr(k,Y.y,Y.q)}</div></div>`).join("")}</div>
      <p class="muted small srule"></p>
    </div>
    <div id="sbody">${i==="future"?`<div class="panel empty">${a("season.futureNote",{d:c(r)})}</div>`:J()}</div>`,e.querySelectorAll("[data-q]").forEach(k=>k.onclick=()=>{Y.q=+k.dataset.q,Y.allNq=!1,En(e)}),e.querySelectorAll("[data-y]").forEach(k=>k.onclick=()=>{Y.y+=+k.dataset.y,En(e)}),clearInterval(Y.timer),i==="live"&&(Y.timer=setInterval(()=>{let k=m("#scd");if(!k||_.current!=="ladder")return clearInterval(Y.timer);k.textContent=Ea(o-kn())},1e3)),i==="future")return;let g;try{g=await sr(Y.y,Y.q)}catch{e.isConnected&&Y.requestVersion===n&&(e.querySelector("#sbody").innerHTML=de());return}if(!e.isConnected||Y.requestVersion!==n)return;let h=e.querySelector("#sbody");if(!h)return;let p=g.start;e.querySelector(".srule").textContent=a("season.rule",{s:p,n:cn.MIN_GAMES});let{q:u,nq:f}=or(g.players),y=u.filter(k=>kt(k.tag)),v=f.filter(k=>kt(k.tag));if(!u.length&&!f.length){h.innerHTML=`<div class="panel empty">${a("season.noGames")}</div>`;return}let S=i==="past"&&y.length?`<div class="podium">${[2,1,3].map(k=>y[k-1]?`<a class="pod p${k}" href="${P("player",y[k-1].tag)}"><span class="medal m${k}">${k}</span><b>${z(y[k-1].tag)}</b><span class="num">${Math.round(y[k-1].pts)}</span><span class="small muted">${d(lr(k))}</span></a>`:"").join("")}</div>`:"",R=(k,A)=>`<tr data-go="${P("player",k.tag)}" tabindex="0" class="${k.rank&&k.rank<=3?"prizezone":""}${k.rank?"":" unq"}${he()&&X(he(),k.tag)?" mine":""}">
    <td class="rank r${k.rank||0}">${k.rank||"—"}</td>
    <td><span class="who"><b>${z(k.tag)}</b>${Fe(k.tag)}<span class="tag">${qe(k.tag)}</span>${k.rank&&k.rank<=3?`<span class="pill prize-pill" title="${d(lr(k.rank))}">${d(Vi(k.rank))}</span>`:""}</span>
      ${k.rank?"":`<div class="muted small">${a("season.needMore",{n:cn.MIN_GAMES-k.games})}</div>`}</td>
    <td class="hide-sm">${St(k.tag)}</td>
    <td class="n mmr">${Math.round(k.pts)}</td>
    <td class="n"><span class="dm ${k.pts>p?"up":k.pts<p?"down":""}" title="${Ua(k.pts-p)}">${Rt(k.pts-p)}</span></td>
    <td class="n hide-sm">${k.games}</td>
    <td class="n wl"><span class="w">${k.wins}</span><span class="sep">–</span><span class="l">${k.losses}</span></td>
    <td class="n">${K(N(k.wins,k.games))}</td></tr>`;h.innerHTML=`${S}${ys(u.concat(f))}<div class="panel tablewrap"><table class="stable"><thead><tr><th>#</th><th>${a("ladder.player")}</th><th class="hide-sm">${a("ladder.fav")}</th><th class="n">${a("season.pts")}</th><th class="n" title="${d(a("season.gainHint",{s:p}))}">${a("season.gain")}</th><th class="n hide-sm">${a("ladder.games")}</th><th class="n">${a("ladder.wl")}</th><th class="n">${a("ladder.wr")}</th></tr></thead>
    <tbody>${y.map(R).join("")}${v.length?`<tr class="sep-row"><td colspan="8">${a("season.unqualified",{n:cn.MIN_GAMES})} · ${v.length}</td></tr>`+v.slice(0,Y.allNq?v.length:15).map(R).join(""):""}</tbody></table>
    ${v.length>15&&!Y.allNq?`<div class="pager"><button id="snq">${a("stats.showAll",{n:v.length})}</button></div>`:""}</div>
    <p class="muted small">${a("season.based",{n:g.matches})}</p>`,As(h,()=>En(e));let b=m("#snq");b&&(b.onclick=()=>{Y.allNq=!0,En(e)})}let Dt={news:'<path d="M4 6h12v12H6a2 2 0 0 1-2-2zM16 9h4v7a2 2 0 0 1-2 2M7 9h6M7 12h6M7 15h4"/>',rules:'<path d="M7 4h10v16H7zM10 8h4M10 12h4M10 16h2"/>',talk:'<path d="M4 6h11v8H9l-3 3v-3H4zM15 10h5v7h-2v2l-3-2h-3v-3"/>',guide:'<path d="M5 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H5zM19 5h-4a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h4z"/>',balance:'<path d="M12 4v16M6 20h12M5 8h14M5 8l-3 6h6zM19 8l-3 6h6z"/>',replay:'<path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4M10 9v6l5-3z"/>',report:'<path d="M6 21V4M6 4h11l-2 4 2 4H6"/>',bug:'<path d="M9 8a3 3 0 0 1 6 0M8 9h8v5a4 4 0 0 1-8 0zM12 9v9M4 12h4M16 12h4M5 7l3 2M19 7l-3 2M5 18l3-2M19 18l-3-2"/>',offtop:'<path d="M5 15a7 7 0 0 1 14 0zM4 15h16M9 15v4M15 15v4M12 4v4"/>'},Ga=e=>`<span class="fico" aria-hidden="true"><svg viewBox="0 0 24 24">${Dt[e]||Dt.talk}</svg></span>`,Oe=e=>Yn(new Date(e).toISOString()),Vt=e=>new Intl.DateTimeFormat(fe(),{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(e)),Gn=e=>a("forum.err."+e)!=="forum.err."+e?a("forum.err."+e):a("forum.err.other");function Wa(e){let n=[],t=d(e).replace(/\[code\]([\s\S]*?)\[\/code\]/gi,(r,o)=>(n.push(o.replace(/^\n+|\n+$/g,"")),`\0${n.length-1}\0`)),s=r=>/^https?:\/\/[^\s<>"']+$/i.test(r)?r:null;t=t.replace(/\[url=([^\]\s]{4,300})\]([\s\S]*?)\[\/url\]/gi,(r,o,i)=>s(o)?`<a href="${o}" target="_blank" rel="noopener nofollow ugc">${i}</a>`:r).replace(/\[url\](https?:\/\/[^\s[<]{4,300})\[\/url\]/gi,(r,o)=>`<a href="${o}" target="_blank" rel="noopener nofollow ugc">${o}</a>`).replace(/(^|[\s(>])(https?:\/\/[^\s<[\]]{4,300})/g,(r,o,i)=>`${o}<a href="${i.replace(/[.,!?)]+$/,"")}" target="_blank" rel="noopener nofollow ugc">${i.replace(/[.,!?)]+$/,"")}</a>${i.match(/[.,!?)]+$/)?i.match(/[.,!?)]+$/)[0]:""}`);for(let[r,o]of[["b","strong"],["i","em"],["u","u"],["s","s"]])t=t.replace(new RegExp(`\\[${r}\\]([\\s\\S]*?)\\[\\/${r}\\]`,"gi"),`<${o}>$1</${o}>`);for(let r=0;r<6;r++){let o=t;if(t=t.replace(/\[quote(?:=([^\]\n]{1,40}))?\]((?:(?!\[quote)[\s\S])*?)\[\/quote\]/gi,(i,l,c)=>`<blockquote class="fq">${l?`<cite>${l} ${a("forum.wrote")}</cite>`:""}${c.replace(/^\n+|\n+$/g,"")}</blockquote>`).replace(/\[spoiler(?:=([^\]\n]{1,60}))?\]((?:(?!\[spoiler)[\s\S])*?)\[\/spoiler\]/gi,(i,l,c)=>`<details class="fsp"><summary>${l||a("forum.spoiler")}</summary><div>${c.replace(/^\n+|\n+$/g,"")}</div></details>`),t===o)break}return t=t.replace(/(^|[\s(>])((?:(?:w3c|w3champions?|custom)(?:\s+game)?\s*:?\s*)?#\d{1,6})\b/gi,(r,o,i,l,c)=>{let g=Xn(i),p=!(g?.src==="bot"&&/\b(?:w3c|w3champions?|custom)(?:\s+game)?\W*$/i.test(c.slice(0,l)+o))&&W.list&&W.list.find(u=>ba(u,g));return p?`${o}<a href="${P("match",p.id)}" class="fgame">${i}</a>`:r}),t=t.replace(/\n/g,"<br>").replace(/(<\/(?:blockquote|details)>)(?:<br>){1,2}/g,"$1"),t.replace(/\u0000(\d+)\u0000/g,(r,o)=>`<pre class="fcode">${n[+o]}</pre>`)}async function Ge(e,n){let t=e.includes("?")?"&":"?",s=await re("/forum/"+e+(n?"":t+"lang="+L),n?{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(n)}:{headers:{Accept:"application/json"},cache:"no-cache"}),r=null;try{r=await s.json()}catch{}if(!s.ok||!r){let o=new Error(r&&r.error||(s.status===404&&!r?"no_service":"other"));throw o.status=s.status,o}return r}let An=(...e)=>`<nav class="fcrumbs" aria-label="${a("forum.crumbs")}"><a href="/forum">${a("nav.forum")}</a>${e.map(([n,t])=>`<span aria-hidden="true">›</span>${t?`<a href="${t}">${d(n)}</a>`:`<span>${d(n)}</span>`}`).join("")}</nav>`,Wn=e=>`<a class="fwho" href="${P("player",e)}">${z(e)}</a>${Fe(e)}`;function xn(e,n,t){if(n<=1)return"";let s=[...new Set([1,n,e-2,e-1,e,e+1,e+2].filter(i=>i>=1&&i<=n))].sort((i,l)=>i-l),r="",o=0;return s.forEach(i=>{i-o>1&&(r+='<span class="muted">…</span>'),r+=i===e?`<span class="on" aria-current="page">${i}</span>`:`<a href="${t(i)}">${i}</a>`,o=i}),`<div class="pager fpager">${e>1?`<a href="${t(e-1)}" aria-label="${a("ladder.prev")}">‹</a>`:""}${r}${e<n?`<a href="${t(e+1)}" aria-label="${a("ladder.next")}">›</a>`:""}</div>`}function da(e){return e&&e.message==="no_service"?`<div class="panel empty">${a("forum.noService")}</div>`:e&&e.status===404?`<div class="panel empty">${a("forum.notFound")} <a href="/forum">${a("forum.toIndex")}</a></div>`:de()}let xa=()=>"";function Oa(e){return Z.available?`<div class="panel flogin"><p>${e||a("forum.loginToWrite")}</p>${aa()}</div>`:""}function Et(e,n={}){let t=[["b","B",a("forum.tb.b")],["i","I",a("forum.tb.i")],["u","U",a("forum.tb.u")],["s","S",a("forum.tb.s")],["quote","❝",a("forum.tb.quote")],["spoiler","▸",a("forum.tb.spoiler")],["url","🔗",a("forum.tb.url")],["code","{ }",a("forum.tb.code")]];return`<div class="fed" data-ed="${e}">
    ${n.title!=null?`<label class="sr" for="${e}-t">${a("forum.title")}</label><input id="${e}-t" class="ftitle" maxlength="100" placeholder="${a("forum.titlePh")}" value="${d(n.title)}">`:""}
    <div class="fbar" role="toolbar" aria-label="${a("forum.format")}">${t.map(([s,r,o])=>`<button type="button" data-tag="${s}" title="${d(o)}" aria-label="${d(o)}" class="tb-${s}">${r}</button>`).join("")}
      <span class="sp"></span><button type="button" class="chipbtn" data-prev aria-pressed="false">${a("forum.preview")}</button></div>
    <label class="sr" for="${e}-x">${a("forum.text")}</label><textarea id="${e}-x" rows="${n.rows||7}" maxlength="8000" placeholder="${a("forum.textPh")}">${d(n.text||"")}</textarea>
    <div class="fpv post-body" hidden></div>
    <div class="fedf"><span class="muted small" data-cnt></span><span class="ferr" role="alert"></span>${n.cancel?`<button type="button" class="btn ghost2" data-cancel>${a("forum.cancel")}</button>`:""}<button type="button" class="btn primary" data-send>${n.submit||a("forum.send")}</button></div>
  </div>`}function Gt(e,n,t){let s=e.querySelector("textarea"),r=e.querySelector(".fpv"),o=e.querySelector("[data-cnt]"),i=e.querySelector(".ferr"),l=e.querySelector(".ftitle"),c=()=>{o.textContent=`${s.value.length} / 8000`};s.addEventListener("input",c),c(),e.querySelectorAll("[data-tag]").forEach(u=>u.onclick=()=>{let f=u.dataset.tag,y=s.selectionStart,v=s.selectionEnd,S=s.value.slice(y,v),R=`[${f}]`,b=`[/${f}]`,k=S;f==="url"&&(R=`[url=${S&&/^https?:\/\//.test(S)?S:"https://"}]`,k=S&&!/^https?:\/\//.test(S)?S:a("forum.linkText")),s.setRangeText(R+k+b,y,v,"select"),s.setSelectionRange(y+R.length,y+R.length+k.length),s.focus(),c()}),s.addEventListener("keydown",u=>{(u.ctrlKey||u.metaKey)&&u.key==="Enter"&&e.querySelector("[data-send]").click(),(u.ctrlKey||u.metaKey)&&/^[biu]$/i.test(u.key)&&(u.preventDefault(),e.querySelector(`[data-tag="${u.key.toLowerCase()}"]`).click())});let g=e.querySelector("[data-prev]");g.onclick=()=>{let u=g.getAttribute("aria-pressed")!=="true";g.setAttribute("aria-pressed",u),r.hidden=!u,s.hidden=u,u&&(r.innerHTML=s.value.trim()?Wa(s.value):`<span class="muted">${a("forum.empty")}</span>`)};let h=e.querySelector("[data-send]");h.onclick=async()=>{if(i.textContent="",l&&l.value.trim().length<3){i.textContent=Gn("short_title"),l.focus();return}if(s.value.trim().length<2){i.textContent=Gn("empty"),s.focus();return}h.disabled=!0;try{await n({title:l?l.value:void 0,text:s.value})}catch(u){i.textContent=Gn(u.message)}finally{h.disabled=!1}};let p=e.querySelector("[data-cancel]");return p&&t&&(p.onclick=t),{ta:s,insert(u){let f=s.value&&!s.value.endsWith(`
`)?`
`:"";s.value+=f+u,s.focus(),s.setSelectionRange(s.value.length,s.value.length),c()}}}async function Ei(){T.innerHTML=`<div class="wrap"><main class="page forum">
    <header class="fhead"><div><h1>${a("forum.title")}</h1><p>${a("forum.sub")}</p></div>
      <form class="fsearch" id="fsf" role="search"><label class="sr" for="fq">${a("forum.search")}</label><input id="fq" type="search" placeholder="${a("forum.search")}" autocomplete="off"><button class="btn ghost2" type="submit">${a("forum.find")}</button></form></header>
    ${xa()}<div id="fbody">${J()}</div></main></div>`,m("#fsf").onsubmit=s=>{s.preventDefault();let r=m("#fq").value.trim();r&&be(P("forum","search",r))};let e;try{await De().catch(()=>null),e=await Ge("index")}catch(s){m("#fbody").innerHTML=da(s);return}if(_.current!=="forum")return;let n=s=>`<tr data-go="${P("forum","s",s.id)}" tabindex="0">
      <td class="fic">${Ga(s.icon)}</td>
      <td><a class="fsec" href="${P("forum","s",s.id)}">${d(s.title)}</a>${s.ro?` <span class="pill">${a("forum.ro")}</span>`:""}<div class="muted small">${d(s.desc)}</div>
        <div class="muted small show-sm">${a("forum.nTopics",{n:s.topics})} · ${a("forum.nPosts",{n:s.posts})}</div></td>
      <td class="n hide-sm"><b class="num">${s.topics}</b><div class="muted small">${a("forum.topics")}</div></td>
      <td class="n hide-sm"><b class="num">${s.posts}</b><div class="muted small">${a("forum.posts")}</div></td>
      <td class="flast hide-sm">${s.last?`<a href="${P("forum","t",s.last.topic,"p"+s.last.post)}" class="ell">${d(s.last.title)}</a><div class="muted small">${Wn(s.last.bt)} · ${Oe(s.last.at)}</div>`:`<span class="muted small">${a("forum.noTopics")}</span>`}</td></tr>`,t=e.online||{users:[],guests:0};m("#fbody").innerHTML=`${e.cats.map(s=>`<section class="panel fcat"><h2 class="fcat-h">${d(s.title)}</h2><div class="tablewrap"><table class="ftable">${s.sections.map(n).join("")}</table></div></section>`).join("")}
    <div class="grid2 fside">
      <section class="panel fbox"><h2>${a("forum.latest")}</h2>${e.latest.length?`<ol class="flatest">${e.latest.map(s=>`<li><a href="${P("forum","t",s.topic,"p"+s.post)}" class="ell">${s.first?"":`<span class="muted">${a("forum.re")}</span> `}${d(s.title)}</a><span class="muted small">${Wn(s.bt)} · ${Oe(s.at)}</span></li>`).join("")}</ol>`:`<p class="muted">${a("forum.noPosts")}</p>`}</section>
      <section class="panel fbox"><h2>${a("forum.stats")}</h2>
        <div class="fstats"><div><b class="num">${e.stats.topics}</b><span>${a("forum.topics")}</span></div><div><b class="num">${e.stats.posts}</b><span>${a("forum.posts")}</span></div><div><b class="num">${e.stats.members}</b><span>${a("forum.members")}</span></div></div>
        <h3>${a("forum.onlineNow")}</h3><p class="fonline">${t.users.length?t.users.map(Wn).join(", "):`<span class="muted">${a("forum.nobody")}</span>`}${t.guests?` <span class="muted">${a("forum.andGuests",{n:t.guests})}</span>`:""}</p>
        ${e.me?"":Oa()}</section>
    </div>`}async function Gi(e,n){T.innerHTML=`<div class="wrap"><main class="page forum">${J()}</main></div>`;let t;try{await De().catch(()=>null),t=await Ge(`section?id=${encodeURIComponent(e)}&page=${n}`)}catch(i){m("main").innerHTML=An()+da(i);return}if(_.current!=="forum")return;let s=t.me&&(!t.section.ro||t.me.admin),r=i=>P("forum","s",e,i),o=i=>{let l=Math.ceil((i.replies+1)/20);return`<tr data-go="${P("forum","t",i.id)}" tabindex="0" class="${i.pinned?"fpin":""}">
      <td class="fic">${i.pinned?'<span class="fst pin" title="'+a("forum.pinned")+'">📌</span>':i.locked?'<span class="fst lock" title="'+a("forum.locked")+'">🔒</span>':'<span class="fst"></span>'}</td>
      <td><a class="ftopic" href="${P("forum","t",i.id)}">${d(i.title)}</a>${i.locked&&i.pinned?' <span class="fst lock" title="'+a("forum.locked")+'">🔒</span>':""}
        <div class="muted small">${Wn(i.bt)} · ${Oe(i.at)}${l>1?` · ${a("forum.pages")}: ${Array.from({length:Math.min(l,4)},(c,g)=>`<a href="${P("forum","t",i.id,g+1)}">${g+1}</a>`).join(" ")}${l>4?` … <a href="${P("forum","t",i.id,l)}">${l}</a>`:""}`:""}</div></td>
      <td class="n"><b class="num">${i.replies}</b><div class="muted small hide-sm">${a("forum.replies")}</div></td>
      <td class="flast hide-sm">${i.last?`<span class="small">${Wn(i.last.bt)}</span><div class="muted small"><a href="${P("forum","t",i.id,"p"+i.last.id)}">${Oe(i.last.at)}</a></div>`:""}</td></tr>`};m("main").innerHTML=`${An([t.section.title])}
    <header class="fhead"><div class="fsech">${Ga(t.section.icon)}<div><h1>${d(t.section.title)}</h1><p>${d(t.section.desc)}</p></div></div>
      ${s?`<a class="btn primary" href="${P("forum","new",e)}">+ ${a("forum.newTopic")}</a>`:""}</header>
    ${xa()}
    ${!t.me&&!t.section.ro?Oa(a("forum.loginToTopic")):""}
    ${t.section.ro&&!(t.me&&t.me.admin)?`<p class="muted small">${a("forum.roNote")}</p>`:""}
    <div class="panel tablewrap">${t.topics.length?`<table class="ftable ftopics"><thead><tr><th></th><th>${a("forum.topic")}</th><th class="n">${a("forum.replies")}</th><th class="hide-sm">${a("forum.lastPost")}</th></tr></thead><tbody>${t.topics.map(o).join("")}</tbody></table>`:`<div class="empty">${a("forum.noTopicsYet")}</div>`}</div>
    ${xn(t.page,t.pages,r)}`}async function Wt(e,n){T.innerHTML=`<div class="wrap"><main class="page forum">${J()}</main></div>`;let t=/^p\d+$/.test(n||"")?+n.slice(1):0,s=t?1:+n||1,r;try{[r]=await Promise.all([Ge(`topic?id=${e}&page=${s}${t?"&post="+t:""}`),De().catch(()=>null),me(!0).then(La).catch(()=>null)])}catch(R){m("main").innerHTML=An()+da(R);return}if(_.current!=="forum")return;document.title=`${r.topic.title} — ${a("nav.forum")} — W3Battle`;let o=r.topic,i=r.me,l=i&&i.admin,c=R=>i&&X(i.battletag,R),g=R=>Date.now()-R<(r.editMinutes||1440)*6e4,h=(R,b)=>{let k=pe&&pe.find(M=>X(M.tag,R)),A=tn&&tn.get(R.toLowerCase()),B=A?Object.entries(A).sort((M,U)=>U[1].n-M[1].n)[0]:null;return`<aside class="fauth">${Ns(R,B?[{c:B[0]}]:null)}
      <div class="fauth-n">${Wn(R)}</div>
      ${b&&(b.role||b.admin)?In(b.role||"moderator"):""}
      <dl>${k?`<div><dt>MMR</dt><dd class="num">${k.mmr}</dd></div><div><dt>${a("ladder.rank")}</dt><dd class="num">#${k.rank}</dd></div>`:""}
        <div><dt>${a("forum.posts")}</dt><dd class="num">${b?b.posts:"—"}</dd></div>
        ${b&&b.since?`<div><dt>${a("forum.since")}</dt><dd>${le(new Date(b.since).toISOString(),!1)}</dd></div>`:""}</dl></aside>`},p=R=>`<article class="panel fpost${R.id===t?" fhl":""}" id="fp-${R.id}" data-pid="${R.id}">
      ${h(R.bt,r.authors[R.bt.toLowerCase()])}
      <div class="fmain"><header class="fph"><span class="muted small" title="${d(Vt(R.at))}">${Oe(R.at)}</span>${R.edited?`<span class="muted small">· ${a("forum.edited")}</span>`:""}<a class="fpn muted small" href="${P("forum","t",o.id,"p"+R.id)}">#${R.n}</a></header>
        <div class="post-body">${Wa(R.text)}</div>
        ${(()=>{let b=[i&&(!o.locked||l)?`<button type="button" class="linkbtn" data-q="${R.id}">${a("forum.quote")}</button>`:"",i&&(l||c(R.bt)&&g(R.at))?`<button type="button" class="linkbtn" data-e="${R.id}">${a("forum.edit")}</button>`:"",i&&(l||c(R.bt)&&g(R.at)&&R.id!==o.first)?`<button type="button" class="linkbtn danger" data-d="${R.id}">${R.id===o.first?a("forum.delTopic"):a("forum.delete")}</button>`:""].join("");return b?`<footer class="fpf">${b}</footer>`:""})()}</div></article>`,u=R=>P("forum","t",o.id,R),f=l?(await Ge("index").catch(()=>({cats:[]}))).cats.flatMap(R=>R.sections):[];m("main").innerHTML=`${An([r.section.title,P("forum","s",r.section.id)],[o.title])}
    <header class="fhead ftop"><h1>${o.pinned?'<span class="fst pin" title="'+a("forum.pinned")+'">📌</span> ':""}${o.locked?'<span class="fst lock" title="'+a("forum.locked")+'">🔒</span> ':""}${d(o.title)}</h1>
      <span class="muted small">${a("forum.nPosts",{n:r.total})}</span></header>
    ${xa()}
    ${l?`<div class="fmod panel"><b class="small">${a("forum.modTools")}</b>
      <button type="button" class="chipbtn" data-m="${o.pinned?"unpin":"pin"}">${o.pinned?a("forum.unpin"):a("forum.pin")}</button>
      <button type="button" class="chipbtn" data-m="${o.locked?"unlock":"lock"}">${o.locked?a("forum.unlock"):a("forum.lock")}</button>
      <label class="small">${a("forum.moveTo")} <select id="fmv">${f.map(R=>`<option value="${R.id}"${R.id===o.sec?" selected":""}>${d(R.title)}</option>`).join("")}</select></label>
      <button type="button" class="chipbtn danger" data-m="delete">${a("forum.delTopic")}</button></div>`:""}
    ${xn(r.page,r.pages,u)}
    <div class="fposts">${r.posts.map(p).join("")}</div>
    ${xn(r.page,r.pages,u)}
    <section id="freply">${o.locked&&!l?`<div class="panel empty">🔒 ${a("forum.lockedNote")}</div>`:i?`<div class="panel"><h2 class="fr-h">${a("forum.reply")}</h2>${Et("fr",{submit:a("forum.send")})}</div>`:Oa()}</section>`;let y=R=>{R?be(P("forum","t",o.id,"p"+R)):Wt(e,n)},v=m("#freply [data-ed]")?Gt(m("#freply [data-ed]"),async R=>{let b=await Ge("reply",{topic:o.id,text:R.text});He()===P("forum","t",o.id,"p"+b.post)?Wt(e,"p"+b.post):y(b.post)}):null;T.querySelectorAll("[data-q]").forEach(R=>R.onclick=()=>{let b=r.posts.find(B=>B.id===+R.dataset.q);if(!v)return;let k=String(window.getSelection?window.getSelection():"").trim(),A=k&&R.closest(".fpost").contains(window.getSelection().anchorNode)?k:b.text.replace(/\[quote(=[^\]]*)?\][\s\S]*?\[\/quote\]\s*/gi,"").trim().slice(0,600);v.insert(`[quote=${z(b.bt)}]${A}[/quote]
`),m("#freply").scrollIntoView({behavior:"smooth",block:"center"})}),T.querySelectorAll("[data-e]").forEach(R=>R.onclick=()=>{let b=r.posts.find(U=>U.id===+R.dataset.e),k=R.closest(".fmain"),A=k.querySelector(".post-body"),B=k.querySelector(".fpf");A.hidden=!0,B.hidden=!0;let M=document.createElement("div");M.innerHTML=Et("fe"+b.id,{text:b.text,title:b.id===o.first?o.title:void 0,submit:a("forum.save"),cancel:!0,rows:8}),k.appendChild(M),Gt(M.firstElementChild,async U=>{await Ge("edit",{post:b.id,text:U.text,title:U.title}),y()},()=>{M.remove(),A.hidden=!1,B.hidden=!1})}),T.querySelectorAll("[data-d]").forEach(R=>R.onclick=async()=>{let b=+R.dataset.d,k=b===o.first;if(R.dataset.sure!=="1"){R.dataset.sure="1",R.textContent=a("forum.sure"),setTimeout(()=>{R.isConnected&&(R.dataset.sure="",R.textContent=a(k?"forum.delTopic":"forum.delete"))},4e3);return}try{(await Ge("delete",{post:b})).topicDeleted?be(P("forum","s",o.sec)):y()}catch(A){R.textContent=Gn(A.message)}}),T.querySelectorAll("[data-m]").forEach(R=>R.onclick=async()=>{let b=R.dataset.m;if(b==="delete"&&R.dataset.sure!=="1"){R.dataset.sure="1",R.textContent=a("forum.sure");return}try{await Ge("mod",{topic:o.id,action:b}),b==="delete"?be(P("forum","s",o.sec)):y()}catch(k){R.textContent=Gn(k.message)}});let S=m("#fmv");if(S&&(S.onchange=async()=>{try{await Ge("mod",{topic:o.id,action:"move",sec:S.value}),y()}catch{}}),t){let R=m("#fp-"+t);R&&setTimeout(()=>R.scrollIntoView({block:"start"}),30)}}async function Wi(e){T.innerHTML=`<div class="wrap"><main class="page forum">${J()}</main></div>`;let n;try{n=await Ge("index")}catch(l){m("main").innerHTML=An()+da(l);return}let t=n.cats.flatMap(l=>l.sections),s=n.me&&n.me.admin,r=t.find(l=>l.id===e),o=t.filter(l=>!l.ro||s);m("main").innerHTML=`${An(...r?[[r.title,P("forum","s",r.id)]]:[],[a("forum.newTopic")])}
    <header class="fhead"><h1>${a("forum.newTopic")}</h1></header>${xa()}
    ${n.me?`<div class="panel fnew"><label class="small" for="fsec">${a("forum.section")}</label>
      <select id="fsec">${o.map(l=>`<option value="${l.id}"${l.id===e?" selected":""}>${d(l.title)}</option>`).join("")}</select>
      ${Et("fn",{title:"",rows:12,submit:a("forum.create")})}
      <p class="muted small">${a("forum.hint")}</p></div>`:Oa(a("forum.loginToTopic"))}`;let i=m("main [data-ed]");i&&Gt(i,async l=>{let c=await Ge("new",{sec:m("#fsec").value,title:l.title,text:l.text});be(P("forum","t",c.topic))})}async function xi(e){T.innerHTML=`<div class="wrap"><main class="page forum">${An([a("forum.search")])}
    <header class="fhead"><h1>${a("forum.searchT")}</h1><form class="fsearch" id="fsf" role="search"><label class="sr" for="fq">${a("forum.search")}</label><input id="fq" type="search" value="${d(e||"")}" autocomplete="off"><button class="btn ghost2" type="submit">${a("forum.find")}</button></form></header>
    <div id="fres">${J()}</div></main></div>`,m("#fsf").onsubmit=t=>{t.preventDefault();let s=m("#fq").value.trim();s&&be(P("forum","search",s))};let n;try{n=await Ge("search?q="+encodeURIComponent(e||""))}catch(t){m("#fres").innerHTML=da(t);return}m("#fres").innerHTML=n.results.length?`<p class="muted small">${a("forum.found",{n:n.results.length})}</p><div class="fresults">${n.results.map(t=>`<a class="panel fres" href="${P("forum","t",t.topic,"p"+t.post)}"><b>${d(t.title)}</b><span class="muted small">${d(t.secTitle)} · ${z(t.bt)} · ${Oe(t.at)}</span><span class="small">${d(t.snip)}</span></a>`).join("")}</div>`:`<div class="panel empty">${a("forum.nothing")}</div>`}ie.forum=function(e,n,t){return e==="s"&&n?Gi(n,+t||1):e==="t"&&n?Wt(+n,t):e==="new"?Wi(n):e==="search"?xi(n):Ei()};let Ie={owner:3,admin:2,moderator:1},On=()=>!!(Z.user&&Ie[Z.user.role]),Fn=e=>a("adm.role."+e),In=e=>e?`<span class="pill rp-${e}">${Fn(e)}</span>`:"",Me={tab:"overview",users:{q:"",filter:"",sort:"seen",page:1},posts:{q:"",page:1},log:{q:"",page:1}};function Q(e){let n=document.getElementById("toast");n||(n=document.createElement("div"),n.id="toast",n.setAttribute("role","status"),document.body.appendChild(n)),n.textContent=e,n.className="show",clearTimeout(n._t),n._t=setTimeout(()=>n.className="",2600)}async function ue(e,n){n=is(e.split("?")[0],n);let t=await re("/admin/"+e,n?{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(n)}:{headers:{Accept:"application/json"},cache:"no-store"}),s=null;try{s=await t.json()}catch{}if(!t.ok||!s){let r=new Error(s&&s.error||(t.status===404&&!s?"no_service":"other"));throw r.status=t.status,r.data=s,r}return it(e.split("?")[0],s),s}let Ue=e=>{if(fa(e))return fa(e);let n="adm.err."+(e&&e.message);return a(n)!==n?a(n):a("adm.err.other")},cr=["overview","tours","season","streams","staff","users","forum","chat","log"];ie.admin=async function(e,n){if(cr.includes(e)&&(Me.tab=e),Me.sub=n||"",!Z.user){T.innerHTML=`<div class="wrap"><main class="page narrow"><header><h1>${a("adm.title")}</h1><p>${a("adm.needLogin")}</p></header>${aa(!0)}</main></div>`;return}if(!On()){T.innerHTML=`<div class="wrap"><main class="page narrow"><header><h1>${a("adm.title")}</h1><p>${a("adm.noAccess")}</p></header></main></div>`;return}T.innerHTML=`<div class="wrap"><main class="page admin">
    <header class="mghead"><div><span class="eyebrow">${a("adm.eyebrow")}</span><h1>${a("adm.title")}</h1></div>
      <span class="mgme">${`${z(he())} ${In(Z.user.role)}`}</span></header>

    <nav class="mgtabs" role="tablist">${cr.map(t=>`<a role="tab" href="/admin/${t}" aria-selected="${Me.tab===t}" data-at="${t}">${ur(t)}<span>${a("adm.tabs."+t)}</span></a>`).join("")}</nav>
    <div id="mgbody">${J()}</div></main></div>`,document.title=`${a("adm.title")} — W3Battle`;try{await{overview:Ii,tours:zi,season:qi,streams:El,staff:gr,users:wn,forum:ji,chat:pr,log:xt}[Me.tab](m("#mgbody"))}catch(t){let s=m("#mgbody");s&&(s.innerHTML=t.message==="no_service"?`<div class="panel empty">${a("adm.noService")}</div>`:t.status===403?`<div class="panel empty">${a("adm.noAccess")}</div>`:de())}};function ur(e){return`<svg viewBox="0 0 24 24" aria-hidden="true">${{overview:'<path d="M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-4H4zM14 4v4h6V4z"/>',staff:'<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',forum:'<path d="M4 5h12v9H8l-4 3zM20 9v10l-3-2h-7"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>',log:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/>',season:'<circle cx="12" cy="9" r="5"/><path d="M9 13.5 7.5 21l4.5-2.5 4.5 2.5-1.5-7.5"/>',streams:'<path d="M4 4h16v11h-5l-3 3-3-3H4z"/><path d="M10 8v4M14 8v4"/>',tours:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1.5A3.5 3.5 0 0 0 8 11M16 6h3v1.5A3.5 3.5 0 0 1 16 11M12 13v4M8.5 20h7"/>'}[e]}</svg>`}let Fa=e=>e?`<span title="${d(Vt(e))}">${Oe(e)}</span>`:'<span class="muted">—</span>',on=e=>e?`<a href="${P("player",e)}" class="fwho">${z(e)}</a><span class="muted small">${d(qe(e))}</span>`:'<span class="muted">—</span>';function Oi(e){let n="adm.act."+e.action.replace(".","_"),t=a(n)!==n?a(n):e.action;return`<tr><td class="nowrap small">${Fa(e.at)}</td><td>${on(e.by)}</td><td><b class="mgact a-${d(e.action.split(".")[0])}">${d(t)}</b></td><td>${e.target?mr(e):""}</td><td class="small muted mgwrap">${d(e.details||"")}</td></tr>`}let Fi=e=>e.length?`<div class="tablewrap"><table class="mgt"><thead><tr><th>${a("adm.when")}</th><th>${a("adm.who")}</th><th>${a("adm.action")}</th><th>${a("adm.target")}</th><th>${a("adm.details")}</th></tr></thead><tbody>${e.map(Oi).join("")}</tbody></table></div>`:`<div class="empty">${a("adm.logEmpty")}</div>`,Ia={p:null};async function Ii(e){let n=await ue("overview");Ia.p=n.perms;let t=(s,r,o,i,l)=>`<a class="panel mgstat" href="/admin/${l}"><span class="mgsi">${ur(s)}</span><b class="num">${r}</b><span>${o}</span>${i?`<small class="muted">${i}</small>`:""}</a>`;e.innerHTML=`<div class="mgstats">
      ${t("users",n.users.total,a("adm.ov.users"),a("adm.ov.usersSub",{a:n.users.today,b:n.users.newToday}),"users")}
      ${t("overview",n.online.users.length+n.online.guests,a("adm.ov.online"),a("adm.ov.onlineSub",{a:n.online.users.length,b:n.online.guests}),"users")}
      ${t("forum",n.forum.topics,a("adm.ov.topics"),a("adm.ov.posts",{n:n.forum.posts}),"forum")}
      ${t("chat",n.chat.today,a("adm.ov.chat"),"","chat")}
      ${t("staff",n.staff.length,a("adm.ov.staff"),"","staff")}
      ${t("log",n.mutes,a("adm.ov.mutes"),"","users")}
    </div>
    <div class="grid2">
      <section class="panel mgbox"><div class="sec-h"><h2>${a("adm.tabs.staff")}</h2><a href="/admin/staff">${a("adm.manage")} →</a></div>
        <ul class="mgteam">${n.staff.map(s=>`<li>${on(s.bt)}${In(s.role)}<span class="muted small">${s.seen?Oe(s.seen):""}</span></li>`).join("")}</ul></section>
      <section class="panel mgbox"><div class="sec-h"><h2>${a("adm.lastActions")}</h2><a href="/admin/log">${a("adm.tabs.log")} →</a></div>
        ${n.log.length?`<ul class="mgfeed">${n.log.map(s=>{let r="adm.act."+s.action.replace(".","_");return`<li><span>${on(s.by)} <b class="mgact a-${d(s.action.split(".")[0])}">${d(a(r)!==r?a(r):s.action)}</b> ${s.target?mr(s):""}</span><span class="muted small">${Oe(s.at)}${s.details?" · "+d(s.details):""}</span></li>`}).join("")}</ul>`:`<p class="muted">${a("adm.logEmpty")}</p>`}</section>
    </div>`,Ot(e),Sr(e),Rr(e)}async function gr(e){let n=await ue("staff"),t=Ia.p=n.perms,s=he(),r=l=>!l.fixed&&!X(l.bt,s)&&(l.role==="admin"?t.grantAdmin:t.grantMod);e.innerHTML=`<div class="mgroles">${["owner","admin","moderator"].map(l=>`<div class="panel mgrole r-${l}">${In(l)}<p class="small">${a("adm.roleDesc."+l)}</p></div>`).join("")}</div>
    ${t.grantMod?`<form class="panel mgadd" id="mgadd"><h2>${a("adm.addTitle")}</h2>
      <div class="mgrow"><label class="sr" for="mgbt">BattleTag</label><input id="mgbt" list="mgregs" placeholder="${a("adm.btPh")}" autocomplete="off" required>
        <datalist id="mgregs">${[...Tn.values()].map(l=>`<option value="${d(l.bt)}">`).join("")}</datalist>
        <label class="sr" for="mgrole">${a("adm.roleCol")}</label><select id="mgrole"><option value="moderator">${Fn("moderator")}</option>${t.grantAdmin?`<option value="admin">${Fn("admin")}</option>`:""}</select>
        <button class="btn primary" type="submit">${a("adm.grant")}</button></div>
      <p class="muted small">${a("adm.addHint")}</p><p class="mgerr" role="alert"></p></form>`:""}
    <section class="panel"><div class="tablewrap"><table class="mgt"><thead><tr><th>${a("adm.player")}</th><th>${a("adm.roleCol")}</th><th class="hide-sm">${a("adm.grantedBy")}</th><th class="hide-sm">${a("adm.seen")}</th><th></th></tr></thead><tbody>
      ${n.staff.map(l=>`<tr><td>${on(l.bt)}${l.registered?"":` <span class="pill">${a("adm.notRegistered")}</span>`}</td><td>${In(l.role)}${l.fixed?`<div class="muted small">${a("adm.fixed")}</div>`:""}</td>
        <td class="hide-sm small">${l.by?`${on(l.by)} · ${Oe(l.at)}`:'<span class="muted">—</span>'}</td><td class="hide-sm small">${Fa(l.seen)}</td>
        <td class="mgacts">${r(l)?`${t.grantAdmin?`<select data-rch="${d(l.bt)}" aria-label="${a("adm.roleCol")}"><option value="moderator"${l.role==="moderator"?" selected":""}>${Fn("moderator")}</option><option value="admin"${l.role==="admin"?" selected":""}>${Fn("admin")}</option></select>`:""}<button type="button" class="chipbtn danger" data-rm="${d(l.bt)}">${a("adm.remove")}</button>`:""}</td></tr>`).join("")}
    </tbody></table></div></section>`;let o=async(l,c,g)=>{try{await ue("role",{battletag:l,role:c}),Q(c?a("adm.done.role",{n:ze(l),r:Fn(c)}):a("adm.done.removed",{n:ze(l)})),gr(e)}catch(h){g?g.textContent=Ue(h):Q(Ue(h))}},i=m("#mgadd");i&&(i.onsubmit=l=>{l.preventDefault();let c=m("#mgbt").value.trim(),g=i.querySelector(".mgerr");if(g.textContent="",!/^[^\s#]{2,24}#\d{3,7}$/u.test(c)){g.textContent=a("adm.err.bad_battletag");return}o(c,m("#mgrole").value,g)}),e.querySelectorAll("[data-rch]").forEach(l=>l.onchange=()=>o(l.dataset.rch,l.value)),e.querySelectorAll("[data-rm]").forEach(l=>l.onclick=()=>{if(l.dataset.sure!=="1"){l.dataset.sure="1",l.textContent=a("adm.sure");return}o(l.dataset.rm,null)})}let Ni=[[15,"15m"],[60,"1h"],[1440,"1d"],[10080,"7d"],[43200,"30d"],[-1,"forever"]];async function wn(e){let n=Me.users,t=`users?q=${encodeURIComponent(n.q)}&filter=${n.filter}&sort=${n.sort}&page=${n.page}`,s=await ue(t),r=Ia.p=s.perms,o=he(),i=r.role==="admin"?Ie.owner:Ie[r.role]||0,l=g=>g.mute?`<span class="pill ${g.mute.forever?"st-ban":"st-mute"}">${g.mute.forever?a("adm.banned"):a("adm.mutedUntil",{d:Vt(g.mute.until)})}</span>${g.mute.reason?`<div class="small muted">${d(g.mute.reason)}</div>`:""}${g.mute.by?`<div class="small muted">${a("adm.by")} ${z(g.mute.by)}</div>`:""}`:'<span class="muted small">—</span>';e.innerHTML=`<div class="filters mgfilters">
      <label class="sr" for="auq">${a("adm.search")}</label><input id="auq" type="search" placeholder="${a("adm.search")}" value="${d(n.q)}" autocomplete="off">
      <span class="seg">${[["","all"],["online","online"],["staff","staff"],["muted","muted"]].map(([g,h])=>`<button type="button" class="chipbtn" data-uf="${g}" aria-pressed="${n.filter===g}">${a("adm.uf."+h)}</button>`).join("")}</span>
      <label class="sr" for="aus">${a("adm.sort")}</label><select id="aus">${["seen","since","posts","name"].map(g=>`<option value="${g}"${n.sort===g?" selected":""}>${a("adm.us."+g)}</option>`).join("")}</select>
      <span class="muted small">${a("adm.total",{n:s.total})}</span></div>
    <section class="panel"><div class="tablewrap"><table class="mgt adusers"><thead><tr><th>${a("adm.player")}</th><th class="hide-sm">${a("adm.since")}</th><th class="hide-sm">${a("adm.seen")}</th><th class="n hide-sm">${a("adm.forumPosts")}</th><th class="n hide-sm">${a("adm.chatMsgs")}</th><th>${a("adm.status")}</th><th></th></tr></thead><tbody>
      ${s.users.length?s.users.map(g=>{let h=!X(g.bt,o)&&(Ie[g.role]||0)<i;return`<tr data-u="${d(g.bt)}"><td>${on(g.bt)} ${In(g.role)}</td><td class="hide-sm small">${Fa(g.since)}</td><td class="hide-sm small">${Fa(g.seen)}</td><td class="n hide-sm">${g.posts}</td><td class="n hide-sm">${g.chat}</td><td>${l(g)}</td>
        <td class="mgacts"><button type="button" class="chipbtn" data-fx="${d(g.bt)}" title="${d(a("chat.fx.edit"))}">✨</button>${h?g.mute?`<button type="button" class="chipbtn" data-unmute="${d(g.bt)}">${a("adm.unmute")}</button>`:`<button type="button" class="chipbtn danger" data-mute="${d(g.bt)}">${a("adm.muteBtn")}</button>`:""}</td></tr>`}).join(""):`<tr><td colspan="7" class="empty">${a("adm.noUsers")}</td></tr>`}
    </tbody></table></div></section>${xn(s.page,s.pages,g=>"/admin/users/"+g)}`,e.querySelectorAll(".fpager a").forEach(g=>g.onclick=h=>{h.preventDefault(),n.page=+g.getAttribute("href").split("/").pop(),wn(e)});let c;m("#auq").oninput=g=>{clearTimeout(c),c=setTimeout(()=>{n.q=g.target.value.trim(),n.page=1,wn(e).then(()=>{let h=m("#auq");h.focus(),h.setSelectionRange(h.value.length,h.value.length)})},300)},e.querySelectorAll("[data-uf]").forEach(g=>g.onclick=()=>{n.filter=g.dataset.uf,n.page=1,wn(e)}),m("#aus").onchange=g=>{n.sort=g.target.value,wn(e)},e.querySelectorAll("[data-unmute]").forEach(g=>g.onclick=async()=>{try{await ue("mute",{battletag:g.dataset.unmute,minutes:0}),Q(a("adm.done.unmuted",{n:ze(g.dataset.unmute)})),wn(e)}catch(h){Q(Ue(h))}}),e.querySelectorAll("[data-fx]").forEach(g=>g.onclick=()=>Mt(g.dataset.fx,g)),e.querySelectorAll("[data-mute]").forEach(g=>g.onclick=()=>{let h=g.closest("tr");if(h.nextElementSibling&&h.nextElementSibling.classList.contains("mgmute")){h.nextElementSibling.remove();return}let p=g.dataset.mute,u=document.createElement("tr");u.className="mgmute",u.innerHTML=`<td colspan="7"><div class="mgmuteform"><b>${a("adm.muteFor",{n:z(p)})}</b>
      <span class="seg">${Ni.filter(([f])=>f>0||r.ban).map(([f,y],v)=>`<label class="chipbtn"><input type="radio" name="mdur" value="${f}"${v===1?" checked":""}> ${a("adm.dur."+y)}</label>`).join("")}</span>
      <label class="sr" for="mreason">${a("adm.reason")}</label><input id="mreason" maxlength="200" placeholder="${a("adm.reasonPh")}">
      <button type="button" class="btn primary" data-go>${a("adm.apply")}</button><span class="mgerr" role="alert"></span></div><p class="muted small">${a("adm.muteHint")}</p></td>`,h.after(u),u.querySelector("[data-go]").onclick=async()=>{let f=+u.querySelector("input[name=mdur]:checked").value;try{await ue("mute",{battletag:p,minutes:f,reason:u.querySelector("#mreason").value}),Q(f<0?a("adm.done.banned",{n:ze(p)}):a("adm.done.muted",{n:ze(p)})),wn(e)}catch(y){u.querySelector(".mgerr").textContent=Ue(y)}}})}async function ji(e){e.innerHTML=`<div class="mgsplit"><section id="mgsecs">${J()}</section><section id="mgposts">${J()}</section></div>`,Ki(m("#mgsecs")).catch(n=>{m("#mgsecs").innerHTML=`<div class="panel empty">${Ue(n)}</div>`}),Na(m("#mgposts")).catch(n=>{m("#mgposts").innerHTML=`<div class="panel empty">${Ue(n)}</div>`})}async function Ki(e){let n=await ue("sections");if(!n.perms.sections){e.innerHTML=`<div class="panel mgbox"><h2>${a("adm.sections")}</h2><p class="muted">${a("adm.sectionsNoRight")}</p>${n.cats.map(h=>`<h3>${d(h.ru)}</h3><ul>${h.items.map(p=>`<li>${d(p.ru[0])} <span class="muted small">${a("forum.nTopics",{n:p.topics||0})}</span></li>`).join("")}</ul>`).join("")}</div>`;return}let t=JSON.parse(JSON.stringify(n.cats)),s=new Map;n.cats.forEach(h=>h.items.forEach(p=>s.set(p.id,p)));let r=Object.keys(Dt),o=h=>String(h||"").toLowerCase().replace(/[^a-z0-9-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,24)||"sec";function i(h){let p=t.flatMap(f=>f.items.map(y=>y.id)),u=[...s.values()].filter(f=>!p.includes(f.id)&&f.topics>0);e.innerHTML=`<div class="panel mgbox mgsec"><div class="sec-h"><h2>${a("adm.sections")}</h2><button type="button" class="chipbtn" data-addcat>+ ${a("adm.addCat")}</button></div>
      <p class="muted small">${a("adm.sectionsHint")}</p>
      ${t.map((f,y)=>`<fieldset class="mgcat" data-ci="${y}"><legend class="sr">${d(f.ru)}</legend>
        <div class="mgcath"><input data-f="cru" value="${d(f.ru)}" aria-label="${a("adm.catName")}" placeholder="${a("adm.catName")}"><input data-f="cen" value="${d(f.en||"")}" aria-label="${a("adm.catNameEn")}" placeholder="EN" class="mgen">
          <span class="mgmove"><button type="button" data-cu="${y}" ${y?"":"disabled"} aria-label="${a("adm.up")}">↑</button><button type="button" data-cd="${y}" ${y<t.length-1?"":"disabled"} aria-label="${a("adm.down")}">↓</button>
          <button type="button" data-cdel="${y}" ${f.items.length?`disabled title="${a("adm.catNotEmpty")}"`:""} aria-label="${a("adm.delete")}">✕</button></span></div>
        ${f.items.map((v,S)=>`<div class="mgsrow${h===v.id?" err":""}" data-si="${S}">
          <select data-f="icon" aria-label="${a("adm.icon")}" class="mgico">${r.map(R=>`<option value="${R}"${v.icon===R?" selected":""}>${a("adm.icons."+R)}</option>`).join("")}</select>${Ga(v.icon)}
          <div class="mgsf"><input data-f="t" value="${d(v.ru[0]||"")}" placeholder="${a("adm.secTitle")}" aria-label="${a("adm.secTitle")}"><input data-f="d" value="${d(v.ru[1]||"")}" placeholder="${a("adm.secDesc")}" aria-label="${a("adm.secDesc")}">
            <details><summary class="small muted">English · id: ${d(v.id)}${s.has(v.id)?` · ${a("forum.nTopics",{n:s.get(v.id).topics})}`:` · ${a("adm.new")}`}</summary><input data-f="te" value="${d(v.en&&v.en[0]||"")}" placeholder="Title"><input data-f="de" value="${d(v.en&&v.en[1]||"")}" placeholder="Description"></details></div>
          <label class="small mgro"><input type="checkbox" data-f="ro"${v.ro?" checked":""}> ${a("adm.ro")}</label>
          <span class="mgmove"><button type="button" data-su="${S}" aria-label="${a("adm.up")}">↑</button><button type="button" data-sd="${S}" aria-label="${a("adm.down")}">↓</button><button type="button" data-sdel="${S}" aria-label="${a("adm.delete")}">✕</button></span></div>`).join("")}
        <button type="button" class="linkbtn" data-addsec="${y}">+ ${a("adm.addSec")}</button></fieldset>`).join("")}
      ${u.length?`<div class="mgmoves"><b class="small">${a("adm.moveTopics")}</b>${u.map(f=>`<label class="small">«${d(f.ru[0])}» (${a("forum.nTopics",{n:f.topics})}) → <select data-mv="${f.id}">${t.flatMap(y=>y.items).map(y=>`<option value="${y.id}">${d(y.ru[0]||y.id)}</option>`).join("")}</select></label>`).join("")}</div>`:""}
      <div class="mgsave"><span class="mgerr" role="alert"></span><button type="button" class="btn ghost2" data-reset>${a("adm.reset")}</button><button type="button" class="btn primary" data-save>${a("adm.save")}</button></div></div>`,g()}function l(){e.querySelectorAll(".mgcat").forEach(h=>{let p=t[+h.dataset.ci];p.ru=h.querySelector("[data-f=cru]").value,p.en=h.querySelector("[data-f=cen]").value,h.querySelectorAll(".mgsrow").forEach(u=>{let f=p.items[+u.dataset.si];f.icon=u.querySelector("[data-f=icon]").value,f.ru=[u.querySelector("[data-f=t]").value,u.querySelector("[data-f=d]").value],f.en=[u.querySelector("[data-f=te]").value,u.querySelector("[data-f=de]").value],f.ro=u.querySelector("[data-f=ro]").checked})})}let c=(h,p,u)=>{[h[p],h[u]]=[h[u],h[p]]};function g(){let h=(p,u)=>e.querySelectorAll(p).forEach(f=>f.onclick=()=>{l(),u(f),i()});h("[data-addcat]",()=>t.push({cat:"cat-"+Date.now().toString(36).slice(-4),ru:a("adm.newCat"),en:"",items:[]})),h("[data-cu]",p=>c(t,+p.dataset.cu,+p.dataset.cu-1)),h("[data-cd]",p=>c(t,+p.dataset.cd,+p.dataset.cd+1)),h("[data-cdel]",p=>t.splice(+p.dataset.cdel,1)),h("[data-addsec]",p=>{let u=a("adm.newSec"),f=o("section-"+Date.now().toString(36).slice(-4));t[+p.dataset.addsec].items.push({id:f,icon:"talk",ro:!1,ru:[u,""],en:["",""]})}),e.querySelectorAll(".mgcat").forEach(p=>{let u=t[+p.dataset.ci];p.querySelectorAll("[data-su]").forEach(f=>f.onclick=()=>{l();let y=+f.dataset.su;if(y>0)c(u.items,y,y-1);else{let v=+p.dataset.ci;v>0&&t[v-1].items.push(u.items.shift())}i()}),p.querySelectorAll("[data-sd]").forEach(f=>f.onclick=()=>{l();let y=+f.dataset.sd;if(y<u.items.length-1)c(u.items,y,y+1);else{let v=+p.dataset.ci;v<t.length-1&&t[v+1].items.unshift(u.items.pop())}i()}),p.querySelectorAll("[data-sdel]").forEach(f=>f.onclick=()=>{l(),u.items.splice(+f.dataset.sdel,1),i()})}),e.querySelectorAll("[data-f=icon]").forEach(p=>p.onchange=()=>{p.nextElementSibling.outerHTML=Ga(p.value)}),e.querySelector("[data-reset]").onclick=()=>{t=JSON.parse(JSON.stringify(n.cats)),i()},e.querySelector("[data-save]").onclick=async()=>{l();let p=e.querySelector(".mgerr");p.textContent="";let u={};e.querySelectorAll("[data-mv]").forEach(y=>u[y.dataset.mv]=y.value);let f={cats:t.map(y=>({cat:y.cat,ru:y.ru,en:y.en,items:y.items.map(v=>({id:v.id,icon:v.icon,ro:v.ro,ru:v.ru,en:v.en}))})),moves:u};try{let y=await ue("sections",f);Q(a("adm.done.sections")),n.cats=y.cats,t=JSON.parse(JSON.stringify(y.cats)),s.clear(),y.cats.forEach(v=>v.items.forEach(S=>s.set(S.id,S))),i()}catch(y){p.textContent=Ue(y),y.data&&y.data.section&&(i(y.data.section),e.querySelector(".mgerr").textContent=Ue(y))}}}i()}async function Na(e){let n=Me.posts,t=await ue(`posts?page=${n.page}&q=${encodeURIComponent(n.q)}`);e.innerHTML=`<div class="panel mgbox"><div class="sec-h"><h2>${a("adm.recentPosts")}</h2><span class="muted small">${a("adm.total",{n:t.total})}</span></div>
    <input id="apq" type="search" placeholder="${a("adm.postSearch")}" value="${d(n.q)}" aria-label="${a("adm.postSearch")}">
    ${t.posts.length?`<ul class="mgposts">${t.posts.map(r=>`<li><div class="mgph"><a href="${P("forum","t",r.topic,"p"+r.id)}" class="ell"><b>${r.first?"":a("forum.re")+" "}${d(r.title)}</b></a>${r.pinned?" 📌":""}${r.locked?" 🔒":""}</div>
      <div class="small muted">${on(r.bt)} · ${Oe(r.at)}</div><p class="small mgsnip">${d(r.text.replace(/\[\/?[a-z]+(=[^\]]*)?\]/gi,""))}</p>
      <div class="mgpa"><a class="chipbtn" href="${P("forum","t",r.topic,"p"+r.id)}">${a("adm.open")}</a><button type="button" class="chipbtn danger" data-pdel="${r.id}" data-first="${r.first?1:0}">${r.first?a("forum.delTopic"):a("forum.delete")}</button></div></li>`).join("")}</ul>`:`<p class="muted">${a("forum.noPosts")}</p>`}
    ${xn(t.page,t.pages,r=>"/admin/forum/"+r)}</div>`,e.querySelectorAll(".fpager a").forEach(r=>r.onclick=o=>{o.preventDefault(),n.page=+r.getAttribute("href").split("/").pop(),Na(e)});let s;m("#apq").oninput=r=>{clearTimeout(s),s=setTimeout(()=>{n.q=r.target.value.trim(),n.page=1,Na(e).then(()=>{let o=m("#apq");o.focus(),o.setSelectionRange(o.value.length,o.value.length)})},300)},e.querySelectorAll("[data-pdel]").forEach(r=>r.onclick=async()=>{if(r.dataset.sure!=="1"){r.dataset.sure="1",r.textContent=a("forum.sure");return}try{await Ge("delete",{post:+r.dataset.pdel}),Q(a("adm.done.deleted")),Na(e)}catch(o){Q(Gn(o.message))}})}async function pr(e){let n=await ue("chat"),t=Ia.p||{};e.innerHTML=`<section class="panel mgbox"><div class="sec-h"><h2>${a("adm.chatTitle")}</h2><span class="muted small">${a("adm.chatHint")}</span></div>
    ${n.messages.length?`<ul class="mgchat">${n.messages.map(s=>`<li><span class="small muted nowrap">${Oe(s.at)}</span>${on(s.bt)}<span class="mgct">${d(s.text)}</span>
      <span class="mgpa"><button type="button" class="chipbtn danger" data-cdel="${s.id}">${a("forum.delete")}</button>${t.ban?`<button type="button" class="chipbtn" data-cclr="${d(s.bt)}" title="${a("adm.clearHint")}">${a("adm.clearAll")}</button>`:""}<a class="chipbtn" href="/admin/users" data-cmute="${d(s.bt)}">${a("adm.muteBtn")}</a></span></li>`).join("")}</ul>`:`<p class="muted">${a("chat.empty")}</p>`}</section>`,e.querySelectorAll("[data-cdel]").forEach(s=>s.onclick=async()=>{let r=await re("/chat/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:+s.dataset.cdel})}).catch(()=>null);r&&r.ok?(s.closest("li").remove(),Q(a("adm.done.deleted"))):Q(a("adm.err.other"))}),e.querySelectorAll("[data-cclr]").forEach(s=>s.onclick=async()=>{if(s.dataset.sure!=="1"){s.dataset.sure="1",s.textContent=a("adm.sure");return}try{let r=await ue("chat/clear",{battletag:s.dataset.cclr});Q(a("adm.done.cleared",{n:r.deleted})),pr(e)}catch(r){Q(Ue(r))}}),e.querySelectorAll("[data-cmute]").forEach(s=>s.onclick=()=>{Me.users.q=s.dataset.cmute.split("#")[0],Me.users.filter="",Me.users.page=1})}async function xt(e){let n=Me.log,t=await ue(`log?page=${n.page}&q=${encodeURIComponent(n.q)}`);e.innerHTML=`<div class="filters"><label class="sr" for="alq">${a("adm.search")}</label><input id="alq" type="search" placeholder="${a("adm.logSearch")}" value="${d(n.q)}"><span class="muted small">${a("adm.total",{n:t.total})}</span></div>
    <section class="panel">${Fi(t.log)}</section>${xn(t.page,t.pages,r=>"/admin/log/"+r)}`,e.querySelectorAll(".fpager a").forEach(r=>r.onclick=o=>{o.preventDefault(),n.page=+r.getAttribute("href").split("/").pop(),xt(e)});let s;m("#alq").oninput=r=>{clearTimeout(s),s=setTimeout(()=>{n.q=r.target.value.trim(),n.page=1,xt(e).then(()=>{let o=m("#alq");o.focus(),o.setSelectionRange(o.value.length,o.value.length)})},300)}}async function zi(e){if(Me.sub==="new")return e.innerHTML=`<div class="sec-h"><h2>${a("tour.create")}</h2><a href="/admin/tours">${a("adm.toursBack")}</a></div><div id="mgtnew"></div>`,Ur(null,m("#mgtnew"));let n=await Ne("list"),t={running:0,registration:1,upcoming:2,finished:3,cancelled:4},s=n.tournaments.slice().sort((r,o)=>t[r.status]-t[o.status]||(o.startAt||0)-(r.startAt||0));e.innerHTML=`<div class="sec-h"><h2>${a("nav.tournaments")}</h2><a class="btn primary" href="/admin/tours/new">+ ${a("tour.create")}</a></div>
    <p class="muted small">${a("adm.toursHint")}</p>
    <section class="panel">${s.length?`<div class="tablewrap"><table class="mgt"><thead><tr><th>${a("tour.k.title")}</th><th>${a("adm.status")}</th><th class="hide-sm">${a("tour.k.format")}</th><th class="n">${a("tour.k.players")}</th><th class="hide-sm">${a("tour.start")}</th><th></th></tr></thead><tbody>
      ${s.map(r=>`<tr><td><a class="fwho" href="/tournament/${r.id}">${d(r.title)}</a>${r.champion?`<div class="small muted">${a("tour.champion")}: ${z(r.champion)}</div>`:""}</td><td>${jn(r.status)}</td>
        <td class="hide-sm small">${d(Mn(r))}</td><td class="n">${r.count}/${r.size}</td><td class="hide-sm small">${Ke(r.startAt)}</td>
        <td class="mgacts"><a class="chipbtn" href="/tournament/${r.id}/manage">${a("adm.manageT")}</a>${r.status==="running"?`<a class="chipbtn" href="/tournament/${r.id}/bracket">${a("tour.tabs.bracket")}</a>`:""}</td></tr>`).join("")}
    </tbody></table></div>`:`<div class="empty">${a("tour.none")}</div>`}</section>`}async function qi(e){await ir();let n=Pt(kn()),t=["default"];for(let o=n.y;o<=n.y+1;o++)for(let i=1;i<=4;i++)(o>n.y||i>=n.q)&&t.push(la(o,i));for(let o of Object.keys(Ee.data||{}))t.includes(o)||t.push(o);Me.pkey=t.includes(Me.pkey)?Me.pkey:la(n.y,n.q);let s=o=>{if(o==="default")return a("adm.sp.default");let[i,l]=o.split("-Q");return`${a("season.name",{q:l})} · ${i}${o===la(n.y,n.q)?" · "+a("season.now").toLowerCase():""}${Ee.data&&Ee.data[o]?" ✓":""}`},r=()=>{let o=Me.pkey,i=(Ee.data||{})[o],l=i||o!=="default"&&Ee.data&&Ee.data.default||[],[c,g]=o==="default"?[null,null]:o.split("-Q").map(Number);e.innerHTML=`<div class="sec-h"><h2>${a("adm.sp.title")}</h2></div><p class="muted small">${a("adm.sp.hint",{n:cn.MIN_GAMES})}</p>
      <section class="panel mgbox mgsp">
        <label class="tf"><span>${a("adm.sp.for")}</span><select id="spkey">${t.map(y=>`<option value="${y}"${y===o?" selected":""}>${d(s(y))}</option>`).join("")}</select></label>
        ${o!=="default"&&!i?`<p class="muted small">${a("adm.sp.inherits")}</p>`:""}
        ${[1,2,3].map(y=>{let v=l[y-1]||{};return`<div class="sprow"><span class="medal m${y}">${y}</span>
          <label class="tf"><span>${a("adm.sp.text")}</span><input data-tx="${y-1}" maxlength="80" value="${d(v.text||"")}" placeholder="${a("adm.sp.textPh")}"></label>
          <label class="tf"><span>${a("adm.sp.note")}</span><input data-nt="${y-1}" maxlength="160" value="${d(v.note||"")}" placeholder="${a("adm.sp.notePh")}"></label></div>`}).join("")}
        <div class="sppreview"><span class="small muted">${a("adm.sp.preview")}</span><div class="prizes" id="sppv"></div></div>
        <div class="mgsave"><span class="mgerr" role="alert"></span>${o!=="default"&&i?`<button type="button" class="btn ghost2" data-reset>${a("adm.sp.reset")}</button>`:""}<button type="button" class="btn primary" data-save>${a("adm.save")}</button></div>
      </section>`;let h=()=>[0,1,2].map(y=>({text:e.querySelector(`[data-tx="${y}"]`).value.trim(),skin:"",note:e.querySelector(`[data-nt="${y}"]`).value.trim()})),p=()=>{let y=h(),v=Ee.data;Ee.data=Object.assign({},v,{[o]:y}),m("#sppv").innerHTML=[1,2,3].map(S=>`<div class="prize p${S}"><span class="medal m${S}">${S}</span><div class="pbody"><span class="lbl">${a("season.place",{n:S})}</span>${dr(S,o==="default"?null:c,g)}</div></div>`).join(""),Ee.data=v};e.querySelectorAll("input, select").forEach(y=>y.addEventListener(y.tagName==="SELECT"?"change":"input",p)),p(),m("#spkey").onchange=y=>{Me.pkey=y.target.value,r()};let u=e.querySelector(".mgerr");e.querySelector("[data-save]").onclick=async()=>{try{let y=await ue("season-prizes",{key:o,places:h()});Ee.data=y.prizes,Q(a("adm.sp.saved")),r()}catch(y){u.textContent=Ue(y)}};let f=e.querySelector("[data-reset]");f&&(f.onclick=async()=>{try{let y=await ue("season-prizes",{key:o,reset:!0});Ee.data=y.prizes,Q(a("adm.sp.saved")),r()}catch(y){u.textContent=Ue(y)}})};r()}async function Ot(e){if(!e||!Z.user||Ie[Z.user.role]<Ie.admin)return;let n=m("#mgpools");n||(n=document.createElement("section"),n.id="mgpools",n.className="panel mgbox",e.appendChild(n));let t;try{t=await ue("mmr-pools")}catch{n.innerHTML=`<h2>${a("adm.pools.title")}</h2>${de()}`;return}let s=(r,o,i)=>`<div><b>${r}</b><span class="muted small">${a("adm.pools.counts",{m:o,r:i})}</span></div>`;n.innerHTML=`<div class="sec-h"><h2>${a("adm.pools.title")}</h2></div>
    <p class="${t.separated?"mgok":"mgwarn"}">${a(t.separated?"adm.pools.ok":"adm.pools.need")}</p>
    <div class="mgpools">${s(a("pool.ladder"),t.ladder_matches,t.ladder_ranked)}${s(a("pool.w3c"),t.w3c_matches,t.w3c_ranked)}</div>
    <p class="muted small">${a("adm.pools.hint")}</p>
    <div class="mgpools-act"><button type="button" class="btn ${t.separated?"ghost":"primary"}" id="mgpgo">${a("adm.pools.run")}</button></div>`,m("#mgpgo").onclick=()=>{let r=n.querySelector(".mgpools-act");r.innerHTML=`<span>${a("adm.pools.sure")}</span><button type="button" class="btn primary" id="mgpyes">${a("adm.pools.yes")}</button><button type="button" class="btn ghost" id="mgpno">${a("adm.pools.no")}</button>`,m("#mgpno").onclick=()=>Ot(e),m("#mgpyes").onclick=async o=>{o.target.disabled=!0,o.target.textContent=a("adm.pools.running");try{let i=await ue("mmr-pools/rebuild",{confirm:!0});Q(a("adm.pools.done",{n:i.matches})),pe=null,we.lb={};try{sessionStorage.removeItem("lb")}catch{}}catch(i){Q(Ue(i))}Ot(e)}}}let mr=e=>e.action.startsWith("match.")?`<a href="${P("match",e.target)}">${d(e.target)}</a>`:on(e.target),hr=()=>!!(Z.user&&Ie[Z.user.role]>=Ie.admin);function _i(){pe=null,we.lb={};try{sessionStorage.removeItem("lb")}catch{}W.list=null,W.loading=null}async function fr(e,n,t){let s=await ue("matches/"+e,{match_id:n,reason:t||"",confirm:!0});return _i(),s}function br(e,n){return`<div class="anrow">
      <div class="anmain">${n?`<a href="${P("match",e.match_id)}"><b>${d(e.map_name||e.match_id)}</b></a>`:`<b>${a("adm.annul.state")}</b>`}
        <span class="anreason">${d(e.reason||"—")}</span>
        <span class="muted small">${a("adm.annul.by",{who:d(e.actor||a("adm.annul.admin")),when:le(new Date(e.created_at).toISOString())})}</span></div>
      <div class="anact" data-anact="${d(e.match_id)}"><button type="button" class="btn ghost" data-anrestore>${a("adm.annul.restore")}</button></div>
    </div>`}function vr(e,n){e.querySelectorAll("[data-anact]").forEach(t=>{let s=t.querySelector("[data-anrestore]");s&&(s.onclick=()=>{t.innerHTML=`<span class="small">${a("adm.annul.restoreSure")}</span><button type="button" class="btn primary" data-yes>${a("adm.annul.restoreYes")}</button><button type="button" class="btn ghost" data-no>${a("adm.annul.no")}</button>`,t.querySelector("[data-no]").onclick=n,t.querySelector("[data-yes]").onclick=async r=>{r.target.disabled=!0,r.target.textContent=a("adm.annul.restoring");try{await fr("restore",t.dataset.anact),Q(a("adm.annul.restored"))}catch(o){Q(Ue(o))}n()}})})}async function kr(e){let n=m("#mannul");if(!n||!hr()||e.src==="w3c")return;let t;try{t=(await ue("annulments")).matches||[]}catch{return}if(!n.isConnected)return;let s=t.find(o=>o.match_id===e.id),r=()=>kr(e);if(s){n.className="panel anbox on",n.innerHTML=br(s,!1),vr(n,()=>ie.match(e.id));return}if(e.status==="void")return n.className="",n.innerHTML="";n.className="panel anbox",n.innerHTML=`<div class="anrow"><div class="anmain"><b>${a("adm.annul.title")}</b><span class="muted small">${a("adm.annul.hint")}</span></div>
    <div class="anact"><button type="button" class="btn ghost danger" id="ango">${a("adm.annul.btn")}</button></div></div>`,m("#ango").onclick=()=>{n.innerHTML=`<label class="anform"><span class="lbl">${a("adm.annul.reason")}</span>
        <input id="anreason" maxlength="300" placeholder="${d(a("adm.annul.reasonPh"))}"></label>
      <p class="small">${a("adm.annul.sure")}</p>
      <div class="anact"><button type="button" class="btn primary danger" id="anyes">${a("adm.annul.yes")}</button><button type="button" class="btn ghost" id="anno">${a("adm.annul.no")}</button></div>`;let o=m("#anreason");o.focus(),m("#anno").onclick=r,m("#anyes").onclick=async i=>{let l=o.value.trim();if(!l)return o.focus(),Q(a("adm.err.reason_required"));i.target.disabled=!0,i.target.textContent=a("adm.annul.running");try{let c=await fr("annul",e.id,l);Q(a(c.rated?"adm.annul.done":"adm.annul.doneUnrated")),ie.match(e.id)}catch(c){Q(Ue(c)),i.target.disabled=!1,i.target.textContent=a("adm.annul.yes")}}}}async function Rr(e){if(!e||!hr())return;let n=m("#mgannul");n||(n=document.createElement("section"),n.id="mgannul",n.className="panel mgbox",e.appendChild(n));let t;try{t=(await ue("annulments")).matches||[]}catch{n.innerHTML=`<h2>${a("adm.annul.title")}</h2>${de()}`;return}n.innerHTML=`<div class="sec-h"><h2>${a("adm.annul.title")}</h2></div><p class="muted small">${a("adm.annul.hint")}</p>
    ${t.length?`<div class="anlist">${t.map(s=>br(s,!0)).join("")}</div>`:`<div class="empty">${a("adm.annul.empty")}</div>`}`,vr(n,()=>Rr(e))}async function Sr(e){if(!e||!Z.user||Ie[Z.user.role]<Ie.admin)return;let n=m("#mgranked");n||(n=document.createElement("section"),n.id="mgranked",n.className="panel mgbox",e.appendChild(n));let t;try{t=(await ue("ranked-maps")).maps||[]}catch{n.innerHTML=`<h2>${a("adm.ranked.title")}</h2>${de()}`;return}let s=["mmr","legacy","list"],r=i=>`<div class="mgrk-row">
      <input class="mgrk-name" maxlength="100" placeholder="${d(a("adm.ranked.name"))}" aria-label="${d(a("adm.ranked.name"))}" value="${d(i.name)}">
      <input class="mgrk-ver" maxlength="400" placeholder="${d(a("adm.ranked.versions"))}" aria-label="${d(a("adm.ranked.versions"))}" value="${d(i.versions.join(", "))}">
      <select class="mgrk-kind" aria-label="${d(a("adm.ranked.session"))}">${s.map(l=>`<option value="${l}"${l===i.session?" selected":""}>${a("adm.ranked."+l)}</option>`).join("")}</select>
      <button type="button" class="btn ghost mgrk-del" title="${d(a("adm.ranked.remove"))}" aria-label="${d(a("adm.ranked.remove"))}">✕</button></div>`;n.innerHTML=`<div class="sec-h"><h2>${a("adm.ranked.title")}</h2></div>
    <p class="muted small">${a("adm.ranked.hint")}</p>
    <div class="mgrk">${t.map(r).join("")}</div>
    <div class="mgpools-act"><button type="button" class="btn ghost" id="mgrkadd">${a("adm.ranked.add")}</button><button type="button" class="btn primary" id="mgrksave">${a("adm.ranked.save")}</button></div>`;let o=n.querySelector(".mgrk");o.onclick=i=>i.target.closest(".mgrk-del")&&i.target.closest(".mgrk-row").remove(),m("#mgrkadd").onclick=()=>{o.insertAdjacentHTML("beforeend",r({name:"",versions:[],session:"mmr"})),o.lastElementChild.querySelector("input").focus()},m("#mgrksave").onclick=async i=>{let l=[...o.querySelectorAll(".mgrk-row")].map(g=>({name:g.querySelector(".mgrk-name").value.trim(),versions:g.querySelector(".mgrk-ver").value.split(",").map(h=>h.trim()).filter(Boolean),session:g.querySelector(".mgrk-kind").value})),c=l.map(g=>g.name.toLowerCase());if(c.some(g=>!g)||new Set(c).size!==c.length)return Q(a("adm.ranked.bad"));i.target.disabled=!0;try{await ue("ranked-maps",{maps:l}),Q(a("adm.ranked.saved"))}catch(g){Q(Ue(g))}Sr(e)}}async function Ne(e,n){let t=n?.id??new URLSearchParams(e.split("?")[1]||"").get("id"),s="tournament:"+t;n=is(s,n);let r=await re("/tournaments/"+e,n?{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(n)}:{headers:{Accept:"application/json"},cache:"no-store"}),o=null;try{o=await r.json()}catch{}if(!r.ok||!o){let i=new Error(o&&o.error||(r.status===404&&!o?"no_service":"other"));throw i.status=r.status,i}return t!=null&&it(s,o),o}let Nn=e=>{if(fa(e))return fa(e);let n="tour.err."+(e&&e.message);return a(n)!==n?a(n):a("tour.err.other")},ca={filter:""},je=(e,n="")=>`<svg class="tico ${n}" viewBox="0 0 24 24" aria-hidden="true">${{trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5v1.5A3.5 3.5 0 0 0 8 11M16 6h3.5v1.5A3.5 3.5 0 0 1 16 11M12 13v4M8.5 20h7M10 17h4v3h-4z"/>',bracket:'<path d="M3 5h5v4H3zM3 15h5v4H3zM16 10h5v4h-5zM8 7h3v10H8M11 12h5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',table:'<path d="M4 5h16v14H4zM4 10h16M4 15h16M10 5v14"/>',log:'<path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4M12 8v4l3 2"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',play:'<path d="M7 5v14l11-7z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0M19 8v6M16 11h6"/>',flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',hash:'<path d="M9 4 7 20M17 4l-2 16M4 9h16M3 15h16"/>',money:'<path d="M3 7h18v10H3z"/><circle cx="12" cy="12" r="2.5"/><path d="M6 10v4M18 10v4"/>'}[e]||""}</svg>`,jn=e=>`<span class="tpill ts-${e}">${a("tour.st."+e)}</span>`,Ke=e=>e?new Intl.DateTimeFormat(fe(),{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(e)):"—",Yi=e=>e?new Intl.DateTimeFormat(fe(),{day:"numeric",month:"long"}).format(new Date(e)):"",Mn=e=>a("tour.fmt."+(e.format||"se")),yr=e=>{let n=e.lobbySize||4,t=e.format||"se";return t==="swiss"?`${Mn(e)} · ${a("tour.toursN",{n:e.swissRounds})} · ${a("tour.lobbyK",{k:n})}${e.finalTop?" · "+a("tour.finalTopK",{k:n}):""}`:t==="groups"?`${Mn(e)} · ${a("tour.groupsOf",{k:n})} · ${a("tour.gamesN",{n:e.groupGames})} · ${a("tour.qualN",{n:e.groupAdvance})}`:`${Mn(e)} · ${a("tour.lobbyK",{k:n})} · ${a("tour.advN",{n:e.advance})}`},ua=e=>String.fromCharCode(65+e);function Ar(e,n){let t=e.lobbySize,s=e.advance,r=l=>l<=t?1:Math.ceil(l/t),o=(l,c)=>{let g=Array(c).fill(0);for(let h=0;h<l;h++){let p=Math.floor(h/c),u=h%c;g[p%2?c-1-u:u]++}return g},i=(l,c)=>{let g=[];for(let h=0;h<20&&l>0;h++){let p=r(l);if(g.push({stage:p===1?"final":c,lobbies:p}),p===1)break;l=o(l,p).reduce((u,f)=>u+Math.min(s,Math.max(1,f-1)),0)}return g};if(n=Math.max(2,n),e.format==="swiss"){let l=Array.from({length:e.swissRounds},()=>({stage:"swiss",lobbies:r(n)}));return e.finalTop&&n>t&&l.push({stage:"final",lobbies:1}),l}if(e.format==="groups"){let l=r(n),c=Array.from({length:e.groupGames},()=>({stage:"group",lobbies:l}));return l>1&&c.push(...i(o(n,l).reduce((g,h)=>g+Math.min(e.groupAdvance,h),0),"se")),c}return i(n,"se")}let Ft=e=>{let n={};return e.map(t=>(n[t.stage]=(n[t.stage]||0)+1,`${a("tour.stg."+t.stage)}${t.stage==="final"?"":" "+n[t.stage]}${t.lobbies>1?` (${a("tour.lobbiesN",{n:t.lobbies})})`:""}`)).join(" → ")},fn=e=>`<a class="tn" href="${P("player",e)}">${z(e)}</a>`,bn=e=>{let n=0;for(let t of String(e))n=(n*31+t.charCodeAt(0))%360;return`<i class="tdot" style="--h:${n}"></i>`},wr=e=>{if(!e)return"";let n=Xn(e),t=W.list&&W.list.find(s=>n?ba(s,n):s.id===String(e));return t?`<a class="tgame" href="${P("match",t.id)}">${d(t.num==null?e:un(t))}</a>`:`<span class="tgame">${d(e)}</span>`},It=(e,n)=>{let t=`/tournament/${e}/${n}`;He()===t?ie.tournament(String(e),n):be(t)},Ji=(e,n,t)=>n==="final"?a("tour.final"):n==="swiss"?a("tour.tourN",{n:t}):n==="group"?a("tour.groupGame",{n:t}):e.format==="groups"?a("tour.playoffN",{n:t}):a("tour.round",{n:t}),ja=(e,n)=>{let t=e.plan[n]||{},s=e.rounds[n]&&e.rounds[n].stage||t.stage||"se",r=e.rounds[n]&&e.rounds[n].stageN||e.plan.slice(0,n+1).filter(o=>o.stage===s).length;return Ji(e,s,r)};ie.tournaments=async function(){T.innerHTML=`<div class="wrap"><main class="page tours">
    <header class="panel thead"><span class="thead-i">${je("trophy")}</span><div><h1>${a("tour.title")}</h1><p>${a("tour.sub")}</p></div></header>

    <div class="tfilter" role="tablist">${[["","list","all"],["running","play","running"],["registration","user","registration"],["finished","flag","finished"]].map(([t,s,r])=>`<button type="button" role="tab" data-tf="${t}" aria-selected="${ca.filter===t}">${je(s)}${a("tour.f."+r)}</button>`).join("")}</div>
    <div id="tlist">${J()}</div></main></div>`;let e;try{[e]=await Promise.all([Ne("list"),me(!0).catch(()=>null)])}catch(t){m("#tlist").innerHTML=t.message==="no_service"?`<div class="panel empty">${a("tour.noService")}</div>`:de();return}let n=()=>{let t=e.tournaments.filter(s=>!ca.filter||s.status===ca.filter||ca.filter==="registration"&&s.status==="upcoming");m("#tlist").innerHTML=t.length?`<div class="tcards">${t.map(s=>{let r=s.progress.total?Math.round(s.progress.done/s.progress.total*100):0;return`<a class="panel tcard tc-${s.status}" href="/tournament/${s.id}">${jn(s.status)}${s.prizeFund?`<span class="tfund">${je("money")}${d(s.prizeFund)}</span>`:""}
        <h2>${d(s.title)}</h2><p class="muted small">${Mn(s)} · ${a("tour.nPlayers",{n:s.status==="registration"||s.status==="upcoming"?s.size:s.count})} · ${Ke(s.startAt)}</p>
        ${s.status==="finished"&&s.champion?`<b class="tchamp">🏆 ${z(s.champion)}</b>`:s.status==="running"?`<div class="tprog"><span class="track"><i style="width:${r}%"></i></span><span class="small muted">${a("tour.lobbiesPlayed",{a:s.progress.done,b:s.progress.total})}</span></div>`:s.status==="registration"?`<div class="tprog"><span class="track"><i style="width:${Math.round(s.count/s.size*100)}%"></i></span><span class="small"><b>${s.count}/${s.size}</b> ${a("tour.registered")}</span></div>`:`<span class="muted small">${a("tour.st."+s.status)}</span>`}</a>`}).join("")}</div>`:`<div class="panel empty">${a("tour.none")}</div>`};n(),T.querySelectorAll("[data-tf]").forEach(t=>t.onclick=()=>{ca.filter=t.dataset.tf,T.querySelectorAll("[data-tf]").forEach(s=>s.setAttribute("aria-selected",s===t)),n()})};let Mr=["info","bracket","table","log","manage"];ie.tournament=async function(e,n){if(e==="new"){be("/admin/tours/new",!0);return}n=Mr.includes(n)?n:"info",T.innerHTML=`<div class="wrap"><main class="page tours">${J()}</main></div>`;let t;try{[t]=await Promise.all([Ne("get?id="+encodeURIComponent(e)),me(!0).catch(()=>null),De().catch(()=>null)])}catch(i){m("main").innerHTML=`<a class="back" href="/tournaments">← ${a("tour.all")}</a>`+(i.status===404?`<div class="panel empty">${a("tour.notFound")}</div>`:i.message==="no_service"?`<div class="panel empty">${a("tour.noService")}</div>`:de());return}if(_.current!=="tournament")return;document.title=`${t.title} — ${a("tour.title")} — W3Battle`;let s=Mr.filter(i=>i!=="manage"||t.me&&t.me.canManage);s.includes(n)||(n="info");let r=t.status==="registration"||t.status==="upcoming"?t.size:t.count;m("main").innerHTML=`<header class="panel thead">${'<span class="thead-i">'+je("bracket")+"</span>"}<div><h1>${d(t.title)}</h1><p>${yr(t)} · ${a("tour.nPlayers",{n:r})}</p></div>
      <span class="thead-r">${jn(t.status)}<a class="btn ghost2 sm" href="/tournaments">${a("tour.all")}</a></span></header>

    <nav class="tfilter" role="tablist">${s.map(i=>`<a role="tab" href="/tournament/${t.id}/${i}" aria-selected="${i===n}">${je({info:"info",bracket:"bracket",table:"trophy",log:"log",manage:"gear"}[i])}${a("tour.tabs."+i)}</a>`).join("")}</nav>
    <div id="tbody"></div>`;let o=m("#tbody");({info:Qi,bracket:el,table:al,log:tl,manage:sl})[n](t,o)};function Zi(e){let n=e.progress.total?Math.round(e.progress.done/e.progress.total*100):0,t=e.status==="registration"||e.status==="upcoming"?e.count+" / "+e.size:e.count;return`<aside class="panel tticket"><div class="tprog"><span class="track big"><i style="width:${n}%"></i></span><span class="small muted">${a("tour.lobbiesPlayed",{a:e.progress.done,b:e.progress.total})}</span><b class="small">${n}%</b></div>
    ${jn(e.status)}<h2>${d(e.title)}</h2><p class="muted">${Mn(e)} · ${a("tour.nPlayers",{n:e.status==="registration"||e.status==="upcoming"?e.size:e.count})}</p>
    <dl><div><dt>${a("tour.k.format")}</dt><dd>${Mn(e)}</dd></div><div><dt>${a("tour.k.players")}</dt><dd>${t}</dd></div><div><dt>${a("tour.k.games")}</dt><dd>${a("tour.lobbyK",{k:e.lobbySize||4})}</dd></div>
      ${e.format==="swiss"?`<div><dt>${a("tour.k.tours")}</dt><dd>${e.swissRounds}${e.finalTop?" + "+a("tour.final").toLowerCase():""}</dd></div><div><dt>${a("tour.k.points")}</dt><dd>${(e.points||[]).join(" / ")}</dd></div>`:e.format==="groups"?`<div><dt>${a("tour.k.groupGames")}</dt><dd>${e.groupGames}</dd></div><div><dt>${a("tour.k.qual")}</dt><dd>${e.groupAdvance}</dd></div><div><dt>${a("tour.k.points")}</dt><dd>${(e.points||[]).join(" / ")}</dd></div><div><dt>${a("tour.k.advance")}</dt><dd>${a("tour.advN",{n:e.advance})}</dd></div>`:`<div><dt>${a("tour.k.advance")}</dt><dd>${a("tour.advN",{n:e.advance})}</dd></div>`}
      <div><dt>${a("tour.k.rounds")}</dt><dd>${e.totalRounds}</dd></div><div><dt>${a("tour.k.seeding")}</dt><dd>${a("tour.seed."+(e.seeding||"mmr"))}</dd></div><div><dt>${a("tour.k.map")}</dt><dd>${d(e.map||"—")}</dd></div></dl>
    <div class="tstub">${d(e.map||"Survival Chaos")}</div></aside>`}function Qi(e,n){let t=e.me||{},s=h=>e.prizes&&e.prizes[h-1]||"",r="";if(e.status==="finished"&&e.champion){let h=e.standings[0],p=Math.max(1,Math.round(((e.finishedAt||0)-(e.startAt||e.startedAt||0))/864e5));r=`<section class="panel tchampbox"><div class="tcb-main"><span class="eyebrow">${a("tour.champion")} · ${Yi(e.finishedAt)}</span>
        <h2>${bn(h.bt)}${fn(h.bt)}</h2>
        <div class="tcstats"><div><b>${je("trophy")}${h.firsts}/${h.played}</b><span>${a("tour.firsts")}</span></div><div><b>${je("hash")}${h.seed}</b><span>${a("tour.seedL")}</span></div><div><b>${je("clock")}${p} ${a("tour.daysShort")}</b><span>${a("tour.lasted")}</span></div></div>
        ${s(1)?`<span class="tfund big">${je("money")}${d(s(1))}</span>`:""}
        <h3>${a("tour.path")}</h3><ol class="tpath">${e.championPath.map((u,f)=>`<li><span class="tpn">${f+1}</span><div><b>${ja(e,u.round-1)}</b>${u.group!=null?` <span class="muted small">· ${a("tour.groupL",{g:ua(u.group)})}</span>`:""} <span class="muted small">${a("tour.gameN",{n:u.lobby})} · ${a("tour.placeN",{n:u.place})}${u.game?" · ":""}</span>${wr(u.game)}
          <div class="small"><span class="muted">${a("tour.beat")}:</span> ${u.rivals.map(y=>z(y)).join(", ")}</div></div></li>`).join("")}</ol>
        <a class="small" href="/tournament/${e.id}/table">${a("tour.allPlaces",{n:e.standings.length})} →</a>
        <span class="tcup" aria-hidden="true">${je("trophy")}</span></div>
      <div class="tpodium"><span class="eyebrow">${a("tour.prizewinners")}</span>${e.standings.slice(1,4).map(u=>`<div class="tpz pz${u.place}"><span class="tpl">${u.place}</span>${u.place<=3?`<span class="eyebrow">${a("tour.medal."+u.place)}</span>`:""}
        <b>${bn(u.bt)}${fn(u.bt)}</b><span class="small muted">${u.round===e.rounds.length?a("tour.final")+", ":""}${a("tour.placeN",{n:u.place})} · ${a("tour.seedL")} #${u.seed} · ${a("tour.firstsShort")} ${u.firsts}/${u.played}</span>${s(u.place)?`<span class="tfund">${d(s(u.place))}</span>`:""}</div>`).join("")}</div></section>`}else if(e.status==="running"){let h=e.rounds[e.rounds.length-1],p=e.rounds.length-1;r=`<section class="panel tnow"><span class="eyebrow">${a("tour.st.running")} · ${ja(e,p)} · ${a("tour.roundOf",{a:p+1,b:e.totalRounds})}</span>
      <h2>${a("tour.lobbiesLeft",{n:h.lobbies.filter(u=>!u.done).length})}</h2>
      <div class="tlobbymini">${h.lobbies.map(u=>`<div class="tlm${u.done?" done":""}"><b>${u.group!=null?a("tour.groupL",{g:ua(u.group)})+" · ":""}${a("tour.gameN",{n:u.id})}</b>${u.players.map(f=>`<span>${f.place?`<i class="tplc p${f.place}">${f.place}</i>`:""}${z(f.bt)}</span>`).join("")}</div>`).join("")}</div>
      <a class="btn ghost2" href="/tournament/${e.id}/bracket">${a("tour.openBracket")} →</a></section>`}else{let h=(e.startAt||0)-Date.now();r=`<section class="panel tnow"><span class="eyebrow">${e.status==="registration"?a("tour.regOpen"):a("tour.st."+e.status)}</span>
      <h2>${e.startAt?a("tour.startsAt",{d:Ke(e.startAt)}):a("tour.noDate")}</h2>${h>0?`<p class="muted">${a("tour.in",{d:Ea(h)})}</p>`:""}
      <div class="tprog"><span class="track big"><i style="width:${Math.round(e.count/e.size*100)}%"></i></span><span><b>${e.count}/${e.size}</b> ${a("tour.registered")}</span></div>
      <div class="treg">${e.status!=="registration"?"":t.battletag?t.registered?`<span class="pill ok">✓ ${a("tour.youIn")}</span><button class="btn ghost2" type="button" data-leave>${a("tour.leave")}</button>`:e.count>=e.size?`<span class="muted">${a("tour.full")}</span>`:`<button class="btn primary" type="button" data-join>${a("tour.join")}</button>`:`${aa()}<span class="muted small">${a("tour.loginToJoin")}</span>`}<span class="terr" role="alert"></span></div>
      ${e.players.length?`<h3>${a("tour.participants")}</h3><div class="tchips">${e.players.map(p=>`<a class="tchip" href="${P("player",p.bt)}">${bn(p.bt)}${z(p.bt)}${Fe(p.bt)}</a>`).join("")}</div>`:""}</section>`}let o=(e.prizes||[]).map((h,p)=>[p+1,h]).filter(([,h])=>h);n.innerHTML=`<div class="tinfo">${Zi(e)}<div class="tright">${r}
    <div class="tgrid2">
      <section class="panel tbox"><h3>${a("tour.dates")}</h3><p><b>${a("tour.start")}:</b> ${Ke(e.startAt)}</p><p class="muted small">${a("tour.created",{d:Ke(e.createdAt)})}${e.startedAt?" · "+a("tour.startedAt",{d:Ke(e.startedAt)}):""}</p>
        ${e.finishedAt?`<p><b>${a("tour.end")}:</b> ${Ke(e.finishedAt)}</p>`:""}</section>
      <section class="panel tbox"><h3>${a("tour.organizer")}</h3><div class="torg"><span class="tava">${d(Zn(String(e.organizer||"?").split("#")[0]))}</span>${e.organizer?fn(e.organizer):"—"}</div></section>
      <section class="panel tbox"><h3>${a("tour.prizeFund")}${e.prizeFund?` <span class="tfund">${je("money")}${d(e.prizeFund)}</span>`:""}</h3>${o.length?`<ul class="tprizes">${o.map(([h,p])=>`<li><span>${a("tour.placeN",{n:h})}</span><b>${d(p)}</b></li>`).join("")}</ul>`:`<p class="muted">${a("tour.noPrizes")}</p>`}</section>
      <section class="panel tbox"><h3>${a("tour.sponsors")}</h3>${e.sponsors&&e.sponsors.length?`<div class="tchips">${e.sponsors.map(h=>`<span class="tchip">${z(h)}</span>`).join("")}</div>`:'<p class="muted">—</p>'}</section>
    </div>
    ${e.desc?`<section class="panel tbox"><h3>${a("tour.about")}</h3><div class="post-body">${Wa(e.desc)}</div></section>`:""}
    ${e.rules?`<section class="panel tbox"><h3>${a("tour.rules")}</h3><div class="post-body">${Wa(e.rules)}</div></section>`:""}
  </div></div>`;let i=n.querySelector(".terr"),l=async h=>{try{await Ne(h,{id:e.id}),It(e.id,"info")}catch(p){i&&(i.textContent=Nn(p))}},c=n.querySelector("[data-join]");c&&(c.onclick=()=>l("register"));let g=n.querySelector("[data-leave]");g&&(g.onclick=()=>l("unregister"))}function Xi(e){return!e.groups||!e.groups.length?"":`<section class="tgroups">${e.groups.map(n=>`<div class="panel tgrp"><h3>${a("tour.groupL",{g:ua(n.group)})}<span class="muted small">${a("tour.gamesPlayed",{a:n.played,b:n.total})}</span></h3>
    <table class="mgt"><thead><tr><th>#</th><th>${a("tour.player")}</th><th class="n">${a("tour.pts")}</th><th class="n">${a("tour.firstsShort")}</th></tr></thead><tbody>${n.rows.map(t=>`<tr class="${t.qualified?"q":""}"><td>${t.rank}</td><td>${bn(t.bt)}${fn(t.bt)}</td><td class="n"><b>${t.points}</b></td><td class="n">${t.firsts}/${t.played}</td></tr>`).join("")}</tbody></table></div>`).join("")}</section>`}function el(e,n){if(!e.rounds.length){n.innerHTML=`<div class="panel empty">${a("tour.noBracket2",{p:Ft(e.plan)})}</div>`;return}let t=e.me&&e.me.canManage&&e.status==="running",s=[];for(let o=0;o<e.totalRounds;o++){let i=e.rounds[o],l=e.plan[o]||{lobbies:1,players:4},c=ja(e,o),g=t&&i&&(o===e.rounds.length-1||o===e.rounds.length-2&&!e.rounds[o+1].lobbies.some(h=>h.done));s.push(`<section class="tcol"><h3>${c}<span class="muted small">${i?a("tour.lobbiesN",{n:i.lobbies.length}):a("tour.waiting")}</span></h3>
      ${i?i.lobbies.map(h=>`<article class="tlob${h.done?" done":""}${h.bye?" bye":""}" data-lob="${h.id}"><header><b>${h.group!=null?a("tour.groupL",{g:ua(h.group)})+" · ":""}${a("tour.gameN",{n:h.id})}</b>${wr(h.game)}${h.bye?`<span class="muted small">${a("tour.bye")}</span>`:h.done?'<span class="tok">✓</span>':`<span class="muted small">${a("tour.pending")}</span>`}</header>
        <ol>${h.players.slice().sort((p,u)=>(p.place||9)-(u.place||9)||p.seed-u.seed).map(p=>`<li class="${p.advances||h.bye?"mgv":""}${p.place===1&&!h.bye?" win":""}">${p.place&&!h.bye?`<i class="tplc p${p.place}">${p.place}</i>`:'<i class="tplc">·</i>'}${bn(p.bt)}${fn(p.bt)}${p.pts!=null?`<span class="tpts">+${p.pts}</span>`:""}<span class="tsd">#${p.seed}</span></li>`).join("")}</ol>
        ${g&&!h.bye?`<button type="button" class="linkbtn" data-res="${h.id}">${h.done?a("tour.editResult"):a("tour.enterResult")}</button>`:""}</article>`).join(""):Array.from({length:l.lobbies},()=>`<article class="tlob ghost"><header><b>${a("tour.tbd")}</b></header><ol>${Array.from({length:Math.min(e.lobbySize||4,Math.max(1,Math.ceil((l.players||4)/l.lobbies)))},()=>'<li><i class="tplc">·</i><span class="muted">—</span></li>').join("")}</ol></article>`).join("")}</section>`)}let r=e.format==="swiss"?a("tour.hintSwiss",{p:(e.points||[]).join("/")}):e.format==="groups"?a("tour.hintGroups",{q:e.groupAdvance,n:e.advance}):a("tour.bracketHint",{n:e.advance});n.innerHTML=`<p class="muted small">${r}</p>${Xi(e)}<div class="tbracket">${s.join("")}</div>`,n.querySelectorAll("[data-res]").forEach(o=>o.onclick=()=>nl(e,+o.dataset.res,o.closest(".tlob")))}function nl(e,n,t){let s=e.rounds.flatMap(g=>g.lobbies).find(g=>g.id===n);if(!s||t.querySelector(".tresf"))return;let r=s.players.length,o=document.createElement("div");o.className="tresf",o.innerHTML=`<p class="small muted">${a("tour.resHint")}</p>${s.players.map((g,h)=>`<label class="tresr"><span>${z(g.bt)}</span><select data-p="${d(g.bt)}">${Array.from({length:r},(p,u)=>`<option value="${u+1}"${(g.place||h+1)===u+1?" selected":""}>${u+1}</option>`).join("")}</select></label>`).join("")}
    <label class="tresr"><span>${a("tour.gameNum")}</span><input data-g value="${d(s.game||"")}" placeholder="#293" maxlength="40"></label>
    <div class="tresa"><span class="terr" role="alert"></span>${s.done?`<button type="button" class="linkbtn danger" data-clear>${a("tour.clearResult")}</button>`:""}<button type="button" class="btn ghost2 sm" data-cancel>${a("forum.cancel")}</button><button type="button" class="btn primary sm" data-save>${a("adm.save")}</button></div>`,t.appendChild(o);let i=o.querySelector(".terr");o.querySelector("[data-cancel]").onclick=()=>o.remove();let l=async g=>{try{await Ne("result",Object.assign({id:e.id,lobby:s.id},g)),It(e.id,"bracket")}catch(h){i.textContent=Nn(h)}};o.querySelector("[data-save]").onclick=()=>{let g={};if(o.querySelectorAll("[data-p]").forEach(h=>g[h.dataset.p]=+h.value),new Set(Object.values(g)).size!==r){i.textContent=a("tour.err.bad_places");return}l({places:g,game:o.querySelector("[data-g]").value})};let c=o.querySelector("[data-clear]");c&&(c.onclick=()=>l({clear:!0}))}function al(e,n){if(!e.standings.length){n.innerHTML=`<div class="panel">${e.players.length?`<div class="tablewrap"><table class="mgt"><thead><tr><th>#</th><th>${a("tour.player")}</th><th>${a("tour.regAt")}</th></tr></thead><tbody>${e.players.map((r,o)=>`<tr><td>${o+1}</td><td>${bn(r.bt)}${fn(r.bt)} ${Fe(r.bt)}</td><td class="small muted">${Ke(r.at)}</td></tr>`).join("")}</tbody></table></div>`:`<div class="empty">${a("tour.noPlayers")}</div>`}</div>`;return}let t=r=>e.prizes&&e.prizes[r-1]||"",s=e.status==="finished";n.innerHTML=`<section class="panel"><div class="tablewrap"><table class="mgt tstand"><thead><tr><th>${a("tour.place")}</th><th>${a("tour.player")}</th><th class="n">${a("tour.seedL")}</th><th>${a("tour.reached")}</th>${e.format!=="se"?`<th class="n">${a("tour.pts")}</th>`:""}<th class="n">${a("tour.firstsShort")}</th><th class="hide-sm">${a("tour.prize")}</th></tr></thead><tbody>
    ${e.standings.map(r=>`<tr class="${s&&r.place<=3?"pz"+r.place:""}"><td>${s?r.place<=3?`<span class="medal m${r.place}">${r.place}</span>`:r.place:r.alive?'<span class="muted">—</span>':r.place}</td>
      <td>${bn(r.bt)}${fn(r.bt)} ${Fe(r.bt)}</td><td class="n">#${r.seed}</td>
      <td>${r.alive?`<span class="tpill ts-running">${a("tour.playing")}</span> `:""}${r.round?ja(e,r.round-1):r.stage==="group"?a("tour.groupL",{g:ua(r.group)})+(r.groupRank?` · ${a("tour.placeN",{n:r.groupRank})}`:""):a("tour.stg.swiss")}${r.lobbyPlace&&r.round?` <span class="muted small">· ${a("tour.placeInLobby",{n:r.lobbyPlace})}</span>`:""}</td>${e.format!=="se"?`<td class="n"><b>${r.points}</b></td>`:""}
      <td class="n">${r.firsts}/${r.played}</td><td class="hide-sm">${s&&t(r.place)?`<b class="tfund">${d(t(r.place))}</b>`:""}</td></tr>`).join("")}
  </tbody></table></div></section>${s?"":`<p class="muted small">${a("tour.tableNote")}</p>`}`}function tl(e,n){let t={create:"✚",edit:"✎",join:"＋",leave:"－",add:"＋",remove:"－",open:"🔓",close:"🔒",start:"▶",unstart:"↶",result:"✓",clear:"↺",finish:"🏆",cancel:"✕",reopen:"↻"};n.innerHTML=`<section class="panel tbox">${e.log.length?`<ul class="tlog">${e.log.map(s=>`<li><span class="tli">${t[s.type]||"•"}</span><div><b>${a("tour.ev."+s.type)}</b>${s.by?` <span class="muted">· ${z(s.by)}</span>`:""}${s.text?`<div class="small">${s.type==="finish"?d(a("tour.champion"))+": "+z(s.text):s.type==="add"||s.type==="remove"?z(s.text):d(s.type==="start"?a("tour.nPlayers",{n:s.text}):s.text)}</div>`:""}</div><span class="small muted nowrap">${Ke(s.at)}</span></li>`).join("")}</ul>`:`<p class="muted">${a("adm.logEmpty")}</p>`}</section>`}function sl(e,n){Ur(e,n)}async function Ur(e,n){if(!n&&(T.innerHTML=`<div class="wrap"><main class="page tours"><a class="back" href="/tournaments">← ${a("tour.all")}</a><header><h1>${a("tour.create")}</h1></header><div id="tbody"></div></main></div>`,n=m("#tbody"),!On())){n.innerHTML=`<div class="panel empty">${a("tour.err.forbidden")}</div>`;return}let t=e||{title:"",size:16,advance:1,format:"se",lobbySize:4,points:[3,2,1,0],swissRounds:3,finalTop:!0,groupGames:2,groupAdvance:2,seeding:"mmr",map:"Survival Chaos Reborn 1.59a",prizes:[],sponsors:[],prizeFund:"",desc:"",rules:"",startAt:null,organizer:""},s=e&&!["upcoming","registration"].includes(e.status),r=p=>{if(!p)return"";let u=new Date(p),f=y=>String(y).padStart(2,"0");return`${u.getFullYear()}-${f(u.getMonth()+1)}-${f(u.getDate())}T${f(u.getHours())}:${f(u.getMinutes())}`},o=e?e.status:null,i=(p,u,f="ghost2")=>`<button type="button" class="btn ${f} sm" data-ta="${p}">${u}</button>`;n.innerHTML=`${e?`<section class="panel tbox tctl"><h3>${a("tour.state")}: ${jn(o)}</h3><div class="tctlb">
      ${o==="upcoming"||o==="cancelled"?i("open",a("tour.a.open")):""}${o==="registration"?i("close",a("tour.a.close")):""}
      ${o==="upcoming"||o==="registration"?i("start",a("tour.a.start",{n:e.players.length}),"primary"):""}
      ${o==="running"&&!e.rounds.some(p=>p.lobbies.some(u=>u.done))?i("unstart",a("tour.a.unstart")):""}
      ${o==="finished"?i("reopen",a("tour.a.reopen")):""}${o!=="finished"&&o!=="cancelled"?i("cancel",a("tour.a.cancel")):""}
      ${e.me&&e.me.canDelete?`<button type="button" class="btn ghost2 sm danger" data-ta="delete">${a("tour.a.delete")}</button>`:""}</div>
      <p class="terr" role="alert" id="tcerr"></p></section>`:""}
    <form class="panel tbox tform" id="tform"><h3>${a(e?"tour.settings":"tour.newT")}</h3>
      <label class="tf wide"><span>${a("tour.k.title")}</span><input name="title" maxlength="80" required value="${d(t.title)}" placeholder="Tournament November #1"></label>
      <label class="tf"><span>${a("tour.start")}</span><input name="startAt" type="datetime-local" value="${r(t.startAt)}"></label>
      <fieldset class="tfmt wide"${s?" disabled":""}><legend>${a("tour.k.format")}</legend>${["se","swiss","groups"].map(p=>`<label class="tfo"><input type="radio" name="format" value="${p}"${(t.format||"se")===p?" checked":""}><b>${a("tour.fmt."+p)}</b><span class="small muted">${a("tour.fmtDesc."+p)}</span></label>`).join("")}</fieldset>
      <label class="tf"><span>${a("tour.k.size")}</span><input name="size" type="number" min="2" max="128" step="1" value="${t.size||16}" ${s?"disabled":""}></label>
      <label class="tf"><span>${a("tour.k.lobbySize")}</span><select name="lobbySize" ${s?"disabled":""}>${[2,3,4].map(p=>`<option value="${p}"${(t.lobbySize||4)===p?" selected":""}>${a("tour.lobbyK",{k:p})}</option>`).join("")}</select></label>
      <label class="tf" data-for="se groups"><span>${a("tour.k.advance")}</span><select name="advance" ${s?"disabled":""} data-adv></select></label>
      <label class="tf" data-for="swiss"><span>${a("tour.k.tours")}</span><input name="swissRounds" type="number" min="1" max="12" value="${t.swissRounds||3}" ${s?"disabled":""}></label>
      <label class="tf tchk" data-for="swiss"><input name="finalTop" type="checkbox"${t.finalTop!==!1?" checked":""} ${s?"disabled":""}><span>${a("tour.k.finalTop")}</span></label>
      <label class="tf" data-for="groups"><span>${a("tour.k.groupGames")}</span><input name="groupGames" type="number" min="1" max="6" value="${t.groupGames||2}" ${s?"disabled":""}></label>
      <label class="tf" data-for="groups"><span>${a("tour.k.qual")}</span><select name="groupAdvance" ${s?"disabled":""} data-qual></select></label>
      <div class="tf wide" data-for="swiss groups"><span>${a("tour.k.pointsFull")}</span><div class="tpinputs" data-pts></div></div>
      <p class="tplanbox wide" id="tplan"></p>
      <label class="tf"><span>${a("tour.k.seeding")}</span><select name="seeding" ${s?"disabled":""}>${["mmr","random","order"].map(p=>`<option value="${p}"${t.seeding===p?" selected":""}>${a("tour.seed."+p)}</option>`).join("")}</select></label>
      <label class="tf"><span>${a("tour.k.map")}</span><input name="map" maxlength="60" value="${d(t.map||"")}"></label>
      <label class="tf"><span>${a("tour.organizer")}</span><input name="organizer" maxlength="32" value="${d(t.organizer||"")}" placeholder="Name#1234" list="tregs"></label>
      <label class="tf"><span>${a("tour.prizeFund")}</span><input name="prizeFund" maxlength="60" value="${d(t.prizeFund||"")}" placeholder="5000 ₽"></label>
      ${[1,2,3,4].map(p=>`<label class="tf"><span>${a("tour.prizeN",{n:p})}</span><input name="prize${p}" maxlength="80" value="${d((t.prizes||[])[p-1]||"")}"></label>`).join("")}
      <label class="tf wide"><span>${a("tour.sponsors")}</span><input name="sponsors" maxlength="300" value="${d((t.sponsors||[]).join(", "))}" placeholder="${a("tour.sponsorsPh")}"></label>
      <label class="tf wide"><span>${a("tour.about")}</span><textarea name="desc" rows="4" maxlength="3000">${d(t.desc||"")}</textarea></label>
      <label class="tf wide"><span>${a("tour.rules")}</span><textarea name="rules" rows="4" maxlength="3000">${d(t.rules||"")}</textarea></label>
      ${s?`<p class="muted small wide">${a("tour.lockedNote")}</p>`:""}
      <div class="tresa wide"><span class="terr" role="alert"></span><button class="btn primary" type="submit">${a(e?"adm.save":"tour.create")}</button></div></form>
    ${e&&(o==="upcoming"||o==="registration")?`<section class="panel tbox"><h3>${a("tour.participants")} · ${e.count}/${e.size}</h3>
      <form class="mgrow" id="tadd"><input id="tbt" list="tregs" placeholder="${a("adm.btPh")}" autocomplete="off"><button class="btn ghost2" type="submit">${a("tour.addPlayer")}</button></form><p class="terr" id="taerr" role="alert"></p>
      <ul class="tplist">${e.players.map(p=>`<li>${bn(p.bt)}${fn(p.bt)}${Fe(p.bt)}<span class="muted small">${Ke(p.at)}</span><button type="button" class="linkbtn danger" data-rmp="${d(p.bt)}">${a("adm.remove")}</button></li>`).join("")}</ul></section>`:""}
    <datalist id="tregs">${[...Tn.values()].map(p=>`<option value="${d(p.bt)}">`).join("")}</datalist>`;let l=p=>{be(`/tournament/${p}/manage`),e&&+p===e.id&&ie.tournament(String(p),"manage")},c=m("#tform"),g=()=>{let p=(c.querySelector("[name=format]:checked")||{}).value||"se",u=+c.elements.lobbySize.value;c.querySelectorAll("[data-for]").forEach(A=>A.hidden=!A.dataset.for.split(" ").includes(p));let f=(A,B)=>{let M=+A.value||B;A.innerHTML=Array.from({length:u-1},(U,O)=>`<option value="${O+1}"${Math.min(M,u-1)===O+1?" selected":""}>${a("tour.advN",{n:O+1})}</option>`).join("")};f(c.querySelector("[data-adv]"),t.advance||1),f(c.querySelector("[data-qual]"),t.groupAdvance||2);let y=c.querySelector("[data-pts]"),v=[...y.querySelectorAll("input")].map(A=>+A.value);if(v.length!==u){let A=(v.length?null:t.points&&t.points.length===u?t.points:{2:[1,0],3:[2,1,0],4:[3,2,1,0]}[u])||{2:[1,0],3:[2,1,0],4:[3,2,1,0]}[u];y.innerHTML=A.map((B,M)=>`<label><span class="small muted">${a("tour.placeN",{n:M+1})}</span><input type="number" min="0" max="100" value="${B}" ${s?"disabled":""}></label>`).join("")}let S=Math.max(2,Math.min(128,+c.elements.size.value||2)),R=e&&e.count?e.count:S,b={format:p,lobbySize:u,advance:+c.elements.advance.value||1,swissRounds:+c.elements.swissRounds.value||3,finalTop:c.elements.finalTop.checked,groupGames:+c.elements.groupGames.value||2,groupAdvance:+c.elements.groupAdvance.value||1},k=Ar(b,S);m("#tplan").innerHTML=`<b>${a("tour.planFor",{n:S})}:</b> ${Ft(k)} <span class="muted">· ${a("tour.lobbiesTotal",{n:k.reduce((A,B)=>A+B.lobbies,0)})}</span>${e&&e.count&&e.count!==S?`<br><span class="muted small">${a("tour.planNow",{n:e.count,p:Ft(Ar(b,e.count))})}</span>`:""}`};c.addEventListener("input",g),c.addEventListener("change",g),g(),m("#tform").onsubmit=async p=>{p.preventDefault();let u=p.target,f=u.querySelector(".terr");f.textContent="";let y=S=>u.elements[S]?u.elements[S].value:"",v={title:y("title"),startAt:y("startAt")?new Date(y("startAt")).getTime():0,size:+y("size"),advance:+y("advance"),format:(u.querySelector("[name=format]:checked")||{}).value||"se",lobbySize:+y("lobbySize"),swissRounds:+y("swissRounds"),finalTop:!!(u.elements.finalTop&&u.elements.finalTop.checked),groupGames:+y("groupGames"),groupAdvance:+y("groupAdvance"),points:[...u.querySelectorAll("[data-pts] input")].map(S=>+S.value||0),seeding:y("seeding"),map:y("map"),organizer:y("organizer").trim(),prizeFund:y("prizeFund"),prizes:[1,2,3,4].map(S=>y("prize"+S)),sponsors:y("sponsors").split(",").map(S=>S.trim()).filter(Boolean),desc:y("desc"),rules:y("rules")};if(v.title.trim().length<3){f.textContent=a("tour.err.short_title");return}try{let S=await Ne("save",Object.assign({fields:v},e?{id:e.id}:{}));Q(a("tour.saved")),l(S.id)}catch(S){f.textContent=Nn(S)}},n.querySelectorAll("[data-ta]").forEach(p=>p.onclick=async()=>{let u=p.dataset.ta;if(["start","cancel","delete","unstart","reopen"].includes(u)&&p.dataset.sure!=="1"){p.dataset.sure="1",p.textContent=a("adm.sure")+" "+p.textContent;return}try{let f=await Ne("action",{id:e.id,action:u});Q(a("tour.saved")),f.deleted?be("/tournaments"):It(e.id,u==="start"?"bracket":"manage")}catch(f){m("#tcerr").textContent=Nn(f)}});let h=m("#tadd");h&&(h.onsubmit=async p=>{p.preventDefault();let u=m("#tbt").value.trim();try{await Ne("action",{id:e.id,action:"add",battletag:u}),ie.tournament(String(e.id),"manage")}catch(f){m("#taerr").textContent=Nn(f)}}),n.querySelectorAll("[data-rmp]").forEach(p=>p.onclick=async()=>{try{await Ne("action",{id:e.id,action:"remove",battletag:p.dataset.rmp}),ie.tournament(String(e.id),"manage")}catch(u){m("#taerr").textContent=Nn(u)}})}let ne={on:!1},$r=["red","white","map"];(function(){try{let e=new URLSearchParams(location.search).get("design");(e==="new"||e==="old")&&C.set("design",e)}catch{}ne.on=C.get("design")!=="old",ne.skin=$r.includes(C.get("skin"))?C.get("skin"):"red",document.documentElement.classList.toggle("d2",ne.on),Nt()})();function Nt(){let e=document.documentElement;["red","white"].forEach(n=>e.classList.toggle(n,ne.on&&ne.skin===n)),ne.on?e.setAttribute("data-theme",ne.skin==="white"?"light":"dark"):Le()}let Ka=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function rl(e){C.set("design",e?"new":"old"),ne.on=e;let n=()=>{document.documentElement.classList.toggle("d2",e),Nt(),Ln(),_()};document.startViewTransition&&!Ka()?document.startViewTransition(n):n()}function ol(e){C.set("skin",e),ne.skin=e;let n=()=>{Nt(),Ln(),_()};document.startViewTransition&&!Ka()?document.startViewTransition(n):n()}let jt={home:'<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',ladder:'<path d="M5 20V10M12 20V4M19 20v-7"/>',tournaments:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1.5A3.5 3.5 0 0 0 8 11M16 6h3v1.5A3.5 3.5 0 0 1 16 11M12 13v4M8.5 20h7"/>',matches:'<path d="M4 5h16v14H4zM4 9h16M9 13h6"/>',races:'<path d="M12 3 4 7v6c0 4 3.5 7 8 8 4.5-1 8-4 8-8V7z"/>',stats:'<path d="M4 19h16M7 16v-5M12 16V6M17 16v-8"/>',labstats:'<path d="M4 19h16M7 16v-5M12 16V6M17 16v-8"/><circle cx="18" cy="5" r="2"/>',lab:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M7.5 14h9"/>',guide:'<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM17 7h2v13"/>',forum:'<path d="M4 5h12v9H8l-4 3zM20 9v10l-3-2h-6"/>',discord:'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4h0A2.5 2.5 0 0 1 4 13.5z"/><circle cx="8.5" cy="10" r="1"/><circle cx="12" cy="10" r="1"/><circle cx="15.5" cy="10" r="1"/>'},Kt="https://discord.gg/y9JuVjhJZA",il=[["play",["home","ladder","tournaments","matches"]],["know",["races","stats","lab","labstats","guide"]],["community",["discord","patreon","boosty","paypal"]]],zt={patreon:["Patreon","https://www.patreon.com/c/SurvivalChaosReborn"],boosty:["Boosty","https://boosty.to/thepuppetmaster"],paypal:["PayPal","https://www.paypal.com/donate/?business=lyapareyko%40gmail.com&currency_code=USD"]},ll=["races","stats"],Lr=e=>!ll.includes(e)||Z.user&&(Ie[Z.user.role]||0)>=2;function dl(e){e=e.filter(Lr);let n=t=>zt[t]?`<a href="${zt[t][1]}" class="ndiscord" target="_blank" rel="noopener">${ne.on?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>':""}<span>${zt[t][0]}</span><i class="next" aria-hidden="true">↗</i></a>`:t==="discord"?`<a href="${Kt}" class="ndiscord" target="_blank" rel="noopener">${ne.on?`<svg viewBox="0 0 24 24" aria-hidden="true">${jt.discord}</svg>`:""}<span>${a("nav.discord")}</span><i class="next" aria-hidden="true">↗</i></a>`:`<a href="/${{home:"",labstats:"lab/stats"}[t]??t}" data-k="${t}">${ne.on?`<svg viewBox="0 0 24 24" aria-hidden="true">${jt[t]||""}</svg>`:""}<span>${a("nav."+t)}</span></a>`;return ne.on?il.map(([t,s])=>`<div class="ngroup"><span class="nglabel">${a("d2.ng."+t)}</span>${s.filter(Lr).map(n).join("")}</div>`).join(""):e.map(n).join("")}function cl(){let e=m("#lang");!e||!ne.on||(e.innerHTML=`<span class="lseg"><b class="${L==="ru"?"on":""}">Русский</b><b class="${L==="en"?"on":""}">English</b></span>`)}function ul(){let e=document.querySelector(".top .tools");if(!e)return;let n=m("#design");n||(n=document.createElement("button"),n.id="design",n.type="button",n.onclick=()=>rl(!ne.on)),ne.on?(n.className="chipbtn designbtn",e.insertBefore(n,m("#lang"))):(n.className="designfab",document.body.appendChild(n)),n.innerHTML=ne.on?`<span class="db-l">${a("d2.back")}</span><span class="db-s">${a("d2.backShort")}</span>`:`<span class="spark" aria-hidden="true">✦</span><span>${a("d2.try")}</span>`,n.title=ne.on?a("d2.backHint"):a("d2.tryHint");let t=m("#skin");ne.on?(t||(t=document.createElement("div"),t.id="skin",t.className="chipbtn skinseg",t.setAttribute("role","radiogroup"),t.onclick=r=>{let o=r.target.closest("[data-skin]");o&&o.dataset.skin!==ne.skin&&ol(o.dataset.skin)}),e.insertBefore(t,n),t.setAttribute("aria-label",a("d2.skin")),t.title=a("d2.skinHint"),t.innerHTML=$r.map(r=>`<button type="button" role="radio" data-skin="${r}" aria-checked="${ne.skin===r}"${ne.skin===r?' class="on"':""}><i class="skdot sk-${r}" aria-hidden="true"></i>${a("d2.skins."+r)}</button>`).join("")):t&&t.remove();let s=m("#d2search");ne.on?(s||(s=document.createElement("button"),s.id="d2search",s.type="button",s.className="d2search",document.querySelector(".top .wrap").insertBefore(s,m("#nav")),s.onclick=()=>qa()),s.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg><span>${a("d2.search")}</span><kbd>Ctrl K</kbd>`):s&&s.remove()}function gl(){let e=a("d2.heroTitle"),n=/^(\S+)\s+(.*?)(born)$/i.exec(e);return n?`${d(n[1])}<br><span class="nw">${d(n[2])}<span class="d2born">${d(n[3])}<img class="d2dragon" src="/assets/site-v1/art-3499bc6283c59a9b/img/dragon.webp" alt="" width="520" height="421" decoding="async"></span></span>`:d(e)}function pl(){return`<section class="hero d2hero">
      <div class="wrap">
        <div class="d2intro">
          <h1 class="d2title">${gl()}</h1>
          <p class="lead">${a("d2.heroLead")}</p>
          <div class="cta"><a class="btn primary" href="/ladder">${a("d2.ctaLadder")}</a><a class="btn ghost" href="/tournaments">${a("nav.tournaments")}</a><button type="button" class="btn ghost" data-pal>${a("d2.findPlayer")}</button></div>
          <div class="facts" id="facts"><div><b>—</b><span>${a("hero.f.players")}</span></div><div><b>—</b><span>${a("hero.f.today")}</span></div><div><b>—</b><span>${a("hero.f.avg")}</span></div></div>
        </div>
        <div class="d2hero-stats">
          <article class="panel d2card" id="d2season"><h2>${a("d2.season")}</h2>${J()}</article>
          <section class="d2hero-races"><div class="sec-h"><h2>${a("home.meta")}</h2><a href="/stats">${a("nav.stats")}</a></div><div class="panel" id="h-meta">${J()}</div><p class="muted small">${a("home.metaNote",{n:3})}</p></section>
        </div>
      </div>
    </section>
    <div class="wrap"><main class="page d2home">
      ${ea()}
      <div id="h-me"></div>
      <section class="d2news" id="d2news" hidden></section>
      <div class="d2row3 d2home-community">
        <article class="panel d2card" id="d2tour"><h2>${a("nav.tournaments")}</h2>${J()}</article>
        <article class="panel d2card d2discord" id="d2discord">${hl()}</article>
      </div>
      <div class="d2chat">${Ps()}</div>
      <div class="grid2">
        <section><div class="sec-h"><h2>${a("d2.leaders")}</h2><a href="/ladder">${a("home.all")}</a></div>${mn()}<div class="panel tablewrap" id="h-top">${J()}</div></section>
        <div class="d2side">
          <section><div class="sec-h"><h2>${a("str.title")}</h2><a href="https://www.twitch.tv/directory/category/warcraft-iii" target="_blank" rel="noopener">${a("str.all")}</a></div><div class="panel strpanel" id="h-streams">${J()}</div></section>
        </div>
      </div>
      <section><div class="sec-h"><h2>${a("d2.recent")}</h2><span class="seg" id="hrt"></span><a href="/matches">${a("home.allm")}</a></div>${mn()}<div class="matches c2" id="h-recent">${J()}</div></section>
    </main></div>`}async function ml(){T.querySelectorAll("[data-pal]").forEach(n=>n.onclick=()=>qa()),Za(m("#h-streams")).catch(()=>{let n=m("#h-streams");n&&(n.innerHTML=de())});let e=[];try{e=(await me(!0)).filter(ya),await De().catch(()=>null),await pn().catch(()=>null)}catch{}_.current!=="home"||!ne.on||((async()=>{let n=m("#d2season");if(n)try{let t=Pt(kn()),{to:s}=Bt(t.y,t.q),r=await sr(t.y,t.q),{q:o}=or(r.players);if(!n.isConnected)return;n.innerHTML=`<h2>${a("season.name",{q:t.q})} · ${t.y}</h2>${mn()}<p class="muted small">${Ea(s-kn())}</p>
        ${o.length?`<ol class="d2top">${o.slice(0,5).map(i=>`<li><span class="d2r r${i.rank}">${i.rank}</span><a href="${P("player",i.tag)}">${z(i.tag)}</a>${Fe(i.tag)}<b class="num">${Math.round(i.pts)}</b></li>`).join("")}</ol>`:`<p class="muted">${a("season.noGames")}</p>`}
        <a class="d2more" href="/ladder">${a("d2.seasonTable")}</a>`}catch{n.innerHTML=`<h2>${a("d2.season")}</h2><p class="muted">${a("d2.noData")}</p>`}})(),(async()=>{let n=m("#d2tour");if(n)try{let t=(await Ne("list")).tournaments,s=t.find(o=>o.status==="running")||t.filter(o=>o.status==="registration").sort((o,i)=>(o.startAt||9e15)-(i.startAt||9e15))[0]||t.find(o=>o.status==="finished");if(!n.isConnected)return;if(!s){n.innerHTML=`<h2>${a("nav.tournaments")}</h2><p class="muted">${a("tour.none")}</p>`;return}let r=s.status==="registration"?Math.round(s.count/s.size*100):s.progress.total?Math.round(s.progress.done/s.progress.total*100):0;n.innerHTML=`<h2>${a("nav.tournaments")}</h2><a class="d2tlink" href="/tournament/${s.id}">${jn(s.status)}<b>${d(s.title)}</b><span class="muted small">${yr(s)}</span>
        ${s.status==="finished"&&s.champion?`<span class="d2champ">${a("tour.champion")}: ${z(s.champion)}</span>`:`<span class="tprog"><span class="track"><i style="width:${r}%"></i></span><span class="small">${s.status==="registration"?`${s.count}/${s.size} ${a("tour.registered")} · ${Ke(s.startAt)}`:a("tour.lobbiesPlayed",{a:s.progress.done,b:s.progress.total})}</span></span>`}</a>
        <a class="d2more" href="/tournaments">${a("tour.all")}</a>`}catch{n.innerHTML=`<h2>${a("nav.tournaments")}</h2><p class="muted">${a("d2.noData")}</p>`}})())}function hl(){return`<div class="dchead"><span class="dcico" aria-hidden="true"><svg viewBox="0 0 24 24">${jt.discord}</svg></span><h2>${a("d2.discord.title")}</h2></div>
    <p class="muted">${a("d2.discord.text")}</p>
    <div class="dctags"><span>${a("d2.discord.p1")}</span><span>${a("d2.discord.p2")}</span><span>${a("d2.discord.p3")}</span></div>
    <a class="btn primary dcjoin" href="${Kt}" target="_blank" rel="noopener">${a("d2.discord.join")}<i aria-hidden="true">↗</i></a>`}function kd(e){let n=m("#warmap");if(!n)return;if(!e){n.querySelector(".wm-cap").textContent=a("d2.noData");return}let t=[[70,70],[330,70],[330,330],[70,330]],s=[200,200],r=e.players.slice().sort((h,p)=>h.slot-p.slot).slice(0,4),o=h=>{let p=0;for(let u of String(h))p=(p*31+u.charCodeAt(0))%360;return p},i=[];r.forEach((h,p)=>{let[u,f]=t[p],y=t[(p+1)%4];i.push({d:`M${u} ${f} L${s[0]} ${s[1]}`,p:h,i:p}),i.push({d:`M${u} ${f} L${y[0]} ${y[1]}`,p:h,i:p})});let l=!Ka(),c=`<svg viewBox="0 0 400 400" class="wm-svg" aria-hidden="true">
    ${i.map(h=>`<path d="${h.d}" class="wm-lane" style="--c:hsl(${o(h.p.tag)} 70% 62%)"/>`).join("")}
    ${l?i.map((h,p)=>[0,1,2].map(u=>`<circle r="${h.p.slot===e.winner?4.2:3.2}" class="wm-wave" style="--c:${h.p.slot===e.winner?"var(--gold)":`hsl(${o(h.p.tag)} 70% 62%)`}"><animateMotion dur="${(5+p%3).toFixed(1)}s" begin="${(u*1.7+p*.23).toFixed(2)}s" repeatCount="indefinite" path="${h.d}"/></circle>`).join("")).join(""):""}
    <circle cx="200" cy="200" r="20" class="wm-core"/></svg>`,g=(h,p)=>`<a class="wm-p c${p}${h.slot===e.winner?" win":""}" href="${P("player",h.tag)}" style="--c:hsl(${o(h.tag)} 70% 62%)">
      ${h.race?j(h.race,40,x(h.race)):`<span class="wm-ini">${d(Zn(ze(h.tag)))}</span>`}
      <span class="wm-n"><b>${z(h.tag)}</b><small>${h.place?a("tour.placeN",{n:h.place}):h.result==="WIN"?a("match.win"):h.result==="LOSS"?a("match.loss"):""}${h.race?" · "+d(x(h.race)):""}</small></span>${h.slot===e.winner?'<span class="wm-crown" aria-hidden="true">♛</span>':""}</a>`;n.querySelector(".wm-board").innerHTML=c+r.map(g).join("")+`<a class="wm-mid" href="${P("match",e.id)}"><b>${d(un(e))}</b><span>${ge(e.dur,e.durApprox)}</span></a>`,n.querySelector(".wm-cap").innerHTML=`${a("d2.lastBattle")} · ${Yn(new Date(e.t||Date.parse(e.start)).toISOString())} · <a href="${P("match",e.id)}">${a("d2.openMatch")}</a>`}let za=null;function qa(){if(za){za.input.focus();return}let e=document.activeElement,n=document.createElement("div");n.className="pal-wrap",n.innerHTML=`<div class="pal" role="dialog" aria-modal="true" aria-label="${d(a("d2.search"))}">
    <div class="pal-in"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg><input type="text" placeholder="${d(a("d2.palPh"))}" aria-label="${d(a("d2.search"))}" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div>
    <ul class="pal-res" role="listbox"></ul><p class="pal-hint small muted">${a("d2.palHint")}</p></div>`,document.body.appendChild(n);let t=n.querySelector("input"),s=n.querySelector(".pal-res"),r=[],o=0,i=null;Ne("list").then(p=>{i=p.tournaments,c()}).catch(()=>{}),De().then(c).catch(()=>{});function l(p){let u=p.trim().toLowerCase(),f=[],y=["home","ladder","tournaments","matches","races","stats","guide"].map(S=>({g:"page",label:a("nav."+S),href:"/"+(S==="home"?"":S)}));On()&&y.push({g:"page",label:a("adm.title"),href:"/admin"});let v=Xn(u);return v&&W.list&&W.list.filter(S=>(S.src||"bot")===v.src&&String(S.num).startsWith(v.num)).slice(0,4).forEach(S=>f.push({g:"game",label:Pn[S.src]?un(S):`${a("d2.game")} #${S.num}`,players:S.players.map(R=>R.tag),href:P("match",S.id)})),u&&(pe||[]).filter(S=>S.tag.toLowerCase().includes(u)).slice(0,6).forEach(S=>f.push({g:"player",label:ze(S.tag),sub:`#${S.rank} · MMR ${S.mmr} · ${S.wins}–${S.losses}`,href:P("player",S.tag),tag:S.tag})),u&&i&&i.filter(S=>S.title.toLowerCase().includes(u)).slice(0,3).forEach(S=>f.push({g:"tour",label:S.title,sub:a("tour.st."+S.status),href:"/tournament/"+S.id})),u&&Object.keys(H.races||{}).filter(S=>x(S).toLowerCase().includes(u)).slice(0,4).forEach(S=>f.push({g:"race",label:x(S),href:P("race",S),race:S})),y.filter(S=>!u||S.label.toLowerCase().includes(u)).forEach(S=>f.push(S)),f.slice(0,14)}function c(){r=l(t.value),o>=r.length&&(o=Math.max(0,r.length-1));let p="";s.innerHTML=r.length?r.map((f,y)=>{let v=f.g!==p?`<li class="pal-g" role="presentation">${a("d2.pg."+f.g)}</li>`:"";return p=f.g,`${v}<li role="option" id="pal-${y}" aria-selected="${y===o}" data-i="${y}">${f.race?j(f.race,24):""}<span><b>${f.tag?z(f.tag):d(f.label)}</b>${f.players?`<small>${f.players.map(S=>z(S)).join(", ")}</small>`:f.sub?`<small>${d(f.sub)}</small>`:""}</span>${f.tag?Fe(f.tag):""}</li>`}).join(""):`<li class="pal-empty">${a("d2.palNone")}</li>`,t.setAttribute("aria-activedescendant",r.length?"pal-"+o:"");let u=s.querySelector('[aria-selected="true"]');u&&u.scrollIntoView({block:"nearest"})}let g=p=>{let u=r[p];u&&(h(),be(u.href))};function h(){n.remove(),za=null,e&&e.focus&&e.focus()}t.addEventListener("input",()=>{o=0,c()}),t.addEventListener("keydown",p=>{p.key==="ArrowDown"?(p.preventDefault(),o=Math.min(r.length-1,o+1),c()):p.key==="ArrowUp"?(p.preventDefault(),o=Math.max(0,o-1),c()):p.key==="Enter"?(p.preventDefault(),g(o)):p.key==="Escape"?(p.preventDefault(),h()):p.key==="Tab"&&p.preventDefault()}),s.addEventListener("click",p=>{let u=p.target.closest("[data-i]");u&&g(+u.dataset.i)}),s.addEventListener("mousemove",p=>{let u=p.target.closest("[data-i]");u&&+u.dataset.i!==o&&(o=+u.dataset.i,s.querySelectorAll("[data-i]").forEach(f=>f.setAttribute("aria-selected",+f.dataset.i===o)))}),n.addEventListener("mousedown",p=>{p.target===n&&h()}),za={input:t,close:h},c(),t.focus()}let We={el:null,timer:0,link:null};function fl(e){let n=(()=>{try{return decodeURIComponent((e.getAttribute("href")||e.dataset.go||"").split("/")[2]||"")}catch{return""}})();if(!n)return;let t=pe&&pe.find(f=>X(f.tag,n)),s=(W.list||[]).filter(f=>f.players.some(y=>X(y.tag,n))).slice(0,6),r=s.map(f=>{let y=f.players.find(v=>X(v.tag,n));return y.result==="WIN"?'<i class="fw">W</i>':y.result==="LOSS"?'<i class="fl">L</i>':"<i>·</i>"}).join(""),o=tn&&tn.get(n.toLowerCase()),i=o?Object.entries(o).sort((f,y)=>y[1].n-f[1].n).slice(0,3):[];if(!t&&!s.length)return;let l=We.el||(We.el=Object.assign(document.createElement("div"),{className:"hcard",role:"tooltip"}));l.innerHTML=`<div class="hc-h"><b>${z(n,t&&t.cc)}</b>${Fe(n)}<span class="muted small">${d(qe(n))}</span></div>
    ${t?`<div class="hc-s"><div><b class="num">#${t.rank}</b><span>${a("tour.place")}</span></div><div><b class="num">${t.mmr}</b><span>MMR</span></div><div><b class="num">${t.wins}–${t.losses}</b><span>${a("ladder.wl")}</span></div><div><b class="num">${K(t.wr)}</b><span>${a("ladder.wr")}</span></div></div>`:""}
    ${i.length?`<div class="hc-r">${i.map(([f,y])=>`<span title="${d(x(f))}">${j(f,24)}<small>${y.n}</small></span>`).join("")}</div>`:""}
    ${r?`<div class="hc-f"><span class="muted small">${a("d2.form")}</span>${r}</div>`:""}`,document.body.appendChild(l);let c=(e.querySelector(".who")||e).getBoundingClientRect(),g=l.offsetWidth,h=l.offsetHeight,p=c.left,u=c.bottom+8;p+g>innerWidth-12&&(p=innerWidth-g-12),u+h>innerHeight-12&&(u=c.top-h-8),l.style.left=Math.max(12,p)+"px",l.style.top=Math.max(12,u)+"px",l.classList.add("on")}function ga(){clearTimeout(We.timer),We.link=null,We.el&&We.el.classList.remove("on")}document.addEventListener("mouseover",e=>{if(!ne.on||!matchMedia("(hover: hover)").matches)return;let n=e.target.closest&&(e.target.closest('a[href^="/player/"]')||e.target.closest('tr[data-go^="/player/"]'));!n||n===We.link||(ga(),We.link=n,We.timer=setTimeout(()=>{We.link===n&&n.isConnected&&fl(n)},320))}),document.addEventListener("mouseout",e=>{We.link&&!(e.relatedTarget&&We.link.contains(e.relatedTarget))&&(e.target.closest&&(e.target.closest('a[href^="/player/"]')||e.target.closest('tr[data-go^="/player/"]')))===We.link&&ga()}),window.addEventListener("scroll",ga,{passive:!0}),window.addEventListener("w3l:route",ga),window.addEventListener("popstate",ga);let qt={h:"",l:"ladder",t:"tournaments",m:"matches",r:"races",s:"stats"},_a=0;document.addEventListener("keydown",e=>{if(!ne.on)return;let n=/INPUT|TEXTAREA|SELECT/.test(e.target&&e.target.tagName||"")||e.target&&e.target.isContentEditable;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault(),qa();return}if(!(n||e.ctrlKey||e.metaKey||e.altKey)){if(e.key==="/"){e.preventDefault(),qa();return}if(e.key==="?"){e.preventDefault(),bl();return}if(e.key==="g"){_a=Date.now();return}_a&&Date.now()-_a<1200&&qt[e.key]!=null&&(_a=0,be("/"+qt[e.key]))}});function bl(){if(m(".keys-wrap"))return;let e=document.activeElement,n=document.createElement("div");n.className="pal-wrap keys-wrap",n.innerHTML=`<div class="pal keys" role="dialog" aria-modal="true" aria-label="${d(a("d2.keys"))}"><h2>${a("d2.keys")}</h2><dl>
    <div><dt><kbd>Ctrl</kbd> <kbd>K</kbd> ${a("d2.or")} <kbd>/</kbd></dt><dd>${a("d2.search")}</dd></div>
    ${Object.entries(qt).map(([s,r])=>`<div><dt><kbd>g</kbd> <kbd>${s}</kbd></dt><dd>${a("nav."+(r||"home"))}</dd></div>`).join("")}
    <div><dt><kbd>?</kbd></dt><dd>${a("d2.keys")}</dd></div></dl><button type="button" class="btn ghost2">${a("d2.close")}</button></div>`,document.body.appendChild(n);let t=()=>{n.remove(),e?.focus?.()};n.querySelector("button").onclick=t,n.querySelector("button").focus(),n.addEventListener("mousedown",s=>{s.target===n&&t()}),n.addEventListener("keydown",s=>{s.key==="Tab"&&(s.preventDefault(),n.querySelector("button").focus()),(s.key==="Escape"||s.key==="?")&&t()})}let D={tips:[],pinned:null,mode:"metrics",sort:"wr",min:1,race:null,rmode:"metrics",src:"w3c",ver:""};function vl(e){return e.rerolls&&e.initRace?[e.initRace,...e.rerollRaces].slice(0,e.rerolls+1):[e.race]}function _t(e,n,t){let s=new Map;return e.forEach(r=>{let o=n(r);if(!o)return;let i=s.get(o)||{c:o,picks:0,wins:0};i.picks++,r.place===1&&i.wins++,s.set(o,i)}),[...s.values()].map(r=>({...r,wr:N(r.wins,r.picks),share:N(r.picks,t||1)})).sort((r,o)=>o.picks-r.picks)}function kl(){return D.archive||=re($t+"/archive.json").then(e=>e.json()).then(({versions:e,codes:n,games:t})=>t.map((s,r)=>{let o=i=>i<0?null:n[i];return{id:"arch-"+r,src:"archive",ver:e[s[0]],status:"validated",hasStats:!0,t:s[1]*1e3,dur:s[2]*1e3,mmr:s[3]||null,players:s.slice(4).map((i,l)=>({slot:l,tag:"",race:o(i[0]),place:i[1]||null,alive:i[2]*1e3,mmr:i[3]||null,rerolls:i[4],bonus:[o(i[5]),o(i[6])],aura:o(i[7]),ult:o(i[8]),initRace:o(i[9]),rerollRaces:i.slice(10).map(o)}))}})).catch(e=>{throw D.archive=null,e})}let Hr=["A196","A198","A193","A19J","A197","A19A","A194","A19C","A19D","A195","A19E","A19F","A19G","A19L","A199","A19B","A19H","A19K","A190","A191","A192","A19I"],Yt=()=>Vn.flatMap(e=>Object.keys(H.races).filter(n=>H.races[n].f===e)).sort((e,n)=>(Hr.indexOf(e)+1||99)-(Hr.indexOf(n)+1||99)),Un=at,Jt=e=>H.races[e]?e:Yt().find(n=>Un(n)===String(e||"").toLowerCase());function Pr(e,n){return`<nav class="labstrip" aria-label="${d(a("nav.races"))}">${Yt().map(t=>`<a href="${n}${Un(t)}"${t===e?' aria-current="page"':""} title="${d(x(t))}">${j(t,50)}</a>`).join("")}</nav>`}let Kn=["Q","W","E","R","A","S","D","F","Z","X","C","V"],pa=50,Zt=32;function Pe(e,n,t,s=pa,r=n&&n.hotkey){if(!n||!n.id)return"";let o=D.tips.push(t)-1,i=String(r||"").replace(/<[^>]*>/g,"").trim().toUpperCase();return`<button type="button" class="labico" data-tip="${o}" data-id="${d(n.id)}"${i?` data-hk="${d(i)}"`:""} aria-label="${d(ce(n))}">${Ye(e,n.id,s,ce(n))}</button>`}function Rl(e,n=[]){let t=Array(Kn.length).fill(void 0),s=[],r=[];n.forEach(i=>t[Kn.indexOf(i)]=null),e.forEach(i=>{let l=Kn.indexOf(/data-hk="([^"]*)"/.exec(i)?.[1]);l<0?s.push(i):t[l]?r.push([l,i]):t[l]=i}),r.forEach(([i,l])=>{let c=i%4;for(;t[c]!==void 0;)c+=4;t[c]=l}),s.forEach(i=>{let l=t.findIndex(c=>c===void 0);l<0?t.push(i):t[l]=i});let o=[];for(let i=0;i<t.length;i+=4){let l=[0,1,2,3].map(c=>t[i+c]);l.some(Boolean)&&o.push(l.map(c=>c||'<span class="labgap"></span>').join(""))}return o.join("")}let Ya=(e,n)=>`<ul class="kbskills">${ra(e,n)}</ul>`;function ln(e,n,t){let s=t.filter(([,r])=>r.length).map(([r,o,i])=>`${r?`<div class="lablbl">${r}</div>`:""}<div class="labicons labcmd">${Rl(o,i)}</div>`).join("");return s?`<section class="labcard"><h2 class="labh">${n?`<span class="labhico">${n}</span>`:""}${e}</h2>${s}</section>`:""}function Sl(e,n,t,s,r){let o=n.data,i=o.buildings||{},l=Js(o),c=H.races[e],g=t&&t[e];D.tips=[];let h=w=>Te(n,w),p=w=>oa(n,w),u=w=>Ht(n,w,l),f=(w,I)=>{let Qe=new Set,Ae=(o.magic||[]).slice(0,I+1).flatMap(Xe=>Xe.gives||[]).filter(Xe=>!Qe.has(Xe.id)&&Qe.add(Xe.id));return oa(n,w,Ae)},y=(w,I,Qe)=>{let Ae=I.get(w.id),Xe=Math.max(g?g.picks:0,Ae?Ae.picks:0,1),Ol=ha=>`<div class="labstat"><div class="labbar" title="${d(a("stats.col.picks"))}"><i style="width:${(ha.picks/Xe*100).toFixed(1)}%"></i></div>
      <p class="labbarl">${a("stats.col.picks")}: ${ha.picks} / ${Xe} · ${K(N(ha.picks,Xe))}</p>
      <div class="labbar" title="${d(a("stats.col.wr"))}"><i class="wr" style="width:${Math.min(100,ha.wr).toFixed(1)}%"></i></div>
      <p class="labbarl">${a("stats.col.wr")}: ${K(ha.wr)}</p></div>`,Fl=Ae?`<span class="labwr" title="${d(a("stats.col.wr"))}">${K(Ae.wr)}</span>`:"";return Pe(n,w,h(w)+(Ae?Ol(Ae):""),pa,Qe).replace("</button>",Fl+"</button>")},v=w=>y(w,s,Array.isArray(w.pos)?Kn[w.pos[1]*4+w.pos[0]]:w.hotkey),S={melee:"A",range:"S",mage:"D",siege:"F",air:"E",catapult:"R"},R=o.units||{},b=((i.barrack||[]).find(w=>(w.skills||[]).length)||{}).skills||[],k=(i.fort||[])[1]||(i.fort||[])[0],A=(i.barrack||[])[0],B=/(?:<br\s*\/?>\s*)*<span class="w3-colored"[^>]*>\s*Diff?icult?y:\s*<\/span>\s*<span class="w3-colored"[^>]*>[^<]*<\/span>/i,M=String(o.description||""),U=B.exec(M),O=U?M.slice(0,U.index)+M.slice(U.index+U[0].length):M,$e=`<section class="labcard labrace"><div class="labrhd"><span class="labrico">${j(e,75)}</span>
    <div class="labrname"><h1>${d(L==="ru"?c.ru:c.en)}</h1>${U?`<div class="w3txt labrdiff">${_e(U[0].replace(/^(?:<br\s*\/?>\s*)+/i,""))}</div>`:""}</div>
    <a class="btn ghost labmore" href="${P("race",e)}">${a("lab.more")} →</a></div>
    ${O?`<div class="w3txt">${_e(O)}</div>`:""}
    ${L==="ru"?`<p class="labtrait">${d(c.tr.ru)}</p>
    <p>${a("races.diff")}: <span class="diff d-${d(c.diff)}">${d(L==="ru"&&H.diff_ru[c.diff]||c.diff)}</span></p>`:""}
    <div class="labkv"><div><b>${g?g.picks:"—"}</b><span>${a("races.k.picks")}</span></div><div><b>${g&&g.picks?K(g.wr):"—"}</b><span>${a("races.k.wr")}</span></div>
      <div><b>${g?Hn(g.place):"—"}</b><span>${a("races.k.place")}</span></div></div></section>`,Be=Object.values(R),$=[...Object.values(o.baseUpgrades||{}),...o.towerUpgrades||[],...o.magic||[]];D.rel={},$.forEach(w=>D.rel[w.id]=[w.id,...Be.filter(I=>(I.upgrades||[]).includes(w.id)).map(I=>I.id),...(o.bonuses||[]).filter(I=>(I.relatedID||[]).includes(w.id)).map(I=>I.id)]),Be.forEach(w=>D.rel[w.id]=[w.id,...w.upgrades||[]]);let F=new Map($.map(w=>[ce(w).toLowerCase(),w.id])),oe=w=>{let I=String(w.description||"").split(/Upgrades used:/i)[1];return I?I.split(/<[^>]*>|\r?\n/).map(Ae=>Ae.trim().toLowerCase()).filter(Boolean).map(Ae=>F.get(Ae)).filter(Boolean):[]};(o.bonuses||[]).forEach(w=>D.rel[w.id]=[w.id,...new Set([...w.relatedID||[],...oe(w)])]);let V=[ln(a("kb.tab.fort"),k&&Pe(n,k,u(k),Zt),[[a("kb.h.auras"),(o.auras||[]).map(w=>y(w,r))],[a("kb.h.upgrades"),[...(o.magic||[]).map((w,I)=>Pe(n,w,f(w,I),pa,Kn[I])),...Object.values(o.baseUpgrades||{}).map(w=>Pe(n,w,p(w)))]],[a("kb.h.skills"),[o.t1spell,o.t2spell,o.ultiData].filter(w=>w&&w.id).map(w=>Pe(n,w,Ya(n,w)))]]),ln(a("kb.tab.towers"),i.tower&&Pe(n,i.tower,u(i.tower),Zt),[["",[...(i.tower&&i.tower.skills||[]).map((w,I)=>Pe(n,w,Ya(n,w),pa,w.hotkey||Kn[I])),...(o.towerUpgrades||[]).map(w=>Pe(n,w,p(w)))],["Q","W"]]]),ln(a("kb.tab.bonuses"),"",[["",(o.bonuses||[]).map(v)]]),ln(a("lab.barracks"),A&&Pe(n,A,u(A),Zt),[[a("kb.h.units"),[...b.map(w=>Pe(n,w,Ya(n,w))),...Object.entries(R).map(([w,I])=>Pe(n,I,u(I),pa,S[w]))]],[a("kb.h.heroes"),(o.heroes||[]).map(w=>Pe(n,w,Qs(n,w)))]])];return`<div class="labgrid">${$e}<div class="labpanels">${V.join("")}</div></div>`}function Qt(e){let n=m("#labtip"),t=o=>{n.innerHTML=D.tips[+o.dataset.tip]||"",n.hidden=!1;let i=o.getBoundingClientRect(),l=n.offsetWidth,c=n.offsetHeight,g=i.right+10,h=i.top;g+l>innerWidth-8&&(g=Math.max(8,i.left-l-10)),h+c>innerHeight-8&&(h=Math.max(8,innerHeight-c-8)),n.style.left=g+"px",n.style.top=h+"px"},s=o=>{let i=o&&(D.rel||{})[o.dataset.id];e.querySelectorAll(".labpanels .labico").forEach(l=>{let c=!!i&&i.length>1;l.classList.toggle("labdim",c&&!i.includes(l.dataset.id)),l.classList.toggle("labrel",c&&l!==o&&i.includes(l.dataset.id))})},r=()=>{D.pinned||(n.hidden=!0,s(null))};e.querySelectorAll(".labico").forEach(o=>{o.onmouseenter=()=>D.pinned||(t(o),s(o)),o.onmouseleave=r,o.onclick=i=>{i.stopPropagation(),D.pinned=D.pinned===o?null:o,D.pinned?(t(o),s(o)):(n.hidden=!0,s(null))}}),document.addEventListener("click",o=>{D.pinned&&!n.contains(o.target)&&(D.pinned=null,n.hidden=!0,s(null))}),document.addEventListener("keydown",o=>{o.key==="Escape"&&(D.pinned=null,n.hidden=!0,s(null))}),addEventListener("scroll",()=>D.pinned||(n.hidden=!0),{passive:!0})}function Br(e,n){return new Map(Ra(e,n).map(t=>[t.c,t]))}ie.lab=async function(e,n){if(e==="stats")return yl();if(e==="changelog")return Ul(n);if(e==="misc")return Hl();n=Jt(n)||Yt()[0];let t=await rn("versions").catch(()=>({history:[]})),s=new URLSearchParams(location.search).get("v")||"",r=t.history.includes(s)?s:"",o=r?"?v="+encodeURIComponent(r):"",i="/lab/race/"+Un(n)+o;He()+location.search!==i&&history.replaceState(history.state,"",i);let l=He(),c=()=>_.current==="lab"&&He()===l;T.innerHTML=`<div class="lab"><div class="wrap"><main class="page">
    <p class="labnote">${a("lab.note")} · <a href="/lab/stats">${a("nav.stats")}</a> · <a href="/lab/misc${o}">${a("lab.misc")}</a> · <a href="/lab/changelog/">${a("lab.changelog")}</a>
      <label class="labver">${a("lab.version")} <select id="labkbv"><option value="">v${d(t.current||"")} (${a("lab.latest")})</option>
        ${t.history.map(f=>`<option value="${d(f)}"${f===r?" selected":""}>v${d(f)}</option>`).join("")}</select></label></p>
    ${Pr(n,"/lab/race/")}<div id="labbody">${J()}</div></main></div><div id="labtip" class="labtip" role="tooltip" hidden></div></div>`,m("#labkbv").onchange=f=>{history.pushState(null,"","/lab/race/"+Un(n)+(f.target.value?"?v="+encodeURIComponent(f.target.value):"")),dispatchEvent(new Event("w3l:route"))};let g=[];try{g=(await me(!0)).filter(f=>f.hasStats)}catch{}let h;try{h=await zs(n,r)}catch{c()&&(m("#labbody").innerHTML=r?`<div class="panel empty">${a("lab.noRace",{v:d(r)})}</div>`:de());return}if(!c())return;let p=String(r||t.current||h.version||"").replace(/^v/i,""),u=p?g.filter(f=>String(f.ver||"").replace(/^v/i,"")===p):g;g=u.length||r?u:g,m("#labbody").innerHTML=Sl(n,h,Bn(g).R,Br(g,"bonus"),Br(g,"aura"))+`<p class="note">${a("kb.note",{v:d(h.version)})}</p>`,Qt(m("#labbody"))};function Ja(e,n,t){return e.length?`<div class="labchart"><div class="labaxis">${[100,75,50,25,0].map(s=>`<span style="bottom:${s}%">${s}%</span>`).join("")}</div>
    <div class="labcols">${t!=null?`<i class="labref" style="bottom:calc(30px + ${t*2.2}px)"></i>`:""}${e.map(s=>`<div class="labcol" title="${d(s.title)}">
      <div class="labbars">${n.map(r=>`<i class="lb-${r}" style="height:${Math.max(.5,Math.min(100,s[r]||0))}%"><span>${s[r]==null?"":Math.round(s[r])}</span></i>`).join("")}</div>${s.icon}</div>`).join("")}</div></div>`:`<div class="empty">${a("lab.noData")}</div>`}function Tr(e){return e.length?`<div class="labchart"><div class="labaxis">${[100,75,50,25,0].map(n=>`<span style="bottom:${n}%">${n}%</span>`).join("")}</div>
    <div class="labcols">${e.map(n=>{let t=n.places.reduce((s,r)=>s+r,0)||1;return`<div class="labcol" title="${d(n.title+" — "+n.places.map((s,r)=>`${r+1}: ${s}`).join(", "))}"><div class="labbars stack">${n.places.map((s,r)=>`<i class="lp-${r+1}" style="height:${s/t*100}%"></i>`).join("")}</div>${n.icon}</div>`}).join("")}</div></div>`:`<div class="empty">${a("lab.noData")}</div>`}let $n=e=>`<div class="lablegend">${e.map(([n,t])=>`<span><i class="${n}"></i>${t}</span>`).join("")}</div>`,Cr=(e,n)=>`<span class="seg labtoggle" id="${e}">${["metrics","places"].map(t=>`<button type="button" data-m="${t}" aria-pressed="${n===t}">${a("lab."+t)}</button>`).join("")}</span>`;async function yl(){T.innerHTML=`<div class="lab"><div class="wrap"><main class="page">
    <p class="labnote">${a("lab.note")} · <a href="/lab/race/">${a("nav.races")}</a> · <a href="/lab/misc">${a("lab.misc")}</a></p>
    <section class="labcard"><h1 class="labh big">${a("nav.stats")}</h1><div id="labf"></div><p class="note" id="labarchnote" hidden>${a("lab.archiveNote")}</p><div id="labkpi"></div></section>
    <div id="labsb">${J()}</div></main></div></div>`;let e;try{[e]=await Promise.all([me(!0),pn().catch(()=>null)]),e=e.filter(o=>o.hasStats)}catch{m("#labsb").innerHTML=de();return}let n=o=>D.src==="archive"?o.src==="archive":o.src!=="archive"&&o.src==="w3c"==(D.src==="w3c"),t=async()=>{D.src!=="archive"||e.some(o=>o.src==="archive")||(e=e.concat(await kl().catch(()=>[])))},s=()=>{let o=[...new Set(e.filter(n).map(i=>i.ver).filter(Boolean))].sort().reverse();o.includes(D.ver)||(D.ver=""),m("#labver").innerHTML=`<option value="">${a("matches.allVer")}</option>${o.map(i=>`<option value="${d(i)}">${d(i)}</option>`).join("")}`,m("#labver").value=D.ver};m("#labf").innerHTML=`<span class="seg" id="labsrc">${[["w3c","W3Champions"],["battle","W3Battle"],["archive",a("lab.archive")]].map(([o,i])=>`<button type="button" data-src="${o}" aria-pressed="${D.src===o}">${i}</button>`).join("")}</span>
    <label class="lablbl" for="labver">${a("match.version")}</label> <select id="labver"></select>`,m("#labsrc").onclick=o=>{let i=o.target.closest("[data-src]");i&&(D.src=i.dataset.src,m("#labsrc").querySelectorAll("[data-src]").forEach(l=>l.setAttribute("aria-pressed",l===i)),t().then(()=>(s(),r())))},await t(),s(),m("#labver").onchange=o=>{D.ver=o.target.value,r()};function r(){let o=e.filter(b=>n(b)&&(!D.ver||b.ver===D.ver)),i=o.map(b=>b.t).filter(Boolean).sort((b,k)=>b-k),l=o.map(b=>b.dur).filter(Boolean),c=o.map(b=>b.mmr??an(b)).filter(Number.isFinite),g=b=>b.length?b.reduce((k,A)=>k+A,0)/b.length:null;m("#labarchnote").hidden=D.src!=="archive",m("#labkpi").innerHTML=`<div class="labkv wide"><div><b>${te(o.length)}</b><span>${a("lab.k.matches")}</span></div>
      <div><b>${i.length?le(new Date(i[0]).toISOString()):"—"}</b><span>${a("lab.k.first")}</span></div>
      <div><b>${i.length?le(new Date(i[i.length-1]).toISOString()):"—"}</b><span>${a("lab.k.last")}</span></div>
      <div><b>${Ce(g(l))}</b><span>${a("lab.k.dur")}</span></div><div><b>${c.length?Math.round(g(c)):"—"}</b><span>${a("lab.k.mmr")}</span></div></div>`;let{R:h,total:p}=Bn(o),u=o.length||1;m("#labsb").innerHTML=`<section class="labcard"><div class="labhead"><h2 class="labh">${a("lab.allRaces")}</h2>${Cr("labm",D.mode)}</div>
        <div class="labctl"><label>${a("lab.min")} <input id="labmin" type="number" min="1" max="999" value="${D.min}"></label>
          <label>${a("lab.sort")} <select id="labsort">${["wr","pick","place"].map(b=>`<option value="${b}"${D.sort===b?" selected":""}>${a("lab.s."+b)}</option>`).join("")}</select></label></div>
        <div id="labrc"></div></section>
      <section class="labcard"><h2 class="labh">${a("lab.rerolls")}</h2><div id="labrr"></div></section>
      <section class="labcard"><h2 class="labh">${a("lab.auraByRace")}</h2><div id="labar"></div></section>
      <section class="labcard"><h2 class="labh">${a("lab.byMmr")}</h2><div id="labmmr"></div></section>
      <section class="labcard"><div class="labhead"><h2 class="labh">${a("lab.byRace")}</h2>${Cr("labrm",D.rmode)}</div>
        ${Pr(D.race,"#").replace(/href="#([^"]*)"/g,'href="#" data-race="$1"')}<div id="labrd"></div></section>`;function f(){let b=Object.entries(h).filter(([,k])=>k.picks>=D.min).map(([k,A])=>({c:k,r:A,title:`${x(k)} — ${A.picks} ${a("races.picks")}, ${K(A.wr)}`,icon:`<a href="/lab/race/${Un(k)}">${j(k,24)}</a>`,pick:N(A.picks,u),wr:A.wr,places:A.places}));b.sort((k,A)=>D.sort==="pick"?A.pick-k.pick:D.sort==="place"?(k.r.place??9)-(A.r.place??9):(A.wr??-1)-(k.wr??-1)||A.pick-k.pick),m("#labrc").innerHTML=D.mode==="places"?Tr(b)+$n([1,2,3,4].map(k=>["lp-"+k,a("lab.place",{n:k})])):Ja(b,["pick","wr"],25)+$n([["lb-pick",a("lab.pick")],["lb-wr",a("lab.wr")]])+`<p class="muted small">${a("lab.pickHint",{n:p})}</p>`}function y(){let b={};c.forEach(A=>{let B=Math.floor(A/50)*50;b[B]=(b[B]||0)+1});let k=Object.keys(b).map(Number).sort((A,B)=>A-B);m("#labmmr").innerHTML=k.length?wa(k.map(A=>[String(A),b[A]]),a("lab.byMmr")):`<div class="empty">${a("lab.noData")}</div>`}function v(){let b=o.flatMap(U=>U.players.filter(O=>O.race)),k={},A={};b.forEach(U=>vl(U).forEach((O,$e,Be)=>{k[O]=(k[O]||0)+1,$e<Be.length-1&&(A[O]=(A[O]||0)+1)}));let B=Object.keys(k).map(U=>({c:U,n:k[U],rr:N(A[U]||0,k[U])})).sort((U,O)=>O.rr-U.rr||O.n-U.n),M=b.filter(U=>U.rerolls>0).length;m("#labrr").innerHTML=`<p class="muted small" style="text-align:center">${a("lab.rerollShare",{p:K(N(M,b.length||1)),n:b.length})}</p>`+Ja(B.map(U=>({title:`${x(U.c)} — ${a("lab.rerollTip",{n:U.n,g:A[U.c]||0})}`,icon:j(U.c,24),rr:U.rr})),["rr"])+$n([["lb-rr",a("lab.rerollLeg")]])}function S(){let b=o.flatMap(M=>M.players.filter(U=>U.race&&U.aura)),k=_t(b,M=>M.aura,b.length);if(!k.length)return void(m("#labar").innerHTML=`<div class="empty">${a("lab.noData")}</div>`);D.aura=k.some(M=>M.c===D.aura)?D.aura:k[0].c;let A={};b.forEach(M=>{let U=A[M.race]||(A[M.race]={n:0,k:0});U.n++,M.aura===D.aura&&U.k++});let B=Object.keys(A).map(M=>({c:M,...A[M],pick:N(A[M].k,A[M].n)})).sort((M,U)=>U.pick-M.pick);m("#labar").innerHTML=`<div class="labauras">${k.map(M=>`<button type="button" class="labaura" data-aura="${d(M.c)}" aria-pressed="${M.c===D.aura}" title="${d(x(M.c)+" — "+K(M.share))}">${j(M.c,24)}</button>`).join("")}</div>
        <p class="labrhead">${j(D.aura,40)}<b>${d(x(D.aura))}</b><span class="muted small">${a("lab.auraTotal",{p:K(N(k.find(M=>M.c===D.aura).picks,b.length))})}</span></p>`+Ja(B.map(M=>({title:`${x(M.c)} — ${M.k} / ${M.n}`,icon:`<a href="/lab/race/${Un(M.c)}">${j(M.c,24)}</a>`,pick:M.pick})),["pick"])+$n([["lb-pick",a("lab.auraLeg")]]),m("#labar").querySelectorAll("[data-aura]").forEach(M=>M.onclick=()=>{D.aura=M.dataset.aura,S()})}function R(){let b=D.race&&h[D.race]?D.race:Object.entries(h).sort((w,I)=>I[1].picks-w[1].picks)[0][0],k=h[b];D.race=b,m("#labsb").querySelectorAll("[data-race]").forEach(w=>Jt(w.dataset.race)===b?w.setAttribute("aria-current","page"):w.removeAttribute("aria-current"));let A=o.filter(w=>w.players.some(I=>I.race===b)),B=A.map(w=>({...w,players:w.players.filter(I=>I.race===b)})),M=B.flatMap(w=>w.players),U=_t(M,w=>w.bonus[0],M.length),O=_t(M,w=>w.bonus[1],M.length),$e=Ra(B,"aura").sort((w,I)=>I.picks-w.picks),Be=Ra(B,"ult").sort((w,I)=>I.picks-w.picks),$=w=>({title:`${x(w.c)} — ${w.picks}, ${K(w.share)} · ${a("lab.wr")} ${K(w.wr)}`,icon:j(w.c,24),pick:w.share,wr:w.wr}),F=w=>({title:`${x(w.c)} — ${w.picks} ${a("races.picks")}, ${K(w.wr)}`,icon:j(w.c,24),pick:N(w.picks,k.picks||1),wr:w.wr,places:[0,0,0,0]}),oe=`<div class="labrhead">${j(b,56)}<div><h3><a href="/lab/race/${Un(b)}">${d(x(b))}</a></h3><span class="muted">${k.picks} ${a("races.picks")} · ${K(k.wr)} ${a("races.wr")} · ${a("races.k.place")} ${Hn(k.place)}</span></div></div>`;if(D.rmode==="places"){m("#labrd").innerHTML=oe+Tr([{title:x(b),icon:j(b,24),places:k.places}])+$n([1,2,3,4].map(w=>["lp-"+w,a("lab.place",{n:w})]));return}let V=(w,I,Qe,Ae,Xe)=>`<div class="labsub"><h4>${w}</h4>${Ja(I,Qe,Xe)}${Ae}</div>`;m("#labrd").innerHTML=oe+`<div class="labsubs">
        ${V(a("lab.bonusRandom"),U.map($),["pick","wr"],$n([["lb-pick",a("lab.dropRate")],["lb-wr",a("lab.wr")]]),25)}
        ${V(a("lab.bonusPicked"),O.map($),["pick","wr"],$n([["lb-pick",a("lab.pick")],["lb-wr",a("lab.wr")]]),25)}
        ${V(a("stats.itab.aura"),$e.map(F),["pick","wr"],"",25)}
        ${V(a("stats.itab.ult"),Be.map(F),["pick","wr"],"",25)}</div>`}f(),v(),S(),y(),p&&R(),m("#labm").querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{D.mode=b.dataset.m,m("#labm").querySelectorAll("[data-m]").forEach(k=>k.setAttribute("aria-pressed",k===b)),f()}),m("#labrm").querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{D.rmode=b.dataset.m,m("#labrm").querySelectorAll("[data-m]").forEach(k=>k.setAttribute("aria-pressed",k===b)),p&&R()}),m("#labmin").onchange=b=>{D.min=Math.max(1,+b.target.value||1),f()},m("#labsort").onchange=b=>{D.sort=b.target.value,f()},m("#labsb").querySelectorAll("[data-race]").forEach(b=>b.onclick=k=>{k.preventDefault(),D.race=Jt(b.dataset.race),p&&R()}),p||(m("#labrd").innerHTML=`<div class="empty">${a("lab.noData")}</div>`)}r()}let Al=["hp","atk","def","cost","bounty"];function wl(e,n){let t=ce(n||e),s=e&&ce(e),r=(l,c)=>l?`<div><div class="cllbl">${a("lab.cl."+c)}</div>${l.description?`<div class="w3txt">${_e(l.description)}</div>`:""}</div>`:"",o=l=>Array.isArray(l)?l.join(" / "):l,i=Al.filter(l=>e&&n&&n[l]!=null&&JSON.stringify(e[l])!==JSON.stringify(n[l])).map(l=>`<li>${a("kb.s."+l)}: <span class="cl-removed">${d(o(e[l]))}</span> → <span class="cl-added">${d(o(n[l]))}</span></li>`).join("");return`<b>${d(t)}</b>${s&&s!==t?` <span class="muted">(${a("lab.cl.was")} ${d(s)})</span>`:""}
    ${i?`<ul class="clstats">${i}</ul>`:""}<div class="clcols">${r(e,"before")}${r(n,"after")}</div>`}function Xt(e,n,t){let[,s,r]=n,o=r||s;if(!o||!o.id)return"";let i=D.tips.push(wl(s,r))-1,l=String(t??o.hotkey??"").replace(/<[^>]*>/g,"").trim().toUpperCase(),c=s&&e.icons[s.iconId],g=r&&e.icons[r.iconId],p=!c||!g||c.join()===g.join()?Ye(e,(r||s).iconId,40,ce(o)):`<span class="clsplit">${Ye(e,s.iconId,40,ce(o))}${Ye(e,r.iconId,40,ce(o))}</span>`;return`<button type="button" class="labico" data-tip="${i}" data-id="${d(o.id)}"${l?` data-hk="${d(l)}"`:""} aria-label="${d(ce(o))}">${p}</button>`}let Dr=e=>e.replace("-"," → ").replace(/_/g," "),Ze=e=>e?typeof e[0]=="string"?[e]:Array.isArray(e)?e:Object.entries(e).map(([n,t])=>Object.assign(t,{role:n})):[];function Ml(e,n,t,s){let r={melee:"A",range:"S",mage:"D",siege:"F",air:"E",catapult:"R"},o=c=>Xt(e,c),i=t.description?`<div class="clcols cldesc"><div><div class="cllbl">${a("lab.cl.before")}</div><div class="w3txt">${_e(t.description[1])}</div></div>
    <div><div class="cllbl">${a("lab.cl.after")}</div><div class="w3txt">${_e(t.description[2])}</div></div></div>`:"",l=[ln(a("kb.tab.fort"),"",[[a("kb.h.auras"),Ze(t.auras).map(o)],[a("kb.h.upgrades"),[...Ze(t.magic).map(o),...Ze(t.upgrades).map(o)]],[a("kb.h.skills"),[...Ze(t.t1spell),...Ze(t.t2spell)].map(o)]]),ln(a("kb.tab.towers"),"",[["",Ze(t.towerUpgrades).map(o)]]),ln(a("kb.tab.bonuses"),"",[["",Ze(t.bonuses).map(o)]]),ln(a("lab.barracks"),"",[[a("kb.h.units"),Ze(t.units).map(c=>Xt(e,c,r[c.role]))],[a("kb.h.heroes"),Ze(t.heroes).map(o)]])].join("");return`<section class="clrace" id="cl-${d(n)}"><h2 class="labcard clhead">${s?j(s,40):""}<span>${d(t.name||n)}</span></h2>
    ${i?`<div class="labcard">${i}</div>`:""}<div class="labpanels clpanels">${l}</div></section>`}async function Ul(e){let n=await rn("versions").catch(()=>({changelogs:[]})),t=n.changelogs||[];e=t.includes(e)?e:t[0];let s="/lab/changelog/"+(e||"");He()!==s&&history.replaceState(history.state,"",s+location.search);let r=He(),o=()=>_.current==="lab"&&He()===r;if(T.innerHTML=`<div class="lab"><div class="wrap"><main class="page">
    <p class="labnote">${a("lab.note")} · <a href="/lab/race/">${a("nav.races")}</a> · <a href="/lab/stats">${a("nav.stats")}</a> · <a href="/lab/misc">${a("lab.misc")}</a></p>
    <section class="labcard"><h1 class="labh big">${a("lab.changelog")}</h1>
      <p class="clver">${e?d(Dr(e)):"—"}</p>
      <label class="lablbl" for="labcl">${a("lab.cl.compare")}</label> <select id="labcl">${t.map(u=>`<option value="${d(u)}"${u===e?" selected":""}>${d(Dr(u))}</option>`).join("")}</select>
      <p class="note">${a("lab.cl.note")}</p><nav class="clnav" id="clnav"></nav></section>
    <div id="clbody">${e?J():'<div class="panel empty">—</div>'}</div></main></div><div id="labtip" class="labtip cltip" role="tooltip" hidden></div></div>`,m("#labcl").onchange=u=>{history.pushState(null,"","/lab/changelog/"+u.target.value+location.search),dispatchEvent(new Event("w3l:route"))},!e)return;let i,l;try{i=await rn(e,"changelog"),l=await rn("index",i.to).catch(()=>({races:{}}))}catch{o()&&(m("#clbody").innerHTML=de());return}if(!o())return;let c={...i,key:e},g={};Object.entries(l.races||{}).forEach(([u,f])=>g[f]=u),D.tips=[];let h=Object.entries(i.changes||{}).filter(([,u])=>Object.keys(u).some(f=>f!=="name")),p=Ze(i.ultimates&&i.ultimates.pickers);m("#clnav").innerHTML=h.map(([u,f])=>`<a href="#cl-${d(u)}">${g[u]?j(g[u],24):""}${d(f.name||u)}</a>`).join("")+(p.length?`<a href="#cl-ultimates">${a("lab.cl.ult")}</a>`:""),m("#clbody").innerHTML=h.map(([u,f])=>Ml(c,u,f,g[u])).join("")+(p.length?`<section class="clrace" id="cl-ultimates"><h2 class="labcard clhead"><span>${a("lab.cl.ult")}</span></h2><div class="labpanels clpanels">${ln(a("lab.cl.ult"),"",[["",p.map(u=>Xt(c,u))]])}</div></section>`:"")||`<div class="panel empty">${a("lab.cl.none")}</div>`,m("#clnav").querySelectorAll("a").forEach(u=>u.onclick=f=>{f.preventDefault(),m(u.getAttribute("href")).scrollIntoView({behavior:"smooth",block:"start"})}),Qt(m("#clbody"))}let $l={1:0,2:20,3:40};function Ll(e){let n=e.data,t=n.damage||{};D.tips=[],D.rel={};let s=v=>`<td class="n ${v>100?"kbgood":v<100?"kbbad":""}">${v??"—"}</td>`,r=`<section class="labcard"><h2 class="labh">${a("kb.h.damage")}</h2><div class="kbscroll"><table class="kbtbl labtbl">
    <thead><tr><th></th>${nr.map(v=>`<th class="n">${xe("def",v)}</th>`).join("")}</tr></thead>
    <tbody>${er.filter(v=>t[v]).map(v=>`<tr><th>${xe("atk",v)}</th>${t[v].map(s).join("")}</tr>`).join("")}</tbody></table></div>
    <p class="note">${a("kb.h.damageHint")}</p></section>`,o=Object.values(n.bounty||{}),i=v=>{let S=v==="summon"?o.flatMap(A=>A[v]||[]).filter(A=>A>0).map(q):o.map(A=>A[v]).filter(A=>A!=null&&!(Array.isArray(A)&&!A.length)).map(A=>Array.isArray(A)?A.map(q).join(" / "):q(A));if(!S.length)return null;let R={};S.forEach(A=>R[A]=(R[A]||0)+1);let[b,k]=Object.entries(R).sort((A,B)=>B[1]-A[1])[0];return(k<S.length?"~":"")+b},l=["melee","range","mage","siege","air","catapult","summon","hero","su","tower","fort","barracks"].map(v=>[v,i(v)]).filter(([,v])=>v),c=`<section class="labcard"><h2 class="labh">${a("kb.h.bounty")}</h2><div class="kbscroll"><table class="kbtbl labtbl">
    <thead><tr><th></th><th class="n">${a("lab.allRacesCol")}</th></tr></thead>
    <tbody>${l.map(([v,S])=>`<tr><th>${a("kb.bounty."+v)}</th><td class="n">${S}</td></tr>`).join("")}</tbody></table></div></section>`,g=`<section class="labcard"><h2 class="labh">${a("kb.h.triggers")}</h2><div class="kbscroll"><table class="kbtbl labtbl">
    <thead><tr><th>${a("kb.s.minute")}</th><th class="n">${a("kb.s.bArmor")}</th><th class="n">${a("kb.s.uMs")}</th><th class="n">${a("kb.s.uDmg")}</th></tr></thead>
    <tbody>${ar.map(v=>`<tr><th>${v[0]}</th>${v.slice(1).map(S=>`<td class="n">${S||"—"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    <p class="note">${a("kb.h.triggersHint")}</p></section>`,h=(n.neutrals||[]).map(v=>`<div class="labneutral"><h3>${d(ce(v))}</h3><div class="labicons">${[Pe(e,v,Te(e,v)),...(v.skills||[]).filter(S=>S&&(S.name||S.description)).map(S=>Pe(e,S,Ya(e,S)))].join("")}</div></div>`).join(""),p={Q:1,E:2,W:3},u=n.shrines||[],f=[1,2,3].map(v=>[v,Object.keys(p).find(S=>p[S]===v),u.filter(S=>p[hn(S)]===v)]),y=`<section class="labcard"><h2 class="labh">${a("kb.h.shrines")}</h2><div class="labshrines">
    <div><h3 class="lablbl">${a("lab.shrineTimes")}</h3><ul class="labtimes">${f.map(([v,S])=>`<li>${a("kb.h.tier",{n:v})} [${S}]: <b>${String($l[v]).padStart(2,"0")}:00</b></li>`).join("")}</ul></div>
    <div><h3 class="lablbl">${a("lab.shrineSpells")}</h3>${f.filter(([,,v])=>v.length).map(([v,S,R])=>`<div class="labtier"><span>${a("kb.h.tier",{n:v})} [${S}]</span><div class="labicons">${R.map(b=>Pe(e,b,Te(e,b,Da(b)))).join("")}</div></div>`).join("")}</div></div></section>`;return`<div class="labmisc">${r}${c}${g}</div>
    ${h?`<section class="labcard"><h2 class="labh">${a("kb.h.neutrals")}</h2><div class="labneutrals">${h}</div></section>`:""}${y}`}async function Hl(){let e=await rn("versions").catch(()=>({history:[]})),n=new URLSearchParams(location.search).get("v")||"",t=e.history.includes(n)?n:"",s="/lab/misc"+(t?"?v="+encodeURIComponent(t):"");He()+location.search!==s&&history.replaceState(history.state,"",s);let r=He()+location.search,o=()=>_.current==="lab"&&He()+location.search===r;T.innerHTML=`<div class="lab"><div class="wrap"><main class="page">
    <p class="labnote">${a("lab.note")} · <a href="/lab/race/">${a("nav.races")}</a> · <a href="/lab/stats">${a("nav.stats")}</a> · <a href="/lab/changelog/">${a("lab.changelog")}</a>
      <label class="labver">${a("lab.version")} <select id="labkbv"><option value="">v${d(e.current||"")} (${a("lab.latest")})</option>
        ${e.history.map(l=>`<option value="${d(l)}"${l===t?" selected":""}>v${d(l)}</option>`).join("")}</select></label></p>
    <h1 class="labh big">${a("lab.misc")}</h1><div id="labbody">${J()}</div></main></div><div id="labtip" class="labtip" role="tooltip" hidden></div></div>`,m("#labkbv").onchange=l=>{history.pushState(null,"","/lab/misc"+(l.target.value?"?v="+encodeURIComponent(l.target.value):"")),dispatchEvent(new Event("w3l:route"))};let i;try{i=await rn("misc",t)}catch{o()&&(m("#labbody").innerHTML=t?`<div class="panel empty">${a("lab.noMisc",{v:d(t)})}</div>`:de());return}o()&&(m("#labbody").innerHTML=Ll(i)+`<p class="note">${a("kb.note",{v:d(i.version)})}</p>`,Qt(m("#labbody")))}async function Pl(){if(ke.data&&Date.now()-ke.at<6e4)return ke.data;let n=await(await Sn("/streams/list",{cache:"no-store"})).json();if(!Array.isArray(n.streams))throw new Error("invalid_stream_response");return ke.data=n,ke.at=Date.now(),n}let ke={data:null,play:!1},Bl='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.3 3 3 6.4v13.3h4.6V22h2.6l2.4-2.3h3.7l5-4.9V3zm15.4 11.1-2.9 2.8h-4.6l-2.4 2.3v-2.3H5.9V4.7h13.8z"/><path d="M16.9 7.6h-1.7v4.9h1.7zm-4.6 0h-1.7v4.9h1.7z"/></svg>',Tl='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/></svg>',Vr=e=>e==="youtube"?Tl:Bl;function Er(e,n){return e.avatar&&en(e.avatar)?`<img class="${n}" src="${d(en(e.avatar))}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<span class="${n} strini">${d((e.name||"?").slice(0,1).toUpperCase())}</span>`}function Cl(){let e=new Set([location.hostname]);try{for(let n of Array.from(location.ancestorOrigins||[]))e.add(new URL(n).hostname)}catch{}return[...e].filter(Boolean).map(n=>"parent="+encodeURIComponent(n)).join("&")}function Rd(e){let n=Math.max(1,Math.round((Date.now()-e)/6e4));return n<60?`${n} ${L==="ru"?"мин":"min"}`:`${Math.floor(n/60)} ${L==="ru"?"ч":"h"} ${n%60} ${L==="ru"?"мин":"min"}`}let dn=e=>e.platform+":"+(e.channel||e.url);function Dl(e,n){let t=!!location.hostname&&location.protocol==="https:"&&e.platform==="twitch"&&!!e.channel;if(t&&(e.live||ke.play===dn(e)))return`<div class="strplayer"><iframe src="${`https://player.twitch.tv/?channel=${encodeURIComponent(e.channel)}&${Cl()}&muted=true&autoplay=true`}" title="${d(e.name)} — Twitch" allowfullscreen allow="autoplay; fullscreen" loading="lazy"></iframe></div>`;let s=e.live&&e.thumb&&en(e.thumb)?`style="background-image:url(${d(JSON.stringify(en(e.thumb)))})"`:"",r=e.unknown??n.unknown;return`<div class="strplayer strcover${e.live?" on":""}" ${s}>
      <div class="strcov-in">
        ${Er(e,"strava big")}
        <div class="strcov-t"><b>${d(e.name)}</b>
          ${e.live?`<span class="strlive">${a("str.liveLead")}${e.viewers!=null?" · "+a("str.viewers",{n:e.viewers}):""}</span>${e.title?`<span class="strtitle">${d(e.title)}</span>`:""}`:`<span class="strtitle">${d(e.note||a(r?"str.unknownLead":"str.offlineLead"))}</span>`}</div>
        <div class="strbtns">${t?`<button type="button" class="btn primary strplay" data-strplay><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>${a(e.live?"str.watch":"str.watchOffline")}</button>`:""}
          <a class="btn ghost strtw" href="${d(en(e.url))}" target="_blank" rel="noopener">${Vr(e.platform)}${a(e.platform==="twitch"?"str.openTwitch":"str.openChannel")}</a></div>
      </div>
    </div>`}function Vl(e,n,t){let s=e.live?`<span class="strdot"></span>${e.viewers!=null?a("str.viewers",{n:e.viewers}):a("str.live")}`:`<span class="muted small">${a(e.unknown??t.unknown?"str.unknown":"str.offline")}</span>`;return`<div class="strrow${e.live?" on":""}${e===n?" cur":""}">
      <button type="button" class="strsel" data-strsel="${d(dn(e))}" aria-pressed="${e===n}">
        ${Er(e,"strava")}
        <span class="strn"><b>${d(e.name)}</b><small>${e.live?d(e.title||a("str.liveLead")):d(e.note||(e.auto?a("str.found"):e.platform==="twitch"?"twitch.tv/"+e.channel:e.url.replace(/^https:\/\/(www\.)?/,"")))}</small></span>
        <span class="strst">${s}</span>
      </button>
      <a class="strpf ${d(e.platform)}" href="${d(en(e.url))}" target="_blank" rel="noopener" title="${d(a(e.platform==="twitch"?"str.openTwitch":"str.openChannel"))}" aria-label="${d(e.name)} — ${d(a(e.platform==="twitch"?"str.openTwitch":"str.openChannel"))}">${Vr(e.platform)}</a>
    </div>`}async function Za(e,n){if(!e)return;let t=await Pl(),s=(t.streams||[]).filter(Boolean);if(e.isConnected===!1)return;if(!s.length){e.innerHTML=`<div class="empty">${a("str.empty")}</div>`;return}let r=s.find(u=>dn(u)===ke.sel);r||(r=s.find(u=>u.live)||s[0],ke.sel=dn(r));let o=s.indexOf(r),i=dn(r)+"|"+(r.live||ke.play===dn(r)?"play":"cover"),l=s.length>1?`<div class="strnav">
      <button type="button" class="chipbtn" data-strnav="-1" aria-label="${d(a("str.prev"))}">‹</button>
      <span class="strnav-t">${r.live?'<span class="strdot"></span>':""}<b>${d(r.name)}</b><span class="muted small">${a("str.of",{a:o+1,b:s.length})}</span></span>
      <button type="button" class="chipbtn" data-strnav="1" aria-label="${d(a("str.next"))}">›</button></div>`:"",c=s.map(u=>Vl(u,r,t)).join(""),g=e.querySelector(".strstage");if(n&&g&&ke.shown===i?(e.querySelector(".strnavwrap").innerHTML=l,e.querySelector(".strlist").innerHTML=c):(e.innerHTML=`<div class="strnavwrap">${l}</div><div class="strstage">${Dl(r,t)}</div>
      <div class="strlist">${c}</div><p class="muted small strjoin">${a("str.join")}</p>`,ke.shown=i),!e.querySelectorAll)return;let h=u=>{ke.sel=dn(u),Za(e)};e.querySelectorAll("[data-strnav]").forEach(u=>u.onclick=()=>h(s[(o+ +u.dataset.strnav+s.length)%s.length])),e.querySelectorAll("[data-strsel]").forEach(u=>u.onclick=()=>{let f=s.find(y=>dn(y)===u.dataset.strsel);f&&f!==r&&h(f)});let p=e.querySelector("[data-strplay]");p&&(p.onclick=()=>{ke.play=dn(r),Za(e)}),clearInterval(ke.timer),ke.timer=setInterval(()=>{if(e.isConnected===!1)return clearInterval(ke.timer);ke.at=0,Za(e,!0).catch(()=>{})},9e4)}async function El(e){let n=((await ue("streamers")).list||[]).map(r=>Object.assign({},r)),t=["twitch","youtube","kick"],s=()=>{e.innerHTML=`<div class="sec-h"><h2>${a("adm.st.title")}</h2></div><p class="muted small">${a("adm.st.hint")}</p>
      <section class="panel mgbox mgst">
        ${n.map((o,i)=>`<div class="strow" data-i="${i}"><span class="strnum">${i+1}</span>
          <label class="tf"><span>${a("adm.st.platform")}</span><select data-f="platform">${t.map(l=>`<option value="${l}"${l===o.platform?" selected":""}>${l==="other"?"—":l[0].toUpperCase()+l.slice(1)}</option>`).join("")}</select></label>
          <label class="tf"><span>${a("adm.st.channel")}</span><input data-f="channel" maxlength="60" value="${d(o.channel||o.url||"")}" placeholder="${a("adm.st.channelPh")}"></label>
          <label class="tf"><span>${a("adm.st.name")}</span><input data-f="name" maxlength="40" value="${d(o.name||"")}"></label>
          <label class="tf"><span>${a("adm.st.note")}</span><input data-f="note" maxlength="120" value="${d(o.note||"")}" placeholder="${a("adm.st.notePh")}"></label>
          <span class="stbtn">${i?`<button type="button" class="btn ghost2 small" data-up title="${a("adm.st.up")}">↑</button>`:""}<button type="button" class="btn ghost2 small" data-del title="${a("adm.st.del")}">✕</button></span></div>`).join("")||`<p class="muted">${a("str.empty")}</p>`}
        <div class="mgsave"><button type="button" class="btn ghost2" data-add>+ ${a("adm.st.add")}</button><span class="mgerr" role="alert"></span><button type="button" class="btn primary" data-save>${a("adm.save")}</button></div>
      </section>`;let r=()=>e.querySelectorAll(".strow").forEach(o=>{let i=n[+o.dataset.i];o.querySelectorAll("[data-f]").forEach(l=>{i[l.dataset.f]=l.value.trim()})});e.querySelectorAll(".strow").forEach(o=>{let i=+o.dataset.i,l=o.querySelector("[data-del]");l&&(l.onclick=()=>{r(),n.splice(i,1),s()});let c=o.querySelector("[data-up]");c&&(c.onclick=()=>{r(),[n[i-1],n[i]]=[n[i],n[i-1]],s()})}),e.querySelector("[data-add]").onclick=()=>{r(),n.push({platform:"twitch",channel:"",name:"",note:""}),s()},e.querySelector("[data-save]").onclick=async()=>{r();let o=n.map(i=>/^https:\/\//i.test(i.channel)&&!/twitch\.tv|kick\.com|youtube\.com/i.test(i.channel)?Object.assign({},i,{url:i.channel,channel:""}):i);try{n=(await ue("streamers",{list:o})).list.map(i=>Object.assign({},i)),ke.data=null,Q(a("adm.st.saved")),s()}catch(i){e.querySelector(".mgerr").textContent=Ue(i)}}};s()}let ye={list:[],open:!1,timer:0},es="newsSeen",Gr=30*864e5,Gl='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v3.2L4.5 15.5h15L18 12.2V9a6 6 0 0 0-6-6z" fill="currentColor"/><path d="M9.5 18a2.5 2.5 0 0 0 5 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',ma=()=>+C.get(es)||0,ns=()=>!!(Z.user&&["admin","owner"].includes(Z.user.role));function Wl(){let e=ma(),n=Date.now();return ye.list.filter(t=>t.id>e&&n-t.at<Gr).length}function Qa(){let e=m("#newsbell");if(!e)return;let n=Wl();e.querySelector(".nbadge").textContent=n>9?"9+":n?String(n):"",e.classList.toggle("has",n>0),e.setAttribute("aria-label",n?a("news.unread",{n}):a("news.title")),e.title=a("news.title")}function xl(e,n){return`<article class="nitem${n?" fresh":""}"><header><b>${d(e.title)}</b>${ns()?`<button type="button" class="cdel" data-ndel="${e.id}" title="${d(a("news.delete"))}">✕</button>`:""}</header>
    ${e.body?`<p>${d(e.body).replace(/\n/g,"<br>")}</p>`:""}<footer class="muted small">${d(le(new Date(e.at).toISOString()))}</footer></article>`}function Xa(){let e=m("#newspop");if(!e)return;let n=+e.dataset.seen||0;e.innerHTML=`<div class="nhead"><b>${a("news.title")}</b><button type="button" class="cdel" data-nclose aria-label="${d(a("news.close"))}">✕</button></div>
    ${ns()?`<form class="nform"><input name="title" maxlength="120" required placeholder="${d(a("news.newTitle"))}" aria-label="${d(a("news.newTitle"))}"><textarea name="body" maxlength="4000" rows="3" placeholder="${d(a("news.newBody"))}" aria-label="${d(a("news.newBody"))}"></textarea><div class="nfrow"><span class="cherr small" role="status"></span><button class="btn primary" type="submit">${a("news.publish")}</button></div></form>`:""}
    <div class="nlist">${ye.list.length?ye.list.map(s=>xl(s,s.id>n)).join(""):`<p class="muted small nempty">${a("news.empty")}</p>`}</div>`,e.querySelector("[data-nclose]").onclick=()=>zn(!1),e.querySelectorAll("[data-ndel]").forEach(s=>s.onclick=async()=>{let r=await re("/chat/news/delete",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:+s.dataset.ndel})}).catch(()=>null);r&&r.ok&&(ye.list=(await r.json()).news||ye.list,Xa(),qn())});let t=e.querySelector(".nform");t&&(t.onsubmit=async s=>{s.preventDefault();let r=t.querySelector(".cherr"),o=await re("/chat/news",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:t.title.value.trim(),body:t.body.value.trim()})}).catch(()=>null);o&&o.ok?(ye.list=(await o.json()).news||[],C.set(es,String(ye.list[0]?.id||ma())),Xa(),Qa(),qn()):r.textContent=a("chat.err.other")})}function zn(e){let n=m("#newspop"),t=m("#newsbell");if(!(!n||!t)&&(ye.open=e,n.hidden=!e,t.setAttribute("aria-expanded",String(e)),e)){n.dataset.seen=String(ma()),Xa();let s=ye.list[0];s&&s.id>ma()&&C.set(es,String(s.id)),Qa(),qn()}}async function Wr(){try{let e=await re("/chat/news",{headers:{Accept:"application/json"}});if(!e.ok)return;ye.list=(await e.json()).news||[],Qa(),qn(),ye.open&&Xa()}catch{}}function xr(){if(m("#newsbell"))return Qa(),qn();let e=document.createElement("button"),n=document.createElement("div");e.type="button",e.id="newsbell",e.className="newsbell",e.setAttribute("aria-haspopup","dialog"),e.setAttribute("aria-controls","newspop"),e.setAttribute("aria-expanded","false"),e.innerHTML=Gl+'<span class="nbadge"></span>',n.id="newspop",n.className="newspop",n.hidden=!0,n.setAttribute("role","dialog"),n.setAttribute("aria-label",a("news.title")),document.body.append(e,n),e.onclick=()=>zn(!ye.open),document.addEventListener("pointerdown",t=>{ye.open&&!n.contains(t.target)&&!e.contains(t.target)&&zn(!1)},!0),document.addEventListener("keydown",t=>{ye.open&&t.key==="Escape"&&(zn(!1),e.focus())}),Wr(),clearInterval(ye.timer),ye.timer=setInterval(()=>document.hidden||Wr(),3e5)}function qn(){let e=m("#d2news");if(!e)return;let n=ye.list.slice(0,3),t=ma(),s=Date.now(),r=ns();if(e.hidden=!n.length&&!r,e.hidden)return void(e.innerHTML="");e.innerHTML=`<div class="sec-h"><h2>${a("news.title")}</h2><button type="button" class="linkbtn" data-nall>${a(r?"news.manage":"news.all")}</button></div>
    <div class="d2newsrow">${n.length?n.map(o=>{let i=o.id>t&&s-o.at<Gr,l=o.body.length>160?o.body.slice(0,157).trimEnd()+"…":o.body;return`<article class="panel d2ncard${i?" fresh":""}" data-nopen tabindex="0">${i?`<span class="d2nnew">${a("news.new")}</span>`:""}<h3>${d(o.title)}</h3>${l?`<p>${d(l).replace(/\n/g,"<br>")}</p>`:""}<time class="muted small">${d(le(new Date(o.at).toISOString()))}</time></article>`}).join(""):`<button type="button" class="panel d2ncard d2nadd" data-nall><b>＋</b><span>${a("news.addFirst")}</span></button>`}</div>`,e.querySelectorAll("[data-nall],[data-nopen]").forEach(o=>{o.onclick=i=>(i.stopPropagation(),zn(!0)),o.onkeydown=i=>i.key==="Enter"&&zn(!0)})}function Ln(){document.documentElement.lang=L,Ho();let e=he();m("#nav").innerHTML=dl(["home","ladder","matches","tournaments","stats","races","lab","labstats","discord"]),ul();let n=m("#login"),t=m("#userchip");if(n){let r=!Z.user&&(Z.available||!1);n.hidden=!r,n.textContent=a("cab.bnetShort"),n.href=ws()}let s=m("#adminbtn");!s&&t&&(s=document.createElement("a"),s.id="adminbtn",s.className="chipbtn adminbtn",s.href="/admin",t.parentNode.insertBefore(s,t)),s&&(s.hidden=!On(),s.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/></svg><span>${a("adm.short")}</span>`,s.title=a("adm.title")),t&&(t.hidden=!Z.user,Z.user&&(t.href=P("player",Z.user.battletag),t.innerHTML=`<span class="dot-me on"></span>${z(Z.user.battletag)}`,t.title=a("cab.myProfile"))),m("#lang").textContent=a("langBtn"),m("#lang").title=a("langTitle"),m("#lang").setAttribute("aria-label",a("langTitle")),m("#theme").innerHTML={system:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',light:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',dark:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>'}[ae],m("#theme").title=a("theme."+ae),m("#theme").setAttribute("aria-label",a("theme."+ae)),cl(),m("#foot").innerHTML=`<span>${a("common.footer")}</span><span class="links">
    <a href="/guide">${a("nav.guide")}</a>
    <a href="${Kt}" target="_blank" rel="noopener">${a("common.ourDiscord")}</a>
    <a href="https://discord.gg/y9JuVjhJZA" target="_blank" rel="noopener">${a("common.discord")}</a>
    <a href="https://w3battle.net/exports/daily/" target="_blank" rel="noopener">${a("common.exports")}</a></span>`,Or()}function Or(){let e=_.current==="lab"&&He().startsWith("/lab/stats")?"labstats":{match:"matches",player:"ladder",race:"races",tournament:"tournaments"}[_.current]||_.current,n=m("#adminbtn");n&&(_.current==="admin"?n.setAttribute("aria-current","page"):n.removeAttribute("aria-current")),document.querySelectorAll("#nav a").forEach(t=>{t.dataset.k===e?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")})}function _(){let e=location.pathname.replace(/^\/+/,""),[n,...t]=e.split("/").map(o=>{try{return decodeURIComponent(o)}catch{return o}}),s={"":"home",ladder:"ladder",matches:"matches",match:"match",player:"player",races:"races",race:"race",stats:"stats",guide:"guide",me:"me",forum:"forum",admin:"admin",tournaments:"tournaments",tournament:"tournament",lab:"lab"}[n]||"home";_.current=s,W.onUpdate=null,Or();let r={ladder:a("nav.ladder"),matches:a("nav.matches"),match:a("nav.matches"),player:t[0]||"",races:a("nav.races"),race:t[0]&&H.races[t[0]]?x(t[0]):a("nav.races"),stats:a("nav.stats"),guide:a("nav.guide"),me:a("nav.me"),forum:a("nav.forum"),admin:a("adm.title"),tournaments:a("nav.tournaments"),tournament:a("nav.tournaments"),lab:t[0]==="stats"?a("nav.labstats"):a("nav.lab")};document.title=s==="home"?"W3Battle — Survival Chaos Reborn":`${r[s]} — W3Battle`,window.scrollTo(0,0),Promise.resolve(ie[s](...t)).catch(()=>{_.current===s&&(T.innerHTML='<div class="wrap"><main class="page">'+de()+"</main></div>")})}_.current="home",document.addEventListener("click",e=>{let n=e.target.closest("tr[data-go]");n&&!e.target.closest("a,button")&&be(n.dataset.go)}),document.addEventListener("keydown",e=>{let n=e.target.closest&&e.target.closest("tr[data-go]");n&&e.key==="Enter"&&be(n.dataset.go)}),m("#lang").onclick=()=>{L=L==="ru"?"en":"ru",C.set("lang",L),Ln(),_()},m("#theme").onclick=()=>{ae=Se[(Se.indexOf(ae)+1)%3],C.set("theme",ae),Le(),Ln()};let as=()=>{if(!(ne.on&&document.startViewTransition&&!Ka()))return _();let e=document.startViewTransition(_);e.ready.catch(()=>{}),e.finished.catch(()=>{})};function Fr(){return/^#\//.test(location.hash)?(history.replaceState(null,"",location.hash.slice(1).replace(/[?#].*$/,"")+location.search),!0):!1}Fr(),window.addEventListener("w3l:route",as),window.addEventListener("popstate",as),window.addEventListener("hashchange",()=>{Fr()&&as()}),document.addEventListener("click",e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let n=e.target.closest&&e.target.closest("a[href]");if(!n||n.target&&n.target!=="_self"||n.hasAttribute("download"))return;let t=n.getAttribute("href");rs(t)&&(e.preventDefault(),be(t))});let ts=0;new MutationObserver(()=>{ts||(ts=requestAnimationFrame(()=>{ts=0,jo(T),rt.hydrate(document)}))}).observe(document.body,{childList:!0,subtree:!0}),setInterval(()=>{if($s(),!document.hidden&&["home","matches"].includes(_.current)&&!(document.activeElement&&/INPUT|SELECT/.test(document.activeElement.tagName))){if(W.loading&&!W.done)return;W.loading=null,pe=null;try{sessionStorage.removeItem("lb")}catch{}me().then(()=>{_.current==="home"&&ie.home()}).catch(()=>{})}},12e4),Promise.allSettled([Io(),No(),$s(),ir()]).then(()=>{Ln(),xr(),/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||"")||_()}),setTimeout(()=>{De().catch(()=>{}),me().catch(()=>{})},300),document.addEventListener("error",e=>{let n=e.target;n?.matches?.("img.cflag")&&(n.hidden=!0)},!0),Ln(),_(),xr()})();})();
