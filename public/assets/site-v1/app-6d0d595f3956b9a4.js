(()=>{var Hn={tour:{title:"Tournaments",sub:"Brackets, results and past tournaments",create:"Create tournament",all:"All tournaments",none:"No tournaments yet.",notFound:"Tournament not found.",noService:"Tournaments will work once the auth service (with tournaments.js) is installed on the server.",f:{all:"All",running:"Live",registration:"Registration",finished:"Finished"},st:{registration:"Registration",upcoming:"Upcoming",running:"Live",finished:"Finished",cancelled:"Cancelled"},tabs:{info:"Info",bracket:"Bracket",table:"Standings",log:"Log",manage:"Manage"},se:"Single Elimination",lobby4:"4-player lobbies",adv2short:"top 2 advance",nPlayers:"{n} players",registered:"registered",lobbiesPlayed:"{a} / {b} lobbies played",k:{format:"Bracket",players:"Players",games:"Games",advance:"Advance",rounds:"Rounds",seeding:"Seeding",map:"Map",title:"Title",size:"Max players",lobbySize:"Players per lobby",tours:"Rounds",finalTop:"Final for the best after the rounds",groupGames:"Games per group",qual:"Qualify from group",points:"Points per place",pointsFull:"Points per lobby place (1st, 2nd, …)"},advN:"{n} per lobby",seed:{mmr:"by MMR",random:"random",order:"sign-up order"},champion:"Champion",firsts:"first places",firstsShort:"1st places",seedL:"seed",daysShort:"d",lasted:"duration",path:"Road to the title",gameN:"game #{n}",placeN:"{n} place",beat:"opponents",allPlaces:"All {n} places",prizewinners:"Prize winners",medal:{"1":"Gold","2":"Silver","3":"Bronze"},final:"Final",round:"Round {n}",ofRounds:"of {n}",lobbiesLeft:"Lobbies left to play: {n}",openBracket:"Open bracket",regOpen:"Registration open",startsAt:"Starts {d}",noDate:"Start date TBA",in:"in {d}",join:"Join",leave:"Leave",youIn:"You are in",full:"Full",loginToJoin:"Sign in with Battle.net to join.",participants:"Players",dates:"Dates",start:"Start",end:"End",created:"created {d}",startedAt:"started {d}",organizer:"Organizer",prizeFund:"Prize fund",noPrizes:"No prizes listed.",sponsors:"Sponsors",about:"About",rules:"Rules",noBracket:"The bracket appears after the start: {n} rounds, {l} lobbies in the first.",lobbiesN:"{n} lobbies",waiting:"waiting",pending:"not played",tbd:"Awaiting winners",bracketHint:"Green players advance ({n} per lobby). Game numbers link to the match page.",enterResult:"Enter result",editResult:"Edit result",resHint:"Pick each player's place. If the next round has no results yet, it is rebuilt.",gameNum:"Game number",clearResult:"Reset",place:"Place",player:"Player",reached:"Reached",prize:"Prize",playing:"playing",placeInLobby:"{n} in lobby",tableNote:"Final places appear after the final. Eliminated players are already placed.",regAt:"Joined",noPlayers:"Nobody has joined yet.",ev:{create:"Tournament created",edit:"Settings changed",join:"Joined",leave:"Left",add:"Player added",remove:"Player removed",open:"Registration opened",close:"Registration closed",start:"Tournament started",unstart:"Start undone",result:"Lobby result",clear:"Result reset",finish:"Tournament finished",cancel:"Tournament cancelled",reopen:"Reopened for edits"},state:"State",settings:"Tournament settings",newT:"New tournament",a:{open:"Open registration",close:"Close registration",start:"Start ({n} players)",unstart:"Undo start",reopen:"Reopen for edits",cancel:"Cancel tournament",delete:"Delete"},planNote:"After the start: lobbies per round {p} ({n} rounds). Snake seeding keeps strong players apart.",prizeN:"Prize for place {n}",sponsorsPh:"comma-separated",lockedNote:"Size, seeding and advance cannot change after the start.",addPlayer:"Add",saved:"Saved",err:{not_signed_in:"Sign in with Battle.net.",forbidden:"Only the site team can do this.",closed:"Registration is closed.",full:"All slots are taken.",muted:"You are muted and cannot join.",short_title:"Title is too short.",bad_state:"Not available right now.",few_players:"At least 2 players are needed.",has_results:"Results exist — cannot undo the start.",bad_places:"Places must be unique: 1, 2, 3, 4.",next_has_results:"The next round already has results — reset them first.",bad_battletag:"Enter a full BattleTag, e.g. Name#1234.",already:"Already registered.",size_too_small:"More players are registered than slots.",preview:"Changes are not saved in the preview.",other:"Something went wrong. Try again."},fmt:{se:"Single Elimination",swiss:"Swiss",groups:"Groups + playoff"},fmtDesc:{se:"Knockout: the best of each lobby advance until the final.",swiss:"Everyone plays every round. Points per place; each round groups players with similar points.",groups:"Groups play several games among themselves; the best go to a knockout playoff."},toursN:"{n} rounds",lobbyK:"{k}-player lobbies",finalTopK:"top-{k} final",groupsOf:"groups of {k}",gamesN:"{n} games per group",qualN:"top {n} qualify",stg:{se:"Round",final:"Final",swiss:"Round",group:"Groups, game"},tourN:"Round {n}",groupGame:"Groups · game {n}",playoffN:"Playoff · round {n}",roundOf:"stage {a} of {b}",groupL:"Group {g}",gamesPlayed:"{a}/{b} games",pts:"Pts",bye:"advances without playing",noBracket2:"The bracket appears after the start. Plan: {p}.",hintSwiss:"Points per place: {p}. Each next round is built by points — leaders face leaders.",hintGroups:"Top {q} of each group by points go to the playoff. In the playoff, {n} per lobby advance.",planFor:"Plan for {n} players",lobbiesTotal:"lobbies in total: {n}",planNow:"Registered now {n}: {p}"},d2:{try:"New design",tryHint:"Preview the new site design (beta). One click to switch back.",back:"Back to old design",backShort:"Old design",backHint:"Return to the previous look",ng:{play:"Play",know:"Learn",community:"Community"},search:"Search",palPh:"Player, game number, tournament, race or page",palHint:"↑↓ to pick, Enter to open, Esc to close",palNone:"Nothing found. Try the name without #number.",pg:{game:"Games",player:"Players",tour:"Tournaments",race:"Races",page:"Pages",forum:"Forum"},game:"Game",searchForum:"Search the forum for “{q}”",heroTitle:"Survival Chaos Reborn",heroLead:"Four bases, waves to the centre, one survivor. Ladder, seasons, tournaments and a breakdown of every Survival Chaos Reborn game hosted in Ladder mode.",ctaLadder:"Season ladder",findPlayer:"Find a player",lastBattle:"Last battle",loadingBattle:"Loading the last battle…",openMatch:"open match",season:"Season",seasonTable:"Full season table",forumNew:"New on the forum",leaders:"All-time leaders",recent:"Recent battles",noData:"No data yet.",form:"Form",skin:"Style",skins:{red:"Red",white:"Light",map:"War map"},skinHint:"Switch the new design style",keys:"Keyboard shortcuts",or:"or",close:"Close"},str:{title:"Survival Chaos streamers",all:"Twitch",live:"Live",offline:"Offline",viewers:"{n} viewers",watch:"Watch the stream",openTwitch:"Open on Twitch",offlineLead:"Offline right now — follow so you never miss a stream.",liveLead:"Live now",since:"live for {t}",previewNote:"The Twitch player does not run in the preview — on w3ladder.net the stream plays right on the home page.",empty:"No streamers yet.",unknown:"Channel",unknownLead:"Could not check whether the stream is live. Open the channel on Twitch.",previewLead:"The preview cannot check the stream. On w3ladder.net the status and the stream itself show right here.",found:"found automatically",join:"Streaming Survival Chaos? Message the admins and we will add you."}};var Ln={replay:{col:"Replay",dl:"Download replay",get:"Download replay of game #{n}",none:"No replay saved",mb:"MB",kb:"KB"},forum:{title:"Forum",sub:"Guides, balance, game reviews and the Survival Chaos community",crumbs:"Forum navigation",search:"Search the forum",searchT:"Forum search",find:"Search",topics:"topics",posts:"posts",members:"members",replies:"Replies",topic:"Topic",lastPost:"Last post",section:"Section",nTopics:"{n} topics",nPosts:"{n} posts",noTopics:"No topics yet",noTopicsYet:"No topics in this section yet. Start the first one!",noPosts:"No posts yet.",latest:"Latest posts",re:"Re:",stats:"Forum stats",onlineNow:"Online now",nobody:"no registered users",andGuests:"and {n} guests",ro:"read only",roNote:"Moderators start topics here; signed-in players can reply.",pinned:"Pinned",locked:"Locked",pages:"pages",newTopic:"New topic",create:"Create topic",reply:"Reply",send:"Send",save:"Save",cancel:"Cancel",quote:"Quote",edit:"Edit",delete:"Delete",delTopic:"Delete topic",sure:"Really delete?",edited:"edited",wrote:"wrote:",spoiler:"Spoiler",mod:"Moderator",since:"Member since",lockedNote:"This topic is locked.",modTools:"Moderation:",pin:"Pin",unpin:"Unpin",lock:"Lock",unlock:"Unlock",moveTo:"Move to",titlePh:"Topic title",textPh:"Your message… Link a game: #293",text:"Text",format:"Formatting",preview:"Preview",empty:"Nothing yet",linkText:"link text",tb:{b:"Bold (Ctrl+B)",i:"Italic (Ctrl+I)",u:"Underline (Ctrl+U)",s:"Strikethrough",quote:"Quote",spoiler:"Spoiler",url:"Link",code:"Code"},hint:"Formatting: [b]bold[/b], [i]italic[/i], [quote]quote[/quote], [spoiler]hidden[/spoiler], [url=https://…]link[/url]. A game number like #293 becomes a link. Ctrl+Enter sends.",loginToWrite:"Everyone can read the forum; signed-in Battle.net players can post.",loginToTopic:"Sign in with Battle.net to start a topic or reply.",noService:"The forum will work once the auth service (folder auth) with forum.js is installed on the server.",notFound:"Topic or section not found.",toIndex:"Forum home",found:"Found: {n}",nothing:"Nothing found. Try other words.",err:{not_signed_in:"Sign in with Battle.net.",too_fast:"Slow down: wait a few seconds.",muted:"A moderator has muted you for now.",locked:"The topic is locked.",read_only:"Only moderators start topics here.",short_title:"Title is too short (at least 3 characters).",empty:"The message is empty.",forbidden:"You cannot do that.",bad_origin:"Request rejected. Reload the page.",preview:"Not available in the preview.",other:"Something went wrong. Try again."}},adm:{title:"Admin panel",short:"Admin",eyebrow:"Site management",needLogin:"Sign in with Battle.net. The admin panel is for owners, admins and moderators.",noAccess:"Your account has no access to the admin panel. Owners and admins grant roles.",noService:"The admin panel will work once the auth service (with admin.js) is installed on the server.",tabs:{overview:"Overview",staff:"Team",users:"Players",forum:"Forum",chat:"Chat",log:"Log",tours:"Tournaments",season:"Seasons",streams:"Streamers"},role:{owner:"Owner",admin:"Admin",moderator:"Moderator"},roleDesc:{owner:"Full access. Grants and removes admins. Set in the server config (ADMINS); cannot be removed from the site.",admin:"Grants moderators, edits forum sections, bans permanently, clears a player's chat. Plus everything a moderator can do.",moderator:"Deletes chat and forum posts, pins, locks and moves topics, mutes for up to 30 days."},ov:{users:"players on the site",usersSub:"visited today: {a} · new: {b}",online:"online now",onlineSub:"players: {a} · guests: {b}",topics:"forum topics",posts:"posts: {n}",chat:"chat messages today",staff:"team members",mutes:"active mutes and bans"},manage:"Manage",lastActions:"Recent actions",logEmpty:"No actions yet.",addTitle:"Add to the team",btPh:"BattleTag, e.g. Name#1234",roleCol:"Role",grant:"Grant",addHint:"Suggestions are players who have signed in. You can also add someone who has not: the role applies after their first sign-in.",player:"Player",grantedBy:"Granted by",seen:"Last seen",since:"Member since",remove:"Remove",sure:"Sure?",fixed:"set in the server config",notRegistered:"never signed in",search:"Search by BattleTag",sort:"Sort",total:"Total: {n}",noUsers:"Nobody found.",uf:{all:"All",online:"Online",staff:"Team",muted:"Muted & banned"},us:{seen:"Recently seen",since:"Newest",posts:"Most posts",name:"By name"},forumPosts:"Forum",chatMsgs:"Chat",status:"Status",banned:"Banned",mutedUntil:"Muted until {d}",by:"by",muteBtn:"Mute",unmute:"Unmute",muteFor:"Mute {n}",reason:"Reason",reasonPh:"Reason (visible to the team)",apply:"Apply",muteHint:"A mute blocks posting in the chat and on the forum. The player can still read the site. Permanent bans are for admins and owners.",dur:{"15m":"15 min","1h":"1 hour","1d":"1 day","7d":"7 days","30d":"30 days",forever:"Forever"},sections:"Forum sections",sectionsHint:"Edit names, order (arrows), icons and read-only. Changes go live after Save.",sectionsNoRight:"Admins and owners edit sections.",addCat:"Category",addSec:"Add section",newCat:"New category",newSec:"New section",catName:"Category name",catNameEn:"English name",catNotEmpty:"Remove its sections first",secTitle:"Section name",secDesc:"Description",icon:"Icon",ro:"read only",up:"Up",down:"Down",delete:"Delete",new:"new",moveTopics:"Removed sections have topics. Move them to:",reset:"Discard changes",save:"Save",icons:{news:"News",rules:"Rules",talk:"Talk",guide:"Guides",balance:"Balance",replay:"Replays",report:"Reports",bug:"Bugs",offtop:"Off-topic"},recentPosts:"Latest forum posts",postSearch:"Search text or author",open:"Open",chatTitle:"Chat",chatHint:"last 300 messages, newest first",clearAll:"Clear all",clearHint:"Delete all chat messages by this player",logSearch:"Search the log",when:"When",who:"Who",action:"Action",target:"Whom",details:"Details",act:{role_admin:"made admin",role_moderator:"made moderator",role_remove:"removed from team",mute:"muted",unmute:"unmuted",ban:"banned",chat_delete:"deleted a chat message",chat_clear:"cleared player chat",forum_pin:"pinned a topic",forum_unpin:"unpinned a topic",forum_lock:"locked a topic",forum_unlock:"unlocked a topic",forum_move:"moved a topic",forum_delete:"deleted a topic",forum_deltopic:"deleted a topic",forum_delpost:"deleted a post",forum_edit:"edited a post",forum_sections:"edited forum sections",tour_create:"created a tournament",tour_edit:"edited a tournament",tour_start:"started a tournament",tour_unstart:"reopened registration",tour_cancel:"cancelled a tournament",tour_reopen:"reopened a tournament",tour_finish:"finished a tournament",tour_delete:"deleted a tournament",season_prizes:"changed season prizes",streamers:"Streamers"},done:{role:"{n} is now {r}",removed:"{n} removed from the team",muted:"{n} muted",banned:"{n} banned",unmuted:"{n} unmuted",sections:"Sections saved",deleted:"Deleted",cleared:"Deleted messages: {n}"},err:{forbidden:"You lack the rights for this.",owner_fixed:"Owners can only be changed in the server config.",self:"You cannot change your own role.",bad_battletag:"Enter a full BattleTag, e.g. Name#1234.",bad_role:"Unknown role.",not_empty:"A removed section has topics — choose where to move them.",bad_section:"Every section needs a name.",bad_category:"Every category needs a name.",bad_sections:"At least one section is required.",preview:"Changes are not saved in the preview.",not_signed_in:"Sign in with Battle.net.",bad_origin:"Request rejected. Reload the page.",other:"Something went wrong. Try again."},toursBack:"All tournaments",manageT:"Manage",toursHint:"Only the owner, admins and moderators can create and run tournaments. Players see them on the Tournaments page and register there.",sp:{title:"Season prizes",hint:"Configure prizes for places 1–3: text and a note. Players with at least {n} games qualify.",for:"Season",default:"All seasons (default)",inherits:"No own prizes for this season — the defaults are shown. Edit and save to set its own.",text:"Prize",textPh:"Prize description",skin:"Skin",noSkin:"No skin",note:"Note",notePh:"Additional details",preview:"Players will see:",reset:"Use default prizes",saved:"Prizes saved"},st:{title:"Streamers on the home page",hint:"Configure channels on the home page. Stream status is shown only when supplied by the server.",name:"Name",platform:"Platform",channel:"Channel",channelPh:"e.g. kolman_74",note:"Caption",notePh:"e.g. “evening streams”",add:"Add streamer",del:"Remove",up:"Up",saved:"Streamer list saved"}}};var Cn={nav:{home:"Home",ladder:"Ladder",matches:"Game archive",stats:"Statistics",races:"Races",guide:"How to play",me:"My page",forum:"Forum",tournaments:"Tournaments"},theme:{system:"Theme: system",light:"Theme: light",dark:"Theme: dark"},langBtn:"RU",langTitle:"Переключить на русский",hero:{eyebrow:"Ranked games · Warcraft III Reforged",title:"Survival Chaos Reborn",lead:"Four fortresses, one survivor. Armies march on their own; your job is to pick the race, bonuses and heroes that outlast everyone else. Every Survival Chaos Reborn game hosted in Ladder mode counts toward the ladder.",play:"How to start playing",ladder:"Open the ladder",f:{matches:"matches played",players:"ranked players",today:"matches today",avg:"average game"}},credits:"Map by Stvel · version {v}",home:{top:"Leaders",all:"Full ladder",recent:"Latest matches",allm:"All matches",meta:"Races in form",allr:"All races",metaNote:"Win rate across matches with full statistics. Races played at least {n} times.",start:"Start in three steps",startAll:"Read more",rec:{stats:"With races and bonuses",all:"All"}},steps:["Launch Warcraft III Reforged and open the custom games list.","Find the <b>[RANKED] Survival Chaos</b> lobby hosted by our bot. The map downloads automatically.","Play the match to the end. Your result and MMR appear here a couple of minutes after the game."],ladder:{title:"Player ladder",sub:"MMR updates after every confirmed game. Select a player to open their profile.",search:"Search by name or BattleTag",allRegions:"All regions",rank:"#",player:"Player",region:"Region",mmr:"MMR",games:"Games",wins:"Wins",losses:"Losses",wr:"Win rate",prov:"placement",none:"No players found. Check the spelling.",prev:"Previous",next:"Next",page:"Page {p} of {n}",wl:"W – L",wlHint:"Wins – losses",country:"{c} (estimated from connection)",fav:"Races",favTip:"{n} games, {w} wins",favOne:"Race",favOneHint:"The race this player picks most often"},regions:{eu:"Europe",us:"Americas",kr:"Asia",cn:"China",unknown:"Unknown"},matches:{title:"Game archive",sub:"Every Survival Chaos Reborn game hosted in Ladder mode. Open a match to see races, bonuses and how it played out.",filter:"Search",all:"All statuses",more:"Show more",none:"No matches for this filter.",dur:"length",noStats:"no statistics received",lobbyHint:"Average current MMR of the players in this match",lobby:"Lobby MMR",matchup:"Race matchup",filterPh:"Name, BattleTag or game number",pickRace:"Pick a race",anyRace:"Any",slot:"Race {n}",allVer:"All versions",sort:"Sort",sorts:{new:"Newest first",old:"Oldest first",long:"Longest",short:"Shortest",mmr:"Strongest lobbies"},onlyStats:"Only with full statistics",reset:"Reset",found:"{n} of {m} matches",lobbyMin:"Lobby MMR from",lobbyMax:"Lobby MMR to",vTable:"Table",vCards:"Cards",per:"Per page",pages:"Pages",goto:"Go to page",go:"Go",allGames:"All games",colNum:"#",colDate:"Date",colPlayers:"Players",colGame:"Game",noStatsLong:"The map did not send races and bonuses for this game"},status:{validated:"Confirmed",pending:"Pending",void:"Void",untracked:"Unranked",disputed:"Disputed",reported:"Confirmed"},match:{back:"← All matches",place:"Place",player:"Player",race:"Race",bonus:"Bonuses",aura:"Aura",ult:"Ultimate",alive:"Alive",rerolls:"Rerolls",result:"Result",win:"Win",loss:"Loss",started:"Started",duration:"Duration",version:"Map version",status:"Status",timeline:"Game timeline",tlKey:"Key events",tlAll:"All events",tlAllPlayers:"All players",tlComplete:"Complete record",tlTruncated:"Record truncated: showing the events received",tlNone:"No timeline was received for this match.",from:"was: {r}",notFound:"Match not found. It may not be in the export yet.",noStats:"Detailed statistics are unavailable. Only recorded results are shown.",life:"How long each player lasted",rcPending:"after confirmation"},ev:{INITIAL_RACE:"Race",REPICK_RACE:"Race reroll",RACE_BAN:"Race ban",PICK_BONUS:"Bonus",PICK_AURA:"Aura",PICK_ULTIMATE:"Ultimate",USE_ULTIMATE:"Cast ultimate",UNIT_BUY:"Unit",HERO_BUY:"Hero",TOWER_UPGRADE:"Tower upgrade",BASE_UPGRADE:"Research",BONUS_UPGRADE:"Bonus upgrade",UP_BARRACK2:"Barracks lv 2",UP_BARRACK3:"Barracks lv 3",UP_BARRACK4:"Barracks lv 4",UP_FORT2:"Fortress lv 2",UP_FORT3:"Fortress lv 3",CANCEL_UPGRADE:"Research cancelled"},player:{back:"← Ladder",rank:"Rank",mmr:"MMR",games:"Games",wr:"Win rate",avgPlace:"Average place",races:"Favourite races",recent:"Matches",rivals:"Frequent opponents",notFound:"Player not found. Use the full BattleTag, like Name#1234.",played:"{n} games",wins:"{n} wins",vs:"{n} games",wl:"Wins – losses",avgAlive:"Average time alive",form:"Recent games",places:"Finishing places",bonuses:"Favourite bonuses",opp:"Opponent",together:"Games",score:"Score",scoreHint:"Score: how often the player finished above the opponent, and how often below.",mmrChart:"MMR history",needGames:"The chart appears after two confirmed games.",peak:"peak",week:"last 7 days",tabs:{history:"History",stats:"Statistics",rivals:"Opponents",info:"More info"},prevMmr:"Previous MMR",searchHist:"Search by opponent, race or game number",time:"Time",country:"Country",countryNote:"estimated from connection",first:"First game",last:"Last game",daysActive:"Days played",timePlayed:"Time in game",favAura:"Favourite aura",favUlt:"Favourite ultimate",rerolled:"Rerolled race",peakMmr:"Peak MMR (loaded history)"},races:{title:"Races",sub:"22 races across five factions. Descriptions come straight from map version 1.59; statistics come from played matches.",all:"All",picks:"picks",wr:"win rate",diff:"Difficulty",by:"Author: {a}",rw:"rework: {a}",back:"← All races",k:{picks:"Picks",wr:"Win rate",place:"Average place",alive:"Average time alive"},pop:{bonus:"Popular bonuses",aura:"Auras",ult:"Ultimates",hero:"Heroes"},recent:"Latest matches with this race",fewData:"Not much data yet; these numbers sharpen with every game.",wiki:"Full fortress, tower, unit and hero stats are in the wiki",wikiLink:"screborn.uk",vs:"Against other races",vsHint:"How often this race finished above the other race in the same game",vsGood:"Usually above",vsBad:"Usually below"},factions:{Alliance:"Alliance",Horde:"Horde",Chaos:"Chaos",Ancients:"Ancients",Neutral:"Neutral"},stats:{title:"Statistics",sub:"A summary of every Survival Chaos Reborn game hosted in Ladder mode.",k:{matches:"Matches",withStats:"With full statistics",players:"Players",avg:"Average length",rerolls:"Reroll their race"},raceTable:"Races",perDay:"Matches per day",hours:"Activity by hour",hoursNote:"Match start time in your time zone.",durHist:"Game length",durNote:"Minutes, matches with full statistics.",status:"Match status",auras:"Most picked auras",ults:"Most picked ultimates",col:{race:"Race",picks:"Picks",share:"Share",wins:"Wins",wr:"Win rate",place:"Avg place",places:"Places 1–4",alive:"Alive"},period:{"1":"24 hours","7":"7 days","30":"30 days",all:"All time"},ciHint:"95% likely the true win rate is between {a}% and {b}%",fewNote:"Only {n} matches have full statistics so far, so race and bonus numbers still move a lot. The bar under each win rate shows how much.",raceHint:"Sorting by win rate accounts for sample size",matrix:"Race vs race",matrixHint:"How often the row race finished above the column race in the same game",items:"Bonuses, auras and ultimates",itab:{bonus:"Bonuses",aura:"Auras",ult:"Ultimates"},minPicks:"Min. picks",shortNote:"Games under 5 minutes: {n}.",rerollT:"Does a race reroll help",rerollYes:"win rate after a reroll ({n})",rerollNo:"win rate without a reroll ({n})",mxCell:"{a} above {b} in {w} of {n}",mxLo:"more often below",mxHi:"more often above",mxN:"Faded cells have few games",noItems:"No data for this filter.",showAll:"Show all ({n})"},guide:{title:"How to play",sub:"Everything you need before your first ranked game."},common:{loading:"Loading…",error:"Could not load data. Refresh the page in a minute.",min:"min",ago:"ago",footer:"Survival Chaos Reborn is made by Stvel. This site tracks every Survival Chaos Reborn game hosted in Ladder mode.",discord:"Community Discord",exports:"Open data (JSON)",yes:"yes",loadingDays:"Loading history: {a} of {b} days. The list updates on its own."},cab:{title:"My page",create:"My page",open:"My page",itsMe:"This is me",you:"you",findMe:"Find me",hello:"Hi, {n}",local:"saved in this browser",public:"Public profile",change:"Switch player",of:"of {n}",toNext:"{n} MMR to #{r}",top1:"you are number one",toTop10:"{n} MMR to the top 10",inTop10:"You are in the top 10",lead:"{n} MMR ahead of {who}",notRanked:"This player is not on the ladder yet. Play a confirmed game and it will show up here.",today:"Last 24 hours",todayF:"wins: {w} · games this week: {n}",form:"Form",avgPlace:"average place {v}",bestRace:"Best race",worstRace:"Toughest race",raceF:"{n} games · avg place {p}",bestBonus:"Best bonus",nemesis:"Nemesis",noNemesis:"Nobody beats you more often",victim:"Favourite opponent",scoreF:"score {a}–{b}",alive:"Average time alive",aliveF:"how long your fortress stands",recent:"My latest games",all:"All games",noGames:"No games in the export yet.",needMore:"Needs more games",W:"W",L:"L",setupT:"Who are you?",setupP:"Pick your BattleTag and this page will track your progress: rank, MMR to the next step, best races and rivals.",privacy:"No password: your choice is stored only in this browser. Battle.net sign-in is coming later.",unranked:"not ranked",bnet:"Sign in with Battle.net",verified:"✓ Battle.net",viaBnet:"signed in with Battle.net",logout:"Sign out",or:"or without signing in",bnetWhy:"We only receive your BattleTag from Blizzard. Your password and email stay with Blizzard.",privacy2:"Without signing in, your choice is stored only in this browser and is not verified.",bnetShort:"Sign in · Battle.net",myProfile:"My profile",progress:"Your progress",loginP:"Sign in with Battle.net so the site knows your BattleTag: your profile and progress get marked, and you can write in the chat.",noService:"Battle.net sign-in is not enabled on the server yet."},reg:{yes:"Verified with Battle.net",no:"Has not signed in with Battle.net yet",since:"on the site since {d}",noShort:"Not verified",legOk:"verified",legNo:"not verified",count:"Verified: {a} of {b}",filter:"Show accounts",fAll:"All",fOk:"Verified",fNo:"Not verified",none:"No players with this status"},lo:{bonus:"Bonuses",aura:"Aura",ult:"Ultimate",noUlt:"none",reroll:"Reroll"},chat:{title:"Community chat",online:"online: {u} · guests: {g}",here:"Online now:",guests:"{n} guests",noneHere:"No registered players online, guests: {n}",empty:"No messages yet. Say hi!",ph:"Message…",send:"Send",loginToWrite:"Players signed in with Battle.net can write.",noService:"Chat starts working once the sign-in service (auth folder) is installed on the server.",preview:"Chat is off in this preview. On w3ladder.net every visitor sees the messages.",del:"Delete message",mute:"Mute for an hour",err:{too_fast:"Slow down: wait a couple of seconds.",muted:"A moderator has muted you for now.",not_signed_in:"Sign in with Battle.net.",empty:"The message is empty.",other:"Not sent. Try again."}},season:{tab:"Season",allTime:"All time",name:"Season {q}",now:"In progress",finished:"Finished",notYet:"Not started",months:{"1":"January – March","2":"April – June","3":"July – September","4":"October – December"},left:"{d}d {h}:{m}:{s} left",place:"{n} place",pts:"Points",counting:"Counting the season: {a} of {b} matches…",rule:"Season points start at {s}. At least {n} games are required. Seasons follow UTC quarters. Standings are calculated by the server.",futureNote:"The season starts on {d}.",noGames:"No confirmed games this season yet.",needMore:"{n} more games to qualify",unqualified:"Under {n} games — not qualified yet",based:"Based on {n} confirmed matches this season.",gain:"Gained",gainHint:"Points gained (+) or lost (−) this season relative to the starting {s}"}};var Bn={tour:{title:"Турниры",sub:"Сетки, результаты и архив прошлых турниров",create:"Создать турнир",all:"Все турниры",none:"Турниров пока нет.",notFound:"Турнир не найден.",noService:"Турниры заработают, когда на сервере будет установлен сервис auth (с файлом tournaments.js).",f:{all:"Все",running:"Идут",registration:"Регистрация",finished:"Завершённые"},st:{registration:"Регистрация",upcoming:"Скоро",running:"Идёт",finished:"Завершён",cancelled:"Отменён"},tabs:{info:"Информация",bracket:"Сетка",table:"Таблица",log:"Журнал",manage:"Управление"},se:"Олимпийка",lobby4:"лобби по 4 игрока",adv2short:"проходят двое",nPlayers:"{n} игроков",registered:"записались",lobbiesPlayed:"{a} / {b} лобби сыграно",k:{format:"Сетка",players:"Участники",games:"Игры",advance:"Дальше проходят",rounds:"Раундов",seeding:"Посев",map:"Карта",title:"Название",size:"Максимум участников",lobbySize:"Игроков в лобби",tours:"Туров",finalTop:"Финал для лучших после туров",groupGames:"Игр в группе",qual:"Выходят из группы",points:"Очки за места",pointsFull:"Очки за места в лобби (1-е, 2-е, …)"},advN:"{n} из лобби",seed:{mmr:"по MMR",random:"случайный",order:"по порядку записи"},champion:"Чемпион",firsts:"первых мест",firstsShort:"1-х мест",seedL:"посев",daysShort:"дн",lasted:"длился турнир",path:"Путь к титулу",gameN:"игра #{n}",placeN:"{n} место",beat:"соперники",allPlaces:"Все {n} мест",prizewinners:"Призёры",medal:{"1":"Золото","2":"Серебро","3":"Бронза"},final:"Финал",round:"Раунд {n}",ofRounds:"из {n}",lobbiesLeft:"Осталось сыграть лобби: {n}",openBracket:"Открыть сетку",regOpen:"Идёт регистрация",startsAt:"Старт {d}",noDate:"Дата старта уточняется",in:"через {d}",join:"Записаться",leave:"Отменить запись",youIn:"Вы записаны",full:"Мест нет",loginToJoin:"Чтобы записаться, войдите через Battle.net.",participants:"Участники",dates:"Даты",start:"Начало",end:"Конец",created:"создан {d}",startedAt:"запущен {d}",organizer:"Организатор",prizeFund:"Призовой фонд",noPrizes:"Призы не указаны.",sponsors:"Спонсоры",about:"О турнире",rules:"Правила",noBracket:"Сетка появится после старта: {n} раунда, в первом {l} лобби.",lobbiesN:"{n} лобби",waiting:"ожидает",pending:"не сыграно",tbd:"Ждёт победителей",bracketHint:"Зелёным отмечены игроки, которые проходят дальше ({n} из лобби). Номер игры ведёт на страницу матча.",enterResult:"Внести результат",editResult:"Изменить результат",resHint:"Выберите место каждого игрока. Если в следующем раунде ещё нет результатов, он пересоздастся.",gameNum:"Номер игры",clearResult:"Сбросить",place:"Место",player:"Игрок",reached:"Дошёл до",prize:"Приз",playing:"играет",placeInLobby:"{n} в лобби",tableNote:"Итоговые места появятся после финала. Выбывшие уже стоят на своих местах.",regAt:"Записался",noPlayers:"Пока никто не записался.",ev:{create:"Турнир создан",edit:"Настройки изменены",join:"Записался",leave:"Отменил запись",add:"Добавлен игрок",remove:"Убран игрок",open:"Регистрация открыта",close:"Регистрация закрыта",start:"Турнир запущен",unstart:"Старт отменён, снова регистрация",result:"Результат лобби",clear:"Результат сброшен",finish:"Турнир завершён",cancel:"Турнир отменён",reopen:"Турнир открыт для правки"},state:"Состояние",settings:"Настройки турнира",newT:"Новый турнир",a:{open:"Открыть регистрацию",close:"Закрыть регистрацию",start:"Запустить ({n} игроков)",unstart:"Вернуть регистрацию",reopen:"Открыть для правки",cancel:"Отменить турнир",delete:"Удалить"},planNote:"После запуска: лобби по раундам {p} ({n} раунда). Посев раскладывается «змейкой», сильные не попадут в одно лобби.",prizeN:"Приз за {n} место",sponsorsPh:"через запятую",lockedNote:"После старта размер, посев и число проходящих не меняются.",addPlayer:"Добавить",saved:"Сохранено",err:{not_signed_in:"Войдите через Battle.net.",forbidden:"Это может только команда сайта.",closed:"Регистрация закрыта.",full:"Все места заняты.",muted:"У вас мут — запись недоступна.",short_title:"Название слишком короткое.",bad_state:"Сейчас это действие недоступно.",few_players:"Нужно минимум 2 участника.",has_results:"Уже есть результаты — откатить старт нельзя.",bad_places:"Места должны быть разными: 1, 2, 3, 4.",next_has_results:"В следующем раунде уже есть результаты — сначала сбросьте их.",bad_battletag:"Введите BattleTag полностью, например Name#1234.",already:"Игрок уже записан.",size_too_small:"Записалось больше игроков, чем мест.",preview:"В предпросмотре изменения не сохраняются.",other:"Не получилось. Попробуйте ещё раз."},fmt:{se:"Олимпийка",swiss:"Швейцарка",groups:"Группы + плей-офф"},fmtDesc:{se:"Выбывание: из каждого лобби дальше проходят лучшие, пока не останется финал.",swiss:"Все играют все туры. Очки за места, в каждом туре лобби собираются из игроков с близкими очками.",groups:"Группы играют несколько игр между собой, лучшие выходят в плей-офф на выбывание."},toursN:"туров: {n}",lobbyK:"лобби по {k}",finalTopK:"финал топ-{k}",groupsOf:"группы по {k}",gamesN:"игр в группе: {n}",qualN:"из группы выходят {n}",stg:{se:"Раунд",final:"Финал",swiss:"Тур",group:"Группы, игра"},tourN:"Тур {n}",groupGame:"Группы · игра {n}",playoffN:"Плей-офф · раунд {n}",roundOf:"этап {a} из {b}",groupL:"Группа {g}",gamesPlayed:"{a}/{b} игр",pts:"Очки",bye:"проходит без игры",noBracket2:"Сетка появится после старта. План: {p}.",hintSwiss:"Очки за места: {p}. Каждый следующий тур собирается по очкам — лидеры играют с лидерами.",hintGroups:"Из каждой группы в плей-офф выходят {q} лучших по очкам. В плей-офф из лобби проходят {n}.",planFor:"План на {n} участников",lobbiesTotal:"всего лобби: {n}",planNow:"Сейчас записано {n}: {p}"},d2:{try:"Новый дизайн",tryHint:"Посмотреть новый дизайн сайта (бета). Вернуться можно в один клик.",back:"Вернуть старый дизайн",backShort:"Старый дизайн",backHint:"Вернуться к прежнему виду сайта",ng:{play:"Игра",know:"Знания",community:"Сообщество"},search:"Поиск",palPh:"Игрок, номер игры, турнир, раса или раздел",palHint:"↑↓ — выбрать, Enter — открыть, Esc — закрыть",palNone:"Ничего не нашлось. Попробуйте ник без #номера.",pg:{game:"Игры",player:"Игроки",tour:"Турниры",race:"Расы",page:"Разделы",forum:"Форум"},game:"Игра",searchForum:"Искать «{q}» на форуме",heroTitle:"Survival Chaos Reborn",heroLead:"Четыре базы, волны в центр и один выживший. Рейтинг, сезоны, турниры и разбор каждой игры Survival Chaos Reborn в режиме Ladder.",ctaLadder:"Рейтинг сезона",findPlayer:"Найти игрока",lastBattle:"Последняя битва",loadingBattle:"Загружаем последнюю битву…",openMatch:"открыть матч",season:"Сезон",seasonTable:"Вся таблица сезона",forumNew:"Новое на форуме",leaders:"Лидеры за всё время",recent:"Последние битвы",noData:"Данных пока нет.",form:"Форма",skin:"Стиль",skins:{red:"Красная",white:"Светлая",map:"Карта войны"},skinHint:"Переключить оформление нового дизайна",keys:"Горячие клавиши",or:"или",close:"Закрыть"},str:{title:"Стримеры Survival Chaos",all:"Twitch",live:"В эфире",offline:"Не в эфире",viewers:"{n} зрителей",watch:"Смотреть трансляцию",openTwitch:"Открыть на Twitch",offlineLead:"Сейчас не в эфире — подпишитесь, чтобы не пропустить стрим.",liveLead:"Идёт трансляция",since:"в эфире {t}",previewNote:"В предпросмотре плеер Twitch не запускается — на w3ladder.net трансляция играет прямо на главной.",empty:"Стримеров пока нет.",unknown:"Канал",unknownLead:"Не удалось узнать, идёт ли эфир. Откройте канал на Twitch.",previewLead:"В предпросмотре эфир не проверить. На w3ladder.net статус и сама трансляция видны прямо здесь.",found:"найден автоматически",join:"Стримите Survival Chaos? Напишите администрации — добавим вас в список."}};var En={replay:{col:"Реплей",dl:"Скачать реплей",get:"Скачать реплей игры #{n}",none:"Реплей не сохранён",mb:"МБ",kb:"КБ"},forum:{title:"Форум",sub:"Гайды, баланс, разбор игр и общение игроков Survival Chaos",crumbs:"Навигация по форуму",search:"Поиск по форуму",searchT:"Поиск по форуму",find:"Найти",topics:"тем",posts:"сообщений",members:"участников",replies:"Ответы",topic:"Тема",lastPost:"Последнее сообщение",section:"Раздел",nTopics:"{n} тем",nPosts:"{n} сообщ.",noTopics:"Тем пока нет",noTopicsYet:"В этом разделе ещё нет тем. Начните первую!",noPosts:"Сообщений пока нет.",latest:"Последние сообщения",re:"Re:",stats:"Статистика форума",onlineNow:"Сейчас на сайте",nobody:"никого из зарегистрированных",andGuests:"и гостей: {n}",ro:"только чтение",roNote:"Новые темы в этом разделе создают модераторы, отвечать могут все вошедшие.",pinned:"Закреплена",locked:"Закрыта",pages:"страницы",newTopic:"Новая тема",create:"Создать тему",reply:"Ответить",send:"Отправить",save:"Сохранить",cancel:"Отмена",quote:"Цитировать",edit:"Изменить",delete:"Удалить",delTopic:"Удалить тему",sure:"Точно удалить?",edited:"изменено",wrote:"пишет:",spoiler:"Спойлер",mod:"Модератор",since:"На сайте с",lockedNote:"Тема закрыта, новые ответы не принимаются.",modTools:"Модерация:",pin:"Закрепить",unpin:"Открепить",lock:"Закрыть",unlock:"Открыть",moveTo:"Перенести в",titlePh:"Заголовок темы",textPh:"Текст сообщения… Ссылка на игру: #293",text:"Текст",format:"Оформление",preview:"Предпросмотр",empty:"Пока пусто",linkText:"текст ссылки",tb:{b:"Жирный (Ctrl+B)",i:"Курсив (Ctrl+I)",u:"Подчёркнутый (Ctrl+U)",s:"Зачёркнутый",quote:"Цитата",spoiler:"Спойлер",url:"Ссылка",code:"Код"},hint:"Можно оформлять текст: [b]жирный[/b], [i]курсив[/i], [quote]цитата[/quote], [spoiler]скрытый текст[/spoiler], [url=https://…]ссылка[/url]. Номер игры вида #293 станет ссылкой на матч. Ctrl+Enter — отправить.",loginToWrite:"Читать форум могут все, а писать — игроки, вошедшие через Battle.net.",loginToTopic:"Чтобы создать тему или ответить, войдите через Battle.net.",noService:"Форум заработает, когда на сервере будет установлен сервис входа (папка auth) с файлом forum.js.",notFound:"Тема или раздел не найдены.",toIndex:"На главную форума",found:"Найдено: {n}",nothing:"Ничего не найдено. Попробуйте другие слова.",err:{not_signed_in:"Войдите через Battle.net.",too_fast:"Не так быстро: подождите несколько секунд.",muted:"Модератор временно запретил вам писать.",locked:"Тема закрыта.",read_only:"В этом разделе темы создают только модераторы.",short_title:"Заголовок слишком короткий (минимум 3 символа).",empty:"Сообщение пустое.",forbidden:"Нет прав на это действие.",bad_origin:"Запрос отклонён. Обновите страницу.",preview:"В предпросмотре это недоступно.",other:"Не получилось. Попробуйте ещё раз."}},adm:{title:"Админ-панель",short:"Админка",eyebrow:"Управление сайтом",needLogin:"Войдите через Battle.net. Админ-панель доступна владельцам, админам и модераторам.",noAccess:"У вашего аккаунта нет доступа к админ-панели. Права выдаёт владелец или админ сайта.",noService:"Админ-панель заработает, когда на сервере будет установлен сервис auth (с файлом admin.js).",tabs:{overview:"Обзор",staff:"Команда",users:"Игроки",forum:"Форум",chat:"Чат",log:"Журнал",tours:"Турниры",season:"Сезоны",streams:"Стримеры"},role:{owner:"Владелец",admin:"Админ",moderator:"Модератор"},roleDesc:{owner:"Все права. Назначает и снимает админов. Задаётся в настройках сервера (ADMINS), снять через сайт нельзя.",admin:"Назначает модераторов, правит разделы форума, банит навсегда, очищает чат игрока. Плюс всё, что может модератор.",moderator:"Удаляет сообщения в чате и на форуме, закрепляет, закрывает и переносит темы, мутит до 30 дней."},ov:{users:"игроков на сайте",usersSub:"за сутки заходили: {a} · новых: {b}",online:"сейчас онлайн",onlineSub:"игроков: {a} · гостей: {b}",topics:"тем на форуме",posts:"сообщений: {n}",chat:"сообщений в чате за сутки",staff:"в команде",mutes:"активных мутов и банов"},manage:"Управлять",lastActions:"Последние действия",logEmpty:"Действий пока нет.",addTitle:"Назначить в команду",btPh:"BattleTag, например Name#1234",roleCol:"Роль",grant:"Назначить",addHint:"Подсказки — игроки, которые входили на сайт. Можно назначить и того, кто ещё не входил: права заработают после его первого входа.",player:"Игрок",grantedBy:"Назначил",seen:"Был на сайте",since:"На сайте с",remove:"Снять",sure:"Точно?",fixed:"задан в настройках сервера",notRegistered:"ещё не входил",search:"Поиск по BattleTag",sort:"Сортировка",total:"Всего: {n}",noUsers:"Никого не найдено.",uf:{all:"Все",online:"Онлайн",staff:"Команда",muted:"Мут и бан"},us:{seen:"Недавно заходили",since:"Новые",posts:"Больше сообщений",name:"По имени"},forumPosts:"Форум",chatMsgs:"Чат",status:"Статус",banned:"Бан навсегда",mutedUntil:"Мут до {d}",by:"выдал",muteBtn:"Мут",unmute:"Снять мут",muteFor:"Запретить писать: {n}",reason:"Причина",reasonPh:"Причина (видна команде)",apply:"Применить",muteHint:"Мут запрещает писать в общий чат и на форуме. Читать сайт игрок может. Бан навсегда — только для админов и владельца.",dur:{"15m":"15 мин","1h":"1 час","1d":"1 день","7d":"7 дней","30d":"30 дней",forever:"Навсегда"},sections:"Разделы форума",sectionsHint:"Меняйте названия, порядок (стрелки), иконки и «только чтение». Изменения появятся на форуме после «Сохранить».",sectionsNoRight:"Разделы меняют админы и владелец.",addCat:"Категория",addSec:"Добавить раздел",newCat:"Новая категория",newSec:"Новый раздел",catName:"Название категории",catNameEn:"Название на английском",catNotEmpty:"Сначала уберите разделы из категории",secTitle:"Название раздела",secDesc:"Описание",icon:"Иконка",ro:"только чтение",up:"Выше",down:"Ниже",delete:"Удалить",new:"новый",moveTopics:"В удалённых разделах есть темы. Куда их перенести:",reset:"Отменить изменения",save:"Сохранить",icons:{news:"Новости",rules:"Правила",talk:"Общение",guide:"Гайды",balance:"Баланс",replay:"Реплеи",report:"Жалобы",bug:"Ошибки",offtop:"Оффтоп"},recentPosts:"Последние сообщения форума",postSearch:"Поиск по тексту или автору",open:"Открыть",chatTitle:"Общий чат",chatHint:"последние 300 сообщений, новые сверху",clearAll:"Очистить всё",clearHint:"Удалить все сообщения этого игрока в чате",logSearch:"Поиск по журналу",when:"Когда",who:"Кто",action:"Действие",target:"Кого",details:"Подробности",act:{role_admin:"назначил админом",role_moderator:"назначил модератором",role_remove:"снял из команды",mute:"выдал мут",unmute:"снял мут",ban:"забанил навсегда",chat_delete:"удалил сообщение в чате",chat_clear:"очистил чат игрока",forum_pin:"закрепил тему",forum_unpin:"открепил тему",forum_lock:"закрыл тему",forum_unlock:"открыл тему",forum_move:"перенёс тему",forum_delete:"удалил тему",forum_deltopic:"удалил тему",forum_delpost:"удалил сообщение",forum_edit:"изменил сообщение",forum_sections:"изменил разделы форума",tour_create:"создал турнир",tour_edit:"изменил турнир",tour_start:"запустил турнир",tour_unstart:"вернул регистрацию",tour_cancel:"отменил турнир",tour_reopen:"открыл турнир для правки",tour_finish:"завершил турнир",tour_delete:"удалил турнир",season_prizes:"изменил призы сезона",streamers:"Стримеры"},done:{role:"{n} теперь {r}",removed:"{n} больше не в команде",muted:"{n}: мут выдан",banned:"{n}: бан навсегда",unmuted:"{n}: мут снят",sections:"Разделы сохранены",deleted:"Удалено",cleared:"Удалено сообщений: {n}"},err:{forbidden:"Недостаточно прав для этого действия.",owner_fixed:"Владельца можно снять только в настройках сервера.",self:"Свою роль менять нельзя.",bad_battletag:"Введите BattleTag полностью, например Name#1234.",bad_role:"Неизвестная роль.",not_empty:"В удалённом разделе есть темы — выберите, куда их перенести.",bad_section:"Проверьте разделы: у каждого должно быть название.",bad_category:"Проверьте категории: у каждой должно быть название.",bad_sections:"Нужен хотя бы один раздел.",preview:"В предпросмотре изменения не сохраняются.",not_signed_in:"Войдите через Battle.net.",bad_origin:"Запрос отклонён. Обновите страницу.",other:"Не получилось. Попробуйте ещё раз."},toursBack:"Все турниры",manageT:"Управлять",toursHint:"Создавать и вести турниры могут только владелец, админы и модераторы. Игроки видят турниры в разделе «Турниры» и записываются там.",sp:{title:"Призы сезона",hint:"Configure prizes for places 1–3: text and a note. Players with at least {n} games qualify.",for:"Для какого сезона",default:"Все сезоны (по умолчанию)",inherits:"Для этого сезона свои призы не заданы — показываются общие. Измените поля и сохраните, чтобы задать свои.",text:"Приз",textPh:"Prize description",skin:"Скин",noSkin:"Без скина",note:"Примечание",notePh:"Additional details",preview:"Так это увидят игроки:",reset:"Вернуть общие призы",saved:"Призы сохранены"},st:{title:"Стримеры на главной",hint:"Configure channels on the home page. Stream status is shown only when supplied by the server.",name:"Имя",platform:"Площадка",channel:"Канал",channelPh:"например kolman_74",note:"Подпись",notePh:"например «стримы по вечерам»",add:"Добавить стримера",del:"Убрать",up:"Выше",saved:"Список стримеров сохранён"}}};var Un={nav:{home:"Главная",ladder:"Рейтинг",matches:"Архив игр",stats:"Статистика",races:"Расы",guide:"Как играть",me:"Кабинет",forum:"Форум",tournaments:"Турниры"},theme:{system:"Тема: системная",light:"Тема: светлая",dark:"Тема: тёмная"},langBtn:"EN",langTitle:"Switch to English",hero:{eyebrow:"Рейтинговые игры · Warcraft III Reforged",title:"Survival Chaos Reborn",lead:"Четыре крепости, одна выживет. Армии идут сами, ваша задача — выбрать расу, бонусы и героев так, чтобы пережить остальных. Каждая игра Survival Chaos Reborn в режиме Ladder попадает в рейтинг.",play:"Как начать играть",ladder:"Открыть рейтинг",f:{matches:"матчей сыграно",players:"игроков в рейтинге",today:"матчей сегодня",avg:"средняя игра"}},credits:"Карта: Stvel · версия {v}",home:{top:"Лидеры",all:"Весь рейтинг",recent:"Последние матчи",allm:"Все матчи",meta:"Расы в форме",allr:"Все расы",metaNote:"Винрейт по матчам с полной статистикой. Показаны расы, сыгранные минимум {n} раз.",start:"Начать за три шага",startAll:"Подробнее",rec:{stats:"С расами и бонусами",all:"Все"}},steps:["Запустите Warcraft III Reforged и откройте список пользовательских игр.","Найдите лобби <b>[RANKED] Survival Chaos</b> — его создаёт наш бот. Карта скачается автоматически.","Сыграйте матч до конца. Результат и MMR появятся здесь через пару минут после игры."],ladder:{title:"Рейтинг игроков",sub:"MMR пересчитывается после каждой подтверждённой игры. Нажмите на игрока, чтобы открыть его профиль.",search:"Поиск по нику или BattleTag",allRegions:"Все регионы",rank:"#",player:"Игрок",region:"Регион",mmr:"MMR",games:"Игры",wins:"Победы",losses:"Пораж.",wr:"Винрейт",prov:"калибровка",none:"Никого не нашли. Проверьте написание ника.",prev:"Назад",next:"Дальше",page:"Стр. {p} из {n}",wl:"В – П",wlHint:"Победы – поражения",country:"{c} (примерно, по подключению)",fav:"Расы",favTip:"{n} игр, {w} побед",favOne:"Раса",favOneHint:"Раса, которую игрок берёт чаще всего"},regions:{eu:"Европа",us:"Америка",kr:"Азия",cn:"Китай",unknown:"Неизвестно"},matches:{title:"Архив игр",sub:"Все игры Survival Chaos Reborn в режиме Ladder. Откройте матч, чтобы увидеть расы, бонусы и ход игры.",filter:"Поиск",all:"Все статусы",more:"Показать ещё",none:"Матчей по этому фильтру нет.",dur:"длит.",noStats:"статистика не пришла",lobbyHint:"Средний текущий MMR игроков этого матча",lobby:"MMR лобби",matchup:"Связка рас",filterPh:"Ник, BattleTag или номер игры",pickRace:"Выберите расу",anyRace:"Любая",slot:"Раса {n}",allVer:"Все версии",sort:"Сортировка",sorts:{new:"Сначала новые",old:"Сначала старые",long:"Самые долгие",short:"Самые короткие",mmr:"Самые сильные лобби"},onlyStats:"Только с полной статистикой",reset:"Сбросить",found:"Найдено {n} из {m}",lobbyMin:"MMR лобби от",lobbyMax:"MMR лобби до",vTable:"Таблица",vCards:"Карточки",per:"Кол-во",pages:"Страницы",goto:"Перейти на страницу",go:"Ок",allGames:"Все игры",colNum:"№",colDate:"Дата",colPlayers:"Игроки",colGame:"Игра",noStatsLong:"Карта не прислала расы и бонусы для этой игры"},status:{validated:"Подтверждён",pending:"Ожидает",void:"Аннулирован",untracked:"Вне рейтинга",disputed:"Спорный",reported:"Подтверждён"},match:{back:"← Все матчи",place:"Место",player:"Игрок",race:"Раса",bonus:"Бонусы",aura:"Аура",ult:"Ультимейт",alive:"Жил",rerolls:"Перебросы",result:"Итог",win:"Победа",loss:"Поражение",started:"Начало",duration:"Длительность",version:"Версия карты",status:"Статус",timeline:"Ход игры",tlKey:"Ключевые события",tlAll:"Все события",tlAllPlayers:"Все игроки",tlComplete:"Полная запись",tlTruncated:"Запись обрезана: показаны полученные события",tlNone:"Для этого матча запись хода игры не пришла.",from:"было: {r}",notFound:"Матч не найден. Возможно, он ещё не попал в выгрузку.",noStats:"Detailed statistics are unavailable. Only recorded results are shown.",life:"Кто сколько продержался",rcPending:"после подтверждения"},ev:{INITIAL_RACE:"Раса",REPICK_RACE:"Переброс расы",RACE_BAN:"Бан расы",PICK_BONUS:"Бонус",PICK_AURA:"Аура",PICK_ULTIMATE:"Ультимейт",USE_ULTIMATE:"Применил ультимейт",UNIT_BUY:"Юнит",HERO_BUY:"Герой",TOWER_UPGRADE:"Улучшение башен",BASE_UPGRADE:"Исследование",BONUS_UPGRADE:"Улучшение бонуса",UP_BARRACK2:"Казармы ур. 2",UP_BARRACK3:"Казармы ур. 3",UP_BARRACK4:"Казармы ур. 4",UP_FORT2:"Крепость ур. 2",UP_FORT3:"Крепость ур. 3",CANCEL_UPGRADE:"Отмена исследования"},player:{back:"← Рейтинг",rank:"Место",mmr:"MMR",games:"Игр",wr:"Винрейт",avgPlace:"Среднее место",races:"Любимые расы",recent:"Матчи игрока",rivals:"Частые соперники",notFound:"Игрок не найден. Нужен полный BattleTag, например Name#1234.",played:"{n} игр",wins:"{n} побед",vs:"{n} встреч",wl:"Победы – поражения",avgAlive:"Среднее время жизни",form:"Последние игры",places:"Занятые места",bonuses:"Частые бонусы",opp:"Соперник",together:"Встреч",score:"Счёт",scoreHint:"Счёт: сколько раз игрок занял место выше соперника и сколько раз ниже.",mmrChart:"График MMR",needGames:"График появится после двух подтверждённых игр.",peak:"пик",week:"за 7 дней",tabs:{history:"История",stats:"Статистика",rivals:"Соперники",info:"Доп. инфо"},prevMmr:"Прошлый MMR",searchHist:"Поиск по сопернику, расе или номеру игры",time:"Время",country:"Страна",countryNote:"примерно, по подключению",first:"Первая игра",last:"Последняя игра",daysActive:"Дней с играми",timePlayed:"Время в игре",favAura:"Любимая аура",favUlt:"Любимый ультимейт",rerolled:"Перебрасывал расу",peakMmr:"Peak MMR (loaded history)"},races:{title:"Расы",sub:"22 расы в пяти фракциях. Описания взяты прямо из карты версии 1.59, статистика — из сыгранных матчей.",all:"Все",picks:"выборов",wr:"винрейт",diff:"Сложность",by:"Автор: {a}",rw:"переработка: {a}",back:"← Все расы",k:{picks:"Выборов",wr:"Винрейт",place:"Среднее место",alive:"Среднее время жизни"},pop:{bonus:"Популярные бонусы",aura:"Ауры",ult:"Ультимейты",hero:"Герои"},recent:"Последние матчи расой",fewData:"Пока мало данных: статистика станет точнее с каждой игрой.",wiki:"Полные характеристики крепости, башен, юнитов и героев — в вики",wikiLink:"screborn.uk",vs:"Против других рас",vsHint:"Сколько раз эта раса заняла место выше соперника в одной игре",vsGood:"Чаще выше",vsBad:"Чаще ниже"},factions:{Alliance:"Альянс",Horde:"Орда",Chaos:"Хаос",Ancients:"Древние",Neutral:"Нейтралы"},stats:{title:"Статистика",sub:"Сводка по всем играм Survival Chaos Reborn в режиме Ladder.",k:{matches:"Матчей",withStats:"С полной статистикой",players:"Игроков",avg:"Средняя длительность",rerolls:"Перебрасывают расу"},raceTable:"Расы",perDay:"Матчи по дням",hours:"Активность по часам",hoursNote:"Время начала матча, по вашему часовому поясу.",durHist:"Длительность игр",durNote:"Минуты, по матчам с полной статистикой.",status:"Статусы матчей",auras:"Самые популярные ауры",ults:"Самые популярные ультимейты",col:{race:"Раса",picks:"Выборы",share:"Доля",wins:"Победы",wr:"Винрейт",place:"Ср. место",places:"Места 1–4",alive:"Живёт"},period:{"1":"24 часа","7":"7 дней","30":"30 дней",all:"Всё время"},ciHint:"С вероятностью 95% настоящий винрейт между {a}% и {b}%",fewNote:"Полная статистика есть пока по {n} матчам, поэтому цифры по расам и бонусам ещё плавают. Полоса под винрейтом показывает, насколько.",raceHint:"Сортировка по винрейту учитывает объём выборки",matrix:"Раса против расы",matrixHint:"Как часто раса строки заняла место выше расы столбца в одной игре",items:"Бонусы, ауры и ультимейты",itab:{bonus:"Бонусы",aura:"Ауры",ult:"Ультимейты"},minPicks:"Мин. выборов",shortNote:"Игр короче 5 минут: {n}.",rerollT:"Помогает ли переброс расы",rerollYes:"винрейт после переброса ({n})",rerollNo:"винрейт без переброса ({n})",mxCell:"{a} выше {b} в {w} из {n}",mxLo:"чаще ниже",mxHi:"чаще выше",mxN:"Прозрачность — мало игр",noItems:"Нет данных при таком фильтре.",showAll:"Показать все ({n})"},guide:{title:"Как играть",sub:"Всё, что нужно знать перед первой рейтинговой игрой."},common:{loading:"Загружаем…",error:"Не удалось загрузить данные. Обновите страницу через минуту.",min:"мин",ago:"назад",footer:"Survival Chaos Reborn создан Stvel. Сайт показывает все игры Survival Chaos Reborn в режиме Ladder.",discord:"Discord сообщества",exports:"Открытые данные (JSON)",yes:"да",loadingDays:"Подгружаем историю: {a} из {b} дней. Список обновится сам."},cab:{title:"Личный кабинет",create:"Мой кабинет",open:"Мой кабинет",itsMe:"Это я",you:"вы",findMe:"Найти меня",hello:"Привет, {n}",local:"сохранено в этом браузере",public:"Публичный профиль",change:"Сменить игрока",of:"из {n}",toNext:"до #{r} — {n} MMR",top1:"вы на первом месте",toTop10:"До топ-10: {n} MMR",inTop10:"Вы в топ-10",lead:"отрыв от {who}: {n} MMR",notRanked:"Этого игрока пока нет в рейтинге. Сыграйте подтверждённую игру, и он появится здесь.",today:"За 24 часа",todayF:"побед: {w} · за неделю игр: {n}",form:"Форма",avgPlace:"среднее место {v}",bestRace:"Лучшая раса",worstRace:"Сложная раса",raceF:"{n} игр · ср. место {p}",bestBonus:"Лучший бонус",nemesis:"Главный соперник",noNemesis:"Никто не обыгрывает вас чаще",victim:"Удобный соперник",scoreF:"счёт {a}–{b}",alive:"Среднее время жизни",aliveF:"сколько держится ваша крепость",recent:"Мои последние игры",all:"Все игры",noGames:"Пока нет игр в выгрузке.",needMore:"Нужно больше игр",W:"В",L:"П",setupT:"Кто вы?",setupP:"Выберите свой BattleTag, и кабинет покажет ваш прогресс: место, сколько MMR до следующей ступени, лучшие расы и соперников.",privacy:"Без пароля: выбор хранится только в этом браузере. Вход через Battle.net появится позже.",unranked:"нет в рейтинге",bnet:"Войти через Battle.net",verified:"✓ Battle.net",viaBnet:"вход через Battle.net",logout:"Выйти",or:"или без входа",bnetWhy:"Мы получаем от Blizzard только ваш BattleTag. Пароль и почта остаются у Blizzard.",privacy2:"Без входа выбор хранится только в этом браузере и никак не подтверждён.",bnetShort:"Вход · Battle.net",myProfile:"Мой профиль",progress:"Ваш прогресс",loginP:"Войдите через Battle.net, и сайт узнает ваш BattleTag: ваш профиль и прогресс будут отмечены, а в чате можно будет писать.",noService:"Вход через Battle.net ещё не подключён на сервере."},reg:{yes:"Подтверждён через Battle.net",no:"Ещё не входил на сайт через Battle.net",since:"на сайте с {d}",noShort:"Не подтверждён",legOk:"подтверждён",legNo:"не подтверждён",count:"Подтверждено: {a} из {b}",filter:"Показать аккаунты",fAll:"Все",fOk:"Подтверждённые",fNo:"Не подтверждённые",none:"Нет игроков с таким статусом"},lo:{bonus:"Бонусы",aura:"Аура",ult:"Ульта",noUlt:"не взял",reroll:"Переброс"},chat:{title:"Общий чат",online:"на сайте: {u} · гостей: {g}",here:"Сейчас на сайте:",guests:"{n} гостей",noneHere:"Зарегистрированных сейчас нет, гостей: {n}",empty:"Сообщений пока нет. Напишите первым!",ph:"Сообщение…",send:"Отправить",loginToWrite:"Писать могут игроки, вошедшие через Battle.net.",noService:"Чат заработает, когда на сервере будет установлен сервис входа (папка auth).",preview:"В предпросмотре чат отключён. На w3ladder.net сообщения видят все посетители.",del:"Удалить сообщение",mute:"Запретить писать на час",err:{too_fast:"Не так быстро: подождите пару секунд.",muted:"Модератор временно запретил вам писать.",not_signed_in:"Войдите через Battle.net.",empty:"Сообщение пустое.",other:"Не отправилось. Попробуйте ещё раз."}},season:{tab:"Сезон",allTime:"За всё время",name:"Сезон {q}",now:"Идёт сейчас",finished:"Завершён",notYet:"Ещё не начался",months:{"1":"январь – март","2":"апрель – июнь","3":"июль – сентябрь","4":"октябрь – декабрь"},left:"до конца {d} дн. {h}:{m}:{s}",place:"{n} место",pts:"Очки",counting:"Считаем сезон: {a} из {b} матчей…",rule:"Season points start at {s}. At least {n} games are required. Seasons follow UTC quarters. Standings are calculated by the server.",futureNote:"Сезон начнётся {d}.",noGames:"В этом сезоне ещё нет подтверждённых игр.",needMore:"ещё {n} игр до зачёта",unqualified:"Меньше {n} игр — пока вне зачёта",based:"Подсчитано по {n} подтверждённым матчам сезона.",gain:"Начислено",gainHint:"Сколько очков игрок набрал (+) или потерял (−) за этот сезон относительно стартовых {s}"}};var Dn={Beginner:"Новичок",Skilled:"Опытный",Advanced:"Продвинутый",Expert:"Эксперт",Nightmare:"Кошмар"};var Nn={Alliance:"Альянс",Horde:"Орда",Chaos:"Хаос",Ancients:"Древние",Neutral:"Нейтралы",Neutrals:"Нейтралы"};var Fn={"(+3 HP/sec / +20% damage / +15% AS)":"(+3 ОЗ/сек / +20% урона / +15% скорости атаки)","+0.5 HP/sec regeneration":"+0,5 ОЗ/сек регенерации","+1 armor":"+1 к броне","+1 start Amulet of Vitality level":"+1 начальный уровень Amulet of Vitality","+1 start Legendary Root System level":"+1 начальный уровень Legendary Root System","+1.5 HP/sec regeneration":"+1,5 ОЗ/сек регенерации","+10% attack rate":"+10% скорости атаки","+10% attack speed":"+10% скорости атаки","+10% cost":"+10% к стоимости","+10% hit points":"+10% здоровья","+10% life steal (affects organic units only)":"+10% вампиризма (только живые юниты)","+10% research speed":"+10% скорости исследований","+10% spell resist":"+10% сопротивления магии","+100 attack range":"+100 к дальности атаки","+12% damage":"+12% урона","+12.5% mana":"+12,5% маны","+15% buy cooldown":"+15% к перезарядке найма","+15% hit points":"+15% здоровья","+1Lv Bamboo Stick":"+1 ур. Bamboo Stick","+1Lv Elemental Mix":"+1 ур. Elemental Mix","+1Lv Magic":"+1 ур. магии","+1Lv Pandarian Armor":"+1 ур. Pandarian Armor","+2 MP regeneration":"+2 к регенерации маны","+2 armor":"+2 к броне","+20% damage":"+20% урона","+2Lv Building Armor":"+2 ур. брони зданий","+2Lv Building Armors":"+2 ур. брони зданий","+3 Lv Ranged Weapons":"+3 ур. дальнего оружия","+30% buy cost":"+30% к цене найма","+3Lv Building Damage":"+3 ур. урона зданий","+3Lv Melee Weapons":"+3 ур. ближнего оружия","+3Lv Ranged Weapons":"+3 ур. дальнего оружия","+3Lv Unit Armor":"+3 ур. брони юнитов","+3Lv Unit Damage":"+3 ур. урона юнитов","+5% attack rate":"+5% скорости атаки","+5% damage":"+5% урона","+5% evasion":"+5% уклонения","-10% HP":"−10% здоровья","-10% attack rate":"−10% скорости атаки","-10% attack speed":"−10% скорости атаки","-10% hit points":"−10% здоровья","-10% research speed":"−10% скорости исследований","-12% damage":"−12% урона","-12.5% mana":"−12,5% маны","-1Lv Magic":"−1 ур. магии","-2 armor":"−2 к броне","-20% spell cooldown":"−20% к перезарядке заклинаний","-3 hp regeneration":"−3 к регенерации здоровья","-30% buy cooldown":"−30% к перезарядке найма","-30% buy cost":"−30% к цене найма","-5% HP for Barracks":"−5% здоровья казарм","-5% cost":"−5% к стоимости","-5% costs in Main building":"−5% к ценам в главном здании","-5% hit points":"−5% здоровья","Abolish Magic (Dispels buffs from units)":"Abolish Magic — снимает баффы с юнитов","All units except Artillery Units have a 5% chance to deal 1.75x damage":"Все юниты, кроме артиллерии, с шансом 5% наносят ×1,75 урона","Ancestral Spirit (Revives one unit)":"Ancestral Spirit — воскрешает одного юнита","Anima Infusion (dispels upgrades penalty from 1 Venthyr Warrior)  (transforms Acolyte into Blood Knight)":"Anima Infusion — снимает штраф улучшений с Venthyr Warrior, превращает Acolyte в Blood Knight","Animate Dead (Raises 1 dead unit for 30s)":"Animate Dead — поднимает мёртвого юнита на 30 с","Barracks attacks bounce once (35% dmg loss)":"Атака казарм отскакивает один раз (−35% урона)","Barracks have mana shield, instead of Repair":"У казарм щит маны вместо починки","Blessed Lands (Random buff to an ally)":"Blessed Lands — случайный бафф союзнику","Blizzard (Deals 100 damage in 200 AoE)":"Blizzard — 100 урона по области 200","Bloodlust (+13% attack rate for 60s)":"Bloodlust — +13% скорости атаки на 60 с","Chain Lightning (Deals 150 damage to 8 units)":"Chain Lightning — 150 урона по 8 целям","Concussion (Gives enemy 25% chance to miss)":"Concussion — враг промахивается с шансом 25%","Cripple (Reduces unit's damage by 25%)":"Cripple — снижает урон юнита на 25%","Curse (Gives 1 enemy 25% chance to miss)":"Curse — враг промахивается с шансом 25%","Cursed Power (25% to do 1.5x damage)":"Cursed Power — шанс 25% нанести ×1,5 урона","Death Coil (Instantly heals unit for 125 HP)":"Death Coil — мгновенно лечит юнита на 125 ОЗ","Drunkmaster(Upgrades Abilities)":"Drunkmaster (улучшает способности)","Electroshock (Deals 150 damage in 200 AoE)":"Electroshock — 150 урона по области 200","Entangling Roots (Deals 25 dmg/sec for 4s)":"Entangling Roots — 25 урона/с в течение 4 с","False Life (Resurrects 1 friendly unit for 20s)  (doesn't affect Venthyr Warrior and Acolyte)":"False Life — воскрешает союзника на 20 с (не действует на Venthyr Warrior и Acolyte)","Fear (Reduces unit's damage by 25%)":"Fear — снижает урон юнита на 25%","Fel Boulders (Deals 150 damage in 200 AoE)":"Fel Boulders — 150 урона по области 200","Final Sacrifice (Kills an enemy non-mechanical unit, gives 0.5 mana to main building)":"Final Sacrifice — убивает немеханического врага, даёт 0,5 маны главному зданию","Fire Bolt (Stuns the target for 3 seconds)":"Fire Bolt — оглушает цель на 3 с","Fire Rain (Deals 100 damage in AoE)":"Fire Rain — 100 урона по области","Fire Wave (Deals 125 dmg in a line)":"Fire Wave — 125 урона по линии","Forked Lightning (Deals 200 damage to 6 units)":"Forked Lightning — 200 урона по 6 целям","Frost Armor (+4 cold armor to friendly unit)":"Frost Armor — +4 ледяной брони союзнику","Frost Nova (Deals 90 damage and slows for 5s)":"Frost Nova — 90 урона и замедление на 5 с","Golem Summon (Summons 1 Mud Golem for 30s)":"Golem Summon — призывает Mud Golem на 30 с","Grenade (Deals 150 damage in 200 AoE)":"Grenade — 150 урона по области 200","Healing Wave (Heals 60 HP for 2 units)":"Healing Wave — лечит двух юнитов на 60 ОЗ","Hex (Reduces target's dmg by -15%, AS by -8%)":"Hex — −15% урона и −8% скорости атаки цели","Holy Light (Instantly heals unit for 100 HP)":"Holy Light — мгновенно лечит юнита на 100 ОЗ","Impale (Deals 100 dmg and stuns for 1s)":"Impale — 100 урона и оглушение на 1 с","Improved main building Auras":"Усиленные ауры главного здания","Incinerate (Deals 100 damage to unit)":"Incinerate — 100 урона по цели","Lesser Starfall (Deals 150 damage in 200 AoE)":"Lesser Starfall — 150 урона по области 200","Living Flames Potion (15 dmg/s for 20s to 1 unit)":"Living Flames Potion — 15 урона/с в течение 20 с по цели","Mana Burn (Burns 100 mana to 1 units)":"Mana Burn — сжигает 100 маны у цели","Mana Stone's cost and MP given is halved":"Цена Mana Stone и даваемая мана уменьшены вдвое","Nature Blast (Deals 150 damage in 200 AoE)":"Nature Blast — 150 урона по области 200","No Repair":"Нет починки","Phoenix Spirit (Deals 150 damage in a line)":"Phoenix Spirit — 150 урона по линии","Polymorph (Disables enemy unit for 4s)":"Polymorph — выводит врага из строя на 4 с","Purge (Slows and removes buffs)":"Purge — замедляет и снимает баффы","Rage (+15% attack rate for 60s)":"Rage — +15% скорости атаки на 60 с","Rage Potion (+15% attack rate for 60s)":"Rage Potion — +15% скорости атаки на 60 с","Rain of Fel (Deals 100 damage in 200 AoE)":"Rain of Fel — 100 урона по области 200","Raise Dead (Raises Skeleton Warrior for 20s)":"Raise Dead — поднимает Skeleton Warrior на 20 с","Reinforcements (Summons Lizardman Warrior for 20 seconds)":"Reinforcements — призывает Lizardman Warrior на 20 с","Rejuvenation (Heals 125 HP over 5s)":"Rejuvenation — лечит 125 ОЗ за 5 с","Resurrection (Revives one unit)":"Resurrection — воскрешает одного юнита","Rune #1 Heals one organic unit for 90-150 HP":"Руна №1 — лечит живого юнита на 90–150 ОЗ","Rune #2 Shield on friendly unit, blocks 90-150 magic damage":"Руна №2 — щит союзнику, блокирует 90–150 магического урона","Rune #3 +20% AS to friendly unit for 60-120 sec":"Руна №3 — +20% скорости атаки союзнику на 60–120 с","Rune #4 Deals 30 dmg and stuns 3-5 times in 250 AoE":"Руна №4 — 30 урона и оглушение 3–5 раз по области 250","Rune #5 Summons Spirit with aura for 15 sec":"Руна №5 — призывает духа с аурой на 15 с","Rune Engraving (casts a random unlocked rune, up to 3 charges)":"Rune Engraving — случайная открытая руна, до 3 зарядов","Searing Flame (Reduces unit's armor by 6)":"Searing Flame — снижает броню юнита на 6","Shadow Strike (Deals 125 damage in 200 AoE)":"Shadow Strike — 125 урона по области 200","Shadow Word DEATH (Kills an enemy unit)":"Shadow Word DEATH — убивает вражеского юнита","Shockwave (Deals 125 dmg in a line)":"Shockwave — 125 урона по линии","Slow (Slows enemy unit by 15%)":"Slow — замедляет врага на 15%","Slow Poison (Deals 12 damage/sec for 15 seconds)":"Slow Poison — 12 урона/с в течение 15 с","Spirit Protection (20% physical dmg reduction in 200 AoE)":"Spirit Protection — −20% физического урона по области 200","Tidal Burst (Deals 150 damage in 200 AoE)":"Tidal Burst — 150 урона по области 200","Tidal Wave (Deals 100 damage in line)":"Tidal Wave — 100 урона по линии","Tidal Weight (Slows enemy unit by 15%)":"Tidal Weight — замедляет врага на 15%","Void Rain (Deals 100 damage in 200 AoE)":"Void Rain — 100 урона по области 200","Water Bomb (Deals 150 dmg to a unit after 5s)":"Water Bomb — 150 урона по цели через 5 с","Water Shackles (Slows enemy unit by 15%)":"Water Shackles — замедляет врага на 15%","Water Splash (Deals 125 damage in line)":"Water Splash — 125 урона по линии","Weird Stuff (Random buff to an ally)":"Weird Stuff — случайный бафф союзнику"};var On={A19F:{en:"Fel Orc",ru:"Орки Скверны",f:"Chaos",diff:"Skilled",hk:"E",by:null,rw:null,tr:{en:"Its more about making your enemies weaker than increasing your own strength. Lots of debilitating effects susceptible to buff dispels. Overfocused on offence and thus lacking in defence.",ru:"Скорее ослабляют врагов, чем усиливаются сами. Много ослабляющих эффектов, уязвимых к развеиванию. Заточены под атаку, поэтому слабы в обороне."},sec:{Units:["+10% attack rate"],Buildings:["+100 attack range"],Upgrades:["+10% research speed"],Magic:["Cripple (Reduces unit's damage by 25%)","Searing Flame (Reduces unit's armor by 6)","Fel Boulders (Deals 150 damage in 200 AoE)"]}},A19G:{en:"Undead",ru:"Нежить",f:"Chaos",diff:"Expert",hk:"R",by:null,rw:null,tr:{en:"Quantity over quality. With the exception of a few dedicated damage sponges, most units are very weak and depend on high numbers rather than strength. Try to spawn them often.",ru:"Количество важнее качества. Кроме нескольких «губок» для урона, юниты очень слабые и берут числом. Призывайте их почаще."},sec:{Units:["-30% buy cost","-30% buy cooldown","-12% damage","-2 armor"],Buildings:["+12.5% mana"],Upgrades:["-5% cost"],Magic:["Raise Dead (Raises Skeleton Warrior for 20s)","Frost Armor (+4 cold armor to friendly unit)","Frost Nova (Deals 90 damage and slows for 5s)"]}},A19H:{en:"Naga",ru:"Наги",f:"Ancients",diff:"Skilled",hk:"E",by:null,rw:null,tr:{en:"Strong race, proficient in ancient arcane arts and magic neutralization. Yet it struggles to establish foothold on surface world. Unit supply is limited and buildings lack solid foundations.",ru:"Сильная раса, мастера древней тайной магии и её подавления. Но им трудно закрепиться на суше: юнитов мало, а постройки не слишком прочные."},sec:{Units:["+2 armor","+15% buy cooldown"],Buildings:["+1 armor"],Upgrades:["+3Lv Unit Armor"],Magic:["Abolish Magic (Dispels buffs from units)","Mana Burn (Burns 100 mana to 1 units)","Water Splash (Deals 125 damage in line)"]}},A19I:{en:"Gnoll",ru:"Гноллы",f:"Neutral",diff:"Beginner",hk:"R",by:"Artimenius1307",rw:null,tr:{en:"A very primitive and brutal race, Gnolls thrive in causing as much havoc as possible, while avoiding the big fight. Due to the lack of intelligence among Gnolls, their magic is rather weak, however they compensate for it with their physical power.",ru:"Примитивная и жестокая раса. Гноллы обожают сеять хаос, избегая большого сражения. Магия у них слабая, зато физической силы с избытком."},sec:{Units:["+10% attack rate","-30% buy cooldown"],Buildings:["+20% damage","-5% cost"],Upgrades:["+3Lv Melee Weapons"],Magic:["Fear (Reduces unit's damage by 25%)","Golem Summon (Summons 1 Mud Golem for 30s)","Electroshock (Deals 150 damage in 200 AoE)"]}},A19J:{en:"Admiralty of Kul'Tiras",ru:"Адмиралтейство Кул-Тираса",f:"Alliance",diff:"Advanced",hk:"R",by:"Snupi",rw:null,tr:{en:"Kul'Tiras is deeply connected with the sea, so even in ground battles they rely on their knowledge of sea power. Admiralty is akin to a wave, the more power they gain against their foes, the higher they will rise",ru:"Кул-Тирас тесно связан с морем и даже на суше полагается на морскую мощь. Адмиралтейство как волна: чем больше силы набирает против врагов, тем выше поднимается."},sec:{Units:["+2 armor"],Buildings:["Improved main building Auras"],Upgrades:["-5% cost","+1 start Amulet of Vitality level"],Magic:["Tidal Weight (Slows enemy unit by 15%)","Water Bomb (Deals 150 dmg to a unit after 5s)","Tidal Burst (Deals 150 damage in 200 AoE)"]}},A19K:{en:"Murloc",ru:"Мурлоки",f:"Ancients",diff:"Advanced",hk:"R",by:"Crow",rw:null,tr:{en:"Murlocs are a very ancient race of Azeroth which evolved to survive in Azeroth's dangerous aquatic environment.Ancient murlocs lived in the ocean's depths and therefore were never known to the world's early land-dwelling races. Though they are not very strong individually, they compensate it with their huge numbers and powerful sea sorcery",ru:"Древнейшая раса Азерота, приспособившаяся к опасным водам. Поодиночке мурлоки слабы, но берут огромной численностью и мощной морской магией."},sec:{Units:["+5% damage","-30% buy cooldown","-3 hp regeneration"],Buildings:["+10% attack rate"],Upgrades:["+10% research speed"],Magic:["Water Shackles (Slows enemy unit by 15%)","Rage (+15% attack rate for 60s)","Tidal Wave (Deals 100 damage in line)"]}},A19L:{en:"Venthyr",ru:"Вентиры",f:"Chaos",diff:"Skilled",hk:"A",by:null,rw:null,tr:{en:"Venhtyr from Revendreth are one of the four covenants in Shadowlands. They feast upon the souls of prideful and vain in their gothic kingdom of wealth and suffering. The race is hard to understand at first, while being rather weak at the start of the game. With the help of researches, slaves and cheap defensive abilities perform efficiently at withstanding enemy's offensives. Become more powerful in the late game once they have access to more slaves, souls and blood to satiate their thirst. Main bulk of units is small in numbers but great in strength.",ru:"Вентиры из Ревендрета — один из четырёх ковенантов Тёмных Земель. В начале слабы и сложны в освоении, но благодаря исследованиям, рабам и дешёвым защитным способностям хорошо держат натиск. В поздней игре, получив больше рабов, душ и крови, становятся очень сильны. Юнитов немного, но каждый силён."},sec:{Units:["+10% life steal (affects organic units only)","-10% attack rate"],Buildings:["+0.5 HP/sec regeneration"],Upgrades:["+2Lv Building Armors","-10% research speed"],Magic:["False Life (Resurrects 1 friendly unit for 20s)  (doesn't affect Venthyr Warrior and Acolyte)","Fire Rain (Deals 100 damage in AoE)","Anima Infusion (dispels upgrades penalty from 1 Venthyr Warrior)  (transforms Acolyte into Blood Knight)"]}}};var qn={A190:{en:"Pandaren",ru:"Пандарены",f:"Neutral",diff:"Advanced",hk:"Q",by:null,rw:null,tr:{en:"Strength in beer. All around strong race on all stages of the game. The more pandarens drink, the stronger they get.",ru:"Сила в пиве. Крепкая раса на любой стадии игры: чем больше пандарены пьют, тем сильнее становятся."},sec:{Units:["All units except Artillery Units have a 5% chance to deal 1.75x damage","Drunkmaster(Upgrades Abilities)"],Buildings:["+10% attack rate"],Upgrades:["+1Lv Bamboo Stick","+1Lv Elemental Mix","+1Lv Pandarian Armor"],Magic:["Healing Wave (Heals 60 HP for 2 units)","Blessed Lands (Random buff to an ally)","Nature Blast (Deals 150 damage in 200 AoE)"]}},A191:{en:"Arakkoa",ru:"Араккоа",f:"Neutral",diff:"Expert",hk:"W",by:"Ksay",rw:null,tr:{en:"Arakkoa are humanoid avians ready to defend their territory no matter what. Few have remained faithful to the light, most have harnessed the darkness and use it on the battlefield. While their initital weakness is a big flaw, it is compensated with strong magic and tough units in the late game",ru:"Птицелюди, готовые защищать свою землю любой ценой. Немногие остались верны Свету, большинство обратили тьму в оружие. Слабое начало компенсируется сильной магией и стойкими юнитами в поздней игре."},sec:{Units:["-10% HP","+5% evasion","+2 MP regeneration"],Buildings:["-5% HP for Barracks","Barracks have mana shield, instead of Repair"],Upgrades:["+1Lv Magic"],Magic:["Concussion (Gives enemy 25% chance to miss)","Slow Poison (Deals 12 damage/sec for 15 seconds)","Shadow Strike (Deals 125 damage in 200 AoE)","Final Sacrifice (Kills an enemy non-mechanical unit, gives 0.5 mana to main building)"]}},A192:{en:"Draconid",ru:"Драконоиды",f:"Neutral",diff:"Advanced",hk:"E",by:"Ksay",rw:"Yoba",tr:{en:"Draconid are mortals empowered by the dragons they serve. This faction is great in the early game but due to the lack of magic, it starts to lose heavily later on. Strong heroes that constantly increase their power are the key to dominating the map.",ru:"Смертные, наделённые силой драконов, которым служат. Отлично играют в начале, но из-за нехватки магии сильно сдают позже. Ключ к победе — сильные герои, которые постоянно растут в силе."},sec:{Units:["+5% attack rate"],Buildings:["+20% damage","-5% cost","-12.5% mana"],Upgrades:["-1Lv Magic","+10% research speed"],Magic:["Fire Bolt (Stuns the target for 3 seconds)","Reinforcements (Summons Lizardman Warrior for 20 seconds)"]}},A193:{en:"Rogue",ru:"Разбойники",f:"Alliance",diff:"Advanced",hk:"E",by:null,rw:null,tr:{en:"Cheap and abundant units with significant battle experience. Trained to fight without any honour and show no mercy. But there is a limit what skill can do and the lack of high quality gear has its toll.",ru:"Дешёвые и многочисленные бойцы с серьёзным боевым опытом. Сражаются без чести и пощады, но умение не заменит хорошего снаряжения — и это сказывается."},sec:{Units:["-30% buy cost","-2 armor"],Buildings:["+100 attack range"],Upgrades:["+3Lv Unit Damage"],Magic:["Curse (Gives 1 enemy 25% chance to miss)","Rage (+15% attack rate for 60s)","Shockwave (Deals 125 dmg in a line)"]}},A194:{en:"Vulpera",ru:"Вульпера",f:"Horde",diff:"Advanced",hk:"E",by:"Ksay",rw:null,tr:{en:"Vulpera are a race based on pace, if they can overtake opponents in strength and amount of gold, they will become a very serious opponent. Vulpera love to hoard gold and have plenty to spend it on. The troops, although not very strong, have many tricks to gain an advantage, especially defending the base and crushing the sidelines.",ru:"Раса темпа: если обогнать соперников по силе и золоту, вульпера становятся очень опасны. Обожают копить золото, и им есть на что его тратить. Войска не самые сильные, но полны хитростей — особенно в обороне базы и давлении на фланги."},sec:{Units:["+5% damage","+5% evasion"],Buildings:["+10% attack speed"],Upgrades:["+3 Lv Ranged Weapons","Mana Stone's cost and MP given is halved"],Magic:["Living Flames Potion (15 dmg/s for 20s to 1 unit)","Weird Stuff (Random buff to an ally)","Fire Wave (Deals 125 dmg in a line)"]}},A195:{en:"Satyr",ru:"Сатиры",f:"Chaos",diff:"Expert",hk:"Q",by:null,rw:null,tr:{en:"The power of demons has increased their resistance to magic, and the flesh of their enemies will fertilize the cursed forests in which they habit. Their strength is growing every minute, be afraid!",ru:"Демоническая сила дала им сопротивление магии, а плоть врагов удобряет их проклятые леса. Сила сатиров растёт с каждой минутой — бойтесь!"},sec:{Units:["+10% spell resist","-10% hit points"],Buildings:["+5% attack rate","+2 armor","No Repair"],Upgrades:["+3Lv Unit Damage","+1 start Legendary Root System level"],Magic:["Cursed Power (25% to do 1.5x damage)","Void Rain (Deals 100 damage in 200 AoE)","Shadow Word DEATH (Kills an enemy unit)"]}},A196:{en:"Human",ru:"Люди",f:"Alliance",diff:"Beginner",hk:"Q",by:null,rw:null,tr:{en:"Jacks of all trades but masters of none. Very basic and simple, but versatile and adaptive. Good in every situation, foolproof and idiotfriendly. Easy to play and very boring. Recomended for total Noobs.",ru:"Мастера на все руки, но ни в чём не лучшие. Простая и универсальная раса, подходит для любой ситуации, её трудно испортить. Легко играть и немного скучно. Рекомендуется совсем новичкам."},sec:{Units:["+5% attack rate"],Buildings:["+1 armor","+5% attack rate"],Upgrades:["+3Lv Unit Armor"],Magic:["Holy Light (Instantly heals unit for 100 HP)","Blizzard (Deals 100 damage in 200 AoE)","Resurrection (Revives one unit)"]}},A197:{en:"Orc",ru:"Орки",f:"Horde",diff:"Skilled",hk:"Q",by:null,rw:null,tr:{en:"Basic at a first glance, but actually far more tricky to play. Easy to learn, but difficult to master. Very buff and aura dependent race. Augments troop damage output with blind rage and frenzy.",ru:"На первый взгляд простые, но на деле куда хитрее. Легко освоить, трудно стать мастером. Сильно зависят от баффов и аур, усиливают урон войск слепой яростью."},sec:{Units:["+12% damage"],Buildings:["+20% damage"],Upgrades:["+2Lv Building Armor"],Magic:["Bloodlust (+13% attack rate for 60s)","Purge (Slows and removes buffs)","Chain Lightning (Deals 150 damage to 8 units)"]}},A198:{en:"Dwarf",ru:"Дворфы",f:"Alliance",diff:"Nightmare",hk:"W",by:"Balkron",rw:null,tr:{en:"What they lack in magic and spells, Dwarves make it up in their ingenuity. Weak starting units, but powerful late game mechanical contraptions that are resistant to almost all magic effects.",ru:"Недостаток магии дворфы восполняют изобретательностью. Слабые юниты в начале, но мощные механизмы в поздней игре, устойчивые почти ко всей магии."},sec:{Units:["+2 armor","+10% hit points","-10% attack speed"],Buildings:["+10% hit points","Barracks attacks bounce once (35% dmg loss)"],Upgrades:["+2Lv Building Armor"],Magic:["Rune Engraving (casts a random unlocked rune, up to 3 charges)","Rune #1 Heals one organic unit for 90-150 HP","Rune #2 Shield on friendly unit, blocks 90-150 magic damage","Rune #3 +20% AS to friendly unit for 60-120 sec","Rune #4 Deals 30 dmg and stuns 3-5 times in 250 AoE","Rune #5 Summons Spirit with aura for 15 sec","(+3 HP/sec / +20% damage / +15% AS)"]}},A199:{en:"Night Elf",ru:"Ночные эльфы",f:"Ancients",diff:"Skilled",hk:"Q",by:null,rw:null,tr:{en:"Dedicated and specialized units, trained to fulfil their role to the max. Balanced and strong race without apparent weaknesses. Its full potential is impresive but it rises slowly and can be hard to reach.",ru:"Узкоспециализированные юниты, каждый выполняет свою роль на максимум. Сбалансированная и сильная раса без явных слабостей. Полный потенциал впечатляет, но раскрывается медленно."},sec:{Units:["+1.5 HP/sec regeneration"],Buildings:["+0.5 HP/sec regeneration"],Upgrades:["+3Lv Building Damage"],Magic:["Rejuvenation (Heals 125 HP over 5s)","Entangling Roots (Deals 25 dmg/sec for 4s)","Lesser Starfall (Deals 150 damage in 200 AoE)"]}},A19A:{en:"Tauren",ru:"Таурены",f:"Horde",diff:"Advanced",hk:"W",by:null,rw:null,tr:{en:"Slow and steady wins the race! It is not about dealing damage, its about outliving enemy. Damage output rises slowly and peaks in late game. It depends on brute force and so cannot be denied or dispelled.",ru:"Медленно, но верно! Главное не нанести урон, а пережить врага. Урон растёт постепенно и достигает пика в поздней игре. Опирается на грубую силу, которую нельзя развеять."},sec:{Units:["+15% hit points","-10% attack rate"],Buildings:["+20% damage","-5% cost"],Upgrades:["+3Lv Melee Weapons"],Magic:["Spirit Protection (20% physical dmg reduction in 200 AoE)","Impale (Deals 100 dmg and stuns for 1s)","Ancestral Spirit (Revives one unit)"]}},A19B:{en:"Blood Elf",ru:"Кровавые эльфы",f:"Ancients",diff:"Expert",hk:"W",by:null,rw:null,tr:{en:"Glass cannons. Extremely weak starting units. Very fragile even in late game. Heavily relies on special upgrades inside towers. Delivers short outbursts of damage. Strong against buff dependent races.",ru:"Стеклянные пушки. Очень слабые юниты в начале и хрупкие даже в конце. Сильно зависят от особых улучшений в башнях, наносят короткие всплески урона. Сильны против рас, зависящих от баффов."},sec:{Units:["+5% evasion","-20% spell cooldown","-12% damage","-10% hit points"],Buildings:["+12.5% mana"],Upgrades:["+1Lv Magic"],Magic:["Slow (Slows enemy unit by 15%)","Incinerate (Deals 100 damage to unit)","Polymorph (Disables enemy unit for 4s)","Phoenix Spirit (Deals 150 damage in a line)"]}},A19C:{en:"Goblin",ru:"Гоблины",f:"Horde",diff:"Advanced",hk:"R",by:null,rw:null,tr:{en:"Goblins have frail little bodies so they have to relay on their wits and more or less powerful mechanical contraptions. And, of course, explosions. Lots and lots and lots of EXPLOSIONS.",ru:"Хрупкие гоблины полагаются на смекалку и более-менее мощные механизмы. И, конечно, на взрывы. Очень много ВЗРЫВОВ."},sec:{Units:["-30% buy cost"],Buildings:["+10% attack rate"],Upgrades:["+3Lv Ranged Weapons"],Magic:["Concussion (Gives enemy 25% chance to miss)","Rage Potion (+15% attack rate for 60s)","Grenade (Deals 150 damage in 200 AoE)"]}},A19D:{en:"Troll",ru:"Тролли",f:"Horde",diff:"Skilled",hk:"A",by:null,rw:null,tr:{en:"Why so serious? Come and have a smoke with us! Fragile in early game, unpredictable in late game. Debilitates and confuses enemy. You won't win all games, but you will have fun in every single one.",ru:"Чего такой серьёзный? Садись, покурим! Хрупкие в начале, непредсказуемые в конце. Ослабляют и путают врага. Победишь не всегда, но веселье гарантировано."},sec:{Units:["+5% evasion","-5% hit points"],Buildings:["+10% attack rate","+10% hit points"],Upgrades:["+3Lv Ranged Weapons","-5% costs in Main building"],Magic:["Healing Wave (Heals 60 HP for 2 units)","Hex (Reduces target's dmg by -15%, AS by -8%)","Forked Lightning (Deals 200 damage to 6 units)"]}},A19E:{en:"Demon",ru:"Демоны",f:"Chaos",diff:"Beginner",hk:"W",by:null,rw:null,tr:{en:"Extremely powerful with no real weaknesses. Demons reign in their realm virtually unchalanged. Luckily this is not their realm and keeping dimensional portals open for the supplylines is very expensive.",ru:"Чрезвычайно сильны и почти без слабостей. В своём мире демоны правят безраздельно, но это не их мир — держать порталы для снабжения открытыми очень дорого."},sec:{Units:["+12% damage","-10% attack rate","+30% buy cost"],Buildings:["+2 armor"],Upgrades:["+3Lv Building Damage","+10% cost"],Magic:["Death Coil (Instantly heals unit for 125 HP)","Rain of Fel (Deals 100 damage in 200 AoE)","Animate Dead (Raises 1 dead unit for 30s)"]}}};var Gn={x003:{k:"other",n:"Arakkoa Sanctuary (Lv3)",i:665},x009:{k:"other",n:"Pandarian Sanctuary (Lv3)",i:664},x00e:{k:"unit",n:"Archdruid",i:551},x00m:{k:"other",n:"Fort (Lv3)",i:663},x00q:{k:"unit",n:"Exalted Oracles",i:515},x00s:{k:"unit",n:"Veilweaver",i:514},x00t:{k:"unit",n:"Initiate",i:709},x00u:{k:"unit",n:"Ravenguard",i:710},x00v:{k:"unit",n:"Scout",i:711},x00x:{k:"unit",n:"x00x"},x00z:{k:"unit",n:"Dark Spirit",i:712},"x00{":{k:"unit",n:"Guild War Banner",i:713},"x00|":{k:"bonus",n:"Lavablood Hurler",i:714,d:`Unlocked upgrades:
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
Draconid Lance 
Draconid Scale 
Devour 
Dragon Scale Shield
Dragon Hide`},"x00}":{k:"unit",n:"Lavablood Hurler",i:714},x012:{k:"bonus",n:"Large Golem",i:715,d:`Forged Unit 
Strong Vs Melee Unit 
Weak Vs Spellcaster`},x01p:{k:"unit",n:"Polo",i:716},x01t:{k:"unit",n:"Earth Panda"},x01v:{k:"unit",n:"Shui",i:717},x01w:{k:"unit",n:"Brewmaster"},x01z:{k:"unit",n:"Catapult",i:519},"x01{":{k:"unit",n:"Pegasus Rider",i:718},"x01|":{k:"unit",n:"Mortar",i:719},"x01~":{k:"unit",n:"Satyr Leader",i:720},"x02!":{k:"unit",n:"Plague Treant",i:721},x026:{k:"other",n:"Pandarian Hall (Lv2)",i:722},x027:{k:"other",n:"Pandarian Hall (Lv3)",i:722},x028:{k:"other",n:"Pandarian Hall (Lv4)",i:722},x02a:{k:"other",n:"Foundation",i:235},x02b:{k:"other",n:"Arakkoa Tower",i:723},x02c:{k:"other",n:"Flames Totem",i:724},x02n:{k:"other",n:"Arakkoa Hall (Lv2)",i:725},x02o:{k:"other",n:"Arakkoa Hall (Lv3)",i:725},x02p:{k:"other",n:"Arakkoa Hall (Lv4)",i:725},x02r:{k:"other",n:"Voron",i:726},x02s:{k:"other",n:"Featherstrike",i:727},x02t:{k:"other",n:"Mercenary Camp (Lv1)",i:728},x02u:{k:"other",n:"Mercenary Camp (Lv2)",i:728},x02v:{k:"unit",n:"Mercenary Camp (Lv3)",i:728},x02w:{k:"unit",n:"Mercenary Camp (Lv4)",i:728},x02y:{k:"other",n:"Mortar Tower",i:729},x02z:{k:"other",n:"Voidwraith",i:730},"x02{":{k:"other",n:"Voidwalker",i:712},x031:{k:"unit",n:"Soul Stealer",i:731},x032:{k:"unit",n:"Trickster",i:732},x033:{k:"unit",n:"Defiler",i:733},x034:{k:"unit",n:"Knight Of Nightmares",i:734}};var jn={o02I:{k:"unit",n:"Draconid Warrior",i:643},o02J:{k:"unit",n:"Draconid Archer",i:644},o02K:{k:"unit",n:"Draconid Mage",i:645},o02L:{k:"unit",n:"Draconid Champion",i:646},o02M:{k:"unit",n:"Black Drake",i:647},o02N:{k:"unit",n:"Black Dragon",i:648},o02Q:{k:"other",n:"Barracks (Lv2)",i:649},o02R:{k:"other",n:"Barracks (Lv3)",i:649},o02S:{k:"other",n:"Barracks (Lv4)",i:649},o02Z:{k:"unit",n:"Ranger",i:650},o030:{k:"unit",n:"Vulpera Сhemist",i:651},o031:{k:"unit",n:"Hyena Rider",i:652},o032:{k:"unit",n:"Vulture",i:653},o033:{k:"unit",n:"Fire Tail",i:654},o03G:{k:"unit",n:"Ogre Magi",i:655},o03I:{k:"unit",n:"Fighter",i:656},o03J:{k:"unit",n:"Poacher",i:657},o03K:{k:"unit",n:"Shaman",i:658},o03L:{k:"unit",n:"Hog Rider",i:659},o03M:{k:"unit",n:"Hawk Rider",i:660},o03N:{k:"unit",n:"Stonecrusher",i:661},o03R:{k:"unit",n:"Troll Hexer",i:622},o03T:{k:"unit",n:"Palemane Ranger",i:539},o03U:{k:"unit",n:"Treasure Hunter",i:540},o03X:{k:"unit",n:"Dire Gnoll",i:543},o03Y:{k:"unit",n:"Scavenger",i:662},o04A:{k:"unit",n:"Totemic Catapult",i:640},o04B:{k:"bonus",n:"Altar of Heroes",i:134,d:`Guff replaces Bovan 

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
  (`},o04G:{k:"unit",n:"Obsidian Dragon",i:534},o04H:{k:"bonus",n:"Altar of Heroes",i:135,d:`Gul'dan replaces Gorr 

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

Fel Rain (`},o04P:{k:"other",n:"Fort (Lv2)",i:663},o04Q:{k:"other",n:"Pandarian Sanctuary (Lv2)",i:664},o04R:{k:"other",n:"Arakkoa Sanctuary (Lv2)",i:665},o04T:{k:"bonus",n:"Dalaran's Assistance",i:666,d:`Unlocked upgrades:
+1 level of Call to Arms

 Mages of Dalaran hold many secrets of arcane arts, some of which are very powerful to use in the conflict 

Type: Unique Bonus`},o04W:{k:"bonus",n:"Deep Dark Fantasy",i:102,d:`Mustakrakish replaces Neptulon 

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
  325-475`},o04X:{k:"bonus",n:"Altar of Heroes",i:136,d:`Anzu replaces Apex 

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
  Summons 3-6`},o050:{k:"unit",n:"Footman",i:667},o051:{k:"unit",n:"Rifleman",i:668},o052:{k:"unit",n:"Sorcerer",i:669},o053:{k:"unit",n:"Guardsman",i:670},o054:{k:"unit",n:"Flibuster",i:671},o055:{k:"unit",n:"Cannoneer Team",i:672},o058:{k:"other",n:"Barracks (Lv2)",i:673},o059:{k:"other",n:"Barracks (Lv3)",i:673},o05A:{k:"other",n:"Barracks (Lv4)",i:673},o05C:{k:"other",n:"Castle (Lv2)",i:674},o05D:{k:"other",n:"Castle (Lv3)",i:675},o05F:{k:"bonus",n:"Trained Knights",i:676,d:`Unlocked upgrades: 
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

Type: Mid Game Push / Unit Power`},o05G:{k:"unit",n:"Knight",i:676},o05J:{k:"bonus",n:"Royal Guards",i:677,d:`Unlocked upgrades: 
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
Kultiras S`},o05K:{k:"unit",n:"Royal Guards",i:677},o05L:{k:"bonus",n:"Water Power",i:678,d:`Unlocked upgrades: 
+1 level of Heavy Armor 
+1 level of Healing Hand 

Reduces spell damage to Footman and Guardsman by 25% and increases HP by 50 and armor by 2 

Type: Anti Magic Damage / Unit Power`},o05M:{k:"bonus",n:"Air Support",i:679,d:`Unlocked upgrades: 
+1 level of Amulet of Vitality 

Spawn 1 Airship every 2 wave 
Abilities: 
Cargo Compartment (Support Aura) 
 (Amulet of Vitality restores +1 charge in 500 AoE) 
Start Kit (Support Spell) 
 (+2 charges to units in 500 AoE) 
 (can be used only once)
 (works even if Innate Skill is not researched yet)`},o05O:{k:"bonus",n:"Dwarven Mechanisms",i:680,d:`Unlocked upgrades: 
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
Gunpo`},o05P:{k:"unit",n:"Ground Machine",i:680},o05S:{k:"bonus",n:"Fleet Medics",i:681,d:`Unlocked upgrades: 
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
 `},o05T:{k:"unit",n:"Fleet Medics",i:681},o05V:{k:"bonus",n:"Altar of Heroes",i:133,d:`Hero Unit (Melee) 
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
`},o05Y:{k:"bonus",n:"Harbor",i:682,d:`The world still holds many dangers, which can be either worth the risk, or be our doom 

Type: Unique Bonus`},o1zg:{k:"unit",n:"Troll Turtle",i:491},oalt:{k:"bonus",n:"Shaman Tent",i:532,d:`Unlocked upgrades: 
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
 (affects non-Hero unit`},obar:{k:"bonus",n:"Elite Barracks",i:683,d:`Unlocked upgrades: 
+1 level of Feral Instincts 
+1 level of Taste for Blood 

Reduces spell damage to Grunt, Scout, Shaman and Raider by 20% and increases their hit points by 50. 

Type: Anti Magic / Unit Power`},ocbw:{k:"bonus",n:"Elite Barracks",i:596,d:`Unlocked upgrades: 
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
Arcanite`},odoc:{k:"unit",n:"Witch Doctor",i:684},ofor:{k:"bonus",n:"Spirit Realm Portal",i:685,d:`Unlocked upgrades: 
+1 level of Kodo Celebrities 

Icreases Chief's Hall and Spirit Medium mana by 10%. Unlocks upgrades for them inside this building. Reduces cooldowns of defensive Chief's Hall spells by 30%. 

Type: Magic Power / Base Defence`},ogre:{k:"bonus",n:"Beastiary",i:609,d:`Unlocked upgrades: 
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

Type: Unit Power`},ogrk:{k:"unit",n:"Skullsplinter",i:686},ogru:{k:"unit",n:"Grunt",i:687},ohun:{k:"unit",n:"Headhunter",i:688},onzg:{k:"unit",n:"Beastrider",i:689},oosc:{k:"unit",n:"Kodo Beast",i:609},orai:{k:"unit",n:"Raider",i:690},oshm:{k:"unit",n:"Shaman",i:691},oshy:{k:"bonus",n:"Altar of Bwonsamdi",i:692,d:`Bwonsamdi replaces Zul'Jin 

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
  (45 second cooldown) 

Shadow Projection (Summoni`},ospm:{k:"unit",n:"Spirit Walker",i:693},ospw:{k:"unit",n:"Spirit Medium",i:694},otau:{k:"unit",n:"Champion",i:695},otbr:{k:"unit",n:"Batrider",i:696},otrb:{k:"bonus",n:"Hesper's Toy",i:697,d:`Every 60 seconds summons random positive or negative aura that affects all units on the map. 

Type: Trolling / Unique Bonus`},otto:{k:"bonus",n:"Tribal Totem",i:693,d:`Unlocked upgrades: 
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
Spiritism (Upgrades Abilit`},owar:{k:"unit",n:"Berserker",i:590},ownr:{k:"unit",n:"Wyvern",i:698},owyv:{k:"unit",n:"Wind Rider",i:699},uabo:{k:"unit",n:"Abomination",i:700},uaod:{k:"bonus",n:"Dimensional Portal",i:685,d:`Unlocked upgrades: 
+1 level of Soul Harvest 

Icreases Citadel and Diabolist mana by 10%. Unlocks upgrades for them inside this building. Reduces cooldowns of defensive Citadel spells by 30%. 

Type: Magic Power / Base Defence`},uban:{k:"unit",n:"Banshee",i:701},ucry:{k:"unit",n:"Crypt Fiend",i:702},ugar:{k:"unit",n:"Gargoyle",i:703},ugho:{k:"unit",n:"Ghoul",i:704},umtw:{k:"unit",n:"Meat Wagon",i:705},unec:{k:"unit",n:"Necromancer",i:706},unp1:{k:"bonus",n:"Corrupted Ogre Magi",i:707,d:`Unlocked upgrades: 
+1 level of Ogre Magic Bonk 

Corrupted Ogre Magi replaces Ogre Magi 
Support Unit 
+300 HP
+3 armor 
Abilities: 
Devour Magic (Disable Spell) 
 (dispels buffs in 150 AoE) 
 (restores 50 HP per buff) 
Upgrades used: 
Fel Magic (use ability) 
Chaos Armor 
Abyssal Guards 
Demon Blood
Ogre Magic Bonk 
`},usap:{k:"bonus",n:"Dimensional Portal",i:708,d:`Sargeras replaces Archimonde 

Special Unit (Melee) 
Gets special items at Lv18/22/28/34 
Role: Pusher 
Can learn:
Decimation (Damage Spell)
  325-475 damage in a wide line, 6-12s stun, 5-35 DPS for 10s 
  (1000 range)
  (30s cooldown)

Mass Life Drain (Damage Spell)
  48-120 DPS to all enemies for 3s, heals by 35% of `},ushp:{k:"bonus",n:"Dimensional Portal",i:685,d:`Your units have a 5/10/15/20% chance of being reborn into Void after death. 
(affects organic units only) 

Type: Unit Power / Unique Bonus`}};var Wn={ncbc:{k:"bonus",n:"Elite Barracks",i:580,d:`Unlocked upgrades: 
+1 level of Indomitable Will 

Reduces spell damage to Axeman, Pikeslinger, Spirit Medium and Champion by 20%, increases their hit points by 25 and armor by 2. 

Type: Anti Magic / Unit Power`},ncbd:{k:"bonus",n:"Mighty Fighters",i:520,d:`Unlocked upgrades: 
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
Me`},nchg:{k:"unit",n:"Slasher",i:581},nchr:{k:"unit",n:"Raider",i:582},nchw:{k:"unit",n:"Warlock",i:583},nct1:{k:"bonus",n:"Coral Bed",i:584,d:`Unlocked upgrades: 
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
Razo`},ndh0:{k:"bonus",n:"Recycling Factory",i:585,d:`Repurposes your destoryed mechanical units, allowing you to use them again in different ways

Type: Unit Utility / Unique Bonus`},ndh1:{k:"bonus",n:"Goblin Laboratory",i:586,d:`Unlocked upgrades: 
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
`},ndqn:{k:"unit",n:"Succubus",i:587},ndtr:{k:"unit",n:"Tech Geek",i:502},nef0:{k:"bonus",n:"Goblin Merchant",i:588,d:`Your heroes will receive a random item for hero kill by them or your units and every 4 level. Items can combine into many combinations. You can sell random items to free up inventory slots. 

Type: Hero Power / Economy Boost`},nef3:{k:"bonus",n:"Deceiver's Gate",i:107,d:`Kil'jaeden replaces Mannoroth 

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
  (700 ar`},nef4:{k:"bonus",n:"Dimensional Gate",i:521,d:`Unlocked upgrades: 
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
Burning A`},nef6:{k:"bonus",n:"Fel Hound Rider",i:589,d:`Unlocked upgrades: 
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
Ch`},negm:{k:"bonus",n:"Fountain of Blood",i:590,d:`Unlocked upgrades: 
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
Ch`},nele:{k:"unit",n:"Water Elemental",i:578},nemi:{k:"unit",n:"Mage",i:591},nenf:{k:"unit",n:"Enforcer",i:592},nerd:{k:"unit",n:"Man'ari Diabolist"},nerw:{k:"unit",n:"Eredar Witch",i:593},nfel:{k:"unit",n:"Fel Stalker",i:594},nfgl:{k:"unit",n:"Flesh Giant",i:497},nfrl:{k:"unit",n:"Brawler",i:595},nftb:{k:"unit",n:"Veteran Headhunter",i:596},nfv0:{k:"bonus",n:"Underground Chambers",i:597,d:`Icreases Shrine of Azshara and Gorgon mana by 10%. Unlocks more upgrades inside this building. Reduces cooldowns of defensive Shrine spells by 30%. 

Type: Magic Power / Base Defence`},nfv2:{k:"bonus",n:"Arcane Academy",i:598,d:`Unlocked upgrades: 
+1 level of Mana Shield 

Reduces spell damage to Strider, Archer, Guardian, Sorceress, Bladedancer and Dragonhawk Rider by 20% and increases their hit point regeneration by 1.5 HP/s. 

Type: Anti Magic / Unit Power`},nggr:{k:"unit",n:"Tauren Veteran",i:599},ngir:{k:"unit",n:"Stym Roller",i:600},ngna:{k:"unit",n:"Crossbowman",i:601},ngns:{k:"unit",n:"Crossbowman",i:602},ngnw:{k:"unit",n:"Pikeslinger",i:603},ngwr:{k:"bonus",n:"Goblin Laboratory",i:600,d:`Unlocked upgrades: 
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
Spere`},nhef:{k:"unit",n:"Swordsman",i:604},nhyc:{k:"unit",n:"Sea Turtle",i:605},nhyh:{k:"unit",n:"Hydra Hatchling",i:584},ninc:{k:"unit",n:"Infernal Contraption",i:606},nitt:{k:"unit",n:"Engineer",i:607},nkog:{k:"unit",n:"Ragetotem Skirmisher",i:608},nlld:{k:"unit",n:"Black Knight",i:609},nmed:{k:"unit",n:"Rogue Wizard",i:610},nmpe:{k:"unit",n:"Ancient Defender",i:611},nmr0:{k:"bonus",n:"Elite Barracks",i:608,d:`Unlocked upgrades: 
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
Up`},nmr3:{k:"bonus",n:"Grenadiers",i:571,d:`Unlocked upgrades: 
+1 level of Grenade Belt 
+1 level of Flaming Rounds 

Grenadier replaces Rifleman 
Ranged Unit 
-125 range 
+12 damage 
+100 HP 
Abilities: 
Grenade Belt (Passive Skill) 
 (has 2 additional Grenades)  
Upgrades used: 
Gunpowder 
Mithril Armor 
Shiny Treasure 
Grenade Kit 
Flaming Rounds (150 AoE) 
`},nmr6:{k:"bonus",n:"Altar of Elders",i:612,d:`Malorne replaces Cenarius 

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

Rekindle (Healing Spell) 
  140-200 HP to 6-12 un`},nmr7:{k:"bonus",n:"Elite Barracks",i:604,d:`Unlocked upgrades: 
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

Type: Early Push / Unit Power`},nmr9:{k:"bonus",n:"Tribal Totem",i:599,d:`Unlocked upgrades: 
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
 (-10% attack`},nmra:{k:"bonus",n:"Demonic Statue",i:593,d:`Unlocked upgrades: 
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
Corrupted Ar`},nmrf:{k:"bonus",n:"Demonic Statue",i:613,d:`Increases Felguard, Diabolist and Fel Stalker attack rate by 7% and allows them to reduce their target's armor by 4/6/8 for 45 seconds. 
(upgrades together with Chaos Citadel) 
(does not affect Special unit) 

Type: Unit Power`},nmrk:{k:"bonus",n:"Spawning Grounds",i:614,d:`Unlocked upgrades: 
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
Razorspine Scal`},nmyr:{k:"unit",n:"Siren",i:615},nnmg:{k:"unit",n:"Rocket Buggy",i:616},nnrg:{k:"unit",n:"Myrmidon",i:617},nnrs:{k:"unit",n:"Royal Guard",i:614},nnsw:{k:"unit",n:"Gorgon",i:618},nntr:{k:"unit",n:"Axe Thrower",i:535},nsgg:{k:"unit",n:"Scrap Bot",i:586},nshp:{k:"bonus",n:"Altar of the Depths",i:619,d:`Illidan 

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
  Chance for double attack 1`},nskm:{k:"unit",n:"Marksman",i:577},nslr:{k:"unit",n:"Fel Hound Rider",i:589},nsnp:{k:"unit",n:"Snap Dragon",i:620},nsra:{k:"unit",n:"Alchemist",i:621},nttt:{k:"bonus",n:"Mercenary Camp",i:479,d:`Unlocked upgrades: 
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
Field`},nvr1:{k:"bonus",n:"Elite Barracks",i:477,d:`Unlocked upgrades: 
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
Incinerating Arrows`},nwc2:{k:"bonus",n:"Voodoo Lounge",i:622,d:`Unlocked upgrades: 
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
Upg`},nwgs:{k:"unit",n:"Couatl",i:623},nwrg:{k:"unit",n:"Blaster",i:586},nyym:{k:"unit",n:"Sorcerer",i:485},nzep:{k:"unit",n:"Zeppelin",i:624},nzom:{k:"unit",n:"Zombie",i:492},o000:{k:"other",n:"Grand Hall (Lv3)",i:625},o003:{k:"other",n:"Castle (Lv2)",i:626},o004:{k:"other",n:"Castle (Lv3)",i:626},o006:{k:"other",n:"Grand Hall (Lv2)",i:627},o008:{k:"other",n:"Outpost (Lv2)",i:628},o009:{k:"other",n:"Outpost (Lv3)",i:628},o00C:{k:"other",n:"Fortress (Lv2)",i:629},o00D:{k:"other",n:"Fortress (Lv3)",i:629},o00F:{k:"other",n:"Stronghold (Lv2)",i:630},o00G:{k:"other",n:"Keep (Lv2)",i:631},o00H:{k:"other",n:"Chief's Hall (Lv3)",i:632},o00I:{k:"other",n:"Chief's Hall (Lv2)",i:633},o00J:{k:"other",n:"Stronghold (Lv3)",i:634},o00L:{k:"other",n:"Necropolis (Lv2)",i:635},o00M:{k:"other",n:"Necropolis (Lv3)",i:635},o00O:{k:"other",n:"Chaos Citadel (Lv2)",i:636},o00P:{k:"other",n:"Chaos Citadel (Lv3)",i:636},o00R:{k:"other",n:"Keep (Lv3)",i:631},o00S:{k:"other",n:"Shrine of Azshara (Lv3)",i:637},o00U:{k:"other",n:"Shrine of Azshara (Lv2)",i:638},o00V:{k:"other",n:"Arcane Sanctum (Lv3)",i:639},o00X:{k:"other",n:"Arcane Sanctum (Lv2)",i:639},o02E:{k:"bonus",n:"Totemic Catapult",i:640,d:`Unlocked upgrades: 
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
 (deals 750 damage to Hero unit)`},o02G:{k:"other",n:"Dragon Keep (Lv2)",i:641},o02H:{k:"other",n:"Dragon Keep (Lv3)",i:642}};var In={hlum:{k:"bonus",n:"Goblin Laboratory",i:508,d:`Unlocked upgrades: 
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
 (dispels `},hmpr:{k:"unit",n:"Strider",i:509},hmtt:{k:"unit",n:"Steam Tank",i:510},hrtt:{k:"unit",n:"Ballista",i:511},hsor:{k:"unit",n:"Sorceress",i:512},n00A:{k:"bonus",n:"Royal Guard",i:513,d:`Unlocked upgrades: 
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

Type`},n00B:{k:"bonus",n:"Arcane Academy",i:514,d:`Unlocked upgrades: 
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
Sp`},n00D:{k:"bonus",n:"Altar of Fangs",i:515,d:`Unlocked upgrades: 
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
Vo`},n00E:{k:"bonus",n:"Kesha",i:516,d:`Unlocked upgrades: 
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
Magic Shuriken (10% d`},n00H:{k:"bonus",n:"Bronze Dragon",i:517,d:`Unlocked upgrades: 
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

Type: Air Power`},n00I:{k:"bonus",n:"Pandaren Stealth",i:518,d:`Unlocked upgrades: 
+1 level of WINE WINE 

Reduces spell damage to Mushi, Shui, Brewmaster and Polo by 20% and increases HP by 25. Your units become invisible. 

Type: Anti Magic Damage / Unit Power`},n00K:{k:"bonus",n:"Catapult",i:519,d:`Unlocked upgrades: 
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
Elemental Mix `},n00L:{k:"unit",n:"Thunderhorn Warrior",i:520},n00M:{k:"unit",n:"Naga-Witch",i:457},n00N:{k:"unit",n:"Fel Orc Spearthrower",i:521},n00O:{k:"unit",n:"Mushi",i:522},n00Q:{k:"unit",n:"Owl Rider",i:523},n00X:{k:"unit",n:"Elite Ambusher",i:524},n00Y:{k:"bonus",n:"Darkbreed Assassins",i:441,d:`Unlocked upgrades: 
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
Dragon'`},n00Z:{k:"bonus",n:"Elite Ambushers",i:524,d:`Unlocked upgrades: 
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
Draconid Sca`},n010:{k:"unit",n:"Lavablood Chosen",i:525},n011:{k:"bonus",n:"Lavablood Chosen",i:525,d:`Unlocked upgrades:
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
 (1`},n013:{k:"bonus",n:"Ancient Drakes",i:526,d:`Unlocked upgrades: 
+1 level of Melting Armour 

Ancient Drakes replaces Black Drake 
Air Unit 
+10% attack rate 
+200 HP
Abilities: 
Ancient Fury (Passive Skill) 
 (15% to deal 2x damage)
Dragon Wrath (Passive Skill) 
 (15% to deal 100 damage in 200 AoE) 
Upgrades used:
Draconid Lance 
Draconid Scale 
Dragon's Blood 
`},n017:{k:"unit",n:"Demon Archer",i:498},n01J:{k:"unit",n:"Vulpera Sniper",i:527},n01K:{k:"bonus",n:"Vulpera Snipers",i:527,d:`Unlocked upgrades: 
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
Fast`},n01N:{k:"unit",n:"Murloc Figther",i:528},n01P:{k:"bonus",n:"Vixen Diplomacy",i:529,d:`Unlocked upgrades: 
+1 level of Careful Investments 

Spawns 1 Vulpera Caravan every 2 waves 
Melee Unit 
Abilities: 
Supplies (Passive Skill) 
 (grants 1 random item to allies every 60 sec) 
 (upgrades with magic) 
A Fair Trade (Economy Boost) 
 (on death: 30 gold to the killer, 20 gold to you) 

(Good Business can be`},n01Q:{k:"bonus",n:"Altar of Gold",i:530,d:`Our scouts have discovered this ancient Altar on one of their missions. It seems it demands some rituals to be completed in order to power up. We are sure if we complete all the rituals, the reward for our efforts will be mighty worth it...

Type:  Unique Bonus / Economy Boost`},n01X:{k:"bonus",n:"Tavern Brawl",i:531,d:`Increases Zealot, Rifleman and Battle Priest attack rate by 10%. 
Organic units get Beer buff on attack.

Abilities: 
Mug of Beer (Passive Skill) 
 10-20% chance to get positive Beer buff, 5% to get Beer debuff 
 (each effect of Beer modifies 2 random stats) 
 (+/-2 dmg, +/-2% AS, +/-1 armor, +/-1 HP/sec) 
 on 15 Beer `},n021:{k:"bonus",n:"Arksay",i:123,d:`Arksay replaces Jenoth 

Hero Unit (Range) 
-10% buy cooldown 
Gets special items at Lv4/8/14/20
Role: Hybrid (Summoner/Disabler) 

Can learn: 
A Small Contract (Summoning Spell) 
  summons 2 Hellhounds for 12-18 seconds 
  (45 second cooldown) 

Dark Portal (Summoning Spell) 
  summons a random Void every 5s. Lasts 30`},n022:{k:"unit",n:"Warlock",i:532},n029:{k:"unit",n:"Worg Riders",i:480},n02C:{k:"bonus",n:"Nefarian's Roost",i:432,d:`Nefarian replaces Ashmaw 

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
  (45 se`},n02F:{k:"bonus",n:"Cataclysm",i:533,d:`Unlocked upgrades: 
+1 level of your Aspect Upgrade

Void Rift in the middle of the map: your Heroes take control of it and its powers serve you 

Rift Essence:
While you control the Rift, every enemy killed in the middle gives 1 Essence 
Any enemy Hero killed gives 50 Essence, a Special Unit 100 
+10 Essence every min`},n02G:{k:"bonus",n:"Dragon Nest",i:534,d:`Unlocked upgrades: 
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
Draconid Lance 
Draconid Scal`},n02M:{k:"bonus",n:"Source of Magic",i:459,d:`Icreases Pandarian Sanctuary and Brewmaster mana by 10%. Unlocks upgrades for them inside this building. Reduces cooldowns of defensive Pandarian Sanctuary spells by 30% 

Type: Magic Power / Base Defence`},n02O:{k:"bonus",n:"Mercenary Camp",i:535,d:`Unlocked upgrades: 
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
 (has half`},n02T:{k:"other",n:"Barracks (Lv2)",i:536},n02U:{k:"other",n:"Barracks (Lv3)",i:536},n02V:{k:"other",n:"Barracks (Lv4)",i:536},n02Z:{k:"other",n:"Camp Gnoll (Lv2)",i:537},n030:{k:"other",n:"Camp Gnoll (Lv3)",i:538},n034:{k:"bonus",n:"Death from Shadows",i:539,d:`Unlocked upgrades: 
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

Type`},n035:{k:"bonus",n:"Finders of Shiny",i:540,d:`Unlocked upgrades: 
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
Upgrad`},n036:{k:"bonus",n:"Experienced Fighters",i:541,d:`Unlocked upgrades: 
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
Scavenged Ar`},n037:{k:"bonus",n:"Trained War Hogs",i:542,d:`Unlocked upgrades: 
+1 level of Bestial Agillity 

Gives 30/50/70% chance that Boar will dismount when his Hog Rider is killed. Unmounted Boar has the same damage and health but reduced evasion. It can use Feeding Frenzy and Bestial Agility upgrades. 
(can be upgraded inside this building) 

Type: Mid Game Push / Unit `},n039:{k:"bonus",n:"Distant Relatives",i:543,d:`Unlocked upgrades: 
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
Scavenge`},n03C:{k:"bonus",n:"Kobold Slaves",i:544,d:`Gain ability to call for a surprise attack by underground group of Kobolds within 3500 of your base. The size, power and availability of this group can be upgraded in this building. You can also pay a tribute to get Kobold King himself to assist this group each time it is called 

Type: Unique Bonus`},n041:{k:"bonus",n:"Coral Bed",i:545,d:`Unlocked upgrades: 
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
R`},n04C:{k:"unit",n:"Murloc Spear Thrower",i:546},n04D:{k:"unit",n:"Murloc Mage",i:547},n04E:{k:"unit",n:"Murloc Tiderunner",i:548},n04F:{k:"unit",n:"Murloc Sage",i:549},n04G:{k:"unit",n:"Murloc Catapult",i:550},n04M:{k:"bonus",n:"Hunter's Hall",i:551,d:`Unlocked upgrades: 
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
Druidis`},n04R:{k:"bonus",n:"Questionable Evolution",i:552,d:`Unlocked upgrades: 
+1 level of Ocean Spill 

Allows you to make a quick evolutionary leap with possible defects 

Type: Unique Bonus`},n04Z:{k:"unit",n:"Felguard"},n055:{k:"other",n:"Venthyr Town (Lv2)",i:553},n056:{k:"other",n:"Venthyr Town (Lv3)",i:553},n057:{k:"unit",n:"Venthyr Warrior",i:554},n058:{k:"unit",n:"Slaver",i:555},n059:{k:"unit",n:"Blood Knight",i:556},n05A:{k:"unit",n:"Soul Master",i:557},n05B:{k:"unit",n:"Screamer Bat",i:558},n05C:{k:"unit",n:"Bloodapult",i:559},n05F:{k:"other",n:"Venthyr Barrack (Lv2)",i:560},n05G:{k:"other",n:"Venthyr Barrack (Lv3)",i:560},n05H:{k:"other",n:"Venthyr Barrack (Lv4)",i:560},n05P:{k:"unit",n:"Jailers",i:561},n05Q:{k:"bonus",n:"Jailers",i:561,d:`Unlocked upgrades: 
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
`},n05S:{k:"bonus",n:"Royal Blood Knight",i:562,d:`Unlocked upgrades: 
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
B`},n05V:{k:"bonus",n:"Stone Legion Veteran",i:563,d:`Unlocked upgrades: 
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
Upgra`},n064:{k:"bonus",n:"Fountain Of Blood",i:564,d:`Icreases Soul Master and Venthyr Town mana by 10%. Unlocks more upgrades inside this building.

Type: Magic Power / Base Defence`},n065:{k:"bonus",n:"Orb of Blood",i:565,d:`Increases Venthyr Warrior, Slaver, Soul Master and Blood Knight attack rate by 7% and after kill increases max amount of HP on 20/40/60 
(affects organic units only) 
(upgrades together with Venthyr Town) 

Type: Unit Power`},n066:{k:"bonus",n:"Glory for Anime",i:566,d:`Unlocked upgrades: 
+1 level of Blood Throne 

Venthyr are an aristocratic race, in charge of souls burdened with anger and pride. While they are sending them to the harsh route of salvation, they also gather precious Anima. And said Anima can be used for our own gain...

Type: Unique Bonus`},n991:{k:"bonus",n:"Mercenary Camp",i:567,d:`Unlocked upgrades: 
+1 level of Critical Strike 

Reduces spell damage to Enforcer, Javelineer, Rogue Wizard and Marauder by 20% and increases their hit points by 25 and armor by 2. Your units become invisible. 

Type: Anti Magic Damage / Unit Power`},nano:{k:"unit",n:"Marauder",i:568},nass:{k:"unit",n:"Scout",i:569},nban:{k:"unit",n:"Axeman",i:570},nbee:{k:"unit",n:"Grenadier",i:571},nbel:{k:"unit",n:"Bladedancer",i:572},nbrg:{k:"unit",n:"Javelineer",i:573},ncat:{k:"unit",n:"Catapult",i:574},ncb1:{k:"bonus",n:"Altar of Storms",i:575,d:`Increases Grunt, Raider and Shaman attack rate by 7% and gives them 14%/18%/22% chance to deal 25 damage up to 3 units with each attack. 
(upgrades together with Fortress) 

Type: Unit Power`},ncb4:{k:"bonus",n:"Arcane Academy",i:455,d:`Unlocked upgrades: 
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
Silveri`},ncb7:{k:"bonus",n:"Arcane Academy",i:576,d:`Unlocked upgrades: 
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
Silverite Weap`},ncb8:{k:"bonus",n:"Elite Barracks",i:577,d:`Unlocked upgrades: 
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
Advanced Bal`},ncba:{k:"bonus",n:"Arcane Academy",i:578,d:`Unlocked upgrades:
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
Advanced Ballistics`},ncbb:{k:"bonus",n:"Beastiary",i:579,d:`Unlocked upgrades: 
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
Impenetrable `}};var _n={edot:{k:"unit",n:"Druid of the Talon",i:452},edry:{k:"unit",n:"Dryad",i:447},ehpr:{k:"unit",n:"Hippogryph Rider",i:453},eilw:{k:"unit",n:"Slingshot",i:454},enec:{k:"unit",n:"Blood Knight",i:455},esen:{k:"unit",n:"Huntress",i:456},etoa:{k:"bonus",n:"Naga-Witch",i:457,d:`Unlocked upgrades: 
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
 (affec`},etoe:{k:"bonus",n:"Nazjatar Gate",i:458,d:`Our Queen Azshara, in pursuit of power has gone too far. However, she managed to make a deal with the Old Gods, saving us. Or perhaps, dooming us? 

Type: Unique Bonus`},etol:{k:"bonus",n:"Fountain of Life",i:459,d:`Icreases Tree of Life and Druid mana by 10%. Unlocks upgrades for them inside this building. Reduces cooldowns of defensive Tree of Life spells by 30%. 

Type: Magic Power / Base Defence`},h00C:{k:"other",n:"Barracks (Lv3)",i:460},h00D:{k:"other",n:"Barracks (Lv2)",i:460},h00E:{k:"other",n:"Barracks (Lv2)",i:461},h00F:{k:"other",n:"Hall of Warriors (Lv2)",i:462},h00G:{k:"other",n:"Hall of Warriors (Lv3)",i:462},h00H:{k:"other",n:"Barracks (Lv3)",i:461},h00I:{k:"other",n:"Tribal Totem (Lv2)",i:463},h00J:{k:"other",n:"Armory (Lv2)",i:464},h00K:{k:"other",n:"Armory (Lv3)",i:464},h00L:{k:"other",n:"Tribal Totem (Lv3)",i:463},h00M:{k:"other",n:"Voodoo Hut (Lv2)",i:465},h00N:{k:"other",n:"Voodoo Hut (Lv3)",i:465},h00O:{k:"other",n:"Chaos Spire (Lv3)",i:466},h00P:{k:"other",n:"Chaos Spire (Lv2)",i:466},h00Q:{k:"other",n:"Graveyard (Lv2)"},h00R:{k:"other",n:"Graveyard (Lv3)"},h00S:{k:"other",n:"Portal (Lv3)",i:467},h00T:{k:"other",n:"Portal (Lv2)",i:467},h00U:{k:"other",n:"Ancient of War (Lv3)",i:468},h00V:{k:"other",n:"Ancient of War (Lv2)",i:468},h00W:{k:"other",n:"Temple of Tides (Lv2)",i:469},h00X:{k:"other",n:"Temple of Tides (Lv3)",i:469},h00Y:{k:"other",n:"Barracks (Lv3)",i:470},h00Z:{k:"other",n:"Barracks (Lv2)",i:470},h010:{k:"other",n:"Barracks (Lv4)",i:460},h011:{k:"other",n:"Hall of Warriors (Lv4)",i:462},h012:{k:"other",n:"Armory (Lv4)",i:464},h013:{k:"other",n:"Barracks (Lv4)",i:461},h014:{k:"other",n:"Tribal Totem (Lv4)",i:463},h016:{k:"other",n:"Chaos Spire (Lv4)",i:466},h017:{k:"other",n:"Graveyard (Lv4)"},h018:{k:"other",n:"Portal (Lv4)",i:467},h019:{k:"other",n:"Ancient of War (Lv4)",i:468},h01A:{k:"other",n:"Temple of Tides (Lv4)",i:469},h01B:{k:"other",n:"Barracks (Lv4)",i:470},h01K:{k:"other",n:"Vulpera Town (Lv2)",i:471},h01L:{k:"other",n:"Vulpera Town (Lv3)",i:472},h01O:{k:"other",n:"Vulpera Village (Lv2)",i:473},h01P:{k:"other",n:"Vulpera Village (Lv3)",i:473},h01Q:{k:"other",n:"Vulpera Village (Lv4)",i:473},h01R:{k:"bonus",n:"Vulpera Asassins",i:474,d:`Unlocked upgrades: 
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
Finders Keepers`},h01S:{k:"unit",n:"Vulpera Asassins",i:474},h01U:{k:"bonus",n:"Hide in the Sands!",i:475,d:`Unlocked upgrades: 
+1 level of Spare Potion 

Reduces spell damage to Scavenger, Ranger, Fury Сhemist, Rider and Hyena Rider by 20% and increases HP by 25 and 2 armor. Your units become invisible. 

Type: Anti Magic Damage / Unit Power`},h01W:{k:"bonus",n:"Eudora",i:124,d:`Eudora replaces Nisha 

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
   100% chance to dodge an attack for 6-1`},h01Y:{k:"other",n:"Corrupted Tree of War (Lv2)",i:476},h025:{k:"unit",n:"Phoenix Archer",i:477},h026:{k:"unit",n:"Lordaeron Knight",i:478},h029:{k:"unit",n:"Widowmaker",i:479},h02A:{k:"bonus",n:"Worg Riders",i:480,d:`Unlocked upgrades: 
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
Finde`},h02E:{k:"bonus",n:"Pandaren Sage",i:481,d:`Unlocked upgrades: 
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
 (doesn't a`},h02F:{k:"bonus",n:"Turtlerider",i:482,d:`Unlocked upgrades: 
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
Upgrade`},h02Q:{k:"unit",n:"Goblin Demolisher",i:483},h02S:{k:"bonus",n:"Goblin Laboratory",i:483,d:`Unlocked upgrades: 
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
 (give Pointy Rounds ability on tar`},h02U:{k:"other",n:"Murloc Barrack (Lv2)",i:484},h02V:{k:"other",n:"Murloc Barrack (Lv3)",i:484},h02W:{k:"other",n:"Murloc Barrack (Lv4)",i:484},h030:{k:"bonus",n:"Goblin Laboratory",i:85,d:`X0-Z9 replaces Attack Bot 2000 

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

Heavy B`},h033:{k:"bonus",n:"Mercenary Camp",i:485,d:`Unlocked upgrades: 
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
Fiel`},h034:{k:"bonus",n:"Mercenary Camp",i:486,d:`Unlocked upgrades: 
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
Upgrades use`},h036:{k:"bonus",n:"Barrow Den",i:487,d:`Ysera replaces Kepereter 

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
  (30 se`},h037:{k:"bonus",n:"Hunter's Hall",i:488,d:`Iglarion replaces Eleret 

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
  (60 s`},h038:{k:"bonus",n:"Sacrificial Altar",i:489,d:`Unlocked upgrades: 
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
Corrupt`},h039:{k:"bonus",n:"Dimensional Portal",i:490,d:`Unlocked upgrades: 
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
Toxic F`},h03C:{k:"bonus",n:"Beastiary",i:491,d:`Unlocked upgrades: 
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

Type`},h03D:{k:"bonus",n:"Crypt",i:492,d:`Unlocked upgrades: 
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
Up`},h03E:{k:"bonus",n:"Blood Mage",i:86,d:`Talnos replaces Kel'Thuzad 

Hero Unit (Ranged) 
-10% buy cooldown 
Gets special items at Lv4/8/14/20 
Role: Nuker 

Talnos does not have abilities, but you can cast 12 different spells from bonus building. When Talnos gets 4/8/14 level, you get additional spells unlocked. The spells can be cast even if Talnos is stunn`},h03G:{k:"bonus",n:"The Hut Rising!",i:493,d:`Unlocked upgrades: 
+1 level of High Population 

After 180 seconds you can spawn Murloc Hut which pereodically spawn murlocs, after 15 seconds spawn huge wave of murlocs and disappears. 
(can be upgraded inside this building) 

Type: Unit Power / Unique Bonus`},h03J:{k:"bonus",n:"Ancient Tombstone",i:436,d:`Thebis'Ahn replaces Bonelord 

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
  (30 `},h03L:{k:"bonus",n:"Lordaeron Barracks",i:478,d:`Unlocked upgrades: 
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
Devo`},h03N:{k:"bonus",n:"Howling Banshees",i:494,d:`Unlocked upgrades: 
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
Dead Animati`},h03P:{k:"bonus",n:"Boneyard",i:495,d:`Unlocked upgrades: 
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
Unholy Strength`},h03R:{k:"bonus",n:"Sphinx",i:496,d:`Unlocked upgrades: 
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
 (dispels any buffs in A`},h03S:{k:"bonus",n:"Heap of Flesh",i:497,d:`Unlocked upgrades: 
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
Unholy `},h0BQ:{k:"bonus",n:"Corrupted Rangers",i:498,d:`Unlocked upgrades: 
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
Vorpal Da`},harm:{k:"bonus",n:"Siege Engines",i:499,d:`Unlocked upgrades: 
+1 level of Composite Armor 

Siege Engine replaces Steam Tank 
Siege Unit 
+125 HP 
Abilities: 
Hand Job (Passive Skill) 
 (45 dmg in 300 AoE on death) 
Self Destruct (Passive Skill) 
 (blocks 30 damage) 
 (20% Spell Resistanse) 
 (has 20 charges) 
Upgrades used: 
Gunpowder 
Mithril Armor 
Missile `},hbar:{k:"bonus",n:"Elite Barracks",i:500,d:`Unlocked upgrades: 
+1 level of Devotion Aura 

Gives 30/50/70% chance that Knight will dismount when his horse is killed. Unmounted Knight has the same damage and health but reduced evasion. It can use Critical Strike and Devotion Aura upgrades. 
(can be upgraded inside this building) 

Type: Mid Game Push / Unit Powe`},hbew:{k:"unit",n:"Mortar Buggy",i:501},hbot:{k:"unit",n:"Siege Engine",i:499},hcas:{k:"bonus",n:"Goblin Laboratory",i:502,d:`Unlocked upgrades: 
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
Scra`},hcth:{k:"unit",n:"Battle Priest",i:503},hfoo:{k:"unit",n:"Footman",i:504},hgry:{k:"unit",n:"Gryphon Rider",i:505},hgyr:{k:"unit",n:"Gyrocopter",i:506},hhes:{k:"unit",n:"Zealot",i:507},hkni:{k:"unit",n:"Knight",i:500}};var zn={Remk:{k:"upgrade",n:"Critical Hit",i:366},Renb:{k:"upgrade",n:"Living Armor",i:367},Repb:{k:"upgrade",n:"Mighty Blow",i:368},Repm:{k:"upgrade",n:"Silverite Armor",i:369},Rerh:{k:"upgrade",n:"Solid Boulders",i:370},Rers:{k:"upgrade",n:"Mana Torrent",i:371},Resc:{k:"upgrade",n:"Silverite Weapons",i:372},Resi:{k:"upgrade",n:"Elven Masonry",i:269},Resm:{k:"upgrade",n:"Moon's Wrath",i:373},Resw:{k:"upgrade",n:"Natures's Wrath",i:374},Reuv:{k:"upgrade",n:"High Preasure Glands",i:375},Rews:{k:"upgrade",n:"Highborne Blood",i:376},Rgfo:{k:"upgrade",n:"Vengeance",i:377},Rhac:{k:"upgrade",n:"Human Masonry",i:378},Rhan:{k:"upgrade",n:"Research Animal War Training (Lv1)",i:379},Rhar:{k:"upgrade",n:"Steel Armor",i:380},Rhcd:{k:"upgrade",n:"Rune Engraving",i:381},Rhde:{k:"upgrade",n:"Defend",i:382},Rhfc:{k:"upgrade",n:"Alchemy",i:383},Rhfl:{k:"upgrade",n:"Explosive Shot",i:384},Rhfs:{k:"upgrade",n:"Missile Launchers",i:385},Rhgb:{k:"upgrade",n:"Advanced Guns",i:386},Rhhb:{k:"upgrade",n:"Mylee Wypons",i:387},Rhla:{k:"upgrade",n:"Leather Armor",i:388},Rhlh:{k:"upgrade",n:"Steel Arrowheads",i:389},Rhme:{k:"upgrade",n:"Steel Swords",i:390},Rhpm:{k:"upgrade",n:"Iron Armor",i:391},Rhpt:{k:"upgrade",n:"White Magic",i:392},Rhra:{k:"upgrade",n:"Crude Gunpowder",i:393},Rhri:{k:"upgrade",n:"Fortifications",i:235},Rhrt:{k:"upgrade",n:"Iron Hammers",i:394},Rhse:{k:"upgrade",n:"Stone Craftsmanship",i:235},Rhst:{k:"other",n:"BOOMpowder",i:393},Rnam:{k:"upgrade",n:"Razorspine Scales",i:395},Rnat:{k:"upgrade",n:"Razorspine Blades",i:396},Rnsw:{k:"upgrade",n:"Arcane Magic",i:397},Roar:{k:"upgrade",n:"Arcanite Armor",i:398},Robf:{k:"upgrade",n:"Feral Instincts",i:399},Robk:{k:"upgrade",n:"Barricades",i:400},Robs:{k:"upgrade",n:"Ranged Weapons",i:401},Roen:{k:"upgrade",n:"Seasoned Troops",i:402},Rolf:{k:"upgrade",n:"Arcanite Blades",i:403},Rome:{k:"upgrade",n:"Melee Weapons",i:404},Ropg:{k:"upgrade",n:"Arcanite Blades",i:405},Ropm:{k:"upgrade",n:"Barricades",i:406},Rora:{k:"upgrade",n:"Ranged Weapons"},Rorb:{k:"upgrade",n:"Taste for Blood",i:407},Rosp:{k:"upgrade",n:"Barricades",i:408},Rotr:{k:"upgrade",n:"Arcanite Armor",i:409},Rovs:{k:"upgrade",n:"Slow Poison",i:363},Rowd:{k:"upgrade",n:"Voodoo",i:410},Rows:{k:"upgrade",n:"Arcanite Spears",i:411},Rowt:{k:"upgrade",n:"Spiritism",i:412},Ruac:{k:"upgrade",n:"Plague",i:413},Ruar:{k:"upgrade",n:"Demonic Armor",i:414},Ruba:{k:"upgrade",n:"Fel Magic",i:415},Rubu:{k:"upgrade",n:"Nether Portal",i:416},Rucr:{k:"upgrade",n:"Soul Harvest",i:417},Ruex:{k:"upgrade",n:"Cursed Stones",i:418},Rufb:{k:"upgrade",n:"Cursed Stones",i:419},Rugf:{k:"upgrade",n:"Cursed Stones",i:420},Rume:{k:"upgrade",n:"Demonic Strength",i:421},Rune:{k:"upgrade",n:"Necromancy",i:422},Rupc:{k:"upgrade",n:"Research Disease Cloud (Lv1)",i:423},Rupm:{k:"upgrade",n:"Fel Magic",i:415},Rura:{k:"upgrade",n:"Nether Portal",i:416},Rusf:{k:"upgrade",n:"Unholy Armor",i:424},Rusl:{k:"upgrade",n:"Chaos Weapons",i:425},Rusm:{k:"upgrade",n:"Chaos Armor",i:426},Rusp:{k:"upgrade",n:"Abyssal Guards",i:427},Ruwb:{k:"upgrade",n:"Unholy Strength",i:428},Rwdm:{k:"upgrade",n:"Arcanite Armor",i:398},U00A:{k:"hero",n:"The Steelbender",i:429},U00B:{k:"hero",n:"Matriarch",i:430},U00C:{k:"hero",n:"Ashmaw",i:431},U00E:{k:"hero",n:"Prince of Dragons",i:432},U00H:{k:"hero",n:"The Tempest",i:433},Ucrl:{k:"hero",n:"Doom Lord",i:434},Udea:{k:"hero",n:"Death Knight",i:435},Udth:{k:"hero",n:"Arachnathid King",i:436},Uktl:{k:"hero",n:"The Skeleton Lord",i:437},Ulic:{k:"hero",n:"Prime Lich",i:438},Uwar:{k:"hero",n:"Archdemon",i:439},e000:{k:"other",n:"Tree of Life (Lv3)",i:440},e002:{k:"other",n:"Tree of Life (Lv2)",i:440},e006:{k:"unit",n:"Darkbreed Assassin",i:441},e00F:{k:"other",n:"Murloc Hall (Lv2)",i:442},e00G:{k:"other",n:"Murloc Hall (Lv3)",i:443},e00Q:{k:"bonus",n:"Alpha Leaders",i:444,d:`Unlocked upgrades: 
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

Type: Early Push / Unit Power`},e00R:{k:"unit",n:"Murloc Alpha",i:444},e00Y:{k:"bonus",n:"Experienced Veterans",i:445,d:`Unlocked upgrades: 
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
M`},e010:{k:"bonus",n:"Coral Rebellion",i:446,d:`Unlocked upgrades: 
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
Finmade`},e011:{k:"unit",n:"Coral Golem",i:446},eaoe:{k:"bonus",n:"Dryad Allies",i:447,d:`Unlocked upgrades: 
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
Slow Po`},earc:{k:"unit",n:"Archer",i:448},eden:{k:"bonus",n:"Mounted Huntress",i:449,d:`Unlocked upgrades: 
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
Animal Sy`},edob:{k:"bonus",n:"Teldrassil, The World Tree",i:450,d:`Unlocked upgrades: 
+1 level of Vengeance 
(+1 start level) 

By Elune, may the Teldrassil protect us from our enemies. The World Tree will be our key to getting the upper hand, it's influence, though small is present at the start. However, it needs some time before we could use the Tree's full powers to our advantage.`},edoc:{k:"unit",n:"Transmorph",i:451}};var Vn={R07F:{k:"upgrade",n:"Hunting Instinct",i:271},R07G:{k:"upgrade",n:"Bestial Agility",i:272},R07H:{k:"upgrade",n:"Ground Slam",i:273},R07I:{k:"upgrade",n:"Earth Shield",i:274},R07J:{k:"upgrade",n:"Feeding Frenzy",i:275},R07K:{k:"upgrade",n:"Heavy Ammunition",i:276},R07L:{k:"upgrade",n:"Mockery",i:277},R07M:{k:"upgrade",n:"Shield Shatter",i:278},R07N:{k:"upgrade",n:"Horrendous Bite",i:279},R07O:{k:"upgrade",n:"Toy goes BOOM",i:280},R07P:{k:"upgrade",n:"MRLGRL Dance",i:281},R07R:{k:"upgrade",n:"Ocean Spill",i:282},R07S:{k:"upgrade",n:"Melee Drills",i:283},R07T:{k:"upgrade",n:"Deeper Tunnels",i:284},R07V:{k:"upgrade",n:"Kobold Tribe",i:285},R07X:{k:"upgrade",n:"Open Wounds",i:286},R07Y:{k:"upgrade",n:"Kobold Tactics",i:66},R07Z:{k:"upgrade",n:"Poisoned Weapons",i:287},R080:{k:"upgrade",n:"Water Dome",i:288},R081:{k:"upgrade",n:"Kultiras Sword",i:289},R082:{k:"upgrade",n:"Gunpowder",i:290},R083:{k:"upgrade",n:"Marine Armor",i:291},R084:{k:"upgrade",n:"Kultiras Masonry",i:269},R085:{k:"upgrade",n:"Sea Magic",i:292},R087:{k:"upgrade",n:"Stunning Powder",i:293},R088:{k:"upgrade",n:"Power Stone",i:294},R089:{k:"upgrade",n:"Amulet of Vitality",i:295},R08B:{k:"upgrade",n:"Healing Hand",i:296},R08C:{k:"upgrade",n:"Heavy Armor",i:297},R08D:{k:"upgrade",n:"Piercing Cartridge",i:298},R08E:{k:"upgrade",n:"Reinforced Blade",i:299},R08F:{k:"upgrade",n:"Steel Linings",i:300},R08G:{k:"upgrade",n:"Experimental Rounds",i:301},R08M:{k:"upgrade",n:"Water Synergy",i:302},R08O:{k:"upgrade",n:"Build new docks",i:303},R090:{k:"upgrade",n:"Ancient Knowledge",i:304},R092:{k:"upgrade",n:"Spread the Worshipping",i:305},R099:{k:"upgrade",n:"Impress the Entities",i:306},R09O:{k:"upgrade",n:"Magic Adept",i:307},R0AA:{k:"upgrade",n:"Venthyr Blade",i:308},R0AE:{k:"upgrade",n:"Venthyr Spear",i:309},R0AF:{k:"upgrade",n:"Venthyr Armor",i:310},R0AG:{k:"upgrade",n:"Venthyr Masonry",i:311},R0AH:{k:"upgrade",n:"Crimson Blood Magic",i:312},R0AJ:{k:"upgrade",n:"Blood Throne",i:313},R0AK:{k:"upgrade",n:"Infused Stones",i:314},R0AL:{k:"upgrade",n:"Crimson Madness",i:315},R0AM:{k:"upgrade",n:"Royal Cohort",i:316},R0AN:{k:"upgrade",n:"Loyal Servant",i:317},R0AO:{k:"upgrade",n:"Slaves for Eternity",i:318},R0AP:{k:"upgrade",n:"Dark Terror",i:319},R0AQ:{k:"upgrade",n:"Deafening Shriek",i:320},R0AS:{k:"upgrade",n:"Unchained Soul",i:321},RGPW:{k:"upgrade",n:"Grenade Kit",i:322},RM01:{k:"upgrade",n:"Void Sword",i:323},RM02:{k:"upgrade",n:"Void Arrows",i:324},RM03:{k:"upgrade",n:"Arakkoa Armor",i:325},RM04:{k:"upgrade",n:"Arakkoa Masonry",i:326},RM06:{k:"upgrade",n:"Void Magic",i:327},RM0c:{k:"upgrade",n:"Adaptation",i:328},RM0d:{k:"upgrade",n:"Bamboo Stick",i:329},RM0e:{k:"upgrade",n:"Elemental Mix",i:330},RM0f:{k:"upgrade",n:"Pandarian Armor",i:331},RM0g:{k:"upgrade",n:"Pandarian Masonry",i:332},RM0h:{k:"upgrade",n:"Ancient Knowledge",i:333},RM0q:{k:"upgrade",n:"Tempest Sorcery",i:334},RM0u:{k:"upgrade",n:"Dragon Scale Shield",i:335},RM0v:{k:"upgrade",n:"Dragon Hide",i:336},RM0w:{k:"upgrade",n:"Blade",i:337},RM0x:{k:"upgrade",n:"Corrupted Armor",i:338},RM18:{k:"upgrade",n:"Steel Knives",i:339},RM19:{k:"upgrade",n:"Leather Armor",i:340},RM1a:{k:"upgrade",n:"Gunpowder",i:341},RM1b:{k:"upgrade",n:"Fortifications"},RM1c:{k:"upgrade",n:"Spell Resistance",i:342},RM1d:{k:"upgrade",n:"Winged Arrows",i:343},RM1e:{k:"upgrade",n:"Throwing Knives",i:344},RM1g:{k:"upgrade",n:"Empowerment",i:345},RM1i:{k:"upgrade",n:"Void Wisp",i:346},RM1k:{k:"upgrade",n:"Critical Strike",i:347},RM1l:{k:"upgrade",n:"Empowerment",i:348},RM1x:{k:"upgrade",n:"Ying and Yang",i:349},RM22:{k:"upgrade",n:"Battle Trophies",i:350},RM23:{k:"upgrade",n:"Darkness Enthroned",i:351},RM24:{k:"upgrade",n:"Night's Embrace",i:352},RM25:{k:"upgrade",n:"Darkness Mastery",i:353},RM26:{k:"upgrade",n:"Battle Wisdom",i:354},RM27:{k:"upgrade",n:"Inspiration Aura",i:12},RM28:{k:"upgrade",n:"Battle Rage",i:355},Recb:{k:"upgrade",n:"Venom Glands",i:356},Redc:{k:"upgrade",n:"Blood Magic",i:357},Redt:{k:"upgrade",n:"Druidism",i:358},Reeb:{k:"upgrade",n:"Strength of the Wild",i:359},Reec:{k:"upgrade",n:"Animal Synergy",i:360},Rehs:{k:"upgrade",n:"Shapeshift",i:361},Reht:{k:"upgrade",n:"Ancient Masonry",i:362},Reib:{k:"upgrade",n:"Slow Poison",i:363},Rema:{k:"upgrade",n:"Earth Armor (Lv1)",i:364},Remg:{k:"upgrade",n:"Ricochet",i:365}};var Kn={R00Z:{k:"upgrade",n:"Fear Aura",i:176},R010:{k:"upgrade",n:"Spiked Skin",i:177},R011:{k:"upgrade",n:"Hysteria",i:178},R012:{k:"upgrade",n:"Life Steal",i:179},R013:{k:"upgrade",n:"Light Weight",i:180},R014:{k:"upgrade",n:"Web",i:181},R015:{k:"upgrade",n:"Corruption Aura",i:10},R016:{k:"upgrade",n:"Impenetrable Flesh",i:182},R017:{k:"upgrade",n:"Crippling Frost",i:183},R018:{k:"upgrade",n:"Fel Blades",i:184},R019:{k:"upgrade",n:"Demon Blood",i:185},R01A:{k:"upgrade",n:"Burning Arrows",i:186},R01B:{k:"upgrade",n:"Power from Pain",i:187},R01C:{k:"upgrade",n:"Chaotic Attack",i:188},R01D:{k:"upgrade",n:"Ogre Magic Bonk",i:189},R01E:{k:"upgrade",n:"Hardened Scales",i:190},R01F:{k:"upgrade",n:"Cleaving Attack",i:191},R01G:{k:"upgrade",n:"Mild Acid",i:192},R01H:{k:"upgrade",n:"Corrosive Spit",i:193},R01J:{k:"upgrade",n:"Mana Shield",i:194},R01K:{k:"upgrade",n:"Vorpal Missiles",i:195},R01L:{k:"upgrade",n:"Charged Glaives",i:196},R01M:{k:"upgrade",n:"Battle Mage",i:197},R01N:{k:"upgrade",n:"Arcane Aura",i:4},R01O:{k:"upgrade",n:"Energy Absorption",i:198},R01P:{k:"upgrade",n:"Incinerating Arrows",i:199},R01Q:{k:"upgrade",n:"Inner Fire",i:200},R01R:{k:"upgrade",n:"Rune Mastery",i:201},R01S:{k:"other",n:"Flamable Stuff",i:202},R01T:{k:"upgrade",n:"Lightning Bolt",i:203},R01U:{k:"upgrade",n:"Voodoo Wardbearer",i:204},R01V:{k:"upgrade",n:"Fire Shatter",i:205},R01W:{k:"upgrade",n:"Soul Collapse",i:206},R01X:{k:"upgrade",n:"Dead Animation",i:207},R01Y:{k:"upgrade",n:"Liquid Fire",i:208},R01Z:{k:"upgrade",n:"Force of Nature",i:209},R021:{k:"upgrade",n:"Persistent Missiles",i:210},R026:{k:"upgrade",n:"Magic Rune",i:211},R027:{k:"upgrade",n:"Ultimate Weapon",i:212},R02H:{k:"upgrade",n:"Finmade Weapons",i:213},R02L:{k:"upgrade",n:"Mind Control",i:214},R02W:{k:"upgrade",n:"Fel Mark",i:215},R030:{k:"upgrade",n:"Storage Stone",i:216},R031:{k:"upgrade",n:"Fire Breath",i:217},R03F:{k:"upgrade",n:"Spare Parts",i:218},R03Y:{k:"upgrade",n:"Purple Makrura",i:219},R03Z:{k:"upgrade",n:"Indomitable Will",i:220},R045:{k:"upgrade",n:"Empowerment",i:221},R046:{k:"upgrade",n:"Root Energizing"},R04H:{k:"upgrade",n:"Soul Rip",i:222},R04J:{k:"upgrade",n:"Soul Echo",i:223},R04K:{k:"upgrade",n:"Demolition Egspert",i:224},R04L:{k:"upgrade",n:"Call to Arms",i:225},R04N:{k:"upgrade",n:"Pillage",i:226},R04Q:{k:"upgrade",n:"Proof of Strength",i:227},R04W:{k:"upgrade",n:"Adaptation",i:228},R04Z:{k:"upgrade",n:"Dragon Blade",i:229},R054:{k:"upgrade",n:"Dragon Lance",i:230},R055:{k:"upgrade",n:"Critical Hit",i:231},R056:{k:"upgrade",n:"Shield Training",i:232},R057:{k:"upgrade",n:"Dragon Scale",i:233},R058:{k:"upgrade",n:"Research Animal War Training (Lv1)",i:234},R059:{k:"upgrade",n:"Dragon Masonry",i:235},R05A:{k:"upgrade",n:"HE Rounds",i:159},R05B:{k:"upgrade",n:"Bandit",i:236},R05C:{k:"upgrade",n:"Field Upgrade",i:237},R05E:{k:"upgrade",n:"Corrupted Dragon",i:238},R05F:{k:"upgrade",n:"Enkindling",i:239},R05G:{k:"upgrade",n:"Melting Armour",i:240},R05H:{k:"upgrade",n:"Devour",i:241},R05I:{k:"upgrade",n:"Dragon's Blood",i:242},R05J:{k:"upgrade",n:"Dancing Fire",i:243},R05L:{k:"upgrade",n:"Lurking Stalker",i:244},R05P:{k:"upgrade",n:"Vulpera Knives",i:245},R05R:{k:"upgrade",n:"Vulpera Bow",i:246},R05S:{k:"upgrade",n:"Vulpera Armor",i:247},R05U:{k:"upgrade",n:"Vulpera Masonry",i:248},R05V:{k:"upgrade",n:"Potion Mastery",i:249},R05Y:{k:"upgrade",n:"Out in the Wilds",i:250},R05Z:{k:"upgrade",n:"Pounce",i:251},R061:{k:"upgrade",n:"Careful Investments",i:252},R062:{k:"upgrade",n:"Mana Stone",i:253},R068:{k:"upgrade",n:"Spare Potion",i:254},R069:{k:"upgrade",n:"Cleaving Attack",i:255},R06A:{k:"upgrade",n:"Tricky",i:256},R06B:{k:"upgrade",n:"Fast Paws",i:257},R06C:{k:"upgrade",n:"Finders Keepers",i:258},R06D:{k:"upgrade",n:"Cunning Plans",i:259},R06J:{k:"upgrade",n:"Water Spear",i:260},R071:{k:"upgrade",n:"Shamanism",i:261},R076:{k:"upgrade",n:"Murloc Scale",i:262},R077:{k:"upgrade",n:"Hut Masonry",i:263},R078:{k:"upgrade",n:"Ocean Shamanism",i:264},R079:{k:"upgrade",n:"High Population",i:265},R07A:{k:"upgrade",n:"Arcanite Blades",i:266},R07B:{k:"upgrade",n:"Ranged Weapons",i:267},R07C:{k:"upgrade",n:"Scavenged Armor",i:268},R07D:{k:"upgrade",n:"Fortifications",i:269},R07E:{k:"upgrade",n:"Shamanism",i:270}};var xn={H02I:{k:"hero",n:"Scrolkeeper",i:83},H02J:{k:"hero",n:"The Skyreach Ancient",i:84},HGXZ:{k:"hero",n:"Goblin Reaver",i:85},HM05:{k:"hero",n:"Blood Mage",i:86},HM08:{k:"hero",n:"Bounty Hunter",i:87},HM09:{k:"hero",n:"Dark Knight"},HM0a:{k:"hero",n:"Earthsong",i:88},HM0f:{k:"hero",n:"Hong",i:89},HM0g:{k:"hero",n:"Brewer",i:90},HM0j:{k:"hero",n:"Siege Tower",i:91},HM0m:{k:"hero",n:"Queen of the Naga",i:92},HTyr:{k:"hero",n:"Titan-Forged Keeper",i:93},Hamg:{k:"hero",n:"Archmage",i:94},Hant:{k:"hero",n:"Diamond King",i:95},Hapm:{k:"hero",n:"Grand King",i:96},Hdgo:{k:"hero",n:"Goblin Robot",i:97},Hhkl:{k:"hero",n:"Siege Fortress",i:98},Hkal:{k:"hero",n:"Adventurer",i:99},Hmkg:{k:"hero",n:"Mountain King",i:100},Hpal:{k:"hero",n:"Holy Paladin",i:101},InAu:{k:"aura",n:"Inspiration Aura",i:12,d:`+20% unit damage 
(1500 range) 

Base Defence Aura`},N04N:{k:"hero",n:"Deep Sea Horror",i:102},N05K:{k:"hero",n:"The Darkwing General",i:103},N05L:{k:"hero",n:"The Accuser",i:104},N05M:{k:"hero",n:"The First Blooded",i:105},N05N:{k:"hero",n:"The Fallen Prince",i:106},N0KJ:{k:"hero",n:"Kil'jaeden the Deceiver",i:107},Nalc:{k:"hero",n:"Alchemist",i:108},Nbbc:{k:"hero",n:"Blademaster",i:109},Nbrn:{k:"hero",n:"Dark Ranger",i:110},Nbst:{k:"hero",n:"Beastmaster",i:111},Nfir:{k:"hero",n:"Firelord",i:112},Nman:{k:"hero",n:"Legion's Champion",i:113},Nngs:{k:"hero",n:"Sea Witch",i:114},Nplh:{k:"hero",n:"Pit Lord",i:115},Nrob:{k:"hero",n:"Goblin Basher",i:116},Nsjs:{k:"hero",n:"Ogre Giant",i:117},Ntin:{k:"hero",n:"Tinker",i:118},O02X:{k:"hero",n:"Snake Charmer",i:119},O037:{k:"hero",n:"Freedom Fighter",i:120},O038:{k:"hero",n:"Caravan Leader",i:121},O039:{k:"hero",n:"Lord of Beasts",i:122},O03D:{k:"hero",n:"The Hallowed",i:123},O040:{k:"hero",n:"Bilge Rats Captain",i:124},O041:{k:"hero",n:"Gnoll Leader",i:125},O042:{k:"hero",n:"Scourge of Elwynn",i:126},O043:{k:"hero",n:"Shaman Chieftain",i:127},O044:{k:"hero",n:"Black Ravager",i:128},O045:{k:"hero",n:"Commander",i:129},O046:{k:"hero",n:"Grand Admiral",i:130},O047:{k:"hero",n:"Lord-Admiral",i:131},O048:{k:"hero",n:"Kul'Tiran Flagship",i:132},O049:{k:"hero",n:"King of the Alliance",i:133},O04C:{k:"hero",n:"High Druid",i:134},O04O:{k:"hero",n:"Fel Warlock",i:135},O04U:{k:"hero",n:"Raven Queen",i:136},Obla:{k:"hero",n:"Battlemasta",i:137},Ocb2:{k:"hero",n:"Thunder Lizard",i:138},Odrt:{k:"hero",n:"Shadow Priest",i:139},Ofar:{k:"hero",n:"Elder Warlock",i:140},Ogld:{k:"hero",n:"Earth Keeper",i:141},Ogrh:{k:"hero",n:"Blademaster",i:142},Opgh:{k:"hero",n:"Axemaster",i:143},Osam:{k:"hero",n:"Champion",i:144},Oshd:{k:"hero",n:"Shadow Hunter",i:145},Otch:{k:"hero",n:"Chieftain",i:146},Othr:{k:"hero",n:"Warchief",i:147},R000:{k:"upgrade",n:"Critical Strike",i:148},R001:{k:"upgrade",n:"Storm Hammers",i:149},R002:{k:"upgrade",n:"Advanced Ballistics",i:150},R003:{k:"upgrade",n:"Devotion Aura",i:151},R004:{k:"upgrade",n:"Shiny Treasure",i:152},R005:{k:"upgrade",n:"Flaming Rounds",i:153},R006:{k:"upgrade",n:"Composite Armor",i:154},R007:{k:"upgrade",n:"Rocket Barrage",i:155},R008:{k:"upgrade",n:"Spere Parts",i:6},R009:{k:"upgrade",n:"Pointy Rounds",i:156},R00A:{k:"upgrade",n:"KABOOM",i:157},R00B:{k:"upgrade",n:"Got Wrencz",i:158},R00C:{k:"upgrade",n:"BOOM Rounds",i:159},R00D:{k:"upgrade",n:"Inspiration Aura",i:12},R00E:{k:"upgrade",n:"Scrap Salvage"},R00F:{k:"upgrade",n:"Battle Frenzy",i:160},R00G:{k:"upgrade",n:"Endurance Aura",i:8},R00H:{k:"upgrade",n:"Flaming Attack",i:161},R00I:{k:"upgrade",n:"Feral Roar",i:162},R00J:{k:"upgrade",n:"Troll Regeneration",i:163},R00K:{k:"upgrade",n:"Shredder Spears",i:164},R00L:{k:"upgrade",n:"Berserk",i:165},R00M:{k:"upgrade",n:"Mighty Blow",i:166},R00N:{k:"upgrade",n:"Impenetrable Hide",i:167},R00P:{k:"upgrade",n:"Crucial Hit",i:168},R00R:{k:"upgrade",n:"Kodo Celebrities",i:169},R00S:{k:"upgrade",n:"Impaling Force",i:170},R00T:{k:"upgrade",n:"Pulverize",i:171},R00U:{k:"upgrade",n:"Power Throw",i:172},R00V:{k:"upgrade",n:"Earth's Shield",i:173},R00W:{k:"upgrade",n:"Vile Blood",i:174},R00X:{k:"upgrade",n:"Vorpal Daggers",i:175}};var Yn={A04A:{k:"aura",n:"Trade Routes Aura",i:0,d:`+30% move speed, x2 income from neutral buildings
(doesn't affect Shrines) 
(4500 range) 

Utility Aura`},A09T:{k:"aura",n:"Devotion Aura",i:1,d:`+6 unit armor 
(3500 range) 

Lane Push Aura`},A0A8:{k:"aura",n:"Sharpshooter Aura",i:2,d:`+20% building damage and +10% attack rate 
(1500 range) 

Base Defence Aura`},A0A9:{k:"aura",n:"Brilliance Aura",i:3,d:`+0.1 MP/s to units and buildings 
(4500 range) 

Utility Aura`},A0AC:{k:"aura",n:"Arcane Aura",i:4,d:`+6 HP/s unit regeneration 
(affects organic units only) 
(3500 range) 

Lane Push Aura`},A0AE:{k:"aura",n:"True Aim Aura",i:5,d:`+20% ranged unit and structure damage 
(2500 range) 

Lane Push Aura`},A0AQ:{k:"aura",n:"Reconstruction Aura",i:6,d:`+1 HP/s building regeneration 
(4500 range) 

Utility Aura`},A0AR:{k:"aura",n:"Restoring Mojo Aura",i:7,d:`+0.05 MP/sec and +0.5 HP/sec to buildings
(4500 range)

Utility Aura`},A0AT:{k:"aura",n:"Endurance Aura",i:8,d:`+25% unit attack speed 
(1500 range) 

Base Defence Aura`},A0AU:{k:"aura",n:"Vampiric Aura",i:9,d:`20% melee lifesteal 
(2500 range) 

Lane Push Aura`},A0AW:{k:"aura",n:"Corruption Aura",i:10,d:`-8 unit armor, +100 range buldings 
(does not affect Special unit) 
(1500 range) 

Base Defence Aura`},A0AZ:{k:"aura",n:"Thorns Aura",i:11,d:`35 damage return shield 
(units and buildings) 
(1500 range) 

Base Defence Aura`},A0IE:{k:"aura",n:"Inspiration Aura",i:12,d:`+20% unit damage 
(3500 range) 

Lane Push Aura`},A0JY:{k:"aura",n:"Cursed Lands",i:13,d:`+750 decay aura range  

Base Defence Aura`},A0MJ:{k:"ultimate",n:"Emergency Repair",i:14,d:`Restores 3250 HP over 10s.
Cooldown: 120 seconds.`},A0MM:{k:"ultimate",n:"Global UW",i:15,d:`Damages all buildings of all enemies.
Deals 2750 damage.
Damage delay: 3 seconds.
Cooldown: 210 seconds.`},A0OB:{k:"ultimate",n:"Precision UW",i:16,d:`Damage: 3750
Target: One building
Mana Cost: 300
Damage delay: 3 seconds.
Cooldown: 60 seconds`},A0OD:{k:"ultimate",n:"Global UW",i:15,d:`Damage: 2750 / 3250
Target: All opponents / One Player 
Mana Cost: 550 / 500
Damage delay: 3 seconds
Cooldown: 210 / 180 seconds

(Transforms into Focused Ultimate Weapon when only 2 players remain)`},A0OL:{k:"ultimate",n:"Precision UW",i:16,d:`Violently strikes target building by a power of Odin.
Deals 3750 damage.
Damage delay: 3 seconds.
Cooldown: 60 seconds.`},A0PQ:{k:"ultimate",n:"No One Escapes Death UW",i:17,d:`Effect: Mass infection of any unit in the area  
Target: Every non-Hero unit in 700 AoE 
Mana Cost: 225 
Cooldown: 270 seconds`},A0Q0:{k:"ultimate",n:"No One Escapes Death",i:17,d:`Mass infection of any unit in the area 
(doesn't infect units summoned by this) 
Cooldown: 270 seconds.`},A0R2:{k:"ultimate",n:"Steal Mana UW",i:18,d:`Effect: Drains 2 MP/sec Lasts 45 sec 
Target: One building 
Mana Cost: 10 
Cooldown: 150 seconds

Effect: Summon a wave of units 
Target: Allied barrack 
Mana Cost: 90 
Cooldown: 120 seconds`},A0R6:{k:"ultimate",n:"Mana Shield UW/ Spell Book UW",i:19,d:`Effect: blocks 100 damage per point of mana 
Target: Your Keep 
Mana Cost: 5 
Cooldown: 10 seconds

Effect: Drain and burn mana  
Target: Any Hero 
Mana Cost:  0 
Cooldown:  300 seconds`},A0V7:{k:"aura",n:"Slow Aura",i:20,d:`-15% unit attack speed 
(3500 range) 

Lane Push Aura`},A0V9:{k:"aura",n:"Vampiric Aura",i:9,d:`30% melee lifesteal 
(1500 range) 

Base Defence Aura`},A0VV:{k:"ultimate",n:"Emergency Repair",i:21,d:`Effect: heals 3250 HP for 10 sec 
Target: One building 
Mana Cost: 200 
Cooldown: 120 seconds

Effect: give +500 armor for 120 sec 
Target: One building 
Mana Cost: 100 
Cooldown: 120 seconds`},A0YX:{k:"ultimate",n:"Absorb Magic",i:22,d:`Drains 100 mana from Hero.
Then burns 100 additional mana.
Cooldown: 300 seconds.`},A104:{k:"aura",n:"Flame Attack",i:23,d:`+100 building range
Towers and Barracks gain splash 

Base Defence Aura`},A18E:{k:"aura",n:"Unholy Aura",i:24,d:`+30% move speed, x2 income from neutral buildings
(doesn't affect Shrines) 
(4500 range) 

Lane Push Aura`},A190:{k:"race",n:"Pandaren",i:25},A191:{k:"race",n:"Arakkoa",i:26},A192:{k:"race",n:"Draconid",i:27},A193:{k:"race",n:"Rogue",i:28},A194:{k:"race",n:"Vulpera",i:29},A195:{k:"race",n:"Satyr",i:30},A196:{k:"race",n:"Human",i:31},A197:{k:"race",n:"Orc",i:32},A198:{k:"race",n:"Dwarf",i:33},A199:{k:"race",n:"Night Elf",i:34},A19A:{k:"race",n:"Tauren",i:35},A19B:{k:"race",n:"Blood Elf",i:36},A19C:{k:"race",n:"Goblin",i:37},A19D:{k:"race",n:"Troll",i:38},A19E:{k:"race",n:"Demon",i:39},A19F:{k:"race",n:"Fel Orc",i:40},A19G:{k:"race",n:"Undead",i:41},A19H:{k:"race",n:"Naga",i:42},A19I:{k:"race",n:"Gnoll",i:43},A19J:{k:"race",n:"Admiralty of Kul'Tiras",i:44},A19K:{k:"race",n:"Murloc",i:45},A19L:{k:"race",n:"Venthyr",i:46},A19P:{k:"aura",n:"Trade Routes Aura",i:47,d:`+30% move speed, x2 income from neutral buildings 
(1500 range) 

Base Defence Aura`},A19R:{k:"aura",n:"Corruption Aura",i:48,d:`-8 unit armor, +100 range buldings 
(does not affect Special unit) 
(1500 range) 

Base Defence Aura`},A19T:{k:"aura",n:"Neptulon's Blessing",i:49,d:`Your units have 10% chance to gain a random bonus effect when they spawn from barracks

Base Defence Aura`},A1BW:{k:"aura",n:"Protective Voodoo Aura",i:50,d:`+3 HP/s to allies, -3 HP/s to enemies 
(affects organic units only) 
(3500 range) 

Lane Push Aura`},A1C0:{k:"aura",n:"Dark Spears Aura",i:51,d:`+100 building range
Towers and Barracks gain splash 

Base Defence Aura`},A1DW:{k:"aura",n:"Desperate Measures Aura",i:52,d:`Changes the Grand Hall T1 spell

Cannon Barrage will be replaced by King Golem

(summons a King Golem for 60 seconds) 

Base Defence Aura`},A1DY:{k:"aura",n:"Mining Aura",i:53,d:`Gives all organic units 2 random Gems on spawn.
Now units can have up to 6 Gems.

Unique Aura`},A211:{k:"aura",n:"Fierce Sea Aura",i:54,d:`+2 HP/s unit regeneration, -15% dmg reduction
x2 income from neutral buildings
 (doesn't affect Shrines) 
(doesn't affect enemy Special unit) 
(4500 range)  

Utility Aura`},A214:{k:"aura",n:"Admiral's Inspiration",i:55,d:`+15% attack rate, +4 armor to units 
(3500 range) 

Lane Push Aura`},A215:{k:"aura",n:"Cannon Expertise",i:56,d:`-8 armor, +150 range and +20% dmg 
(affects your buildings) 
(1500 range) 

Base Defence Aura`},A24O:{k:"ultimate",n:"Masterful Cloning",i:57,d:`Summons a wave of units from chosen barrack 
Cooldown: 120 seconds.`},A24P:{k:"ultimate",n:"Smite",i:58,d:`Effect: Deals 40000 damage to target 
Target: Any Hero or Special Unit 
Mana Cost: 300 
Cooldown: 300 seconds`},A24R:{k:"ultimate",n:"Smite",i:58,d:`Deals 40000 damage to target
Cooldown: 300 seconds.`},A24X:{k:"ultimate",n:"Void?",i:59,d:`Effect: Only good things  
Target: Any allied non-Hero unit 
Mana Cost: 200 
Cooldown: 300 seconds`},A24Y:{k:"ultimate",n:"Void? [C] - Tier",i:59,d:`Only good things 
Cooldown: 300 seconds.`},A299:{k:"ultimate",n:"Mass Hysteria",i:60,d:`Takes control over enemy non-hero units in area 
(300 sec cooldown)`},A34G:{k:"aura",n:"Possessing Spirits",i:61,d:`30% to summon Shadow on kill
(affects Heroes only) 

Unique Aura`},A350:{k:"upgrade",n:"Blue Scales (Pick Bonus)",i:62},A351:{k:"upgrade",n:"Blind Rage (Pick Bonus)",i:63},ACsm:{k:"ultimate",n:"Siphon Mana",i:64,d:`Drains 2 MP/sec. Lasts 45 sec 
Cooldown: 150 seconds.`},AM2s:{k:"upgrade",n:"Black Magic",i:65},AM2t:{k:"upgrade",n:"Pick Aura",i:66},E00J:{k:"hero",n:"Murloc Turant",i:67},E00K:{k:"hero",n:"Murloc Warlock",i:68},E00M:{k:"hero",n:"Sea Witch",i:69},E00O:{k:"hero",n:"Water Lord",i:70},E00P:{k:"hero",n:"Demon Lord",i:71},Edem:{k:"hero",n:"Vashj'ir Champion",i:72},Eevi:{k:"hero",n:"Demon Lord",i:71},Efur:{k:"hero",n:"Archdruid",i:73},Eill:{k:"hero",n:"Blood Knight",i:74},Ekee:{k:"hero",n:"Demigod",i:75},Em1s:{k:"hero",n:"Last Guardian",i:76},Emoo:{k:"hero",n:"Priestess",i:77},Ewar:{k:"hero",n:"Phantom Warrior",i:78},Ewrd:{k:"hero",n:"Warden",i:79},H028:{k:"hero",n:"Blood Mage",i:80},H02G:{k:"hero",n:"Talon King",i:81},H02H:{k:"hero",n:"High Sage",i:82}};var Jn=48;var Zn=24;var Qn={A190:["HM0a","HM0g","HM0f"],A191:["H02I","H02G","O04U","H02H","H02J"],A192:["U00B","U00A","U00C","U00H","U00E"],A193:["Em1s","HM08","HM09","HM0j"],A194:["O038","O02X","O037","O039","O040","O03D"],A195:[],A196:["Hapm","Hamg","Hpal","HTyr"],A197:["Ogrh","Othr","Nsjs","Nbst"],A198:["Hkal","Hhkl","Hant","Hmkg"],A199:["Efur","Emoo","Ewrd","Ekee"],A19A:["Osam","Otch","Ogld","Ocb2","O04C"],A19B:["H028","Eill","Ewar"],A19C:["Nrob","Ntin","Nalc","Hdgo","HGXZ"],A19D:["Oshd","Odrt","Obla"],A19E:["Nplh","Nfir","Ucrl","Uwar"],A19F:["Nbbc","Opgh","O04O","Ofar","N0KJ","Nman"],A19G:["Nbrn","Udea","HM05","Udth","Ulic","Uktl"],A19H:["Edem","Nngs","Eevi","E00P","HM0m"],A19I:["O041","O043","O042","O044"],A19J:["O046","O047","O048","O045","O049"],A19K:["E00M","E00J","E00K","N04N","E00O"],A19L:["N05N","N05M","N05K","N05L"]};var Xn=`\r
<h2 id="g-about">About the game</h2>\r
<p>Survival Chaos is a four-player free-for-all map. Each player has a fortress, towers and barracks. Armies spawn and march on their own while you run the economy: hire heroes and special units, buy upgrades, pick bonuses and auras. Whoever's fortress stands the longest wins.</p>\r
<p>Reborn is <b>Stvel</b>'s version of the map with its own balance and new races. It currently has 22 races in five factions: Alliance, Horde, Chaos, Ancients and Neutral.</p>\r
\r
<h2 id="g-start">How to start playing</h2>\r
<ol class="steps">\r
  <li><div>Launch <b>Warcraft III Reforged</b> and open the Custom Games list.</div></li>\r
  <li><div>Find the <b>[RANKED] Survival Chaos #…</b> lobby. Our bot hosts it and the number goes up with every game. The map downloads automatically when you join.</div></li>\r
  <li><div>Wait for four players and play the match to the end. Leaving early counts as a loss.</div></li>\r
  <li><div>A couple of minutes after the game, the match shows up under Matches and your MMR on the ladder. Find yourself by your full BattleTag.</div></li>\r
</ol>\r
\r
<h2 id="g-modes">Race pick modes</h2>\r
<dl class="dl">\r
  <dt>All Random</dt><dd>Random race, with the option to reroll.</dd>\r
  <dt>All Pick</dt><dd>Everyone picks their own race and bonus.</dd>\r
  <dt>Three Race Pick</dt><dd>Choose from three random races.</dd>\r
  <dt>Tournament Mode</dt><dd>Players take turns banning and picking races and bonuses.</dd>\r
</dl>\r
<h3>Modifiers</h3>\r
<dl class="dl">\r
  <dt>More Gold</dt><dd>No gold penalty in the middle and more income from several sources.</dd>\r
  <dt>Double Bonuses</dt><dd>Lets you pick a second bonus.</dd>\r
  <dt>Random Bonuses</dt><dd>All bonuses are random.</dd>\r
  <dt>Random Bans</dt><dd>Three random bonuses are banned.</dd>\r
</dl>\r
\r
<h2 id="g-gold">Gold and neutral buildings</h2>\r
<p>Some gold arrives passively. Your fortress generates gold through its HP upgrade. The real power comes from neutral buildings: a <b>hero</b> or <b>siege unit</b> captures one when no enemies are nearby, and the first capture pays bonus gold. When the players closest to a building are destroyed, its gold drops and its special bonuses grow.</p>\r
<dl class="dl">\r
  <dt>Gold Mine, Metal Mine</dt><dd>More gold over time.</dd>\r
  <dt>Lumber Mill</dt><dd>Faster building HP regeneration.</dd>\r
  <dt>War Mill</dt><dd>More unit damage.</dd>\r
  <dt>Forge</dt><dd>More unit armor.</dd>\r
  <dt>Stone Quarry</dt><dd>More building armor.</dd>\r
  <dt>Marketplace</dt><dd>More hero damage and armor.</dd>\r
  <dt>Tavern</dt><dd>Faster unit attack rate.</dd>\r
  <dt>Goblin Laboratory</dt><dd>Lower enemy armor.</dd>\r
  <dt>Fountain of Mana</dt><dd>Faster building mana regeneration.</dd>\r
  <dt>Sacrificial Altar</dt><dd>Lower enemy damage.</dd>\r
  <dt>Workshop</dt><dd>More building damage.</dd>\r
</dl>\r
\r
<h2 id="g-cmd">Chat commands</h2>\r
<dl class="dl">\r
  <dt><code>-end</code></dt><dd>Surrender and lose your base. Works after minute 30 or once your main building falls.</dd>\r
  <dt><code>-random</code></dt><dd>A random bonus plus 200 gold.</dd>\r
  <dt><code>-clearItem</code></dt><dd>Clear items on the ground across the map.</dd>\r
  <dt><code>-stats</code></dt><dd>Gold from research and the middle over recent minutes.</dd>\r
  <dt><code>-ng</code></dt><dd>Total gold earned minus units bought.</dd>\r
  <dt><code>-gm</code></dt><dd>Gold per minute.</dd>\r
  <dt><code>-gf / -gfm / -gn / -gs / -gh</code></dt><dd>Gold from fortress, middle, neutrals, salvage and heroes.</dd>\r
  <dt><code>-re</code></dt><dd>Your researches.</dd>\r
  <dt><code>-hk / -sk</code></dt><dd>Heroes and special units killed.</dd>\r
  <dt><code>-rank</code></dt><dd>Player rankings in game.</dd>\r
  <dt><code>-snoff / -snon</code></dt><dd>Turn shrine text off or on.</dd>\r
</dl>\r
\r
<h2 id="g-rating">How the rating works</h2>\r
<p>After the game, every player's client reports the result. When the reports agree, the match becomes Confirmed and the MMR of all four players is updated. While reports are still arriving the match is Pending. Disputed and test games don't count.</p>\r
<p>Ranked MMR starts at 1500. Three completed ranked games qualify a player for the ladder. In the current winner-pool model, the winner receives three equal stakes; each losing player pays one identical stake. Finishing order among the losing players does not change their MMR loss. Equal exact ratings share a rank. Published API settlements are authoritative.</p>\r
<dl class="dl">\r
  <dt>Confirmed</dt><dd>Result verified and counted.</dd>\r
  <dt>Pending</dt><dd>Player reports are still being collected.</dd>\r
  <dt>Void</dt><dd>The result could not be confirmed; the game does not count.</dd>\r
  <dt>Unranked</dt><dd>Recorded, but does not affect MMR.</dd>\r
</dl>\r
\r
<h2 id="g-credits">Credits</h2>\r
<p>Survival Chaos Reborn is by <b>Stvel</b>. The original Survival Chaos is by Sur5al. Several races were created or reworked by community members: Ksay, Yoba, Snupi, Artimenius1307, Crow, Balkron. Special thanks from the map: UselessLORD, SirCattus, Snupi, regint, ANIMON, vadym2006, Krabster123, Artimenius1307, Crow, Footman, Yoba_Drake, Captain_Pozorich, Arteamy, Kirian, Vordik.</p>\r
`;var es=`\r
<h2 id="g-about">Об игре</h2>\r
<p>Survival Chaos — карта на четырёх игроков, каждый сам за себя. У каждого игрока есть крепость, башни и казармы. Армии появляются и идут в бой автоматически, а вы управляете экономикой: нанимаете героев и особых юнитов, покупаете улучшения, выбираете бонусы и ауры. Побеждает тот, чья крепость простоит дольше всех.</p>\r
<p>Reborn — версия карты от <b>Stvel</b> с собственным балансом и новыми расами. Сейчас в ней 22 расы в пяти фракциях: Альянс, Орда, Хаос, Древние и Нейтралы.</p>\r
\r
<h2 id="g-start">Как начать играть</h2>\r
<ol class="steps">\r
  <li><div>Запустите <b>Warcraft III Reforged</b> и откройте список пользовательских игр (Custom Games).</div></li>\r
  <li><div>Найдите лобби <b>[RANKED] Survival Chaos #…</b>. Его создаёт наш бот, номер растёт с каждой игрой. Карта скачается автоматически при входе.</div></li>\r
  <li><div>Дождитесь четырёх игроков и сыграйте матч до конца. Выход до конца игры засчитывается как поражение.</div></li>\r
  <li><div>Через пару минут после игры матч появится в разделе «Матчи», а ваш MMR — в рейтинге. Найти себя можно по полному BattleTag.</div></li>\r
</ol>\r
\r
<h2 id="g-modes">Режимы выбора рас</h2>\r
<dl class="dl">\r
  <dt>All Random</dt><dd>Случайная раса с возможностью переброса.</dd>\r
  <dt>All Pick</dt><dd>Каждый сам выбирает расу и бонус.</dd>\r
  <dt>Three Race Pick</dt><dd>Выбор из трёх случайных рас.</dd>\r
  <dt>Tournament Mode</dt><dd>Игроки по очереди банят и выбирают расы и бонусы.</dd>\r
</dl>\r
<h3>Модификации</h3>\r
<dl class="dl">\r
  <dt>More Gold</dt><dd>Нет штрафа к золоту в центре, больше дохода из разных источников.</dd>\r
  <dt>Double Bonuses</dt><dd>Можно взять второй бонус.</dd>\r
  <dt>Random Bonuses</dt><dd>Все бонусы выбираются случайно.</dd>\r
  <dt>Random Bans</dt><dd>Три случайных бонуса запрещены.</dd>\r
</dl>\r
\r
<h2 id="g-gold">Золото и нейтральные здания</h2>\r
<p>Немного золота приходит само. Крепость приносит золото за счёт улучшения её здоровья. Главный источник силы — нейтральные здания: их захватывает <b>герой</b> или <b>осадный юнит</b>, если рядом нет врагов. Первый захват даёт бонусное золото. Если ближайшие к зданию игроки уничтожены, доход с него падает, а особые бонусы растут.</p>\r
<dl class="dl">\r
  <dt>Gold Mine, Metal Mine</dt><dd>Приносят больше золота со временем.</dd>\r
  <dt>Lumber Mill</dt><dd>Ускоряет регенерацию здоровья зданий.</dd>\r
  <dt>War Mill</dt><dd>Увеличивает урон юнитов.</dd>\r
  <dt>Forge</dt><dd>Увеличивает броню юнитов.</dd>\r
  <dt>Stone Quarry</dt><dd>Увеличивает броню зданий.</dd>\r
  <dt>Marketplace</dt><dd>Увеличивает урон и броню героев.</dd>\r
  <dt>Tavern</dt><dd>Ускоряет атаку юнитов.</dd>\r
  <dt>Goblin Laboratory</dt><dd>Снижает броню врагов.</dd>\r
  <dt>Fountain of Mana</dt><dd>Ускоряет регенерацию маны зданий.</dd>\r
  <dt>Sacrificial Altar</dt><dd>Снижает урон врагов.</dd>\r
  <dt>Workshop</dt><dd>Увеличивает урон зданий.</dd>\r
</dl>\r
\r
<h2 id="g-cmd">Команды в чате</h2>\r
<dl class="dl">\r
  <dt><code>-end</code></dt><dd>Сдаться и потерять базу. Работает после 30-й минуты или после потери главного здания.</dd>\r
  <dt><code>-random</code></dt><dd>Случайный бонус и 200 золота сверху.</dd>\r
  <dt><code>-clearItem</code></dt><dd>Убрать предметы с земли по всей карте.</dd>\r
  <dt><code>-stats</code></dt><dd>Золото с исследований и центра за последние минуты.</dd>\r
  <dt><code>-ng</code></dt><dd>Всё заработанное золото за вычетом купленных юнитов.</dd>\r
  <dt><code>-gm</code></dt><dd>Золото в минуту.</dd>\r
  <dt><code>-gf / -gfm / -gn / -gs / -gh</code></dt><dd>Золото с крепости, центра, нейтральных зданий, утилизации и героев.</dd>\r
  <dt><code>-re</code></dt><dd>Список исследований.</dd>\r
  <dt><code>-hk / -sk</code></dt><dd>Убитые герои и особые юниты.</dd>\r
  <dt><code>-rank</code></dt><dd>Рейтинг игроков прямо в игре.</dd>\r
  <dt><code>-snoff / -snon</code></dt><dd>Выключить или включить текст святилищ.</dd>\r
</dl>\r
\r
<h2 id="g-rating">Как считается рейтинг</h2>\r
<p>После игры каждый участник присылает результат матча. Когда отчёты сходятся, матч получает статус «Подтверждён», и MMR всех четырёх игроков пересчитывается. Пока отчёты собираются, матч в статусе «Ожидает». Спорные и тестовые игры в рейтинг не идут.</p>\r
<p>Ranked MMR starts at 1500. Three completed ranked games qualify a player for the ladder. In the current winner-pool model, the winner receives three equal stakes; each losing player pays one identical stake. Finishing order among the losing players does not change their MMR loss. Equal exact ratings share a rank. Published API settlements are authoritative.</p>\r
<dl class="dl">\r
  <dt>Подтверждён</dt><dd>Результат проверен и учтён в рейтинге.</dd>\r
  <dt>Ожидает</dt><dd>Отчёты игроков ещё собираются.</dd>\r
  <dt>Аннулирован</dt><dd>Результат не удалось подтвердить, игра не учтена.</dd>\r
  <dt>Вне рейтинга</dt><dd>Игра записана, но не влияет на MMR.</dd>\r
</dl>\r
\r
<h2 id="g-credits">Авторы</h2>\r
<p>Карта Survival Chaos Reborn — <b>Stvel</b>. Оригинальная Survival Chaos — Sur5al. Отдельные расы созданы и переработаны участниками сообщества: Ksay, Yoba, Snupi, Artimenius1307, Crow, Balkron. Благодарности из карты: UselessLORD, SirCattus, Snupi, regint, ANIMON, vadym2006, Krabster123, Artimenius1307, Crow, Footman, Yoba_Drake, Captain_Pozorich, Arteamy, Kirian, Vordik.</p>\r
`;window.GAMEDATA={};window.GAMEDATA.raceHeroes=Object.assign({},Qn);window.GAMEDATA.cols=Zn;window.GAMEDATA.cell=Jn;window.GAMEDATA.codes=Object.assign({},Yn,xn,Kn,Vn,zn,_n,In,Wn,jn,Gn);window.GAMEDATA.races=Object.assign({},qn,On);window.GAMEDATA.lines_ru=Object.assign({},Fn);window.GAMEDATA.factions_ru=Object.assign({},Nn);window.GAMEDATA.diff_ru=Object.assign({},Dn);window.I18N={};window.I18N.ru=Object.assign({},Un,En,Bn);window.I18N.en=Object.assign({},Cn,Ln,Hn);window.GUIDE={en:Xn,ru:es};var as="survival-chaos",Ja=Object.freeze({"survival-chaos":Object.freeze({id:"survival-chaos",name:"Survival Chaos",active:!0})});function ts(D){let f=new URLSearchParams(D).get("game");return Ja[f]?.active?f:as}function Jr(D,f,T){let C=new URL(D,T);if(["w3ladder.net","www.w3ladder.net","api.w3ladder.net"].includes(C.hostname)&&C.pathname.startsWith("/exports/daily/")){let E=new URL(T);C.protocol=E.protocol,C.host=E.host}return C.origin===T&&/^\/(?:chat|forum|admin|season|streams|tournaments)(?:\/|$)/.test(C.pathname)&&C.searchParams.set("game",Ja[f]?.active?f:as),C.href}function ns(D,f,T){return(C,E={})=>D(Jr(C,f,T),{...E,signal:E.signal||AbortSignal.timeout(15e3)})}var Za=D=>String(D??"").replace(/[&<>"']/g,f=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[f]),Dt=D=>typeof D=="string"&&/^[A-Z]{2}$/.test(D)?D:null,oa=D=>String(D||"").toLowerCase();function ss(D,f="en"){let T=Dt(D);if(!T)return"";let C=T;try{C=new Intl.DisplayNames([f],{type:"region"}).of(T)}catch{}return`<img class="cflag" src="/assets/flags-v1/${T.toLowerCase()}.svg" width="20" height="15" alt="${Za(C)}" title="${Za(C)}" loading="lazy">`}function rs(D,f,T="en"){let C=String(D||"");return C?`<span class="player-label" data-player-tag="${Za(C)}"><span data-country-flag>${ss(f,T)}</span><span class="player-name">${Za(C.split("#")[0])}</span></span>`:"—"}function is({fetcher:D,now:f=Date.now,language:T=()=>"en",ttl:C=3e5}){let E=new Map,Le=new Map,a=null;function $a(J,F){J&&Dt(F)&&E.set(oa(J),{code:F,at:f()})}function $e(J){let F=E.get(oa(J));return F&&f()-F.at<C?F:null}function je(J,F){if(!J.isConnected)return;let j=J.querySelector("[data-country-flag]");if(!j)return;let X=ss(F,T());j.innerHTML!==X&&(j.innerHTML=X),J.dataset.countryHydrated=String(f())}async function u(){let J=[...Le.values()];Le.clear();try{for(let F=0;F<J.length;F+=50){let j=J.slice(F,F+50),X=new URLSearchParams;j.forEach(be=>X.append("tag",be.tag));try{let be=await D("/community/players?"+X,{headers:{Accept:"application/json"}});if(!be.ok)throw new Error("country_lookup_failed");let re=await be.json();if(!Array.isArray(re.players))throw new Error("invalid_country_response");let la=new Map(re.players.map(We=>[oa(We.battletag),Dt(We.country_code)]));for(let We of j){let Te=la.get(oa(We.tag))||null;E.set(oa(We.tag),{code:Te,at:f()}),We.labels.forEach(Pe=>je(Pe,Te))}}catch{j.forEach(be=>be.labels.forEach(re=>{re.dataset.countryHydrated=String(f()-C+3e4)}))}}}finally{a=null,Le.size&&(a=Promise.resolve().then(u))}}function ye(J){for(let F of J.querySelectorAll(".player-label[data-player-tag]")){if(F.dataset.countryHydrated&&f()-Number(F.dataset.countryHydrated)<C)continue;let j=F.dataset.playerTag,X=$e(j);if(X){je(F,X.code);continue}if(!j||!j.includes("#")){je(F,null);continue}let be=oa(j),re=Le.get(be)||{tag:j,labels:new Set};re.labels.add(F),Le.set(be,re),F.dataset.countryHydrated=String(f())}return Le.size&&!a&&(a=Promise.resolve().then(u)),a||Promise.resolve()}return{remember:$a,lookup:$e,hydrate:ye}}(function(){"use strict";let D=window.GAMEDATA,f=(e,t=document)=>t.querySelector(e),T=f("#app"),C={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{localStorage.setItem(e,t)}catch{}}},E=C.get("lang")||"en";window.I18N[E]||(E="en");let Le=()=>window.I18N[E];function a(e,t){let n=e.split(".").reduce((s,r)=>s==null?s:s[r],Le());return typeof n!="string"?e:(t&&(n=n.replace(/\{(\w+)\}/g,(s,r)=>t[r]!=null?t[r]:"")),n)}let $a=["system","light","dark"],$e=C.get("theme")||"system";function je(){$e==="system"?document.documentElement.removeAttribute("data-theme"):document.documentElement.setAttribute("data-theme",$e)}je();let u=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),ye=()=>E==="ru"?"ru-RU":"en-GB",J=e=>new Intl.NumberFormat(ye()).format(e),F=(e,t)=>t?Math.round(e/t*1e3)/10:0,j=e=>e==null||isNaN(e)?"—":`${String(e).replace(".",E==="ru"?",":".")}%`;function X(e,t){if(e==null||!isFinite(e)||e<=0)return"—";let n=Math.round(e/1e3),s=Math.floor(n/60),r=n%60;return`${t?"~":""}${s}:${String(r).padStart(2,"0")}`}let be=e=>e?`${Math.round(e/6e4)} ${a("common.min")}`:"—";function re(e,t=!0){if(!e)return"—";let n=new Date(e.replace(" ","T")+(/[zZ]|[+-]\d\d:?\d\d$/.test(e)?"":"Z"));return isNaN(n)?"—":new Intl.DateTimeFormat(ye(),t?{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}:{day:"numeric",month:"short"}).format(n)}function la(e){let t=new Date(e),n=(Date.now()-t)/1e3;if(!isFinite(n)||n<0)return re(e);let s=new Intl.RelativeTimeFormat(ye(),{numeric:"auto"});return n<3600?s.format(-Math.max(1,Math.round(n/60)),"minute"):n<86400?s.format(-Math.round(n/3600),"hour"):n<86400*7?s.format(-Math.round(n/86400),"day"):re(e,!1)}let We=e=>e&&/^[A-Z]{2}$/.test(e)?String.fromCodePoint(...[...e].map(t=>127397+t.charCodeAt(0))):"",Te=e=>u(String(e||"").split("#")[0]),Pe=e=>{let t=String(e||"").indexOf("#");return t>0?u(e.slice(t)):""},A=(...e)=>"#/"+e.map(t=>encodeURIComponent(t)).join("/"),da=e=>({eu:"eu",us:"us",americas:"us",kr:"kr",asia:"kr",cn:"cn"})[e]||"unknown";function N(e){if(!e)return"—";let t=D.races[e];if(t)return E==="ru"?t.ru:t.en;let n=D.codes[e];return n?n.n:e}function G(e,t=32,n){let s=D.codes[e],r=t===32?"":` s${t}`,i=u(n||N(e));if(!s||s.i==null)return`<span class="ic blank${r}" title="${i}" role="img" aria-label="${i}">${u(ya(N(e)))}</span>`;let o=s.i%D.cols,h=Math.floor(s.i/D.cols);return`<span class="ic${r}" role="img" aria-label="${i}" title="${i}" style="background-size:${D.cols*t}px auto;background-position:-${o*t}px -${h*t}px"></span>`}function ya(e){let t=String(e||"?").replace(/\(.*?\)/g,"").split(/[\s'-]+/).filter(n=>/^[\p{L}\d]/u.test(n));return((t[0]||"?")[0]+(t[1]?t[1][0]:(t[0]||"")[1]||"")).toUpperCase()}let wa=e=>e==null||isNaN(e)?"—":e.toFixed(2).replace(".",E==="ru"?",":"."),z=(e,t)=>String(e||"").toLowerCase()===String(t||"").toLowerCase();function Nt(e,t){if(!t)return[0,0];let n=1.96,s=e/t,r=1+n*n/t,i=(s+n*n/(2*t))/r,o=n*Math.sqrt(s*(1-s)/t+n*n/(4*t*t))/r;return[Math.max(0,i-o)*100,Math.min(1,i+o)*100]}let Sa=864e5,Ie=()=>Date.now();function Qa(e){let t=new Date(os(e));if(isNaN(t))return"—";let n=s=>String(s).padStart(2,"0");return`${n(t.getDate())}.${n(t.getMonth()+1)} ${n(t.getHours())}:${n(t.getMinutes())}`}function os(e){return e?Date.parse(e.replace(" ","T")+(/[zZ]|[+-]\d\d:?\d\d$/.test(e)?"":"Z")):NaN}let Ue={START:1500,MIN_GAMES:3,TZ_OFFSET_HOURS:0},Xa=ts(location.search),le=ns(window.fetch.bind(window),Xa,location.origin),et=is({fetcher:le,language:()=>E});function B(e,t){let n=t||te&&te.find(s=>z(s.tag,e))?.cc||Ze.get(String(e||"").toLowerCase())?.country_code;return et.remember(e,n),rs(e,et.lookup(e)?.code,E)}function Ce(e){try{let t=new URL(e,location.origin);return["https:","http:"].includes(t.protocol)?t.href:""}catch{return""}}function ls(){let e=f("#game-selector");e&&(e.innerHTML=Object.values(Ja).filter(t=>t.active).map(t=>'<option value="'+u(t.id)+'">'+u(t.name)+"</option>").join(""),e.value=Xa,e.onchange=()=>{let t=new URL(location.href);t.searchParams.set("game",e.value),location.assign(t.href)})}let at=new Map;function Ft(e,t){return!t||t.revision!==void 0||!at.has(e)?t:{...t,revision:at.get(e)}}function tt(e,t){Number.isSafeInteger(t?.revision)&&at.set(e,t.revision)}function Aa(e){return["revision_conflict","revision_required"].includes(e?.message)?"This record changed. Reload the page, review the latest values, and try again.":null}let ds=e=>E==="ru"&&D.lines_ru[e]||e;function Ot(e){return e?Date.parse(e.replace(" ","T")+(/[zZ]|[+-]\d\d:?\d\d$/.test(e)?"":"Z")):NaN}let Ye={w3c:"W3C ",custom:"Custom "},De=e=>(Ye[e.src]||"")+"#"+(e.num??""),qt=e=>Ye[e.src]?De(e):e.num;function ca(e){let t=/^(?:(w3c|w3champions?|custom)(?:\s+game)?\s*:?\s*)?#?\s*(\d+)$/i.exec(String(e??"").trim());return t&&{src:t[1]?/^w3c/i.test(t[1])?"w3c":"custom":"bot",num:t[2]}}let Ma=(e,t)=>!!t&&(e.src||"bot")===t.src&&String(e.num)===t.num;function cs(e){let t=e.statistics&&e.statistics.status!=="missing"&&e.statistics.players?e.statistics:null,n={};t&&t.players.forEach(i=>n[i.slot]=i);let s=e.players.map(i=>{let o=n[i.slot]||{};return{slot:i.slot,tag:i.battletag,region:i.battle_net_region,result:i.result,cc:i.country_code||null,race:o.race||null,bonus:o.bonus||[],aura:o.aura||null,ult:o.ultimate||null,place:o.place||null,alive:o.time_alive_ms||null,rerolls:o.rerolls||0,initRace:o.initial_race||null,rerollRaces:o.reroll_races||[]}}),r=e.timeline&&e.timeline.events&&e.timeline.events.length?{st:e.timeline.status,e:e.timeline.events.map(i=>[i.slot,i.type,i.id,i.time])}:null;return us({id:e.id,num:e.game_number,src:e.source||"bot",name:e.game_name,ver:e.map_version,status:e.status,start:e.started_at||e.created_at,end:e.finalized_at,dur:t?t.duration_ms:null,winner:t?t.winner_slot:null,hasStats:!!t,replay:e.replay_url?Ce(e.replay_url):null,tl:r,players:s})}function us(e){let t=e.players.filter(n=>n.result==="WIN");if(e.status==="validated"?e.winner=t.length===1?t[0].slot:null:e.status==="void"||e.status==="disputed"?e.winner=null:e.winner==null&&t.length===1&&(e.winner=t[0].slot),e.players.forEach(n=>{!n.place&&n.slot===e.winner&&(n.place=1)}),e.players.sort((n,s)=>(n.place||9)-(s.place||9)||n.slot-s.slot),e.t=Ot(e.start),!e.dur&&e.start&&e.end){let n=Ot(e.end)-e.t;n>6e4&&n<4*36e5&&(e.dur=n,e.durApprox=!0)}return e.races=e.players.map(n=>n.race).filter(Boolean),e}let _e=(()=>{let e=null;function t(){return e||(e=new Promise((n,s)=>{try{let r=indexedDB.open("w3ladder",1);r.onupgradeneeded=()=>r.result.createObjectStore("kv"),r.onsuccess=()=>n(r.result),r.onerror=()=>s(r.error)}catch(r){s(r)}})),e}return{async get(n){try{let s=await t();return await new Promise(r=>{let i=s.transaction("kv").objectStore("kv").get(n);i.onsuccess=()=>r(i.result),i.onerror=()=>r(void 0)})}catch{return}},async set(n,s){try{(await t()).transaction("kv","readwrite").objectStore("kv").put(s,n)}catch{}}}})();async function Je(e,t){let n=await le(e,Object.assign({headers:{Accept:"application/json"}},t));if(!n.ok&&n.status!==304){let s=new Error("HTTP "+n.status);throw s.status=n.status,s}return n}let H={list:null,done:!1,loading:null,daysTotal:0,daysLoaded:0,onUpdate:null};function Ra(e,t){let n=[...e.values()].map(cs).sort((s,r)=>r.t-s.t);H.list=n,H.done=t,t&&H.fullResolve(n),H.onUpdate&&H.onUpdate()}function oe(e){H.loading||(H.done=!1,H.fullP=new Promise((n,s)=>{H.fullResolve=n,H.fullReject=s}),H.fullP.catch(()=>{}),H.loading=new Promise((n,s)=>{let r=!1,i=()=>{!r&&H.list&&(r=!0,n(H.list))};(async()=>{let o=new Map,h=await _e.get("idx");if(h){for(let w of h.days){let $=await _e.get("day:"+w.date);$&&$.data.matches.forEach(d=>o.set(d.id,d))}o.size&&(Ra(o,!1),i())}let p;try{p=await(await Je("/exports/daily/index.json",{cache:"no-cache"})).json()}catch(w){if(o.size){H.stale=!0,Ra(o,!0),i();return}throw w}let b=(p.days||[]).slice().sort((w,$)=>w.date<$.date?1:-1);H.revision=p.revision,H.daysTotal=b.length,H.daysLoaded=0;let v=h&&h.revision===p.revision,c=new Map,l=0,g=!1;async function m(){for(;l<b.length;){let w=b[l++],$="day:"+w.date,d=await _e.get($);try{if(d&&v)d.data.matches.forEach(k=>c.set(k.id,k));else{let k=await Je(w.url,{headers:d&&d.etag?{"If-None-Match":d.etag,Accept:"application/json"}:{Accept:"application/json"}}),y;k.status===304&&d?y=d.data:(y=await k.json(),_e.set($,{etag:k.headers.get("ETag"),data:y})),y.matches.forEach(R=>c.set(R.id,R))}}catch{g=!0,d&&d.data.matches.forEach(k=>c.set(k.id,k))}H.daysLoaded++,!r&&c.size&&(Ra(c,!1),i())}}if(await Promise.all([m(),m(),m(),m()]),g||await _e.set("idx",{revision:p.revision,days:b.map(w=>({date:w.date}))}),g&&!c.size&&b.length)throw new Error("match_data_unavailable");H.stale=g,Ra(c,!0),i()})().catch(o=>{H.fullReject(o),H.loading=null,r||s(o)})}));let t=H.fullP;return e?H.loading.then(()=>t):H.loading}let te=null,nt=0;async function ue(){if(te&&Date.now()-nt<6e4)return te;try{let t=JSON.parse(sessionStorage.getItem("lb")||"null");if(t&&Date.now()-t.at<6e4)return nt=t.at,te=t.rows}catch{}let e=[];for(let t=1;t<=200;t++){let n=await(await Je(`/v1/leaderboard?limit=100&page=${t}`)).json();if(n.players.forEach(s=>e.push({rank:s.rank,tag:s.battletag,wins:s.wins,losses:s.losses,games:s.games,mmr:s.mmr,prov:s.provisional,cc:s.country_code,region:s.battle_net_region,wr:s.winrate})),!n.pagination||t>=n.pagination.total_pages)break}try{sessionStorage.setItem("lb",JSON.stringify({at:Date.now(),rows:e}))}catch{}return nt=Date.now(),te=e}async function ps(e){let t=(await ue().catch(()=>[])).find(n=>z(n.tag,e));try{let n=await(await Je("/v1/players?battletag="+encodeURIComponent(e))).json();return{rank:n.rank,tag:n.battletag,wins:n.wins,losses:n.losses,games:n.games,mmr:n.mmr,prov:n.provisional,cc:n.country_code,region:n.battle_net_region||t&&t.region,wr:n.winrate}}catch(n){if(n.status===404||n.status===400)return t||null;if(t)return t;throw n}}function Ne(e){let t=new Map;return e.forEach(n=>n&&t.set(n,(t.get(n)||0)+1)),[...t.entries()].sort((n,s)=>s[1]-n[1])}function Ta(e){let t={};Object.keys(D.races).forEach(s=>t[s]={picks:0,wins:0,placeSum:0,placeN:0,aliveSum:0,aliveN:0,places:[0,0,0,0]});let n=0;return e.forEach(s=>{s.hasStats&&s.players.forEach(r=>{if(!r.race||!t[r.race])return;let i=t[r.race];n++,i.picks++,r.place===1&&i.wins++,r.place&&(i.placeSum+=r.place,i.placeN++,i.places[r.place-1]++),r.alive&&(i.aliveSum+=r.alive,i.aliveN++)})}),Object.values(t).forEach(s=>{s.wr=s.picks?F(s.wins,s.picks):null,s.place=s.placeN?s.placeSum/s.placeN:null,s.alive=s.aliveN?s.aliveSum/s.aliveN:null,s.ci=Nt(s.wins,s.picks)}),{R:t,total:n}}function ms(e,t){let n=new Map;return e.forEach(s=>{s.hasStats&&s.players.forEach(r=>{(t==="bonus"?r.bonus:[t==="aura"?r.aura:r.ult]).forEach(i=>{if(!i)return;let o=n.get(i)||{picks:0,wins:0,placeSum:0,placeN:0};o.picks++,r.place===1&&o.wins++,r.place&&(o.placeSum+=r.place,o.placeN++),n.set(i,o)})})}),[...n.entries()].map(([s,r])=>({c:s,picks:r.picks,wins:r.wins,wr:F(r.wins,r.picks),place:r.placeN?r.placeSum/r.placeN:null,ci:Nt(r.wins,r.picks)}))}function Gt(e){let t={},n={};return e.forEach(s=>{if(!s.hasStats)return;let r=s.players.filter(i=>i.race&&i.place);for(let i of r)for(let o of r){if(i===o||i.race===o.race)continue;let h=i.race+"|"+o.race;n[h]=(n[h]||0)+1,i.place<o.place&&(t[h]=(t[h]||0)+1)}}),{W:t,N:n}}function hs(e,t){let n=t.filter(d=>d.players.some(k=>z(k.tag,e))),s=d=>d.players.find(k=>z(k.tag,e)),r=n.map(d=>({m:d,p:s(d)})),i=r.filter(d=>d.p.place&&d.m.hasStats),o=[0,0,0,0];i.forEach(d=>o[d.p.place-1]++);let h=i.length?i.reduce((d,k)=>d+k.p.place,0)/i.length:null,p=i.filter(d=>d.p.alive),b=p.length?p.reduce((d,k)=>d+k.p.alive,0)/p.length:null,v={};i.forEach(d=>{let k=v[d.p.race]||(v[d.p.race]={n:0,w:0,ps:0});k.n++,d.p.place===1&&k.w++,k.ps+=d.p.place});let c=Object.entries(v).map(([d,k])=>({c:d,n:k.n,w:k.w,wr:F(k.w,k.n),place:k.ps/k.n})).sort((d,k)=>k.n-d.n||d.place-k.place),l={};i.forEach(d=>d.p.bonus.forEach(k=>{let y=l[k]||(l[k]={n:0,w:0,ps:0});y.n++,d.p.place===1&&y.w++,y.ps+=d.p.place}));let g=Object.entries(l).map(([d,k])=>({c:d,n:k.n,w:k.w,wr:F(k.w,k.n),place:k.ps/k.n})).sort((d,k)=>k.n-d.n||d.place-k.place),m={};r.forEach(({m:d,p:k})=>d.players.forEach(y=>{if(z(y.tag,e))return;let R=m[y.tag]||(m[y.tag]={tag:y.tag,n:0,up:0,down:0});R.n++;let V=k.place||(k.result==="WIN"?1:null),L=y.place||(y.result==="WIN"?1:null);V&&L?V<L?R.up++:L<V&&R.down++:k.result==="WIN"?R.up++:y.result==="WIN"&&R.down++}));let w=Object.values(m).sort((d,k)=>k.n-d.n||k.up-k.down-(d.up-d.down)),$=r.filter(d=>d.p.result==="WIN"||d.p.result==="LOSS").slice(0,10);return{mine:n,rows:r,placed:i,places:o,avgPlace:h,avgAlive:b,raceList:c,bonusList:g,rivals:w,form:$,realTag:r.length?r[0].p.tag:e}}let Pa=new Map,st=[],jt=6e4,rt=0;function Wt(){for(;rt<4&&st.length;){let e=st.shift();rt++,e().finally(()=>{rt--,Wt()})}}function it(e){let t=H.revision??null,n=Pa.get(e);if(n&&n.revision===t&&Date.now()-n.at<jt)return n.promise;let s={at:Date.now(),revision:t,promise:null};return s.promise=new Promise(r=>{st.push(async()=>{try{let i="rc-v2:"+e,o=await _e.get(i);if(o&&o.revision===t&&Date.now()-o.at<jt){s.at=o.at,r(o.value);return}let h=await le("/v1/matches/"+encodeURIComponent(e),{headers:{Accept:"application/json"},cache:"no-cache"});if(!h.ok){Pa.delete(e),r(null);return}let p=await h.json(),b={};if(p.status==="validated")for(let c of p.players||[])Number.isFinite(c.mmr_before)&&Number.isFinite(c.mmr_change)&&(b[c.slot]=[c.mmr_before,c.mmr_change]);let v=Object.keys(b).length?b:null;s.at=Date.now(),await _e.set(i,{value:v,revision:t,at:s.at}),r(v)}catch{Pa.delete(e),r(null)}}),Wt()}),Pa.set(e,s),s.promise}async function gs(e,t,n=60){let s=t.filter(r=>r.status==="validated"&&r.players.some(i=>z(i.tag,e))).slice(0,n);return(await Promise.all(s.map(r=>it(r.id).then(i=>({m:r,r:i}))))).map(({m:r,r:i})=>{let o=r.players.find(p=>z(p.tag,e)),h=i&&i[o.slot];return h?{m:r,before:h[0],change:h[1],after:h[0]+h[1],win:o.result==="WIN"}:null}).filter(Boolean).sort((r,i)=>r.m.t-i.m.t)}function Ha(e){let t={validated:"ok",reported:"ok",pending:"wait",void:"bad",disputed:"bad",untracked:"off"}[e]||"off",n=a("status."+e);return`<span class="pill ${t}">${u(n==="status."+e?e:n)}</span>`}function ot(e){return e?`<span class="place p${e}" aria-label="${a("match.place")} ${e}">${e}</span>`:""}function lt(e){return e&&e<=3?`<span class="medal m${e}" title="#${e}">${e}</span>`:""}let W=()=>`<div class="loading"><span class="spin" aria-hidden="true"></span>${a("common.loading")}</div>`,me=()=>`<div class="empty err">${a("common.error")}</div>`;function ua(){return""}function fs(){return H.stale?'<p class="note">Some match data could not be refreshed. Showing available records.</p>':H.done||!H.daysTotal?"":`<p class="note" id="loadnote">${a("common.loadingDays",{a:H.daysLoaded,b:H.daysTotal})}</p>`}function Fe(e){if(!te||e.players.length!==4)return null;let t=e.players.map(n=>{let s=te.find(r=>z(r.tag,n.tag));return s?s.mmr:null});return t.every(Number.isFinite)?Math.round(t.reduce((n,s)=>n+s,0)/t.length):null}function vs(e,t=24){if(!e.race)return"";let n=(s,r)=>r.filter(Boolean).length?`<span class="lg" title="${u(s)}">${r.filter(Boolean).map(i=>G(i,t)).join("")}</span>`:"";return`<span class="lo">${n(a("match.bonus"),e.bonus)}${n(a("match.aura"),[e.aura])}${n(a("match.ult"),[e.ult])}</span>`}function dt(e,t={}){let n=t.hi,s=e.players.map(i=>`
    <div class="mpl${i.slot===e.winner?" win":""}${n&&z(i.tag,n)?" me":""}">
      ${ot(i.place)}
      ${i.race?G(i.race,32):""}
      <div class="t"><b>${B(i.tag,i.cc)}</b><span>${i.race?u(N(i.race)):i.result==="WIN"?a("match.win"):i.result==="LOSS"?a("match.loss"):"—"}</span></div>
      ${e.status==="validated"?`<span class="dm-slot" data-s="${i.slot}"></span>`:""}
      ${t.loadout!==!1&&e.hasStats?vs(i,22)+Qt(i):""}
    </div>`).join(""),r=Fe(e);return`<a class="panel match" href="${A("match",e.id)}" data-mid="${u(e.id)}">
    <div class="mh"><b>${u(De(e))}</b>
      <span class="meta"><span>${la(e.start)}</span><span class="dur"><span class="num">${X(e.dur,e.durApprox)}</span>${e.dur?`<i class="durbar"><i style="width:${Math.min(100,e.dur/36e5*100)}%"></i></i>`:""}</span>
      ${r?`<span title="${u(a("matches.lobbyHint"))}">MMR <span class="num">${r}</span></span>`:""}<span>v${u(e.ver)}</span>${e.hasStats?"":`<span>${a("matches.noStats")}</span>`}</span>
      ${Ha(e.status)}</div>
    <div class="mp">${s}</div></a>`}function bs(e){return`<span class="who"><b>${B(e.tag)}</b>${we(e.tag)}<span class="tag">${Pe(e.tag)}</span>${e.prov?` <span class="pill wait">${a("ladder.prov")}</span>`:""}${ne()&&z(ne(),e.tag)?` <span class="pill ok">${a("cab.you")}</span>`:""}</span>`}function It(e,t){return e.map(n=>`<tr data-go="${A("player",n.tag)}" tabindex="0"${ne()&&z(ne(),n.tag)?' class="mine"':""}>
    <td class="rank r${n.rank}">${n.rank}</td>
    <td>${bs(n)}</td>
    ${t?`<td class="c-fav">${gt(n.tag,1)}</td>`:`<td class="hide-sm muted">${u(a("regions."+da(n.region)))}</td><td class="hide-sm">${gt(n.tag)}</td>`}
    <td class="n mmr">${n.mmr}</td>
    <td class="n hide-sm c-g">${n.games}</td>
    <td class="n wl"><span class="w">${n.wins}</span><span class="sep">–</span><span class="l">${n.losses}</span></td>
    <td class="n"><span class="wr"><span class="num">${j(n.wr)}</span><span class="wrbar hide-sm"><i style="width:${Math.min(100,n.wr||0)}%"></i></span></span></td>
  </tr>`).join("")}function _t(e){return`<thead><tr><th>${a("ladder.rank")}</th><th>${a("ladder.player")}</th>${e?`<th title="${u(a("ladder.favOneHint"))}">${a("ladder.favOne")}</th>`:`<th class="hide-sm">${a("ladder.region")}</th><th class="hide-sm">${a("ladder.fav")}</th>`}<th class="n">${a("ladder.mmr")}</th>
    <th class="n hide-sm c-g">${a("ladder.games")}</th><th class="n" title="${u(a("ladder.wlHint"))}">${a("ladder.wl")}</th><th class="n">${a("ladder.wr")}</th></tr></thead>`}function zt(e,t,n,s){return e.length?`<div class="bars">${e.map(([r,i])=>`
    <${s?`a href="${A("race",r)}"`:"div"} class="bar">${G(r,24)}<div class="name"><span>${u(N(r))}</span><span class="track"><i style="width:${Math.max(3,i/t*100)}%"></i></span></div><span class="v">${n?n(i):i}</span></${s?"a":"div"}>`).join("")}</div>`:'<div class="empty">—</div>'}function Vt(e,t,n){return n?`<span class="wrci" title="${u(a("stats.ciHint",{a:Math.round(t[0]),b:Math.round(t[1])}))}"><span class="num">${j(e)}</span>
    <span class="ci"><i class="rng" style="left:${t[0]}%;width:${Math.max(1,t[1]-t[0])}%"></i><i class="pt" style="left:${e}%"></i><i class="half"></i></span></span>`:'<span class="muted">—</span>'}function Kt(e){let t=e.reduce((n,s)=>n+s,0);return t?`<span class="pbar" title="${e.map((n,s)=>`${s+1}: ${n}`).join(" · ")}">${e.map((n,s)=>n?`<i class="q${s+1}" style="width:${n/t*100}%"></i>`:"").join("")}</span>`:'<span class="muted">—</span>'}function ks(e){return e.length?`<span class="form">${e.map(({m:t,p:n})=>`<a href="${A("match",t.id)}" class="${n.result==="WIN"?"w":"l"}" title="${u(De(t))} · ${n.place?a("match.place")+" "+n.place:""}">${n.result==="WIN"?a("cab.W"):a("cab.L")}</a>`).join("")}</span>`:""}function ct(e,t){if(!e.length)return'<div class="empty">—</div>';let n=720,s=220,r=34,i=10,o=14,h=34,p=Math.max(1,...e.map($=>$[1])),b=Math.max(1,Math.ceil(p/4)),v=b*Math.ceil(p/b),c=(n-r-i)/e.length,l=$=>o+(s-o-h)*(1-$/v),g=e.length>16?Math.ceil(e.length/12):1,m="";for(let $=0;$<=v;$+=b)m+=`<line x1="${r}" x2="${n-i}" y1="${l($)}" y2="${l($)}" stroke="var(--line)" stroke-width="1"/><text x="${r-6}" y="${l($)+4}" text-anchor="end" font-size="11" fill="var(--muted)" font-family="var(--f-data)">${$}</text>`;let w=e.map(([$,d],k)=>{let y=r+k*c+c*.16,R=c*.68;return`<g><title>${u($)}: ${d}</title><rect x="${y}" y="${l(d)}" width="${R}" height="${Math.max(0,l(0)-l(d))}" rx="2" fill="var(--ember)" opacity="${d?.9:0}"/>
      ${k%g===0?`<text x="${y+R/2}" y="${s-h+16}" text-anchor="middle" font-size="11" fill="var(--muted)" font-family="var(--f-data)">${u($)}</text>`:""}</g>`}).join("");return`<div class="chart"><svg viewBox="0 0 ${n} ${s}" width="100%" role="img" aria-label="${u(t)}" style="min-width:${Math.min(480,e.length*22)}px">${m}${w}</svg></div>`}let Z={user:null,available:!1,checked:!1};async function $s(){try{let e=await le("/auth/me",{credentials:"same-origin",headers:{Accept:"application/json"},cache:"no-store"});if(e.status===200){let t=await e.json();t&&t.battletag&&(Z.user=t,Z.available=!0)}else e.status===401&&(Z.available=!0)}catch{}Z.checked=!0}let ne=()=>Z.user?Z.user.battletag:null,Ze=new Map,La=!1;async function ys(){try{let e=await le("/chat/users",{headers:{Accept:"application/json"}});if(!e.ok)return;((await e.json()).users||[]).forEach(t=>Ze.set(t.bt.toLowerCase(),t)),La=!0}catch{}}let Qe=e=>Ze.has(String(e||"").toLowerCase()),xt=e=>{let t=Ze.get(String(e||"").toLowerCase());return t&&t.since?re(new Date(t.since).toISOString(),!1):""},ut='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1 2.5 3v4.2c0 3.4 2.3 6.4 5.5 7.6 3.2-1.2 5.5-4.2 5.5-7.6V3z" fill="currentColor"/><path d="m5.3 8.1 1.9 1.9 3.6-3.8" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',pt='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 3.2 3.6v3.6c0 3 2 5.6 4.8 6.7 2.8-1.1 4.8-3.7 4.8-6.7V3.6z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2 1.6"/></svg>';function we(e){return La?Qe(e)?`<span class="vb ok" title="${u(a("reg.yes"))}" aria-label="${u(a("reg.yes"))}">${ut}</span>`:`<span class="vb no" title="${u(a("reg.no"))}" aria-label="${u(a("reg.no"))}">${pt}</span>`:""}let pa=C.get("vfilt")||"",mt=e=>!pa||(pa==="ok"?Qe(e):!Qe(e));function Yt(e){if(!La)return"";let t=e.length,n=e.filter(s=>Qe(s.tag)).length;return`<div class="vbar"><span class="vleg"><span class="vb ok">${ut}</span>${a("reg.legOk")}<span class="vb no">${pt}</span>${a("reg.legNo")}</span>
    <span class="vcount muted">${a("reg.count",{a:n,b:t})}</span>
    <span class="seg" role="group" aria-label="${u(a("reg.filter"))}">${[["",a("reg.fAll")],["ok",a("reg.fOk")],["no",a("reg.fNo")]].map(([s,r])=>`<button type="button" class="chipbtn" data-vf="${s}" aria-pressed="${pa===s}">${r}</button>`).join("")}</span>
    </div>`}function Jt(e,t){e.querySelectorAll("[data-vf]").forEach(n=>n.onclick=()=>{pa=n.dataset.vf,C.set("vfilt",pa),t()})}function Zt(){return"/auth/login?return="+encodeURIComponent("/?game="+Xa+(location.hash||"#/"))}function ma(e){return Z.available?`<a class="btn bnet${e?" big":""}" href="${Zt()}">${a("cab.bnet")}</a>`:""}function ha(e){if(!Number.isFinite(e))return"—";let t=new Intl.NumberFormat(ye(),{maximumFractionDigits:3}).format(Math.abs(e));return e>0?"+"+t:e<0?"−"+t:"±0"}function ht(e){if(!e)return"";let t=e[1],n=s=>new Intl.NumberFormat(ye(),{maximumFractionDigits:3}).format(s);return`<span class="dm ${t>0?"up":t<0?"down":""}" title="MMR ${n(e[0])} → ${n(e[0]+t)} (${ha(t)})">${ha(t)}</span>`}let Ca=null;function ws(e){let t=[...(e||document).querySelectorAll("[data-mid]:not([data-hyd])")];if(!t.length)return;let n=s=>{s.setAttribute("data-hyd","1"),it(s.dataset.mid).then(r=>{!r||!s.isConnected||s.querySelectorAll("[data-s]").forEach(i=>i.outerHTML=ht(r[i.dataset.s]))})};if(!("IntersectionObserver"in window))return t.forEach(n);Ca||(Ca=new IntersectionObserver(s=>s.forEach(r=>{r.isIntersecting&&(Ca.unobserve(r.target),n(r.target))}),{rootMargin:"300px"})),t.forEach(s=>Ca.observe(s))}function Ss(e){if(e.length<2)return`<div class="empty">${a("player.needGames")}</div>`;let t=[e[0].before,...e.map(y=>y.after)],n=720,s=220,r=44,i=14,o=14,h=26,p=Math.min(...t),b=Math.max(...t),v=Math.max(8,(b-p)*.12);p-=v,b+=v;let c=Math.max(5,Math.ceil((b-p)/4/5)*5);p=Math.floor(p/c)*c,b=Math.ceil(b/c)*c;let l=y=>r+y/(t.length-1)*(n-r-i),g=y=>o+(s-o-h)*(1-(y-p)/(b-p)),m="";for(let y=p;y<=b+.01;y+=c)m+=`<line x1="${r}" x2="${n-i}" y1="${g(y)}" y2="${g(y)}" stroke="var(--line)"/><text x="${r-6}" y="${g(y)+4}" text-anchor="end" font-size="11" fill="var(--muted)" font-family="var(--f-data)">${y}</text>`;let w=t.map((y,R)=>`${R?"L":"M"}${l(R).toFixed(1)},${g(y).toFixed(1)}`).join(""),$=`${w}L${l(t.length-1).toFixed(1)},${g(p)}L${l(0)},${g(p)}Z`,d=e.map((y,R)=>`<a href="${A("match",y.m.id)}"><circle cx="${l(R+1)}" cy="${g(y.after)}" r="${e.length>40?3:4.5}" fill="${y.win?"var(--good)":"var(--bad)"}" stroke="var(--surface)" stroke-width="1.5"><title>${u(De(y.m))} · ${re(y.m.start)} · ${Math.round(y.before)} → ${Math.round(y.after)} (${ha(y.change)})</title></circle></a>`).join(""),k=e[e.length-1];return`<div class="chart"><svg viewBox="0 0 ${n} ${s}" width="100%" role="img" aria-label="${u(a("player.mmrChart"))}">${m}
    <path d="${$}" fill="var(--ember)" opacity=".12"/><path d="${w}" fill="none" stroke="var(--ember)" stroke-width="2.2" stroke-linejoin="round"/>${d}
    <text x="${l(t.length-1)-6}" y="${g(k.after)-10}" text-anchor="end" font-size="12" font-weight="700" fill="var(--fg)" font-family="var(--f-data)">${Math.round(k.after)}</text></svg></div>`}function As(e,t){if(!e||!/^[A-Z]{2}$/.test(e))return'<span class="cflag none" aria-hidden="true"></span>';let n=e;try{n=new Intl.DisplayNames([E],{type:"region"}).of(e)}catch{}let s=u(a("ladder.country",{c:n}));return`<img class="cflag${t?" big":""}" src="/assets/flags-v1/${e.toLowerCase()}.svg" width="${t?30:20}" height="${t?22:15}" alt="${s}" title="${s}" loading="lazy">`}let Be=null;function Ba(e){Be=new Map,e.forEach(t=>{t.hasStats&&t.players.forEach(n=>{if(!n.race)return;let s=n.tag.toLowerCase(),r=Be.get(s)||{},i=r[n.race]||(r[n.race]={n:0,w:0});i.n++,n.place===1&&i.w++,Be.set(s,r)})})}function gt(e,t=3){if(!Be)return'<span class="muted small">…</span>';let n=Be.get(String(e).toLowerCase());return n?`<span class="fav">${Object.entries(n).sort((s,r)=>r[1].n-s[1].n||r[1].w-s[1].w).slice(0,t).map(([s,r])=>`<span class="fv" title="${u(N(s))}: ${u(a("ladder.favTip",{n:r.n,w:r.w}))}">${G(s,24)}<b class="num">${r.n}</b></span>`).join("")}</span>`:'<span class="muted small">—</span>'}function Qt(e){if(!e.race)return"";let t=[];return e.bonus.length&&t.push(`<span><i>${a("lo.bonus")}:</i> ${e.bonus.map(n=>u(N(n))).join(", ")}</span>`),e.aura&&t.push(`<span><i>${a("lo.aura")}:</i> ${u(N(e.aura))}</span>`),t.push(`<span><i>${a("lo.ult")}:</i> ${e.ult?u(N(e.ult)):a("lo.noUlt")}</span>`),e.rerolls&&t.push(`<span><i>${a("lo.reroll")}:</i> ${u(N(e.initRace))} → ${u(N(e.race))}</span>`),`<div class="lotext">${t.join("")}</div>`}let ga={base:"/replays/",files:null};async function Xt(){try{let e=await le(ga.base,{headers:{Accept:"application/json"},cache:"no-cache"});if(!e.ok)return;let t=await e.json(),n=new Map;(Array.isArray(t)?t:[]).forEach(s=>{if(!s||s.type!=="file"||!/\.w3g$/i.test(s.name))return;let r=ga.base+encodeURIComponent(s.name),i={url:r,size:s.size||0},o=s.name.match(/[0-9a-f]{32}/i);o&&n.set("i:"+o[0].toLowerCase(),i);let h=s.name.replace(/\.w3g$/i,"").match(/(\d+)(?!.*\d)/);h&&n.set("n:"+ +h[1],i)}),ga.files=n}catch{}}function Ms(e){if(e.replay&&Ce(e.replay))return{url:Ce(e.replay)};let t=ga.files;return t&&(t.get("i:"+String(e.id).toLowerCase())||!Ye[e.src]&&t.get("n:"+ +e.num))||null}let en='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v9m0 0-3.5-3.5M10 12l3.5-3.5M4 14.5V16h12v-1.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',an=e=>e>=1048576?(e/1048576).toFixed(1).replace(".",E==="ru"?",":".")+" "+a("replay.mb"):Math.max(1,Math.round(e/1024))+" "+a("replay.kb");function ft(e,t){if(!ga.files&&!e.replay)return"";let n=Ms(e);if(!n)return`<span class="rpbtn off${t?" big":""}" title="${u(a("replay.none"))}">${en}${t?`<span>${a("replay.none")}</span>`:""}</span>`;let s=`w3ladder-${Ye[e.src]?e.src+"-":""}${e.num}.w3g`,r=(Ye[e.src]?`${a("replay.dl")} · ${De(e)}`:a("replay.get",{n:e.num}))+(n.size?` · ${an(n.size)}`:""),i=`href="${u(n.url)}" download="${u(s)}"`;return`<a class="rpbtn${t?" big":""}" ${i} title="${u(r)}" aria-label="${u(r)}">${en}${t?`<span>${a("replay.dl")}${n.size?` <small>${an(n.size)}</small>`:""}</span>`:""}</a>`}let I={last:0,msgs:[],me:null,online:null,avail:null,timer:null,busy:!1,polling:!1,presenceAt:0};function tn(){return`<section class="chat"><div class="sec-h"><h2>${a("chat.title")}</h2><span class="muted small" id="chon"></span></div>
    <div class="panel chatbox">
      <div class="chonline" id="chusers"></div>
      <div class="chlist" id="chlist" aria-live="polite">${W()}</div>
      <form class="chform" id="chform" autocomplete="off"></form>
    </div></section>`}function Rs(e){let t=te&&te.find(r=>z(r.tag,e.bt)),n=new Date(e.at),s=r=>String(r).padStart(2,"0");return`<div class="cm${ne()&&z(ne(),e.bt)?" mine":""}" data-id="${e.id}">
    <span class="ct num" title="${u(re(n.toISOString()))}">${s(n.getHours())}:${s(n.getMinutes())}</span>
    <span class="cb"><a class="cn" href="${A("player",e.bt)}">${t&&t.rank<=3?lt(t.rank):""}${B(e.bt)}</a>${t?`<span class="cr num">#${t.rank} · ${t.mmr}</span>`:""}
      ${I.me&&I.me.admin?`<button type="button" class="cdel" data-del="${e.id}" title="${u(a("chat.del"))}">✕</button><button type="button" class="cdel" data-mute="${u(e.bt)}" title="${u(a("chat.mute"))}">🔇</button>`:""}
      <span class="cx">${u(e.text)}</span></span></div>`}function Ts(e){let t=f("#chlist");if(!t)return;let n=t.scrollHeight-t.scrollTop-t.clientHeight<40;t.innerHTML=I.msgs.length?I.msgs.map(Rs).join(""):`<div class="empty">${a("chat.empty")}</div>`,(e||n)&&(t.scrollTop=t.scrollHeight),t.querySelectorAll("[data-del]").forEach(r=>r.onclick=()=>nn("/chat/delete",{id:+r.dataset.del})),t.querySelectorAll("[data-mute]").forEach(r=>r.onclick=()=>nn("/chat/mute",{battletag:r.dataset.mute,minutes:60}));let s=I.online;s&&(f("#chon").textContent=a("chat.online",{u:s.users.length,g:s.guests}),f("#chusers").innerHTML=s.users.length?`<span class="lbl">${a("chat.here")}</span>${s.users.map(r=>`<a class="uchip" href="${A("player",r)}"><span class="dot-me on"></span>${B(r)}</a>`).join("")}${s.guests?`<span class="muted small">+ ${a("chat.guests",{n:s.guests})}</span>`:""}`:`<span class="muted small">${a("chat.noneHere",{n:s.guests})}</span>`)}function vt(){let e=f("#chform");if(e){if(I.avail===!1){e.innerHTML=`<p class="note">${a("chat.noService")}</p>`;return}if(!Z.user){e.innerHTML=`<span class="muted small">${a("chat.loginToWrite")}</span>${ma(!1)}`;return}e.innerHTML=`<label class="sr" for="chin">${a("chat.ph")}</label><input id="chin" type="text" maxlength="300" placeholder="${a("chat.ph")}" autocomplete="off"><button class="btn primary" type="submit">${a("chat.send")}</button><span class="cherr small" id="cherr" role="status"></span>`,e.onsubmit=async t=>{t.preventDefault();let n=f("#chin"),s=n.value.trim();if(!s||I.busy)return;I.busy=!0,f("#cherr").textContent="";try{let i=await le("/chat/send",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:s})}),o=await i.json().catch(()=>({}));i.ok?(n.value="",await Ea(!0)):f("#cherr").textContent=a("chat.err."+(o.error||"other"))==="chat.err."+o.error?a("chat.err.other"):a("chat.err."+o.error)}catch{f("#cherr").textContent=a("chat.err.other")}I.busy=!1;let r=f("#chin");r&&r.focus()}}}async function nn(e,t){await le(e,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}).catch(()=>null),I.last=0,I.msgs=[],Ea(!0)}async function Ea(e){if(!I.polling){I.polling=!0;try{Date.now()-I.presenceAt>=6e4&&(I.presenceAt=Date.now(),le("/chat/presence",{method:"POST",credentials:"same-origin",signal:AbortSignal.timeout(5e3)}).catch(()=>{}));let t=await le("/chat/messages",{credentials:"same-origin",headers:{Accept:"application/json"},cache:"no-store"});if(t.status===404){I.avail=!1,vt();let s=f("#chlist");s&&(s.innerHTML=`<div class="empty">${a("chat.noService")}</div>`);return}if(!t.ok)throw new Error("chat_unavailable");let n=await t.json();if(!Array.isArray(n.messages))throw new Error("invalid_chat_response");I.avail!==!0&&(I.avail=!0,vt()),I.msgs=n.messages,I.last=I.msgs.at(-1)?.id||0,I.me=n.me,I.online=n.online,Ts(e===!0)}catch{}finally{I.polling=!1}}}function Ps(){clearInterval(I.timer),I.last=0,I.msgs=[],vt(),Ea(!0),I.timer=setInterval(()=>{if(Y.current!=="home"){clearInterval(I.timer);return}document.hidden||Ea()},4e3)}let ee={};ee.home=async function(){T.innerHTML=x.on?hr():`
  <section class="hero"><div class="wrap">
    <div class="eyebrow">${a("hero.eyebrow")}</div>
    <h1>${a("hero.title")}</h1>
    <p class="lead">${a("hero.lead")}</p>
    <div class="cta"><a class="btn primary" href="#/guide">${a("hero.play")}</a><a class="btn ghost" href="#/ladder">${a("hero.ladder")}</a></div>
    <div class="facts" id="facts">
      <div><b>—</b><span>${a("hero.f.matches")}</span></div><div><b>—</b><span>${a("hero.f.players")}</span></div>
      <div><b>—</b><span>${a("hero.f.today")}</span></div><div><b>—</b><span>${a("hero.f.avg")}</span></div>
    </div>
    <p class="credit">${a("credits",{v:"1.59a"})}</p>
  </div></section>
  <div class="wrap"><main class="page">
    ${ua()}
    <div id="h-me"></div>
    <div class="grid2">
      <section><div class="sec-h"><h2>${a("home.top")}</h2><a href="#/ladder">${a("home.all")} →</a></div>
        <div class="panel tablewrap" id="h-top">${W()}</div></section>
      ${tn()}
    </div>
    <div class="grid2">
      <section><div class="sec-h"><h2>${a("home.recent")}</h2><span class="seg" id="hrt"></span><a href="#/matches">${a("home.allm")} →</a></div>
        <div class="matches c2" id="h-recent">${W()}</div></section>
      <div class="stack" style="gap:28px">
        <section><div class="sec-h"><h2>${a("home.meta")}</h2><a href="#/stats">${a("nav.stats")} →</a></div>
          <div class="panel" id="h-meta">${W()}</div><p class="muted small">${a("home.metaNote",{n:3})}</p></section>
        <section><div class="sec-h"><h2>${a("home.start")}</h2><a href="#/guide">${a("home.startAll")} →</a></div>
          <ol class="steps panel pad">${Le().steps.map(e=>`<li><div>${e}</div></li>`).join("")}</ol></section>
      </div>
    </div>
  </main></div>`,Ps(),x.on&&gr();try{let[e,t]=await Promise.all([ue(),oe(!0)]),n=Date.now(),s=t.filter($=>n-$.t<Sa).length,r=t.filter($=>$.hasStats&&$.dur).map($=>$.dur),i=r.length?r.reduce(($,d)=>$+d,0)/r.length:null,o=f("#facts");o&&(o.innerHTML=`
      <div><b>${J(t.length)}</b><span>${a("hero.f.matches")}</span></div><div><b>${J(e.length)}</b><span>${a("hero.f.players")}</span></div>
      <div><b>${J(s)}</b><span>${a("hero.f.today")}</span></div><div><b>${i?Math.round(i/6e4):"—"}</b><span>${a("hero.f.avg")}, ${a("common.min")}</span></div>`);let h=f("#h-top"),p=()=>{h&&h.isConnected&&(h.innerHTML=`<table class="lt lt-c">${_t(!0)}<tbody>${It(e.slice(0,10),!0)}</tbody></table>`)};p(),oe(!0).then($=>{Ba($),p()}).catch(()=>{});let b=C.get("hrec")||"stats",v=()=>{let $=f("#h-recent");if(!$)return;let d=(b==="stats"?t.filter(k=>k.hasStats):t).slice(0,4);f("#hrt").innerHTML=["stats","all"].map(k=>`<button type="button" data-r="${k}" aria-pressed="${b===k}">${a("home.rec."+k)}</button>`).join(""),f("#hrt").querySelectorAll("[data-r]").forEach(k=>k.onclick=()=>{b=k.dataset.r,C.set("hrec",b),v()}),$.innerHTML=d.map(k=>dt(k)).join("")||'<div class="panel empty">—</div>'};v();let{R:c}=Ta(t),l=Object.entries(c).filter(([,$])=>$.picks>=3).sort(($,d)=>d[1].wr-$[1].wr||d[1].picks-$[1].picks).slice(0,6),g=f("#h-meta");g&&(g.innerHTML=l.length?`<div class="bars">${l.map(([$,d])=>`
      <a class="bar" href="${A("race",$)}">${G($,24)}<div class="name"><span>${u(N($))}</span><span class="track"><i style="width:${d.wr}%"></i></span></div><span class="v">${j(d.wr)}</span></a>`).join("")}</div>`:`<div class="empty">${a("races.fewData")}</div>`);let m=f("#h-me"),w=ne()&&e.find($=>z($.tag,ne()));if(m&&w){let $=e.filter(d=>d.rank<w.rank).at(-1);m.innerHTML=`<a class="panel mebar" href="${A("player",w.tag)}"><span class="mebar-n">${lt(w.rank)||"#"+w.rank}</span>
        <span><b>${B(w.tag)}</b> · MMR <span class="num">${w.mmr}</span>${$?` · ${a("cab.toNext",{n:$.mmr-w.mmr+1,r:$.rank})}`:` · ${a("cab.top1")}`}</span><span class="go">${a("cab.myProfile")} →</span></a>`}}catch(e){console.error(e);let t=f("#h-top");t&&(t.innerHTML=me())}};let Ee="season";ee.ladder=async function(){T.innerHTML=`<div class="wrap"><main class="page">
    <header><h1>${a("ladder.title")}</h1><p>${a("ladder.sub")}</p></header>
    ${ua()}
    <div class="ptabs" role="tablist"><button type="button" role="tab" data-lt="season" aria-selected="${Ee==="season"}">${a("season.tab")}</button><button type="button" role="tab" data-lt="all" aria-selected="${Ee==="all"}">${a("season.allTime")}</button></div>
    <div id="lseason" ${Ee==="season"?"":"hidden"}></div>
    <div id="lall" ${Ee==="all"?"":"hidden"}><div class="filters">
      <label class="sr" for="lq">${a("ladder.search")}</label><input id="lq" type="search" placeholder="${a("ladder.search")}" autocomplete="off" spellcheck="false">
      <label class="sr" for="lr">${a("ladder.region")}</label>
      <select id="lr"><option value="">${a("ladder.allRegions")}</option>${["eu","us","kr","cn","unknown"].map(b=>`<option value="${b}">${a("regions."+b)}</option>`).join("")}</select>
      ${ne()?`<button class="chipbtn" id="lme" type="button">${a("cab.findMe")}</button>`:""}
    </div>
    <div id="lvb"></div><div class="panel"><div class="tablewrap" id="lt">${W()}</div><div class="pager" id="lp"></div></div></div>
  </main></div>`,T.querySelectorAll("[data-lt]").forEach(b=>b.onclick=()=>{Ee=b.dataset.lt,T.querySelectorAll("[data-lt]").forEach(v=>v.setAttribute("aria-selected",v===b)),f("#lseason").hidden=Ee!=="season",f("#lall").hidden=Ee!=="all",Ee==="season"&&!f("#lseason").innerHTML&&Xe(f("#lseason"))}),Ee==="season"&&ue().catch(()=>null).then(()=>{oe(!0).then(Ba).catch(()=>{}),Xe(f("#lseason"))});let e;try{e=await ue()}catch{f("#lt").innerHTML=me();return}oe(!0).then(b=>{Ba(b),Y.current==="ladder"&&h()}).catch(()=>{});let t=25,n=1,s=f("#lq"),r=f("#lr"),i=C.get("ladderRegion");i&&(r.value=i);let o=()=>{let b=s.value.trim().toLowerCase(),v=r.value;return e.filter(c=>(!b||c.tag.toLowerCase().includes(b))&&(!v||da(c.region)===v)&&mt(c.tag))};function h(){let b=f("#lvb");b&&(b.innerHTML=Yt(e),Jt(b,()=>{n=1,h()}));let v=o(),c=Math.max(1,Math.ceil(v.length/t));n>c&&(n=c),f("#lt").innerHTML=v.length?`<table class="lt">${_t()}<tbody>${It(v.slice((n-1)*t,n*t))}</tbody></table>`:`<div class="empty">${a("ladder.none")}</div>`,f("#lp").innerHTML=c>1?`<button id="pp" ${n<=1?"disabled":""}>${a("ladder.prev")}</button><span class="muted">${a("ladder.page",{p:n,n:c})}</span><button id="pn" ${n>=c?"disabled":""}>${a("ladder.next")}</button>`:"";let l=f("#pp"),g=f("#pn");l&&(l.onclick=()=>{n--,h()}),g&&(g.onclick=()=>{n++,h()})}s.oninput=()=>{n=1,h()},s.onkeydown=b=>{b.key==="Enter"&&s.value.includes("#")&&(location.hash=A("player",s.value.trim()))},r.onchange=()=>{C.set("ladderRegion",r.value),n=1,h()};let p=f("#lme");p&&(p.onclick=()=>{s.value="",r.value="";let b=e.findIndex(c=>z(c.tag,ne()));n=b>=0?Math.floor(b/t)+1:1,h();let v=f("#lt tr.mine");v&&v.scrollIntoView({block:"center"})}),h()};let M={q:"",races:[null,null,null,null],status:"",ver:"",stats:!1,sort:"new",pick:-1,view:C.get("mview")||"table",per:+(C.get("mper")||25),page:1,lo:null,hi:null},bt=["Alliance","Horde","Chaos","Ancients","Neutral"];function Hs(e,t){return`<div class="picker panel" role="dialog" aria-label="${a("matches.pickRace")}">
    <div class="picker-h"><b>${a("matches.pickRace")}</b><button type="button" class="chipbtn" data-race="">${a("matches.anyRace")}</button></div>
    ${bt.map(n=>`<div class="pf"><span class="muted small">${a("factions."+n)}</span><div class="pg">${Object.entries(D.races).filter(([,s])=>s.f===n).map(([s])=>`<button type="button" class="pick${e===s?" on":""}" data-race="${s}" title="${u(N(s))}">${G(s,40)}<span>${u(N(s))}</span></button>`).join("")}</div></div>`).join("")}
  </div>`}ee.matches=async function(){T.innerHTML=`<div class="wrap"><main class="page">
    <header><h1>${a("matches.title")}</h1><p>${a("matches.sub")}</p></header>
    ${ua()}<div id="mnote"></div>
    <section class="panel mfilter">
      <div class="mf-row">
        <div class="mf-col"><span class="lbl">${a("matches.matchup")}</span><div class="slots" id="slots"></div></div>
        <div class="mf-col grow"><label class="lbl" for="mq">${a("matches.filter")}</label><input id="mq" type="search" placeholder="${a("matches.filterPh")}" autocomplete="off" spellcheck="false"></div>
      </div>
      <div id="pickwrap"></div>
      <div class="mf-row">
        <label class="mf-col"><span class="lbl">${a("match.status")}</span><select id="ms"><option value="">${a("matches.all")}</option>${["validated","pending","void","untracked"].map(l=>`<option value="${l}">${a("status."+l)}</option>`).join("")}</select></label>
        <label class="mf-col"><span class="lbl">${a("match.version")}</span><select id="mv"><option value="">${a("matches.allVer")}</option></select></label>
        <label class="mf-col"><span class="lbl">${a("matches.sort")}</span><select id="mo">${["new","old","long","short","mmr"].map(l=>`<option value="${l}">${a("matches.sorts."+l)}</option>`).join("")}</select></label>
        <div class="mf-col range-col"><span class="lbl">${a("matches.lobby")} <b class="num" id="rlab"></b></span>
          <div class="dual"><input type="range" id="rlo" aria-label="${a("matches.lobbyMin")}"><input type="range" id="rhi" aria-label="${a("matches.lobbyMax")}"><i class="dual-fill" id="rfill"></i></div></div>
      </div>
      <div class="mf-row">
        <label class="check"><input id="mst" type="checkbox"> ${a("matches.onlyStats")}</label>
        <button class="chipbtn" id="mreset" type="button">${a("matches.reset")}</button>
        <span class="grow"></span>
        <span class="seg" id="mview"><button type="button" data-v="table" aria-pressed="${M.view==="table"}">${a("matches.vTable")}</button><button type="button" data-v="cards" aria-pressed="${M.view==="cards"}">${a("matches.vCards")}</button></span>
        <label class="small muted">${a("matches.per")} <select id="mper">${[10,25,50,100].map(l=>`<option${M.per===l?" selected":""}>${l}</option>`).join("")}</select></label>
      </div>
    </section>
    <div class="found" id="mfound"></div>
    <div id="ml">${W()}</div><nav class="pager pages" id="mm" aria-label="${a("matches.pages")}"></nav>
  </main></div>`,f("#mq").value=M.q,f("#ms").value=M.status,f("#mo").value=M.sort,f("#mst").checked=M.stats;try{await oe(),await ue().catch(()=>null)}catch{f("#ml").innerHTML=me();return}function e(){let l=[...new Set(H.list.map(g=>g.ver).filter(Boolean))].sort().reverse();f("#mv").innerHTML=`<option value="">${a("matches.allVer")}</option>`+l.map(g=>`<option value="${u(g)}">${u(g)}</option>`).join(""),f("#mv").value=M.ver}let t=1400,n=1700;function s(){let l=H.list.map(Fe).filter(Boolean);l.length&&(t=Math.floor(Math.min(...l)/10)*10,n=Math.ceil(Math.max(...l)/10)*10),[f("#rlo"),f("#rhi")].forEach(g=>{g.min=t,g.max=n,g.step=5}),f("#rlo").value=M.lo??t,f("#rhi").value=M.hi??n,r()}function r(){let l=+f("#rlo").value,g=+f("#rhi").value;f("#rlab").textContent=`${Math.min(l,g)}–${Math.max(l,g)}`;let m=f("#rfill"),w=n-t||1;m.style.left=(Math.min(l,g)-t)/w*100+"%",m.style.width=Math.abs(g-l)/w*100+"%"}function i(){let l=+f("#rlo").value,g=+f("#rhi").value,m=Math.min(l,g),w=Math.max(l,g);M.lo=m>t?m:null,M.hi=w<n?w:null,M.page=1,r(),v()}function o(){f("#slots").innerHTML=M.races.map((g,m)=>`${m?'<span class="vs">vs</span>':""}<button type="button" class="slot s${m}b${M.pick===m?" active":""}" data-slot="${m}" aria-label="${a("matches.slot",{n:m+1})}: ${g?u(N(g)):a("matches.anyRace")}">${g?G(g,32):'<span class="ic blank">?</span>'}</button>`).join(""),f("#slots").querySelectorAll("[data-slot]").forEach(g=>g.onclick=()=>{let m=+g.dataset.slot;M.pick=M.pick===m?-1:m,o()});let l=f("#pickwrap");l.innerHTML=M.pick>=0?Hs(M.races[M.pick]):"",l.querySelectorAll("[data-race]").forEach(g=>g.onclick=()=>{M.races[M.pick]=g.dataset.race||null,M.pick=-1,M.page=1,o(),v()})}function h(){let l=M.q.trim().toLowerCase(),g=ca(l),m=M.races.filter(Boolean),w=H.list.filter(d=>{if(M.status&&d.status!==M.status||M.ver&&d.ver!==M.ver||M.stats&&!d.hasStats)return!1;if(m.length){let k=d.races.slice();for(let y of m){let R=k.indexOf(y);if(R<0)return!1;k.splice(R,1)}}if(M.lo!=null||M.hi!=null){let k=Fe(d);if(!k||M.lo!=null&&k<M.lo||M.hi!=null&&k>M.hi)return!1}return!(l&&!(Ma(d,g)||d.players.some(k=>k.tag.toLowerCase().includes(l))))}),$={new:(d,k)=>k.t-d.t,old:(d,k)=>d.t-k.t,long:(d,k)=>(k.dur||0)-(d.dur||0),short:(d,k)=>(d.dur||9e9)-(k.dur||9e9),mmr:(d,k)=>(Fe(k)||0)-(Fe(d)||0)}[M.sort];return w.sort($)}function p(l){return`<div class="panel tablewrap"><table class="arch"><thead><tr>
      <th>${a("matches.colNum")}</th><th>${a("matches.colDate")}</th><th>${a("matches.colPlayers")}</th><th class="hide-sm">${a("matches.colGame")}</th><th>${a("match.duration")}</th><th class="hide-sm">${a("match.status")}</th><th class="rpcol" title="${u(a("replay.col"))}">${a("replay.col")}</th></tr></thead><tbody>
      ${l.map(g=>{let m=Fe(g);return`<tr data-go="${A("match",g.id)}" tabindex="0" data-mid="${u(g.id)}">
        <td class="num">${u(qt(g))}</td>
        <td class="num nowrap">${Qa(g.start)}</td>
        <td><div class="hgrid${g.hasStats?"":" slim"}">${g.players.slice().sort((w,$)=>w.slot-$.slot).map(w=>rn(g,w,ne()||"",!0)).join("")}</div>${g.hasStats?"":`<div class="nostat muted small">${a("matches.noStatsLong")}</div>`}</td>
        <td class="hide-sm"><div class="gcell"><span>${u(g.name?g.name.replace(/^\[RANKED\]\s*/,""):"#"+g.num)}</span><span class="muted small">v${u(g.ver)}${m?` · <b class="lobby">MMR ${m}</b>`:""}</span></div></td>
        <td><div class="dcell"><span class="num">${X(g.dur,g.durApprox)}</span>${g.dur?`<i class="durbar wide"><i style="width:${Math.min(100,g.dur/45e5*100)}%"></i></i>`:""}</div></td>
        <td class="hide-sm">${Ha(g.status)}</td><td class="rpcol">${ft(g)}</td></tr>`}).join("")}</tbody></table></div>`}function b(l){let g=Math.max(1,Math.ceil(l/M.per));if(M.page>g&&(M.page=g),g===1)return"";let m=M.page,w=[...new Set([1,g,m-2,m-1,m,m+1,m+2].filter(k=>k>=1&&k<=g))].sort((k,y)=>k-y),$=`<button data-pg="${m-1}" ${m<=1?"disabled":""} aria-label="${a("ladder.prev")}">‹</button>`,d=0;return w.forEach(k=>{k-d>1&&($+='<span class="muted">…</span>'),$+=`<button data-pg="${k}"${k===m?' aria-current="page" class="on"':""}>${k}</button>`,d=k}),$+=`<button data-pg="${m+1}" ${m>=g?"disabled":""} aria-label="${a("ladder.next")}">›</button>`,$+=`<span class="jump"><label for="mjump" class="small muted">${a("matches.goto")}</label><input id="mjump" type="number" min="1" max="${g}" inputmode="numeric"><button id="mgo">${a("matches.go")}</button></span>`,$}function v(){let l=h(),g=l.slice((M.page-1)*M.per,M.page*M.per);f("#mfound").innerHTML=`<span class="lbl">${a("matches.allGames")}</span> <b class="num">${J(H.list.length)}</b>${l.length!==H.list.length?` · ${a("matches.found",{n:J(l.length),m:J(H.list.length)})}`:""}`,f("#ml").innerHTML=l.length?M.view==="table"?p(g):`<div class="matches">${g.map(d=>dt(d)).join("")}</div>`:`<div class="panel empty">${a("matches.none")}</div>`;let m=f("#mm");m.innerHTML=b(l.length),m.querySelectorAll("[data-pg]").forEach(d=>d.onclick=()=>{M.page=+d.dataset.pg,v(),f("#mfound").scrollIntoView({block:"start"})});let w=()=>{let d=+f("#mjump").value;d>=1&&(M.page=d,v(),f("#mfound").scrollIntoView({block:"start"}))},$=f("#mgo");$&&($.onclick=w,f("#mjump").onkeydown=d=>{d.key==="Enter"&&w()}),f("#mnote").innerHTML=fs()}let c=()=>{M.page=1,v()};f("#mq").oninput=l=>{M.q=l.target.value,c()},f("#ms").onchange=l=>{M.status=l.target.value,c()},f("#mv").onchange=l=>{M.ver=l.target.value,c()},f("#mo").onchange=l=>{M.sort=l.target.value,c()},f("#mst").onchange=l=>{M.stats=l.target.checked,c()},f("#rlo").oninput=i,f("#rhi").oninput=i,f("#mper").onchange=l=>{M.per=+l.target.value,C.set("mper",M.per),c()},f("#mview").querySelectorAll("[data-v]").forEach(l=>l.onclick=()=>{M.view=l.dataset.v,C.set("mview",M.view),f("#mview").querySelectorAll("[data-v]").forEach(g=>g.setAttribute("aria-pressed",g===l)),v()}),f("#mreset").onclick=()=>{Object.assign(M,{q:"",races:[null,null,null,null],status:"",ver:"",stats:!1,sort:"new",pick:-1,page:1,lo:null,hi:null}),ee.matches()},H.onUpdate=()=>{Y.current==="matches"&&(e(),s(),v())},e(),s(),o(),v()},ee.match=async function(e){T.innerHTML=`<div class="wrap"><main class="page">${W()}</main></div>`;try{await oe(),await ue().catch(()=>null)}catch{T.innerHTML=`<div class="wrap"><main class="page">${me()}</main></div>`;return}let t=H.list.find(p=>p.id===e);if(!t&&!H.done&&(await oe(!0),t=H.list.find(p=>p.id===e)),!t){T.innerHTML=`<div class="wrap"><main class="page"><a href="#/matches" class="back">${a("match.back")}</a><div class="panel empty">${a("match.notFound")}</div></main></div>`;return}let n=Fe(t),s=t.status==="validated"?await it(t.id):null,r=p=>{let b=s&&s[p.slot];return b?`<span class="mmrcell"><span class="num muted">${Math.round(b[0])} → <b>${Math.round(b[0]+b[1])}</b></span>${ht(b)}</span>`:`<span class="muted small">${t.status==="pending"?a("match.rcPending"):"—"}</span>`},i=t.players.map(p=>`<tr data-go="${A("player",p.tag)}" tabindex="0">
    <td>${ot(p.place)}</td>
    <td><span class="who"><b>${B(p.tag)}</b><span class="tag">${Pe(p.tag)}</span></span><div class="muted small">${u(a("regions."+da(p.region)))}${te?(b=>b?` · MMR ${b.mmr}`:"")(te.find(b=>z(b.tag,p.tag))):""}</div></td>
    <td>${p.race?`<span class="who">${G(p.race,32)}<span>${u(N(p.race))}${p.rerolls?`<div class="muted small">${a("match.from",{r:u(N(p.initRace))})}</div>`:""}</span></span>`:"—"}</td>
    <td><div class="named">${p.bonus.length?p.bonus.map(b=>`<span class="nm">${G(b,32)}<span>${u(N(b))}</span></span>`).join(""):"—"}</div></td>
    <td>${p.aura?`<span class="nm">${G(p.aura,32)}<span>${u(N(p.aura))}</span></span>`:"—"}</td>
    <td>${p.ult?`<span class="nm">${G(p.ult,32)}<span>${u(N(p.ult))}</span></span>`:`<span class="muted small">${a("lo.noUlt")}</span>`}</td>
    <td class="n num hide-sm">${p.alive?X(p.alive):"—"}</td>
    <td><div class="rescell">${p.result==="WIN"?`<span class="res-w">${a("match.win")}</span>`:p.result==="LOSS"?`<span class="res-l">${a("match.loss")}</span>`:"—"}${r(p)}</div></td>
  </tr>`).join(""),o=Math.max(...t.players.map(p=>p.alive||0),t.dur||0),h=t.hasStats&&o?`<section><div class="sec-h"><h2>${a("match.life")}</h2></div><div class="panel life">${t.players.map(p=>`
    <div class="lrow"><span class="lname">${ot(p.place)}${p.race?G(p.race,24):""}<b>${B(p.tag)}</b></span>
      <span class="ltrack"><i style="width:${(p.alive||0)/o*100}%"></i></span><span class="num muted">${X(p.alive)}</span></div>`).join("")}</div></section>`:"";T.innerHTML=`<div class="wrap"><main class="page">
    <a href="#/matches" class="back">${a("match.back")}</a>
    <header class="mhead"><h1>${u(t.name||"#"+t.num)}</h1>${ft(t,!0)}</header>
    <div class="panel kv k5">
      <div><b class="sm">${re(t.start)}</b><span>${a("match.started")}</span></div>
      <div><b>${X(t.dur,t.durApprox)}</b><span>${a("match.duration")}</span></div>
      <div><b>${n||"—"}</b><span>${a("matches.lobby")}</span></div>
      <div><b class="sm">v${u(t.ver)}</b><span>${a("match.version")}</span></div>
      <div><b class="sm">${Ha(t.status)}</b><span>${a("match.status")}</span></div>
    </div>
    ${t.hasStats?"":`<p class="note">${a("match.noStats")}</p>`}
    <div class="panel tablewrap"><table class="mtable"><thead><tr>
      <th>${a("match.place")}</th><th>${a("match.player")}</th><th>${a("match.race")}</th><th>${a("match.bonus")}</th><th>${a("match.aura")}</th><th>${a("match.ult")}</th>
      <th class="n hide-sm">${a("match.alive")}</th><th>${a("match.result")} · MMR</th></tr></thead><tbody>${i}</tbody></table></div>
    ${h}
    <section><div class="sec-h"><h2>${a("match.timeline")}</h2>${t.tl?`<span class="pill ${t.tl.st==="complete"?"ok":"wait"}">${t.tl.st==="complete"?a("match.tlComplete"):a("match.tlTruncated")}</span>`:""}</div>
      <div class="panel" id="tl">${t.tl?"":`<div class="empty">${a("match.tlNone")}</div>`}</div></section>
  </main></div>`,t.tl&&Ls(t)};function Ls(e){let t=new Set(["INITIAL_RACE","REPICK_RACE","RACE_BAN","PICK_BONUS","PICK_AURA","PICK_ULTIMATE","USE_ULTIMATE","HERO_BUY","UP_FORT2","UP_FORT3","UP_BARRACK2","UP_BARRACK3","UP_BARRACK4"]),n={};e.players.forEach(h=>n[h.slot]=h.tag);let s="key",r=null,i=f("#tl");function o(){let h=e.tl.e.filter(p=>(s==="all"||t.has(p[1]))&&(r==null||p[0]===r));i.innerHTML=`<div class="tl-filter">
      <button data-mode="key" aria-pressed="${s==="key"}">${a("match.tlKey")}</button><button data-mode="all" aria-pressed="${s==="all"}">${a("match.tlAll")} · ${e.tl.e.length}</button>
      <span class="sp"></span>
      <button data-who="" aria-pressed="${r==null}">${a("match.tlAllPlayers")}</button>
      ${e.players.map(p=>`<button data-who="${p.slot}" aria-pressed="${r===p.slot}"><span class="dot s${p.slot%4}"></span>${B(p.tag)}</button>`).join("")}
    </div><div class="timeline">${h.map(p=>`<div class="tl-row">
      <span class="time">${X(p[3])==="—"?"0:00":X(p[3])}</span><span class="slot s${p[0]%4}" title="${u(n[p[0]]||"")}"></span>
      <span class="txt">${G(p[2],24)}<span>${u(N(p[2]))}</span><span class="kind">${u(a("ev."+p[1])==="ev."+p[1]?p[1]:a("ev."+p[1]))} · ${B(n[p[0]])}</span></span>
    </div>`).join("")}</div>`,i.querySelectorAll("[data-mode]").forEach(p=>p.onclick=()=>{s=p.dataset.mode,o()}),i.querySelectorAll("[data-who]").forEach(p=>p.onclick=()=>{r=p.dataset.who===""?null:+p.dataset.who,o()})}o()}function Cs(e){let t=e.reduce((s,r)=>s+r,0);if(!t)return'<div class="empty">—</div>';let n=Math.max(...e);return`<div class="pdist">${e.map((s,r)=>`<div class="pd"><span class="place p${r+1}">${r+1}</span><span class="track"><i class="q${r+1}" style="width:${s/n*100}%"></i></span><span class="num muted">${s} · ${j(F(s,t))}</span></div>`).join("")}</div>`}function Bs(e){return e.length?`<table><thead><tr><th>${a("stats.col.race")}</th><th class="n">${a("player.games")}</th><th class="n">${a("stats.col.wr")}</th><th class="n">${a("stats.col.place")}</th></tr></thead><tbody>
    ${e.map(t=>`<tr data-go="${A("race",t.c)}" tabindex="0"><td><span class="who">${G(t.c,24)}<b>${u(N(t.c))}</b></span></td><td class="n">${t.n}</td><td class="n">${j(t.wr)}</td><td class="n">${wa(t.place)}</td></tr>`).join("")}</tbody></table>`:'<div class="empty">—</div>'}function Es(e){return e.length?`<table><thead><tr><th>${a("player.opp")}</th><th class="n">${a("player.together")}</th><th class="n">${a("player.score")}</th></tr></thead><tbody>
    ${e.map(t=>`<tr data-go="${A("player",t.tag)}" tabindex="0"><td><span class="who"><b>${B(t.tag)}</b><span class="tag">${Pe(t.tag)}</span></span></td><td class="n">${t.n}</td>
      <td class="n"><span class="${t.up>t.down?"res-w":t.up<t.down?"res-l":"muted"}">${t.up}–${t.down}</span></td></tr>`).join("")}</tbody></table>`:'<div class="empty">—</div>'}function sn(e,t){let n=t&&t[0];if(n)return`<div class="ava">${G(n.c,96,N(n.c))}</div>`;let s=0;for(let r of String(e))s=(s*31+r.charCodeAt(0))%360;return`<div class="ava ini" style="--h:${s}"><span>${u(ya(String(e).split("#")[0]))}</span></div>`}let K={tab:"history",q:"",per:+(C.get("pper")||10),page:1};function rn(e,t,n,s){return`<div class="hp${z(t.tag,n)?" self":""}${t.slot===e.winner?" won":""}">
      <span class="hline"><i class="sq s${t.slot%4}" aria-hidden="true"></i><a href="${A("player",t.tag)}" class="hn" title="${u(t.tag)}">${t.slot===e.winner?'<span class="crown">♛</span>':""}${B(t.tag)}</a>${t.place&&e.hasStats?`<span class="pl muted small">${t.place}</span>`:""}${s&&e.status==="validated"?`<span class="dm-slot" data-s="${t.slot}"></span>`:""}</span>
      ${t.race?`<span class="hl">${G(t.race,24)}${t.bonus.map(r=>G(r,24)).join("")}${t.aura?`<i class="gap"></i>${G(t.aura,24)}`:""}${t.ult?G(t.ult,24):""}</span>${Qt(t)}`:""}</div>`}function Us(e,t){return`<div class="panel tablewrap"><table class="htable"><thead><tr><th>${a("matches.colNum")}</th><th class="hide-sm">${a("matches.colDate")}</th><th>${a("matches.colPlayers")}</th><th class="n">ELO</th><th class="n">${a("player.time")}</th><th class="rpcol"><span class="sr">${a("replay.col")}</span></th></tr></thead><tbody>
    ${e.map(n=>{let s=n.players.find(i=>z(i.tag,t)),r=Fe(n);return`<tr data-go="${A("match",n.id)}" tabindex="0" data-mid="${u(n.id)}">
      <td class="num">${u(qt(n))}<div class="muted small show-sm">${Qa(n.start)}</div>${n.status!=="validated"?`<div class="stmini ${n.status}">${u(a("status."+n.status))}</div>`:""}</td><td class="num nowrap hide-sm">${Qa(n.start)}</td>
      <td><div class="hgrid${n.hasStats?"":" slim"}">${n.players.slice().sort((i,o)=>i.slot-o.slot).map(i=>rn(n,i,t)).join("")}</div>${n.hasStats?"":`<div class="nostat muted small">${a("matches.noStatsLong")}</div>`}</td>
      <td class="n elo">${n.status==="validated"&&s?`<span class="dm-slot" data-s="${s.slot}">…</span>`:`<span class="muted small">${n.status==="pending"?"⏳":"—"}</span>`}</td>
      <td class="n"><div class="tcell"><span class="num">${X(n.dur,n.durApprox)}</span>${r?`<b class="lobby small">MMR ${r}</b>`:""}</div></td>
      <td class="rpcol">${ft(n)}</td></tr>`}).join("")}</tbody></table></div>`}ee.player=async function(e){T.innerHTML=`<div class="wrap"><main class="page">${W()}</main></div>`;let t,n;try{[t,n]=await Promise.all([ps(e),oe(!0)]),await ue().catch(()=>null)}catch{T.innerHTML=`<div class="wrap"><main class="page">${me()}</main></div>`;return}let s=hs(e,n);if(!t&&!s.mine.length){T.innerHTML=`<div class="wrap"><main class="page"><a href="#/ladder" class="back">${a("player.back")}</a><div class="panel empty">${a("player.notFound")}</div></main></div>`;return}let r=t?t.tag:s.realTag;t&&!t.region&&s.rows.length&&(t.region=s.rows[0].p.region);let i=ne()&&z(ne(),r);K.tag!==r&&(K.tag=r,K.page=1,K.q="",K.tab="history");let o=(m,w,$,d)=>`<div class="srow"><span class="si" aria-hidden="true">${m}</span><span>${w}</span><b class="num"${d?` id="${d}"`:""}>${$}</b></div>`;T.innerHTML=`<div class="wrap"><main class="page">
    <a href="#/ladder" class="back">${a("player.back")}</a>
    <div class="profile">
      <aside class="panel pside">
        <div class="pname">${lt(t&&t.rank)}<div><h1>${B(r,t&&t.cc)} ${we(r)} </h1><span class="muted small">${Pe(r)}${t?" · "+u(a("regions."+da(t.region))):""}</span></div></div>
        ${sn(r,s.raceList)}
        <div class="psec"><span class="lbl">${a("player.form")}</span>${s.form.length?ks(s.form.slice().reverse()):'<span class="muted">—</span>'}
          ${s.form.length?`<span class="formbar"><i style="width:${F(s.form.filter(m=>m.p.result==="WIN").length,s.form.length)}%"></i></span>`:""}</div>
        <div class="slist">
          ${o("⇅","MMR",t?t.mmr:"…","pmmr")}
          ${o("↶",a("player.prevMmr"),"…","pprev")}
          ${o("#",a("player.rank"),t?"#"+t.rank:"—")}
          ${o("▲",a("ladder.wins"),t?t.wins:s.rows.filter(m=>m.p.result==="WIN").length)}
          ${o("▼",a("ladder.losses"),t?t.losses:s.rows.filter(m=>m.p.result==="LOSS").length)}
          ${o("%",a("ladder.wr"),t?j(t.wr):s.form.length?j(F(s.rows.filter(m=>m.p.result==="WIN").length,s.rows.filter(m=>m.p.result).length)):"—")}
          ${o("Σ",a("ladder.games"),t?t.games:s.mine.length)}
          ${o("★",a("player.peakMmr"),"…","ppeak")}
        </div>
        ${La?`<div class="regline ${Qe(r)?"yes":"no"}">${Qe(r)?`${ut}<span><b>${a("reg.yes")}</b>${xt(r)?`<small>${a("reg.since",{d:xt(r)})}</small>`:""}</span>`:`${pt}<span><b>${a("reg.noShort")}</b><small>${a("reg.no")}</small></span>`}</div>`:""}
        ${i?`<button class="btn ghost2 wide" id="plogout" type="button">${a("cab.logout")}</button>`:""}
        ${t&&t.prov?`<span class="pill wait">${a("ladder.prov")}</span>`:""}
      </aside>
      <section class="pmain">
        ${i&&t?Ds(t,te||[],s):""}
        <div class="ptabs" role="tablist">${["history","stats","rivals","info"].map(m=>`<button type="button" role="tab" data-tab="${m}" aria-selected="${K.tab===m}">${a("player.tabs."+m)}</button>`).join("")}</div>
        <div id="ptab"></div>
      </section>
    </div>
  </main></div>`;let h=gs(r,n);h.then(m=>{if(!m.length){["#pprev","#ppeak","#pmmr"].forEach($=>{let d=f($);d&&d.textContent==="…"&&(d.textContent="—")});return}let w=m[m.length-1];!t&&f("#pmmr")&&(f("#pmmr").textContent=Math.round(w.after)),f("#pprev")&&(f("#pprev").innerHTML=`${Math.round(w.before)} ${ht([w.before,w.change])}`),f("#ppeak")&&(f("#ppeak").textContent=Math.round(Math.max(...m.map($=>$.after))))});function p(){let m=f("#ptab"),w=K.q.trim().toLowerCase(),$=ca(w),d=s.mine.filter(L=>!w||Ma(L,$)||L.players.some(q=>!z(q.tag,r)&&q.tag.toLowerCase().includes(w))||L.races.some(q=>N(q).toLowerCase().includes(w))),k=Math.max(1,Math.ceil(d.length/K.per));K.page>k&&(K.page=k);let y=d.slice((K.page-1)*K.per,K.page*K.per);m.innerHTML=`<div class="filters">
        <label class="sr" for="phq">${a("player.searchHist")}</label><input id="phq" type="search" placeholder="${a("player.searchHist")}" value="${u(K.q)}" autocomplete="off" spellcheck="false">
        <label class="small muted">${a("matches.per")} <select id="pper">${[10,25,50,100].map(L=>`<option${K.per===L?" selected":""}>${L}</option>`).join("")}</select></label>
      </div>
      ${d.length?Us(y,r):`<div class="panel empty">${a("matches.none")}</div>`}
      <nav class="pager pages" id="php"></nav>`;let R=f("#php");if(k>1){let L=K.page,q=[...new Set([1,k,L-1,L,L+1].filter(se=>se>=1&&se<=k))].sort((se,S)=>se-S),pe=`<button data-pg="${L-1}" ${L<=1?"disabled":""}>‹</button>`,Ya=0;q.forEach(se=>{se-Ya>1&&(pe+='<span class="muted">…</span>'),pe+=`<button data-pg="${se}"${se===L?' class="on" aria-current="page"':""}>${se}</button>`,Ya=se}),R.innerHTML=pe+`<button data-pg="${L+1}" ${L>=k?"disabled":""}>›</button>`,R.querySelectorAll("[data-pg]").forEach(se=>se.onclick=()=>{K.page=+se.dataset.pg,p()})}let V=f("#phq");V.oninput=()=>{K.q=V.value,K.page=1;let L=V.selectionStart;p();let q=f("#phq");q.focus(),q.setSelectionRange(L,L)},f("#pper").onchange=L=>{K.per=+L.target.value,C.set("pper",K.per),K.page=1,p()}}function b(){f("#ptab").innerHTML=`<div class="stack" style="gap:24px">
      <section><div class="sec-h"><h2 class="h3">${a("player.mmrChart")}</h2><span class="muted small" id="pmx"></span></div><div class="panel" id="pmc">${W()}</div></section>
      <div class="grid2">
        <section><div class="sec-h"><h2 class="h3">${a("player.places")}</h2></div><div class="panel">${Cs(s.places)}</div></section>
        <section><div class="sec-h"><h2 class="h3">${a("player.bonuses")}</h2></div><div class="panel">${s.bonusList.length?zt(s.bonusList.slice(0,6).map(m=>[m.c,m.n]),s.bonusList[0].n,m=>a("player.played",{n:m})):'<div class="empty">—</div>'}</div></section>
      </div>
      <section><div class="sec-h"><h2 class="h3">${a("player.races")}</h2></div><div class="panel tablewrap">${Bs(s.raceList)}</div></section>
    </div>`,h.then(m=>{let w=f("#pmc");if(w&&(w.innerHTML=Ss(m),m.length)){let $=m.filter(d=>Ie()-d.m.t<7*Sa).reduce((d,k)=>d+k.change,0);f("#pmx").innerHTML=`${a("player.week")} <span class="dm ${$>0?"up":$<0?"down":""}">${ha($)}</span>`}})}function v(){f("#ptab").innerHTML=`<div class="panel tablewrap">${Es(s.rivals.slice(0,40))}</div><p class="muted small">${a("player.scoreHint")}</p>`}function c(){let m=s.mine.map(q=>q.t).filter(Boolean),w=m.length?Math.min(...m):null,$=m.length?Math.max(...m):null,d=s.rows.reduce((q,pe)=>q+(pe.p.alive||pe.m.dur||0),0),k=Ne(s.placed.map(q=>q.p.aura)).slice(0,1)[0],y=Ne(s.placed.map(q=>q.p.ult)).slice(0,1)[0],R=s.placed.filter(q=>q.p.rerolls>0).length,V=new Set(s.mine.map(q=>(q.start||"").slice(0,10))).size,L=(q,pe)=>`<div class="srow"><span>${q}</span><b>${pe}</b></div>`;f("#ptab").innerHTML=`<div class="panel slist info">
      ${L("BattleTag",B(r,t&&t.cc)+Pe(r))}
      ${L(a("ladder.region"),t?u(a("regions."+da(t.region))):"—")}
      ${L(a("player.country"),t&&t.cc?`${As(t.cc)} <span class="small muted">${u(a("player.countryNote"))}</span>`:"—")}
      ${L(a("player.first"),w?re(new Date(w).toISOString()):"—")}
      ${L(a("player.last"),$?re(new Date($).toISOString()):"—")}
      ${L(a("player.daysActive"),V)}
      ${L(a("player.timePlayed"),d?be(d):"—")}
      ${L(a("player.avgAlive"),s.avgAlive?X(s.avgAlive):"—")}
      ${L(a("player.avgPlace"),wa(s.avgPlace))}
      ${L(a("player.favAura"),k?`<span class="who">${G(k[0],24)}${u(N(k[0]))}</span>`:"—")}
      ${L(a("player.favUlt"),y?`<span class="who">${G(y[0],24)}${u(N(y[0]))}</span>`:"—")}
      ${L(a("player.rerolled"),s.placed.length?`${R} / ${s.placed.length}`:"—")}
    </div>`}let l={history:p,stats:b,rivals:v,info:c};T.querySelectorAll("[data-tab]").forEach(m=>m.onclick=()=>{K.tab=m.dataset.tab,T.querySelectorAll("[data-tab]").forEach(w=>w.setAttribute("aria-selected",w===m)),l[K.tab]()}),l[K.tab]();let g=f("#plogout");g&&(g.onclick=Ns)};function Ds(e,t,n){let s=t.filter(b=>b.rank<e.rank).at(-1),r=t.find(b=>b.rank>e.rank),i=t.find(b=>b.rank>=10),o=Ie(),h=n.rows.filter(b=>o-b.m.t<Sa),p=s?Math.max(4,Math.min(100,(e.mmr-(r?r.mmr:e.mmr-50))/Math.max(1,s.mmr-(r?r.mmr:e.mmr-50))*100)):100;return`<div class="panel cab"><div class="cab-rank">
    <div class="big-rank"><b>#${e.rank}</b><span>${a("cab.of",{n:t.length})}</span></div>
    <div class="goal">
      <div class="goal-h"><span class="eyebrow">${a("cab.progress")}</span>${s?`<span>${a("cab.toNext",{n:s.mmr-e.mmr+1,r:s.rank})} · ${B(s.tag)}</span>`:`<span>${a("cab.top1")}</span>`}</div>
      <span class="track big"><i style="width:${p}%"></i></span>
      <div class="goal-f muted small">${i&&e.rank>10?a("cab.toTop10",{n:i.mmr-e.mmr+1}):e.rank<=10?a("cab.inTop10"):""}${r?` · ${a("cab.lead",{n:e.mmr-r.mmr,who:B(r.tag)})}`:""} · ${a("cab.today")}: ${h.length}</div>
    </div></div></div>`}async function Ns(){try{if(!(await le("/auth/logout",{method:"POST",credentials:"same-origin"})).ok)throw new Error("logout_failed")}catch{ie(a("common.error"));return}Z.user=null,xe(),Y()}ee.me=async function(){if(Z.user){location.replace("#/player/"+encodeURIComponent(Z.user.battletag));return}T.innerHTML=`<div class="wrap"><main class="page narrow">
    <header><span class="eyebrow">Battle.net</span><h1>${a("cab.setupT")}</h1><p>${a("cab.loginP")}</p></header>
    <div class="panel pad stack login">${ma(!0)||`<p class="note">${a("cab.noService")}</p>`}<p class="muted small">${a("cab.bnetWhy")}</p></div>
  </main></div>`},ee.races=async function(){let e=C.get("raceFaction")||"";T.innerHTML=`<div class="wrap"><main class="page">
    <header><h1>${a("races.title")}</h1><p>${a("races.sub")}</p></header>
    <div class="seg" id="rf"></div><div id="rg"></div></main></div>`;let t=null;oe(!0).then(s=>{t=Ta(s).R,Y.current==="races"&&n()}).catch(()=>{});function n(){f("#rf").innerHTML=[""].concat(bt).map(r=>`<button data-f="${r}" aria-pressed="${e===r}">${a(r?"factions."+r:"races.all")}</button>`).join(""),f("#rf").querySelectorAll("button").forEach(r=>r.onclick=()=>{e=r.dataset.f,C.set("raceFaction",e),n()});let s=(e?[e]:bt).map(r=>{let i=Object.entries(D.races).filter(([,o])=>o.f===r);return`<section style="margin-top:18px"><div class="sec-h"><h2>${a("factions."+r)}</h2></div><div class="races">${i.map(([o,h])=>{let p=t&&t[o];return`<a class="panel race" href="${A("race",o)}">${G(o,56)}<div><h3>${u(E==="ru"?h.ru:h.en)}</h3>
          <div class="sub"><span class="diff d-${u(h.diff)}">${u(E==="ru"&&D.diff_ru[h.diff]||h.diff)}</span>${E==="ru"?` · ${u(h.en)}`:""}</div>
          <div class="stat muted">${p?`<span>${p.picks} ${a("races.picks")}</span><span>${p.picks?j(p.wr)+" "+a("races.wr"):""}</span>`:"&nbsp;"}</div></div></a>`}).join("")}</div></section>`}).join("");f("#rg").innerHTML=s}n()},ee.race=async function(e){let t=D.races[e];if(!t){location.hash="#/races";return}let n=["Units","Buildings","Upgrades","Magic"].filter(s=>t.sec[s]&&t.sec[s].length);T.innerHTML=`<div class="wrap"><main class="page">
    <a href="#/races" class="back">${a("races.back")}</a>
    <header class="racehead">${G(e,64)}<div><h1>${u(E==="ru"?t.ru:t.en)}</h1>
      <div class="muted">${u(a("factions."+t.f))} · ${a("races.diff")}: <span class="diff d-${u(t.diff)}">${u(E==="ru"&&D.diff_ru[t.diff]||t.diff)}</span>
      ${t.by?" · "+u(a("races.by",{a:t.by})):""}${t.rw?", "+u(a("races.rw",{a:t.rw})):""}</div></div></header>
    <div class="panel kv" id="rk">${["picks","wr","place","alive"].map(s=>`<div><b>—</b><span>${a("races.k."+s)}</span></div>`).join("")}</div>
    <div class="panel"><p class="trait">${u(t.tr[E])}</p>
      <div class="cols">${n.map(s=>`<section><h3>${u((E==="ru"?{Units:"Юниты",Buildings:"Здания",Upgrades:"Улучшения",Magic:"Магия"}:{Units:"Units",Buildings:"Buildings",Upgrades:"Upgrades",Magic:"Magic"})[s])}</h3>
        <ul>${t.sec[s].map(r=>`<li>${u(ds(r))}</li>`).join("")}</ul></section>`).join("")}</div>
      <p class="muted" style="padding:0 18px 16px;margin:0;font-size:.9rem">${a("races.wiki")}: <a href="https://screborn.uk/" target="_blank" rel="noopener">${a("races.wikiLink")}</a></p>
    </div>
    <div class="grid2" id="rpop">${W()}</div>
    <section id="rmu"></section>
    <section><div class="sec-h"><h2>${a("races.recent")}</h2></div><div class="matches" id="rrec"></div></section>
  </main></div>`;try{let s=await oe(!0),r=Ta(s).R[e];f("#rk").innerHTML=`<div><b>${r.picks}</b><span>${a("races.k.picks")}</span></div><div><b>${r.picks?j(r.wr):"—"}</b><span>${a("races.k.wr")}</span></div>
      <div><b>${r.place?r.place.toFixed(2).replace(".",E==="ru"?",":"."):"—"}</b><span>${a("races.k.place")}</span></div><div><b>${r.alive?X(r.alive):"—"}</b><span>${a("races.k.alive")}</span></div>`;let i=s.filter(d=>d.hasStats).flatMap(d=>d.players.filter(k=>k.race===e).map(k=>({p:k,m:d}))),o=Ne(i.flatMap(d=>d.p.bonus)).slice(0,8),h=Ne(i.map(d=>d.p.aura)).slice(0,6),p=Ne(i.map(d=>d.p.ult)).slice(0,6),b=Ne(s.filter(d=>d.tl).flatMap(d=>{let k=d.players.find(y=>y.race===e);return k?d.tl.e.filter(y=>y[0]===k.slot&&y[1]==="HERO_BUY").map(y=>y[2]):[]})).slice(0,8),v=(d,k)=>`<section><div class="sec-h"><h2 style="font-size:1.3rem">${d}</h2></div><div class="panel">${k.length?zt(k,k[0][1]):'<div class="empty">—</div>'}</div></section>`;f("#rpop").innerHTML=`<div class="stack">${v(a("races.pop.bonus"),o)}${v(a("races.pop.hero"),b)}</div>
      <div class="stack" style="align-content:start">${v(a("races.pop.aura"),h)}${v(a("races.pop.ult"),p)}</div>`,r.picks<10&&f("#rpop").insertAdjacentHTML("afterend",`<p class="note">${a("races.fewData")}</p>`);let{W:c,N:l}=Gt(s),g=Object.keys(D.races).filter(d=>d!==e&&l[e+"|"+d]).map(d=>({c:d,n:l[e+"|"+d],w:c[e+"|"+d]||0})).map(d=>({...d,v:F(d.w,d.n)})),m=g.filter(d=>d.v>=50).sort((d,k)=>k.v-d.v||k.n-d.n).slice(0,5),w=g.filter(d=>d.v<50).sort((d,k)=>d.v-k.v||k.n-d.n).slice(0,5),$=d=>d.length?`<div class="bars">${d.map(k=>`<a class="bar" href="${A("race",k.c)}">${G(k.c,24)}<div class="name"><span>${u(N(k.c))}</span><span class="track"><i style="width:${k.v}%"></i></span></div><span class="v">${k.w}/${k.n}</span></a>`).join("")}</div>`:'<div class="empty">—</div>';f("#rmu").innerHTML=`<div class="sec-h"><h2>${a("races.vs")}</h2><span class="muted small">${a("races.vsHint")}</span></div>
      <div class="grid2"><div><h3 class="lbl" style="margin:0 0 8px">${a("races.vsGood")}</h3><div class="panel">${$(m)}</div></div><div><h3 class="lbl" style="margin:0 0 8px">${a("races.vsBad")}</h3><div class="panel">${$(w)}</div></div></div>
      <div class="panel pad" style="margin-top:14px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span class="lbl">${a("stats.col.places")}</span>${Kt(r.places)}<span class="muted small">${r.places.map((d,k)=>`${k+1}: ${d}`).join(" · ")}</span></div>`,f("#rrec").innerHTML=s.filter(d=>d.players.some(k=>k.race===e)).slice(0,6).map(dt).join("")||'<div class="panel empty">—</div>'}catch{f("#rpop").innerHTML=me()}},ee.guide=async function(){let e=["about","start","modes","gold","cmd","rating","credits"],t=E==="ru"?["Об игре","Как начать","Режимы","Золото и здания","Команды","Рейтинг","Авторы"]:["About","Getting started","Modes","Gold and buildings","Commands","Rating","Credits"];T.innerHTML=`<div class="wrap"><main class="page">
    <header><h1>${a("guide.title")}</h1><p>${a("guide.sub")}</p></header>
    <div class="guide"><nav aria-label="${a("guide.title")}">${e.map((n,s)=>`<a href="#g-${n}" data-jump="g-${n}">${t[s]}</a>`).join("")}</nav>
    <article class="prose">${window.GUIDE[E]}</article></div>
  </main></div>`,T.querySelectorAll("[data-jump]").forEach(n=>n.onclick=s=>{s.preventDefault();let r=document.getElementById(n.dataset.jump);r&&r.scrollIntoView({behavior:"smooth",block:"start"})})};let _={period:"all",ver:"",items:"bonus",min:2,sort:"picks",isort:"picks",allItems:!1};function on(e){let t=D.codes[e]&&D.codes[e].d;return t&&t.split(`
`).map(n=>n.trim()).find(n=>n&&!/:$/.test(n)&&!/^\+?\d+ level of/i.test(n))||""}ee.stats=async function(){T.innerHTML=`<div class="wrap"><main class="page">
    <header><h1>${a("stats.title")}</h1><p>${a("stats.sub")}</p></header>${ua()}
    <div class="filters seg" id="sper"></div>
    <div id="sb">${W()}</div></main></div>`;let e,t;try{[e,t]=await Promise.all([oe(!0),ue()])}catch{f("#sb").innerHTML=me();return}let n=Date.now(),s=[...new Set(e.map(o=>o.ver).filter(Boolean))].sort().reverse();function r(){f("#sper").innerHTML=["all","30","7","1"].map(o=>`<button type="button" data-p="${o}" aria-pressed="${_.period===o}">${a("stats.period."+o)}</button>`).join("")+`<span class="sp"></span><label class="sr" for="sver">${a("match.version")}</label><select id="sver"><option value="">${a("matches.allVer")}</option>${s.map(o=>`<option value="${u(o)}">${u(o)}</option>`).join("")}</select>`,f("#sver").value=_.ver,f("#sper").querySelectorAll("[data-p]").forEach(o=>o.onclick=()=>{_.period=o.dataset.p,r(),i()}),f("#sver").onchange=o=>{_.ver=o.target.value,i()}}function i(){let o=e.filter(S=>(_.period==="all"||n-S.t<+_.period*Sa)&&(!_.ver||S.ver===_.ver)),h=o.filter(S=>S.hasStats),p=h.map(S=>S.dur).filter(Boolean),b=p.length?p.reduce((S,U)=>S+U,0)/p.length:null,v=new Set(o.flatMap(S=>S.players.map(U=>U.tag))).size,{R:c,total:l}=Ta(o),g=h.flatMap(S=>S.players.filter(U=>U.race)),m=g.filter(S=>S.rerolls>0),w=g.filter(S=>!S.rerolls),$=S=>S.length?F(S.filter(U=>U.place===1).length,S.length):null,d=Ne(o.map(S=>(S.start||"").slice(0,10))).sort((S,U)=>S[0]<U[0]?-1:1),k=Array(24).fill(0);o.forEach(S=>{let U=new Date(S.t);isNaN(U)||k[U.getHours()]++});let y={};p.forEach(S=>{let U=Math.min(90,Math.floor(S/3e5)*5);y[U]=(y[U]||0)+1});let R=Object.keys(y).map(Number).sort((S,U)=>S-U),V=R.length?Array.from({length:(R[R.length-1]-R[0])/5+1},(S,U)=>[R[0]+U*5,y[R[0]+U*5]||0]):[],L=Ne(o.map(S=>S.status)),q=h.filter(S=>S.dur&&S.dur<5*6e4).length;f("#sb").innerHTML=`<div class="stack" style="gap:30px">
      <div class="panel kv k5"><div><b>${J(o.length)}</b><span>${a("stats.k.matches")}</span></div><div><b>${J(h.length)}</b><span>${a("stats.k.withStats")}</span></div>
        <div><b>${J(v)}</b><span>${a("stats.k.players")}</span></div><div><b>${be(b)}</b><span>${a("stats.k.avg")}</span></div>
        <div><b>${g.length?j(F(m.length,g.length)):"—"}</b><span>${a("stats.k.rerolls")}</span></div></div>
      ${h.length<100?`<p class="note">${a("stats.fewNote",{n:h.length})}</p>`:""}
      <section><div class="sec-h"><h2>${a("stats.raceTable")}</h2><span class="muted small">${a("stats.raceHint")}</span></div><div class="panel tablewrap" id="rt"></div></section>
      <section><div class="sec-h"><h2>${a("stats.matrix")}</h2><span class="muted small">${a("stats.matrixHint")}</span></div><div class="panel" id="mx"></div></section>
      <section><div class="sec-h"><h2>${a("stats.items")}</h2>
        <span class="seg" id="itabs">${["bonus","aura","ult"].map(S=>`<button type="button" data-i="${S}" aria-pressed="${_.items===S}">${a("stats.itab."+S)}</button>`).join("")}</span>
        <label class="small muted">${a("stats.minPicks")} <select id="imin">${[1,2,3,5,10].map(S=>`<option${_.min===S?" selected":""}>${S}</option>`).join("")}</select></label></div>
        <div class="panel tablewrap" id="it"></div></section>
      <div class="grid2">
        <section><div class="sec-h"><h2 class="h3">${a("stats.perDay")}</h2></div><div class="panel">${ct(d.map(([S,U])=>[re(S+"T12:00:00Z",!1),U]),a("stats.perDay"))}</div></section>
        <section><div class="sec-h"><h2 class="h3">${a("stats.hours")}</h2></div><div class="panel">${ct(k.map((S,U)=>[String(U),S]),a("stats.hours"))}</div><p class="muted small">${a("stats.hoursNote")}</p></section>
      </div>
      <div class="grid2">
        <section><div class="sec-h"><h2 class="h3">${a("stats.durHist")}</h2></div><div class="panel">${ct(V.map(([S,U])=>[String(S),U]),a("stats.durHist"))}</div><p class="muted small">${a("stats.durNote")}${q?" "+a("stats.shortNote",{n:q}):""}</p></section>
        <section><div class="sec-h"><h2 class="h3">${a("stats.rerollT")}</h2></div><div class="panel kv k2">
          <div><b>${j($(m))}</b><span>${a("stats.rerollYes",{n:m.length})}</span></div><div><b>${j($(w))}</b><span>${a("stats.rerollNo",{n:w.length})}</span></div></div>
          <div class="sec-h" style="margin-top:22px"><h2 class="h3">${a("stats.status")}</h2></div><div class="panel pad chips">${L.map(([S,U])=>`<span>${Ha(S)} <span class="num">${U}</span></span>`).join("")}</div></section>
      </div>
    </div>`;function pe(){let S=Object.entries(c).sort((ae,P)=>{let Q=ae[1],Re=P[1];return _.sort==="wr"?(Re.picks?Re.ci[0]:-1)-(Q.picks?Q.ci[0]:-1)||Re.picks-Q.picks:_.sort==="place"?(Q.place??9)-(Re.place??9):_.sort==="alive"?(Re.alive||0)-(Q.alive||0):Re.picks-Q.picks}),U=(ae,P,Q="")=>`<th class="n ${Q}"><button class="sortb" data-sort="${ae}" aria-pressed="${_.sort===ae}">${P}${_.sort===ae?" ↓":""}</button></th>`;f("#rt").innerHTML=`<table class="rtable"><thead><tr><th>${a("stats.col.race")}</th>${U("picks",a("stats.col.picks"))}<th class="n hide-sm">${a("stats.col.share")}</th>
        ${U("wr",a("stats.col.wr"))}${U("place",a("stats.col.place"))}<th class="hide-sm">${a("stats.col.places")}</th>${U("alive",a("stats.col.alive"),"hide-sm")}</tr></thead><tbody>
        ${S.map(([ae,P])=>`<tr data-go="${A("race",ae)}" tabindex="0"><td><span class="who">${G(ae,24)}<b>${u(N(ae))}</b></span></td>
          <td class="n">${P.picks}</td><td class="n hide-sm">${j(F(P.picks,l))}</td><td class="n">${Vt(P.wr,P.ci,P.picks)}</td>
          <td class="n">${wa(P.place)}</td><td class="hide-sm">${Kt(P.places)}</td><td class="n hide-sm num">${P.alive?X(P.alive):"—"}</td></tr>`).join("")}</tbody></table>`,f("#rt").querySelectorAll("[data-sort]").forEach(ae=>ae.onclick=P=>{P.stopPropagation(),_.sort=ae.dataset.sort,pe()})}function Ya(){let{W:S,N:U}=Gt(o),ae=Object.entries(c).filter(([,P])=>P.picks>0).sort((P,Q)=>Q[1].picks-P[1].picks).map(([P])=>P);if(ae.length<2){f("#mx").innerHTML='<div class="empty">—</div>';return}f("#mx").innerHTML=`<div class="mxwrap"><table class="mx"><thead><tr><th></th>${ae.map(P=>`<th title="${u(N(P))}">${G(P,24)}</th>`).join("")}</tr></thead><tbody>
        ${ae.map(P=>`<tr><th title="${u(N(P))}">${G(P,24)}</th>${ae.map(Q=>{if(P===Q)return'<td class="self"></td>';let Re=U[P+"|"+Q]||0,Tn=S[P+"|"+Q]||0;if(!Re)return'<td class="none"></td>';let Pn=Math.round(Tn/Re*100);return`<td style="--v:${Pn};--a:${Math.min(1,.35+Re/8)}" title="${u(a("stats.mxCell",{a:N(P),b:N(Q),w:Tn,n:Re}))}">${Pn}</td>`}).join("")}</tr>`).join("")}</tbody></table></div>
        <div class="mxlegend muted small"><span class="sw lo"></span>${a("stats.mxLo")}<span class="sw hi"></span>${a("stats.mxHi")}<span>${a("stats.mxN")}</span></div>`}function se(){let S=ms(o,_.items).filter(P=>P.picks>=_.min).sort((P,Q)=>_.isort==="wr"?Q.ci[0]-P.ci[0]||Q.picks-P.picks:_.isort==="place"?P.place-Q.place:Q.picks-P.picks),U=(P,Q)=>`<th class="n"><button class="sortb" data-isort="${P}" aria-pressed="${_.isort===P}">${Q}${_.isort===P?" ↓":""}</button></th>`;f("#it").innerHTML=S.length?`<table><thead><tr><th>${a("stats.itab."+_.items)}</th>${U("picks",a("stats.col.picks"))}${U("wr",a("stats.col.wr"))}${U("place",a("stats.col.place"))}</tr></thead><tbody>
        ${S.slice(0,_.allItems?400:25).map(P=>`<tr><td><span class="who">${G(P.c,24)}<b>${u(N(P.c))}</b></span>${on(P.c)?`<div class="muted small clamp">${u(on(P.c))}</div>`:""}</td>
          <td class="n">${P.picks}</td><td class="n">${Vt(P.wr,P.ci,P.picks)}</td><td class="n">${wa(P.place)}</td></tr>`).join("")}</tbody></table>${S.length>25&&!_.allItems?`<div class="pager"><button id="iall">${a("stats.showAll",{n:S.length})}</button></div>`:""}`:`<div class="empty">${a("stats.noItems")}</div>`;let ae=f("#iall");ae&&(ae.onclick=()=>{_.allItems=!0,se()}),f("#it").querySelectorAll("[data-isort]").forEach(P=>P.onclick=()=>{_.isort=P.dataset.isort,se()})}f("#itabs").querySelectorAll("[data-i]").forEach(S=>S.onclick=()=>{_.items=S.dataset.i,f("#itabs").querySelectorAll("[data-i]").forEach(U=>U.setAttribute("aria-pressed",U===S)),se()}),f("#imin").onchange=S=>{_.min=+S.target.value,se()},pe(),Ya(),se()}r(),i()};async function ln(e,t){let n=fa(e,t),s=dn.cache.get(n);if(s&&Date.now()-s.fetchedAt<6e4)return s;let i=await(await Je(`/season/standings?year=${e}&quarter=${t}`,{cache:"no-store"})).json();if(!Array.isArray(i.players))throw new Error("invalid_season_response");if(i.policy&&(i.policy.minGames!==3||i.policy.tzOffsetHours!==0))throw new Error("unsupported_season_policy");if(!Number.isFinite(i.policy?.start))throw new Error("invalid_season_policy");let o={players:i.players,matches:i.matches,at:i.computedAt,start:i.policy.start,server:!0,fetchedAt:Date.now()};return dn.cache.set(n,o),o}function kt(e){let t=new Date(e+Ue.TZ_OFFSET_HOURS*36e5);return{y:t.getUTCFullYear(),q:Math.floor(t.getUTCMonth()/3)+1}}function $t(e,t){let n=Ue.TZ_OFFSET_HOURS*36e5;return{from:Date.UTC(e,(t-1)*3,1)-n,to:Date.UTC(t===4?e+1:e,t===4?0:t*3,1)-n}}let fa=(e,t)=>`${e}-Q${t}`,dn={cache:new Map};function cn(e){let t=e.filter(r=>r.games>=Ue.MIN_GAMES).map(r=>({...r})),n=e.filter(r=>r.games<Ue.MIN_GAMES).map(r=>({...r,rank:null})),s=t.every(r=>Number.isInteger(r.rank));return t.sort((r,i)=>s?r.rank-i.rank:i.pts-r.pts),s||t.forEach((r,i)=>{r.rank=i&&r.pts===t[i-1].pts?t[i-1].rank:i+1}),n.sort((r,i)=>i.pts-r.pts||i.games-r.games),{q:t,nq:n}}function Ua(e){if(e<=0)return"0";let t=Math.floor(e/1e3),n=Math.floor(t/86400),s=Math.floor(t%86400/3600),r=Math.floor(t%3600/60),i=t%60;return a("season.left",{d:n,h:String(s).padStart(2,"0"),m:String(r).padStart(2,"0"),s:String(i).padStart(2,"0")})}let ge={data:null};async function un(){try{let e=await le("/season/prizes",{headers:{Accept:"application/json"},cache:"no-cache"});if(e.ok){let t=await e.json();ge.data=t.prizes||{},tt("season-prizes",t)}}catch{}}function yt(e,t,n){let s=ge.data||{},r=t?fa(t,n):null;return(r&&Object.hasOwn(s,r)?s[r]:s.default)?.[e-1]||{text:"",skin:"",note:""}}let wt=e=>e?{title:e,rarity:"",hero:""}:null,pn=(e,t,n)=>{let s=yt(e,t??O.y,n??O.q),r=wt(s.skin);return[s.text,r?r.title:""].filter(Boolean).join(" + ")||"—"},Fs=e=>{let t=yt(e,O.y,O.q),n=wt(t.skin);return t.text||(n?n.title:"—")};function mn(e,t,n){let s=yt(e,t,n),r=wt(s.skin);return`${s.text?`<b>${u(s.text)}</b>`:""}${r?`<span class="pskin ${r.rarity}">${G(r.hero,24)}<span>${u(r.title)}</span></span>`:""}${s.note?`<small class="muted">${u(s.note)}</small>`:""}${!s.text&&!r?"<b>—</b>":""}`}let O={y:null,q:null};async function Xe(e){if(!e||!e.isConnected)return;let t=(O.requestVersion||0)+1;O.requestVersion=t;let n=Ie(),s=kt(n);O.y==null&&(O.y=s.y,O.q=s.q);let{from:r,to:i}=$t(O.y,O.q),o=n<r?"future":n>=i?"past":"live",h=Math.max(0,Math.min(100,(n-r)/(i-r)*100)),p=y=>new Intl.DateTimeFormat(ye(),{day:"numeric",month:"long",timeZone:"UTC"}).format(new Date(y));if(e.innerHTML=`
    <div class="seasons">${[1,2,3,4].map(y=>{let R=$t(O.y,y),V=n<R.from?"future":n>=R.to?"past":"live";return`<button type="button" class="sbtn ${V}" data-q="${y}" aria-pressed="${O.q===y}"><b>${a("season.name",{q:y})}</b><span>${a("season.months."+y)}</span>${V==="live"?`<i class="livedot" title="${a("season.now")}"></i>`:""}</button>`}).join("")}
      <span class="syear"><button type="button" class="chipbtn" data-y="-1" aria-label="${O.y-1}">‹</button><b class="num">${O.y}</b><button type="button" class="chipbtn" data-y="1" aria-label="${O.y+1}" ${O.y>=s.y?"disabled":""}>›</button></span></div>
    <div class="panel shead">
      <div class="shead-t"><span class="eyebrow">${a(o==="live"?"season.now":o==="past"?"season.finished":"season.notYet")}</span>
        <h2>${a("season.name",{q:O.q})} · ${O.y}</h2><span class="muted">${p(r)} — ${p(i-1)}</span></div>
      ${o==="live"?`<div class="sprog"><span class="track big"><i style="width:${h}%"></i></span><div class="sprog-f"><b class="num">${Math.floor(h)}%</b><span id="scd" class="num">${Ua(i-n)}</span></div></div>`:""}
      <div class="prizes">${[1,2,3].map(y=>`<div class="prize p${y}"><span class="medal m${y}">${y}</span><div class="pbody"><span class="lbl">${a("season.place",{n:y})}</span>${mn(y,O.y,O.q)}</div></div>`).join("")}</div>
      <p class="muted small srule"></p>
    </div>
    <div id="sbody">${o==="future"?`<div class="panel empty">${a("season.futureNote",{d:p(r)})}</div>`:W()}</div>`,e.querySelectorAll("[data-q]").forEach(y=>y.onclick=()=>{O.q=+y.dataset.q,O.allNq=!1,Xe(e)}),e.querySelectorAll("[data-y]").forEach(y=>y.onclick=()=>{O.y+=+y.dataset.y,Xe(e)}),clearInterval(O.timer),o==="live"&&(O.timer=setInterval(()=>{let y=f("#scd");if(!y||Y.current!=="ladder")return clearInterval(O.timer);y.textContent=Ua(i-Ie())},1e3)),o==="future")return;let b;try{b=await ln(O.y,O.q)}catch{e.isConnected&&O.requestVersion===t&&(e.querySelector("#sbody").innerHTML=me());return}if(!e.isConnected||O.requestVersion!==t)return;let v=e.querySelector("#sbody");if(!v)return;let c=b.start;e.querySelector(".srule").textContent=a("season.rule",{s:c,n:Ue.MIN_GAMES});let{q:l,nq:g}=cn(b.players),m=l.filter(y=>mt(y.tag)),w=g.filter(y=>mt(y.tag));if(!l.length&&!g.length){v.innerHTML=`<div class="panel empty">${a("season.noGames")}</div>`;return}let $=o==="past"&&m.length?`<div class="podium">${[2,1,3].map(y=>m[y-1]?`<a class="pod p${y}" href="${A("player",m[y-1].tag)}"><span class="medal m${y}">${y}</span><b>${B(m[y-1].tag)}</b><span class="num">${Math.round(m[y-1].pts)}</span><span class="small muted">${u(pn(y))}</span></a>`:"").join("")}</div>`:"",d=(y,R)=>`<tr data-go="${A("player",y.tag)}" tabindex="0" class="${y.rank&&y.rank<=3?"prizezone":""}${y.rank?"":" unq"}${ne()&&z(ne(),y.tag)?" mine":""}">
    <td class="rank r${y.rank||0}">${y.rank||"—"}</td>
    <td><span class="who"><b>${B(y.tag)}</b>${we(y.tag)}<span class="tag">${Pe(y.tag)}</span>${y.rank&&y.rank<=3?`<span class="pill prize-pill" title="${u(pn(y.rank))}">${u(Fs(y.rank))}</span>`:""}</span>
      ${y.rank?"":`<div class="muted small">${a("season.needMore",{n:Ue.MIN_GAMES-y.games})}</div>`}</td>
    <td class="hide-sm">${gt(y.tag)}</td>
    <td class="n mmr">${Math.round(y.pts)}</td>
    <td class="n"><span class="dm ${y.pts>c?"up":y.pts<c?"down":""}">${ha(y.pts-c)}</span></td>
    <td class="n hide-sm">${y.games}</td>
    <td class="n wl"><span class="w">${y.wins}</span><span class="sep">–</span><span class="l">${y.losses}</span></td>
    <td class="n">${j(F(y.wins,y.games))}</td></tr>`;v.innerHTML=`${$}${Yt(l.concat(g))}<div class="panel tablewrap"><table class="stable"><thead><tr><th>#</th><th>${a("ladder.player")}</th><th class="hide-sm">${a("ladder.fav")}</th><th class="n">${a("season.pts")}</th><th class="n" title="${u(a("season.gainHint",{s:c}))}">${a("season.gain")}</th><th class="n hide-sm">${a("ladder.games")}</th><th class="n">${a("ladder.wl")}</th><th class="n">${a("ladder.wr")}</th></tr></thead>
    <tbody>${m.map(d).join("")}${w.length?`<tr class="sep-row"><td colspan="8">${a("season.unqualified",{n:Ue.MIN_GAMES})} · ${w.length}</td></tr>`+w.slice(0,O.allNq?w.length:15).map(d).join(""):""}</tbody></table>
    ${w.length>15&&!O.allNq?`<div class="pager"><button id="snq">${a("stats.showAll",{n:w.length})}</button></div>`:""}</div>
    <p class="muted small">${a("season.based",{n:b.matches})}</p>`,Jt(v,()=>Xe(e));let k=f("#snq");k&&(k.onclick=()=>{O.allNq=!0,Xe(e)})}let St={news:'<path d="M4 6h12v12H6a2 2 0 0 1-2-2zM16 9h4v7a2 2 0 0 1-2 2M7 9h6M7 12h6M7 15h4"/>',rules:'<path d="M7 4h10v16H7zM10 8h4M10 12h4M10 16h2"/>',talk:'<path d="M4 6h11v8H9l-3 3v-3H4zM15 10h5v7h-2v2l-3-2h-3v-3"/>',guide:'<path d="M5 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H5zM19 5h-4a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h4z"/>',balance:'<path d="M12 4v16M6 20h12M5 8h14M5 8l-3 6h6zM19 8l-3 6h6z"/>',replay:'<path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4M10 9v6l5-3z"/>',report:'<path d="M6 21V4M6 4h11l-2 4 2 4H6"/>',bug:'<path d="M9 8a3 3 0 0 1 6 0M8 9h8v5a4 4 0 0 1-8 0zM12 9v9M4 12h4M16 12h4M5 7l3 2M19 7l-3 2M5 18l3-2M19 18l-3-2"/>',offtop:'<path d="M5 15a7 7 0 0 1 14 0zM4 15h16M9 15v4M15 15v4M12 4v4"/>'},Da=e=>`<span class="fico" aria-hidden="true"><svg viewBox="0 0 24 24">${St[e]||St.talk}</svg></span>`,fe=e=>la(new Date(e).toISOString()),At=e=>new Intl.DateTimeFormat(ye(),{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(e)),ea=e=>a("forum.err."+e)!=="forum.err."+e?a("forum.err."+e):a("forum.err.other");function Na(e){let t=[],n=u(e).replace(/\[code\]([\s\S]*?)\[\/code\]/gi,(r,i)=>(t.push(i.replace(/^\n+|\n+$/g,"")),`\0${t.length-1}\0`)),s=r=>/^https?:\/\/[^\s<>"']+$/i.test(r)?r:null;n=n.replace(/\[url=([^\]\s]{4,300})\]([\s\S]*?)\[\/url\]/gi,(r,i,o)=>s(i)?`<a href="${i}" target="_blank" rel="noopener nofollow ugc">${o}</a>`:r).replace(/\[url\](https?:\/\/[^\s[<]{4,300})\[\/url\]/gi,(r,i)=>`<a href="${i}" target="_blank" rel="noopener nofollow ugc">${i}</a>`).replace(/(^|[\s(>])(https?:\/\/[^\s<[\]]{4,300})/g,(r,i,o)=>`${i}<a href="${o.replace(/[.,!?)]+$/,"")}" target="_blank" rel="noopener nofollow ugc">${o.replace(/[.,!?)]+$/,"")}</a>${o.match(/[.,!?)]+$/)?o.match(/[.,!?)]+$/)[0]:""}`);for(let[r,i]of[["b","strong"],["i","em"],["u","u"],["s","s"]])n=n.replace(new RegExp(`\\[${r}\\]([\\s\\S]*?)\\[\\/${r}\\]`,"gi"),`<${i}>$1</${i}>`);for(let r=0;r<6;r++){let i=n;if(n=n.replace(/\[quote(?:=([^\]\n]{1,40}))?\]((?:(?!\[quote)[\s\S])*?)\[\/quote\]/gi,(o,h,p)=>`<blockquote class="fq">${h?`<cite>${h} ${a("forum.wrote")}</cite>`:""}${p.replace(/^\n+|\n+$/g,"")}</blockquote>`).replace(/\[spoiler(?:=([^\]\n]{1,60}))?\]((?:(?!\[spoiler)[\s\S])*?)\[\/spoiler\]/gi,(o,h,p)=>`<details class="fsp"><summary>${h||a("forum.spoiler")}</summary><div>${p.replace(/^\n+|\n+$/g,"")}</div></details>`),n===i)break}return n=n.replace(/(^|[\s(>])((?:(?:w3c|w3champions?|custom)(?:\s+game)?\s*:?\s*)?#\d{1,6})\b/gi,(r,i,o,h,p)=>{let b=ca(o),c=!(b?.src==="bot"&&/\b(?:w3c|w3champions?|custom)(?:\s+game)?\W*$/i.test(p.slice(0,h)+i))&&H.list&&H.list.find(l=>Ma(l,b));return c?`${i}<a href="${A("match",c.id)}" class="fgame">${o}</a>`:r}),n=n.replace(/\n/g,"<br>").replace(/(<\/(?:blockquote|details)>)(?:<br>){1,2}/g,"$1"),n.replace(/\u0000(\d+)\u0000/g,(r,i)=>`<pre class="fcode">${t[+i]}</pre>`)}async function he(e,t){let n=e.includes("?")?"&":"?",s=await le("/forum/"+e+(t?"":n+"lang="+E),t?{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(t)}:{headers:{Accept:"application/json"},cache:"no-cache"}),r=null;try{r=await s.json()}catch{}if(!s.ok||!r){let i=new Error(r&&r.error||(s.status===404&&!r?"no_service":"other"));throw i.status=s.status,i}return r}let ze=(...e)=>`<nav class="fcrumbs" aria-label="${a("forum.crumbs")}"><a href="#/forum">${a("nav.forum")}</a>${e.map(([t,n])=>`<span aria-hidden="true">›</span>${n?`<a href="${n}">${u(t)}</a>`:`<span>${u(t)}</span>`}`).join("")}</nav>`,aa=e=>`<a class="fwho" href="${A("player",e)}">${B(e)}</a>${we(e)}`;function ta(e,t,n){if(t<=1)return"";let s=[...new Set([1,t,e-2,e-1,e,e+1,e+2].filter(o=>o>=1&&o<=t))].sort((o,h)=>o-h),r="",i=0;return s.forEach(o=>{o-i>1&&(r+='<span class="muted">…</span>'),r+=o===e?`<span class="on" aria-current="page">${o}</span>`:`<a href="${n(o)}">${o}</a>`,i=o}),`<div class="pager fpager">${e>1?`<a href="${n(e-1)}" aria-label="${a("ladder.prev")}">‹</a>`:""}${r}${e<t?`<a href="${n(e+1)}" aria-label="${a("ladder.next")}">›</a>`:""}</div>`}function va(e){return e&&e.message==="no_service"?`<div class="panel empty">${a("forum.noService")}</div>`:e&&e.status===404?`<div class="panel empty">${a("forum.notFound")} <a href="#/forum">${a("forum.toIndex")}</a></div>`:me()}let Fa=()=>"";function Oa(e){return Z.available?`<div class="panel flogin"><p>${e||a("forum.loginToWrite")}</p>${ma()}</div>`:""}function Mt(e,t={}){let n=[["b","B",a("forum.tb.b")],["i","I",a("forum.tb.i")],["u","U",a("forum.tb.u")],["s","S",a("forum.tb.s")],["quote","❝",a("forum.tb.quote")],["spoiler","▸",a("forum.tb.spoiler")],["url","🔗",a("forum.tb.url")],["code","{ }",a("forum.tb.code")]];return`<div class="fed" data-ed="${e}">
    ${t.title!=null?`<label class="sr" for="${e}-t">${a("forum.title")}</label><input id="${e}-t" class="ftitle" maxlength="100" placeholder="${a("forum.titlePh")}" value="${u(t.title)}">`:""}
    <div class="fbar" role="toolbar" aria-label="${a("forum.format")}">${n.map(([s,r,i])=>`<button type="button" data-tag="${s}" title="${u(i)}" aria-label="${u(i)}" class="tb-${s}">${r}</button>`).join("")}
      <span class="sp"></span><button type="button" class="chipbtn" data-prev aria-pressed="false">${a("forum.preview")}</button></div>
    <label class="sr" for="${e}-x">${a("forum.text")}</label><textarea id="${e}-x" rows="${t.rows||7}" maxlength="8000" placeholder="${a("forum.textPh")}">${u(t.text||"")}</textarea>
    <div class="fpv post-body" hidden></div>
    <div class="fedf"><span class="muted small" data-cnt></span><span class="ferr" role="alert"></span>${t.cancel?`<button type="button" class="btn ghost2" data-cancel>${a("forum.cancel")}</button>`:""}<button type="button" class="btn primary" data-send>${t.submit||a("forum.send")}</button></div>
  </div>`}function Rt(e,t,n){let s=e.querySelector("textarea"),r=e.querySelector(".fpv"),i=e.querySelector("[data-cnt]"),o=e.querySelector(".ferr"),h=e.querySelector(".ftitle"),p=()=>{i.textContent=`${s.value.length} / 8000`};s.addEventListener("input",p),p(),e.querySelectorAll("[data-tag]").forEach(l=>l.onclick=()=>{let g=l.dataset.tag,m=s.selectionStart,w=s.selectionEnd,$=s.value.slice(m,w),d=`[${g}]`,k=`[/${g}]`,y=$;g==="url"&&(d=`[url=${$&&/^https?:\/\//.test($)?$:"https://"}]`,y=$&&!/^https?:\/\//.test($)?$:a("forum.linkText")),s.setRangeText(d+y+k,m,w,"select"),s.setSelectionRange(m+d.length,m+d.length+y.length),s.focus(),p()}),s.addEventListener("keydown",l=>{(l.ctrlKey||l.metaKey)&&l.key==="Enter"&&e.querySelector("[data-send]").click(),(l.ctrlKey||l.metaKey)&&/^[biu]$/i.test(l.key)&&(l.preventDefault(),e.querySelector(`[data-tag="${l.key.toLowerCase()}"]`).click())});let b=e.querySelector("[data-prev]");b.onclick=()=>{let l=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",l),r.hidden=!l,s.hidden=l,l&&(r.innerHTML=s.value.trim()?Na(s.value):`<span class="muted">${a("forum.empty")}</span>`)};let v=e.querySelector("[data-send]");v.onclick=async()=>{if(o.textContent="",h&&h.value.trim().length<3){o.textContent=ea("short_title"),h.focus();return}if(s.value.trim().length<2){o.textContent=ea("empty"),s.focus();return}v.disabled=!0;try{await t({title:h?h.value:void 0,text:s.value})}catch(l){o.textContent=ea(l.message)}finally{v.disabled=!1}};let c=e.querySelector("[data-cancel]");return c&&n&&(c.onclick=n),{ta:s,insert(l){let g=s.value&&!s.value.endsWith(`
`)?`
`:"";s.value+=g+l,s.focus(),s.setSelectionRange(s.value.length,s.value.length),p()}}}async function Os(){T.innerHTML=`<div class="wrap"><main class="page forum">
    <header class="fhead"><div><h1>${a("forum.title")}</h1><p>${a("forum.sub")}</p></div>
      <form class="fsearch" id="fsf" role="search"><label class="sr" for="fq">${a("forum.search")}</label><input id="fq" type="search" placeholder="${a("forum.search")}" autocomplete="off"><button class="btn ghost2" type="submit">${a("forum.find")}</button></form></header>
    ${Fa()}<div id="fbody">${W()}</div></main></div>`,f("#fsf").onsubmit=s=>{s.preventDefault();let r=f("#fq").value.trim();r&&(location.hash=A("forum","search",r))};let e;try{await ue().catch(()=>null),e=await he("index")}catch(s){f("#fbody").innerHTML=va(s);return}if(Y.current!=="forum")return;let t=s=>`<tr data-go="${A("forum","s",s.id)}" tabindex="0">
      <td class="fic">${Da(s.icon)}</td>
      <td><a class="fsec" href="${A("forum","s",s.id)}">${u(s.title)}</a>${s.ro?` <span class="pill">${a("forum.ro")}</span>`:""}<div class="muted small">${u(s.desc)}</div>
        <div class="muted small show-sm">${a("forum.nTopics",{n:s.topics})} · ${a("forum.nPosts",{n:s.posts})}</div></td>
      <td class="n hide-sm"><b class="num">${s.topics}</b><div class="muted small">${a("forum.topics")}</div></td>
      <td class="n hide-sm"><b class="num">${s.posts}</b><div class="muted small">${a("forum.posts")}</div></td>
      <td class="flast hide-sm">${s.last?`<a href="${A("forum","t",s.last.topic,"p"+s.last.post)}" class="ell">${u(s.last.title)}</a><div class="muted small">${aa(s.last.bt)} · ${fe(s.last.at)}</div>`:`<span class="muted small">${a("forum.noTopics")}</span>`}</td></tr>`,n=e.online||{users:[],guests:0};f("#fbody").innerHTML=`${e.cats.map(s=>`<section class="panel fcat"><h2 class="fcat-h">${u(s.title)}</h2><div class="tablewrap"><table class="ftable">${s.sections.map(t).join("")}</table></div></section>`).join("")}
    <div class="grid2 fside">
      <section class="panel fbox"><h2>${a("forum.latest")}</h2>${e.latest.length?`<ol class="flatest">${e.latest.map(s=>`<li><a href="${A("forum","t",s.topic,"p"+s.post)}" class="ell">${s.first?"":`<span class="muted">${a("forum.re")}</span> `}${u(s.title)}</a><span class="muted small">${aa(s.bt)} · ${fe(s.at)}</span></li>`).join("")}</ol>`:`<p class="muted">${a("forum.noPosts")}</p>`}</section>
      <section class="panel fbox"><h2>${a("forum.stats")}</h2>
        <div class="fstats"><div><b class="num">${e.stats.topics}</b><span>${a("forum.topics")}</span></div><div><b class="num">${e.stats.posts}</b><span>${a("forum.posts")}</span></div><div><b class="num">${e.stats.members}</b><span>${a("forum.members")}</span></div></div>
        <h3>${a("forum.onlineNow")}</h3><p class="fonline">${n.users.length?n.users.map(aa).join(", "):`<span class="muted">${a("forum.nobody")}</span>`}${n.guests?` <span class="muted">${a("forum.andGuests",{n:n.guests})}</span>`:""}</p>
        ${e.me?"":Oa()}</section>
    </div>`}async function qs(e,t){T.innerHTML=`<div class="wrap"><main class="page forum">${W()}</main></div>`;let n;try{await ue().catch(()=>null),n=await he(`section?id=${encodeURIComponent(e)}&page=${t}`)}catch(o){f("main").innerHTML=ze()+va(o);return}if(Y.current!=="forum")return;let s=n.me&&(!n.section.ro||n.me.admin),r=o=>A("forum","s",e,o),i=o=>{let h=Math.ceil((o.replies+1)/20);return`<tr data-go="${A("forum","t",o.id)}" tabindex="0" class="${o.pinned?"fpin":""}">
      <td class="fic">${o.pinned?'<span class="fst pin" title="'+a("forum.pinned")+'">📌</span>':o.locked?'<span class="fst lock" title="'+a("forum.locked")+'">🔒</span>':'<span class="fst"></span>'}</td>
      <td><a class="ftopic" href="${A("forum","t",o.id)}">${u(o.title)}</a>${o.locked&&o.pinned?' <span class="fst lock" title="'+a("forum.locked")+'">🔒</span>':""}
        <div class="muted small">${aa(o.bt)} · ${fe(o.at)}${h>1?` · ${a("forum.pages")}: ${Array.from({length:Math.min(h,4)},(p,b)=>`<a href="${A("forum","t",o.id,b+1)}">${b+1}</a>`).join(" ")}${h>4?` … <a href="${A("forum","t",o.id,h)}">${h}</a>`:""}`:""}</div></td>
      <td class="n"><b class="num">${o.replies}</b><div class="muted small hide-sm">${a("forum.replies")}</div></td>
      <td class="flast hide-sm">${o.last?`<span class="small">${aa(o.last.bt)}</span><div class="muted small"><a href="${A("forum","t",o.id,"p"+o.last.id)}">${fe(o.last.at)}</a></div>`:""}</td></tr>`};f("main").innerHTML=`${ze([n.section.title])}
    <header class="fhead"><div class="fsech">${Da(n.section.icon)}<div><h1>${u(n.section.title)}</h1><p>${u(n.section.desc)}</p></div></div>
      ${s?`<a class="btn primary" href="${A("forum","new",e)}">+ ${a("forum.newTopic")}</a>`:""}</header>
    ${Fa()}
    ${!n.me&&!n.section.ro?Oa(a("forum.loginToTopic")):""}
    ${n.section.ro&&!(n.me&&n.me.admin)?`<p class="muted small">${a("forum.roNote")}</p>`:""}
    <div class="panel tablewrap">${n.topics.length?`<table class="ftable ftopics"><thead><tr><th></th><th>${a("forum.topic")}</th><th class="n">${a("forum.replies")}</th><th class="hide-sm">${a("forum.lastPost")}</th></tr></thead><tbody>${n.topics.map(i).join("")}</tbody></table>`:`<div class="empty">${a("forum.noTopicsYet")}</div>`}</div>
    ${ta(n.page,n.pages,r)}`}async function Tt(e,t){T.innerHTML=`<div class="wrap"><main class="page forum">${W()}</main></div>`;let n=/^p\d+$/.test(t||"")?+t.slice(1):0,s=n?1:+t||1,r;try{[r]=await Promise.all([he(`topic?id=${e}&page=${s}${n?"&post="+n:""}`),ue().catch(()=>null),oe(!0).then(Ba).catch(()=>null)])}catch(d){f("main").innerHTML=ze()+va(d);return}if(Y.current!=="forum")return;document.title=`${r.topic.title} — ${a("nav.forum")} — W3 Ladder`;let i=r.topic,o=r.me,h=o&&o.admin,p=d=>o&&z(o.battletag,d),b=d=>Date.now()-d<(r.editMinutes||1440)*6e4,v=(d,k)=>{let y=te&&te.find(L=>z(L.tag,d)),R=Be&&Be.get(d.toLowerCase()),V=R?Object.entries(R).sort((L,q)=>q[1].n-L[1].n)[0]:null;return`<aside class="fauth">${sn(d,V?[{c:V[0]}]:null)}
      <div class="fauth-n">${aa(d)}</div>
      ${k&&(k.role||k.admin)?sa(k.role||"moderator"):""}
      <dl>${y?`<div><dt>MMR</dt><dd class="num">${y.mmr}</dd></div><div><dt>${a("ladder.rank")}</dt><dd class="num">#${y.rank}</dd></div>`:""}
        <div><dt>${a("forum.posts")}</dt><dd class="num">${k?k.posts:"—"}</dd></div>
        ${k&&k.since?`<div><dt>${a("forum.since")}</dt><dd>${re(new Date(k.since).toISOString(),!1)}</dd></div>`:""}</dl></aside>`},c=d=>`<article class="panel fpost${d.id===n?" fhl":""}" id="fp-${d.id}" data-pid="${d.id}">
      ${v(d.bt,r.authors[d.bt.toLowerCase()])}
      <div class="fmain"><header class="fph"><span class="muted small" title="${u(At(d.at))}">${fe(d.at)}</span>${d.edited?`<span class="muted small">· ${a("forum.edited")}</span>`:""}<a class="fpn muted small" href="${A("forum","t",i.id,"p"+d.id)}">#${d.n}</a></header>
        <div class="post-body">${Na(d.text)}</div>
        ${(()=>{let k=[o&&(!i.locked||h)?`<button type="button" class="linkbtn" data-q="${d.id}">${a("forum.quote")}</button>`:"",o&&(h||p(d.bt)&&b(d.at))?`<button type="button" class="linkbtn" data-e="${d.id}">${a("forum.edit")}</button>`:"",o&&(h||p(d.bt)&&b(d.at)&&d.id!==i.first)?`<button type="button" class="linkbtn danger" data-d="${d.id}">${d.id===i.first?a("forum.delTopic"):a("forum.delete")}</button>`:""].join("");return k?`<footer class="fpf">${k}</footer>`:""})()}</div></article>`,l=d=>A("forum","t",i.id,d),g=h?(await he("index").catch(()=>({cats:[]}))).cats.flatMap(d=>d.sections):[];f("main").innerHTML=`${ze([r.section.title,A("forum","s",r.section.id)],[i.title])}
    <header class="fhead ftop"><h1>${i.pinned?'<span class="fst pin" title="'+a("forum.pinned")+'">📌</span> ':""}${i.locked?'<span class="fst lock" title="'+a("forum.locked")+'">🔒</span> ':""}${u(i.title)}</h1>
      <span class="muted small">${a("forum.nPosts",{n:r.total})}</span></header>
    ${Fa()}
    ${h?`<div class="fmod panel"><b class="small">${a("forum.modTools")}</b>
      <button type="button" class="chipbtn" data-m="${i.pinned?"unpin":"pin"}">${i.pinned?a("forum.unpin"):a("forum.pin")}</button>
      <button type="button" class="chipbtn" data-m="${i.locked?"unlock":"lock"}">${i.locked?a("forum.unlock"):a("forum.lock")}</button>
      <label class="small">${a("forum.moveTo")} <select id="fmv">${g.map(d=>`<option value="${d.id}"${d.id===i.sec?" selected":""}>${u(d.title)}</option>`).join("")}</select></label>
      <button type="button" class="chipbtn danger" data-m="delete">${a("forum.delTopic")}</button></div>`:""}
    ${ta(r.page,r.pages,l)}
    <div class="fposts">${r.posts.map(c).join("")}</div>
    ${ta(r.page,r.pages,l)}
    <section id="freply">${i.locked&&!h?`<div class="panel empty">🔒 ${a("forum.lockedNote")}</div>`:o?`<div class="panel"><h2 class="fr-h">${a("forum.reply")}</h2>${Mt("fr",{submit:a("forum.send")})}</div>`:Oa()}</section>`;let m=d=>{d?location.hash=A("forum","t",i.id,"p"+d):Tt(e,t)},w=f("#freply [data-ed]")?Rt(f("#freply [data-ed]"),async d=>{let k=await he("reply",{topic:i.id,text:d.text});location.hash===A("forum","t",i.id,"p"+k.post)?Tt(e,"p"+k.post):m(k.post)}):null;T.querySelectorAll("[data-q]").forEach(d=>d.onclick=()=>{let k=r.posts.find(V=>V.id===+d.dataset.q);if(!w)return;let y=String(window.getSelection?window.getSelection():"").trim(),R=y&&d.closest(".fpost").contains(window.getSelection().anchorNode)?y:k.text.replace(/\[quote(=[^\]]*)?\][\s\S]*?\[\/quote\]\s*/gi,"").trim().slice(0,600);w.insert(`[quote=${B(k.bt)}]${R}[/quote]
`),f("#freply").scrollIntoView({behavior:"smooth",block:"center"})}),T.querySelectorAll("[data-e]").forEach(d=>d.onclick=()=>{let k=r.posts.find(q=>q.id===+d.dataset.e),y=d.closest(".fmain"),R=y.querySelector(".post-body"),V=y.querySelector(".fpf");R.hidden=!0,V.hidden=!0;let L=document.createElement("div");L.innerHTML=Mt("fe"+k.id,{text:k.text,title:k.id===i.first?i.title:void 0,submit:a("forum.save"),cancel:!0,rows:8}),y.appendChild(L),Rt(L.firstElementChild,async q=>{await he("edit",{post:k.id,text:q.text,title:q.title}),m()},()=>{L.remove(),R.hidden=!1,V.hidden=!1})}),T.querySelectorAll("[data-d]").forEach(d=>d.onclick=async()=>{let k=+d.dataset.d,y=k===i.first;if(d.dataset.sure!=="1"){d.dataset.sure="1",d.textContent=a("forum.sure"),setTimeout(()=>{d.isConnected&&(d.dataset.sure="",d.textContent=a(y?"forum.delTopic":"forum.delete"))},4e3);return}try{(await he("delete",{post:k})).topicDeleted?location.hash=A("forum","s",i.sec):m()}catch(R){d.textContent=ea(R.message)}}),T.querySelectorAll("[data-m]").forEach(d=>d.onclick=async()=>{let k=d.dataset.m;if(k==="delete"&&d.dataset.sure!=="1"){d.dataset.sure="1",d.textContent=a("forum.sure");return}try{await he("mod",{topic:i.id,action:k}),k==="delete"?location.hash=A("forum","s",i.sec):m()}catch(y){d.textContent=ea(y.message)}});let $=f("#fmv");if($&&($.onchange=async()=>{try{await he("mod",{topic:i.id,action:"move",sec:$.value}),m()}catch{}}),n){let d=f("#fp-"+n);d&&setTimeout(()=>d.scrollIntoView({block:"start"}),30)}}async function Gs(e){T.innerHTML=`<div class="wrap"><main class="page forum">${W()}</main></div>`;let t;try{t=await he("index")}catch(h){f("main").innerHTML=ze()+va(h);return}let n=t.cats.flatMap(h=>h.sections),s=t.me&&t.me.admin,r=n.find(h=>h.id===e),i=n.filter(h=>!h.ro||s);f("main").innerHTML=`${ze(...r?[[r.title,A("forum","s",r.id)]]:[],[a("forum.newTopic")])}
    <header class="fhead"><h1>${a("forum.newTopic")}</h1></header>${Fa()}
    ${t.me?`<div class="panel fnew"><label class="small" for="fsec">${a("forum.section")}</label>
      <select id="fsec">${i.map(h=>`<option value="${h.id}"${h.id===e?" selected":""}>${u(h.title)}</option>`).join("")}</select>
      ${Mt("fn",{title:"",rows:12,submit:a("forum.create")})}
      <p class="muted small">${a("forum.hint")}</p></div>`:Oa(a("forum.loginToTopic"))}`;let o=f("main [data-ed]");o&&Rt(o,async h=>{let p=await he("new",{sec:f("#fsec").value,title:h.title,text:h.text});location.hash=A("forum","t",p.topic)})}async function js(e){T.innerHTML=`<div class="wrap"><main class="page forum">${ze([a("forum.search")])}
    <header class="fhead"><h1>${a("forum.searchT")}</h1><form class="fsearch" id="fsf" role="search"><label class="sr" for="fq">${a("forum.search")}</label><input id="fq" type="search" value="${u(e||"")}" autocomplete="off"><button class="btn ghost2" type="submit">${a("forum.find")}</button></form></header>
    <div id="fres">${W()}</div></main></div>`,f("#fsf").onsubmit=n=>{n.preventDefault();let s=f("#fq").value.trim();s&&(location.hash=A("forum","search",s))};let t;try{t=await he("search?q="+encodeURIComponent(e||""))}catch(n){f("#fres").innerHTML=va(n);return}f("#fres").innerHTML=t.results.length?`<p class="muted small">${a("forum.found",{n:t.results.length})}</p><div class="fresults">${t.results.map(n=>`<a class="panel fres" href="${A("forum","t",n.topic,"p"+n.post)}"><b>${u(n.title)}</b><span class="muted small">${u(n.secTitle)} · ${B(n.bt)} · ${fe(n.at)}</span><span class="small">${u(n.snip)}</span></a>`).join("")}</div>`:`<div class="panel empty">${a("forum.nothing")}</div>`}ee.forum=function(e,t,n){return e==="s"&&t?qs(t,+n||1):e==="t"&&t?Tt(+t,n):e==="new"?Gs(t):e==="search"?js(t):Os()};let Pt={owner:3,admin:2,moderator:1},qa=()=>!!(Z.user&&Pt[Z.user.role]),na=e=>a("adm.role."+e),sa=e=>e?`<span class="pill rp-${e}">${na(e)}</span>`:"",de={tab:"overview",users:{q:"",filter:"",sort:"seen",page:1},posts:{q:"",page:1},log:{q:"",page:1}};function ie(e){let t=document.getElementById("toast");t||(t=document.createElement("div"),t.id="toast",t.setAttribute("role","status"),document.body.appendChild(t)),t.textContent=e,t.className="show",clearTimeout(t._t),t._t=setTimeout(()=>t.className="",2600)}async function ce(e,t){t=Ft(e.split("?")[0],t);let n=await le("/admin/"+e,t?{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(t)}:{headers:{Accept:"application/json"},cache:"no-store"}),s=null;try{s=await n.json()}catch{}if(!n.ok||!s){let r=new Error(s&&s.error||(n.status===404&&!s?"no_service":"other"));throw r.status=n.status,r.data=s,r}return tt(e.split("?")[0],s),s}let ke=e=>{if(Aa(e))return Aa(e);let t="adm.err."+(e&&e.message);return a(t)!==t?a(t):a("adm.err.other")},hn=["overview","tours","season","streams","staff","users","forum","chat","log"];ee.admin=async function(e,t){if(hn.includes(e)&&(de.tab=e),de.sub=t||"",!Z.user){T.innerHTML=`<div class="wrap"><main class="page narrow"><header><h1>${a("adm.title")}</h1><p>${a("adm.needLogin")}</p></header>${ma(!0)}</main></div>`;return}if(!qa()){T.innerHTML=`<div class="wrap"><main class="page narrow"><header><h1>${a("adm.title")}</h1><p>${a("adm.noAccess")}</p></header></main></div>`;return}T.innerHTML=`<div class="wrap"><main class="page admin">
    <header class="adhead"><div><span class="eyebrow">${a("adm.eyebrow")}</span><h1>${a("adm.title")}</h1></div>
      <span class="adme">${`${B(ne())} ${sa(Z.user.role)}`}</span></header>

    <nav class="adtabs" role="tablist">${hn.map(n=>`<a role="tab" href="#/admin/${n}" aria-selected="${de.tab===n}" data-at="${n}">${gn(n)}<span>${a("adm.tabs."+n)}</span></a>`).join("")}</nav>
    <div id="adbody">${W()}</div></main></div>`,document.title=`${a("adm.title")} — W3 Ladder`;try{await{overview:_s,tours:xs,season:Ys,streams:Sr,staff:fn,users:Ve,forum:Vs,chat:vn,log:Ht}[de.tab](f("#adbody"))}catch(n){let s=f("#adbody");s&&(s.innerHTML=n.message==="no_service"?`<div class="panel empty">${a("adm.noService")}</div>`:n.status===403?`<div class="panel empty">${a("adm.noAccess")}</div>`:me())}};function gn(e){return`<svg viewBox="0 0 24 24" aria-hidden="true">${{overview:'<path d="M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-4H4zM14 4v4h6V4z"/>',staff:'<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',forum:'<path d="M4 5h12v9H8l-4 3zM20 9v10l-3-2h-7"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>',log:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/>',season:'<circle cx="12" cy="9" r="5"/><path d="M9 13.5 7.5 21l4.5-2.5 4.5 2.5-1.5-7.5"/>',streams:'<path d="M4 4h16v11h-5l-3 3-3-3H4z"/><path d="M10 8v4M14 8v4"/>',tours:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1.5A3.5 3.5 0 0 0 8 11M16 6h3v1.5A3.5 3.5 0 0 1 16 11M12 13v4M8.5 20h7"/>'}[e]}</svg>`}let Ga=e=>e?`<span title="${u(At(e))}">${fe(e)}</span>`:'<span class="muted">—</span>',He=e=>e?`<a href="${A("player",e)}" class="fwho">${B(e)}</a><span class="muted small">${u(Pe(e))}</span>`:'<span class="muted">—</span>';function Ws(e){let t="adm.act."+e.action.replace(".","_"),n=a(t)!==t?a(t):e.action;return`<tr><td class="nowrap small">${Ga(e.at)}</td><td>${He(e.by)}</td><td><b class="adact a-${u(e.action.split(".")[0])}">${u(n)}</b></td><td>${e.target?He(e.target):""}</td><td class="small muted adwrap">${u(e.details||"")}</td></tr>`}let Is=e=>e.length?`<div class="tablewrap"><table class="adt"><thead><tr><th>${a("adm.when")}</th><th>${a("adm.who")}</th><th>${a("adm.action")}</th><th>${a("adm.target")}</th><th>${a("adm.details")}</th></tr></thead><tbody>${e.map(Ws).join("")}</tbody></table></div>`:`<div class="empty">${a("adm.logEmpty")}</div>`,ja={p:null};async function _s(e){let t=await ce("overview");ja.p=t.perms;let n=(s,r,i,o,h)=>`<a class="panel adstat" href="#/admin/${h}"><span class="adsi">${gn(s)}</span><b class="num">${r}</b><span>${i}</span>${o?`<small class="muted">${o}</small>`:""}</a>`;e.innerHTML=`<div class="adstats">
      ${n("users",t.users.total,a("adm.ov.users"),a("adm.ov.usersSub",{a:t.users.today,b:t.users.newToday}),"users")}
      ${n("overview",t.online.users.length+t.online.guests,a("adm.ov.online"),a("adm.ov.onlineSub",{a:t.online.users.length,b:t.online.guests}),"users")}
      ${n("forum",t.forum.topics,a("adm.ov.topics"),a("adm.ov.posts",{n:t.forum.posts}),"forum")}
      ${n("chat",t.chat.today,a("adm.ov.chat"),"","chat")}
      ${n("staff",t.staff.length,a("adm.ov.staff"),"","staff")}
      ${n("log",t.mutes,a("adm.ov.mutes"),"","users")}
    </div>
    <div class="grid2">
      <section class="panel adbox"><div class="sec-h"><h2>${a("adm.tabs.staff")}</h2><a href="#/admin/staff">${a("adm.manage")} →</a></div>
        <ul class="adteam">${t.staff.map(s=>`<li>${He(s.bt)}${sa(s.role)}<span class="muted small">${s.seen?fe(s.seen):""}</span></li>`).join("")}</ul></section>
      <section class="panel adbox"><div class="sec-h"><h2>${a("adm.lastActions")}</h2><a href="#/admin/log">${a("adm.tabs.log")} →</a></div>
        ${t.log.length?`<ul class="adfeed">${t.log.map(s=>{let r="adm.act."+s.action.replace(".","_");return`<li><span>${He(s.by)} <b class="adact a-${u(s.action.split(".")[0])}">${u(a(r)!==r?a(r):s.action)}</b> ${s.target?He(s.target):""}</span><span class="muted small">${fe(s.at)}${s.details?" · "+u(s.details):""}</span></li>`}).join("")}</ul>`:`<p class="muted">${a("adm.logEmpty")}</p>`}</section>
    </div>`}async function fn(e){let t=await ce("staff"),n=ja.p=t.perms,s=ne(),r=h=>!h.fixed&&!z(h.bt,s)&&(h.role==="admin"?n.grantAdmin:n.grantMod);e.innerHTML=`<div class="adroles">${["owner","admin","moderator"].map(h=>`<div class="panel adrole r-${h}">${sa(h)}<p class="small">${a("adm.roleDesc."+h)}</p></div>`).join("")}</div>
    ${n.grantMod?`<form class="panel adadd" id="adadd"><h2>${a("adm.addTitle")}</h2>
      <div class="adrow"><label class="sr" for="adbt">BattleTag</label><input id="adbt" list="adregs" placeholder="${a("adm.btPh")}" autocomplete="off" required>
        <datalist id="adregs">${[...Ze.values()].map(h=>`<option value="${u(h.bt)}">`).join("")}</datalist>
        <label class="sr" for="adrole">${a("adm.roleCol")}</label><select id="adrole"><option value="moderator">${na("moderator")}</option>${n.grantAdmin?`<option value="admin">${na("admin")}</option>`:""}</select>
        <button class="btn primary" type="submit">${a("adm.grant")}</button></div>
      <p class="muted small">${a("adm.addHint")}</p><p class="aderr" role="alert"></p></form>`:""}
    <section class="panel"><div class="tablewrap"><table class="adt"><thead><tr><th>${a("adm.player")}</th><th>${a("adm.roleCol")}</th><th class="hide-sm">${a("adm.grantedBy")}</th><th class="hide-sm">${a("adm.seen")}</th><th></th></tr></thead><tbody>
      ${t.staff.map(h=>`<tr><td>${He(h.bt)}${h.registered?"":` <span class="pill">${a("adm.notRegistered")}</span>`}</td><td>${sa(h.role)}${h.fixed?`<div class="muted small">${a("adm.fixed")}</div>`:""}</td>
        <td class="hide-sm small">${h.by?`${He(h.by)} · ${fe(h.at)}`:'<span class="muted">—</span>'}</td><td class="hide-sm small">${Ga(h.seen)}</td>
        <td class="adacts">${r(h)?`${n.grantAdmin?`<select data-rch="${u(h.bt)}" aria-label="${a("adm.roleCol")}"><option value="moderator"${h.role==="moderator"?" selected":""}>${na("moderator")}</option><option value="admin"${h.role==="admin"?" selected":""}>${na("admin")}</option></select>`:""}<button type="button" class="chipbtn danger" data-rm="${u(h.bt)}">${a("adm.remove")}</button>`:""}</td></tr>`).join("")}
    </tbody></table></div></section>`;let i=async(h,p,b)=>{try{await ce("role",{battletag:h,role:p}),ie(p?a("adm.done.role",{n:Te(h),r:na(p)}):a("adm.done.removed",{n:Te(h)})),fn(e)}catch(v){b?b.textContent=ke(v):ie(ke(v))}},o=f("#adadd");o&&(o.onsubmit=h=>{h.preventDefault();let p=f("#adbt").value.trim(),b=o.querySelector(".aderr");if(b.textContent="",!/^[^\s#]{2,24}#\d{3,7}$/u.test(p)){b.textContent=a("adm.err.bad_battletag");return}i(p,f("#adrole").value,b)}),e.querySelectorAll("[data-rch]").forEach(h=>h.onchange=()=>i(h.dataset.rch,h.value)),e.querySelectorAll("[data-rm]").forEach(h=>h.onclick=()=>{if(h.dataset.sure!=="1"){h.dataset.sure="1",h.textContent=a("adm.sure");return}i(h.dataset.rm,null)})}let zs=[[15,"15m"],[60,"1h"],[1440,"1d"],[10080,"7d"],[43200,"30d"],[-1,"forever"]];async function Ve(e){let t=de.users,n=`users?q=${encodeURIComponent(t.q)}&filter=${t.filter}&sort=${t.sort}&page=${t.page}`,s=await ce(n),r=ja.p=s.perms,i=ne(),o=Pt[r.role]||0,h=b=>b.mute?`<span class="pill ${b.mute.forever?"st-ban":"st-mute"}">${b.mute.forever?a("adm.banned"):a("adm.mutedUntil",{d:At(b.mute.until)})}</span>${b.mute.reason?`<div class="small muted">${u(b.mute.reason)}</div>`:""}${b.mute.by?`<div class="small muted">${a("adm.by")} ${B(b.mute.by)}</div>`:""}`:'<span class="muted small">—</span>';e.innerHTML=`<div class="filters adfilters">
      <label class="sr" for="auq">${a("adm.search")}</label><input id="auq" type="search" placeholder="${a("adm.search")}" value="${u(t.q)}" autocomplete="off">
      <span class="seg">${[["","all"],["online","online"],["staff","staff"],["muted","muted"]].map(([b,v])=>`<button type="button" class="chipbtn" data-uf="${b}" aria-pressed="${t.filter===b}">${a("adm.uf."+v)}</button>`).join("")}</span>
      <label class="sr" for="aus">${a("adm.sort")}</label><select id="aus">${["seen","since","posts","name"].map(b=>`<option value="${b}"${t.sort===b?" selected":""}>${a("adm.us."+b)}</option>`).join("")}</select>
      <span class="muted small">${a("adm.total",{n:s.total})}</span></div>
    <section class="panel"><div class="tablewrap"><table class="adt adusers"><thead><tr><th>${a("adm.player")}</th><th class="hide-sm">${a("adm.since")}</th><th class="hide-sm">${a("adm.seen")}</th><th class="n hide-sm">${a("adm.forumPosts")}</th><th class="n hide-sm">${a("adm.chatMsgs")}</th><th>${a("adm.status")}</th><th></th></tr></thead><tbody>
      ${s.users.length?s.users.map(b=>{let v=!z(b.bt,i)&&(Pt[b.role]||0)<o;return`<tr data-u="${u(b.bt)}"><td>${He(b.bt)} ${sa(b.role)}</td><td class="hide-sm small">${Ga(b.since)}</td><td class="hide-sm small">${Ga(b.seen)}</td><td class="n hide-sm">${b.posts}</td><td class="n hide-sm">${b.chat}</td><td>${h(b)}</td>
        <td class="adacts">${v?b.mute?`<button type="button" class="chipbtn" data-unmute="${u(b.bt)}">${a("adm.unmute")}</button>`:`<button type="button" class="chipbtn danger" data-mute="${u(b.bt)}">${a("adm.muteBtn")}</button>`:""}</td></tr>`}).join(""):`<tr><td colspan="7" class="empty">${a("adm.noUsers")}</td></tr>`}
    </tbody></table></div></section>${ta(s.page,s.pages,b=>"#/admin/users/"+b)}`,e.querySelectorAll(".fpager a").forEach(b=>b.onclick=v=>{v.preventDefault(),t.page=+b.getAttribute("href").split("/").pop(),Ve(e)});let p;f("#auq").oninput=b=>{clearTimeout(p),p=setTimeout(()=>{t.q=b.target.value.trim(),t.page=1,Ve(e).then(()=>{let v=f("#auq");v.focus(),v.setSelectionRange(v.value.length,v.value.length)})},300)},e.querySelectorAll("[data-uf]").forEach(b=>b.onclick=()=>{t.filter=b.dataset.uf,t.page=1,Ve(e)}),f("#aus").onchange=b=>{t.sort=b.target.value,Ve(e)},e.querySelectorAll("[data-unmute]").forEach(b=>b.onclick=async()=>{try{await ce("mute",{battletag:b.dataset.unmute,minutes:0}),ie(a("adm.done.unmuted",{n:Te(b.dataset.unmute)})),Ve(e)}catch(v){ie(ke(v))}}),e.querySelectorAll("[data-mute]").forEach(b=>b.onclick=()=>{let v=b.closest("tr");if(v.nextElementSibling&&v.nextElementSibling.classList.contains("admute")){v.nextElementSibling.remove();return}let c=b.dataset.mute,l=document.createElement("tr");l.className="admute",l.innerHTML=`<td colspan="7"><div class="admuteform"><b>${a("adm.muteFor",{n:B(c)})}</b>
      <span class="seg">${zs.filter(([g])=>g>0||r.ban).map(([g,m],w)=>`<label class="chipbtn"><input type="radio" name="mdur" value="${g}"${w===1?" checked":""}> ${a("adm.dur."+m)}</label>`).join("")}</span>
      <label class="sr" for="mreason">${a("adm.reason")}</label><input id="mreason" maxlength="200" placeholder="${a("adm.reasonPh")}">
      <button type="button" class="btn primary" data-go>${a("adm.apply")}</button><span class="aderr" role="alert"></span></div><p class="muted small">${a("adm.muteHint")}</p></td>`,v.after(l),l.querySelector("[data-go]").onclick=async()=>{let g=+l.querySelector("input[name=mdur]:checked").value;try{await ce("mute",{battletag:c,minutes:g,reason:l.querySelector("#mreason").value}),ie(g<0?a("adm.done.banned",{n:Te(c)}):a("adm.done.muted",{n:Te(c)})),Ve(e)}catch(m){l.querySelector(".aderr").textContent=ke(m)}}})}async function Vs(e){e.innerHTML=`<div class="adsplit"><section id="adsecs">${W()}</section><section id="adposts">${W()}</section></div>`,Ks(f("#adsecs")).catch(t=>{f("#adsecs").innerHTML=`<div class="panel empty">${ke(t)}</div>`}),Wa(f("#adposts")).catch(t=>{f("#adposts").innerHTML=`<div class="panel empty">${ke(t)}</div>`})}async function Ks(e){let t=await ce("sections");if(!t.perms.sections){e.innerHTML=`<div class="panel adbox"><h2>${a("adm.sections")}</h2><p class="muted">${a("adm.sectionsNoRight")}</p>${t.cats.map(v=>`<h3>${u(v.ru)}</h3><ul>${v.items.map(c=>`<li>${u(c.ru[0])} <span class="muted small">${a("forum.nTopics",{n:c.topics||0})}</span></li>`).join("")}</ul>`).join("")}</div>`;return}let n=JSON.parse(JSON.stringify(t.cats)),s=new Map;t.cats.forEach(v=>v.items.forEach(c=>s.set(c.id,c)));let r=Object.keys(St),i=v=>String(v||"").toLowerCase().replace(/[^a-z0-9-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,24)||"sec";function o(v){let c=n.flatMap(g=>g.items.map(m=>m.id)),l=[...s.values()].filter(g=>!c.includes(g.id)&&g.topics>0);e.innerHTML=`<div class="panel adbox adsec"><div class="sec-h"><h2>${a("adm.sections")}</h2><button type="button" class="chipbtn" data-addcat>+ ${a("adm.addCat")}</button></div>
      <p class="muted small">${a("adm.sectionsHint")}</p>
      ${n.map((g,m)=>`<fieldset class="adcat" data-ci="${m}"><legend class="sr">${u(g.ru)}</legend>
        <div class="adcath"><input data-f="cru" value="${u(g.ru)}" aria-label="${a("adm.catName")}" placeholder="${a("adm.catName")}"><input data-f="cen" value="${u(g.en||"")}" aria-label="${a("adm.catNameEn")}" placeholder="EN" class="aden">
          <span class="admove"><button type="button" data-cu="${m}" ${m?"":"disabled"} aria-label="${a("adm.up")}">↑</button><button type="button" data-cd="${m}" ${m<n.length-1?"":"disabled"} aria-label="${a("adm.down")}">↓</button>
          <button type="button" data-cdel="${m}" ${g.items.length?`disabled title="${a("adm.catNotEmpty")}"`:""} aria-label="${a("adm.delete")}">✕</button></span></div>
        ${g.items.map((w,$)=>`<div class="adsrow${v===w.id?" err":""}" data-si="${$}">
          <select data-f="icon" aria-label="${a("adm.icon")}" class="adico">${r.map(d=>`<option value="${d}"${w.icon===d?" selected":""}>${a("adm.icons."+d)}</option>`).join("")}</select>${Da(w.icon)}
          <div class="adsf"><input data-f="t" value="${u(w.ru[0]||"")}" placeholder="${a("adm.secTitle")}" aria-label="${a("adm.secTitle")}"><input data-f="d" value="${u(w.ru[1]||"")}" placeholder="${a("adm.secDesc")}" aria-label="${a("adm.secDesc")}">
            <details><summary class="small muted">English · id: ${u(w.id)}${s.has(w.id)?` · ${a("forum.nTopics",{n:s.get(w.id).topics})}`:` · ${a("adm.new")}`}</summary><input data-f="te" value="${u(w.en&&w.en[0]||"")}" placeholder="Title"><input data-f="de" value="${u(w.en&&w.en[1]||"")}" placeholder="Description"></details></div>
          <label class="small adro"><input type="checkbox" data-f="ro"${w.ro?" checked":""}> ${a("adm.ro")}</label>
          <span class="admove"><button type="button" data-su="${$}" aria-label="${a("adm.up")}">↑</button><button type="button" data-sd="${$}" aria-label="${a("adm.down")}">↓</button><button type="button" data-sdel="${$}" aria-label="${a("adm.delete")}">✕</button></span></div>`).join("")}
        <button type="button" class="linkbtn" data-addsec="${m}">+ ${a("adm.addSec")}</button></fieldset>`).join("")}
      ${l.length?`<div class="admoves"><b class="small">${a("adm.moveTopics")}</b>${l.map(g=>`<label class="small">«${u(g.ru[0])}» (${a("forum.nTopics",{n:g.topics})}) → <select data-mv="${g.id}">${n.flatMap(m=>m.items).map(m=>`<option value="${m.id}">${u(m.ru[0]||m.id)}</option>`).join("")}</select></label>`).join("")}</div>`:""}
      <div class="adsave"><span class="aderr" role="alert"></span><button type="button" class="btn ghost2" data-reset>${a("adm.reset")}</button><button type="button" class="btn primary" data-save>${a("adm.save")}</button></div></div>`,b()}function h(){e.querySelectorAll(".adcat").forEach(v=>{let c=n[+v.dataset.ci];c.ru=v.querySelector("[data-f=cru]").value,c.en=v.querySelector("[data-f=cen]").value,v.querySelectorAll(".adsrow").forEach(l=>{let g=c.items[+l.dataset.si];g.icon=l.querySelector("[data-f=icon]").value,g.ru=[l.querySelector("[data-f=t]").value,l.querySelector("[data-f=d]").value],g.en=[l.querySelector("[data-f=te]").value,l.querySelector("[data-f=de]").value],g.ro=l.querySelector("[data-f=ro]").checked})})}let p=(v,c,l)=>{[v[c],v[l]]=[v[l],v[c]]};function b(){let v=(c,l)=>e.querySelectorAll(c).forEach(g=>g.onclick=()=>{h(),l(g),o()});v("[data-addcat]",()=>n.push({cat:"cat-"+Date.now().toString(36).slice(-4),ru:a("adm.newCat"),en:"",items:[]})),v("[data-cu]",c=>p(n,+c.dataset.cu,+c.dataset.cu-1)),v("[data-cd]",c=>p(n,+c.dataset.cd,+c.dataset.cd+1)),v("[data-cdel]",c=>n.splice(+c.dataset.cdel,1)),v("[data-addsec]",c=>{let l=a("adm.newSec"),g=i("section-"+Date.now().toString(36).slice(-4));n[+c.dataset.addsec].items.push({id:g,icon:"talk",ro:!1,ru:[l,""],en:["",""]})}),e.querySelectorAll(".adcat").forEach(c=>{let l=n[+c.dataset.ci];c.querySelectorAll("[data-su]").forEach(g=>g.onclick=()=>{h();let m=+g.dataset.su;if(m>0)p(l.items,m,m-1);else{let w=+c.dataset.ci;w>0&&n[w-1].items.push(l.items.shift())}o()}),c.querySelectorAll("[data-sd]").forEach(g=>g.onclick=()=>{h();let m=+g.dataset.sd;if(m<l.items.length-1)p(l.items,m,m+1);else{let w=+c.dataset.ci;w<n.length-1&&n[w+1].items.unshift(l.items.pop())}o()}),c.querySelectorAll("[data-sdel]").forEach(g=>g.onclick=()=>{h(),l.items.splice(+g.dataset.sdel,1),o()})}),e.querySelectorAll("[data-f=icon]").forEach(c=>c.onchange=()=>{c.nextElementSibling.outerHTML=Da(c.value)}),e.querySelector("[data-reset]").onclick=()=>{n=JSON.parse(JSON.stringify(t.cats)),o()},e.querySelector("[data-save]").onclick=async()=>{h();let c=e.querySelector(".aderr");c.textContent="";let l={};e.querySelectorAll("[data-mv]").forEach(m=>l[m.dataset.mv]=m.value);let g={cats:n.map(m=>({cat:m.cat,ru:m.ru,en:m.en,items:m.items.map(w=>({id:w.id,icon:w.icon,ro:w.ro,ru:w.ru,en:w.en}))})),moves:l};try{let m=await ce("sections",g);ie(a("adm.done.sections")),t.cats=m.cats,n=JSON.parse(JSON.stringify(m.cats)),s.clear(),m.cats.forEach(w=>w.items.forEach($=>s.set($.id,$))),o()}catch(m){c.textContent=ke(m),m.data&&m.data.section&&(o(m.data.section),e.querySelector(".aderr").textContent=ke(m))}}}o()}async function Wa(e){let t=de.posts,n=await ce(`posts?page=${t.page}&q=${encodeURIComponent(t.q)}`);e.innerHTML=`<div class="panel adbox"><div class="sec-h"><h2>${a("adm.recentPosts")}</h2><span class="muted small">${a("adm.total",{n:n.total})}</span></div>
    <input id="apq" type="search" placeholder="${a("adm.postSearch")}" value="${u(t.q)}" aria-label="${a("adm.postSearch")}">
    ${n.posts.length?`<ul class="adposts">${n.posts.map(r=>`<li><div class="adph"><a href="${A("forum","t",r.topic,"p"+r.id)}" class="ell"><b>${r.first?"":a("forum.re")+" "}${u(r.title)}</b></a>${r.pinned?" 📌":""}${r.locked?" 🔒":""}</div>
      <div class="small muted">${He(r.bt)} · ${fe(r.at)}</div><p class="small adsnip">${u(r.text.replace(/\[\/?[a-z]+(=[^\]]*)?\]/gi,""))}</p>
      <div class="adpa"><a class="chipbtn" href="${A("forum","t",r.topic,"p"+r.id)}">${a("adm.open")}</a><button type="button" class="chipbtn danger" data-pdel="${r.id}" data-first="${r.first?1:0}">${r.first?a("forum.delTopic"):a("forum.delete")}</button></div></li>`).join("")}</ul>`:`<p class="muted">${a("forum.noPosts")}</p>`}
    ${ta(n.page,n.pages,r=>"#/admin/forum/"+r)}</div>`,e.querySelectorAll(".fpager a").forEach(r=>r.onclick=i=>{i.preventDefault(),t.page=+r.getAttribute("href").split("/").pop(),Wa(e)});let s;f("#apq").oninput=r=>{clearTimeout(s),s=setTimeout(()=>{t.q=r.target.value.trim(),t.page=1,Wa(e).then(()=>{let i=f("#apq");i.focus(),i.setSelectionRange(i.value.length,i.value.length)})},300)},e.querySelectorAll("[data-pdel]").forEach(r=>r.onclick=async()=>{if(r.dataset.sure!=="1"){r.dataset.sure="1",r.textContent=a("forum.sure");return}try{await he("delete",{post:+r.dataset.pdel}),ie(a("adm.done.deleted")),Wa(e)}catch(i){ie(ea(i.message))}})}async function vn(e){let t=await ce("chat"),n=ja.p||{};e.innerHTML=`<section class="panel adbox"><div class="sec-h"><h2>${a("adm.chatTitle")}</h2><span class="muted small">${a("adm.chatHint")}</span></div>
    ${t.messages.length?`<ul class="adchat">${t.messages.map(s=>`<li><span class="small muted nowrap">${fe(s.at)}</span>${He(s.bt)}<span class="adct">${u(s.text)}</span>
      <span class="adpa"><button type="button" class="chipbtn danger" data-cdel="${s.id}">${a("forum.delete")}</button>${n.ban?`<button type="button" class="chipbtn" data-cclr="${u(s.bt)}" title="${a("adm.clearHint")}">${a("adm.clearAll")}</button>`:""}<a class="chipbtn" href="#/admin/users" data-cmute="${u(s.bt)}">${a("adm.muteBtn")}</a></span></li>`).join("")}</ul>`:`<p class="muted">${a("chat.empty")}</p>`}</section>`,e.querySelectorAll("[data-cdel]").forEach(s=>s.onclick=async()=>{let r=await le("/chat/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:+s.dataset.cdel})}).catch(()=>null);r&&r.ok?(s.closest("li").remove(),ie(a("adm.done.deleted"))):ie(a("adm.err.other"))}),e.querySelectorAll("[data-cclr]").forEach(s=>s.onclick=async()=>{if(s.dataset.sure!=="1"){s.dataset.sure="1",s.textContent=a("adm.sure");return}try{let r=await ce("chat/clear",{battletag:s.dataset.cclr});ie(a("adm.done.cleared",{n:r.deleted})),vn(e)}catch(r){ie(ke(r))}}),e.querySelectorAll("[data-cmute]").forEach(s=>s.onclick=()=>{de.users.q=s.dataset.cmute.split("#")[0],de.users.filter="",de.users.page=1})}async function Ht(e){let t=de.log,n=await ce(`log?page=${t.page}&q=${encodeURIComponent(t.q)}`);e.innerHTML=`<div class="filters"><label class="sr" for="alq">${a("adm.search")}</label><input id="alq" type="search" placeholder="${a("adm.logSearch")}" value="${u(t.q)}"><span class="muted small">${a("adm.total",{n:n.total})}</span></div>
    <section class="panel">${Is(n.log)}</section>${ta(n.page,n.pages,r=>"#/admin/log/"+r)}`,e.querySelectorAll(".fpager a").forEach(r=>r.onclick=i=>{i.preventDefault(),t.page=+r.getAttribute("href").split("/").pop(),Ht(e)});let s;f("#alq").oninput=r=>{clearTimeout(s),s=setTimeout(()=>{t.q=r.target.value.trim(),t.page=1,Ht(e).then(()=>{let i=f("#alq");i.focus(),i.setSelectionRange(i.value.length,i.value.length)})},300)}}async function xs(e){if(de.sub==="new")return e.innerHTML=`<div class="sec-h"><h2>${a("tour.create")}</h2><a href="#/admin/tours">${a("adm.toursBack")}</a></div><div id="adtnew"></div>`,wn(null,f("#adtnew"));let t=await Se("list"),n={running:0,registration:1,upcoming:2,finished:3,cancelled:4},s=t.tournaments.slice().sort((r,i)=>n[r.status]-n[i.status]||(i.startAt||0)-(r.startAt||0));e.innerHTML=`<div class="sec-h"><h2>${a("nav.tournaments")}</h2><a class="btn primary" href="#/admin/tours/new">+ ${a("tour.create")}</a></div>
    <p class="muted small">${a("adm.toursHint")}</p>
    <section class="panel">${s.length?`<div class="tablewrap"><table class="adt"><thead><tr><th>${a("tour.k.title")}</th><th>${a("adm.status")}</th><th class="hide-sm">${a("tour.k.format")}</th><th class="n">${a("tour.k.players")}</th><th class="hide-sm">${a("tour.start")}</th><th></th></tr></thead><tbody>
      ${s.map(r=>`<tr><td><a class="fwho" href="#/tournament/${r.id}">${u(r.title)}</a>${r.champion?`<div class="small muted">${a("tour.champion")}: ${B(r.champion)}</div>`:""}</td><td>${ia(r.status)}</td>
        <td class="hide-sm small">${u(Ke(r))}</td><td class="n">${r.count}/${r.size}</td><td class="hide-sm small">${Me(r.startAt)}</td>
        <td class="adacts"><a class="chipbtn" href="#/tournament/${r.id}/manage">${a("adm.manageT")}</a>${r.status==="running"?`<a class="chipbtn" href="#/tournament/${r.id}/bracket">${a("tour.tabs.bracket")}</a>`:""}</td></tr>`).join("")}
    </tbody></table></div>`:`<div class="empty">${a("tour.none")}</div>`}</section>`}async function Ys(e){await un();let t=kt(Ie()),n=["default"];for(let i=t.y;i<=t.y+1;i++)for(let o=1;o<=4;o++)(i>t.y||o>=t.q)&&n.push(fa(i,o));for(let i of Object.keys(ge.data||{}))n.includes(i)||n.push(i);de.pkey=n.includes(de.pkey)?de.pkey:fa(t.y,t.q);let s=i=>{if(i==="default")return a("adm.sp.default");let[o,h]=i.split("-Q");return`${a("season.name",{q:h})} · ${o}${i===fa(t.y,t.q)?" · "+a("season.now").toLowerCase():""}${ge.data&&ge.data[i]?" ✓":""}`},r=()=>{let i=de.pkey,o=(ge.data||{})[i],h=o||i!=="default"&&ge.data&&ge.data.default||[],[p,b]=i==="default"?[null,null]:i.split("-Q").map(Number);e.innerHTML=`<div class="sec-h"><h2>${a("adm.sp.title")}</h2></div><p class="muted small">${a("adm.sp.hint",{n:Ue.MIN_GAMES})}</p>
      <section class="panel adbox adsp">
        <label class="tf"><span>${a("adm.sp.for")}</span><select id="spkey">${n.map(m=>`<option value="${m}"${m===i?" selected":""}>${u(s(m))}</option>`).join("")}</select></label>
        ${i!=="default"&&!o?`<p class="muted small">${a("adm.sp.inherits")}</p>`:""}
        ${[1,2,3].map(m=>{let w=h[m-1]||{};return`<div class="sprow"><span class="medal m${m}">${m}</span>
          <label class="tf"><span>${a("adm.sp.text")}</span><input data-tx="${m-1}" maxlength="80" value="${u(w.text||"")}" placeholder="${a("adm.sp.textPh")}"></label>
          <label class="tf"><span>${a("adm.sp.note")}</span><input data-nt="${m-1}" maxlength="160" value="${u(w.note||"")}" placeholder="${a("adm.sp.notePh")}"></label></div>`}).join("")}
        <div class="sppreview"><span class="small muted">${a("adm.sp.preview")}</span><div class="prizes" id="sppv"></div></div>
        <div class="adsave"><span class="aderr" role="alert"></span>${i!=="default"&&o?`<button type="button" class="btn ghost2" data-reset>${a("adm.sp.reset")}</button>`:""}<button type="button" class="btn primary" data-save>${a("adm.save")}</button></div>
      </section>`;let v=()=>[0,1,2].map(m=>({text:e.querySelector(`[data-tx="${m}"]`).value.trim(),skin:"",note:e.querySelector(`[data-nt="${m}"]`).value.trim()})),c=()=>{let m=v(),w=ge.data;ge.data=Object.assign({},w,{[i]:m}),f("#sppv").innerHTML=[1,2,3].map($=>`<div class="prize p${$}"><span class="medal m${$}">${$}</span><div class="pbody"><span class="lbl">${a("season.place",{n:$})}</span>${mn($,i==="default"?null:p,b)}</div></div>`).join(""),ge.data=w};e.querySelectorAll("input, select").forEach(m=>m.addEventListener(m.tagName==="SELECT"?"change":"input",c)),c(),f("#spkey").onchange=m=>{de.pkey=m.target.value,r()};let l=e.querySelector(".aderr");e.querySelector("[data-save]").onclick=async()=>{try{let m=await ce("season-prizes",{key:i,places:v()});ge.data=m.prizes,ie(a("adm.sp.saved")),r()}catch(m){l.textContent=ke(m)}};let g=e.querySelector("[data-reset]");g&&(g.onclick=async()=>{try{let m=await ce("season-prizes",{key:i,reset:!0});ge.data=m.prizes,ie(a("adm.sp.saved")),r()}catch(m){l.textContent=ke(m)}})};r()}async function Se(e,t){let n=t?.id??new URLSearchParams(e.split("?")[1]||"").get("id"),s="tournament:"+n;t=Ft(s,t);let r=await le("/tournaments/"+e,t?{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(t)}:{headers:{Accept:"application/json"},cache:"no-store"}),i=null;try{i=await r.json()}catch{}if(!r.ok||!i){let o=new Error(i&&i.error||(r.status===404&&!i?"no_service":"other"));throw o.status=r.status,o}return n!=null&&tt(s,i),i}let ra=e=>{if(Aa(e))return Aa(e);let t="tour.err."+(e&&e.message);return a(t)!==t?a(t):a("tour.err.other")},ba={filter:""},Ae=(e,t="")=>`<svg class="tico ${t}" viewBox="0 0 24 24" aria-hidden="true">${{trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5v1.5A3.5 3.5 0 0 0 8 11M16 6h3.5v1.5A3.5 3.5 0 0 1 16 11M12 13v4M8.5 20h7M10 17h4v3h-4z"/>',bracket:'<path d="M3 5h5v4H3zM3 15h5v4H3zM16 10h5v4h-5zM8 7h3v10H8M11 12h5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',table:'<path d="M4 5h16v14H4zM4 10h16M4 15h16M10 5v14"/>',log:'<path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4M12 8v4l3 2"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',play:'<path d="M7 5v14l11-7z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0M19 8v6M16 11h6"/>',flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',hash:'<path d="M9 4 7 20M17 4l-2 16M4 9h16M3 15h16"/>',money:'<path d="M3 7h18v10H3z"/><circle cx="12" cy="12" r="2.5"/><path d="M6 10v4M18 10v4"/>'}[e]||""}</svg>`,ia=e=>`<span class="tpill ts-${e}">${a("tour.st."+e)}</span>`,Me=e=>e?new Intl.DateTimeFormat(ye(),{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(e)):"—",Js=e=>e?new Intl.DateTimeFormat(ye(),{day:"numeric",month:"long"}).format(new Date(e)):"",Ke=e=>a("tour.fmt."+(e.format||"se")),bn=e=>{let t=e.lobbySize||4,n=e.format||"se";return n==="swiss"?`${Ke(e)} · ${a("tour.toursN",{n:e.swissRounds})} · ${a("tour.lobbyK",{k:t})}${e.finalTop?" · "+a("tour.finalTopK",{k:t}):""}`:n==="groups"?`${Ke(e)} · ${a("tour.groupsOf",{k:t})} · ${a("tour.gamesN",{n:e.groupGames})} · ${a("tour.qualN",{n:e.groupAdvance})}`:`${Ke(e)} · ${a("tour.lobbyK",{k:t})} · ${a("tour.advN",{n:e.advance})}`},ka=e=>String.fromCharCode(65+e);function kn(e,t){let n=e.lobbySize,s=e.advance,r=h=>h<=n?1:Math.ceil(h/n),i=(h,p)=>{let b=Array(p).fill(0);for(let v=0;v<h;v++){let c=Math.floor(v/p),l=v%p;b[c%2?p-1-l:l]++}return b},o=(h,p)=>{let b=[];for(let v=0;v<20&&h>0;v++){let c=r(h);if(b.push({stage:c===1?"final":p,lobbies:c}),c===1)break;h=i(h,c).reduce((l,g)=>l+Math.min(s,Math.max(1,g-1)),0)}return b};if(t=Math.max(2,t),e.format==="swiss"){let h=Array.from({length:e.swissRounds},()=>({stage:"swiss",lobbies:r(t)}));return e.finalTop&&t>n&&h.push({stage:"final",lobbies:1}),h}if(e.format==="groups"){let h=r(t),p=Array.from({length:e.groupGames},()=>({stage:"group",lobbies:h}));return h>1&&p.push(...o(i(t,h).reduce((b,v)=>b+Math.min(e.groupAdvance,v),0),"se")),p}return o(t,"se")}let Lt=e=>{let t={};return e.map(n=>(t[n.stage]=(t[n.stage]||0)+1,`${a("tour.stg."+n.stage)}${n.stage==="final"?"":" "+t[n.stage]}${n.lobbies>1?` (${a("tour.lobbiesN",{n:n.lobbies})})`:""}`)).join(" → ")},Oe=e=>`<a class="tn" href="${A("player",e)}">${B(e)}</a>`,qe=e=>{let t=0;for(let n of String(e))t=(t*31+n.charCodeAt(0))%360;return`<i class="tdot" style="--h:${t}"></i>`},$n=e=>{if(!e)return"";let t=ca(e),n=H.list&&H.list.find(s=>t?Ma(s,t):s.id===String(e));return n?`<a class="tgame" href="${A("match",n.id)}">${u(n.num==null?e:De(n))}</a>`:`<span class="tgame">${u(e)}</span>`},Ct=(e,t)=>{let n=`#/tournament/${e}/${t}`;location.hash===n?ee.tournament(String(e),t):location.hash=n},Zs=(e,t,n)=>t==="final"?a("tour.final"):t==="swiss"?a("tour.tourN",{n}):t==="group"?a("tour.groupGame",{n}):e.format==="groups"?a("tour.playoffN",{n}):a("tour.round",{n}),Ia=(e,t)=>{let n=e.plan[t]||{},s=e.rounds[t]&&e.rounds[t].stage||n.stage||"se",r=e.rounds[t]&&e.rounds[t].stageN||e.plan.slice(0,t+1).filter(i=>i.stage===s).length;return Zs(e,s,r)};ee.tournaments=async function(){T.innerHTML=`<div class="wrap"><main class="page tours">
    <header class="panel thead"><span class="thead-i">${Ae("trophy")}</span><div><h1>${a("tour.title")}</h1><p>${a("tour.sub")}</p></div></header>

    <div class="tfilter" role="tablist">${[["","list","all"],["running","play","running"],["registration","user","registration"],["finished","flag","finished"]].map(([n,s,r])=>`<button type="button" role="tab" data-tf="${n}" aria-selected="${ba.filter===n}">${Ae(s)}${a("tour.f."+r)}</button>`).join("")}</div>
    <div id="tlist">${W()}</div></main></div>`;let e;try{[e]=await Promise.all([Se("list"),oe(!0).catch(()=>null)])}catch(n){f("#tlist").innerHTML=n.message==="no_service"?`<div class="panel empty">${a("tour.noService")}</div>`:me();return}let t=()=>{let n=e.tournaments.filter(s=>!ba.filter||s.status===ba.filter||ba.filter==="registration"&&s.status==="upcoming");f("#tlist").innerHTML=n.length?`<div class="tcards">${n.map(s=>{let r=s.progress.total?Math.round(s.progress.done/s.progress.total*100):0;return`<a class="panel tcard tc-${s.status}" href="#/tournament/${s.id}">${ia(s.status)}${s.prizeFund?`<span class="tfund">${Ae("money")}${u(s.prizeFund)}</span>`:""}
        <h2>${u(s.title)}</h2><p class="muted small">${Ke(s)} · ${a("tour.nPlayers",{n:s.status==="registration"||s.status==="upcoming"?s.size:s.count})} · ${Me(s.startAt)}</p>
        ${s.status==="finished"&&s.champion?`<b class="tchamp">🏆 ${B(s.champion)}</b>`:s.status==="running"?`<div class="tprog"><span class="track"><i style="width:${r}%"></i></span><span class="small muted">${a("tour.lobbiesPlayed",{a:s.progress.done,b:s.progress.total})}</span></div>`:s.status==="registration"?`<div class="tprog"><span class="track"><i style="width:${Math.round(s.count/s.size*100)}%"></i></span><span class="small"><b>${s.count}/${s.size}</b> ${a("tour.registered")}</span></div>`:`<span class="muted small">${a("tour.st."+s.status)}</span>`}</a>`}).join("")}</div>`:`<div class="panel empty">${a("tour.none")}</div>`};t(),T.querySelectorAll("[data-tf]").forEach(n=>n.onclick=()=>{ba.filter=n.dataset.tf,T.querySelectorAll("[data-tf]").forEach(s=>s.setAttribute("aria-selected",s===n)),t()})};let yn=["info","bracket","table","log","manage"];ee.tournament=async function(e,t){if(e==="new"){location.replace("#/admin/tours/new");return}t=yn.includes(t)?t:"info",T.innerHTML=`<div class="wrap"><main class="page tours">${W()}</main></div>`;let n;try{[n]=await Promise.all([Se("get?id="+encodeURIComponent(e)),oe(!0).catch(()=>null),ue().catch(()=>null)])}catch(o){f("main").innerHTML=`<a class="back" href="#/tournaments">← ${a("tour.all")}</a>`+(o.status===404?`<div class="panel empty">${a("tour.notFound")}</div>`:o.message==="no_service"?`<div class="panel empty">${a("tour.noService")}</div>`:me());return}if(Y.current!=="tournament")return;document.title=`${n.title} — ${a("tour.title")} — W3 Ladder`;let s=yn.filter(o=>o!=="manage"||n.me&&n.me.canManage);s.includes(t)||(t="info");let r=n.status==="registration"||n.status==="upcoming"?n.size:n.count;f("main").innerHTML=`<header class="panel thead">${'<span class="thead-i">'+Ae("bracket")+"</span>"}<div><h1>${u(n.title)}</h1><p>${bn(n)} · ${a("tour.nPlayers",{n:r})}</p></div>
      <span class="thead-r">${ia(n.status)}<a class="btn ghost2 sm" href="#/tournaments">${a("tour.all")}</a></span></header>

    <nav class="tfilter" role="tablist">${s.map(o=>`<a role="tab" href="#/tournament/${n.id}/${o}" aria-selected="${o===t}">${Ae({info:"info",bracket:"bracket",table:"trophy",log:"log",manage:"gear"}[o])}${a("tour.tabs."+o)}</a>`).join("")}</nav>
    <div id="tbody"></div>`;let i=f("#tbody");({info:Xs,bracket:ar,table:nr,log:sr,manage:rr})[t](n,i)};function Qs(e){let t=e.progress.total?Math.round(e.progress.done/e.progress.total*100):0,n=e.status==="registration"||e.status==="upcoming"?e.count+" / "+e.size:e.count;return`<aside class="panel tticket"><div class="tprog"><span class="track big"><i style="width:${t}%"></i></span><span class="small muted">${a("tour.lobbiesPlayed",{a:e.progress.done,b:e.progress.total})}</span><b class="small">${t}%</b></div>
    ${ia(e.status)}<h2>${u(e.title)}</h2><p class="muted">${Ke(e)} · ${a("tour.nPlayers",{n:e.status==="registration"||e.status==="upcoming"?e.size:e.count})}</p>
    <dl><div><dt>${a("tour.k.format")}</dt><dd>${Ke(e)}</dd></div><div><dt>${a("tour.k.players")}</dt><dd>${n}</dd></div><div><dt>${a("tour.k.games")}</dt><dd>${a("tour.lobbyK",{k:e.lobbySize||4})}</dd></div>
      ${e.format==="swiss"?`<div><dt>${a("tour.k.tours")}</dt><dd>${e.swissRounds}${e.finalTop?" + "+a("tour.final").toLowerCase():""}</dd></div><div><dt>${a("tour.k.points")}</dt><dd>${(e.points||[]).join(" / ")}</dd></div>`:e.format==="groups"?`<div><dt>${a("tour.k.groupGames")}</dt><dd>${e.groupGames}</dd></div><div><dt>${a("tour.k.qual")}</dt><dd>${e.groupAdvance}</dd></div><div><dt>${a("tour.k.points")}</dt><dd>${(e.points||[]).join(" / ")}</dd></div><div><dt>${a("tour.k.advance")}</dt><dd>${a("tour.advN",{n:e.advance})}</dd></div>`:`<div><dt>${a("tour.k.advance")}</dt><dd>${a("tour.advN",{n:e.advance})}</dd></div>`}
      <div><dt>${a("tour.k.rounds")}</dt><dd>${e.totalRounds}</dd></div><div><dt>${a("tour.k.seeding")}</dt><dd>${a("tour.seed."+(e.seeding||"mmr"))}</dd></div><div><dt>${a("tour.k.map")}</dt><dd>${u(e.map||"—")}</dd></div></dl>
    <div class="tstub">${u(e.map||"Survival Chaos")}</div></aside>`}function Xs(e,t){let n=e.me||{},s=v=>e.prizes&&e.prizes[v-1]||"",r="";if(e.status==="finished"&&e.champion){let v=e.standings[0],c=Math.max(1,Math.round(((e.finishedAt||0)-(e.startAt||e.startedAt||0))/864e5));r=`<section class="panel tchampbox"><div class="tcb-main"><span class="eyebrow">${a("tour.champion")} · ${Js(e.finishedAt)}</span>
        <h2>${qe(v.bt)}${Oe(v.bt)}</h2>
        <div class="tcstats"><div><b>${Ae("trophy")}${v.firsts}/${v.played}</b><span>${a("tour.firsts")}</span></div><div><b>${Ae("hash")}${v.seed}</b><span>${a("tour.seedL")}</span></div><div><b>${Ae("clock")}${c} ${a("tour.daysShort")}</b><span>${a("tour.lasted")}</span></div></div>
        ${s(1)?`<span class="tfund big">${Ae("money")}${u(s(1))}</span>`:""}
        <h3>${a("tour.path")}</h3><ol class="tpath">${e.championPath.map((l,g)=>`<li><span class="tpn">${g+1}</span><div><b>${Ia(e,l.round-1)}</b>${l.group!=null?` <span class="muted small">· ${a("tour.groupL",{g:ka(l.group)})}</span>`:""} <span class="muted small">${a("tour.gameN",{n:l.lobby})} · ${a("tour.placeN",{n:l.place})}${l.game?" · ":""}</span>${$n(l.game)}
          <div class="small"><span class="muted">${a("tour.beat")}:</span> ${l.rivals.map(m=>B(m)).join(", ")}</div></div></li>`).join("")}</ol>
        <a class="small" href="#/tournament/${e.id}/table">${a("tour.allPlaces",{n:e.standings.length})} →</a>
        <span class="tcup" aria-hidden="true">${Ae("trophy")}</span></div>
      <div class="tpodium"><span class="eyebrow">${a("tour.prizewinners")}</span>${e.standings.slice(1,4).map(l=>`<div class="tpz pz${l.place}"><span class="tpl">${l.place}</span>${l.place<=3?`<span class="eyebrow">${a("tour.medal."+l.place)}</span>`:""}
        <b>${qe(l.bt)}${Oe(l.bt)}</b><span class="small muted">${l.round===e.rounds.length?a("tour.final")+", ":""}${a("tour.placeN",{n:l.place})} · ${a("tour.seedL")} #${l.seed} · ${a("tour.firstsShort")} ${l.firsts}/${l.played}</span>${s(l.place)?`<span class="tfund">${u(s(l.place))}</span>`:""}</div>`).join("")}</div></section>`}else if(e.status==="running"){let v=e.rounds[e.rounds.length-1],c=e.rounds.length-1;r=`<section class="panel tnow"><span class="eyebrow">${a("tour.st.running")} · ${Ia(e,c)} · ${a("tour.roundOf",{a:c+1,b:e.totalRounds})}</span>
      <h2>${a("tour.lobbiesLeft",{n:v.lobbies.filter(l=>!l.done).length})}</h2>
      <div class="tlobbymini">${v.lobbies.map(l=>`<div class="tlm${l.done?" done":""}"><b>${l.group!=null?a("tour.groupL",{g:ka(l.group)})+" · ":""}${a("tour.gameN",{n:l.id})}</b>${l.players.map(g=>`<span>${g.place?`<i class="tplc p${g.place}">${g.place}</i>`:""}${B(g.bt)}</span>`).join("")}</div>`).join("")}</div>
      <a class="btn ghost2" href="#/tournament/${e.id}/bracket">${a("tour.openBracket")} →</a></section>`}else{let v=(e.startAt||0)-Date.now();r=`<section class="panel tnow"><span class="eyebrow">${e.status==="registration"?a("tour.regOpen"):a("tour.st."+e.status)}</span>
      <h2>${e.startAt?a("tour.startsAt",{d:Me(e.startAt)}):a("tour.noDate")}</h2>${v>0?`<p class="muted">${a("tour.in",{d:Ua(v)})}</p>`:""}
      <div class="tprog"><span class="track big"><i style="width:${Math.round(e.count/e.size*100)}%"></i></span><span><b>${e.count}/${e.size}</b> ${a("tour.registered")}</span></div>
      <div class="treg">${e.status!=="registration"?"":n.battletag?n.registered?`<span class="pill ok">✓ ${a("tour.youIn")}</span><button class="btn ghost2" type="button" data-leave>${a("tour.leave")}</button>`:e.count>=e.size?`<span class="muted">${a("tour.full")}</span>`:`<button class="btn primary" type="button" data-join>${a("tour.join")}</button>`:`${ma()}<span class="muted small">${a("tour.loginToJoin")}</span>`}<span class="terr" role="alert"></span></div>
      ${e.players.length?`<h3>${a("tour.participants")}</h3><div class="tchips">${e.players.map(c=>`<a class="tchip" href="${A("player",c.bt)}">${qe(c.bt)}${B(c.bt)}${we(c.bt)}</a>`).join("")}</div>`:""}</section>`}let i=(e.prizes||[]).map((v,c)=>[c+1,v]).filter(([,v])=>v);t.innerHTML=`<div class="tinfo">${Qs(e)}<div class="tright">${r}
    <div class="tgrid2">
      <section class="panel tbox"><h3>${a("tour.dates")}</h3><p><b>${a("tour.start")}:</b> ${Me(e.startAt)}</p><p class="muted small">${a("tour.created",{d:Me(e.createdAt)})}${e.startedAt?" · "+a("tour.startedAt",{d:Me(e.startedAt)}):""}</p>
        ${e.finishedAt?`<p><b>${a("tour.end")}:</b> ${Me(e.finishedAt)}</p>`:""}</section>
      <section class="panel tbox"><h3>${a("tour.organizer")}</h3><div class="torg"><span class="tava">${u(ya(String(e.organizer||"?").split("#")[0]))}</span>${e.organizer?Oe(e.organizer):"—"}</div></section>
      <section class="panel tbox"><h3>${a("tour.prizeFund")}${e.prizeFund?` <span class="tfund">${Ae("money")}${u(e.prizeFund)}</span>`:""}</h3>${i.length?`<ul class="tprizes">${i.map(([v,c])=>`<li><span>${a("tour.placeN",{n:v})}</span><b>${u(c)}</b></li>`).join("")}</ul>`:`<p class="muted">${a("tour.noPrizes")}</p>`}</section>
      <section class="panel tbox"><h3>${a("tour.sponsors")}</h3>${e.sponsors&&e.sponsors.length?`<div class="tchips">${e.sponsors.map(v=>`<span class="tchip">${B(v)}</span>`).join("")}</div>`:'<p class="muted">—</p>'}</section>
    </div>
    ${e.desc?`<section class="panel tbox"><h3>${a("tour.about")}</h3><div class="post-body">${Na(e.desc)}</div></section>`:""}
    ${e.rules?`<section class="panel tbox"><h3>${a("tour.rules")}</h3><div class="post-body">${Na(e.rules)}</div></section>`:""}
  </div></div>`;let o=t.querySelector(".terr"),h=async v=>{try{await Se(v,{id:e.id}),Ct(e.id,"info")}catch(c){o&&(o.textContent=ra(c))}},p=t.querySelector("[data-join]");p&&(p.onclick=()=>h("register"));let b=t.querySelector("[data-leave]");b&&(b.onclick=()=>h("unregister"))}function er(e){return!e.groups||!e.groups.length?"":`<section class="tgroups">${e.groups.map(t=>`<div class="panel tgrp"><h3>${a("tour.groupL",{g:ka(t.group)})}<span class="muted small">${a("tour.gamesPlayed",{a:t.played,b:t.total})}</span></h3>
    <table class="adt"><thead><tr><th>#</th><th>${a("tour.player")}</th><th class="n">${a("tour.pts")}</th><th class="n">${a("tour.firstsShort")}</th></tr></thead><tbody>${t.rows.map(n=>`<tr class="${n.qualified?"q":""}"><td>${n.rank}</td><td>${qe(n.bt)}${Oe(n.bt)}</td><td class="n"><b>${n.points}</b></td><td class="n">${n.firsts}/${n.played}</td></tr>`).join("")}</tbody></table></div>`).join("")}</section>`}function ar(e,t){if(!e.rounds.length){t.innerHTML=`<div class="panel empty">${a("tour.noBracket2",{p:Lt(e.plan)})}</div>`;return}let n=e.me&&e.me.canManage&&e.status==="running",s=[];for(let i=0;i<e.totalRounds;i++){let o=e.rounds[i],h=e.plan[i]||{lobbies:1,players:4},p=Ia(e,i),b=n&&o&&(i===e.rounds.length-1||i===e.rounds.length-2&&!e.rounds[i+1].lobbies.some(v=>v.done));s.push(`<section class="tcol"><h3>${p}<span class="muted small">${o?a("tour.lobbiesN",{n:o.lobbies.length}):a("tour.waiting")}</span></h3>
      ${o?o.lobbies.map(v=>`<article class="tlob${v.done?" done":""}${v.bye?" bye":""}" data-lob="${v.id}"><header><b>${v.group!=null?a("tour.groupL",{g:ka(v.group)})+" · ":""}${a("tour.gameN",{n:v.id})}</b>${$n(v.game)}${v.bye?`<span class="muted small">${a("tour.bye")}</span>`:v.done?'<span class="tok">✓</span>':`<span class="muted small">${a("tour.pending")}</span>`}</header>
        <ol>${v.players.slice().sort((c,l)=>(c.place||9)-(l.place||9)||c.seed-l.seed).map(c=>`<li class="${c.advances||v.bye?"adv":""}${c.place===1&&!v.bye?" win":""}">${c.place&&!v.bye?`<i class="tplc p${c.place}">${c.place}</i>`:'<i class="tplc">·</i>'}${qe(c.bt)}${Oe(c.bt)}${c.pts!=null?`<span class="tpts">+${c.pts}</span>`:""}<span class="tsd">#${c.seed}</span></li>`).join("")}</ol>
        ${b&&!v.bye?`<button type="button" class="linkbtn" data-res="${v.id}">${v.done?a("tour.editResult"):a("tour.enterResult")}</button>`:""}</article>`).join(""):Array.from({length:h.lobbies},()=>`<article class="tlob ghost"><header><b>${a("tour.tbd")}</b></header><ol>${Array.from({length:Math.min(e.lobbySize||4,Math.max(1,Math.ceil((h.players||4)/h.lobbies)))},()=>'<li><i class="tplc">·</i><span class="muted">—</span></li>').join("")}</ol></article>`).join("")}</section>`)}let r=e.format==="swiss"?a("tour.hintSwiss",{p:(e.points||[]).join("/")}):e.format==="groups"?a("tour.hintGroups",{q:e.groupAdvance,n:e.advance}):a("tour.bracketHint",{n:e.advance});t.innerHTML=`<p class="muted small">${r}</p>${er(e)}<div class="tbracket">${s.join("")}</div>`,t.querySelectorAll("[data-res]").forEach(i=>i.onclick=()=>tr(e,+i.dataset.res,i.closest(".tlob")))}function tr(e,t,n){let s=e.rounds.flatMap(b=>b.lobbies).find(b=>b.id===t);if(!s||n.querySelector(".tresf"))return;let r=s.players.length,i=document.createElement("div");i.className="tresf",i.innerHTML=`<p class="small muted">${a("tour.resHint")}</p>${s.players.map((b,v)=>`<label class="tresr"><span>${B(b.bt)}</span><select data-p="${u(b.bt)}">${Array.from({length:r},(c,l)=>`<option value="${l+1}"${(b.place||v+1)===l+1?" selected":""}>${l+1}</option>`).join("")}</select></label>`).join("")}
    <label class="tresr"><span>${a("tour.gameNum")}</span><input data-g value="${u(s.game||"")}" placeholder="#293" maxlength="40"></label>
    <div class="tresa"><span class="terr" role="alert"></span>${s.done?`<button type="button" class="linkbtn danger" data-clear>${a("tour.clearResult")}</button>`:""}<button type="button" class="btn ghost2 sm" data-cancel>${a("forum.cancel")}</button><button type="button" class="btn primary sm" data-save>${a("adm.save")}</button></div>`,n.appendChild(i);let o=i.querySelector(".terr");i.querySelector("[data-cancel]").onclick=()=>i.remove();let h=async b=>{try{await Se("result",Object.assign({id:e.id,lobby:s.id},b)),Ct(e.id,"bracket")}catch(v){o.textContent=ra(v)}};i.querySelector("[data-save]").onclick=()=>{let b={};if(i.querySelectorAll("[data-p]").forEach(v=>b[v.dataset.p]=+v.value),new Set(Object.values(b)).size!==r){o.textContent=a("tour.err.bad_places");return}h({places:b,game:i.querySelector("[data-g]").value})};let p=i.querySelector("[data-clear]");p&&(p.onclick=()=>h({clear:!0}))}function nr(e,t){if(!e.standings.length){t.innerHTML=`<div class="panel">${e.players.length?`<div class="tablewrap"><table class="adt"><thead><tr><th>#</th><th>${a("tour.player")}</th><th>${a("tour.regAt")}</th></tr></thead><tbody>${e.players.map((r,i)=>`<tr><td>${i+1}</td><td>${qe(r.bt)}${Oe(r.bt)} ${we(r.bt)}</td><td class="small muted">${Me(r.at)}</td></tr>`).join("")}</tbody></table></div>`:`<div class="empty">${a("tour.noPlayers")}</div>`}</div>`;return}let n=r=>e.prizes&&e.prizes[r-1]||"",s=e.status==="finished";t.innerHTML=`<section class="panel"><div class="tablewrap"><table class="adt tstand"><thead><tr><th>${a("tour.place")}</th><th>${a("tour.player")}</th><th class="n">${a("tour.seedL")}</th><th>${a("tour.reached")}</th>${e.format!=="se"?`<th class="n">${a("tour.pts")}</th>`:""}<th class="n">${a("tour.firstsShort")}</th><th class="hide-sm">${a("tour.prize")}</th></tr></thead><tbody>
    ${e.standings.map(r=>`<tr class="${s&&r.place<=3?"pz"+r.place:""}"><td>${s?r.place<=3?`<span class="medal m${r.place}">${r.place}</span>`:r.place:r.alive?'<span class="muted">—</span>':r.place}</td>
      <td>${qe(r.bt)}${Oe(r.bt)} ${we(r.bt)}</td><td class="n">#${r.seed}</td>
      <td>${r.alive?`<span class="tpill ts-running">${a("tour.playing")}</span> `:""}${r.round?Ia(e,r.round-1):r.stage==="group"?a("tour.groupL",{g:ka(r.group)})+(r.groupRank?` · ${a("tour.placeN",{n:r.groupRank})}`:""):a("tour.stg.swiss")}${r.lobbyPlace&&r.round?` <span class="muted small">· ${a("tour.placeInLobby",{n:r.lobbyPlace})}</span>`:""}</td>${e.format!=="se"?`<td class="n"><b>${r.points}</b></td>`:""}
      <td class="n">${r.firsts}/${r.played}</td><td class="hide-sm">${s&&n(r.place)?`<b class="tfund">${u(n(r.place))}</b>`:""}</td></tr>`).join("")}
  </tbody></table></div></section>${s?"":`<p class="muted small">${a("tour.tableNote")}</p>`}`}function sr(e,t){let n={create:"✚",edit:"✎",join:"＋",leave:"－",add:"＋",remove:"－",open:"🔓",close:"🔒",start:"▶",unstart:"↶",result:"✓",clear:"↺",finish:"🏆",cancel:"✕",reopen:"↻"};t.innerHTML=`<section class="panel tbox">${e.log.length?`<ul class="tlog">${e.log.map(s=>`<li><span class="tli">${n[s.type]||"•"}</span><div><b>${a("tour.ev."+s.type)}</b>${s.by?` <span class="muted">· ${B(s.by)}</span>`:""}${s.text?`<div class="small">${s.type==="finish"?u(a("tour.champion"))+": "+B(s.text):s.type==="add"||s.type==="remove"?B(s.text):u(s.type==="start"?a("tour.nPlayers",{n:s.text}):s.text)}</div>`:""}</div><span class="small muted nowrap">${Me(s.at)}</span></li>`).join("")}</ul>`:`<p class="muted">${a("adm.logEmpty")}</p>`}</section>`}function rr(e,t){wn(e,t)}async function wn(e,t){if(!t&&(T.innerHTML=`<div class="wrap"><main class="page tours"><a class="back" href="#/tournaments">← ${a("tour.all")}</a><header><h1>${a("tour.create")}</h1></header><div id="tbody"></div></main></div>`,t=f("#tbody"),!qa())){t.innerHTML=`<div class="panel empty">${a("tour.err.forbidden")}</div>`;return}let n=e||{title:"",size:16,advance:1,format:"se",lobbySize:4,points:[3,2,1,0],swissRounds:3,finalTop:!0,groupGames:2,groupAdvance:2,seeding:"mmr",map:"Survival Chaos Reborn 1.59a",prizes:[],sponsors:[],prizeFund:"",desc:"",rules:"",startAt:null,organizer:""},s=e&&!["upcoming","registration"].includes(e.status),r=c=>{if(!c)return"";let l=new Date(c),g=m=>String(m).padStart(2,"0");return`${l.getFullYear()}-${g(l.getMonth()+1)}-${g(l.getDate())}T${g(l.getHours())}:${g(l.getMinutes())}`},i=e?e.status:null,o=(c,l,g="ghost2")=>`<button type="button" class="btn ${g} sm" data-ta="${c}">${l}</button>`;t.innerHTML=`${e?`<section class="panel tbox tctl"><h3>${a("tour.state")}: ${ia(i)}</h3><div class="tctlb">
      ${i==="upcoming"||i==="cancelled"?o("open",a("tour.a.open")):""}${i==="registration"?o("close",a("tour.a.close")):""}
      ${i==="upcoming"||i==="registration"?o("start",a("tour.a.start",{n:e.players.length}),"primary"):""}
      ${i==="running"&&!e.rounds.some(c=>c.lobbies.some(l=>l.done))?o("unstart",a("tour.a.unstart")):""}
      ${i==="finished"?o("reopen",a("tour.a.reopen")):""}${i!=="finished"&&i!=="cancelled"?o("cancel",a("tour.a.cancel")):""}
      ${e.me&&e.me.canDelete?`<button type="button" class="btn ghost2 sm danger" data-ta="delete">${a("tour.a.delete")}</button>`:""}</div>
      <p class="terr" role="alert" id="tcerr"></p></section>`:""}
    <form class="panel tbox tform" id="tform"><h3>${a(e?"tour.settings":"tour.newT")}</h3>
      <label class="tf wide"><span>${a("tour.k.title")}</span><input name="title" maxlength="80" required value="${u(n.title)}" placeholder="Tournament November #1"></label>
      <label class="tf"><span>${a("tour.start")}</span><input name="startAt" type="datetime-local" value="${r(n.startAt)}"></label>
      <fieldset class="tfmt wide"${s?" disabled":""}><legend>${a("tour.k.format")}</legend>${["se","swiss","groups"].map(c=>`<label class="tfo"><input type="radio" name="format" value="${c}"${(n.format||"se")===c?" checked":""}><b>${a("tour.fmt."+c)}</b><span class="small muted">${a("tour.fmtDesc."+c)}</span></label>`).join("")}</fieldset>
      <label class="tf"><span>${a("tour.k.size")}</span><input name="size" type="number" min="2" max="128" step="1" value="${n.size||16}" ${s?"disabled":""}></label>
      <label class="tf"><span>${a("tour.k.lobbySize")}</span><select name="lobbySize" ${s?"disabled":""}>${[2,3,4].map(c=>`<option value="${c}"${(n.lobbySize||4)===c?" selected":""}>${a("tour.lobbyK",{k:c})}</option>`).join("")}</select></label>
      <label class="tf" data-for="se groups"><span>${a("tour.k.advance")}</span><select name="advance" ${s?"disabled":""} data-adv></select></label>
      <label class="tf" data-for="swiss"><span>${a("tour.k.tours")}</span><input name="swissRounds" type="number" min="1" max="12" value="${n.swissRounds||3}" ${s?"disabled":""}></label>
      <label class="tf tchk" data-for="swiss"><input name="finalTop" type="checkbox"${n.finalTop!==!1?" checked":""} ${s?"disabled":""}><span>${a("tour.k.finalTop")}</span></label>
      <label class="tf" data-for="groups"><span>${a("tour.k.groupGames")}</span><input name="groupGames" type="number" min="1" max="6" value="${n.groupGames||2}" ${s?"disabled":""}></label>
      <label class="tf" data-for="groups"><span>${a("tour.k.qual")}</span><select name="groupAdvance" ${s?"disabled":""} data-qual></select></label>
      <div class="tf wide" data-for="swiss groups"><span>${a("tour.k.pointsFull")}</span><div class="tpinputs" data-pts></div></div>
      <p class="tplanbox wide" id="tplan"></p>
      <label class="tf"><span>${a("tour.k.seeding")}</span><select name="seeding" ${s?"disabled":""}>${["mmr","random","order"].map(c=>`<option value="${c}"${n.seeding===c?" selected":""}>${a("tour.seed."+c)}</option>`).join("")}</select></label>
      <label class="tf"><span>${a("tour.k.map")}</span><input name="map" maxlength="60" value="${u(n.map||"")}"></label>
      <label class="tf"><span>${a("tour.organizer")}</span><input name="organizer" maxlength="32" value="${u(n.organizer||"")}" placeholder="Name#1234" list="tregs"></label>
      <label class="tf"><span>${a("tour.prizeFund")}</span><input name="prizeFund" maxlength="60" value="${u(n.prizeFund||"")}" placeholder="5000 ₽"></label>
      ${[1,2,3,4].map(c=>`<label class="tf"><span>${a("tour.prizeN",{n:c})}</span><input name="prize${c}" maxlength="80" value="${u((n.prizes||[])[c-1]||"")}"></label>`).join("")}
      <label class="tf wide"><span>${a("tour.sponsors")}</span><input name="sponsors" maxlength="300" value="${u((n.sponsors||[]).join(", "))}" placeholder="${a("tour.sponsorsPh")}"></label>
      <label class="tf wide"><span>${a("tour.about")}</span><textarea name="desc" rows="4" maxlength="3000">${u(n.desc||"")}</textarea></label>
      <label class="tf wide"><span>${a("tour.rules")}</span><textarea name="rules" rows="4" maxlength="3000">${u(n.rules||"")}</textarea></label>
      ${s?`<p class="muted small wide">${a("tour.lockedNote")}</p>`:""}
      <div class="tresa wide"><span class="terr" role="alert"></span><button class="btn primary" type="submit">${a(e?"adm.save":"tour.create")}</button></div></form>
    ${e&&(i==="upcoming"||i==="registration")?`<section class="panel tbox"><h3>${a("tour.participants")} · ${e.count}/${e.size}</h3>
      <form class="adrow" id="tadd"><input id="tbt" list="tregs" placeholder="${a("adm.btPh")}" autocomplete="off"><button class="btn ghost2" type="submit">${a("tour.addPlayer")}</button></form><p class="terr" id="taerr" role="alert"></p>
      <ul class="tplist">${e.players.map(c=>`<li>${qe(c.bt)}${Oe(c.bt)}${we(c.bt)}<span class="muted small">${Me(c.at)}</span><button type="button" class="linkbtn danger" data-rmp="${u(c.bt)}">${a("adm.remove")}</button></li>`).join("")}</ul></section>`:""}
    <datalist id="tregs">${[...Ze.values()].map(c=>`<option value="${u(c.bt)}">`).join("")}</datalist>`;let h=c=>{location.hash=`#/tournament/${c}/manage`,e&&+c===e.id&&ee.tournament(String(c),"manage")},p=f("#tform"),b=()=>{let c=(p.querySelector("[name=format]:checked")||{}).value||"se",l=+p.elements.lobbySize.value;p.querySelectorAll("[data-for]").forEach(R=>R.hidden=!R.dataset.for.split(" ").includes(c));let g=(R,V)=>{let L=+R.value||V;R.innerHTML=Array.from({length:l-1},(q,pe)=>`<option value="${pe+1}"${Math.min(L,l-1)===pe+1?" selected":""}>${a("tour.advN",{n:pe+1})}</option>`).join("")};g(p.querySelector("[data-adv]"),n.advance||1),g(p.querySelector("[data-qual]"),n.groupAdvance||2);let m=p.querySelector("[data-pts]"),w=[...m.querySelectorAll("input")].map(R=>+R.value);if(w.length!==l){let R=(w.length?null:n.points&&n.points.length===l?n.points:{2:[1,0],3:[2,1,0],4:[3,2,1,0]}[l])||{2:[1,0],3:[2,1,0],4:[3,2,1,0]}[l];m.innerHTML=R.map((V,L)=>`<label><span class="small muted">${a("tour.placeN",{n:L+1})}</span><input type="number" min="0" max="100" value="${V}" ${s?"disabled":""}></label>`).join("")}let $=Math.max(2,Math.min(128,+p.elements.size.value||2)),d=e&&e.count?e.count:$,k={format:c,lobbySize:l,advance:+p.elements.advance.value||1,swissRounds:+p.elements.swissRounds.value||3,finalTop:p.elements.finalTop.checked,groupGames:+p.elements.groupGames.value||2,groupAdvance:+p.elements.groupAdvance.value||1},y=kn(k,$);f("#tplan").innerHTML=`<b>${a("tour.planFor",{n:$})}:</b> ${Lt(y)} <span class="muted">· ${a("tour.lobbiesTotal",{n:y.reduce((R,V)=>R+V.lobbies,0)})}</span>${e&&e.count&&e.count!==$?`<br><span class="muted small">${a("tour.planNow",{n:e.count,p:Lt(kn(k,e.count))})}</span>`:""}`};p.addEventListener("input",b),p.addEventListener("change",b),b(),f("#tform").onsubmit=async c=>{c.preventDefault();let l=c.target,g=l.querySelector(".terr");g.textContent="";let m=$=>l.elements[$]?l.elements[$].value:"",w={title:m("title"),startAt:m("startAt")?new Date(m("startAt")).getTime():0,size:+m("size"),advance:+m("advance"),format:(l.querySelector("[name=format]:checked")||{}).value||"se",lobbySize:+m("lobbySize"),swissRounds:+m("swissRounds"),finalTop:!!(l.elements.finalTop&&l.elements.finalTop.checked),groupGames:+m("groupGames"),groupAdvance:+m("groupAdvance"),points:[...l.querySelectorAll("[data-pts] input")].map($=>+$.value||0),seeding:m("seeding"),map:m("map"),organizer:m("organizer").trim(),prizeFund:m("prizeFund"),prizes:[1,2,3,4].map($=>m("prize"+$)),sponsors:m("sponsors").split(",").map($=>$.trim()).filter(Boolean),desc:m("desc"),rules:m("rules")};if(w.title.trim().length<3){g.textContent=a("tour.err.short_title");return}try{let $=await Se("save",Object.assign({fields:w},e?{id:e.id}:{}));ie(a("tour.saved")),h($.id)}catch($){g.textContent=ra($)}},t.querySelectorAll("[data-ta]").forEach(c=>c.onclick=async()=>{let l=c.dataset.ta;if(["start","cancel","delete","unstart","reopen"].includes(l)&&c.dataset.sure!=="1"){c.dataset.sure="1",c.textContent=a("adm.sure")+" "+c.textContent;return}try{let g=await Se("action",{id:e.id,action:l});ie(a("tour.saved")),g.deleted?location.hash="#/tournaments":Ct(e.id,l==="start"?"bracket":"manage")}catch(g){f("#tcerr").textContent=ra(g)}});let v=f("#tadd");v&&(v.onsubmit=async c=>{c.preventDefault();let l=f("#tbt").value.trim();try{await Se("action",{id:e.id,action:"add",battletag:l}),ee.tournament(String(e.id),"manage")}catch(g){f("#taerr").textContent=ra(g)}}),t.querySelectorAll("[data-rmp]").forEach(c=>c.onclick=async()=>{try{await Se("action",{id:e.id,action:"remove",battletag:c.dataset.rmp}),ee.tournament(String(e.id),"manage")}catch(l){f("#taerr").textContent=ra(l)}})}let x={on:!1};(function(){try{let e=new URLSearchParams(location.search).get("design");(e==="new"||e==="old")&&C.set("design",e)}catch{}x.on=C.get("design")!=="old",x.skin=["map","red","white"].includes(C.get("skin"))?C.get("skin"):"red",document.documentElement.classList.toggle("d2",x.on),Bt()})();function Bt(){let e=document.documentElement;["red","white"].forEach(t=>e.classList.toggle(t,x.on&&x.skin===t)),x.on?e.setAttribute("data-theme",x.skin==="white"?"light":"dark"):je()}let _a=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function ir(e){C.set("design",e?"new":"old"),x.on=e;let t=()=>{document.documentElement.classList.toggle("d2",e),Bt(),xe(),Y()};document.startViewTransition&&!_a()?document.startViewTransition(t):t()}function or(e){C.set("skin",e),x.skin=e;let t=()=>{Bt(),xe(),Y()};document.startViewTransition&&!_a()?document.startViewTransition(t):t()}let lr={home:'<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',ladder:'<path d="M5 20V10M12 20V4M19 20v-7"/>',tournaments:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1.5A3.5 3.5 0 0 0 8 11M16 6h3v1.5A3.5 3.5 0 0 1 16 11M12 13v4M8.5 20h7"/>',matches:'<path d="M4 5h16v14H4zM4 9h16M9 13h6"/>',races:'<path d="M12 3 4 7v6c0 4 3.5 7 8 8 4.5-1 8-4 8-8V7z"/>',stats:'<path d="M4 19h16M7 16v-5M12 16V6M17 16v-8"/>',guide:'<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM17 7h2v13"/>',forum:'<path d="M4 5h12v9H8l-4 3zM20 9v10l-3-2h-6"/>'},dr=[["play",["home","ladder","tournaments","matches"]],["know",["races","stats","guide"]],["community",["forum"]]];function cr(e){let t=n=>`<a href="#/${n==="home"?"":n}" data-k="${n}">${x.on?`<svg viewBox="0 0 24 24" aria-hidden="true">${lr[n]||""}</svg>`:""}<span>${a("nav."+n)}</span></a>`;return x.on?dr.map(([n,s])=>`<div class="ngroup"><span class="nglabel">${a("d2.ng."+n)}</span>${s.map(t).join("")}</div>`).join(""):e.map(t).join("")}function ur(){let e=f("#lang");!e||!x.on||(e.innerHTML=`<span class="lseg"><b class="${E==="ru"?"on":""}">Русский</b><b class="${E==="en"?"on":""}">English</b></span>`)}function pr(){let e=document.querySelector(".top .tools");if(!e)return;let t=f("#design");t||(t=document.createElement("button"),t.id="design",t.type="button",t.onclick=()=>ir(!x.on)),x.on?(t.className="chipbtn designbtn",e.insertBefore(t,f("#lang"))):(t.className="designfab",document.body.appendChild(t)),t.innerHTML=x.on?`<span class="db-l">${a("d2.back")}</span><span class="db-s">${a("d2.backShort")}</span>`:`<span class="spark" aria-hidden="true">✦</span><span>${a("d2.try")}</span>`,t.title=x.on?a("d2.backHint"):a("d2.tryHint");let n=f("#skin");x.on?(n||(n=document.createElement("button"),n.id="skin",n.type="button",n.className="chipbtn skinbtn",n.onclick=()=>{let r=["red","white","map"];or(r[(r.indexOf(x.skin)+1)%r.length])}),e.insertBefore(n,t),n.innerHTML=`${a("d2.skin")}: <b>${a("d2.skins."+x.skin)}</b>`,n.title=a("d2.skinHint")):n&&n.remove();let s=f("#d2search");x.on?(s||(s=document.createElement("button"),s.id="d2search",s.type="button",s.className="d2search",document.querySelector(".top .wrap").insertBefore(s,f("#nav")),s.onclick=()=>Va()),s.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg><span>${a("d2.search")}</span><kbd>Ctrl K</kbd>`):s&&s.remove()}function mr(){let e=a("d2.heroTitle"),t=/^(\S+)\s+(.*?)(born)$/i.exec(e);return t?`${u(t[1])}<br><span class="nw">${u(t[2])}<span class="d2born">${u(t[3])}<img class="d2dragon" src="/assets/site-v1/art-cb8f6fd1929685e9/img/dragon.webp" alt="" width="520" height="421" decoding="async"></span></span>`:u(e)}function hr(){return`<section class="hero d2hero">
      <div class="wrap">
        <div class="d2intro">
          <h1 class="d2title">${mr()}</h1>
          <p class="lead">${a("d2.heroLead")}</p>
          <div class="cta"><a class="btn primary" href="#/ladder">${a("d2.ctaLadder")}</a><a class="btn ghost" href="#/tournaments">${a("nav.tournaments")}</a><button type="button" class="btn ghost" data-pal>${a("d2.findPlayer")}</button></div>
          <div class="facts" id="facts"><div><b>—</b><span>${a("hero.f.matches")}</span></div><div><b>—</b><span>${a("hero.f.players")}</span></div><div><b>—</b><span>${a("hero.f.today")}</span></div><div><b>—</b><span>${a("hero.f.avg")}</span></div></div>
        </div>
        <figure class="warmap" id="warmap" aria-label="${u(a("d2.lastBattle"))}"><div class="wm-board"></div><figcaption class="wm-cap">${a("d2.loadingBattle")}</figcaption></figure>
      </div>
    </section>
    <div class="wrap"><main class="page d2home">
      ${ua()}
      <div id="h-me"></div>
      <div class="d2row3">
        <article class="panel d2card" id="d2season"><h2>${a("d2.season")}</h2>${W()}</article>
        <article class="panel d2card" id="d2tour"><h2>${a("nav.tournaments")}</h2>${W()}</article>
        <article class="panel d2card" id="d2forum"><h2>${a("d2.forumNew")}</h2>${W()}</article>
      </div>
      <div class="d2chat">${tn()}</div>
      <div class="grid2">
        <section><div class="sec-h"><h2>${a("d2.leaders")}</h2><a href="#/ladder">${a("home.all")}</a></div><div class="panel tablewrap" id="h-top">${W()}</div></section>
        <div class="d2side">
          <section><div class="sec-h"><h2>${a("str.title")}</h2><a href="https://www.twitch.tv/directory/category/warcraft-iii" target="_blank" rel="noopener">${a("str.all")}</a></div><div class="panel strpanel" id="h-streams">${W()}</div></section>
          <section><div class="sec-h"><h2>${a("home.meta")}</h2><a href="#/stats">${a("nav.stats")}</a></div><div class="panel" id="h-meta">${W()}</div><p class="muted small">${a("home.metaNote",{n:3})}</p></section>
        </div>
      </div>
      <section><div class="sec-h"><h2>${a("d2.recent")}</h2><span class="seg" id="hrt"></span><a href="#/matches">${a("home.allm")}</a></div><div class="matches c2" id="h-recent">${W()}</div></section>
    </main></div>`}async function gr(){T.querySelectorAll("[data-pal]").forEach(t=>t.onclick=()=>Va()),Mn(f("#h-streams")).catch(()=>{let t=f("#h-streams");t&&(t.innerHTML=me())});let e=[];try{e=await oe(!0),await ue().catch(()=>null)}catch{}Y.current!=="home"||!x.on||(fr(e.find(t=>t.hasStats)||e[0]),(async()=>{let t=f("#d2season");if(t)try{let n=kt(Ie()),{to:s}=$t(n.y,n.q),r=await ln(n.y,n.q),{q:i}=cn(r.players);if(!t.isConnected)return;t.innerHTML=`<h2>${a("season.name",{q:n.q})} · ${n.y}</h2><p class="muted small">${Ua(s-Ie())}</p>
        ${i.length?`<ol class="d2top">${i.slice(0,5).map(o=>`<li><span class="d2r r${o.rank}">${o.rank}</span><a href="${A("player",o.tag)}">${B(o.tag)}</a>${we(o.tag)}<b class="num">${Math.round(o.pts)}</b></li>`).join("")}</ol>`:`<p class="muted">${a("season.noGames")}</p>`}
        <a class="d2more" href="#/ladder">${a("d2.seasonTable")}</a>`}catch{t.innerHTML=`<h2>${a("d2.season")}</h2><p class="muted">${a("d2.noData")}</p>`}})(),(async()=>{let t=f("#d2tour");if(t)try{let n=(await Se("list")).tournaments,s=n.find(i=>i.status==="running")||n.filter(i=>i.status==="registration").sort((i,o)=>(i.startAt||9e15)-(o.startAt||9e15))[0]||n.find(i=>i.status==="finished");if(!t.isConnected)return;if(!s){t.innerHTML=`<h2>${a("nav.tournaments")}</h2><p class="muted">${a("tour.none")}</p>`;return}let r=s.status==="registration"?Math.round(s.count/s.size*100):s.progress.total?Math.round(s.progress.done/s.progress.total*100):0;t.innerHTML=`<h2>${a("nav.tournaments")}</h2><a class="d2tlink" href="#/tournament/${s.id}">${ia(s.status)}<b>${u(s.title)}</b><span class="muted small">${bn(s)}</span>
        ${s.status==="finished"&&s.champion?`<span class="d2champ">${a("tour.champion")}: ${B(s.champion)}</span>`:`<span class="tprog"><span class="track"><i style="width:${r}%"></i></span><span class="small">${s.status==="registration"?`${s.count}/${s.size} ${a("tour.registered")} · ${Me(s.startAt)}`:a("tour.lobbiesPlayed",{a:s.progress.done,b:s.progress.total})}</span></span>`}</a>
        <a class="d2more" href="#/tournaments">${a("tour.all")}</a>`}catch{t.innerHTML=`<h2>${a("nav.tournaments")}</h2><p class="muted">${a("d2.noData")}</p>`}})(),(async()=>{let t=f("#d2forum");if(t)try{let n=await he("index");if(!t.isConnected)return;t.innerHTML=`<h2>${a("d2.forumNew")}</h2>${n.latest.length?`<ul class="d2forum">${n.latest.slice(0,5).map(s=>`<li><a href="${A("forum","t",s.topic,"p"+s.post)}">${u(s.title)}</a><span class="muted small">${B(s.bt)} · ${fe(s.at)}</span></li>`).join("")}</ul>`:`<p class="muted">${a("forum.noPosts")}</p>`}<a class="d2more" href="#/forum">${a("nav.forum")}</a>`}catch{t.innerHTML=`<h2>${a("d2.forumNew")}</h2><p class="muted">${a("d2.noData")}</p>`}})())}function fr(e){let t=f("#warmap");if(!t)return;if(!e){t.querySelector(".wm-cap").textContent=a("d2.noData");return}let n=[[70,70],[330,70],[330,330],[70,330]],s=[200,200],r=e.players.slice().sort((v,c)=>v.slot-c.slot).slice(0,4),i=v=>{let c=0;for(let l of String(v))c=(c*31+l.charCodeAt(0))%360;return c},o=[];r.forEach((v,c)=>{let[l,g]=n[c],m=n[(c+1)%4];o.push({d:`M${l} ${g} L${s[0]} ${s[1]}`,p:v,i:c}),o.push({d:`M${l} ${g} L${m[0]} ${m[1]}`,p:v,i:c})});let h=!_a(),p=`<svg viewBox="0 0 400 400" class="wm-svg" aria-hidden="true">
    ${o.map(v=>`<path d="${v.d}" class="wm-lane" style="--c:hsl(${i(v.p.tag)} 70% 62%)"/>`).join("")}
    ${h?o.map((v,c)=>[0,1,2].map(l=>`<circle r="${v.p.slot===e.winner?4.2:3.2}" class="wm-wave" style="--c:${v.p.slot===e.winner?"var(--gold)":`hsl(${i(v.p.tag)} 70% 62%)`}"><animateMotion dur="${(5+c%3).toFixed(1)}s" begin="${(l*1.7+c*.23).toFixed(2)}s" repeatCount="indefinite" path="${v.d}"/></circle>`).join("")).join(""):""}
    <circle cx="200" cy="200" r="20" class="wm-core"/></svg>`,b=(v,c)=>`<a class="wm-p c${c}${v.slot===e.winner?" win":""}" href="${A("player",v.tag)}" style="--c:hsl(${i(v.tag)} 70% 62%)">
      ${v.race?G(v.race,40,N(v.race)):`<span class="wm-ini">${u(ya(Te(v.tag)))}</span>`}
      <span class="wm-n"><b>${B(v.tag)}</b><small>${v.place?a("tour.placeN",{n:v.place}):v.result==="WIN"?a("match.win"):v.result==="LOSS"?a("match.loss"):""}${v.race?" · "+u(N(v.race)):""}</small></span>${v.slot===e.winner?'<span class="wm-crown" aria-hidden="true">♛</span>':""}</a>`;t.querySelector(".wm-board").innerHTML=p+r.map(b).join("")+`<a class="wm-mid" href="${A("match",e.id)}"><b>${u(De(e))}</b><span>${X(e.dur,e.durApprox)}</span></a>`,t.querySelector(".wm-cap").innerHTML=`${a("d2.lastBattle")} · ${la(new Date(e.t||Date.parse(e.start)).toISOString())} · <a href="${A("match",e.id)}">${a("d2.openMatch")}</a>`}let za=null;function Va(){if(za){za.input.focus();return}let e=document.activeElement,t=document.createElement("div");t.className="pal-wrap",t.innerHTML=`<div class="pal" role="dialog" aria-modal="true" aria-label="${u(a("d2.search"))}">
    <div class="pal-in"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg><input type="text" placeholder="${u(a("d2.palPh"))}" aria-label="${u(a("d2.search"))}" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div>
    <ul class="pal-res" role="listbox"></ul><p class="pal-hint small muted">${a("d2.palHint")}</p></div>`,document.body.appendChild(t);let n=t.querySelector("input"),s=t.querySelector(".pal-res"),r=[],i=0,o=null;Se("list").then(c=>{o=c.tournaments,p()}).catch(()=>{}),ue().then(p).catch(()=>{});function h(c){let l=c.trim().toLowerCase(),g=[],m=["home","ladder","tournaments","matches","races","stats","forum","guide"].map($=>({g:"page",label:a("nav."+$),href:"#/"+($==="home"?"":$)}));qa()&&m.push({g:"page",label:a("adm.title"),href:"#/admin"});let w=ca(l);return w&&H.list&&H.list.filter($=>($.src||"bot")===w.src&&String($.num).startsWith(w.num)).slice(0,4).forEach($=>g.push({g:"game",label:Ye[$.src]?De($):`${a("d2.game")} #${$.num}`,players:$.players.map(d=>d.tag),href:A("match",$.id)})),l&&(te||[]).filter($=>$.tag.toLowerCase().includes(l)).slice(0,6).forEach($=>g.push({g:"player",label:Te($.tag),sub:`#${$.rank} · MMR ${$.mmr} · ${$.wins}–${$.losses}`,href:A("player",$.tag),tag:$.tag})),l&&o&&o.filter($=>$.title.toLowerCase().includes(l)).slice(0,3).forEach($=>g.push({g:"tour",label:$.title,sub:a("tour.st."+$.status),href:"#/tournament/"+$.id})),l&&Object.keys(D.races||{}).filter($=>N($).toLowerCase().includes(l)).slice(0,4).forEach($=>g.push({g:"race",label:N($),href:A("race",$),race:$})),m.filter($=>!l||$.label.toLowerCase().includes(l)).forEach($=>g.push($)),l&&!w&&g.push({g:"forum",label:a("d2.searchForum",{q:c}),href:A("forum","search",c.trim())}),g.slice(0,14)}function p(){r=h(n.value),i>=r.length&&(i=Math.max(0,r.length-1));let c="";s.innerHTML=r.length?r.map((g,m)=>{let w=g.g!==c?`<li class="pal-g" role="presentation">${a("d2.pg."+g.g)}</li>`:"";return c=g.g,`${w}<li role="option" id="pal-${m}" aria-selected="${m===i}" data-i="${m}">${g.race?G(g.race,24):""}<span><b>${g.tag?B(g.tag):u(g.label)}</b>${g.players?`<small>${g.players.map($=>B($)).join(", ")}</small>`:g.sub?`<small>${u(g.sub)}</small>`:""}</span>${g.tag?we(g.tag):""}</li>`}).join(""):`<li class="pal-empty">${a("d2.palNone")}</li>`,n.setAttribute("aria-activedescendant",r.length?"pal-"+i:"");let l=s.querySelector('[aria-selected="true"]');l&&l.scrollIntoView({block:"nearest"})}let b=c=>{let l=r[c];l&&(v(),location.hash=l.href)};function v(){t.remove(),za=null,e&&e.focus&&e.focus()}n.addEventListener("input",()=>{i=0,p()}),n.addEventListener("keydown",c=>{c.key==="ArrowDown"?(c.preventDefault(),i=Math.min(r.length-1,i+1),p()):c.key==="ArrowUp"?(c.preventDefault(),i=Math.max(0,i-1),p()):c.key==="Enter"?(c.preventDefault(),b(i)):c.key==="Escape"?(c.preventDefault(),v()):c.key==="Tab"&&c.preventDefault()}),s.addEventListener("click",c=>{let l=c.target.closest("[data-i]");l&&b(+l.dataset.i)}),s.addEventListener("mousemove",c=>{let l=c.target.closest("[data-i]");l&&+l.dataset.i!==i&&(i=+l.dataset.i,s.querySelectorAll("[data-i]").forEach(g=>g.setAttribute("aria-selected",+g.dataset.i===i)))}),t.addEventListener("mousedown",c=>{c.target===t&&v()}),za={input:n,close:v},p(),n.focus()}let ve={el:null,timer:0,link:null};function vr(e){let t=(()=>{try{return decodeURIComponent((e.getAttribute("href")||e.dataset.go||"").split("/")[2]||"")}catch{return""}})();if(!t)return;let n=te&&te.find(g=>z(g.tag,t)),s=(H.list||[]).filter(g=>g.players.some(m=>z(m.tag,t))).slice(0,6),r=s.map(g=>{let m=g.players.find(w=>z(w.tag,t));return m.result==="WIN"?'<i class="fw">W</i>':m.result==="LOSS"?'<i class="fl">L</i>':"<i>·</i>"}).join(""),i=Be&&Be.get(t.toLowerCase()),o=i?Object.entries(i).sort((g,m)=>m[1].n-g[1].n).slice(0,3):[];if(!n&&!s.length)return;let h=ve.el||(ve.el=Object.assign(document.createElement("div"),{className:"hcard",role:"tooltip"}));h.innerHTML=`<div class="hc-h"><b>${B(t,n&&n.cc)}</b>${we(t)}<span class="muted small">${u(Pe(t))}</span></div>
    ${n?`<div class="hc-s"><div><b class="num">#${n.rank}</b><span>${a("tour.place")}</span></div><div><b class="num">${n.mmr}</b><span>MMR</span></div><div><b class="num">${n.wins}–${n.losses}</b><span>${a("ladder.wl")}</span></div><div><b class="num">${j(n.wr)}</b><span>${a("ladder.wr")}</span></div></div>`:""}
    ${o.length?`<div class="hc-r">${o.map(([g,m])=>`<span title="${u(N(g))}">${G(g,24)}<small>${m.n}</small></span>`).join("")}</div>`:""}
    ${r?`<div class="hc-f"><span class="muted small">${a("d2.form")}</span>${r}</div>`:""}`,document.body.appendChild(h);let p=(e.querySelector(".who")||e).getBoundingClientRect(),b=h.offsetWidth,v=h.offsetHeight,c=p.left,l=p.bottom+8;c+b>innerWidth-12&&(c=innerWidth-b-12),l+v>innerHeight-12&&(l=p.top-v-8),h.style.left=Math.max(12,c)+"px",h.style.top=Math.max(12,l)+"px",h.classList.add("on")}function Ka(){clearTimeout(ve.timer),ve.link=null,ve.el&&ve.el.classList.remove("on")}document.addEventListener("mouseover",e=>{if(!x.on||!matchMedia("(hover: hover)").matches)return;let t=e.target.closest&&(e.target.closest('a[href^="#/player/"]')||e.target.closest('tr[data-go^="#/player/"]'));!t||t===ve.link||(Ka(),ve.link=t,ve.timer=setTimeout(()=>{ve.link===t&&t.isConnected&&vr(t)},320))}),document.addEventListener("mouseout",e=>{ve.link&&!(e.relatedTarget&&ve.link.contains(e.relatedTarget))&&(e.target.closest&&(e.target.closest('a[href^="#/player/"]')||e.target.closest('tr[data-go^="#/player/"]')))===ve.link&&Ka()}),window.addEventListener("scroll",Ka,{passive:!0}),window.addEventListener("hashchange",Ka);let Et={h:"",l:"ladder",t:"tournaments",m:"matches",r:"races",s:"stats",f:"forum"},xa=0;document.addEventListener("keydown",e=>{if(!x.on)return;let t=/INPUT|TEXTAREA|SELECT/.test(e.target&&e.target.tagName||"")||e.target&&e.target.isContentEditable;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault(),Va();return}if(!(t||e.ctrlKey||e.metaKey||e.altKey)){if(e.key==="/"){e.preventDefault(),Va();return}if(e.key==="?"){e.preventDefault(),br();return}if(e.key==="g"){xa=Date.now();return}xa&&Date.now()-xa<1200&&Et[e.key]!=null&&(xa=0,location.hash="#/"+Et[e.key])}});function br(){if(f(".keys-wrap"))return;let e=document.activeElement,t=document.createElement("div");t.className="pal-wrap keys-wrap",t.innerHTML=`<div class="pal keys" role="dialog" aria-modal="true" aria-label="${u(a("d2.keys"))}"><h2>${a("d2.keys")}</h2><dl>
    <div><dt><kbd>Ctrl</kbd> <kbd>K</kbd> ${a("d2.or")} <kbd>/</kbd></dt><dd>${a("d2.search")}</dd></div>
    ${Object.entries(Et).map(([s,r])=>`<div><dt><kbd>g</kbd> <kbd>${s}</kbd></dt><dd>${a("nav."+(r||"home"))}</dd></div>`).join("")}
    <div><dt><kbd>?</kbd></dt><dd>${a("d2.keys")}</dd></div></dl><button type="button" class="btn ghost2">${a("d2.close")}</button></div>`,document.body.appendChild(t);let n=()=>{t.remove(),e?.focus?.()};t.querySelector("button").onclick=n,t.querySelector("button").focus(),t.addEventListener("mousedown",s=>{s.target===t&&n()}),t.addEventListener("keydown",s=>{s.key==="Tab"&&(s.preventDefault(),t.querySelector("button").focus()),(s.key==="Escape"||s.key==="?")&&n()})}async function kr(){if(Ge.data&&Date.now()-Ge.at<6e4)return Ge.data;let t=await(await Je("/streams/list",{cache:"no-store"})).json();if(!Array.isArray(t.streams))throw new Error("invalid_stream_response");return Ge.data=t,Ge.at=Date.now(),t}let Ge={data:null,play:!1},Sn='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.3 3 3 6.4v13.3h4.6V22h2.6l2.4-2.3h3.7l5-4.9V3zm15.4 11.1-2.9 2.8h-4.6l-2.4 2.3v-2.3H5.9V4.7h13.8z"/><path d="M16.9 7.6h-1.7v4.9h1.7zm-4.6 0h-1.7v4.9h1.7z"/></svg>',$r='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/></svg>',yr=e=>e==="youtube"?$r:Sn;function An(e,t){return e.avatar&&Ce(e.avatar)?`<img class="${t}" src="${u(Ce(e.avatar))}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<span class="${t} strini">${u((e.name||"?").slice(0,1).toUpperCase())}</span>`}function wr(){let e=new Set([location.hostname]);try{for(let t of Array.from(location.ancestorOrigins||[]))e.add(new URL(t).hostname)}catch{}return[...e].filter(Boolean).map(t=>"parent="+encodeURIComponent(t)).join("&")}function Zr(e){let t=Math.max(1,Math.round((Date.now()-e)/6e4));return t<60?`${t} ${E==="ru"?"мин":"min"}`:`${Math.floor(t/60)} ${E==="ru"?"ч":"h"} ${t%60} ${E==="ru"?"мин":"min"}`}async function Mn(e){if(!e)return;let t=await kr(),n=(t.streams||[]).filter(Boolean);if(!n.length){e.innerHTML=`<div class="empty">${a("str.empty")}</div>`;return}let s=n.filter(p=>p.platform==="twitch"&&p.channel),r=s.find(p=>p.live)||s[0]||null,i=()=>{if(!r)return"";let p=!!location.hostname&&location.protocol==="https:";if(p&&(r.live||Ge.play))return`<div class="strplayer"><iframe src="${`https://player.twitch.tv/?channel=${encodeURIComponent(r.channel)}&${wr()}&muted=true&autoplay=${r.live?"true":"false"}`}" title="${u(r.name)} — Twitch" allowfullscreen allow="autoplay; fullscreen" loading="lazy"></iframe></div>`;let b=r.live&&r.thumb&&Ce(r.thumb)?`style="background-image:url(${u(JSON.stringify(Ce(r.thumb)))})"`:"";return`<div class="strplayer strcover${r.live?" on":""}" ${b}>
        <div class="strcov-in">
          ${An(r,"strava big")}
          <div class="strcov-t"><b>${u(r.name)}</b>
            ${r.live?`<span class="strlive">${a("str.liveLead")}${r.viewers!=null?" · "+a("str.viewers",{n:r.viewers}):""}</span>${r.title?`<span class="strtitle">${u(r.title)}</span>`:""}`:`<span class="strtitle">${u(r.note||a(r.unknown??t.unknown?"str.unknownLead":"str.offlineLead"))}</span>`}</div>
          <div class="strbtns">${p?`<button type="button" class="btn primary strplay" data-strplay><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>${a("str.watch")}</button>`:""}
            <a class="btn ghost strtw" href="${u(Ce(r.url))}" target="_blank" rel="noopener">${Sn}${a("str.openTwitch")}</a></div>
        </div>
      </div>`},o=p=>`<a class="strrow${p.live?" on":""}${p===r?" cur":""}" href="${u(Ce(p.url))}" target="_blank" rel="noopener">
      ${An(p,"strava")}
      <span class="strn"><b>${u(p.name)}</b><small>${p.live?u(p.title||""):u(p.note||(p.auto?a("str.found"):p.platform==="twitch"?"twitch.tv/"+p.channel:p.url.replace(/^https:\/\/(www\.)?/,"")))}</small></span>
      <span class="strst">${p.live?`<span class="strdot"></span>${p.viewers!=null?a("str.viewers",{n:p.viewers}):a("str.live")}`:`<span class="muted small">${a(p.unknown??t.unknown?"str.unknown":"str.offline")}</span>`}</span>
      <span class="strpf ${u(p.platform)}">${yr(p.platform)}</span>
    </a>`;e.innerHTML=`${i()}
    <div class="strlist">${n.map(o).join("")}</div>
    <p class="muted small strjoin">${a("str.join")}</p>`;let h=e.querySelector("[data-strplay]");h&&(h.onclick=()=>{Ge.play=!0,Mn(e)})}async function Sr(e){let t=((await ce("streamers")).list||[]).map(r=>Object.assign({},r)),n=["twitch","youtube","kick"],s=()=>{e.innerHTML=`<div class="sec-h"><h2>${a("adm.st.title")}</h2></div><p class="muted small">${a("adm.st.hint")}</p>
      <section class="panel adbox adst">
        ${t.map((i,o)=>`<div class="strow" data-i="${o}"><span class="strnum">${o+1}</span>
          <label class="tf"><span>${a("adm.st.platform")}</span><select data-f="platform">${n.map(h=>`<option value="${h}"${h===i.platform?" selected":""}>${h==="other"?"—":h[0].toUpperCase()+h.slice(1)}</option>`).join("")}</select></label>
          <label class="tf"><span>${a("adm.st.channel")}</span><input data-f="channel" maxlength="60" value="${u(i.channel||i.url||"")}" placeholder="${a("adm.st.channelPh")}"></label>
          <label class="tf"><span>${a("adm.st.name")}</span><input data-f="name" maxlength="40" value="${u(i.name||"")}"></label>
          <label class="tf"><span>${a("adm.st.note")}</span><input data-f="note" maxlength="120" value="${u(i.note||"")}" placeholder="${a("adm.st.notePh")}"></label>
          <span class="stbtn">${o?`<button type="button" class="btn ghost2 small" data-up title="${a("adm.st.up")}">↑</button>`:""}<button type="button" class="btn ghost2 small" data-del title="${a("adm.st.del")}">✕</button></span></div>`).join("")||`<p class="muted">${a("str.empty")}</p>`}
        <div class="adsave"><button type="button" class="btn ghost2" data-add>+ ${a("adm.st.add")}</button><span class="aderr" role="alert"></span><button type="button" class="btn primary" data-save>${a("adm.save")}</button></div>
      </section>`;let r=()=>e.querySelectorAll(".strow").forEach(i=>{let o=t[+i.dataset.i];i.querySelectorAll("[data-f]").forEach(h=>{o[h.dataset.f]=h.value.trim()})});e.querySelectorAll(".strow").forEach(i=>{let o=+i.dataset.i,h=i.querySelector("[data-del]");h&&(h.onclick=()=>{r(),t.splice(o,1),s()});let p=i.querySelector("[data-up]");p&&(p.onclick=()=>{r(),[t[o-1],t[o]]=[t[o],t[o-1]],s()})}),e.querySelector("[data-add]").onclick=()=>{r(),t.push({platform:"twitch",channel:"",name:"",note:""}),s()},e.querySelector("[data-save]").onclick=async()=>{r();let i=t.map(o=>/^https:\/\//i.test(o.channel)&&!/twitch\.tv|kick\.com|youtube\.com/i.test(o.channel)?Object.assign({},o,{url:o.channel,channel:""}):o);try{t=(await ce("streamers",{list:i})).list.map(o=>Object.assign({},o)),Ge.data=null,ie(a("adm.st.saved")),s()}catch(o){e.querySelector(".aderr").textContent=ke(o)}}};s()}function xe(){document.documentElement.lang=E,ls();let e=ne();f("#nav").innerHTML=cr(["home","ladder","matches","tournaments","stats","races","forum"]),pr();let t=f("#login"),n=f("#userchip");if(t){let r=!Z.user&&(Z.available||!1);t.hidden=!r,t.textContent=a("cab.bnetShort"),t.href=Zt()}let s=f("#adminbtn");!s&&n&&(s=document.createElement("a"),s.id="adminbtn",s.className="chipbtn adminbtn",s.href="#/admin",n.parentNode.insertBefore(s,n)),s&&(s.hidden=!qa(),s.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/></svg><span>${a("adm.short")}</span>`,s.title=a("adm.title")),n&&(n.hidden=!Z.user,Z.user&&(n.href=A("player",Z.user.battletag),n.innerHTML=`<span class="dot-me on"></span>${B(Z.user.battletag)}`,n.title=a("cab.myProfile"))),f("#lang").textContent=a("langBtn"),f("#lang").title=a("langTitle"),f("#lang").setAttribute("aria-label",a("langTitle")),f("#theme").innerHTML={system:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',light:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',dark:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>'}[$e],f("#theme").title=a("theme."+$e),f("#theme").setAttribute("aria-label",a("theme."+$e)),ur(),f("#foot").innerHTML=`<span>${a("common.footer")}</span><span class="links">
    <a href="#/guide">${a("nav.guide")}</a>
    <a href="https://discord.gg/y9JuVjhJZA" target="_blank" rel="noopener">${a("common.discord")}</a>
    <a href="https://w3ladder.net/exports/daily/" target="_blank" rel="noopener">${a("common.exports")}</a>
    <a href="https://screborn.uk/" target="_blank" rel="noopener">screborn.uk</a></span>`,Rn()}function Rn(){let e={match:"matches",player:"ladder",race:"races",tournament:"tournaments"}[Y.current]||Y.current,t=f("#adminbtn");t&&(Y.current==="admin"?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")),document.querySelectorAll("#nav a").forEach(n=>{n.dataset.k===e?n.setAttribute("aria-current","page"):n.removeAttribute("aria-current")})}function Y(){let e=location.hash.replace(/^#\/?/,"");if(/^g-/.test(e))return;let[t,...n]=e.split("/").map(i=>{try{return decodeURIComponent(i)}catch{return i}}),s={"":"home",ladder:"ladder",matches:"matches",match:"match",player:"player",races:"races",race:"race",stats:"stats",guide:"guide",me:"me",forum:"forum",admin:"admin",tournaments:"tournaments",tournament:"tournament"}[t]||"home";Y.current=s,H.onUpdate=null,Rn();let r={ladder:a("nav.ladder"),matches:a("nav.matches"),match:a("nav.matches"),player:n[0]||"",races:a("nav.races"),race:n[0]&&D.races[n[0]]?N(n[0]):a("nav.races"),stats:a("nav.stats"),guide:a("nav.guide"),me:a("nav.me"),forum:a("nav.forum"),admin:a("adm.title"),tournaments:a("nav.tournaments"),tournament:a("nav.tournaments")};document.title=s==="home"?"W3 Ladder — Survival Chaos Reborn":`${r[s]} — W3 Ladder`,window.scrollTo(0,0),Promise.resolve(ee[s](...n)).catch(()=>{Y.current===s&&(T.innerHTML='<div class="wrap"><main class="page">'+me()+"</main></div>")})}Y.current="home",document.addEventListener("click",e=>{let t=e.target.closest("tr[data-go]");t&&!e.target.closest("a,button")&&(location.hash=t.dataset.go)}),document.addEventListener("keydown",e=>{let t=e.target.closest&&e.target.closest("tr[data-go]");t&&e.key==="Enter"&&(location.hash=t.dataset.go)}),f("#lang").onclick=()=>{E=E==="ru"?"en":"ru",C.set("lang",E),xe(),Y()},f("#theme").onclick=()=>{$e=$a[($a.indexOf($e)+1)%3],C.set("theme",$e),je(),xe()},window.addEventListener("hashchange",()=>{x.on&&document.startViewTransition&&!_a()?document.startViewTransition(Y):Y()});let Ut=0;new MutationObserver(()=>{Ut||(Ut=requestAnimationFrame(()=>{Ut=0,ws(T),et.hydrate(document)}))}).observe(document.body,{childList:!0,subtree:!0}),setInterval(()=>{if(Xt(),!document.hidden&&["home","matches"].includes(Y.current)&&!(document.activeElement&&/INPUT|SELECT/.test(document.activeElement.tagName))){if(H.loading&&!H.done)return;H.loading=null,te=null;try{sessionStorage.removeItem("lb")}catch{}oe().then(()=>{Y.current==="home"&&ee.home()}).catch(()=>{})}},12e4),Promise.allSettled([$s(),ys(),Xt(),un()]).then(()=>{xe(),/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||"")||Y()}),setTimeout(()=>{ue().catch(()=>{}),oe().catch(()=>{})},300),document.addEventListener("error",e=>{let t=e.target;t?.matches?.("img.cflag")&&(t.hidden=!0)},!0),xe(),Y()})();})();
