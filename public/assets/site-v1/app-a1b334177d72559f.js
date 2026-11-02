(()=>{var gi={tour:{title:"Tournaments",sub:"Brackets, results and past tournaments",create:"Create tournament",all:"All tournaments",none:"No tournaments yet.",notFound:"Tournament not found.",noService:"Tournaments will work once the auth service (with tournaments.js) is installed on the server.",f:{all:"All",running:"Live",registration:"Registration",finished:"Finished"},st:{registration:"Registration",upcoming:"Upcoming",running:"Live",finished:"Finished",cancelled:"Cancelled"},tabs:{info:"Info",bracket:"Bracket",table:"Standings",log:"Log",manage:"Manage"},se:"Single Elimination",lobby4:"4-player lobbies",adv2short:"top 2 advance",nPlayers:"{n} players",registered:"registered",lobbiesPlayed:"{a} / {b} lobbies played",k:{format:"Bracket",players:"Players",games:"Games",advance:"Advance",rounds:"Rounds",seeding:"Seeding",map:"Map",title:"Title",size:"Max players",lobbySize:"Players per lobby",tours:"Rounds",finalTop:"Final for the best after the rounds",groupGames:"Games per group",qual:"Qualify from group",points:"Points per place",pointsFull:"Points per lobby place (1st, 2nd, …)"},advN:"{n} per lobby",seed:{mmr:"by MMR",random:"random",order:"sign-up order"},champion:"Champion",firsts:"first places",firstsShort:"1st places",seedL:"seed",daysShort:"d",lasted:"duration",path:"Road to the title",gameN:"game #{n}",placeN:"{n} place",beat:"opponents",allPlaces:"All {n} places",prizewinners:"Prize winners",medal:{"1":"Gold","2":"Silver","3":"Bronze"},final:"Final",round:"Round {n}",ofRounds:"of {n}",lobbiesLeft:"Lobbies left to play: {n}",openBracket:"Open bracket",regOpen:"Registration open",startsAt:"Starts {d}",noDate:"Start date TBA",in:"in {d}",join:"Join",leave:"Leave",youIn:"You are in",full:"Full",loginToJoin:"Sign in with Battle.net to join.",participants:"Players",dates:"Dates",start:"Start",end:"End",created:"created {d}",startedAt:"started {d}",organizer:"Organizer",prizeFund:"Prize fund",noPrizes:"No prizes listed.",sponsors:"Sponsors",about:"About",rules:"Rules",noBracket:"The bracket appears after the start: {n} rounds, {l} lobbies in the first.",lobbiesN:"{n} lobbies",waiting:"waiting",pending:"not played",tbd:"Awaiting winners",bracketHint:"Green players advance ({n} per lobby). Game numbers link to the match page.",enterResult:"Enter result",editResult:"Edit result",resHint:"Pick each player's place. If the next round has no results yet, it is rebuilt.",gameNum:"Game number",clearResult:"Reset",place:"Place",player:"Player",reached:"Reached",prize:"Prize",playing:"playing",placeInLobby:"{n} in lobby",tableNote:"Final places appear after the final. Eliminated players are already placed.",regAt:"Joined",noPlayers:"Nobody has joined yet.",ev:{create:"Tournament created",edit:"Settings changed",join:"Joined",leave:"Left",add:"Player added",remove:"Player removed",open:"Registration opened",close:"Registration closed",start:"Tournament started",unstart:"Start undone",result:"Lobby result",clear:"Result reset",finish:"Tournament finished",cancel:"Tournament cancelled",reopen:"Reopened for edits"},state:"State",settings:"Tournament settings",newT:"New tournament",a:{open:"Open registration",close:"Close registration",start:"Start ({n} players)",unstart:"Undo start",reopen:"Reopen for edits",cancel:"Cancel tournament",delete:"Delete"},planNote:"After the start: lobbies per round {p} ({n} rounds). Snake seeding keeps strong players apart.",prizeN:"Prize for place {n}",sponsorsPh:"comma-separated",lockedNote:"Size, seeding and advance cannot change after the start.",addPlayer:"Add",saved:"Saved",err:{not_signed_in:"Sign in with Battle.net.",forbidden:"Only the site team can do this.",closed:"Registration is closed.",full:"All slots are taken.",muted:"You are muted and cannot join.",short_title:"Title is too short.",bad_state:"Not available right now.",few_players:"At least 2 players are needed.",has_results:"Results exist — cannot undo the start.",bad_places:"Places must be unique: 1, 2, 3, 4.",next_has_results:"The next round already has results — reset them first.",bad_battletag:"Enter a full BattleTag, e.g. Name#1234.",already:"Already registered.",size_too_small:"More players are registered than slots.",preview:"Changes are not saved in the preview.",other:"Something went wrong. Try again."},fmt:{se:"Single Elimination",swiss:"Swiss",groups:"Groups + playoff"},fmtDesc:{se:"Knockout: the best of each lobby advance until the final.",swiss:"Everyone plays every round. Points per place; each round groups players with similar points.",groups:"Groups play several games among themselves; the best go to a knockout playoff."},toursN:"{n} rounds",lobbyK:"{k}-player lobbies",finalTopK:"top-{k} final",groupsOf:"groups of {k}",gamesN:"{n} games per group",qualN:"top {n} qualify",stg:{se:"Round",final:"Final",swiss:"Round",group:"Groups, game"},tourN:"Round {n}",groupGame:"Groups · game {n}",playoffN:"Playoff · round {n}",roundOf:"stage {a} of {b}",groupL:"Group {g}",gamesPlayed:"{a}/{b} games",pts:"Pts",bye:"advances without playing",noBracket2:"The bracket appears after the start. Plan: {p}.",hintSwiss:"Points per place: {p}. Each next round is built by points — leaders face leaders.",hintGroups:"Top {q} of each group by points go to the playoff. In the playoff, {n} per lobby advance.",planFor:"Plan for {n} players",lobbiesTotal:"lobbies in total: {n}",planNow:"Registered now {n}: {p}"},d2:{try:"New design",tryHint:"Preview the new site design (beta). One click to switch back.",back:"Back to old design",backShort:"Old design",backHint:"Return to the previous look",ng:{play:"Play",know:"Learn",community:"Community"},search:"Search",palPh:"Player, game number, tournament, race or page",palHint:"↑↓ to pick, Enter to open, Esc to close",palNone:"Nothing found. Try the name without #number.",pg:{game:"Games",player:"Players",tour:"Tournaments",race:"Races",page:"Pages",forum:"Forum"},game:"Game",searchForum:"Search the forum for “{q}”",heroTitle:"Survival Chaos Reborn",heroLead:"Four bases, waves to the centre, one survivor. Ladder, seasons, tournaments and a breakdown of every Survival Chaos Reborn game hosted in Ladder mode.",ctaLadder:"Season ladder",findPlayer:"Find a player",lastBattle:"Last battle",loadingBattle:"Loading the last battle…",openMatch:"open match",season:"Season",seasonTable:"Full season table",forumNew:"New on the forum",leaders:"All-time leaders",recent:"Recent battles",noData:"No data yet.",form:"Form",skin:"Style",skins:{red:"Red",white:"Light",map:"Blue"},skinHint:"Choose the site style",keys:"Keyboard shortcuts",or:"or",close:"Close",discord:{title:"Our Discord",text:"Find teammates, arrange games, follow tournaments and map news — the whole Survival Chaos community in one place.",join:"Join",p1:"Find a game",p2:"Tournaments",p3:"News"}},str:{title:"Survival Chaos streamers",all:"Twitch",live:"Live",offline:"Offline",viewers:"{n} viewers",watch:"Watch the stream",openTwitch:"Open on Twitch",offlineLead:"Offline right now — follow so you never miss a stream.",liveLead:"Live now",since:"live for {t}",previewNote:"The Twitch player does not run in the preview — on w3battle.net the stream plays right on the home page.",empty:"No streamers yet.",unknown:"Channel",unknownLead:"Could not check whether the stream is live. Open the channel on Twitch.",previewLead:"The preview cannot check the stream. On w3battle.net the status and the stream itself show right here.",found:"found automatically",join:"Streaming Survival Chaos? Message the admins and we will add you.",prev:"Previous streamer",next:"Next streamer",of:"{a} of {b}",watchOffline:"Open the player",openChannel:"Open the channel"},kb:{sec:{races:"Races",artifacts:"Artifacts",ultimates:"Ultimates",misc:"General"},tab:{overview:"Overview",fort:"Fortress",towers:"Towers",bonuses:"Bonuses",units:"Units",heroes:"Heroes",stats:"Statistics"},h:{desc:"Race description",spells:"Fortress spells",magic:"Magic",fortLv:"Fortress levels",auras:"Auras",baseUp:"Base upgrades",tower:"Tower",towerUp:"Tower upgrades",bonusPicker:"Bonus picker",bonusBld:"Bonus buildings",barracks:"Barracks levels",units:"Units",heroes:"Heroes",skills:"Skills",upgrades:"Upgrades",recipes:"Recipe",usedIn:"Used in",ultSpells:"Spells",requires:"Requires",damage:"Damage by armor type",damageHint:"Percent of damage dealt: row is the attack type, column is the armor type.",bounty:"Kill bounty",triggers:"Late game",triggersHint:"From minute 70 the map weakens buildings and strengthens units.",shrines:"Shrines",shrineTimes:"Shrines open: tier 1 [Q] at once, tier 2 [E] at minute 20, tier 3 [W] at minute 40.",neutrals:"Neutral buildings",level:"Level {n}",tier:"Tier {n}",allRaces:"All races",race:"Race"},s:{cost:"Cost",hp:"Hit points",mp:"Mana",def:"Armor",atk:"Damage",range:"Range",baseSpeed:"Base attack speed",speed:"Attack cooldown",bounty:"Bounty",reg:"regen",weapon:"Attack",str:"Strength",agi:"Agility",int:"Intelligence",main:"primary",perLv:"per level",lv:"Lv",cd:"Cooldown",mana:"Mana",area:"Area",castRange:"Cast range",time:"Time",gold:"Gold",targets:"Targets",tags:"Traits",minute:"Minute",bArmor:"Buildings: armor",uMs:"Units: speed",uDmg:"Units: damage",sec:"s"},atk:{normal:"Normal",pierce:"Pierce",siege:"Siege",magic:"Magic",chaos:"Chaos",hero:"Hero",spells:"Spells"},def:{small:"Light",medium:"Medium",large:"Heavy",fort:"Fortified",normal:"Normal",hero:"Hero",divine:"Divine",none:"Unarmored"},weapon:{normal:"melee",missile:"missile",msplash:"splash missile",mbounce:"bouncing missile",instant:"instant",_:"none"},bounty:{melee:"Melee",range:"Ranged",mage:"Mage",siege:"T2 melee",air:"Air",summon:"Summon",catapult:"Catapult",hero:"Hero",su:"Special unit",tower:"Tower",fort:"Fortress",barracks:"Barracks"},note:"Data comes from the Survival Chaos Reborn {v} map. Names and descriptions are as in the game.",loading:"Loading map data…",none:"No data"},pool:{label:"Rating",hint:"The W3Battle and W3Champions ratings are counted separately",ladder:"W3Battle",w3c:"W3Champions"},lab:{note:"Test page: the knowledge base and statistics laid out like screborn.uk, from our data",noData:"No games with full statistics yet",metrics:"Metrics",places:"Places",min:"Min. picks",sort:"Sort by",s:{wr:"Win rate",pick:"Pick rate",place:"Avg place"},allRaces:"All races data",byMmr:"Matches by average lobby MMR",byRace:"Data by race",pick:"Pick rate",wr:"Win rate",eff:"Win rate against the race",place:"Place {n}",pickHint:"Pick rate: share of games where the race was picked. {n} picks in all.",bonuses:"Bonuses",vs:"Effectiveness vs races",k:{matches:"Matches with statistics",first:"First match",last:"Last match",dur:"Average match duration",mmr:"Average match MMR"},misc:"Misc",allRacesCol:"All races",shrineTimes:"Shrine timings",shrineSpells:"Shrine abilities",noMisc:"There is no general data for v{v} of the map.",barracks:"Barracks",changelog:"Changelog",cl:{compare:"Compare versions",before:"Before",after:"After",was:"was",ult:"Ultimates",none:"No changes.",note:"Unofficial changelog from the Survival Chaos wiki (screborn.uk), parsed from the game data: it compares descriptions and base stats only. Hover or tap an icon; a split icon is the old picture on the left and the new one on the right."},version:"Map version",latest:"latest",noRace:"This race is not in v{v} of the map.",more:"More",rolled:"Randomed",chosen:"Picked",wrRandom:"Winrate as Random",wrPick:"Winrate as Pick",archive:"Archive 1.58–1.59a",archiveNote:"Archive: W3Champions games of Reborn 1.58 – 1.59a fix5 (June – November 2026) from screborn.uk statistics. Games of 1.59a (24 October – 1 November) carry no MMR or rerolls.",rerolls:"Race rerolls",rerollShare:"{p} of players rerolled their race at least once ({n} players)",rerollTip:"offered {n} times, rerolled away {g}",rerollLeg:"Rerolled away when offered",auraByRace:"Aura picks by race",auraTotal:"{p} of all aura picks",auraLeg:"Share of the race's players who picked this aura",bonusRandom:"Random bonus (1st foundation)",bonusPicked:"Picked bonus (2nd foundation)",dropRate:"Drop rate"},tl:{title:"Tier lists",sub:"One card per player: races, bonuses, doubles and tower upgrades of Survival Chaos Reborn, by map version",create:"Create a tier list",f:{all:"All",races:"Races",bonuses:"Bonuses"},none:"No tier lists yet — make the first one.",noneBy:"No tier lists yet.",more:"Show more",races:"Races",bonuses:"Bonuses",back:"‹ Tier lists",notFound:"Tier list not found.",edit:"Edit",copy:"Copy link",copied:"Link copied",delete:"Delete",moreBy:"More tier lists by {name}",delConfirm:"Delete this tier list?",delConfirmStaff:"Delete {name}'s tier list? This is logged.",signIn:"Sign in with Battle.net to make and save your tier list.",name:"Title",what:"Ranks",defRaces:"Races tier list",defBonuses:"{race} bonuses tier list",hint:"Drag icons into the rows. On a phone, tap an icon and pick a row in the bar below. Bonus, tower and doubles lists may mix races: switch the pool's race (‹ ›) and keep ranking — what is in the rows stays. Click a row's name to rename it; the gear also changes its color, the arrows move it.",cancel:"Cancel",save:"Save",rowName:"Row name",rowColor:"Color",addAbove:"+ Row above",addBelow:"+ Row below",clearRow:"Clear row",delRow:"Delete row",done:"Done",rowSettings:"Row settings",rowUp:"Move row up",rowDown:"Move row down",pool:"Not ranked",addRow:"Row",poolEmpty:"Everything is ranked",unrank:"Not ranked",left:"Move left",right:"Move right",resetConfirm:"Switching clears the rows (their names and colors stay). Continue?",playerLink:"Tier lists",err:{empty:"Put at least one icon in a row.",bad_title:"The title must be 1–80 characters.",bad_tier_name:"A row name must be 1–32 characters.",bad_tiers:"The rows could not be saved.",too_many_lists:"You have 50 tier lists — delete an old one first.",muted:"You are muted and cannot post.",rate_limited:"Too many saves — wait a minute.",not_signed_in:"Sign in with Battle.net first.",forbidden:"Only the author can change this tier list.",tier_list_not_found:"The tier list was deleted.",conflict:"The tier list changed meanwhile — reload the page.",other:"Something went wrong. Try again.",exists:"You already have a list of this kind for this version."},rename:"Rename the row",combos:"Bonus doubles",towers:"Tower upgrades",version:"Map version",allVersions:"All versions",defCombos:"{race} bonus doubles tier list",defTowers:"{race} tower upgrades tier list",buildCombo:"Make a double: tap two bonuses — the pair joins the pool below. Doubles left in the pool are not saved.",comboEmpty:"No doubles yet — make one above",delCombo:"Remove double",versionConfirm:"{n} items are not in this version and will be removed. Continue?",poolRace:"Pool: race",prevRace:"Previous race",nextRace:"Next race",of:"{name}'s tier list",myCard:"My tier list",empty:"empty",link:"Link",fillHint:"You have not ranked this yet for this version.",notFilled:"Not ranked yet for this version.",fill:"Fill it in",existsOpen:"You already have a list of this kind for this version. Open it?",defRacesAll:"Races tier list",defBonusesAll:"Bonuses tier list",defCombosAll:"Bonus doubles tier list",defTowersAll:"Tower upgrades tier list",unsaved:"Your unsaved changes to this list will be lost. Continue?",pinned:"Pinned by admins",pin:"Pin",unpin:"Unpin",avg:"Average tier list",avgSub:"Every player's tier lists blended into one, by platform and rating",platform:"Platform",platAll:"All platforms",platBnet:"Battle.net",platW3c:"W3Champions",ratingMin:"Rating from",ratingMax:"Rating to",allRaces:"All races",avgStats:"{lists} lists by {authors} players",avgNone:"No tier lists match these filters yet.",item:"Item",score:"Score",votes:"Players",avgHint:"Each list scores an item by its row: 100% for the top row, 0% for the last. A player counts once per item; the score is the players' average. The rating is the site's MMR on that platform (with all platforms, the higher one); players without games there are left out when a platform or rating is set.",useBase:"Use as a base",baseReplace:"You already have a list of this kind for this version (“{title}”). Replace its rows with this one? Nothing changes until you save.",addRace:"Add another race",mixed:"Mixed"},bd:{title:"Race builds",sub:"Which bonuses to take with a race, and which tower upgrades and auras to have by each stage of the game",create:"Make a build",race:"Race",allRaces:"All races",none:"No builds yet. Make the first one.",back:"‹ Race builds",notFound:"This build does not exist or was deleted.",bonuses:"Bonuses",bonusHint:"in the order you take them, up to four",until:"By minute {n}",late:"Late game",note:"About the build",notePh:"When to play it, what it beats, what to watch for",stageTime:"Stage time",delStage:"Remove stage",delStageConfirm:"Remove this stage with what it has?",stageEmpty:"Nothing yet. Click the stage to choose it.",stageEmptyOn:"Nothing yet: pick or drag upgrades and auras from below.",stageNote:"Note for this stage",addStage:"Add a stage",addTo:"Add to: {stage}",palHint:"Click or drag an item into a stage; drag it between stages or back here to remove it. A click on its icon in a stage picks the level.",towers:"Tower upgrades",auras:"Auras",base:"Base upgrades",remove:"Remove",lvTip:"Click: level {lv} of {max}",raceConfirm:"Another race starts the build over. Continue?",defTitle:"{race} build",signIn:"Sign in with Battle.net to make and save builds.",delConfirm:"Delete this build?",err:{fourBonuses:"Up to four bonuses.",full:"A stage holds up to 24 items.",empty_build:"Pick bonuses or add something to a stage.",bad_build:"Something in the build is not valid.",bad_title:"The name is too long or has line breaks.",bad_note:"A note is too long.",too_many_builds:"You have 30 builds. Delete one to make another.",build_not_found:"This build does not exist or was deleted.",forbidden:"Only the author can change this build.",muted:"You are muted and cannot post now.",not_signed_in:"Sign in first."}},bal:{title:"Balance",sub:"Proposed balance changes for races and bonuses. Helpers vote for a week, then the votes decide.",signIn:"Sign in with Battle.net to open the balance page.",noAccess:"This page is for balance helpers only.",pick:"Choose a race to propose a change to it, its bonuses, tower upgrades, heroes, Super Unit or fortress skills, or the shrines and ultimates.",textPh:"How it should be",propose:"Propose",week:"Voting lasts one week.",state:{open:"Voting",all:"All",closed:"Closed"},none:"No proposals here yet.",voting:"Voting",daysLeft:"{n} days left",hoursLeft:"{n} h left",result:{accepted:"Accepted by vote",rejected:"Rejected by vote"},for:"For",against:"Against",withdraw:"Take my vote back",whyPh:"Why against? (required)",sendAgainst:"Vote against",mark:"Developer's mark",noMark:"No mark",markNote:"Comment (optional)",save:"Save",verdict:{wontfix:"Won't do",next:"In the next patch",backlog:"Backlog: good idea, hard to do"},delConfirm:"Delete this proposal?",helpers:"Helpers",helpersHint:"Give access by BattleTag (Name#1234, exactly as in Battle.net) or Battle.net account id. A player who has not signed in to the site yet gets it at the first sign-in.",role:{helper:"Helper",developer:"Developer"},remove:"Remove",add:"Add",noHelpers:"No helpers yet.",whoPh:"BattleTag or account id",err:{bad_text:"Write the proposal (up to 2000 characters).",bad_subject:"This race or bonus is not valid.",reason_required:"Say why you vote against.",bad_comment:"The comment is too long.",own_proposal:"You cannot vote on your own proposal.",voting_closed:"Voting on this proposal is closed.",proposal_not_found:"This proposal was deleted.",user_not_found:"No such invite.",self:"You cannot change your own access.",forbidden:"You do not have access to do this.",muted:"You are muted and cannot post now.",not_signed_in:"Sign in first.",rate_limited:"Too fast. Wait a minute.",bad_battletag:"Enter a BattleTag or account id."},proposeFor:{race:"Propose a change to {name}",bonus:"Propose a change to the bonus {name}",upgrade:"Propose a change to the tower upgrade {name}",hero:"Propose a change to the hero {name}",skill:"Propose a change to the fortress skill {name}",shrine:"Propose a change to the shrine {name}",ultimate:"Propose a change to the ultimate {name}",super:"Propose a change to the Super Unit {name}"},kind:{race:"race",bonus:"bonus",upgrade:"tower upgrade",hero:"hero",skill:"fortress skill",shrine:"shrine",ultimate:"ultimate",super:"Super Unit",superH:"Super Unit"},before:"Now",after:"Proposed",reason:"Why",beforePh:"How it is now (optional)",reasonPh:"Why change it (optional)",cost:"Cost by level",pending:"waits for the first sign-in",found:"Players on the site (click to give access):",similar:"{who} has not signed in, but the site has an account with the same number. Is it this player? Click to give access:",inviteAnyway:"No, wait for {who} to sign in",skills:"Fortress skills",shared:{shrine:"Shrines",ultimate:"Ultimates"},pickShared:"Choose one above to propose a change to it.",desc:"Description",comments:"All comments",commentsSub:"Every comment helpers left with their votes, newest first.",noComments:"No comments yet.",devOnly:"This page is for the developer and admins only."}};var hi={replay:{col:"Replay",dl:"Download replay",get:"Download replay of game #{n}",none:"No replay saved",mb:"MB",kb:"KB"},forum:{title:"Forum",sub:"Guides, balance, game reviews and the Survival Chaos community",crumbs:"Forum navigation",search:"Search the forum",searchT:"Forum search",find:"Search",topics:"topics",posts:"posts",members:"members",replies:"Replies",topic:"Topic",lastPost:"Last post",section:"Section",nTopics:"{n} topics",nPosts:"{n} posts",noTopics:"No topics yet",noTopicsYet:"No topics in this section yet. Start the first one!",noPosts:"No posts yet.",latest:"Latest posts",re:"Re:",stats:"Forum stats",onlineNow:"Online now",nobody:"no registered users",andGuests:"and {n} guests",ro:"read only",roNote:"Moderators start topics here; signed-in players can reply.",pinned:"Pinned",locked:"Locked",pages:"pages",newTopic:"New topic",create:"Create topic",reply:"Reply",send:"Send",save:"Save",cancel:"Cancel",quote:"Quote",edit:"Edit",delete:"Delete",delTopic:"Delete topic",sure:"Really delete?",edited:"edited",wrote:"wrote:",spoiler:"Spoiler",mod:"Moderator",since:"Member since",lockedNote:"This topic is locked.",modTools:"Moderation:",pin:"Pin",unpin:"Unpin",lock:"Lock",unlock:"Unlock",moveTo:"Move to",titlePh:"Topic title",textPh:"Your message… Link a game: #293",text:"Text",format:"Formatting",preview:"Preview",empty:"Nothing yet",linkText:"link text",tb:{b:"Bold (Ctrl+B)",i:"Italic (Ctrl+I)",u:"Underline (Ctrl+U)",s:"Strikethrough",quote:"Quote",spoiler:"Spoiler",url:"Link",code:"Code"},hint:"Formatting: [b]bold[/b], [i]italic[/i], [quote]quote[/quote], [spoiler]hidden[/spoiler], [url=https://…]link[/url]. A game number like #293 becomes a link. Ctrl+Enter sends.",loginToWrite:"Everyone can read the forum; signed-in Battle.net players can post.",loginToTopic:"Sign in with Battle.net to start a topic or reply.",noService:"The forum will work once the auth service (folder auth) with forum.js is installed on the server.",notFound:"Topic or section not found.",toIndex:"Forum home",found:"Found: {n}",nothing:"Nothing found. Try other words.",err:{not_signed_in:"Sign in with Battle.net.",too_fast:"Slow down: wait a few seconds.",muted:"A moderator has muted you for now.",locked:"The topic is locked.",read_only:"Only moderators start topics here.",short_title:"Title is too short (at least 3 characters).",empty:"The message is empty.",forbidden:"You cannot do that.",bad_origin:"Request rejected. Reload the page.",preview:"Not available in the preview.",other:"Something went wrong. Try again."}},adm:{title:"Admin panel",short:"Admin",eyebrow:"Site management",needLogin:"Sign in with Battle.net. The admin panel is for owners, admins and moderators.",noAccess:"Your account has no access to the admin panel. Owners and admins grant roles.",noService:"The admin panel will work once the auth service (with admin.js) is installed on the server.",tabs:{overview:"Overview",staff:"Team",users:"Players",forum:"Forum",chat:"Chat",log:"Log",tours:"Tournaments",season:"Seasons",streams:"Streamers"},role:{owner:"Owner",admin:"Admin",moderator:"Moderator"},roleDesc:{owner:"Full access. Grants and removes admins. Set in the server config (ADMINS); cannot be removed from the site.",admin:"The same rights as the owner: grants and removes admins and moderators, edits forum sections, bans permanently, clears a player's chat. Only the owner is out of reach.",moderator:"Deletes chat and forum posts, pins, locks and moves topics, mutes for up to 30 days."},ov:{users:"players on the site",usersSub:"visited today: {a} · new: {b}",online:"online now",onlineSub:"players: {a} · guests: {b}",topics:"forum topics",posts:"posts: {n}",chat:"chat messages today",staff:"team members",mutes:"active mutes and bans"},manage:"Manage",lastActions:"Recent actions",logEmpty:"No actions yet.",addTitle:"Add to the team",btPh:"BattleTag, e.g. Name#1234",roleCol:"Role",grant:"Grant",addHint:"Suggestions are players who have signed in. You can also add someone who has not: the role applies after their first sign-in.",player:"Player",grantedBy:"Granted by",seen:"Last seen",since:"Member since",remove:"Remove",sure:"Sure?",fixed:"set in the server config",notRegistered:"never signed in",search:"Search by BattleTag",sort:"Sort",total:"Total: {n}",noUsers:"Nobody found.",uf:{all:"All",online:"Online",staff:"Team",muted:"Muted & banned"},us:{seen:"Recently seen",since:"Newest",posts:"Most posts",name:"By name"},forumPosts:"Forum",chatMsgs:"Chat",status:"Status",banned:"Banned",mutedUntil:"Muted until {d}",by:"by",muteBtn:"Mute",unmute:"Unmute",muteFor:"Mute {n}",reason:"Reason",reasonPh:"Reason (visible to the team)",apply:"Apply",muteHint:"A mute blocks posting in the chat and on the forum. The player can still read the site. Permanent bans are for admins and owners.",dur:{"15m":"15 min","1h":"1 hour","1d":"1 day","7d":"7 days","30d":"30 days",forever:"Forever"},sections:"Forum sections",sectionsHint:"Edit names, order (arrows), icons and read-only. Changes go live after Save.",sectionsNoRight:"Admins and owners edit sections.",addCat:"Category",addSec:"Add section",newCat:"New category",newSec:"New section",catName:"Category name",catNameEn:"English name",catNotEmpty:"Remove its sections first",secTitle:"Section name",secDesc:"Description",icon:"Icon",ro:"read only",up:"Up",down:"Down",delete:"Delete",new:"new",moveTopics:"Removed sections have topics. Move them to:",reset:"Discard changes",save:"Save",icons:{news:"News",rules:"Rules",talk:"Talk",guide:"Guides",balance:"Balance",replay:"Replays",report:"Reports",bug:"Bugs",offtop:"Off-topic"},recentPosts:"Latest forum posts",postSearch:"Search text or author",open:"Open",chatTitle:"Chat",chatHint:"last 300 messages, newest first",clearAll:"Clear all",clearHint:"Delete all chat messages by this player",logSearch:"Search the log",when:"When",who:"Who",action:"Action",target:"Whom",details:"Details",act:{role_admin:"made admin",role_moderator:"made moderator",role_remove:"removed from team",mute:"muted",unmute:"unmuted",ban:"banned",chat_delete:"deleted a chat message",chat_clear:"cleared player chat",forum_pin:"pinned a topic",forum_unpin:"unpinned a topic",forum_lock:"locked a topic",forum_unlock:"unlocked a topic",forum_move:"moved a topic",forum_delete:"deleted a topic",forum_deltopic:"deleted a topic",forum_delpost:"deleted a post",forum_edit:"edited a post",forum_sections:"edited forum sections",tour_create:"created a tournament",tour_edit:"edited a tournament",tour_start:"started a tournament",tour_unstart:"reopened registration",tour_cancel:"cancelled a tournament",tour_reopen:"reopened a tournament",tour_finish:"finished a tournament",tour_delete:"deleted a tournament",season_prizes:"changed season prizes",streamers:"Streamers",mmr_rebuild:"Recounted MMR",match_annul:"annulled game",match_restore:"restored game",ranked_maps:"changed the ranked maps"},done:{role:"{n} is now {r}",removed:"{n} removed from the team",muted:"{n} muted",banned:"{n} banned",unmuted:"{n} unmuted",sections:"Sections saved",deleted:"Deleted",cleared:"Deleted messages: {n}"},err:{forbidden:"You lack the rights for this.",owner_fixed:"Owners can only be changed in the server config.",self:"You cannot change your own role.",bad_battletag:"Enter a full BattleTag, e.g. Name#1234.",bad_role:"Unknown role.",not_empty:"A removed section has topics — choose where to move them.",bad_section:"Every section needs a name.",bad_category:"Every category needs a name.",bad_sections:"At least one section is required.",preview:"Changes are not saved in the preview.",not_signed_in:"Sign in with Battle.net.",bad_origin:"Request rejected. Reload the page.",other:"Something went wrong. Try again.",rebuild_stale:"A game finished during the recount. Nothing changed — press again.",invalid_validated_match:"A validated match lacks four results: the recount stopped and nothing changed.",mmr_catching_up:"The server is still settling recent games. Try again in a minute.",match_already_annulled:"This game is already annulled.",match_not_annulled:"This game is not annulled.",match_w3c:"W3Champions games can't be annulled.",match_already_void:"This game has no result — nothing to annul.",match_not_found:"This game is not in the rating database.",reason_required:"Give a reason.",match_annulled:"The game is annulled — restore it first."},toursBack:"All tournaments",manageT:"Manage",toursHint:"Only the owner, admins and moderators can create and run tournaments. Players see them on the Tournaments page and register there.",sp:{title:"Season prizes",hint:"Configure prizes for places 1–3: text and a note. Players with at least {n} games qualify.",for:"Season",default:"All seasons (default)",inherits:"No own prizes for this season — the defaults are shown. Edit and save to set its own.",text:"Prize",textPh:"Prize description",skin:"Skin",noSkin:"No skin",note:"Note",notePh:"Additional details",preview:"Players will see:",reset:"Use default prizes",saved:"Prizes saved"},st:{title:"Streamers on the home page",hint:"Configure channels on the home page. Stream status is shown only when supplied by the server.",name:"Name",platform:"Platform",channel:"Channel",channelPh:"e.g. kolman_74",note:"Caption",notePh:"e.g. “evening streams”",add:"Add streamer",del:"Remove",up:"Up",saved:"Streamer list saved"},pools:{title:"W3Battle and W3Champions ratings",ok:"The ratings are separated: W3Champions games count only in the W3Champions rating.",need:"Recount needed: old W3Champions games are still in the W3Battle MMR and the W3Champions rating is empty.",counts:"matches: {m}, ranked: {r}",hint:"The recount replays every validated game in order, each in its own rating. Seasons and match history follow. If a game finishes during the recount, nothing changes — press again.",run:"Recount MMR",sure:"Recount the MMR of every player?",yes:"Yes, recount",no:"Cancel",running:"Recounting…",done:"Done: {n} matches recounted"},annul:{title:"Annulled games",hint:"An annulled game counts nowhere: its wins and losses leave the players' records and MMR is recalculated as if it had never been played. Restore it and everything comes back as it was.",empty:"No annulled games.",btn:"Annul game",reason:"Reason",reasonPh:"e.g. win trading, map bug, server crash",sure:"Annul this game? Its results leave the players' records and MMR is recalculated as if it had never been played.",yes:"Yes, annul",no:"Cancel",running:"Annulling…",done:"Game annulled, ratings recalculated",doneUnrated:"Game annulled",restore:"Restore game",restoreSure:"Restore this game? Its results count again and MMR is recalculated.",restoreYes:"Yes, restore",restoring:"Restoring…",restored:"Game restored, ratings recalculated",state:"Annulled by an administrator",by:"{who} · {when}",open:"Open match",admin:"Administrator"},ranked:{title:"Ranked maps",hint:"The bot reports the map name (as in war3map.w3i) and its version. A lobby gets its rating only when the name and version are listed here. Games of listed maps count for the ladder and season.",name:"Map name",versions:"Versions, comma separated",session:"Lobby",mmr:"MMR (packet v4)",legacy:"Old 1.59 packet",list:"Count games only",add:"Add map",save:"Save",saved:"Ranked maps saved",remove:"Remove",bad:"Check the names: no empty or repeated ones"}}};var fi={nav:{home:"Home",ladder:"Ladder",matches:"Game archive",stats:"Statistics",races:"Knowledge base",guide:"How to play",lab:"Races (beta)",labstats:"Statistics (beta)",tiers:"Tier lists",me:"My page",forum:"Forum",tournaments:"Tournaments",discord:"Our Discord",builds:"Race builds",balance:"Balance"},theme:{system:"Theme: system",light:"Theme: light",dark:"Theme: dark"},langBtn:"RU",langTitle:"Переключить на русский",hero:{eyebrow:"Ranked games · Warcraft III Reforged",title:"Survival Chaos Reborn",lead:"Four fortresses, one survivor. Armies march on their own; your job is to pick the race, bonuses and heroes that outlast everyone else. Every Survival Chaos Reborn game hosted in Ladder mode counts toward the ladder.",play:"How to start playing",ladder:"Open the ladder",f:{matches:"matches played",players:"ranked players",today:"matches today (W3C · W3Battle)",avg:"average game"}},credits:"Map by Stvel · version {v}",home:{top:"Leaders",all:"Full ladder",recent:"Latest matches",allm:"All matches",meta:"Races in form",allr:"All races",metaNote:"Win rate across matches with full statistics. Races played at least {n} times.",start:"Start in three steps",startAll:"Read more",rec:{stats:"With races and bonuses",all:"All"}},steps:["Launch Warcraft III Reforged and open the custom games list.","Find the <b>[RANKED] Survival Chaos</b> lobby hosted by our bot. The map downloads automatically.","Play the match to the end. Your result and MMR appear here a couple of minutes after the game."],ladder:{title:"Player ladder",sub:"MMR updates after every confirmed game. Select a player to open their profile.",search:"Search by name or BattleTag",allRegions:"All regions",rank:"#",player:"Player",region:"Region",mmr:"MMR",games:"Games",wins:"Wins",losses:"Losses",wr:"Win rate",prov:"placement",none:"No players found. Check the spelling.",prev:"Previous",next:"Next",page:"Page {p} of {n}",wl:"W – L",wlHint:"Wins – losses",country:"{c} (estimated from connection)",fav:"Races",favTip:"{n} games, {w} wins",favOne:"Race",favOneHint:"The race this player picks most often"},regions:{eu:"Europe",us:"Americas",kr:"Asia",cn:"China",unknown:"Unknown"},matches:{title:"Game archive",sub:"Every Survival Chaos Reborn game hosted in Ladder mode. Open a match to see races, bonuses and how it played out.",filter:"Search",all:"All statuses",more:"Show more",none:"No matches for this filter.",dur:"length",noStats:"no statistics received",lobbyHint:"Average current MMR of the players in this match",lobby:"Lobby MMR",matchup:"Race matchup",filterPh:"Name, BattleTag or game number",pickRace:"Pick a race",anyRace:"Any",slot:"Race {n}",allVer:"All versions",sort:"Sort",sorts:{new:"Newest first",old:"Oldest first",long:"Longest",short:"Shortest",mmr:"Strongest lobbies"},onlyStats:"Only with full statistics",reset:"Reset",found:"{n} of {m} matches",lobbyMin:"Lobby MMR from",lobbyMax:"Lobby MMR to",vTable:"Table",vCards:"Cards",per:"Per page",pages:"Pages",goto:"Go to page",go:"Go",allGames:"All games",colNum:"#",colDate:"Date",colPlayers:"Players",colGame:"Game",noStatsLong:"The map did not send races and bonuses for this game"},status:{validated:"Confirmed",pending:"Pending",void:"Void",untracked:"Unranked",disputed:"Disputed",reported:"Confirmed"},match:{back:"← All matches",place:"Place",player:"Player",race:"Race",bonus:"Bonuses",aura:"Aura",ult:"Ultimate",alive:"Alive",rerolls:"Rerolls",result:"Result",win:"Win",loss:"Loss",started:"Started",duration:"Duration",version:"Map version",status:"Status",timeline:"Game timeline",tlKey:"Key events",tlAll:"All events",tlAllPlayers:"All players",tlComplete:"Complete record",tlTruncated:"Record truncated: showing the events received",tlNone:"No timeline was received for this match.",from:"was: {r}",notFound:"Match not found. It may not be in the export yet.",noStats:"Detailed statistics are unavailable. Only recorded results are shown.",life:"How long each player lasted",w3cMmr:"W3Champions MMR",rcPending:"after confirmation"},ev:{INITIAL_RACE:"Race",REPICK_RACE:"Race reroll",RACE_BAN:"Race ban",PICK_BONUS:"Bonus",PICK_AURA:"Aura",PICK_ULTIMATE:"Ultimate",USE_ULTIMATE:"Cast ultimate",UNIT_BUY:"Unit",HERO_BUY:"Hero",TOWER_UPGRADE:"Tower upgrade",BASE_UPGRADE:"Research",BONUS_UPGRADE:"Bonus upgrade",UP_BARRACK2:"Barracks lv 2",UP_BARRACK3:"Barracks lv 3",UP_BARRACK4:"Barracks lv 4",UP_FORT2:"Fortress lv 2",UP_FORT3:"Fortress lv 3",CANCEL_UPGRADE:"Research cancelled"},player:{back:"← Ladder",rank:"Rank",mmr:"MMR",games:"Games",wr:"Win rate",avgPlace:"Average place",races:"Favourite races",recent:"Matches",rivals:"Frequent opponents",notFound:"Player not found. Use the full BattleTag, like Name#1234.",played:"{n} games",wins:"{n} wins",vs:"{n} games",wl:"Wins – losses",avgAlive:"Average time alive",form:"Recent games",places:"Finishing places",bonuses:"Favourite bonuses",opp:"Opponent",together:"Games",score:"Score",scoreHint:"Score: how often the player finished above the opponent, and how often below.",mmrChart:"MMR history",needGames:"The chart appears after two confirmed games.",peak:"peak",week:"last 7 days",tabs:{history:"History",stats:"Statistics",rivals:"Opponents",info:"More info"},prevMmr:"Previous MMR",searchHist:"Search by opponent, race or game number",time:"Time",country:"Country",countryNote:"estimated from connection",first:"First game",last:"Last game",daysActive:"Days played",timePlayed:"Time in game",favAura:"Favourite aura",favUlt:"Favourite ultimate",rerolled:"Rerolled race",peakMmr:"Peak MMR (loaded history)"},races:{title:"Knowledge base",sub:"Everything about Survival Chaos Reborn 1.59, straight from the map: 22 races with their fortress, towers, bonuses, units and heroes, artifacts, ultimates and general rules. Statistics come from played matches.",all:"All",picks:"picks",wr:"win rate",diff:"Difficulty",by:"Author: {a}",rw:"rework: {a}",back:"← All races",k:{picks:"Picks",wr:"Win rate",place:"Average place",alive:"Average time alive"},pop:{bonus:"Popular bonuses",aura:"Auras",ult:"Ultimates",hero:"Heroes"},recent:"Latest matches with this race",fewData:"Not much data yet; these numbers sharpen with every game.",vs:"Against other races",vsHint:"How often this race finished above the other race in the same game",vsGood:"Usually above",vsBad:"Usually below"},factions:{Alliance:"Alliance",Horde:"Horde",Chaos:"Chaos",Ancients:"Ancients",Neutral:"Neutral"},stats:{title:"Statistics",sub:"A summary of every Survival Chaos Reborn game hosted in Ladder mode.",k:{matches:"Matches",withStats:"With full statistics",players:"Players",avg:"Average length",rerolls:"Reroll their race"},raceTable:"Races",perDay:"Matches per day",hours:"Activity by hour",hoursNote:"Match start time in your time zone.",durHist:"Game length",durNote:"Minutes, matches with full statistics.",status:"Match status",auras:"Most picked auras",ults:"Most picked ultimates",col:{race:"Race",picks:"Picks",share:"Share",wins:"Wins",wr:"Win rate",place:"Avg place",places:"Places 1–4",alive:"Alive"},period:{"1":"24 hours","7":"7 days","30":"30 days",all:"All time"},ciHint:"95% likely the true win rate is between {a}% and {b}%",fewNote:"Only {n} matches have full statistics so far, so race and bonus numbers still move a lot. The bar under each win rate shows how much.",raceHint:"Sorting by win rate accounts for sample size",matrix:"Race vs race",matrixHint:"How often the row race finished above the column race in the same game",items:"Bonuses, auras and ultimates",itab:{bonus:"Bonuses",aura:"Auras",ult:"Ultimates"},minPicks:"Min. picks",shortNote:"Games under 5 minutes: {n}.",rerollT:"Does a race reroll help",rerollYes:"win rate after a reroll ({n})",rerollNo:"win rate without a reroll ({n})",mxCell:"{a} above {b} in {w} of {n}",mxLo:"more often below",mxHi:"more often above",mxN:"Faded cells have few games",noItems:"No data for this filter.",showAll:"Show all ({n})",act:{title:"Activity",hint:"Games of both sources by UTC day, whatever the rating switch below shows",today:"Today",d7:"7 days",d30:"30 days",players:"Players, 30 days"}},guide:{title:"How to play",sub:"Everything you need before your first ranked game."},common:{loading:"Loading…",error:"Could not load data. Refresh the page in a minute.",min:"min",ago:"ago",footer:"Survival Chaos Reborn is made by Stvel. This site tracks every Survival Chaos Reborn game hosted in Ladder mode.",discord:"Community Discord",exports:"Open data (JSON)",yes:"yes",loadingDays:"Loading history: {a} of {b} days. The list updates on its own.",ourDiscord:"Our Discord"},cab:{title:"My page",create:"My page",open:"My page",itsMe:"This is me",you:"you",findMe:"Find me",hello:"Hi, {n}",local:"saved in this browser",public:"Public profile",change:"Switch player",of:"of {n}",toNext:"{n} MMR to #{r}",top1:"you are number one",toTop10:"{n} MMR to the top 10",inTop10:"You are in the top 10",lead:"{n} MMR ahead of {who}",notRanked:"This player is not on the ladder yet. Play a confirmed game and it will show up here.",today:"Last 24 hours",todayF:"wins: {w} · games this week: {n}",form:"Form",avgPlace:"average place {v}",bestRace:"Best race",worstRace:"Toughest race",raceF:"{n} games · avg place {p}",bestBonus:"Best bonus",nemesis:"Nemesis",noNemesis:"Nobody beats you more often",victim:"Favourite opponent",scoreF:"score {a}–{b}",alive:"Average time alive",aliveF:"how long your fortress stands",recent:"My latest games",all:"All games",noGames:"No games in the export yet.",needMore:"Needs more games",W:"W",L:"L",setupT:"Who are you?",setupP:"Pick your BattleTag and this page will track your progress: rank, MMR to the next step, best races and rivals.",privacy:"No password: your choice is stored only in this browser. Battle.net sign-in is coming later.",unranked:"not ranked",bnet:"Sign in with Battle.net",verified:"✓ Battle.net",viaBnet:"signed in with Battle.net",logout:"Sign out",or:"or without signing in",bnetWhy:"We only receive your BattleTag from Blizzard. Your password and email stay with Blizzard.",privacy2:"Without signing in, your choice is stored only in this browser and is not verified.",bnetShort:"Sign in · Battle.net",myProfile:"My profile",progress:"Your progress",loginP:"Sign in with Battle.net so the site knows your BattleTag: your profile and progress get marked, and you can write in the chat.",noService:"Battle.net sign-in is not enabled on the server yet."},reg:{yes:"Verified with Battle.net",no:"Has not signed in with Battle.net yet",since:"on the site since {d}",noShort:"Not verified",legOk:"verified",legNo:"not verified",count:"Verified: {a} of {b}",filter:"Show accounts",fAll:"All",fOk:"Verified",fNo:"Not verified",none:"No players with this status"},lo:{bonus:"Bonuses",aura:"Aura",ult:"Ultimate",noUlt:"none",reroll:"Reroll",random:"random",pick:"pick"},news:{title:"What's new",unread:"What's new: {n} unread",empty:"No news yet.",close:"Close",delete:"Delete this update",newTitle:"Update title",newBody:"Text (optional)",publish:"Publish",manage:"Add / all",all:"All updates",new:"New",addFirst:"Post the first update"},chat:{title:"Community chat",online:"online: {u} · guests: {g}",here:"Online now:",guests:"{n} guests",noneHere:"No registered players online, guests: {n}",empty:"No messages yet. Say hi!",ph:"Message…",send:"Send",loginToWrite:"Players signed in with Battle.net can write.",noService:"Chat starts working once the sign-in service (auth folder) is installed on the server.",preview:"Chat is off in this preview. On w3battle.net every visitor sees the messages.",del:"Delete message",mute:"Mute for an hour",media:{photo:"Photo",ready:"Photo attached — send the message",remove:"Remove photo",tooBig:"The photo is over 4 MB even after compression.",badType:"Use JPG, PNG, WEBP or GIF.",drop:"Drop to attach the photo"},gif:{search:"Search GIFs: gg, win, fail…"},fx:{edit:"Name effect",color:"Color",custom:"Custom color",noColor:"No color",effect:"Effect",save:"Save",cancel:"Cancel",saved:"Effect saved",noAccount:"This player has not signed in to the site yet: ask them to sign in once with Battle.net.",forbidden:"Only a higher role can change this player's effect.",e:{none:"No effect",glow:"Glow",neon:"Neon",rainbow:"Rainbow",fire:"Fire",ice:"Ice",gold:"Gold",pulse:"Pulse",shadow:"Shadow"}},tag:{title:"Tags",custom:"Custom tag (up to 16 letters)",streamer:"Streamer",caster:"Caster",champion:"Champion",vip:"VIP",veteran:"Veteran",mapmaker:"Map author",tester:"Tester",helper:"Helper",lobbyAdmin:"Bot lobby admin",lobbyAdminHint:"Can ?kick, ?stop, ?reserve in the bot lobbies"},emoji:{title:"Emoji",search:"Search emoji: laugh, fire, gg…",none:"Nothing found",cat:{recent:"Recent",smileys:"Smileys & emotion",people:"Gestures & people",game:"Game & creatures",food:"Food & drink",symbols:"Hearts, symbols & flags"}},err:{too_fast:"Slow down: wait a couple of seconds.",muted:"A moderator has muted you for now.",not_signed_in:"Sign in with Battle.net.",empty:"The message is empty.",other:"Not sent. Try again.",image_too_large:"The photo is over 4 MB.",image_type:"Use JPG, PNG, WEBP or GIF.",image_size:"The photo has too many pixels.",too_many_images:"Too many photos in a row — wait a few minutes.",invalid_media:"Attachment not found, try again.",images_disabled:"Photos are off in this chat.",gifs_disabled:"GIFs are off in this chat.",gifs_unavailable:"GIPHY is not responding right now.",bad_label:"A custom tag is up to 16 characters, without < or >.",bad_tags:"Unknown tag."}},season:{tab:"Season",allTime:"All time",name:"Season {q}",now:"In progress",finished:"Finished",notYet:"Not started",months:{"1":"January – March","2":"April – June","3":"July – September","4":"October – December"},left:"{d}d {h}:{m}:{s} left",place:"{n} place",pts:"Points",counting:"Counting the season: {a} of {b} matches…",rule:"Season points start at {s}. At least {n} games are required. Seasons follow UTC quarters. Standings are calculated by the server.",futureNote:"The season starts on {d}.",noGames:"No confirmed games this season yet.",needMore:"{n} more games to qualify",unqualified:"Under {n} games — not qualified yet",based:"Based on {n} confirmed matches this season.",gain:"Gained",gainHint:"Points gained (+) or lost (−) this season relative to the starting {s}"}};var bi={tour:{title:"Турниры",sub:"Сетки, результаты и архив прошлых турниров",create:"Создать турнир",all:"Все турниры",none:"Турниров пока нет.",notFound:"Турнир не найден.",noService:"Турниры заработают, когда на сервере будет установлен сервис auth (с файлом tournaments.js).",f:{all:"Все",running:"Идут",registration:"Регистрация",finished:"Завершённые"},st:{registration:"Регистрация",upcoming:"Скоро",running:"Идёт",finished:"Завершён",cancelled:"Отменён"},tabs:{info:"Информация",bracket:"Сетка",table:"Таблица",log:"Журнал",manage:"Управление"},se:"Олимпийка",lobby4:"лобби по 4 игрока",adv2short:"проходят двое",nPlayers:"{n} игроков",registered:"записались",lobbiesPlayed:"{a} / {b} лобби сыграно",k:{format:"Сетка",players:"Участники",games:"Игры",advance:"Дальше проходят",rounds:"Раундов",seeding:"Посев",map:"Карта",title:"Название",size:"Максимум участников",lobbySize:"Игроков в лобби",tours:"Туров",finalTop:"Финал для лучших после туров",groupGames:"Игр в группе",qual:"Выходят из группы",points:"Очки за места",pointsFull:"Очки за места в лобби (1-е, 2-е, …)"},advN:"{n} из лобби",seed:{mmr:"по MMR",random:"случайный",order:"по порядку записи"},champion:"Чемпион",firsts:"первых мест",firstsShort:"1-х мест",seedL:"посев",daysShort:"дн",lasted:"длился турнир",path:"Путь к титулу",gameN:"игра #{n}",placeN:"{n} место",beat:"соперники",allPlaces:"Все {n} мест",prizewinners:"Призёры",medal:{"1":"Золото","2":"Серебро","3":"Бронза"},final:"Финал",round:"Раунд {n}",ofRounds:"из {n}",lobbiesLeft:"Осталось сыграть лобби: {n}",openBracket:"Открыть сетку",regOpen:"Идёт регистрация",startsAt:"Старт {d}",noDate:"Дата старта уточняется",in:"через {d}",join:"Записаться",leave:"Отменить запись",youIn:"Вы записаны",full:"Мест нет",loginToJoin:"Чтобы записаться, войдите через Battle.net.",participants:"Участники",dates:"Даты",start:"Начало",end:"Конец",created:"создан {d}",startedAt:"запущен {d}",organizer:"Организатор",prizeFund:"Призовой фонд",noPrizes:"Призы не указаны.",sponsors:"Спонсоры",about:"О турнире",rules:"Правила",noBracket:"Сетка появится после старта: {n} раунда, в первом {l} лобби.",lobbiesN:"{n} лобби",waiting:"ожидает",pending:"не сыграно",tbd:"Ждёт победителей",bracketHint:"Зелёным отмечены игроки, которые проходят дальше ({n} из лобби). Номер игры ведёт на страницу матча.",enterResult:"Внести результат",editResult:"Изменить результат",resHint:"Выберите место каждого игрока. Если в следующем раунде ещё нет результатов, он пересоздастся.",gameNum:"Номер игры",clearResult:"Сбросить",place:"Место",player:"Игрок",reached:"Дошёл до",prize:"Приз",playing:"играет",placeInLobby:"{n} в лобби",tableNote:"Итоговые места появятся после финала. Выбывшие уже стоят на своих местах.",regAt:"Записался",noPlayers:"Пока никто не записался.",ev:{create:"Турнир создан",edit:"Настройки изменены",join:"Записался",leave:"Отменил запись",add:"Добавлен игрок",remove:"Убран игрок",open:"Регистрация открыта",close:"Регистрация закрыта",start:"Турнир запущен",unstart:"Старт отменён, снова регистрация",result:"Результат лобби",clear:"Результат сброшен",finish:"Турнир завершён",cancel:"Турнир отменён",reopen:"Турнир открыт для правки"},state:"Состояние",settings:"Настройки турнира",newT:"Новый турнир",a:{open:"Открыть регистрацию",close:"Закрыть регистрацию",start:"Запустить ({n} игроков)",unstart:"Вернуть регистрацию",reopen:"Открыть для правки",cancel:"Отменить турнир",delete:"Удалить"},planNote:"После запуска: лобби по раундам {p} ({n} раунда). Посев раскладывается «змейкой», сильные не попадут в одно лобби.",prizeN:"Приз за {n} место",sponsorsPh:"через запятую",lockedNote:"После старта размер, посев и число проходящих не меняются.",addPlayer:"Добавить",saved:"Сохранено",err:{not_signed_in:"Войдите через Battle.net.",forbidden:"Это может только команда сайта.",closed:"Регистрация закрыта.",full:"Все места заняты.",muted:"У вас мут — запись недоступна.",short_title:"Название слишком короткое.",bad_state:"Сейчас это действие недоступно.",few_players:"Нужно минимум 2 участника.",has_results:"Уже есть результаты — откатить старт нельзя.",bad_places:"Места должны быть разными: 1, 2, 3, 4.",next_has_results:"В следующем раунде уже есть результаты — сначала сбросьте их.",bad_battletag:"Введите BattleTag полностью, например Name#1234.",already:"Игрок уже записан.",size_too_small:"Записалось больше игроков, чем мест.",preview:"В предпросмотре изменения не сохраняются.",other:"Не получилось. Попробуйте ещё раз."},fmt:{se:"Олимпийка",swiss:"Швейцарка",groups:"Группы + плей-офф"},fmtDesc:{se:"Выбывание: из каждого лобби дальше проходят лучшие, пока не останется финал.",swiss:"Все играют все туры. Очки за места, в каждом туре лобби собираются из игроков с близкими очками.",groups:"Группы играют несколько игр между собой, лучшие выходят в плей-офф на выбывание."},toursN:"туров: {n}",lobbyK:"лобби по {k}",finalTopK:"финал топ-{k}",groupsOf:"группы по {k}",gamesN:"игр в группе: {n}",qualN:"из группы выходят {n}",stg:{se:"Раунд",final:"Финал",swiss:"Тур",group:"Группы, игра"},tourN:"Тур {n}",groupGame:"Группы · игра {n}",playoffN:"Плей-офф · раунд {n}",roundOf:"этап {a} из {b}",groupL:"Группа {g}",gamesPlayed:"{a}/{b} игр",pts:"Очки",bye:"проходит без игры",noBracket2:"Сетка появится после старта. План: {p}.",hintSwiss:"Очки за места: {p}. Каждый следующий тур собирается по очкам — лидеры играют с лидерами.",hintGroups:"Из каждой группы в плей-офф выходят {q} лучших по очкам. В плей-офф из лобби проходят {n}.",planFor:"План на {n} участников",lobbiesTotal:"всего лобби: {n}",planNow:"Сейчас записано {n}: {p}"},d2:{try:"Новый дизайн",tryHint:"Посмотреть новый дизайн сайта (бета). Вернуться можно в один клик.",back:"Вернуть старый дизайн",backShort:"Старый дизайн",backHint:"Вернуться к прежнему виду сайта",ng:{play:"Игра",know:"Знания",community:"Сообщество"},search:"Поиск",palPh:"Игрок, номер игры, турнир, раса или раздел",palHint:"↑↓ — выбрать, Enter — открыть, Esc — закрыть",palNone:"Ничего не нашлось. Попробуйте ник без #номера.",pg:{game:"Игры",player:"Игроки",tour:"Турниры",race:"Расы",page:"Разделы",forum:"Форум"},game:"Игра",searchForum:"Искать «{q}» на форуме",heroTitle:"Survival Chaos Reborn",heroLead:"Четыре базы, волны в центр и один выживший. Рейтинг, сезоны, турниры и разбор каждой игры Survival Chaos Reborn в режиме Ladder.",ctaLadder:"Рейтинг сезона",findPlayer:"Найти игрока",lastBattle:"Последняя битва",loadingBattle:"Загружаем последнюю битву…",openMatch:"открыть матч",season:"Сезон",seasonTable:"Вся таблица сезона",forumNew:"Новое на форуме",leaders:"Лидеры за всё время",recent:"Последние битвы",noData:"Данных пока нет.",form:"Форма",skin:"Стиль",skins:{red:"Красный",white:"Светлый",map:"Синий"},skinHint:"Выберите оформление сайта",keys:"Горячие клавиши",or:"или",close:"Закрыть",discord:{title:"Наш Discord",text:"Ищите тиммейтов, договаривайтесь об играх, следите за турнирами и новостями карты — всё сообщество Survival Chaos в одном месте.",join:"Присоединиться",p1:"Поиск игры",p2:"Турниры",p3:"Новости"}},str:{title:"Стримеры Survival Chaos",all:"Twitch",live:"В эфире",offline:"Не в эфире",viewers:"{n} зрителей",watch:"Смотреть трансляцию",openTwitch:"Открыть на Twitch",offlineLead:"Сейчас не в эфире — подпишитесь, чтобы не пропустить стрим.",liveLead:"Идёт трансляция",since:"в эфире {t}",previewNote:"В предпросмотре плеер Twitch не запускается — на w3battle.net трансляция играет прямо на главной.",empty:"Стримеров пока нет.",unknown:"Канал",unknownLead:"Не удалось узнать, идёт ли эфир. Откройте канал на Twitch.",previewLead:"В предпросмотре эфир не проверить. На w3battle.net статус и сама трансляция видны прямо здесь.",found:"найден автоматически",join:"Стримите Survival Chaos? Напишите администрации — добавим вас в список.",prev:"Предыдущий стример",next:"Следующий стример",of:"{a} из {b}",watchOffline:"Открыть плеер",openChannel:"Открыть канал"},kb:{sec:{races:"Расы",artifacts:"Артефакты",ultimates:"Ультимейты",misc:"Общее"},tab:{overview:"Обзор",fort:"Крепость",towers:"Башни",bonuses:"Бонусы",units:"Юниты",heroes:"Герои",stats:"Статистика"},h:{desc:"Описание расы",spells:"Заклинания крепости",magic:"Магия",fortLv:"Уровни крепости",auras:"Ауры",baseUp:"Базовые улучшения",tower:"Башня",towerUp:"Улучшения башен",bonusPicker:"Выбор бонуса",bonusBld:"Бонусные здания",barracks:"Уровни бараков",units:"Юниты",heroes:"Герои",skills:"Навыки",upgrades:"Улучшения",recipes:"Сборка",usedIn:"Входит в",ultSpells:"Заклинания",requires:"Требуется",damage:"Урон по типам брони",damageHint:"Сколько процентов урона проходит: строка — тип атаки, столбец — тип брони.",bounty:"Награда за убийство",triggers:"Поздняя игра",triggersHint:"Начиная с 70-й минуты карта ослабляет здания и усиливает юнитов.",shrines:"Святилища",shrineTimes:"Святилища открываются: ярус 1 [Q] — сразу, ярус 2 [E] — на 20-й минуте, ярус 3 [W] — на 40-й.",neutrals:"Нейтральные здания",level:"Уровень {n}",tier:"Ярус {n}",allRaces:"Все расы",race:"Раса"},s:{cost:"Цена",hp:"Здоровье",mp:"Мана",def:"Броня",atk:"Урон",range:"Дальность",baseSpeed:"Базовая скорость атаки",speed:"Перезарядка атаки",bounty:"Награда",reg:"реген.",weapon:"Атака",str:"Сила",agi:"Ловкость",int:"Интеллект",main:"основной",perLv:"за уровень",lv:"Ур.",cd:"Перезарядка",mana:"Мана",area:"Область",castRange:"Дальность",time:"Время",gold:"Золото",targets:"Цели",tags:"Свойства",minute:"Минута",bArmor:"Здания: броня",uMs:"Юниты: скорость",uDmg:"Юниты: урон",sec:"с"},atk:{normal:"Обычная",pierce:"Колющая",siege:"Осадная",magic:"Магическая",chaos:"Хаос",hero:"Героическая",spells:"Заклинания"},def:{small:"Лёгкая",medium:"Средняя",large:"Тяжёлая",fort:"Укреплённая",normal:"Обычная",hero:"Героическая",divine:"Божественная",none:"Без брони"},weapon:{normal:"ближний бой",missile:"снаряд",msplash:"снаряд по области",mbounce:"отскакивающий снаряд",instant:"мгновенная",_:"нет"},bounty:{melee:"Ближний бой",range:"Стрелок",mage:"Маг",siege:"Ближний бой T2",air:"Воздух",summon:"Призванные",catapult:"Катапульта",hero:"Герой",su:"Особый юнит",tower:"Башня",fort:"Крепость",barracks:"Бараки"},note:"Данные взяты из карты Survival Chaos Reborn {v}. Названия и описания — как в игре, на английском.",loading:"Загружаю данные карты…",none:"Нет данных"},pool:{label:"Рейтинг",hint:"Рейтинг W3Battle и рейтинг W3Champions считаются отдельно",ladder:"W3Battle",w3c:"W3Champions"},lab:{note:"Тестовая страница: база знаний и статистика в стиле screborn.uk, на наших данных",noData:"Пока нет игр с полной статистикой",metrics:"Показатели",places:"Места",min:"Мин. пиков",sort:"Сортировка",s:{wr:"Винрейт",pick:"Пикрейт",place:"Среднее место"},allRaces:"Все расы",byMmr:"Игры по среднему MMR лобби",byRace:"Данные по расе",pick:"Пикрейт",wr:"Винрейт",eff:"Винрейт против расы",place:"{n} место",pickHint:"Пикрейт: доля игр, где брали расу. Всего пиков: {n}.",bonuses:"Бонусы",vs:"Эффективность против рас",k:{matches:"Игр со статистикой",first:"Первая игра",last:"Последняя игра",dur:"Средняя длительность",mmr:"Средний MMR игры"},misc:"Общее",allRacesCol:"Все расы",shrineTimes:"Время святилищ",shrineSpells:"Способности святилищ",noMisc:"Для v{v} карты общих данных нет.",barracks:"Казарма",changelog:"Список изменений",cl:{compare:"Сравнить версии",before:"Было",after:"Стало",was:"было",ult:"Ультимейты",none:"Изменений нет.",note:"Неофициальный список изменений с вики Survival Chaos (screborn.uk), собранный из данных игры: сравниваются только описания и базовые характеристики. Наведи или нажми на иконку; разделённая иконка — слева старая картинка, справа новая."},version:"Версия карты",latest:"последняя",noRace:"Этой расы нет в версии карты v{v}.",more:"Подробнее",rolled:"Randomed",chosen:"Picked",wrRandom:"Winrate as Random",wrPick:"Winrate as Pick",archive:"Архив 1.58–1.59a",archiveNote:"Архив: игры W3Champions на Reborn 1.58 – 1.59a fix5 (июнь – ноябрь 2026) из статистики screborn.uk. У игр 1.59a (24 октября – 1 ноября) нет MMR и рероллов.",rerolls:"Рероллы рас",rerollShare:"{p} игроков хоть раз перероллили расу (всего {n})",rerollTip:"выпадала {n} раз, перероллили {g}",rerollLeg:"Доля рероллов, когда раса выпала",auraByRace:"Пик аур по расам",auraTotal:"{p} от всех пиков аур",auraLeg:"Доля игроков этой расы, взявших ауру",bonusRandom:"Рандомный бонус (1-й фундамент)",bonusPicked:"Пикнутый бонус (2-й фундамент)",dropRate:"Частота выпадения"},tl:{title:"Тир-листы",sub:"Одна карточка — один игрок: расы, бонусы, дабли и улучшения башни Survival Chaos Reborn по версиям карты",create:"Создать тир-лист",f:{all:"Все",races:"Расы",bonuses:"Бонусы"},none:"Тир-листов пока нет — сделайте первый.",noneBy:"Тир-листов пока нет.",more:"Показать ещё",races:"Расы",bonuses:"Бонусы",back:"‹ Тир-листы",notFound:"Тир-лист не найден.",edit:"Изменить",copy:"Скопировать ссылку",copied:"Ссылка скопирована",delete:"Удалить",moreBy:"Другие тир-листы {name}",delConfirm:"Удалить этот тир-лист?",delConfirmStaff:"Удалить тир-лист игрока {name}? Действие попадёт в журнал.",signIn:"Войдите через Battle.net, чтобы собрать и сохранить свой тир-лист.",name:"Название",what:"Что ранжируем",defRaces:"Тир-лист рас",defBonuses:"Тир-лист бонусов: {race}",hint:"Перетаскивайте иконки в ряды. На телефоне нажмите на иконку и выберите ряд на панели снизу. В листах бонусов, башни и даблов можно смешивать расы: переключайте расу пула (‹ ›) и раскладывайте дальше — то, что уже в рядах, остаётся. Нажмите на название ряда, чтобы переименовать; шестерёнка меняет и цвет, стрелки двигают ряд.",cancel:"Отмена",save:"Сохранить",rowName:"Название ряда",rowColor:"Цвет",addAbove:"+ Ряд выше",addBelow:"+ Ряд ниже",clearRow:"Очистить ряд",delRow:"Удалить ряд",done:"Готово",rowSettings:"Настройки ряда",rowUp:"Поднять ряд",rowDown:"Опустить ряд",pool:"Без ранга",addRow:"Ряд",poolEmpty:"Всё разложено",unrank:"Без ранга",left:"Левее",right:"Правее",resetConfirm:"При переключении ряды очистятся (названия и цвета останутся). Продолжить?",playerLink:"Тир-листы",err:{empty:"Положите в ряды хотя бы одну иконку.",bad_title:"Название — от 1 до 80 символов.",bad_tier_name:"Название ряда — от 1 до 32 символов.",bad_tiers:"Не удалось сохранить ряды.",too_many_lists:"У вас уже 50 тир-листов — сначала удалите старый.",muted:"У вас мут, публиковать нельзя.",rate_limited:"Слишком много сохранений — подождите минуту.",not_signed_in:"Сначала войдите через Battle.net.",forbidden:"Изменять тир-лист может только автор.",tier_list_not_found:"Тир-лист удалён.",conflict:"Тир-лист изменился — обновите страницу.",other:"Что-то пошло не так. Попробуйте ещё раз.",exists:"У вас уже есть лист этого вида для этой версии."},rename:"Переименовать ряд",combos:"Дабли бонусов",towers:"Улучшения башни",version:"Версия карты",allVersions:"Все версии",defCombos:"Тир-лист даблов: {race}",defTowers:"Тир-лист улучшений башни: {race}",buildCombo:"Соберите дабл: нажмите на два бонуса — пара появится в пуле ниже. Дабли, оставшиеся в пуле, не сохраняются.",comboEmpty:"Даблов пока нет — соберите выше",delCombo:"Удалить дабл",versionConfirm:"{n} иконок нет в этой версии, они будут убраны. Продолжить?",poolRace:"Пул: раса",prevRace:"Предыдущая раса",nextRace:"Следующая раса",of:"Тир-лист {name}",myCard:"Мой тир-лист",empty:"пусто",link:"Ссылка",fillHint:"Для этой версии вы это ещё не заполнили.",notFilled:"Для этой версии ещё не заполнено.",fill:"Заполнить",existsOpen:"У вас уже есть лист этого вида для этой версии. Открыть его?",defRacesAll:"Тир-лист рас",defBonusesAll:"Тир-лист бонусов",defCombosAll:"Тир-лист даблов",defTowersAll:"Тир-лист улучшений башни",unsaved:"Несохранённые изменения в этом списке пропадут. Продолжить?",pinned:"Закреплено админами",pin:"Закрепить",unpin:"Открепить",avg:"Средний тир-лист",avgSub:"Тир-листы всех игроков, сведённые в один, с фильтром по платформе и рейтингу",platform:"Платформа",platAll:"Все платформы",platBnet:"Battle.net",platW3c:"W3Champions",ratingMin:"Рейтинг от",ratingMax:"Рейтинг до",allRaces:"Все расы",avgStats:"{lists} списков от {authors} игроков",avgNone:"Под эти фильтры тир-листов пока нет.",item:"Пункт",score:"Оценка",votes:"Игроков",avgHint:"Каждый список оценивает пункт по ряду: 100% за верхний ряд, 0% за нижний. Один игрок учитывается по пункту один раз, оценка — среднее по игрокам. Рейтинг — MMR сайта на этой платформе (для всех платформ берётся больший); если выбрана платформа или рейтинг, игроки без игр там не учитываются.",useBase:"Взять за основу",baseReplace:"У вас уже есть список этого вида для этой версии («{title}»). Заменить его ряды этими? Пока вы не сохраните, ничего не изменится.",addRace:"Добавить расу",mixed:"Смешанный"},bd:{title:"Билды рас",sub:"Какие бонусы брать за расу и какие улучшения башни и ауры прокачать к каждому этапу игры",create:"Собрать билд",race:"Раса",allRaces:"Все расы",none:"Билдов пока нет. Соберите первый.",back:"‹ Билды рас",notFound:"Такого билда нет или он удалён.",bonuses:"Бонусы",bonusHint:"в порядке взятия, до четырёх",until:"К {n} минуте",late:"Поздняя игра",note:"О билде",notePh:"Когда играть, против чего хорош, на что смотреть",stageTime:"Время этапа",delStage:"Убрать этап",delStageConfirm:"Убрать этап вместе с тем, что в нём?",stageEmpty:"Пока пусто. Нажмите на этап, чтобы выбрать его.",stageEmptyOn:"Пока пусто: выберите или перетащите улучшения и ауры снизу.",stageNote:"Заметка к этапу",addStage:"Добавить этап",addTo:"Добавить в: {stage}",palHint:"Клик или перетаскивание добавляет в этап; грейды можно перетаскивать между этапами или обратно сюда, чтобы убрать. Клик по иконке в этапе выбирает уровень.",towers:"Улучшения башни",auras:"Ауры",base:"Базовые улучшения",remove:"Убрать",lvTip:"Клик: уровень {lv} из {max}",raceConfirm:"Другая раса начнёт билд заново. Продолжить?",defTitle:"Билд: {race}",signIn:"Войдите через Battle.net, чтобы собирать и сохранять билды.",delConfirm:"Удалить этот билд?",err:{fourBonuses:"Не больше четырёх бонусов.",full:"В этапе не больше 24 пунктов.",empty_build:"Выберите бонусы или добавьте что-то в этап.",bad_build:"В билде что-то заполнено неверно.",bad_title:"Название слишком длинное или с переносом строки.",bad_note:"Заметка слишком длинная.",too_many_builds:"У вас уже 30 билдов. Удалите один, чтобы собрать новый.",build_not_found:"Такого билда нет или он удалён.",forbidden:"Менять билд может только автор.",muted:"Вы в муте и сейчас не можете публиковать.",not_signed_in:"Сначала войдите."}},bal:{title:"Баланс",sub:"Предложения по балансу рас и бонусов. Помогаторы голосуют неделю, затем решают голоса.",signIn:"Войдите через Battle.net, чтобы открыть страницу баланса.",noAccess:"Эта страница только для помогаторов по балансу.",pick:"Выберите расу, чтобы предложить изменение для неё, её бонусов, апгрейдов башни, героев, супер юнита или навыков крепости, либо шрайны и ульты.",textPh:"Как должно быть",propose:"Предложить",week:"Голосование длится неделю.",state:{open:"Голосование",all:"Все",closed:"Закрытые"},none:"Здесь пока нет предложений.",voting:"Голосование",daysLeft:"осталось дней: {n}",hoursLeft:"осталось {n} ч",result:{accepted:"Принято голосованием",rejected:"Отклонено голосованием"},for:"За",against:"Против",withdraw:"Отозвать голос",whyPh:"Почему против? (обязательно)",sendAgainst:"Голосовать против",mark:"Пометка разработчика",noMark:"Без пометки",markNote:"Комментарий (необязательно)",save:"Сохранить",verdict:{wontfix:"Делать не буду",next:"В следующем патче",backlog:"Бэклог: идея норм, реализация сложная"},delConfirm:"Удалить это предложение?",helpers:"Помогаторы",helpersHint:"Доступ выдаётся по BattleTag (Name#1234, точно как в Battle.net) или id учётки Battle.net. Кто ещё не входил на сайт, получит его при первом входе.",role:{helper:"Помогатор",developer:"Разработчик"},remove:"Убрать",add:"Добавить",noHelpers:"Помогаторов пока нет.",whoPh:"BattleTag или id учётки",err:{bad_text:"Напишите предложение (до 2000 символов).",bad_subject:"Неверная раса или бонус.",reason_required:"Напишите, почему против.",bad_comment:"Комментарий слишком длинный.",own_proposal:"Нельзя голосовать за своё предложение.",voting_closed:"Голосование по этому предложению закрыто.",proposal_not_found:"Это предложение удалено.",user_not_found:"Такого приглашения нет.",self:"Нельзя менять свой собственный доступ.",forbidden:"У вас нет доступа к этому действию.",muted:"Вы в муте и сейчас не можете писать.",not_signed_in:"Сначала войдите.",rate_limited:"Слишком быстро. Подождите минуту.",bad_battletag:"Введите BattleTag или id учётки."},proposeFor:{race:"Предложить изменение: {name}",bonus:"Предложить изменение бонуса {name}",upgrade:"Предложить изменение апгрейда башни {name}",hero:"Предложить изменение героя {name}",skill:"Предложить изменение навыка крепости {name}",shrine:"Предложить изменение шрайна {name}",ultimate:"Предложить изменение ульты {name}",super:"Предложить изменение супер юнита {name}"},kind:{race:"раса",bonus:"бонус",upgrade:"апгрейд башни",hero:"герой",skill:"навык крепости",shrine:"шрайн",ultimate:"ульта",super:"супер юнит",superH:"Супер юнит (СГ)"},before:"Сейчас",after:"Предлагаю",reason:"Почему",beforePh:"Как сейчас (необязательно)",reasonPh:"Почему стоит изменить (необязательно)",cost:"Цена по уровням",pending:"ждёт первого входа",found:"Игроки на сайте (нажмите, чтобы выдать доступ):",similar:"{who} ещё не входил, но на сайте есть аккаунт с тем же номером. Это он? Нажмите, чтобы выдать доступ:",inviteAnyway:"Нет, ждать входа {who}",skills:"Навыки крепости",shared:{shrine:"Шрайны",ultimate:"Ульты"},pickShared:"Выберите что-нибудь выше, чтобы предложить изменение.",desc:"Описание",comments:"Все комментарии",commentsSub:"Все комментарии помогаторов к голосам, сначала новые.",noComments:"Комментариев пока нет.",devOnly:"Эта страница только для разработчика и админов."}};var vi={replay:{col:"Реплей",dl:"Скачать реплей",get:"Скачать реплей игры #{n}",none:"Реплей не сохранён",mb:"МБ",kb:"КБ"},forum:{title:"Форум",sub:"Гайды, баланс, разбор игр и общение игроков Survival Chaos",crumbs:"Навигация по форуму",search:"Поиск по форуму",searchT:"Поиск по форуму",find:"Найти",topics:"тем",posts:"сообщений",members:"участников",replies:"Ответы",topic:"Тема",lastPost:"Последнее сообщение",section:"Раздел",nTopics:"{n} тем",nPosts:"{n} сообщ.",noTopics:"Тем пока нет",noTopicsYet:"В этом разделе ещё нет тем. Начните первую!",noPosts:"Сообщений пока нет.",latest:"Последние сообщения",re:"Re:",stats:"Статистика форума",onlineNow:"Сейчас на сайте",nobody:"никого из зарегистрированных",andGuests:"и гостей: {n}",ro:"только чтение",roNote:"Новые темы в этом разделе создают модераторы, отвечать могут все вошедшие.",pinned:"Закреплена",locked:"Закрыта",pages:"страницы",newTopic:"Новая тема",create:"Создать тему",reply:"Ответить",send:"Отправить",save:"Сохранить",cancel:"Отмена",quote:"Цитировать",edit:"Изменить",delete:"Удалить",delTopic:"Удалить тему",sure:"Точно удалить?",edited:"изменено",wrote:"пишет:",spoiler:"Спойлер",mod:"Модератор",since:"На сайте с",lockedNote:"Тема закрыта, новые ответы не принимаются.",modTools:"Модерация:",pin:"Закрепить",unpin:"Открепить",lock:"Закрыть",unlock:"Открыть",moveTo:"Перенести в",titlePh:"Заголовок темы",textPh:"Текст сообщения… Ссылка на игру: #293",text:"Текст",format:"Оформление",preview:"Предпросмотр",empty:"Пока пусто",linkText:"текст ссылки",tb:{b:"Жирный (Ctrl+B)",i:"Курсив (Ctrl+I)",u:"Подчёркнутый (Ctrl+U)",s:"Зачёркнутый",quote:"Цитата",spoiler:"Спойлер",url:"Ссылка",code:"Код"},hint:"Можно оформлять текст: [b]жирный[/b], [i]курсив[/i], [quote]цитата[/quote], [spoiler]скрытый текст[/spoiler], [url=https://…]ссылка[/url]. Номер игры вида #293 станет ссылкой на матч. Ctrl+Enter — отправить.",loginToWrite:"Читать форум могут все, а писать — игроки, вошедшие через Battle.net.",loginToTopic:"Чтобы создать тему или ответить, войдите через Battle.net.",noService:"Форум заработает, когда на сервере будет установлен сервис входа (папка auth) с файлом forum.js.",notFound:"Тема или раздел не найдены.",toIndex:"На главную форума",found:"Найдено: {n}",nothing:"Ничего не найдено. Попробуйте другие слова.",err:{not_signed_in:"Войдите через Battle.net.",too_fast:"Не так быстро: подождите несколько секунд.",muted:"Модератор временно запретил вам писать.",locked:"Тема закрыта.",read_only:"В этом разделе темы создают только модераторы.",short_title:"Заголовок слишком короткий (минимум 3 символа).",empty:"Сообщение пустое.",forbidden:"Нет прав на это действие.",bad_origin:"Запрос отклонён. Обновите страницу.",preview:"В предпросмотре это недоступно.",other:"Не получилось. Попробуйте ещё раз."}},adm:{title:"Админ-панель",short:"Админка",eyebrow:"Управление сайтом",needLogin:"Войдите через Battle.net. Админ-панель доступна владельцам, админам и модераторам.",noAccess:"У вашего аккаунта нет доступа к админ-панели. Права выдаёт владелец или админ сайта.",noService:"Админ-панель заработает, когда на сервере будет установлен сервис auth (с файлом admin.js).",tabs:{overview:"Обзор",staff:"Команда",users:"Игроки",forum:"Форум",chat:"Чат",log:"Журнал",tours:"Турниры",season:"Сезоны",streams:"Стримеры"},role:{owner:"Владелец",admin:"Админ",moderator:"Модератор"},roleDesc:{owner:"Все права. Назначает и снимает админов. Задаётся в настройках сервера (ADMINS), снять через сайт нельзя.",admin:"Те же права, что у владельца: назначает и снимает админов и модераторов, правит разделы форума, банит навсегда, очищает чат игрока. Не может менять только владельца.",moderator:"Удаляет сообщения в чате и на форуме, закрепляет, закрывает и переносит темы, мутит до 30 дней."},ov:{users:"игроков на сайте",usersSub:"за сутки заходили: {a} · новых: {b}",online:"сейчас онлайн",onlineSub:"игроков: {a} · гостей: {b}",topics:"тем на форуме",posts:"сообщений: {n}",chat:"сообщений в чате за сутки",staff:"в команде",mutes:"активных мутов и банов"},manage:"Управлять",lastActions:"Последние действия",logEmpty:"Действий пока нет.",addTitle:"Назначить в команду",btPh:"BattleTag, например Name#1234",roleCol:"Роль",grant:"Назначить",addHint:"Подсказки — игроки, которые входили на сайт. Можно назначить и того, кто ещё не входил: права заработают после его первого входа.",player:"Игрок",grantedBy:"Назначил",seen:"Был на сайте",since:"На сайте с",remove:"Снять",sure:"Точно?",fixed:"задан в настройках сервера",notRegistered:"ещё не входил",search:"Поиск по BattleTag",sort:"Сортировка",total:"Всего: {n}",noUsers:"Никого не найдено.",uf:{all:"Все",online:"Онлайн",staff:"Команда",muted:"Мут и бан"},us:{seen:"Недавно заходили",since:"Новые",posts:"Больше сообщений",name:"По имени"},forumPosts:"Форум",chatMsgs:"Чат",status:"Статус",banned:"Бан навсегда",mutedUntil:"Мут до {d}",by:"выдал",muteBtn:"Мут",unmute:"Снять мут",muteFor:"Запретить писать: {n}",reason:"Причина",reasonPh:"Причина (видна команде)",apply:"Применить",muteHint:"Мут запрещает писать в общий чат и на форуме. Читать сайт игрок может. Бан навсегда — только для админов и владельца.",dur:{"15m":"15 мин","1h":"1 час","1d":"1 день","7d":"7 дней","30d":"30 дней",forever:"Навсегда"},sections:"Разделы форума",sectionsHint:"Меняйте названия, порядок (стрелки), иконки и «только чтение». Изменения появятся на форуме после «Сохранить».",sectionsNoRight:"Разделы меняют админы и владелец.",addCat:"Категория",addSec:"Добавить раздел",newCat:"Новая категория",newSec:"Новый раздел",catName:"Название категории",catNameEn:"Название на английском",catNotEmpty:"Сначала уберите разделы из категории",secTitle:"Название раздела",secDesc:"Описание",icon:"Иконка",ro:"только чтение",up:"Выше",down:"Ниже",delete:"Удалить",new:"новый",moveTopics:"В удалённых разделах есть темы. Куда их перенести:",reset:"Отменить изменения",save:"Сохранить",icons:{news:"Новости",rules:"Правила",talk:"Общение",guide:"Гайды",balance:"Баланс",replay:"Реплеи",report:"Жалобы",bug:"Ошибки",offtop:"Оффтоп"},recentPosts:"Последние сообщения форума",postSearch:"Поиск по тексту или автору",open:"Открыть",chatTitle:"Общий чат",chatHint:"последние 300 сообщений, новые сверху",clearAll:"Очистить всё",clearHint:"Удалить все сообщения этого игрока в чате",logSearch:"Поиск по журналу",when:"Когда",who:"Кто",action:"Действие",target:"Кого",details:"Подробности",act:{role_admin:"назначил админом",role_moderator:"назначил модератором",role_remove:"снял из команды",mute:"выдал мут",unmute:"снял мут",ban:"забанил навсегда",chat_delete:"удалил сообщение в чате",chat_clear:"очистил чат игрока",forum_pin:"закрепил тему",forum_unpin:"открепил тему",forum_lock:"закрыл тему",forum_unlock:"открыл тему",forum_move:"перенёс тему",forum_delete:"удалил тему",forum_deltopic:"удалил тему",forum_delpost:"удалил сообщение",forum_edit:"изменил сообщение",forum_sections:"изменил разделы форума",tour_create:"создал турнир",tour_edit:"изменил турнир",tour_start:"запустил турнир",tour_unstart:"вернул регистрацию",tour_cancel:"отменил турнир",tour_reopen:"открыл турнир для правки",tour_finish:"завершил турнир",tour_delete:"удалил турнир",season_prizes:"изменил призы сезона",streamers:"Стримеры",mmr_rebuild:"Пересчитал MMR",match_annul:"аннулировал игру",match_restore:"вернул игру",ranked_maps:"изменил ранкед-карты"},done:{role:"{n} теперь {r}",removed:"{n} больше не в команде",muted:"{n}: мут выдан",banned:"{n}: бан навсегда",unmuted:"{n}: мут снят",sections:"Разделы сохранены",deleted:"Удалено",cleared:"Удалено сообщений: {n}"},err:{forbidden:"Недостаточно прав для этого действия.",owner_fixed:"Владельца можно снять только в настройках сервера.",self:"Свою роль менять нельзя.",bad_battletag:"Введите BattleTag полностью, например Name#1234.",bad_role:"Неизвестная роль.",not_empty:"В удалённом разделе есть темы — выберите, куда их перенести.",bad_section:"Проверьте разделы: у каждого должно быть название.",bad_category:"Проверьте категории: у каждой должно быть название.",bad_sections:"Нужен хотя бы один раздел.",preview:"В предпросмотре изменения не сохраняются.",not_signed_in:"Войдите через Battle.net.",bad_origin:"Запрос отклонён. Обновите страницу.",other:"Не получилось. Попробуйте ещё раз.",rebuild_stale:"Пока шёл пересчёт, закончилась игра. Ничего не изменилось — нажмите ещё раз.",invalid_validated_match:"В базе есть подтверждённый матч без четырёх результатов — пересчёт остановлен, ничего не изменилось.",mmr_catching_up:"Сервер ещё досчитывает последние игры. Попробуйте через минуту.",match_already_annulled:"Эта игра уже аннулирована.",match_not_annulled:"Эта игра не аннулирована.",match_w3c:"Игры W3Champions аннулировать нельзя.",match_already_void:"У игры и так нет результата — аннулировать нечего.",match_not_found:"Этой игры нет в базе рейтинга.",reason_required:"Укажите причину.",match_annulled:"Игра аннулирована — сначала верните её."},toursBack:"Все турниры",manageT:"Управлять",toursHint:"Создавать и вести турниры могут только владелец, админы и модераторы. Игроки видят турниры в разделе «Турниры» и записываются там.",sp:{title:"Призы сезона",hint:"Configure prizes for places 1–3: text and a note. Players with at least {n} games qualify.",for:"Для какого сезона",default:"Все сезоны (по умолчанию)",inherits:"Для этого сезона свои призы не заданы — показываются общие. Измените поля и сохраните, чтобы задать свои.",text:"Приз",textPh:"Prize description",skin:"Скин",noSkin:"Без скина",note:"Примечание",notePh:"Additional details",preview:"Так это увидят игроки:",reset:"Вернуть общие призы",saved:"Призы сохранены"},st:{title:"Стримеры на главной",hint:"Configure channels on the home page. Stream status is shown only when supplied by the server.",name:"Имя",platform:"Площадка",channel:"Канал",channelPh:"например kolman_74",note:"Подпись",notePh:"например «стримы по вечерам»",add:"Добавить стримера",del:"Убрать",up:"Выше",saved:"Список стримеров сохранён"},pools:{title:"Рейтинги W3Battle и W3Champions",ok:"Рейтинги разделены: игры W3Champions считаются только в рейтинге W3Champions.",need:"Нужен пересчёт: старые игры W3Champions ещё входят в MMR W3Battle, а рейтинг W3Champions пуст.",counts:"матчей: {m}, в рейтинге: {r}",hint:"Пересчёт заново проходит все подтверждённые игры по порядку, каждую в своём рейтинге. Сезоны и история матчей пересчитаются вместе с ним. Если во время пересчёта закончится игра, он ничего не изменит — нажмите ещё раз.",run:"Пересчитать MMR",sure:"Пересчитать MMR всех игроков?",yes:"Да, пересчитать",no:"Отмена",running:"Пересчитываю…",done:"Готово: пересчитано {n} матчей"},annul:{title:"Аннулированные игры",hint:"Аннулированная игра не считается нигде: победы и поражения убираются из статистики игроков, а MMR пересчитывается так, будто игры не было. Игру можно вернуть — всё восстановится как было.",empty:"Аннулированных игр нет.",btn:"Аннулировать игру",reason:"Причина",reasonPh:"например: договорной матч, баг карты, вылет сервера",sure:"Аннулировать игру? Результаты уберутся из статистики игроков, MMR пересчитается так, будто игры не было.",yes:"Да, аннулировать",no:"Отмена",running:"Аннулирую…",done:"Игра аннулирована, рейтинг пересчитан",doneUnrated:"Игра аннулирована",restore:"Вернуть игру",restoreSure:"Вернуть игру? Результаты снова засчитаются, MMR пересчитается.",restoreYes:"Да, вернуть",restoring:"Возвращаю…",restored:"Игра возвращена, рейтинг пересчитан",state:"Игра аннулирована администратором",by:"{who} · {when}",open:"Открыть матч",admin:"Администратор"},ranked:{title:"Ранкед-карты",hint:"Бот сообщает имя карты (как в war3map.w3i) и версию. Лобби получает рейтинг, только если имя и версия есть в этом списке. Игры карт из списка считаются в ладдере и сезоне.",name:"Имя карты",versions:"Версии через запятую",session:"Лобби",mmr:"MMR (пакет v4)",legacy:"Старый пакет 1.59",list:"Только учитывать игры",add:"Добавить карту",save:"Сохранить",saved:"Список ранкед-карт сохранён",remove:"Убрать",bad:"Проверьте имена: пустые и повторы не допускаются"}}};var ki={nav:{home:"Главная",ladder:"Рейтинг",matches:"Архив игр",stats:"Статистика",races:"База знаний",guide:"Как играть",lab:"Расы (бета)",labstats:"Статистика (бета)",tiers:"Тир-листы",me:"Кабинет",forum:"Форум",tournaments:"Турниры",discord:"Наш Discord",builds:"Билды",balance:"Баланс"},theme:{system:"Тема: системная",light:"Тема: светлая",dark:"Тема: тёмная"},langBtn:"EN",langTitle:"Switch to English",hero:{eyebrow:"Рейтинговые игры · Warcraft III Reforged",title:"Survival Chaos Reborn",lead:"Четыре крепости, одна выживет. Армии идут сами, ваша задача — выбрать расу, бонусы и героев так, чтобы пережить остальных. Каждая игра Survival Chaos Reborn в режиме Ladder попадает в рейтинг.",play:"Как начать играть",ladder:"Открыть рейтинг",f:{matches:"матчей сыграно",players:"игроков в рейтинге",today:"матчей сегодня (W3C · W3Battle)",avg:"средняя игра"}},credits:"Карта: Stvel · версия {v}",home:{top:"Лидеры",all:"Весь рейтинг",recent:"Последние матчи",allm:"Все матчи",meta:"Расы в форме",allr:"Все расы",metaNote:"Винрейт по матчам с полной статистикой. Показаны расы, сыгранные минимум {n} раз.",start:"Начать за три шага",startAll:"Подробнее",rec:{stats:"С расами и бонусами",all:"Все"}},steps:["Запустите Warcraft III Reforged и откройте список пользовательских игр.","Найдите лобби <b>[RANKED] Survival Chaos</b> — его создаёт наш бот. Карта скачается автоматически.","Сыграйте матч до конца. Результат и MMR появятся здесь через пару минут после игры."],ladder:{title:"Рейтинг игроков",sub:"MMR пересчитывается после каждой подтверждённой игры. Нажмите на игрока, чтобы открыть его профиль.",search:"Поиск по нику или BattleTag",allRegions:"Все регионы",rank:"#",player:"Игрок",region:"Регион",mmr:"MMR",games:"Игры",wins:"Победы",losses:"Пораж.",wr:"Винрейт",prov:"калибровка",none:"Никого не нашли. Проверьте написание ника.",prev:"Назад",next:"Дальше",page:"Стр. {p} из {n}",wl:"В – П",wlHint:"Победы – поражения",country:"{c} (примерно, по подключению)",fav:"Расы",favTip:"{n} игр, {w} побед",favOne:"Раса",favOneHint:"Раса, которую игрок берёт чаще всего"},regions:{eu:"Европа",us:"Америка",kr:"Азия",cn:"Китай",unknown:"Неизвестно"},matches:{title:"Архив игр",sub:"Все игры Survival Chaos Reborn в режиме Ladder. Откройте матч, чтобы увидеть расы, бонусы и ход игры.",filter:"Поиск",all:"Все статусы",more:"Показать ещё",none:"Матчей по этому фильтру нет.",dur:"длит.",noStats:"статистика не пришла",lobbyHint:"Средний текущий MMR игроков этого матча",lobby:"MMR лобби",matchup:"Связка рас",filterPh:"Ник, BattleTag или номер игры",pickRace:"Выберите расу",anyRace:"Любая",slot:"Раса {n}",allVer:"Все версии",sort:"Сортировка",sorts:{new:"Сначала новые",old:"Сначала старые",long:"Самые долгие",short:"Самые короткие",mmr:"Самые сильные лобби"},onlyStats:"Только с полной статистикой",reset:"Сбросить",found:"Найдено {n} из {m}",lobbyMin:"MMR лобби от",lobbyMax:"MMR лобби до",vTable:"Таблица",vCards:"Карточки",per:"Кол-во",pages:"Страницы",goto:"Перейти на страницу",go:"Ок",allGames:"Все игры",colNum:"№",colDate:"Дата",colPlayers:"Игроки",colGame:"Игра",noStatsLong:"Карта не прислала расы и бонусы для этой игры"},status:{validated:"Подтверждён",pending:"Ожидает",void:"Аннулирован",untracked:"Вне рейтинга",disputed:"Спорный",reported:"Подтверждён"},match:{back:"← Все матчи",place:"Место",player:"Игрок",race:"Раса",bonus:"Бонусы",aura:"Аура",ult:"Ультимейт",alive:"Жил",rerolls:"Перебросы",result:"Итог",win:"Победа",loss:"Поражение",started:"Начало",duration:"Длительность",version:"Версия карты",status:"Статус",timeline:"Ход игры",tlKey:"Ключевые события",tlAll:"Все события",tlAllPlayers:"Все игроки",tlComplete:"Полная запись",tlTruncated:"Запись обрезана: показаны полученные события",tlNone:"Для этого матча запись хода игры не пришла.",from:"было: {r}",notFound:"Матч не найден. Возможно, он ещё не попал в выгрузку.",noStats:"Detailed statistics are unavailable. Only recorded results are shown.",life:"Кто сколько продержался",w3cMmr:"MMR на W3Champions",rcPending:"после подтверждения"},ev:{INITIAL_RACE:"Раса",REPICK_RACE:"Переброс расы",RACE_BAN:"Бан расы",PICK_BONUS:"Бонус",PICK_AURA:"Аура",PICK_ULTIMATE:"Ультимейт",USE_ULTIMATE:"Применил ультимейт",UNIT_BUY:"Юнит",HERO_BUY:"Герой",TOWER_UPGRADE:"Улучшение башен",BASE_UPGRADE:"Исследование",BONUS_UPGRADE:"Улучшение бонуса",UP_BARRACK2:"Казармы ур. 2",UP_BARRACK3:"Казармы ур. 3",UP_BARRACK4:"Казармы ур. 4",UP_FORT2:"Крепость ур. 2",UP_FORT3:"Крепость ур. 3",CANCEL_UPGRADE:"Отмена исследования"},player:{back:"← Рейтинг",rank:"Место",mmr:"MMR",games:"Игр",wr:"Винрейт",avgPlace:"Среднее место",races:"Любимые расы",recent:"Матчи игрока",rivals:"Частые соперники",notFound:"Игрок не найден. Нужен полный BattleTag, например Name#1234.",played:"{n} игр",wins:"{n} побед",vs:"{n} встреч",wl:"Победы – поражения",avgAlive:"Среднее время жизни",form:"Последние игры",places:"Занятые места",bonuses:"Частые бонусы",opp:"Соперник",together:"Встреч",score:"Счёт",scoreHint:"Счёт: сколько раз игрок занял место выше соперника и сколько раз ниже.",mmrChart:"График MMR",needGames:"График появится после двух подтверждённых игр.",peak:"пик",week:"за 7 дней",tabs:{history:"История",stats:"Статистика",rivals:"Соперники",info:"Доп. инфо"},prevMmr:"Прошлый MMR",searchHist:"Поиск по сопернику, расе или номеру игры",time:"Время",country:"Страна",countryNote:"примерно, по подключению",first:"Первая игра",last:"Последняя игра",daysActive:"Дней с играми",timePlayed:"Время в игре",favAura:"Любимая аура",favUlt:"Любимый ультимейт",rerolled:"Перебрасывал расу",peakMmr:"Peak MMR (loaded history)"},races:{title:"База знаний",sub:"Всё о Survival Chaos Reborn 1.59 прямо из карты: 22 расы с крепостью, башнями, бонусами, юнитами и героями, артефакты, ультимейты и общие правила. Статистика — из сыгранных матчей.",all:"Все",picks:"выборов",wr:"винрейт",diff:"Сложность",by:"Автор: {a}",rw:"переработка: {a}",back:"← Все расы",k:{picks:"Выборов",wr:"Винрейт",place:"Среднее место",alive:"Среднее время жизни"},pop:{bonus:"Популярные бонусы",aura:"Ауры",ult:"Ультимейты",hero:"Герои"},recent:"Последние матчи расой",fewData:"Пока мало данных: статистика станет точнее с каждой игрой.",vs:"Против других рас",vsHint:"Сколько раз эта раса заняла место выше соперника в одной игре",vsGood:"Чаще выше",vsBad:"Чаще ниже"},factions:{Alliance:"Альянс",Horde:"Орда",Chaos:"Хаос",Ancients:"Древние",Neutral:"Нейтралы"},stats:{title:"Статистика",sub:"Сводка по всем играм Survival Chaos Reborn в режиме Ladder.",k:{matches:"Матчей",withStats:"С полной статистикой",players:"Игроков",avg:"Средняя длительность",rerolls:"Перебрасывают расу"},raceTable:"Расы",perDay:"Матчи по дням",hours:"Активность по часам",hoursNote:"Время начала матча, по вашему часовому поясу.",durHist:"Длительность игр",durNote:"Минуты, по матчам с полной статистикой.",status:"Статусы матчей",auras:"Самые популярные ауры",ults:"Самые популярные ультимейты",col:{race:"Раса",picks:"Выборы",share:"Доля",wins:"Победы",wr:"Винрейт",place:"Ср. место",places:"Места 1–4",alive:"Живёт"},period:{"1":"24 часа","7":"7 дней","30":"30 дней",all:"Всё время"},ciHint:"С вероятностью 95% настоящий винрейт между {a}% и {b}%",fewNote:"Полная статистика есть пока по {n} матчам, поэтому цифры по расам и бонусам ещё плавают. Полоса под винрейтом показывает, насколько.",raceHint:"Сортировка по винрейту учитывает объём выборки",matrix:"Раса против расы",matrixHint:"Как часто раса строки заняла место выше расы столбца в одной игре",items:"Бонусы, ауры и ультимейты",itab:{bonus:"Бонусы",aura:"Ауры",ult:"Ультимейты"},minPicks:"Мин. выборов",shortNote:"Игр короче 5 минут: {n}.",rerollT:"Помогает ли переброс расы",rerollYes:"винрейт после переброса ({n})",rerollNo:"винрейт без переброса ({n})",mxCell:"{a} выше {b} в {w} из {n}",mxLo:"чаще ниже",mxHi:"чаще выше",mxN:"Прозрачность — мало игр",noItems:"Нет данных при таком фильтре.",showAll:"Показать все ({n})",act:{title:"Активность",hint:"Игры обоих источников по дням (UTC), независимо от переключателя рейтинга ниже",today:"Сегодня",d7:"7 дней",d30:"30 дней",players:"Игроков за 30 дней"}},guide:{title:"Как играть",sub:"Всё, что нужно знать перед первой рейтинговой игрой."},common:{loading:"Загружаем…",error:"Не удалось загрузить данные. Обновите страницу через минуту.",min:"мин",ago:"назад",footer:"Survival Chaos Reborn создан Stvel. Сайт показывает все игры Survival Chaos Reborn в режиме Ladder.",discord:"Discord сообщества",exports:"Открытые данные (JSON)",yes:"да",loadingDays:"Подгружаем историю: {a} из {b} дней. Список обновится сам.",ourDiscord:"Наш Discord"},cab:{title:"Личный кабинет",create:"Мой кабинет",open:"Мой кабинет",itsMe:"Это я",you:"вы",findMe:"Найти меня",hello:"Привет, {n}",local:"сохранено в этом браузере",public:"Публичный профиль",change:"Сменить игрока",of:"из {n}",toNext:"до #{r} — {n} MMR",top1:"вы на первом месте",toTop10:"До топ-10: {n} MMR",inTop10:"Вы в топ-10",lead:"отрыв от {who}: {n} MMR",notRanked:"Этого игрока пока нет в рейтинге. Сыграйте подтверждённую игру, и он появится здесь.",today:"За 24 часа",todayF:"побед: {w} · за неделю игр: {n}",form:"Форма",avgPlace:"среднее место {v}",bestRace:"Лучшая раса",worstRace:"Сложная раса",raceF:"{n} игр · ср. место {p}",bestBonus:"Лучший бонус",nemesis:"Главный соперник",noNemesis:"Никто не обыгрывает вас чаще",victim:"Удобный соперник",scoreF:"счёт {a}–{b}",alive:"Среднее время жизни",aliveF:"сколько держится ваша крепость",recent:"Мои последние игры",all:"Все игры",noGames:"Пока нет игр в выгрузке.",needMore:"Нужно больше игр",W:"В",L:"П",setupT:"Кто вы?",setupP:"Выберите свой BattleTag, и кабинет покажет ваш прогресс: место, сколько MMR до следующей ступени, лучшие расы и соперников.",privacy:"Без пароля: выбор хранится только в этом браузере. Вход через Battle.net появится позже.",unranked:"нет в рейтинге",bnet:"Войти через Battle.net",verified:"✓ Battle.net",viaBnet:"вход через Battle.net",logout:"Выйти",or:"или без входа",bnetWhy:"Мы получаем от Blizzard только ваш BattleTag. Пароль и почта остаются у Blizzard.",privacy2:"Без входа выбор хранится только в этом браузере и никак не подтверждён.",bnetShort:"Вход · Battle.net",myProfile:"Мой профиль",progress:"Ваш прогресс",loginP:"Войдите через Battle.net, и сайт узнает ваш BattleTag: ваш профиль и прогресс будут отмечены, а в чате можно будет писать.",noService:"Вход через Battle.net ещё не подключён на сервере."},reg:{yes:"Подтверждён через Battle.net",no:"Ещё не входил на сайт через Battle.net",since:"на сайте с {d}",noShort:"Не подтверждён",legOk:"подтверждён",legNo:"не подтверждён",count:"Подтверждено: {a} из {b}",filter:"Показать аккаунты",fAll:"Все",fOk:"Подтверждённые",fNo:"Не подтверждённые",none:"Нет игроков с таким статусом"},lo:{bonus:"Бонусы",aura:"Аура",ult:"Ульта",noUlt:"не взял",reroll:"Переброс",random:"рандом",pick:"пик"},news:{title:"Что нового",unread:"Что нового: {n} новых",empty:"Пока нет новостей.",close:"Закрыть",delete:"Удалить новость",newTitle:"Заголовок новости",newBody:"Текст (необязательно)",publish:"Опубликовать",manage:"Добавить / все",all:"Все новости",new:"Новое",addFirst:"Добавить первую новость"},chat:{title:"Общий чат",online:"на сайте: {u} · гостей: {g}",here:"Сейчас на сайте:",guests:"{n} гостей",noneHere:"Зарегистрированных сейчас нет, гостей: {n}",empty:"Сообщений пока нет. Напишите первым!",ph:"Сообщение…",send:"Отправить",loginToWrite:"Писать могут игроки, вошедшие через Battle.net.",noService:"Чат заработает, когда на сервере будет установлен сервис входа (папка auth).",preview:"В предпросмотре чат отключён. На w3battle.net сообщения видят все посетители.",del:"Удалить сообщение",mute:"Запретить писать на час",media:{photo:"Фото",ready:"Фото прикреплено — отправьте сообщение",remove:"Убрать фото",tooBig:"Фото больше 4 МБ даже после сжатия.",badType:"Можно JPG, PNG, WEBP или GIF.",drop:"Отпустите, чтобы прикрепить фото"},gif:{search:"Найти GIF: gg, победа, fail…"},fx:{edit:"Эффект ника",color:"Цвет",custom:"Свой цвет",noColor:"Без цвета",effect:"Эффект",save:"Сохранить",cancel:"Отмена",saved:"Эффект сохранён",noAccount:"Этот игрок ещё не входил на сайт: пусть один раз войдёт через Battle.net.",forbidden:"Этому игроку эффект может менять только старший по роли.",e:{none:"Без эффекта",glow:"Свечение",neon:"Неон",rainbow:"Радуга",fire:"Огонь",ice:"Лёд",gold:"Золото",pulse:"Пульс",shadow:"Тень"}},tag:{title:"Теги",custom:"Свой тег (до 16 букв)",streamer:"Стример",caster:"Комментатор",champion:"Чемпион",vip:"VIP",veteran:"Ветеран",mapmaker:"Автор карты",tester:"Тестер",helper:"Помощник",lobbyAdmin:"Админ лобби бота",lobbyAdminHint:"Может ?kick, ?stop, ?reserve в лобби ботов"},emoji:{title:"Смайлы",search:"Найти смайл: смех, огонь, gg…",none:"Ничего не нашлось",cat:{recent:"Недавние",smileys:"Смайлы и эмоции",people:"Жесты и люди",game:"Игра и звери",food:"Еда и напитки",symbols:"Сердца, символы и флаги"}},err:{too_fast:"Не так быстро: подождите пару секунд.",muted:"Модератор временно запретил вам писать.",not_signed_in:"Войдите через Battle.net.",empty:"Сообщение пустое.",other:"Не отправилось. Попробуйте ещё раз.",image_too_large:"Фото больше 4 МБ.",image_type:"Можно JPG, PNG, WEBP или GIF.",image_size:"Фото слишком большое по размеру в пикселях.",too_many_images:"Слишком много фото подряд — подождите несколько минут.",invalid_media:"Вложение не найдено, попробуйте ещё раз.",images_disabled:"Фото в чате пока выключены.",gifs_disabled:"GIF в чате пока выключены.",gifs_unavailable:"GIPHY сейчас не отвечает.",bad_label:"Свой тег — до 16 знаков, без < и >.",bad_tags:"Неизвестный тег."}},season:{tab:"Сезон",allTime:"За всё время",name:"Сезон {q}",now:"Идёт сейчас",finished:"Завершён",notYet:"Ещё не начался",months:{"1":"январь – март","2":"апрель – июнь","3":"июль – сентябрь","4":"октябрь – декабрь"},left:"до конца {d} дн. {h}:{m}:{s}",place:"{n} место",pts:"Очки",counting:"Считаем сезон: {a} из {b} матчей…",rule:"Season points start at {s}. At least {n} games are required. Seasons follow UTC quarters. Standings are calculated by the server.",futureNote:"Сезон начнётся {d}.",noGames:"В этом сезоне ещё нет подтверждённых игр.",needMore:"ещё {n} игр до зачёта",unqualified:"Меньше {n} игр — пока вне зачёта",based:"Подсчитано по {n} подтверждённым матчам сезона.",gain:"Начислено",gainHint:"Сколько очков игрок набрал (+) или потерял (−) за этот сезон относительно стартовых {s}"}};var Ri={Beginner:"Новичок",Skilled:"Опытный",Advanced:"Продвинутый",Expert:"Эксперт",Nightmare:"Кошмар"};var Si={Alliance:"Альянс",Horde:"Орда",Chaos:"Хаос",Ancients:"Древние",Neutral:"Нейтралы",Neutrals:"Нейтралы"};var yi={"(+3 HP/sec / +20% damage / +15% AS)":"(+3 ОЗ/сек / +20% урона / +15% скорости атаки)","+0.5 HP/sec regeneration":"+0,5 ОЗ/сек регенерации","+1 armor":"+1 к броне","+1 start Amulet of Vitality level":"+1 начальный уровень Amulet of Vitality","+1 start Legendary Root System level":"+1 начальный уровень Legendary Root System","+1.5 HP/sec regeneration":"+1,5 ОЗ/сек регенерации","+10% attack rate":"+10% скорости атаки","+10% attack speed":"+10% скорости атаки","+10% cost":"+10% к стоимости","+10% hit points":"+10% здоровья","+10% life steal (affects organic units only)":"+10% вампиризма (только живые юниты)","+10% research speed":"+10% скорости исследований","+10% spell resist":"+10% сопротивления магии","+100 attack range":"+100 к дальности атаки","+12% damage":"+12% урона","+12.5% mana":"+12,5% маны","+15% buy cooldown":"+15% к перезарядке найма","+15% hit points":"+15% здоровья","+1Lv Bamboo Stick":"+1 ур. Bamboo Stick","+1Lv Elemental Mix":"+1 ур. Elemental Mix","+1Lv Magic":"+1 ур. магии","+1Lv Pandarian Armor":"+1 ур. Pandarian Armor","+2 MP regeneration":"+2 к регенерации маны","+2 armor":"+2 к броне","+20% damage":"+20% урона","+2Lv Building Armor":"+2 ур. брони зданий","+2Lv Building Armors":"+2 ур. брони зданий","+3 Lv Ranged Weapons":"+3 ур. дальнего оружия","+30% buy cost":"+30% к цене найма","+3Lv Building Damage":"+3 ур. урона зданий","+3Lv Melee Weapons":"+3 ур. ближнего оружия","+3Lv Ranged Weapons":"+3 ур. дальнего оружия","+3Lv Unit Armor":"+3 ур. брони юнитов","+3Lv Unit Damage":"+3 ур. урона юнитов","+5% attack rate":"+5% скорости атаки","+5% damage":"+5% урона","+5% evasion":"+5% уклонения","-10% HP":"−10% здоровья","-10% attack rate":"−10% скорости атаки","-10% attack speed":"−10% скорости атаки","-10% hit points":"−10% здоровья","-10% research speed":"−10% скорости исследований","-12% damage":"−12% урона","-12.5% mana":"−12,5% маны","-1Lv Magic":"−1 ур. магии","-2 armor":"−2 к броне","-20% spell cooldown":"−20% к перезарядке заклинаний","-3 hp regeneration":"−3 к регенерации здоровья","-30% buy cooldown":"−30% к перезарядке найма","-30% buy cost":"−30% к цене найма","-5% HP for Barracks":"−5% здоровья казарм","-5% cost":"−5% к стоимости","-5% costs in Main building":"−5% к ценам в главном здании","-5% hit points":"−5% здоровья","Abolish Magic (Dispels buffs from units)":"Abolish Magic — снимает баффы с юнитов","All units except Artillery Units have a 5% chance to deal 1.75x damage":"Все юниты, кроме артиллерии, с шансом 5% наносят ×1,75 урона","Ancestral Spirit (Revives one unit)":"Ancestral Spirit — воскрешает одного юнита","Anima Infusion (dispels upgrades penalty from 1 Venthyr Warrior)  (transforms Acolyte into Blood Knight)":"Anima Infusion — снимает штраф улучшений с Venthyr Warrior, превращает Acolyte в Blood Knight","Animate Dead (Raises 1 dead unit for 30s)":"Animate Dead — поднимает мёртвого юнита на 30 с","Barracks attacks bounce once (35% dmg loss)":"Атака казарм отскакивает один раз (−35% урона)","Barracks have mana shield, instead of Repair":"У казарм щит маны вместо починки","Blessed Lands (Random buff to an ally)":"Blessed Lands — случайный бафф союзнику","Blizzard (Deals 100 damage in 200 AoE)":"Blizzard — 100 урона по области 200","Bloodlust (+13% attack rate for 60s)":"Bloodlust — +13% скорости атаки на 60 с","Chain Lightning (Deals 150 damage to 8 units)":"Chain Lightning — 150 урона по 8 целям","Concussion (Gives enemy 25% chance to miss)":"Concussion — враг промахивается с шансом 25%","Cripple (Reduces unit's damage by 25%)":"Cripple — снижает урон юнита на 25%","Curse (Gives 1 enemy 25% chance to miss)":"Curse — враг промахивается с шансом 25%","Cursed Power (25% to do 1.5x damage)":"Cursed Power — шанс 25% нанести ×1,5 урона","Death Coil (Instantly heals unit for 125 HP)":"Death Coil — мгновенно лечит юнита на 125 ОЗ","Drunkmaster(Upgrades Abilities)":"Drunkmaster (улучшает способности)","Electroshock (Deals 150 damage in 200 AoE)":"Electroshock — 150 урона по области 200","Entangling Roots (Deals 25 dmg/sec for 4s)":"Entangling Roots — 25 урона/с в течение 4 с","False Life (Resurrects 1 friendly unit for 20s)  (doesn't affect Venthyr Warrior and Acolyte)":"False Life — воскрешает союзника на 20 с (не действует на Venthyr Warrior и Acolyte)","Fear (Reduces unit's damage by 25%)":"Fear — снижает урон юнита на 25%","Fel Boulders (Deals 150 damage in 200 AoE)":"Fel Boulders — 150 урона по области 200","Final Sacrifice (Kills an enemy non-mechanical unit, gives 0.5 mana to main building)":"Final Sacrifice — убивает немеханического врага, даёт 0,5 маны главному зданию","Fire Bolt (Stuns the target for 3 seconds)":"Fire Bolt — оглушает цель на 3 с","Fire Rain (Deals 100 damage in AoE)":"Fire Rain — 100 урона по области","Fire Wave (Deals 125 dmg in a line)":"Fire Wave — 125 урона по линии","Forked Lightning (Deals 200 damage to 6 units)":"Forked Lightning — 200 урона по 6 целям","Frost Armor (+4 cold armor to friendly unit)":"Frost Armor — +4 ледяной брони союзнику","Frost Nova (Deals 90 damage and slows for 5s)":"Frost Nova — 90 урона и замедление на 5 с","Golem Summon (Summons 1 Mud Golem for 30s)":"Golem Summon — призывает Mud Golem на 30 с","Grenade (Deals 150 damage in 200 AoE)":"Grenade — 150 урона по области 200","Healing Wave (Heals 60 HP for 2 units)":"Healing Wave — лечит двух юнитов на 60 ОЗ","Hex (Reduces target's dmg by -15%, AS by -8%)":"Hex — −15% урона и −8% скорости атаки цели","Holy Light (Instantly heals unit for 100 HP)":"Holy Light — мгновенно лечит юнита на 100 ОЗ","Impale (Deals 100 dmg and stuns for 1s)":"Impale — 100 урона и оглушение на 1 с","Improved main building Auras":"Усиленные ауры главного здания","Incinerate (Deals 100 damage to unit)":"Incinerate — 100 урона по цели","Lesser Starfall (Deals 150 damage in 200 AoE)":"Lesser Starfall — 150 урона по области 200","Living Flames Potion (15 dmg/s for 20s to 1 unit)":"Living Flames Potion — 15 урона/с в течение 20 с по цели","Mana Burn (Burns 100 mana to 1 units)":"Mana Burn — сжигает 100 маны у цели","Mana Stone's cost and MP given is halved":"Цена Mana Stone и даваемая мана уменьшены вдвое","Nature Blast (Deals 150 damage in 200 AoE)":"Nature Blast — 150 урона по области 200","No Repair":"Нет починки","Phoenix Spirit (Deals 150 damage in a line)":"Phoenix Spirit — 150 урона по линии","Polymorph (Disables enemy unit for 4s)":"Polymorph — выводит врага из строя на 4 с","Purge (Slows and removes buffs)":"Purge — замедляет и снимает баффы","Rage (+15% attack rate for 60s)":"Rage — +15% скорости атаки на 60 с","Rage Potion (+15% attack rate for 60s)":"Rage Potion — +15% скорости атаки на 60 с","Rain of Fel (Deals 100 damage in 200 AoE)":"Rain of Fel — 100 урона по области 200","Raise Dead (Raises Skeleton Warrior for 20s)":"Raise Dead — поднимает Skeleton Warrior на 20 с","Reinforcements (Summons Lizardman Warrior for 20 seconds)":"Reinforcements — призывает Lizardman Warrior на 20 с","Rejuvenation (Heals 125 HP over 5s)":"Rejuvenation — лечит 125 ОЗ за 5 с","Resurrection (Revives one unit)":"Resurrection — воскрешает одного юнита","Rune #1 Heals one organic unit for 90-150 HP":"Руна №1 — лечит живого юнита на 90–150 ОЗ","Rune #2 Shield on friendly unit, blocks 90-150 magic damage":"Руна №2 — щит союзнику, блокирует 90–150 магического урона","Rune #3 +20% AS to friendly unit for 60-120 sec":"Руна №3 — +20% скорости атаки союзнику на 60–120 с","Rune #4 Deals 30 dmg and stuns 3-5 times in 250 AoE":"Руна №4 — 30 урона и оглушение 3–5 раз по области 250","Rune #5 Summons Spirit with aura for 15 sec":"Руна №5 — призывает духа с аурой на 15 с","Rune Engraving (casts a random unlocked rune, up to 3 charges)":"Rune Engraving — случайная открытая руна, до 3 зарядов","Searing Flame (Reduces unit's armor by 6)":"Searing Flame — снижает броню юнита на 6","Shadow Strike (Deals 125 damage in 200 AoE)":"Shadow Strike — 125 урона по области 200","Shadow Word DEATH (Kills an enemy unit)":"Shadow Word DEATH — убивает вражеского юнита","Shockwave (Deals 125 dmg in a line)":"Shockwave — 125 урона по линии","Slow (Slows enemy unit by 15%)":"Slow — замедляет врага на 15%","Slow Poison (Deals 12 damage/sec for 15 seconds)":"Slow Poison — 12 урона/с в течение 15 с","Spirit Protection (20% physical dmg reduction in 200 AoE)":"Spirit Protection — −20% физического урона по области 200","Tidal Burst (Deals 150 damage in 200 AoE)":"Tidal Burst — 150 урона по области 200","Tidal Wave (Deals 100 damage in line)":"Tidal Wave — 100 урона по линии","Tidal Weight (Slows enemy unit by 15%)":"Tidal Weight — замедляет врага на 15%","Void Rain (Deals 100 damage in 200 AoE)":"Void Rain — 100 урона по области 200","Water Bomb (Deals 150 dmg to a unit after 5s)":"Water Bomb — 150 урона по цели через 5 с","Water Shackles (Slows enemy unit by 15%)":"Water Shackles — замедляет врага на 15%","Water Splash (Deals 125 damage in line)":"Water Splash — 125 урона по линии","Weird Stuff (Random buff to an ally)":"Weird Stuff — случайный бафф союзнику"};var wi={A19F:{en:"Fel Orc",ru:"Орки Скверны",f:"Chaos",diff:"Skilled",hk:"E",by:null,rw:null,tr:{en:"Its more about making your enemies weaker than increasing your own strength. Lots of debilitating effects susceptible to buff dispels. Overfocused on offence and thus lacking in defence.",ru:"Скорее ослабляют врагов, чем усиливаются сами. Много ослабляющих эффектов, уязвимых к развеиванию. Заточены под атаку, поэтому слабы в обороне."},sec:{Units:["+10% attack rate"],Buildings:["+100 attack range"],Upgrades:["+10% research speed"],Magic:["Cripple (Reduces unit's damage by 25%)","Searing Flame (Reduces unit's armor by 6)","Fel Boulders (Deals 150 damage in 200 AoE)"]}},A19G:{en:"Undead",ru:"Нежить",f:"Chaos",diff:"Expert",hk:"R",by:null,rw:null,tr:{en:"Quantity over quality. With the exception of a few dedicated damage sponges, most units are very weak and depend on high numbers rather than strength. Try to spawn them often.",ru:"Количество важнее качества. Кроме нескольких «губок» для урона, юниты очень слабые и берут числом. Призывайте их почаще."},sec:{Units:["-30% buy cost","-30% buy cooldown","-12% damage","-2 armor"],Buildings:["+12.5% mana"],Upgrades:["-5% cost"],Magic:["Raise Dead (Raises Skeleton Warrior for 20s)","Frost Armor (+4 cold armor to friendly unit)","Frost Nova (Deals 90 damage and slows for 5s)"]}},A19H:{en:"Naga",ru:"Наги",f:"Ancients",diff:"Skilled",hk:"E",by:null,rw:null,tr:{en:"Strong race, proficient in ancient arcane arts and magic neutralization. Yet it struggles to establish foothold on surface world. Unit supply is limited and buildings lack solid foundations.",ru:"Сильная раса, мастера древней тайной магии и её подавления. Но им трудно закрепиться на суше: юнитов мало, а постройки не слишком прочные."},sec:{Units:["+2 armor","+15% buy cooldown"],Buildings:["+1 armor"],Upgrades:["+3Lv Unit Armor"],Magic:["Abolish Magic (Dispels buffs from units)","Mana Burn (Burns 100 mana to 1 units)","Water Splash (Deals 125 damage in line)"]}},A19I:{en:"Gnoll",ru:"Гноллы",f:"Neutral",diff:"Beginner",hk:"R",by:"Artimenius1307",rw:null,tr:{en:"A very primitive and brutal race, Gnolls thrive in causing as much havoc as possible, while avoiding the big fight. Due to the lack of intelligence among Gnolls, their magic is rather weak, however they compensate for it with their physical power.",ru:"Примитивная и жестокая раса. Гноллы обожают сеять хаос, избегая большого сражения. Магия у них слабая, зато физической силы с избытком."},sec:{Units:["+10% attack rate","-30% buy cooldown"],Buildings:["+20% damage","-5% cost"],Upgrades:["+3Lv Melee Weapons"],Magic:["Fear (Reduces unit's damage by 25%)","Golem Summon (Summons 1 Mud Golem for 30s)","Electroshock (Deals 150 damage in 200 AoE)"]}},A19J:{en:"Admiralty of Kul'Tiras",ru:"Адмиралтейство Кул-Тираса",f:"Alliance",diff:"Advanced",hk:"R",by:"Snupi",rw:null,tr:{en:"Kul'Tiras is deeply connected with the sea, so even in ground battles they rely on their knowledge of sea power. Admiralty is akin to a wave, the more power they gain against their foes, the higher they will rise",ru:"Кул-Тирас тесно связан с морем и даже на суше полагается на морскую мощь. Адмиралтейство как волна: чем больше силы набирает против врагов, тем выше поднимается."},sec:{Units:["+2 armor"],Buildings:["Improved main building Auras"],Upgrades:["-5% cost","+1 start Amulet of Vitality level"],Magic:["Tidal Weight (Slows enemy unit by 15%)","Water Bomb (Deals 150 dmg to a unit after 5s)","Tidal Burst (Deals 150 damage in 200 AoE)"]}},A19K:{en:"Murloc",ru:"Мурлоки",f:"Ancients",diff:"Advanced",hk:"R",by:"Crow",rw:null,tr:{en:"Murlocs are a very ancient race of Azeroth which evolved to survive in Azeroth's dangerous aquatic environment.Ancient murlocs lived in the ocean's depths and therefore were never known to the world's early land-dwelling races. Though they are not very strong individually, they compensate it with their huge numbers and powerful sea sorcery",ru:"Древнейшая раса Азерота, приспособившаяся к опасным водам. Поодиночке мурлоки слабы, но берут огромной численностью и мощной морской магией."},sec:{Units:["+5% damage","-30% buy cooldown","-3 hp regeneration"],Buildings:["+10% attack rate"],Upgrades:["+10% research speed"],Magic:["Water Shackles (Slows enemy unit by 15%)","Rage (+15% attack rate for 60s)","Tidal Wave (Deals 100 damage in line)"]}},A19L:{en:"Venthyr",ru:"Вентиры",f:"Chaos",diff:"Skilled",hk:"A",by:null,rw:null,tr:{en:"Venhtyr from Revendreth are one of the four covenants in Shadowlands. They feast upon the souls of prideful and vain in their gothic kingdom of wealth and suffering. The race is hard to understand at first, while being rather weak at the start of the game. With the help of researches, slaves and cheap defensive abilities perform efficiently at withstanding enemy's offensives. Become more powerful in the late game once they have access to more slaves, souls and blood to satiate their thirst. Main bulk of units is small in numbers but great in strength.",ru:"Вентиры из Ревендрета — один из четырёх ковенантов Тёмных Земель. В начале слабы и сложны в освоении, но благодаря исследованиям, рабам и дешёвым защитным способностям хорошо держат натиск. В поздней игре, получив больше рабов, душ и крови, становятся очень сильны. Юнитов немного, но каждый силён."},sec:{Units:["+10% life steal (affects organic units only)","-10% attack rate"],Buildings:["+0.5 HP/sec regeneration"],Upgrades:["+2Lv Building Armors","-10% research speed"],Magic:["False Life (Resurrects 1 friendly unit for 20s)  (doesn't affect Venthyr Warrior and Acolyte)","Fire Rain (Deals 100 damage in AoE)","Anima Infusion (dispels upgrades penalty from 1 Venthyr Warrior)  (transforms Acolyte into Blood Knight)"]}}};var Ai={A190:{en:"Pandaren",ru:"Пандарены",f:"Neutral",diff:"Advanced",hk:"Q",by:null,rw:null,tr:{en:"Strength in beer. All around strong race on all stages of the game. The more pandarens drink, the stronger they get.",ru:"Сила в пиве. Крепкая раса на любой стадии игры: чем больше пандарены пьют, тем сильнее становятся."},sec:{Units:["All units except Artillery Units have a 5% chance to deal 1.75x damage","Drunkmaster(Upgrades Abilities)"],Buildings:["+10% attack rate"],Upgrades:["+1Lv Bamboo Stick","+1Lv Elemental Mix","+1Lv Pandarian Armor"],Magic:["Healing Wave (Heals 60 HP for 2 units)","Blessed Lands (Random buff to an ally)","Nature Blast (Deals 150 damage in 200 AoE)"]}},A191:{en:"Arakkoa",ru:"Араккоа",f:"Neutral",diff:"Expert",hk:"W",by:"Ksay",rw:null,tr:{en:"Arakkoa are humanoid avians ready to defend their territory no matter what. Few have remained faithful to the light, most have harnessed the darkness and use it on the battlefield. While their initital weakness is a big flaw, it is compensated with strong magic and tough units in the late game",ru:"Птицелюди, готовые защищать свою землю любой ценой. Немногие остались верны Свету, большинство обратили тьму в оружие. Слабое начало компенсируется сильной магией и стойкими юнитами в поздней игре."},sec:{Units:["-10% HP","+5% evasion","+2 MP regeneration"],Buildings:["-5% HP for Barracks","Barracks have mana shield, instead of Repair"],Upgrades:["+1Lv Magic"],Magic:["Concussion (Gives enemy 25% chance to miss)","Slow Poison (Deals 12 damage/sec for 15 seconds)","Shadow Strike (Deals 125 damage in 200 AoE)","Final Sacrifice (Kills an enemy non-mechanical unit, gives 0.5 mana to main building)"]}},A192:{en:"Draconid",ru:"Драконоиды",f:"Neutral",diff:"Advanced",hk:"E",by:"Ksay",rw:"Yoba",tr:{en:"Draconid are mortals empowered by the dragons they serve. This faction is great in the early game but due to the lack of magic, it starts to lose heavily later on. Strong heroes that constantly increase their power are the key to dominating the map.",ru:"Смертные, наделённые силой драконов, которым служат. Отлично играют в начале, но из-за нехватки магии сильно сдают позже. Ключ к победе — сильные герои, которые постоянно растут в силе."},sec:{Units:["+5% attack rate"],Buildings:["+20% damage","-5% cost","-12.5% mana"],Upgrades:["-1Lv Magic","+10% research speed"],Magic:["Fire Bolt (Stuns the target for 3 seconds)","Reinforcements (Summons Lizardman Warrior for 20 seconds)"]}},A193:{en:"Rogue",ru:"Разбойники",f:"Alliance",diff:"Advanced",hk:"E",by:null,rw:null,tr:{en:"Cheap and abundant units with significant battle experience. Trained to fight without any honour and show no mercy. But there is a limit what skill can do and the lack of high quality gear has its toll.",ru:"Дешёвые и многочисленные бойцы с серьёзным боевым опытом. Сражаются без чести и пощады, но умение не заменит хорошего снаряжения — и это сказывается."},sec:{Units:["-30% buy cost","-2 armor"],Buildings:["+100 attack range"],Upgrades:["+3Lv Unit Damage"],Magic:["Curse (Gives 1 enemy 25% chance to miss)","Rage (+15% attack rate for 60s)","Shockwave (Deals 125 dmg in a line)"]}},A194:{en:"Vulpera",ru:"Вульпера",f:"Horde",diff:"Advanced",hk:"E",by:"Ksay",rw:null,tr:{en:"Vulpera are a race based on pace, if they can overtake opponents in strength and amount of gold, they will become a very serious opponent. Vulpera love to hoard gold and have plenty to spend it on. The troops, although not very strong, have many tricks to gain an advantage, especially defending the base and crushing the sidelines.",ru:"Раса темпа: если обогнать соперников по силе и золоту, вульпера становятся очень опасны. Обожают копить золото, и им есть на что его тратить. Войска не самые сильные, но полны хитростей — особенно в обороне базы и давлении на фланги."},sec:{Units:["+5% damage","+5% evasion"],Buildings:["+10% attack speed"],Upgrades:["+3 Lv Ranged Weapons","Mana Stone's cost and MP given is halved"],Magic:["Living Flames Potion (15 dmg/s for 20s to 1 unit)","Weird Stuff (Random buff to an ally)","Fire Wave (Deals 125 dmg in a line)"]}},A195:{en:"Satyr",ru:"Сатиры",f:"Chaos",diff:"Expert",hk:"Q",by:null,rw:null,tr:{en:"The power of demons has increased their resistance to magic, and the flesh of their enemies will fertilize the cursed forests in which they habit. Their strength is growing every minute, be afraid!",ru:"Демоническая сила дала им сопротивление магии, а плоть врагов удобряет их проклятые леса. Сила сатиров растёт с каждой минутой — бойтесь!"},sec:{Units:["+10% spell resist","-10% hit points"],Buildings:["+5% attack rate","+2 armor","No Repair"],Upgrades:["+3Lv Unit Damage","+1 start Legendary Root System level"],Magic:["Cursed Power (25% to do 1.5x damage)","Void Rain (Deals 100 damage in 200 AoE)","Shadow Word DEATH (Kills an enemy unit)"]}},A196:{en:"Human",ru:"Люди",f:"Alliance",diff:"Beginner",hk:"Q",by:null,rw:null,tr:{en:"Jacks of all trades but masters of none. Very basic and simple, but versatile and adaptive. Good in every situation, foolproof and idiotfriendly. Easy to play and very boring. Recomended for total Noobs.",ru:"Мастера на все руки, но ни в чём не лучшие. Простая и универсальная раса, подходит для любой ситуации, её трудно испортить. Легко играть и немного скучно. Рекомендуется совсем новичкам."},sec:{Units:["+5% attack rate"],Buildings:["+1 armor","+5% attack rate"],Upgrades:["+3Lv Unit Armor"],Magic:["Holy Light (Instantly heals unit for 100 HP)","Blizzard (Deals 100 damage in 200 AoE)","Resurrection (Revives one unit)"]}},A197:{en:"Orc",ru:"Орки",f:"Horde",diff:"Skilled",hk:"Q",by:null,rw:null,tr:{en:"Basic at a first glance, but actually far more tricky to play. Easy to learn, but difficult to master. Very buff and aura dependent race. Augments troop damage output with blind rage and frenzy.",ru:"На первый взгляд простые, но на деле куда хитрее. Легко освоить, трудно стать мастером. Сильно зависят от баффов и аур, усиливают урон войск слепой яростью."},sec:{Units:["+12% damage"],Buildings:["+20% damage"],Upgrades:["+2Lv Building Armor"],Magic:["Bloodlust (+13% attack rate for 60s)","Purge (Slows and removes buffs)","Chain Lightning (Deals 150 damage to 8 units)"]}},A198:{en:"Dwarf",ru:"Дворфы",f:"Alliance",diff:"Nightmare",hk:"W",by:"Balkron",rw:null,tr:{en:"What they lack in magic and spells, Dwarves make it up in their ingenuity. Weak starting units, but powerful late game mechanical contraptions that are resistant to almost all magic effects.",ru:"Недостаток магии дворфы восполняют изобретательностью. Слабые юниты в начале, но мощные механизмы в поздней игре, устойчивые почти ко всей магии."},sec:{Units:["+2 armor","+10% hit points","-10% attack speed"],Buildings:["+10% hit points","Barracks attacks bounce once (35% dmg loss)"],Upgrades:["+2Lv Building Armor"],Magic:["Rune Engraving (casts a random unlocked rune, up to 3 charges)","Rune #1 Heals one organic unit for 90-150 HP","Rune #2 Shield on friendly unit, blocks 90-150 magic damage","Rune #3 +20% AS to friendly unit for 60-120 sec","Rune #4 Deals 30 dmg and stuns 3-5 times in 250 AoE","Rune #5 Summons Spirit with aura for 15 sec","(+3 HP/sec / +20% damage / +15% AS)"]}},A199:{en:"Night Elf",ru:"Ночные эльфы",f:"Ancients",diff:"Skilled",hk:"Q",by:null,rw:null,tr:{en:"Dedicated and specialized units, trained to fulfil their role to the max. Balanced and strong race without apparent weaknesses. Its full potential is impresive but it rises slowly and can be hard to reach.",ru:"Узкоспециализированные юниты, каждый выполняет свою роль на максимум. Сбалансированная и сильная раса без явных слабостей. Полный потенциал впечатляет, но раскрывается медленно."},sec:{Units:["+1.5 HP/sec regeneration"],Buildings:["+0.5 HP/sec regeneration"],Upgrades:["+3Lv Building Damage"],Magic:["Rejuvenation (Heals 125 HP over 5s)","Entangling Roots (Deals 25 dmg/sec for 4s)","Lesser Starfall (Deals 150 damage in 200 AoE)"]}},A19A:{en:"Tauren",ru:"Таурены",f:"Horde",diff:"Advanced",hk:"W",by:null,rw:null,tr:{en:"Slow and steady wins the race! It is not about dealing damage, its about outliving enemy. Damage output rises slowly and peaks in late game. It depends on brute force and so cannot be denied or dispelled.",ru:"Медленно, но верно! Главное не нанести урон, а пережить врага. Урон растёт постепенно и достигает пика в поздней игре. Опирается на грубую силу, которую нельзя развеять."},sec:{Units:["+15% hit points","-10% attack rate"],Buildings:["+20% damage","-5% cost"],Upgrades:["+3Lv Melee Weapons"],Magic:["Spirit Protection (20% physical dmg reduction in 200 AoE)","Impale (Deals 100 dmg and stuns for 1s)","Ancestral Spirit (Revives one unit)"]}},A19B:{en:"Blood Elf",ru:"Кровавые эльфы",f:"Ancients",diff:"Expert",hk:"W",by:null,rw:null,tr:{en:"Glass cannons. Extremely weak starting units. Very fragile even in late game. Heavily relies on special upgrades inside towers. Delivers short outbursts of damage. Strong against buff dependent races.",ru:"Стеклянные пушки. Очень слабые юниты в начале и хрупкие даже в конце. Сильно зависят от особых улучшений в башнях, наносят короткие всплески урона. Сильны против рас, зависящих от баффов."},sec:{Units:["+5% evasion","-20% spell cooldown","-12% damage","-10% hit points"],Buildings:["+12.5% mana"],Upgrades:["+1Lv Magic"],Magic:["Slow (Slows enemy unit by 15%)","Incinerate (Deals 100 damage to unit)","Polymorph (Disables enemy unit for 4s)","Phoenix Spirit (Deals 150 damage in a line)"]}},A19C:{en:"Goblin",ru:"Гоблины",f:"Horde",diff:"Advanced",hk:"R",by:null,rw:null,tr:{en:"Goblins have frail little bodies so they have to relay on their wits and more or less powerful mechanical contraptions. And, of course, explosions. Lots and lots and lots of EXPLOSIONS.",ru:"Хрупкие гоблины полагаются на смекалку и более-менее мощные механизмы. И, конечно, на взрывы. Очень много ВЗРЫВОВ."},sec:{Units:["-30% buy cost"],Buildings:["+10% attack rate"],Upgrades:["+3Lv Ranged Weapons"],Magic:["Concussion (Gives enemy 25% chance to miss)","Rage Potion (+15% attack rate for 60s)","Grenade (Deals 150 damage in 200 AoE)"]}},A19D:{en:"Troll",ru:"Тролли",f:"Horde",diff:"Skilled",hk:"A",by:null,rw:null,tr:{en:"Why so serious? Come and have a smoke with us! Fragile in early game, unpredictable in late game. Debilitates and confuses enemy. You won't win all games, but you will have fun in every single one.",ru:"Чего такой серьёзный? Садись, покурим! Хрупкие в начале, непредсказуемые в конце. Ослабляют и путают врага. Победишь не всегда, но веселье гарантировано."},sec:{Units:["+5% evasion","-5% hit points"],Buildings:["+10% attack rate","+10% hit points"],Upgrades:["+3Lv Ranged Weapons","-5% costs in Main building"],Magic:["Healing Wave (Heals 60 HP for 2 units)","Hex (Reduces target's dmg by -15%, AS by -8%)","Forked Lightning (Deals 200 damage to 6 units)"]}},A19E:{en:"Demon",ru:"Демоны",f:"Chaos",diff:"Beginner",hk:"W",by:null,rw:null,tr:{en:"Extremely powerful with no real weaknesses. Demons reign in their realm virtually unchalanged. Luckily this is not their realm and keeping dimensional portals open for the supplylines is very expensive.",ru:"Чрезвычайно сильны и почти без слабостей. В своём мире демоны правят безраздельно, но это не их мир — держать порталы для снабжения открытыми очень дорого."},sec:{Units:["+12% damage","-5% attack rate","+30% buy cost"],Buildings:["+2 armor"],Upgrades:["+3Lv Building Damage","+10% cost"],Magic:["Death Coil (Instantly heals unit for 125 HP)","Rain of Fel (Deals 100 damage in 200 AoE)","Animate Dead (Raises 1 dead unit for 30s)"]}}};var $i={u004:{k:"unit",n:"Ghost Spirit",i:87},u009:{k:"unit",n:"Lizardman Warrior",d:`Melee Unit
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
Weak Vs Melee Unit`,i:890}};var Mi={o014:{k:"unit",n:"Arrow Tower",i:919},o015:{k:"unit",n:"Cannon Turret",i:920},o016:{k:"unit",n:"Burrow",i:921},o017:{k:"unit",n:"Chaos Tower",i:922},o018:{k:"unit",n:"Ziggurat",i:923},o019:{k:"unit",n:"Ancient Protector",i:875},o01A:{k:"unit",n:"Tidal Guardian",i:924},o01B:{k:"unit",n:"Arcane Tower",i:925},o01C:{k:"unit",n:"Foundation",d:`Unlocked upgrades:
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
(+25 HP, +2 armor per Iron Armor level)`,i:133},seg0:{k:"unit",n:"Sentry Gun I",i:926},u001:{k:"unit",n:"Voodoo Spirit",i:995},u002:{k:"unit",n:"Ghost Spirit",i:87},u003:{k:"unit",n:"Voodoo Spirit",i:995}};var Ui={ndh0:{k:"bonus",n:"Recycling Factory",d:`Repurposes your destoryed mechanical units, allowing you to use them again in different ways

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

Type: Unit Power`,i:338},o00Z:{k:"unit",n:"Battle Standard",i:281},o010:{k:"unit",n:"Spear Tower",i:916},o011:{k:"unit",n:"Pike Tower",i:917},o012:{k:"unit",n:"Crossbow Tower",i:917},o013:{k:"unit",n:"Gun Turret",i:918}};var Li={n01B:{k:"unit",n:"CATACLYSM",d:`The cultists discovered an ancient Artifact, planning to research it's potential. They are sure nothing dangerous will happen...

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

Type: Late Game Push / Unit Power`,i:688}};var Hi={h01R:{k:"bonus",n:"Vulpera Asassins",d:`Unlocked upgrades:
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

Type: Early Push / Unit Power`,i:732},n019:{k:"unit",n:"Healing Ward",i:733},n01A:{k:"unit",n:"Bandit",i:339}};var Pi={Ropg:{k:"upgrade",n:"Brass Blades (Lv1)",d:`Gives:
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
+1 Siege Unit`,i:642}};var Bi={R09Y:{k:"upgrade",n:"High Population (Lv1)",d:`Gives: extra units in each wave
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
+6 Champion damage`,i:542}};var Ti={R04K:{k:"upgrade",n:"Demolition Egspert (Lv1)",d:`Gives: extra unit in each wave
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
Lv4: 2 Murloc Scout and 2 Murloc Stalker`,i:373}};var Ci={O040:{k:"hero",n:"Bilge Rats Captain",d:`Hero Unit (Melee)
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
Lv4: 36*hero level damage, 5s stun`,i:317}};var Ei={A04A:{k:"aura",n:"Trade Routes Aura",d:`+30% move speed, x2 income from neutral buildings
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
(90 second cooldown)`,i:169}};var Di=48;var Vi=24;var Gi={A190:["HM0a","HM0f","HM0g","HM0h"],A191:["H02G","H02H","H02I","H02J","O04U"],A192:["U00A","U00B","U00C","U00E","U00H"],A193:["Em1s","HM08","HM09","HM0j"],A194:["O02X","O037","O038","O039","O03D","O040"],A195:["HM0b","HM0c","HM0k","HM0l"],A196:["HTyr","Hamg","Hapm","Hpal"],A197:["Nbst","Nsjs","Ogrh","Othr"],A198:["Hant","Hhkl","Hkal","Hmkg"],A199:["Efur","Ekee","Emoo","Ewrd"],A19A:["O04C","Ocb2","Ogld","Osam","Otch"],A19B:["Eill","Etyr","Ewar","H028"],A19C:["HGXZ","Hdgo","Nalc","Nrob","Ntin"],A19D:["E007","Obla","Odrt","Oshd"],A19E:["Nfir","Nplh","Ucrl","Uwar"],A19F:["N0KJ","Nbbc","Nman","O04O","Ofar","Opgh"],A19G:["HM05","Nbrn","Udea","Udth","Uktl","Ulic"],A19H:["E00P","Edem","Eevi","HM0m","Nngs"],A19J:["O045","O046","O047","O048","O049"],A19I:["O041","O042","O043","O044"],A19K:["E00J","E00K","E00M","E00O","N04N"],A19L:["N05K","N05L","N05M","N05N"]};var xi={A190:{castle1:"x008",castle2:"o04Q",castle3:"x009",barrack1:"x029",barrack2:"x02a",barrack3:"x02b",barrack4:"x02c"},A191:{castle1:"x002",castle2:"o04R",castle3:"x003",barrack1:"x02q",barrack2:"x02r",barrack3:"x02s",barrack4:"x02t"},A192:{castle1:"o02F",castle2:"o02G",castle3:"o02H",barrack1:"o02P",barrack2:"o02Q",barrack3:"o02R",barrack4:"o02S"},A193:{castle1:"o02C",castle2:"o04P",castle3:"x00q",barrack1:"x02x",barrack2:"x02y",barrack3:"x02z",barrack4:"x02{"},A194:{castle1:"h01Z",castle2:"h01K",castle3:"h01L",barrack1:"h01N",barrack2:"h01O",barrack3:"h01P",barrack4:"h01Q"},A195:{castle1:"u99T",castle2:"n01V",castle3:"n01W",barrack1:"h01X",barrack2:"h01Y",barrack3:"h020",barrack4:"h021"},A196:{castle1:"o002",castle2:"o003",castle3:"o004",barrack1:"h001",barrack2:"h00D",barrack3:"h00C",barrack4:"h010"},A197:{castle1:"o00B",castle2:"o00C",castle3:"o00D",barrack1:"h004",barrack2:"h00E",barrack3:"h00H",barrack4:"h013"},A198:{castle1:"o005",castle2:"o006",castle3:"o000",barrack1:"h003",barrack2:"h00F",barrack3:"h00G",barrack4:"h011"},A199:{castle1:"e001",castle2:"e002",castle3:"e000",barrack1:"h00A",barrack2:"h00V",barrack3:"h00U",barrack4:"h019"},A19A:{castle1:"o00A",castle2:"o00I",castle3:"o00H",barrack1:"h005",barrack2:"h00I",barrack3:"h00L",barrack4:"h014"},A19B:{castle1:"o00W",castle2:"o00X",castle3:"o00V",barrack1:"h00B",barrack2:"h00Z",barrack3:"h00Y",barrack4:"h01B"},A19C:{castle1:"o007",castle2:"o008",castle3:"o009",barrack1:"h002",barrack2:"h00J",barrack3:"h00K",barrack4:"h012"},A19D:{castle1:"o00E",castle2:"o00F",castle3:"o00J",barrack1:"h000",barrack2:"h00M",barrack3:"h00N",barrack4:"h015"},A19E:{castle1:"o00N",castle2:"o00O",castle3:"o00P",barrack1:"h007",barrack2:"h00P",barrack3:"h00O",barrack4:"h016"},A19F:{castle1:"o00Q",castle2:"o00G",castle3:"o00R",barrack1:"h008",barrack2:"h00T",barrack3:"h00S",barrack4:"h018"},A19G:{castle1:"o00K",castle2:"o00L",castle3:"o00M",barrack1:"h006",barrack2:"h00Q",barrack3:"h00R",barrack4:"h017"},A19H:{castle1:"o00T",castle2:"o00U",castle3:"o00S",barrack1:"h009",barrack2:"h00W",barrack3:"h00X",barrack4:"h01A"},A19J:{castle1:"o05B",castle2:"o05C",castle3:"o05D",barrack1:"o057",barrack2:"o058",barrack3:"o059",barrack4:"o05A"},A19I:{castle1:"n02Y",castle2:"n02Z",castle3:"n030",barrack1:"n02S",barrack2:"n02T",barrack3:"n02U",barrack4:"n02V"},A19K:{castle1:"e00E",castle2:"e00F",castle3:"e00G",barrack1:"h02N",barrack2:"h02U",barrack3:"h02V",barrack4:"h02W"},A19L:{castle1:"n054",castle2:"n055",castle3:"n056",barrack1:"n05E",barrack2:"n05F",barrack3:"n05G",barrack4:"n05H"}};var Wi=[{id:"legacy0",map:"SurvivalChaosReforgedRank_1.59.w3x",sha256:"97af2ae1fde672844fc87ed22e1b8b26afbca068c8ce7d5e99a57f2677c79daf",races:{A190:{auraPickId:"AM0|",raceInfoId:"AM0{",hero1:"HM0a",hero2:"HM0g",hero3:"HM0f",hero4:"HM0h",castle1:"x008",castle2:"o04Q",castle3:"x009",barrack1:"x025",barrack2:"x026",barrack3:"x027",barrack4:"x028",tower:"x029",bonusBuilding:"x02a",t1Melee:"n00O",t1Range:"x01v",t1Mage:"x01w",t2Siege:"x01p",t3Air:"n00Q",t4Art:"x01x",meleeUp:"RM0d",rangeUp:"RM0e",magicUp:"RM0h",armorUp:"RM0f",stenkaUp:"RM0g","research[0]":"R031","research[1]":"RM1q","research[2]":"RM1p","research[3]":"RM1x","research[4]":"RM1s","research[5]":"RM1{","research[6]":"RM22","research[7]":"RM1z","research[8]":"RM1r","bonus[0]":"n02N","bonus[1]":"n00I","bonus[2]":"n00J","bonus[3]":"n00E","bonus[4]":"h01C","bonus[5]":"n00G","bonus[6]":"n00H","bonus[7]":"h02E","bonus[8]":"n00K","bonus[9]":"h02F","bonus[10]":"n02M","bonus[11]":"nef0"},A191:{auraPickId:"AM0a",raceInfoId:"AM09",hero1:"H02G",hero2:"H02H",hero3:"H02I",hero4:"H02J",castle1:"x002",castle2:"o04R",castle3:"x003",barrack1:"x02m",barrack2:"x02n",barrack3:"x02o",barrack4:"x02p",tower:"x02b",bonusBuilding:"x02q",t1Melee:"x00t",t1Range:"x00v",t1Mage:"x00w",t2Siege:"x00u",t3Air:"x02r",t4Art:"x02s",meleeUp:"RM01",rangeUp:"RM02",magicUp:"RM06",armorUp:"RM03",stenkaUp:"RM04","research[0]":"RM1d","research[1]":"RM0c","research[2]":"RM23","research[3]":"RM25","research[4]":"RM24","research[5]":"RM1c","research[6]":"RM1i","research[7]":"RM26","research[8]":"R020","bonus[0]":"o04X","bonus[1]":"n02P","bonus[2]":"h02R","bonus[3]":"h02X","bonus[4]":"n00C","bonus[5]":"n00D","bonus[6]":"n00A","bonus[7]":"n00B","bonus[8]":"n02L","bonus[9]":"h02Y","bonus[10]":"h02Z","bonus[11]":"nef0"},A192:{auraPickId:"A0V5",raceInfoId:"A0V4",hero1:"U00A",hero2:"U00B",hero3:"U00C",hero4:"U00E",castle1:"o02F",castle2:"o02G",castle3:"o02H",barrack1:"o02P",barrack2:"o02Q",barrack3:"o02R",barrack4:"o02S",tower:"o02O",bonusBuilding:"n00T",t1Melee:"o02I",t1Range:"o02J",t1Mage:"o02K",t2Siege:"o02L",t3Air:"o02M",t4Art:"o02N",meleeUp:"R04Z",rangeUp:"R054",magicUp:"R05E",armorUp:"R057",stenkaUp:"R059","research[0]":"R05F","research[1]":"R05G","research[2]":"R05H","research[3]":"R05I","research[4]":"R05J","research[5]":"RM0v","research[6]":"R05L","research[7]":"RM0u","research[8]":"","bonus[0]":"n016","bonus[1]":"n02C","bonus[2]":"n00Y","bonus[3]":"n00Z","bonus[4]":"n014","bonus[5]":"n011","bonus[6]":"n013","bonus[7]":"n02B","bonus[8]":"n02G","bonus[9]":"x00|","bonus[10]":"n02F","bonus[11]":"nef0"},A193:{auraPickId:"AM2t",raceInfoId:"x00n",hero1:"HM09",hero2:"HM08",hero3:"Em1s",hero4:"HM0j",castle1:"o02C",castle2:"o04P",castle3:"x00m",barrack1:"x02t",barrack2:"x02u",barrack3:"x02v",barrack4:"x02w",tower:"x02y",bonusBuilding:"x02x",t1Melee:"nenf",t1Range:"nbrg",t1Mage:"nmed",t2Siege:"nano",t3Air:"x01{",t4Art:"x01|",meleeUp:"RM18",rangeUp:"RM1a",magicUp:"AM2s",armorUp:"RM19",stenkaUp:"RM1b","research[0]":"R055","research[1]":"RM1k","research[2]":"R05C","research[3]":"RM27","research[4]":"R058","research[5]":"R05A","research[6]":"RM1e","research[7]":"R056","research[8]":"R05B","bonus[0]":"h0RU","bonus[1]":"n991","bonus[2]":"n02E","bonus[3]":"h032","bonus[4]":"n02O","bonus[5]":"h033","bonus[6]":"h034","bonus[7]":"edab","bonus[8]":"h02B","bonus[9]":"nttt","bonus[10]":"h035","bonus[11]":"nef0"},A194:{auraPickId:"A107",raceInfoId:"A106",hero1:"O02X",hero2:"O037",hero3:"O038",hero4:"O039",castle1:"h01Z",castle2:"h01K",castle3:"h01L",barrack1:"h01N",barrack2:"h01O",barrack3:"h01P",barrack4:"h01Q",tower:"n01R",bonusBuilding:"h01M",t1Melee:"o03Y",t1Range:"o02Z",t1Mage:"o030",t2Siege:"o031",t3Air:"o032",t4Art:"o033",meleeUp:"R05P",rangeUp:"R05R",magicUp:"R05V",armorUp:"R05S",stenkaUp:"R05U","research[0]":"R05Y","research[1]":"R05Z","research[2]":"R061","research[3]":"R068","research[4]":"R069","research[5]":"R06A","research[6]":"R06B","research[7]":"R06C","research[8]":"R06D","bonus[0]":"h01W","bonus[1]":"n021","bonus[2]":"h01U","bonus[3]":"h01R","bonus[4]":"n01K","bonus[5]":"h02A","bonus[6]":"h01V","bonus[7]":"h01T","bonus[8]":"n01M","bonus[9]":"n01P","bonus[10]":"n01Q","bonus[11]":"nef0"},A195:{auraPickId:"AM2b",raceInfoId:"AM7x",hero1:"HM0b",hero2:"HM0l",hero3:"HM0c",hero4:"HM0k",castle1:"u99T",castle2:"n01V",castle3:"n01W",barrack1:"h01X",barrack2:"h01Y",barrack3:"h020",barrack4:"h021",tower:"o03C",bonusBuilding:"x030",t1Melee:"x031",t1Range:"x032",t1Mage:"x033",t2Siege:"x034",t3Air:"x038",t4Art:"x035",meleeUp:"RM0w",rangeUp:"RM0y",magicUp:"RM0{",armorUp:"RM0x",stenkaUp:"RM0z","research[0]":"RM28","research[1]":"RM2a","research[2]":"RM21","research[3]":"RM1!","research[4]":"R0AD","research[5]":"RM1~","research[6]":"RM2!","research[7]":"RM20","research[8]":"RM29","bonus[0]":"h036","bonus[1]":"h037","bonus[2]":"n018","bonus[3]":"o02V","bonus[4]":"h038","bonus[5]":"n00S","bonus[6]":"n00F","bonus[7]":"h039","bonus[8]":"h03A","bonus[9]":"h03B","bonus[10]":"u012","bonus[11]":"nef0"},A196:{auraPickId:"A06L",raceInfoId:"A0NY",hero1:"Hpal",hero2:"Hapm",hero3:"Hamg",hero4:"HTyr",castle1:"o002",castle2:"o003",castle3:"o004",barrack1:"h001",barrack2:"h00D",barrack3:"h00C",barrack4:"h010",tower:"o014",bonusBuilding:"o01M",t1Melee:"hfoo",t1Range:"ngna",t1Mage:"nemi",t2Siege:"hkni",t3Air:"hgry",t4Art:"hrtt",meleeUp:"Rhme",rangeUp:"Rhlh",magicUp:"Rhpt",armorUp:"Rhar",stenkaUp:"Rhac","research[0]":"R000","research[1]":"Rhde","research[2]":"R001","research[3]":"R002","research[4]":"R003","research[5]":"Rhan","research[6]":"Rhfl","research[7]":"R01Q","research[8]":"R04L","bonus[0]":"hvlt","bonus[1]":"hwtw","bonus[2]":"nmr7","bonus[3]":"ncb8","bonus[4]":"ncb9","bonus[5]":"hbar","bonus[6]":"h03L","bonus[7]":"hgtw","bonus[8]":"ncba","bonus[9]":"hars","bonus[10]":"o04T","bonus[11]":"nef0"},A197:{auraPickId:"A0AI",raceInfoId:"A0O1",hero1:"Nbst",hero2:"Ogrh",hero3:"Othr",hero4:"Nsjs",castle1:"o00B",castle2:"o00C",castle3:"o00D",barrack1:"h004",barrack2:"h00E",barrack3:"h00H",barrack4:"h013",tower:"o012",bonusBuilding:"o01P",t1Melee:"ogru",t1Range:"nass",t1Mage:"oshm",t2Siege:"orai",t3Air:"owyv",t4Art:"ncat",meleeUp:"Ropg",rangeUp:"Rora",magicUp:"R071",armorUp:"Roar",stenkaUp:"Rosp","research[0]":"R00F","research[1]":"Roen","research[2]":"Rovs","research[3]":"Rorb","research[4]":"R00G","research[5]":"Robf","research[6]":"R00H","research[7]":"R01T","research[8]":"R04N","bonus[0]":"ofrt","bonus[1]":"obar","bonus[2]":"ncb1","bonus[3]":"ncb3","bonus[4]":"n01D","bonus[5]":"ncb2","bonus[6]":"oalt","bonus[7]":"ncb0","bonus[8]":"obea","bonus[9]":"npgr","bonus[10]":"n024","bonus[11]":"nef0"},A198:{auraPickId:"A0AB",raceInfoId:"A0O0",hero1:"Hant",hero2:"Hmkg",hero3:"Hkal",hero4:"Hhkl",castle1:"o005",castle2:"o006",castle3:"o000",barrack1:"h003",barrack2:"h00F",barrack3:"h00G",barrack4:"h011",tower:"o015",bonusBuilding:"o01N",t1Melee:"hhes",t1Range:"hrif",t1Mage:"hcth",t2Siege:"hmtt",t3Air:"hgyr",t4Art:"hbew",meleeUp:"Rhrt",rangeUp:"Rhra",magicUp:"Rhcd",armorUp:"Rhpm",stenkaUp:"Rhse","research[0]":"R004","research[1]":"RGPW","research[2]":"R005","research[3]":"Rhgb","research[4]":"Rhfs","research[5]":"R006","research[6]":"R007","research[7]":"R01R","research[8]":"R03F","bonus[0]":"hbla","bonus[1]":"n01X","bonus[2]":"hctw","bonus[3]":"e00I","bonus[4]":"nmr3","bonus[5]":"nct2","bonus[6]":"harm","bonus[7]":"hgra","bonus[8]":"nmer","bonus[9]":"ndch","bonus[10]":"u022","bonus[11]":"nef0"},A199:{auraPickId:"A0AN",raceInfoId:"A0O7",hero1:"Ewrd",hero2:"Emoo",hero3:"Efur",hero4:"Ekee",castle1:"e001",castle2:"e002",castle3:"e000",barrack1:"h00A",barrack2:"h00V",barrack3:"h00U",barrack4:"h019",tower:"o019",bonusBuilding:"o01V",t1Melee:"edoc",t1Range:"earc",t1Mage:"edot",t2Siege:"esen",t3Air:"ehpr",t4Art:"nmpe",meleeUp:"Resm",rangeUp:"Resw",magicUp:"Redt",armorUp:"Rema",stenkaUp:"Renb","research[0]":"Reeb","research[1]":"Rehs","research[2]":"Remk","research[3]":"Reib","research[4]":"Remg","research[5]":"Reec","research[6]":"Rerh","research[7]":"R01Z","research[8]":"Rgfo","bonus[0]":"nmr6","bonus[1]":"eaow","bonus[2]":"eaom","bonus[3]":"n08T","bonus[4]":"eaoe","bonus[5]":"n04M","bonus[6]":"etrp","bonus[7]":"eden","bonus[8]":"edos","bonus[9]":"etol","bonus[10]":"edob","bonus[11]":"nef0"},A19A:{auraPickId:"A0AK",raceInfoId:"A0O3",hero1:"Otch",hero2:"Osam",hero3:"Ogld",hero4:"Ocb2",castle1:"o00A",castle2:"o00I",castle3:"o00H",barrack1:"h005",barrack2:"h00I",barrack3:"h00L",barrack4:"h014",tower:"o011",bonusBuilding:"o01R",t1Melee:"nban",t1Range:"ngnw",t1Mage:"ospw",t2Siege:"otau",t3Air:"ownr",t4Art:"eilw",meleeUp:"Rome",rangeUp:"Robs",magicUp:"Rowt",armorUp:"Rotr",stenkaUp:"Robk","research[0]":"R00P","research[1]":"R03Z","research[2]":"R00S","research[3]":"R00U","research[4]":"R00T","research[5]":"R00R","research[6]":"R00V","research[7]":"R01V","research[8]":"R04Q","bonus[0]":"nft1","bonus[1]":"o04B","bonus[2]":"ncbc","bonus[3]":"ncbd","bonus[4]":"nmr0","bonus[5]":"otto","bonus[6]":"nmr9","bonus[7]":"ostr","bonus[8]":"ogre","bonus[9]":"o02E","bonus[10]":"ofor","bonus[11]":"nef0"},A19B:{auraPickId:"A0AH",raceInfoId:"A0O9",hero1:"Eill",hero2:"Ewar",hero3:"H028",hero4:"Etyr",castle1:"o00W",castle2:"o00X",castle3:"o00V",barrack1:"h00B",barrack2:"h00Z",barrack3:"h00Y",barrack4:"h01B",tower:"o01B",bonusBuilding:"o01X",t1Melee:"nbel",t1Range:"eshd",t1Mage:"hsor",t2Siege:"hmpr",t3Air:"hdhw",t4Art:"ebal",meleeUp:"Resc",rangeUp:"Rers",magicUp:"Redc",armorUp:"Repm",stenkaUp:"Resi","research[0]":"R01J","research[1]":"R01K","research[2]":"R01L","research[3]":"R01M","research[4]":"R01N","research[5]":"R01O","research[6]":"R01P","research[7]":"R021","research[8]":"R04I","bonus[0]":"n02K","bonus[1]":"nfv2","bonus[2]":"nvr2","bonus[3]":"ncb4","bonus[4]":"nvr1","bonus[5]":"nfv4","bonus[6]":"n02J","bonus[7]":"nvr0","bonus[8]":"n026","bonus[9]":"ncb7","bonus[10]":"ncb6","bonus[11]":"nef0"},A19C:{auraPickId:"A0AF",raceInfoId:"A0NZ",hero1:"Nrob",hero2:"Nalc",hero3:"Ntin",hero4:"Hdgo",castle1:"o007",castle2:"o008",castle3:"o009",barrack1:"h002",barrack2:"h00J",barrack3:"h00K",barrack4:"h012",tower:"o013",bonusBuilding:"o01O",t1Melee:"nfrl",t1Range:"nitt",t1Mage:"nsra",t2Siege:"nwrg",t3Air:"nzep",t4Art:"nnmg",meleeUp:"Rhhb",rangeUp:"Rhst",magicUp:"Rhfc",armorUp:"Rhla",stenkaUp:"Rhri","research[0]":"R00A","research[1]":"R00B","research[2]":"R00C","research[3]":"R00D","research[4]":"R00E","research[5]":"R008","research[6]":"R009","research[7]":"R01S","research[8]":"R04K","bonus[0]":"h030","bonus[1]":"nmr4","bonus[2]":"hcas","bonus[3]":"hlum","bonus[4]":"nefm","bonus[5]":"ndh1","bonus[6]":"h02S","bonus[7]":"halt","bonus[8]":"ngwr","bonus[9]":"nmr5","bonus[10]":"ndh0","bonus[11]":"nef0"},A19D:{auraPickId:"A0AG",raceInfoId:"A0O2",hero1:"Obla",hero2:"Oshd",hero3:"Odrt",hero4:"E007",castle1:"o00E",castle2:"o00F",castle3:"o00J",barrack1:"h000",barrack2:"h00M",barrack3:"h00N",barrack4:"h015",tower:"o010",bonusBuilding:"o01Q",t1Melee:"ogrk",t1Range:"ohun",t1Mage:"odoc",t2Siege:"onzg",t3Air:"otbr",t4Art:"ocat",meleeUp:"Rolf",rangeUp:"Rows",magicUp:"Rowd",armorUp:"Rwdm",stenkaUp:"Ropm","research[0]":"R00I","research[1]":"R00J","research[2]":"R00K","research[3]":"R00L","research[4]":"R00M","research[5]":"R00N","research[6]":"R00O","research[7]":"R01U","research[8]":"R02L","bonus[0]":"oshy","bonus[1]":"npgf","bonus[2]":"ndrb","bonus[3]":"ocbw","bonus[4]":"ovln","bonus[5]":"h03C","bonus[6]":"nwc2","bonus[7]":"n01Y","bonus[8]":"ncbb","bonus[9]":"nwc1","bonus[10]":"otrb","bonus[11]":"nef0"},A19E:{auraPickId:"A0AL",raceInfoId:"A0O4",hero1:"Nplh",hero2:"Ucrl",hero3:"Nfir",hero4:"Uwar",castle1:"o00N",castle2:"o00O",castle3:"o00P",barrack1:"h007",barrack2:"h00P",barrack3:"h00O",barrack4:"h016",tower:"o017",bonusBuilding:"o01S",t1Melee:"n04Z",t1Range:"ndqn",t1Mage:"nerd",t2Siege:"nfel",t3Air:"ubsp",t4Art:"nina",meleeUp:"Rume",rangeUp:"Rubu",magicUp:"Ruba",armorUp:"Ruar",stenkaUp:"Ruex","research[0]":"Rucr","research[1]":"R00W","research[2]":"R00X","research[3]":"R00Y","research[4]":"R00Z","research[5]":"R010","research[6]":"R011","research[7]":"R01W","research[8]":"R04J","bonus[0]":"usap","bonus[1]":"ugrv","bonus[2]":"nmrf","bonus[3]":"bshi","bonus[4]":"h0BQ","bonus[5]":"nmra","bonus[6]":"u00R","bonus[7]":"ncnt","bonus[8]":"nmrb","bonus[9]":"uaod","bonus[10]":"nmrc","bonus[11]":"nef0"},A19F:{auraPickId:"A0AM",raceInfoId:"A0O6",hero1:"Opgh",hero2:"Nbbc",hero3:"Ofar",hero4:"Nman",castle1:"o00Q",castle2:"o00G",castle3:"o00R",barrack1:"h008",barrack2:"h00T",barrack3:"h00S",barrack4:"h018",tower:"o016",bonusBuilding:"o01U",t1Melee:"nchg",t1Range:"ngns",t1Mage:"nchw",t2Siege:"nchr",t3Air:"o03G",t4Art:"ninc",meleeUp:"Rusl",rangeUp:"Rura",magicUp:"Rupm",armorUp:"Rusm",stenkaUp:"Rugf","research[0]":"R018","research[1]":"R019","research[2]":"R01A","research[3]":"R01B","research[4]":"R01C","research[5]":"Rusp","research[6]":"R01D","research[7]":"R01Y","research[8]":"R02W","bonus[0]":"nef3","bonus[1]":"o04H","bonus[2]":"negm","bonus[3]":"nef4","bonus[4]":"nef5","bonus[5]":"nef6","bonus[6]":"nef2","bonus[7]":"unp1","bonus[8]":"ugol","bonus[9]":"unp2","bonus[10]":"ushp","bonus[11]":"nef0"},A19G:{auraPickId:"A0AO",raceInfoId:"A0O5",hero1:"Udea",hero2:"Nbrn",hero3:"Ulic",hero4:"Uktl",castle1:"o00K",castle2:"o00L",castle3:"o00M",barrack1:"h006",barrack2:"h00Q",barrack3:"h00R",barrack4:"h017",tower:"o018",bonusBuilding:"h03Y",t1Melee:"ugho",t1Range:"ucry",t1Mage:"unec",t2Siege:"uabo",t3Air:"ugar",t4Art:"umtw",meleeUp:"Ruwb",rangeUp:"Ruac",magicUp:"Rune",armorUp:"Rusf",stenkaUp:"Rufb","research[0]":"R012","research[1]":"Rupc","research[2]":"R014","research[3]":"R013","research[4]":"R015","research[5]":"R016","research[6]":"R017","research[7]":"R01X","research[8]":"R04H","bonus[0]":"h03J","bonus[1]":"h03K","bonus[2]":"h03D","bonus[3]":"h03M","bonus[4]":"h03N","bonus[5]":"h03O","bonus[6]":"h03P","bonus[7]":"h03R","bonus[8]":"h03S","bonus[9]":"h03E","bonus[10]":"h03U","bonus[11]":"nef0"},A19H:{auraPickId:"A0AJ",raceInfoId:"A0O8",hero1:"Edem",hero2:"Eevi",hero3:"Nngs",hero4:"HM0m",castle1:"o00T",castle2:"o00U",castle3:"o00S",barrack1:"h009",barrack2:"h00W",barrack3:"h00X",barrack4:"h01A",tower:"o01A",bonusBuilding:"o01W",t1Melee:"nmyr",t1Range:"nsnp",t1Mage:"nnsw",t2Siege:"nnrg",t3Air:"nwgs",t4Art:"nhyc",meleeUp:"Rnat",rangeUp:"Recb",magicUp:"Rnsw",armorUp:"Rnam",stenkaUp:"Reht","research[0]":"Repb","research[1]":"R01E","research[2]":"R01G","research[3]":"Reuv","research[4]":"Rews","research[5]":"R01F","research[6]":"R01H","research[7]":"R04W","research[8]":"R03Y","bonus[0]":"nshp","bonus[1]":"emow","bonus[2]":"nct1","bonus[3]":"etoa","bonus[4]":"nmrk","bonus[5]":"eate","bonus[6]":"nfv3","bonus[7]":"x00~","bonus[8]":"n041","bonus[9]":"nfv0","bonus[10]":"etoe","bonus[11]":"nef0"},A19J:{auraPickId:"A213",raceInfoId:"A210",hero1:"O045",hero2:"O046",hero3:"O047",hero4:"O048",castle1:"o05B",castle2:"o05C",castle3:"o05D",barrack1:"o057",barrack2:"o058",barrack3:"o059",barrack4:"o05A",tower:"o056",bonusBuilding:"o05E",t1Melee:"o050",t1Range:"o051",t1Mage:"o052",t2Siege:"o053",t3Air:"o054",t4Art:"o055",meleeUp:"R081",rangeUp:"R082",magicUp:"R085",armorUp:"R083",stenkaUp:"R084","research[0]":"R08F","research[1]":"R087","research[2]":"R088","research[3]":"R089","research[4]":"R08G","research[5]":"R08B","research[6]":"R08C","research[7]":"R08D","research[8]":"R08E","bonus[0]":"o05V","bonus[1]":"o05L","bonus[2]":"o05M","bonus[3]":"o05J","bonus[4]":"o05H","bonus[5]":"o05S","bonus[6]":"o05F","bonus[7]":"o05Q","bonus[8]":"o05O","bonus[9]":"o05U","bonus[10]":"o05Y","bonus[11]":"nef0"},A19I:{auraPickId:"A18A",raceInfoId:"A189",hero1:"O041",hero2:"O042",hero3:"O043",hero4:"O044",castle1:"n02Y",castle2:"n02Z",castle3:"n030",barrack1:"n02S",barrack2:"n02T",barrack3:"n02U",barrack4:"n02V",tower:"o03O",bonusBuilding:"n031",t1Melee:"o03I",t1Range:"o03J",t1Mage:"o03K",t2Siege:"o03L",t3Air:"o03M",t4Art:"o03N",meleeUp:"R07A",rangeUp:"R07B",magicUp:"R07E",armorUp:"R07C",stenkaUp:"R07D","research[0]":"R07G","research[1]":"R07H","research[2]":"R07I","research[3]":"R07J","research[4]":"R07K","research[5]":"R07L","research[6]":"R07M","research[7]":"R07N","research[8]":"R07O","bonus[0]":"n032","bonus[1]":"n033","bonus[2]":"n034","bonus[3]":"n035","bonus[4]":"n036","bonus[5]":"n037","bonus[6]":"n038","bonus[7]":"n039","bonus[8]":"n03A","bonus[9]":"n03B","bonus[10]":"n03C","bonus[11]":"nef0"},A19K:{auraPickId:"A18B",raceInfoId:"A187",hero1:"E00J",hero2:"E00K",hero3:"E00M",hero4:"E00O",castle1:"e00E",castle2:"e00F",castle3:"e00G",barrack1:"h02N",barrack2:"h02U",barrack3:"h02V",barrack4:"h02W",tower:"o04M",bonusBuilding:"o04N",t1Melee:"n01N",t1Range:"n04C",t1Mage:"n04D",t2Siege:"n04E",t3Air:"n04F",t4Art:"n04G",meleeUp:"R02H",rangeUp:"R06J",magicUp:"R078",armorUp:"R076",stenkaUp:"R077","research[0]":"R090","research[1]":"R079","research[2]":"R07F","research[3]":"R07P","research[4]":"R07R","research[5]":"R07Z","research[6]":"R08M","research[7]":"R07X","research[8]":"R080","bonus[0]":"o04W","bonus[1]":"e00Q","bonus[2]":"e00S","bonus[3]":"e00V","bonus[4]":"e00W","bonus[5]":"e00Y","bonus[6]":"e015","bonus[7]":"e010","bonus[8]":"e013","bonus[9]":"h03G","bonus[10]":"n04R","bonus[11]":"nef0"},A19L:{auraPickId:"A1DT",raceInfoId:"A1EW",hero1:"N05K",hero2:"N05N",hero3:"N05L",hero4:"N05M",castle1:"n054",castle2:"n055",castle3:"n056",barrack1:"n05E",barrack2:"n05F",barrack3:"n05G",barrack4:"n05H",tower:"n05D",bonusBuilding:"n05I",t1Melee:"n057",t1Range:"n058",t1Mage:"n05A",t2Siege:"n059",t3Air:"n05B",t4Art:"n05C",meleeUp:"R0AA",rangeUp:"R0AE",magicUp:"R0AH",armorUp:"R0AF",stenkaUp:"R0AG","research[0]":"R0AJ","research[1]":"R0AK","research[2]":"R0AL","research[3]":"R0AN","research[4]":"R0AM","research[5]":"R0AO","research[6]":"R0AP","research[7]":"R0AQ","research[8]":"R0AS","bonus[0]":"n065","bonus[1]":"n05J","bonus[2]":"n05Z","bonus[3]":"n05Q","bonus[4]":"n061","bonus[5]":"n05S","bonus[6]":"n05U","bonus[7]":"n05V","bonus[8]":"n05X","bonus[9]":"n064","bonus[10]":"n066","bonus[11]":"nef0"}},codes:{A04A:"A04A",A09T:"A09T",A0A8:"A0A8",A0A9:"A0A9",A0AC:"A0AC",A0AE:"A0AE",A0AQ:"A0AQ",A0AR:"A0AR",A0AT:"A0AT",A0AU:"A0AU",A0AW:"A0AW",A0AZ:"A0AZ",A0IE:"A0IE",A0JY:"A0JY",A0MJ:"A0MJ",A0MM:"A0MM",A0OB:"A0OB",A0OD:"A0OD",A0OL:"A0OL",A0PQ:"A0PQ",A0Q0:"A0Q0",A0R2:"A0R2",A0R6:"A0R6",A0V7:"A0V7",A0V9:"A0V9",A0VV:"A0VV",A0YX:"A0YX",A104:"A104",A18E:"A18E",A190:"A190",A191:"A191",A192:"A192",A193:"A193",A194:"A194",A195:"A195",A196:"A196",A197:"A197",A198:"A198",A199:"A199",A19A:"A19A",A19B:"A19B",A19C:"A19C",A19D:"A19D",A19E:"A19E",A19F:"A19F",A19G:"A19G",A19H:"A19H",A19I:"A19I",A19J:"A19J",A19K:"A19K",A19L:"A19L",A19P:"A19P",A19R:"A19R",A19T:"A19T",A1BW:"A1BW",A1C0:"A1C0",A1DW:"A1DW",A1DY:"A1DY",A211:"A211",A214:"A214",A215:"A215",A24O:"A24O",A24P:"A24P",A24R:"A24R",A24X:"A24X",A24Y:"A24Y",A299:"A299",A34G:"A34G",A350:"A350",A351:"A351",ACsm:"ACsm",AM2s:"AM2v",AM2t:"legacy0:AM2t",E007:"E007",E009:"E009",E00J:"E00J",E00K:"E00K",E00M:"E00M",E00O:"E00O",E00P:"E00P",E01B:"E01B",Edem:"Edem",Edmm:"Edmm",Eevi:"Eevi",Efur:"Efur",Eill:"Eill",Eilm:"Eilm",Ekee:"Ekee",Ekgg:"Ekgg",Em1s:"Em1s",Emfr:"Emfr",Emns:"Emns",Emoo:"Emoo",Etyr:"Etyr",Ewar:"Ewar",Ewrd:"Ewrd",H01D:"H01D",H01J:"H01J",H028:"H028",H02G:"H02G",H02H:"H02H",H02I:"H02I",H02J:"H02J",H02K:"H02K",HGXZ:"HGXZ",HM01:"HM01",HM02:"HM02",HM03:"HM03",HM04:"HM04",HM05:"HM05",HM06:"HM06",HM07:"HM07",HM08:"HM08",HM09:"HM09",HM0a:"HM0a",HM0b:"HM0b",HM0c:"HM0c",HM0d:"HM0d",HM0e:"HM0e",HM0f:"HM0f",HM0g:"HM0g",HM0h:"HM0h",HM0i:"HM0i",HM0j:"HM0j",HM0k:"HM0k",HM0l:"HM0l",HM0m:"HM0m",HSar:"HSar",HTyr:"HTyr",Hamg:"Hamg",Hant:"Hant",Hapm:"Hapm",Harf:"Harf",Hdgo:"Hdgo",Hgam:"Hgam",Hhkl:"Hhkl",Hjai:"Hjai",Hkal:"Hkal",Hlgr:"Hlgr",Hmgd:"Hmgd",Hmkg:"Hmkg",Hpal:"Hpal",InAu:"InAu",N01I:"N01I",N04N:"N04N",N04Z:"N04Z",N053:"N053",N05K:"N05K",N05L:"N05L",N05M:"N05M",N05N:"N05N",N067:"N067",N0KJ:"N0KJ",Nalc:"Nalc",Nbbc:"Nbbc",Nbrn:"Nbrn",Nbst:"Nbst",Nfir:"Nfir",Nman:"Nman",Nngs:"Nngs",Npld:"Npld",Nplh:"Nplh",Nrob:"Nrob",Nsjs:"Nsjs",Ntin:"Ntin",O02X:"O02X",O02Y:"O02Y",O037:"O037",O038:"O038",O039:"O039",O03D:"O03D",O040:"O040",O041:"O041",O042:"O042",O043:"O043",O044:"O044",O045:"O045",O046:"O046",O047:"O047",O048:"O048",O049:"O049",O04C:"O04C",O04O:"O04O",O04U:"O04U",O04Y:"O04Y",O04Z:"O04Z",O05N:"O05N",O060:"O060",Obla:"Obla",Ocb2:"Ocb2",Ocbh:"Ocbh",Odrt:"Odrt",Ofar:"Ofar",Ogld:"Ogld",Ogrh:"Ogrh",Opgh:"Opgh",Orex:"Orex",Orkn:"Orkn",Osam:"Osam",Oshd:"Oshd",Otch:"Otch",Othr:"Othr",R000:"R000",R001:"R001",R002:"R002",R003:"R003",R004:"R004",R005:"R005",R006:"R006",R007:"R007",R008:"R008",R009:"R009",R00A:"R00A",R00B:"R00B",R00C:"R00C",R00D:"R00D",R00E:"R00E",R00F:"R00F",R00G:"R00G",R00H:"R00H",R00I:"R00I",R00J:"R00J",R00K:"R00K",R00L:"R00L",R00M:"R00M",R00N:"R00N",R00O:"R00O",R00P:"R00P",R00Q:"R00Q",R00R:"R00R",R00S:"R00S",R00T:"R00T",R00U:"R00U",R00V:"R00V",R00W:"R00W",R00X:"R00X",R00Y:"R00Y",R00Z:"R00Z",R010:"R010",R011:"R011",R012:"R012",R013:"R013",R014:"R014",R015:"R015",R016:"R016",R017:"R017",R018:"R018",R019:"R019",R01A:"R01A",R01B:"R01B",R01C:"R01C",R01D:"R01D",R01E:"R01E",R01F:"R01F",R01G:"R01G",R01H:"R01H",R01I:"R01I",R01J:"R01J",R01K:"R01K",R01L:"R01L",R01M:"R01M",R01N:"R01N",R01O:"R01O",R01P:"R01P",R01Q:"R01Q",R01R:"R01R",R01S:"R01S",R01T:"R01T",R01U:"R01U",R01V:"R01V",R01W:"R01W",R01X:"R01X",R01Y:"R01Y",R01Z:"R01Z",R020:"R020",R021:"R021",R022:"R022",R023:"R023",R024:"R024",R025:"R025",R026:"R026",R027:"R027",R028:"R028",R029:"R029",R02A:"R02A",R02B:"R02B",R02C:"R02C",R02D:"R02D",R02E:"R02E",R02F:"R02F",R02H:"R02H",R02I:"R02I",R02J:"R02J",R02K:"R02K",R02L:"R02L",R02N:"R02N",R02O:"R02O",R02P:"R02P",R02Q:"R02Q",R02R:"R02R",R02S:"R02S",R02U:"R02U",R02V:"R02V",R02W:"R02W",R02X:"R02X",R02Z:"R02Z",R030:"R030",R031:"R031",R032:"R032",R033:"R033",R034:"R034",R036:"R036",R037:"R037",R038:"R038",R039:"R039",R03A:"R03A",R03B:"R03B",R03C:"R03C",R03D:"R03D",R03F:"R03F",R03G:"R03G",R03H:"R03H",R03I:"R03I",R03J:"R03J",R03K:"R03K",R03L:"R03L",R03M:"R03M",R03N:"R03N",R03O:"R03O",R03P:"R03P",R03Q:"R03Q",R03R:"R03R",R03S:"R03S",R03T:"R03T",R03U:"R03U",R03V:"R03V",R03W:"R03W",R03X:"R03X",R03Y:"R03Y",R03Z:"R03Z",R040:"R040",R041:"R041",R042:"R042",R043:"R043",R044:"R044",R045:"R045",R046:"R046",R047:"R047",R048:"R048",R049:"R049",R04A:"R04A",R04B:"R04B",R04C:"R04C",R04D:"R04D",R04E:"R04E",R04F:"R04F",R04G:"R04G",R04H:"R04H",R04I:"R04I",R04J:"R04J",R04K:"R04K",R04L:"R04L",R04M:"R04M",R04N:"R04N",R04O:"R04O",R04P:"R04P",R04Q:"R04Q",R04R:"R04R",R04S:"R04S",R04T:"R04T",R04U:"R04U",R04V:"R04V",R04W:"R04W",R04X:"R04X",R04Y:"R04Y",R04Z:"R04Z",R050:"R050",R051:"R051",R052:"R052",R053:"R053",R054:"R054",R055:"R055",R056:"R056",R057:"R057",R058:"R058",R059:"R059",R05A:"R05A",R05B:"R05B",R05C:"R05C",R05D:"R05D",R05E:"R05E",R05F:"R05F",R05G:"R05G",R05H:"R05H",R05I:"R05I",R05J:"R05J",R05L:"R05L",R05N:"R05N",R05O:"R05O",R05P:"R05P",R05Q:"legacy0:R05Q",R05R:"R05R",R05S:"R05S",R05T:"R05T",R05U:"R05U",R05V:"R05V",R05W:"R05W",R05X:"R05X",R05Y:"R05Y",R05Z:"R05Z",R060:"R060",R061:"R061",R062:"R062",R063:"R063",R064:"R064",R065:"R065",R066:"R066",R067:"R067",R068:"R068",R069:"R069",R06A:"R06A",R06B:"R06B",R06C:"R06C",R06D:"R06D",R06E:"R06E",R06F:"R06F",R06G:"R06G",R06H:"R06H",R06I:"R06I",R06J:"R06J",R06K:"R06K",R06L:"R06L",R06M:"R06M",R06N:"R06N",R06O:"R06O",R06P:"R06P",R06Q:"R06Q",R06R:"R06R",R06S:"R06S",R06T:"R06T",R06U:"R06U",R06V:"R06V",R06W:"R06W",R06X:"R06X",R06Y:"R06Y",R06Z:"R06Z",R070:"R070",R071:"R071",R072:"R072",R073:"R073",R074:"R074",R075:"R075",R076:"R076",R077:"R077",R078:"R078",R079:"R079",R07A:"R07A",R07B:"R07B",R07C:"R07C",R07D:"R07D",R07E:"R07E",R07F:"R07F",R07G:"R07G",R07H:"R07H",R07I:"R07I",R07J:"R07J",R07K:"R07K",R07L:"R07L",R07M:"R07M",R07N:"R07N",R07O:"R07O",R07P:"R07P",R07Q:"R07Q",R07R:"R07R",R07S:"R07S",R07T:"R07T",R07U:"R07U",R07V:"R07V",R07W:"R07W",R07X:"R07X",R07Y:"R07Y",R07Z:"R07Z",R080:"R080",R081:"R081",R082:"R082",R083:"R083",R084:"R084",R085:"R085",R087:"R087",R088:"R088",R089:"R089",R08A:"R08A",R08B:"R08B",R08C:"R08C",R08D:"R08D",R08E:"R08E",R08F:"R08F",R08G:"R08G",R08H:"R08H",R08I:"R08I",R08J:"R08J",R08K:"R08K",R08L:"R08L",R08M:"R08M",R08N:"R08N",R08O:"R08O",R08P:"R08P",R08Q:"R08Q",R08R:"R08R",R08S:"R08S",R08T:"R08T",R08U:"R08U",R08V:"R08V",R08W:"R08W",R08X:"R08X",R08Y:"R08Y",R08Z:"R08Z",R090:"R090",R092:"R092",R093:"R093",R094:"R094",R095:"R095",R096:"R096",R097:"R097",R098:"R098",R099:"R099",R09A:"R09A",R09B:"R09B",R09C:"R09C",R09D:"R09D",R09E:"R09E",R09F:"R09F",R09G:"R09G",R09H:"R09H",R09I:"R09I",R09K:"R09K",R09L:"R09L",R09M:"R09M",R09N:"R09N",R09O:"R09O",R09P:"R09P",R09Q:"R09Q",R09R:"R09R",R09S:"R09S",R09T:"R09T",R09U:"R09U",R09V:"R09V",R09W:"R09W",R09X:"R09X",R09Y:"R09Y",R09Z:"R09Z",R0A0:"R0A0",R0A1:"R0A1",R0A2:"R0A2",R0A3:"R0A3",R0A4:"R0A4",R0A5:"R0A5",R0A6:"R0A6",R0A7:"R0A7",R0A8:"R0A8",R0A9:"R0A9",R0AA:"R0AA",R0AB:"R0AB",R0AD:"R0AD",R0AE:"R0AE",R0AF:"R0AF",R0AG:"R0AG",R0AH:"R0AH",R0AI:"R0AI",R0AJ:"R0AJ",R0AK:"R0AK",R0AL:"R0AL",R0AM:"R0AM",R0AN:"R0AN",R0AO:"R0AO",R0AP:"R0AP",R0AQ:"R0AQ",R0AR:"R0AR",R0AS:"R0AS",R0AT:"R0AT",R0AU:"R0AU",R0AV:"R0AV",R0AW:"R0AW",R0AX:"R0AX",R0AY:"R0AY",R100:"R100",R139:"R139",R239:"R239",R339:"R339",RGPW:"RGPW",RM01:"RM01",RM02:"RM02",RM03:"RM03",RM04:"RM04",RM05:"RM05",RM06:"RM06",RM09:"RM09",RM0a:"RM0a",RM0b:"RM0b",RM0c:"RM0c",RM0d:"RM0d",RM0e:"RM0e",RM0f:"RM0f",RM0g:"RM0g",RM0h:"RM0h",RM0i:"RM0i",RM0j:"RM0j",RM0k:"RM0k",RM0l:"RM0l",RM0m:"RM0m",RM0n:"RM0n",RM0o:"RM0o",RM0p:"RM0p",RM0q:"RM0q",RM0r:"RM0r",RM0s:"RM0s",RM0t:"RM0t",RM0u:"RM0u",RM0v:"RM0v",RM0w:"RM0w",RM0x:"RM0x",RM0y:"RM0y",RM0z:"RM0z","RM0{":"RM0{","RM0|":"RM0|","RM0}":"RM0}","RM0~":"RM0~","RM1!":"RM1!",RM10:"RM10",RM11:"RM11",RM12:"RM12",RM13:"RM13",RM14:"RM14",RM15:"RM15",RM16:"RM16",RM17:"RM17",RM18:"RM1b",RM19:"RM1c",RM1a:"RM1d",RM1b:"RM1e",RM1c:"RM1f",RM1d:"RM1g",RM1e:"RM1h",RM1f:"legacy0:RM1f",RM1g:"legacy0:RM1g",RM1i:"RM1l",RM1j:"legacy0:RM1j",RM1k:"RM1n",RM1l:"legacy0:RM1l",RM1n:"RM1q",RM1o:"RM1a",RM1p:"RM1r",RM1q:"RM1s",RM1r:"RM1t",RM1s:"RM1u",RM1t:"RM1v",RM1u:"RM1w",RM1v:"RM1x",RM1w:"RM1y",RM1x:"RM1z",RM1y:"RM1{",RM1z:"RM1|","RM1{":"RM1}","RM1|":"RM1~","RM1~":"RM20","RM2!":"RM21",RM20:"RM22",RM21:"RM23",RM22:"RM24",RM23:"RM25",RM24:"RM26",RM25:"RM27",RM26:"RM28",RM27:"RM29",RM28:"RM2a",RM29:"RM2b",RM2a:"RM2c",Recb:"Recb",Redc:"Redc",Redt:"Redt",Reeb:"Reeb",Reec:"Reec",Rehs:"Rehs",Reht:"Reht",Reib:"Reib",Rema:"Rema",Remg:"Remg",Remk:"Remk",Renb:"Renb",Repb:"Repb",Repm:"Repm",Rerh:"Rerh",Rers:"Rers",Resc:"Resc",Resi:"Resi",Resm:"Resm",Resw:"Resw",Reuv:"Reuv",Rews:"Rews",Rgfo:"Rgfo",Rguv:"Rguv",Rhac:"Rhac",Rhan:"Rhan",Rhar:"Rhar",Rhcd:"Rhcd",Rhde:"Rhde",Rhfc:"Rhfc",Rhfl:"Rhfl",Rhfs:"Rhfs",Rhgb:"Rhgb",Rhhb:"Rhhb",Rhla:"Rhla",Rhlh:"Rhlh",Rhme:"Rhme",Rhpm:"Rhpm",Rhpt:"Rhpt",Rhra:"Rhra",Rhri:"Rhri",Rhrt:"Rhrt",Rhse:"Rhse",Rhss:"Rhss",Rhst:"Rhst",Rnam:"Rnam",Rnat:"Rnat",Rnen:"Rnen",Rnsb:"Rnsb",Rnsi:"Rnsi",Rnsw:"Rnsw",Roar:"Roar",Robf:"Robf",Robk:"Robk",Robs:"Robs",Roen:"Roen",Rolf:"Rolf",Rome:"Rome",Ropg:"Ropg",Ropm:"Ropm",Rora:"Rora",Rorb:"Rorb",Rosp:"Rosp",Rotr:"Rotr",Rovs:"Rovs",Rowd:"Rowd",Rows:"Rows",Rowt:"Rowt",Ruac:"Ruac",Ruar:"Ruar",Ruba:"Ruba",Rubu:"Rubu",Rucr:"Rucr",Ruex:"Ruex",Rufb:"Rufb",Rugf:"Rugf",Rume:"Rume",Rune:"Rune",Rupc:"Rupc",Rupm:"Rupm",Rura:"Rura",Rusf:"Rusf",Rusl:"Rusl",Rusm:"Rusm",Rusp:"Rusp",Ruwb:"Ruwb",Rwdm:"Rwdm",U00A:"U00A",U00B:"U00B",U00C:"U00C",U00D:"U00D",U00E:"U00E",U00G:"U00G",U00H:"U00H",U00I:"U00I",U00J:"U00J",U00L:"U00L",U00M:"U00M",U010:"U010",U01Z:"U01Z",U04Z:"U04Z",Uanb:"Uanb",Ucrl:"Ucrl",Udea:"Udea",Udre:"Udre",Udth:"Udth",Uktl:"Uktl",Ulic:"Ulic",Uwar:"Uwar",bshi:"bshi",darc:"darc",durg:"durg",dwhm:"dwhm",dwhr:"dwhr",dwhs:"dwhs",e000:"e000",e001:"e001",e002:"e002",e003:"e003",e004:"efon",e005:"e005",e006:"e006",e00B:"e00B",e00C:"e00C",e00D:"e00D",e00E:"e00E",e00F:"e00F",e00G:"e00G",e00H:"e00H",e00I:"e00I",e00N:"e00N",e00Q:"e00Q",e00R:"e00R",e00S:"e00S",e00T:"e00T",e00U:"e00U",e00V:"e00V",e00W:"e00W",e00X:"e00X",e00Y:"e00Y",e00Z:"e00Z",e010:"e010",e011:"e011",e012:"e012",e013:"e013",e014:"e014",e015:"e015",e016:"e016",e017:"e017",e018:"e018",e019:"e019",e01A:"e01A",e01C:"e01C",e01D:"e01D",e020:"e020",e066:"e066",e067:"e067",eaoe:"eaoe",eaom:"eaom",eaow:"eaow",earc:"earc",eate:"eate",ebal:"ebal",echm:"echm",edab:"edab",edcm:"edcm",eden:"eden",edob:"edob",edoc:"edoc",edos:"edos",edot:"edot",edrr:"edrr",edry:"edry",edtm:"edtm",efdr:"efdr",efon:"efon",ehpr:"ehpr",eilw:"eilw",emow:"emow",enec:"enec",ensh:"ensh",esen:"esen",eshd:"eshd",etoa:"etoa",etoe:"etoe",etol:"etol",etrp:"etrp",h000:"h000",h001:"h001",h002:"h002",h003:"h003",h004:"h004",h005:"h005",h006:"h006",h007:"h007",h008:"h008",h009:"h009",h00A:"h00A",h00B:"h00B",h00C:"h00C",h00D:"h00D",h00E:"h00E",h00F:"h00F",h00G:"h00G",h00H:"h00H",h00I:"h00I",h00J:"h00J",h00K:"h00K",h00L:"h00L",h00M:"h00M",h00N:"h00N",h00O:"h00O",h00P:"h00P",h00Q:"h00Q",h00R:"h00R",h00S:"h00S",h00T:"h00T",h00U:"h00U",h00V:"h00V",h00W:"h00W",h00X:"h00X",h00Y:"h00Y",h00Z:"h00Z",h010:"h010",h011:"h011",h012:"h012",h013:"h013",h014:"h014",h015:"h015",h016:"h016",h017:"h017",h018:"h018",h019:"h019",h01A:"h01A",h01B:"h01B",h01C:"h01C",h01E:"h01E",h01F:"h01F",h01G:"h01G",h01H:"h01H",h01I:"h01I",h01K:"h01K",h01L:"h01L",h01M:"h01M",h01N:"h01N",h01O:"h01O",h01P:"h01P",h01Q:"h01Q",h01R:"h01R",h01S:"h01S",h01T:"h01T",h01U:"h01U",h01V:"h01V",h01W:"h01W",h01X:"h01X",h01Y:"h01Y",h01Z:"h01Z",h020:"h020",h021:"h021",h022:"h022",h023:"h023",h024:"h024",h025:"h025",h026:"h026",h027:"h027",h029:"h029",h02A:"h02A",h02B:"h02B",h02C:"h02C",h02D:"h02D",h02E:"h02E",h02F:"h02F",h02L:"h02L",h02M:"h02M",h02N:"h02N",h02O:"h02O",h02Q:"h02Q",h02R:"h02R",h02S:"h02S",h02T:"h02T",h02U:"h02U",h02V:"h02V",h02W:"h02W",h02X:"h02X",h02Y:"h02Y",h02Z:"h02Z",h030:"h030",h031:"h031",h032:"h032",h033:"h033",h034:"h034",h035:"h035",h036:"h036",h037:"h037",h038:"h038",h039:"h039",h03A:"h03A",h03B:"h03B",h03C:"h03C",h03D:"h03D",h03E:"h03E",h03F:"h03F",h03G:"h03G",h03H:"h03H",h03I:"h03I",h03J:"h03J",h03K:"h03K",h03L:"h03L",h03M:"h03M",h03N:"h03N",h03O:"h03O",h03P:"h03P",h03R:"h03R",h03S:"h03S",h03U:"h03U",h03Y:"h03Y",h04P:"h04P",h0BQ:"h0BQ",h0RU:"h0RU",halt:"halt",harm:"harm",hars:"hars",hbar:"hbar",hbew:"hbew",hbla:"hbla",hboq:"hboq",hbot:"hbot",hbsh:"hbsh",hcas:"hcas",hcth:"hcth",hctq:"hctq",hctw:"hctw",hdhw:"hdhw",hfoo:"hfoo",hgra:"hgra",hgry:"hgry",hgtw:"hgtw",hgyr:"hgyr",hhes:"hhes",hkni:"hkni",hlum:"hlum",hmil:"hmil",hmpr:"hmpr",hmtt:"hmtt",hrif:"hrif",hrtt:"hrtt",hshy:"hshy",hsor:"hsor",hspt:"hspt",hvlt:"hvlt",hwat:"hwat",hwt2:"hwt2",hwt3:"hwt3",hwtw:"hwtw",n000:"n000",n001:"n001",n005:"n005",n006:"n006",n007:"n007",n008:"n008",n00A:"n00A",n00B:"n00B",n00C:"n00C",n00D:"n00D",n00E:"n00E",n00F:"n00F",n00G:"n00G",n00H:"n00H",n00I:"n00I",n00J:"n00J",n00K:"n00K",n00L:"n00L",n00M:"n00M",n00N:"n00N",n00O:"n00O",n00P:"n00P",n00Q:"n00Q",n00R:"n00R",n00S:"n00S",n00T:"n00T",n00U:"n00U",n00V:"n00V",n00W:"n00W",n00X:"n00X",n00Y:"n00Y",n00Z:"n00Z",n010:"n010",n011:"n011",n012:"n012",n013:"n013",n014:"n014",n015:"n015",n016:"n016",n017:"n017",n018:"n018",n019:"n019",n01A:"n01A",n01B:"n01B",n01D:"n01D",n01E:"n01E",n01F:"n01F",n01G:"n01G",n01J:"n01J",n01K:"n01K",n01L:"n01L",n01M:"n01M",n01N:"n01N",n01O:"n01O",n01P:"n01P",n01Q:"n01Q",n01R:"n01R",n01S:"n01S",n01T:"n01T",n01U:"n01U",n01V:"n01V",n01W:"n01W",n01X:"n01X",n01Y:"n01Y",n020:"n020",n021:"n021",n022:"n022",n023:"n023",n024:"n024",n025:"n025",n026:"n026",n027:"n027",n028:"n028",n029:"n029",n02A:"n02A",n02B:"n02B",n02C:"n02C",n02D:"n02D",n02E:"n02E",n02F:"n02F",n02G:"n02G",n02I:"n02I",n02J:"n02J",n02K:"n02K",n02L:"n02L",n02M:"n02M",n02N:"n02N",n02O:"n02O",n02P:"n02P",n02Q:"n02Q",n02R:"n02R",n02S:"n02S",n02T:"n02T",n02U:"n02U",n02V:"n02V",n02W:"n02W",n02X:"n02X",n02Y:"n02Y",n02Z:"n02Z",n030:"n030",n031:"n031",n032:"n032",n033:"n033",n034:"n034",n035:"n035",n036:"n036",n037:"n037",n038:"n038",n039:"n039",n03A:"n03A",n03B:"n03B",n03C:"n03C",n03H:"n03H",n03I:"n03I",n03J:"n03J",n03K:"n03K",n03L:"n03L",n03M:"n03M",n03P:"n03P",n03Q:"n03Q",n03R:"n03R",n03S:"n03S",n03T:"n03T",n03U:"n03U",n03V:"n03V",n03W:"n03W",n03X:"n03X",n03Y:"n03Y",n03Z:"n03Z",n040:"n040",n041:"n041",n042:"n042",n043:"n043",n044:"n044",n045:"n045",n046:"n046",n047:"n047",n048:"n048",n049:"n049",n04A:"n04A",n04C:"n04C",n04D:"n04D",n04E:"n04E",n04F:"n04F",n04G:"n04G",n04I:"n04I",n04J:"n04J",n04K:"n04K",n04L:"n04L",n04M:"n04M",n04N:"n04N",n04O:"n04O",n04P:"n04P",n04R:"n04R",n04S:"n04S",n04T:"n04T",n04U:"n04U",n04V:"n04V",n04W:"n04W",n04X:"n04X",n04Y:"n04Y",n04Z:"n04Z",n050:"n050",n051:"n051",n052:"n052",n054:"n054",n055:"n055",n056:"n056",n057:"n057",n058:"n058",n059:"n059",n05A:"n05A",n05B:"n05B",n05C:"n05C",n05D:"n05D",n05E:"n05E",n05F:"n05F",n05G:"n05G",n05H:"n05H",n05I:"n05I",n05J:"n05J",n05O:"n05O",n05P:"n05P",n05Q:"n05Q",n05R:"n05R",n05S:"n05S",n05T:"n05T",n05U:"n05U",n05V:"n05V",n05W:"n05W",n05X:"n05X",n05Y:"n05Y",n05Z:"n05Z",n060:"n060",n061:"n061",n062:"n062",n064:"n064",n065:"n065",n066:"n066",n06C:"n06C",n08T:"n08T",n991:"n991",nano:"nano",nass:"nass",nban:"nban",nbee:"nbee",nbel:"nbel",nbld:"nbld",nbrg:"nbrg",ncat:"ncat",ncaw:"ncaw",ncb0:"ncb0",ncb1:"ncb1",ncb2:"ncb2",ncb3:"ncb3",ncb4:"ncb4",ncb6:"ncb6",ncb7:"ncb7",ncb8:"ncb8",ncb9:"ncb9",ncba:"ncba",ncbb:"ncbb",ncbc:"ncbc",ncbd:"ncbd",nchg:"nchg",nchp:"nchp",nchr:"nchr",nchw:"nchw",ncnt:"ncnt",nct1:"nct1",nct2:"nct2",ndch:"ndch",ndh0:"ndh0",ndh1:"ndh1",ndmu:"ndmu",ndqn:"ndqn",ndqt:"ndqt",ndrb:"ndrb",ndrg:"ndrg",ndrk:"ndrk",ndro:"ndro",ndrr:"ndrr",ndrz:"ndrz",ndtr:"ndtr",nef0:"nef0",nef2:"nef2",nef3:"nef3",nef4:"nef4",nef5:"nef5",nef6:"nef6",nefm:"nefm",negm:"negm",nelb:"nelb",nele:"nele",nemi:"nemi",nenf:"nenf",nerd:"nerd",ners:"ners",nerw:"nerw",nfel:"nfel",nfgl:"nfgl",nfh0:"nfh0",nfod:"nfod",nfoh:"nfoh",nfot:"nfot",nfrl:"nfrl",nft1:"nft1",nftb:"nftb",nftr:"nftr",nftt:"nftt",nfv0:"nfv0",nfv2:"nfv2",nfv3:"nfv3",nfv4:"nfv4",ngad:"ngad",nggr:"nggr",ngir:"ngir",nglm:"nglm",ngme:"ngme",ngna:"ngna",ngns:"ngns",ngnw:"ngnw",ngrk:"ngrk",ngsp:"ngsp",ngwr:"ngwr",nhea:"nhea",nhef:"nhef",nhew:"nhew",nhyc:"nhyc",nhyh:"nhyh",nhym:"nhym",nina:"nina",ninc:"ninc",ninf:"ninf",nith:"nith",nitt:"nitt",nitw:"nitw",njg1:"njg1",njga:"njga",njgb:"njgb",njks:"njks",nkog:"nkog",nlld:"nlld",nlv1:"nlv1",nlv2:"nlv2",nlv3:"nlv3",nmed:"nmed",nmer:"nmer",nmfs:"nmfs",nmoo:"nmoo",nmpe:"nmpe",nmr0:"nmr0",nmr2:"nmr2",nmr3:"nmr3",nmr4:"nmr4",nmr5:"nmr5",nmr6:"nmr6",nmr7:"nmr7",nmr9:"nmr9",nmra:"nmra",nmrb:"nmrb",nmrc:"nmrc",nmrf:"nmrf",nmrk:"nmrk",nmsn:"nmsn",nmyr:"nmyr",nndk:"nndk",nnmg:"nnmg",nnrg:"nnrg",nnrs:"nnrs",nnsu:"nnsu",nnsw:"nnsw",nntr:"nntr",nnwr:"nnwr",nomg:"nomg",npfl:"npfl",npfm:"npfm",npgf:"npgf",npgr:"npgr",nplb:"nplb",nplg:"nplg",nqb3:"nqb3",nrel:"nrel",nrig:"nrig",nrog:"nrog",nsel:"nsel",nsgg:"nsgg",nshp:"nshp",nshr:"nshr",nska:"nska",nskf:"nskf",nskm:"nskm",nsko:"nsko",nslr:"nslr",nsnp:"nsnp",nsog:"nsog",nspp:"nspp",nsra:"nsra",nssn:"nssn",nsts:"nsts",nthr:"nthr",nttt:"nttt",nvdd:"nvdd",nvde:"nvde",nvdg:"nvdg",nvdl:"nvdl",nvdw:"nvdw",nvr0:"nvr0",nvr1:"nvr1",nvr2:"nvr2",nwc1:"nwc1",nwc2:"nwc2",nwen:"nwen",nwgs:"nwgs",nwgt:"nwgt",nwrg:"nwrg",nws1:"nws1",nwwg:"nwwg",nyym:"nyym",nzep:"nzep",nzom:"nzom",o000:"o000",o001:"o001",o002:"o002",o003:"o003",o004:"o004",o005:"o005",o006:"o006",o007:"o007",o008:"o008",o009:"o009",o00A:"o00A",o00B:"o00B",o00C:"o00C",o00D:"o00D",o00E:"o00E",o00F:"o00F",o00G:"o00G",o00H:"o00H",o00I:"o00I",o00J:"o00J",o00K:"o00K",o00L:"o00L",o00M:"o00M",o00N:"o00N",o00O:"o00O",o00P:"o00P",o00Q:"o00Q",o00R:"o00R",o00S:"o00S",o00T:"o00T",o00U:"o00U",o00V:"o00V",o00W:"o00W",o00X:"o00X",o00Y:"o00Y",o00Z:"o00Z",o010:"o010",o011:"o011",o012:"o012",o013:"o013",o014:"o014",o015:"o015",o016:"o016",o017:"o017",o018:"o018",o019:"o019",o01A:"o01A",o01B:"o01B",o01C:"o01C",o01D:"o01D",o01E:"o01E",o01F:"o01F",o01G:"o01G",o01H:"o01H",o01I:"o01I",o01J:"o01J",o01K:"o01K",o01L:"o01L",o01M:"o01M",o01N:"o01N",o01O:"o01O",o01P:"o01P",o01Q:"o01Q",o01R:"o01R",o01S:"o01S",o01T:"o01T",o01U:"o01U",o01V:"o01V",o01W:"o01W",o01X:"o01X",o01Z:"o01Z",o020:"o020",o021:"o021",o022:"o022",o023:"o023",o024:"o024",o025:"o025",o026:"o026",o027:"o027",o028:"o028",o029:"o029",o02B:"o02B",o02C:"o02C",o02D:"o02D",o02E:"o02E",o02F:"o02F",o02G:"o02G",o02H:"o02H",o02I:"o02I",o02J:"o02J",o02K:"o02K",o02L:"o02L",o02M:"o02M",o02N:"o02N",o02O:"o02O",o02P:"o02P",o02Q:"o02Q",o02R:"o02R",o02S:"o02S",o02T:"o02T",o02U:"o02U",o02V:"o02V",o02W:"o02W",o02Z:"o02Z",o030:"o030",o031:"o031",o032:"o032",o033:"o033",o034:"o034",o035:"o035",o03A:"o03A",o03C:"o03C",o03E:"o03E",o03F:"o03F",o03G:"o03G",o03H:"o03H",o03I:"o03I",o03J:"o03J",o03K:"o03K",o03L:"o03L",o03M:"o03M",o03N:"o03N",o03O:"o03O",o03P:"o03P",o03Q:"o03Q",o03R:"o03R",o03S:"o03S",o03T:"o03T",o03U:"o03U",o03V:"o03V",o03W:"o03W",o03X:"o03X",o03Y:"o03Y",o03Z:"o03Z",o04A:"o04A",o04B:"o04B",o04D:"o04D",o04E:"o04E",o04F:"o04F",o04G:"o04G",o04H:"o04H",o04I:"o04I",o04J:"o04J",o04K:"o04K",o04L:"o04L",o04M:"o04M",o04N:"o04N",o04P:"o04P",o04Q:"o04Q",o04R:"o04R",o04S:"o04S",o04T:"o04T",o04V:"o04V",o04W:"o04W",o04X:"o04X",o050:"o050",o051:"o051",o052:"o052",o053:"o053",o054:"o054",o055:"o055",o056:"o056",o057:"o057",o058:"o058",o059:"o059",o05A:"o05A",o05B:"o05B",o05C:"o05C",o05D:"o05D",o05E:"o05E",o05F:"o05F",o05G:"o05G",o05H:"o05H",o05I:"o05I",o05J:"o05J",o05K:"o05K",o05L:"o05L",o05M:"o05M",o05O:"o05O",o05P:"o05P",o05Q:"o05Q",o05S:"o05S",o05T:"o05T",o05U:"o05U",o05V:"o05V",o05W:"o05W",o05X:"o05X",o05Y:"o05Y",o1zg:"o1zg",oalt:"oalt",obar:"obar",obea:"obea",ocat:"ocat",ocbw:"ocbw",odkt:"odkt",odoc:"odoc",oeye:"oeye",ofor:"ofor",ofrt:"ofrt",ogre:"ogre",ogrk:"ogrk",ogru:"ogru",ohun:"ohun",okod:"okod",onzg:"onzg",oosc:"oosc",orai:"orai",oshm:"oshm",oshy:"oshy",osp2:"osp2",ospm:"ospm",ospw:"ospw",ostr:"ostr",osw1:"osw1",osw2:"osw2",oswy:"oswy",otau:"otau",otbr:"otbr",otrb:"otrb",otto:"otto",ovln:"ovln",owar:"owar",ownr:"ownr",owyv:"owyv",pivo:"pivo",seg0:"seg0",u001:"u001",u002:"u002",u003:"u003",u004:"u004",u009:"u009",u00O:"u00O",u00P:"u00P",u00Q:"u00Q",u00R:"u00R",u00S:"u00S",u00T:"u00T",u00U:"u00U",u00V:"u00V",u00W:"u00W",u00X:"u00X",u00Y:"u00Y",u00Z:"u00Z",u012:"u012",u013:"u013",u014:"u014",u015:"u015",u016:"u016",u017:"u017",u018:"u018",u019:"u019",u01A:"u01A",u01C:"u01C",u020:"u020",u021:"u021",u022:"u022",u04U:"u04Z",u04X:"u04Z",u04Z:"u04Z",u99T:"u99T",uabo:"uabo",uaod:"uaod",uarb:"uarb",uban:"uban",ubsp:"ubsp",ucry:"ucry",ufro:"ufro",ugar:"ugar",ugho:"ugho",ugol:"ugol",ugrv:"ugrv",umtw:"umtw",unec:"unec",unp1:"unp1",unp2:"unp2",usap:"usap",ushp:"ushp",uzg4:"uzg4",uzg5:"uzg5",uzg6:"uzg6",x002:"x002",x003:"x003",x007:"x007",x008:"x008",x009:"x009",x00a:"x00a",x00b:"x00b",x00c:"x00c",x00d:"x00d",x00e:"x00e",x00f:"x00f",x00g:"x00g",x00h:"x00h",x00i:"x00i",x00j:"x00j",x00k:"x00k",x00l:"x00l",x00m:"x00q",x00o:"x00s",x00p:"x00t",x00q:"x00u",x00s:"x00w",x00t:"x00x",x00u:"x00y",x00v:"x00z",x00w:"x00{",x00y:"x00}",x00z:"legacy0:x00z","x00{":"x01!","x00|":"x010","x00}":"x011","x00~":"x012","x01!":"x013",x010:"legacy0:x010",x011:"legacy0:x011",x012:"legacy0:x012",x013:"legacy0:x013",x014:"legacy0:x014",x015:"x015",x016:"legacy0:x016",x017:"x017",x018:"legacy0:x018",x019:"legacy0:x019",x01a:"legacy0:x01a",x01b:"legacy0:x01b",x01c:"legacy0:x01c",x01d:"legacy0:x01d",x01e:"x01e",x01f:"x01f",x01g:"x01k",x01h:"x01l",x01i:"x01m",x01j:"x01n",x01k:"x01o",x01l:"x01p",x01m:"x01q",x01n:"x01r",x01o:"x01s",x01p:"x01t",x01q:"x01u",x01r:"x01v",x01s:"x01w",x01t:"x01x",x01u:"x01y",x01v:"x01z",x01w:"x01{",x01x:"x01|",x01y:"x01}",x01z:"legacy0:x01z","x01{":"x02!","x01|":"x020","x01}":"x021","x01~":"x022","x02!":"x023",x020:"x024",x022:"x026",x023:"x027",x024:"x028",x025:"x029",x026:"x02a",x027:"x02b",x028:"x02c",x029:"x02d",x02a:"x02e",x02b:"x02f",x02c:"legacy0:x02c",x02d:"legacy0:x02d",x02e:"legacy0:x02e",x02f:"legacy0:x02f",x02g:"x02g",x02h:"x02h",x02i:"x02i",x02j:"legacy0:x02j",x02k:"legacy0:x02k",x02l:"x02p",x02m:"x02q",x02n:"x02r",x02o:"x02s",x02p:"x02t",x02q:"x02u",x02r:"x02v",x02s:"x02w",x02t:"x02x",x02u:"x02y",x02v:"x02z",x02w:"x02{",x02x:"x02|",x02y:"x02}",x02z:"legacy0:x02z","x02{":"legacy0:x02{","x02|":"legacy0:x02|","x02}":"x00p","x02~":"x02~",x030:"x030",x031:"x031",x032:"x032",x033:"x033",x034:"x034",x035:"x035",x036:"x036",x037:"x037",x038:"x038",x039:"x039",x03a:"x03d",x03d:"x03g",x03g:"x03j",x03h:"x03k",x03i:"x03l",x03j:"x03m",x03k:"x03n",x03l:"x03o",x03s:"x03v",x03t:"x03w"}},{id:"legacy1",map:"SurvivalChaosReforgedRank_1.59a_MMD_candidate.w3x",sha256:"76e1b92f9cfeec3dff60c3b2ca155630f7b2559dd28f0decd4fee600addefbc6",races:{A190:{auraPickId:"AM0|",raceInfoId:"AM0{",hero1:"HM0a",hero2:"HM0g",hero3:"HM0f",hero4:"HM0h",castle1:"x008",castle2:"o04Q",castle3:"x009",barrack1:"x029",barrack2:"x02a",barrack3:"x02b",barrack4:"x02c",tower:"x02d",bonusBuilding:"x02e",t1Melee:"n00O",t1Range:"x01z",t1Mage:"x01{",t2Siege:"x01t",t3Air:"n00Q",t4Art:"x01|",meleeUp:"RM0d",rangeUp:"RM0e",magicUp:"RM0h",armorUp:"RM0f",stenkaUp:"RM0g","research[0]":"R031","research[1]":"RM1s","research[2]":"RM1r","research[3]":"RM1z","research[4]":"RM1u","research[5]":"RM1}","research[6]":"RM24","research[7]":"RM1|","research[8]":"RM1t","bonus[0]":"n02N","bonus[1]":"n00I","bonus[2]":"n00J","bonus[3]":"n00E","bonus[4]":"h01C","bonus[5]":"n00G","bonus[6]":"n00H","bonus[7]":"h02E","bonus[8]":"n00K","bonus[9]":"h02F","bonus[10]":"n02M","bonus[11]":"nef0"},A191:{auraPickId:"AM0a",raceInfoId:"AM09",hero1:"H02G",hero2:"H02H",hero3:"H02I",hero4:"H02J",castle1:"x002",castle2:"o04R",castle3:"x003",barrack1:"x02q",barrack2:"x02r",barrack3:"x02s",barrack4:"x02t",tower:"x02f",bonusBuilding:"x02u",t1Melee:"x00x",t1Range:"x00z",t1Mage:"x00{",t2Siege:"x00y",t3Air:"x02v",t4Art:"x02w",meleeUp:"RM01",rangeUp:"RM02",magicUp:"RM06",armorUp:"RM03",stenkaUp:"RM04","research[0]":"RM1g","research[1]":"RM0c","research[2]":"RM25","research[3]":"RM27","research[4]":"RM26","research[5]":"RM1f","research[6]":"RM1l","research[7]":"RM28","research[8]":"R020","bonus[0]":"o04X","bonus[1]":"n02P","bonus[2]":"h02R","bonus[3]":"h02X","bonus[4]":"n00C","bonus[5]":"n00D","bonus[6]":"n00A","bonus[7]":"n00B","bonus[8]":"n02L","bonus[9]":"h02Y","bonus[10]":"h02Z","bonus[11]":"nef0"},A192:{auraPickId:"A0V5",raceInfoId:"A0V4",hero1:"U00A",hero2:"U00B",hero3:"U00C",hero4:"U00E",castle1:"o02F",castle2:"o02G",castle3:"o02H",barrack1:"o02P",barrack2:"o02Q",barrack3:"o02R",barrack4:"o02S",tower:"o02O",bonusBuilding:"n00T",t1Melee:"o02I",t1Range:"o02J",t1Mage:"o02K",t2Siege:"o02L",t3Air:"o02M",t4Art:"o02N",meleeUp:"R04Z",rangeUp:"R054",magicUp:"R05E",armorUp:"R057",stenkaUp:"R059","research[0]":"R05F","research[1]":"R05G","research[2]":"R05H","research[3]":"R05I","research[4]":"R05J","research[5]":"RM0v","research[6]":"R05L","research[7]":"RM0u","research[8]":"","bonus[0]":"n016","bonus[1]":"n02C","bonus[2]":"n00Y","bonus[3]":"n00Z","bonus[4]":"n014","bonus[5]":"n011","bonus[6]":"n013","bonus[7]":"n02B","bonus[8]":"n02G","bonus[9]":"x010","bonus[10]":"n02F","bonus[11]":"nef0"},A193:{auraPickId:"AM2u",raceInfoId:"x00n",hero1:"HM09",hero2:"HM08",hero3:"Em1s",hero4:"HM0j",castle1:"o02C",castle2:"o04P",castle3:"x00m",barrack1:"x02x",barrack2:"x02y",barrack3:"x02z",barrack4:"x02{",tower:"x02}",bonusBuilding:"x02|",t1Melee:"nenf",t1Range:"nbrg",t1Mage:"nmed",t2Siege:"nano",t3Air:"x02!",t4Art:"x020",meleeUp:"RM1a",rangeUp:"RM1c",magicUp:"AM2t",armorUp:"RM1b",stenkaUp:"RM1d","research[0]":"R055","research[1]":"RM1n","research[2]":"R05C","research[3]":"RM29","research[4]":"R058","research[5]":"R05A","research[6]":"RM1h","research[7]":"R056","research[8]":"R05B","bonus[0]":"h0RU","bonus[1]":"n991","bonus[2]":"n02E","bonus[3]":"h032","bonus[4]":"n02O","bonus[5]":"h033","bonus[6]":"h034","bonus[7]":"edab","bonus[8]":"h02B","bonus[9]":"nttt","bonus[10]":"h035","bonus[11]":"nef0"},A194:{auraPickId:"A107",raceInfoId:"A106",hero1:"O02X",hero2:"O037",hero3:"O038",hero4:"O039",castle1:"h01Z",castle2:"h01K",castle3:"h01L",barrack1:"h01N",barrack2:"h01O",barrack3:"h01P",barrack4:"h01Q",tower:"n01R",bonusBuilding:"h01M",t1Melee:"o03Y",t1Range:"o02Z",t1Mage:"o030",t2Siege:"o031",t3Air:"o032",t4Art:"o033",meleeUp:"R05P",rangeUp:"R05R",magicUp:"R05V",armorUp:"R05S",stenkaUp:"R05U","research[0]":"R05Y","research[1]":"R05Z","research[2]":"R061","research[3]":"R068","research[4]":"R069","research[5]":"R06A","research[6]":"R06B","research[7]":"R06C","research[8]":"R06D","bonus[0]":"h01W","bonus[1]":"n021","bonus[2]":"h01U","bonus[3]":"h01R","bonus[4]":"n01K","bonus[5]":"h02A","bonus[6]":"h01V","bonus[7]":"h01T","bonus[8]":"n01M","bonus[9]":"n01P","bonus[10]":"n01Q","bonus[11]":"nef0"},A195:{auraPickId:"AM2c",raceInfoId:"AM7y",hero1:"HM0b",hero2:"HM0l",hero3:"HM0c",hero4:"HM0k",castle1:"u99T",castle2:"n01V",castle3:"n01W",barrack1:"h01X",barrack2:"h01Y",barrack3:"h020",barrack4:"h021",tower:"o03C",bonusBuilding:"x030",t1Melee:"x031",t1Range:"x032",t1Mage:"x033",t2Siege:"x034",t3Air:"x038",t4Art:"x035",meleeUp:"RM0w",rangeUp:"RM0y",magicUp:"RM0{",armorUp:"RM0x",stenkaUp:"RM0z","research[0]":"RM2a","research[1]":"RM2c","research[2]":"RM23","research[3]":"RM1!","research[4]":"R0AD","research[5]":"RM20","research[6]":"RM21","research[7]":"RM22","research[8]":"RM2b","bonus[0]":"h036","bonus[1]":"h037","bonus[2]":"n018","bonus[3]":"o02V","bonus[4]":"h038","bonus[5]":"n00S","bonus[6]":"n00F","bonus[7]":"h039","bonus[8]":"h03A","bonus[9]":"h03B","bonus[10]":"u012","bonus[11]":"nef0"},A196:{auraPickId:"A06L",raceInfoId:"A0NY",hero1:"Hpal",hero2:"Hapm",hero3:"Hamg",hero4:"HTyr",castle1:"o002",castle2:"o003",castle3:"o004",barrack1:"h001",barrack2:"h00D",barrack3:"h00C",barrack4:"h010",tower:"o014",bonusBuilding:"o01M",t1Melee:"hfoo",t1Range:"ngna",t1Mage:"nemi",t2Siege:"hkni",t3Air:"hgry",t4Art:"hrtt",meleeUp:"Rhme",rangeUp:"Rhlh",magicUp:"Rhpt",armorUp:"Rhar",stenkaUp:"Rhac","research[0]":"R000","research[1]":"Rhde","research[2]":"R001","research[3]":"R002","research[4]":"R003","research[5]":"Rhan","research[6]":"Rhfl","research[7]":"R01Q","research[8]":"R04L","bonus[0]":"hvlt","bonus[1]":"hwtw","bonus[2]":"nmr7","bonus[3]":"ncb8","bonus[4]":"ncb9","bonus[5]":"hbar","bonus[6]":"h03L","bonus[7]":"hgtw","bonus[8]":"ncba","bonus[9]":"hars","bonus[10]":"o04T","bonus[11]":"nef0"},A197:{auraPickId:"A0AI",raceInfoId:"A0O1",hero1:"Nbst",hero2:"Ogrh",hero3:"Othr",hero4:"Nsjs",castle1:"o00B",castle2:"o00C",castle3:"o00D",barrack1:"h004",barrack2:"h00E",barrack3:"h00H",barrack4:"h013",tower:"o012",bonusBuilding:"o01P",t1Melee:"ogru",t1Range:"nass",t1Mage:"oshm",t2Siege:"orai",t3Air:"owyv",t4Art:"ncat",meleeUp:"Ropg",rangeUp:"Rora",magicUp:"R071",armorUp:"Roar",stenkaUp:"Rosp","research[0]":"R00F","research[1]":"Roen","research[2]":"Rovs","research[3]":"Rorb","research[4]":"R00G","research[5]":"Robf","research[6]":"R00H","research[7]":"R01T","research[8]":"R04N","bonus[0]":"ofrt","bonus[1]":"obar","bonus[2]":"ncb1","bonus[3]":"ncb3","bonus[4]":"n01D","bonus[5]":"ncb2","bonus[6]":"oalt","bonus[7]":"ncb0","bonus[8]":"obea","bonus[9]":"npgr","bonus[10]":"n024","bonus[11]":"nef0"},A198:{auraPickId:"A0AB",raceInfoId:"A0O0",hero1:"Hant",hero2:"Hmkg",hero3:"Hkal",hero4:"Hhkl",castle1:"o005",castle2:"o006",castle3:"o000",barrack1:"h003",barrack2:"h00F",barrack3:"h00G",barrack4:"h011",tower:"o015",bonusBuilding:"o01N",t1Melee:"hhes",t1Range:"hrif",t1Mage:"hcth",t2Siege:"hmtt",t3Air:"hgyr",t4Art:"hbew",meleeUp:"Rhrt",rangeUp:"Rhra",magicUp:"Rhcd",armorUp:"Rhpm",stenkaUp:"Rhse","research[0]":"R004","research[1]":"RGPW","research[2]":"R005","research[3]":"Rhgb","research[4]":"Rhfs","research[5]":"R006","research[6]":"R007","research[7]":"R01R","research[8]":"R03F","bonus[0]":"hbla","bonus[1]":"n01X","bonus[2]":"hctw","bonus[3]":"e00I","bonus[4]":"nmr3","bonus[5]":"nct2","bonus[6]":"harm","bonus[7]":"hgra","bonus[8]":"nmer","bonus[9]":"ndch","bonus[10]":"u022","bonus[11]":"nef0"},A199:{auraPickId:"A0AN",raceInfoId:"A0O7",hero1:"Ewrd",hero2:"Emoo",hero3:"Efur",hero4:"Ekee",castle1:"e001",castle2:"e002",castle3:"e000",barrack1:"h00A",barrack2:"h00V",barrack3:"h00U",barrack4:"h019",tower:"o019",bonusBuilding:"o01V",t1Melee:"edoc",t1Range:"earc",t1Mage:"edot",t2Siege:"esen",t3Air:"ehpr",t4Art:"nmpe",meleeUp:"Resm",rangeUp:"Resw",magicUp:"Redt",armorUp:"Rema",stenkaUp:"Renb","research[0]":"Reeb","research[1]":"Rehs","research[2]":"Remk","research[3]":"Reib","research[4]":"Remg","research[5]":"Reec","research[6]":"Rerh","research[7]":"R01Z","research[8]":"Rgfo","bonus[0]":"nmr6","bonus[1]":"eaow","bonus[2]":"eaom","bonus[3]":"n08T","bonus[4]":"eaoe","bonus[5]":"n04M","bonus[6]":"etrp","bonus[7]":"eden","bonus[8]":"edos","bonus[9]":"etol","bonus[10]":"edob","bonus[11]":"nef0"},A19A:{auraPickId:"A0AK",raceInfoId:"A0O3",hero1:"Otch",hero2:"Osam",hero3:"Ogld",hero4:"Ocb2",castle1:"o00A",castle2:"o00I",castle3:"o00H",barrack1:"h005",barrack2:"h00I",barrack3:"h00L",barrack4:"h014",tower:"o011",bonusBuilding:"o01R",t1Melee:"nban",t1Range:"ngnw",t1Mage:"ospw",t2Siege:"otau",t3Air:"ownr",t4Art:"eilw",meleeUp:"Rome",rangeUp:"Robs",magicUp:"Rowt",armorUp:"Rotr",stenkaUp:"Robk","research[0]":"R00P","research[1]":"R03Z","research[2]":"R00S","research[3]":"R00U","research[4]":"R00T","research[5]":"R00R","research[6]":"R00V","research[7]":"R01V","research[8]":"R04Q","bonus[0]":"nft1","bonus[1]":"o04B","bonus[2]":"ncbc","bonus[3]":"ncbd","bonus[4]":"nmr0","bonus[5]":"otto","bonus[6]":"nmr9","bonus[7]":"ostr","bonus[8]":"ogre","bonus[9]":"o02E","bonus[10]":"ofor","bonus[11]":"nef0"},A19B:{auraPickId:"A0AH",raceInfoId:"A0O9",hero1:"Eill",hero2:"Ewar",hero3:"H028",hero4:"Etyr",castle1:"o00W",castle2:"o00X",castle3:"o00V",barrack1:"h00B",barrack2:"h00Z",barrack3:"h00Y",barrack4:"h01B",tower:"o01B",bonusBuilding:"o01X",t1Melee:"nbel",t1Range:"eshd",t1Mage:"hsor",t2Siege:"hmpr",t3Air:"hdhw",t4Art:"ebal",meleeUp:"Resc",rangeUp:"Rers",magicUp:"Redc",armorUp:"Repm",stenkaUp:"Resi","research[0]":"R01J","research[1]":"R01K","research[2]":"R01L","research[3]":"R01M","research[4]":"R01N","research[5]":"R01O","research[6]":"R01P","research[7]":"R021","research[8]":"R04I","bonus[0]":"n02K","bonus[1]":"nfv2","bonus[2]":"nvr2","bonus[3]":"ncb4","bonus[4]":"nvr1","bonus[5]":"nfv4","bonus[6]":"n02J","bonus[7]":"nvr0","bonus[8]":"n026","bonus[9]":"ncb7","bonus[10]":"ncb6","bonus[11]":"nef0"},A19C:{auraPickId:"A0AF",raceInfoId:"A0NZ",hero1:"Nrob",hero2:"Nalc",hero3:"Ntin",hero4:"Hdgo",castle1:"o007",castle2:"o008",castle3:"o009",barrack1:"h002",barrack2:"h00J",barrack3:"h00K",barrack4:"h012",tower:"o013",bonusBuilding:"o01O",t1Melee:"nfrl",t1Range:"nitt",t1Mage:"nsra",t2Siege:"nwrg",t3Air:"nzep",t4Art:"nnmg",meleeUp:"Rhhb",rangeUp:"Rhst",magicUp:"Rhfc",armorUp:"Rhla",stenkaUp:"Rhri","research[0]":"R00A","research[1]":"R00B","research[2]":"R00C","research[3]":"R00D","research[4]":"R00E","research[5]":"R008","research[6]":"R009","research[7]":"R01S","research[8]":"R04K","bonus[0]":"h030","bonus[1]":"nmr4","bonus[2]":"hcas","bonus[3]":"hlum","bonus[4]":"nefm","bonus[5]":"ndh1","bonus[6]":"h02S","bonus[7]":"halt","bonus[8]":"ngwr","bonus[9]":"nmr5","bonus[10]":"ndh0","bonus[11]":"nef0"},A19D:{auraPickId:"A0AG",raceInfoId:"A0O2",hero1:"Obla",hero2:"Oshd",hero3:"Odrt",hero4:"E007",castle1:"o00E",castle2:"o00F",castle3:"o00J",barrack1:"h000",barrack2:"h00M",barrack3:"h00N",barrack4:"h015",tower:"o010",bonusBuilding:"o01Q",t1Melee:"ogrk",t1Range:"ohun",t1Mage:"odoc",t2Siege:"onzg",t3Air:"otbr",t4Art:"ocat",meleeUp:"Rolf",rangeUp:"Rows",magicUp:"Rowd",armorUp:"Rwdm",stenkaUp:"Ropm","research[0]":"R00I","research[1]":"R00J","research[2]":"R00K","research[3]":"R00L","research[4]":"R00M","research[5]":"R00N","research[6]":"R00O","research[7]":"R01U","research[8]":"R02L","bonus[0]":"oshy","bonus[1]":"npgf","bonus[2]":"ndrb","bonus[3]":"ocbw","bonus[4]":"ovln","bonus[5]":"h03C","bonus[6]":"nwc2","bonus[7]":"n01Y","bonus[8]":"ncbb","bonus[9]":"nwc1","bonus[10]":"otrb","bonus[11]":"nef0"},A19E:{auraPickId:"A0AL",raceInfoId:"A0O4",hero1:"Nplh",hero2:"Ucrl",hero3:"Nfir",hero4:"Uwar",castle1:"o00N",castle2:"o00O",castle3:"o00P",barrack1:"h007",barrack2:"h00P",barrack3:"h00O",barrack4:"h016",tower:"o017",bonusBuilding:"o01S",t1Melee:"n04Z",t1Range:"ndqn",t1Mage:"nerd",t2Siege:"nfel",t3Air:"ubsp",t4Art:"nina",meleeUp:"Rume",rangeUp:"Rubu",magicUp:"Ruba",armorUp:"Ruar",stenkaUp:"Ruex","research[0]":"Rucr","research[1]":"R00W","research[2]":"R00X","research[3]":"R00Y","research[4]":"R00Z","research[5]":"R010","research[6]":"R011","research[7]":"R01W","research[8]":"R04J","bonus[0]":"usap","bonus[1]":"ugrv","bonus[2]":"nmrf","bonus[3]":"bshi","bonus[4]":"h0BQ","bonus[5]":"nmra","bonus[6]":"u00R","bonus[7]":"ncnt","bonus[8]":"nmrb","bonus[9]":"uaod","bonus[10]":"nmrc","bonus[11]":"nef0"},A19F:{auraPickId:"A0AM",raceInfoId:"A0O6",hero1:"Opgh",hero2:"Nbbc",hero3:"Ofar",hero4:"Nman",castle1:"o00Q",castle2:"o00G",castle3:"o00R",barrack1:"h008",barrack2:"h00T",barrack3:"h00S",barrack4:"h018",tower:"o016",bonusBuilding:"o01U",t1Melee:"nchg",t1Range:"ngns",t1Mage:"nchw",t2Siege:"nchr",t3Air:"o03G",t4Art:"ninc",meleeUp:"Rusl",rangeUp:"Rura",magicUp:"Rupm",armorUp:"Rusm",stenkaUp:"Rugf","research[0]":"R018","research[1]":"R019","research[2]":"R01A","research[3]":"R01B","research[4]":"R01C","research[5]":"Rusp","research[6]":"R01D","research[7]":"R01Y","research[8]":"R02W","bonus[0]":"nef3","bonus[1]":"o04H","bonus[2]":"negm","bonus[3]":"nef4","bonus[4]":"nef5","bonus[5]":"nef6","bonus[6]":"nef2","bonus[7]":"unp1","bonus[8]":"ugol","bonus[9]":"unp2","bonus[10]":"ushp","bonus[11]":"nef0"},A19G:{auraPickId:"A0AO",raceInfoId:"A0O5",hero1:"Udea",hero2:"Nbrn",hero3:"Ulic",hero4:"Uktl",castle1:"o00K",castle2:"o00L",castle3:"o00M",barrack1:"h006",barrack2:"h00Q",barrack3:"h00R",barrack4:"h017",tower:"o018",bonusBuilding:"h03Y",t1Melee:"ugho",t1Range:"ucry",t1Mage:"unec",t2Siege:"uabo",t3Air:"ugar",t4Art:"umtw",meleeUp:"Ruwb",rangeUp:"Ruac",magicUp:"Rune",armorUp:"Rusf",stenkaUp:"Rufb","research[0]":"R012","research[1]":"Rupc","research[2]":"R014","research[3]":"R013","research[4]":"R015","research[5]":"R016","research[6]":"R017","research[7]":"R01X","research[8]":"R04H","bonus[0]":"h03J","bonus[1]":"h03K","bonus[2]":"h03D","bonus[3]":"h03M","bonus[4]":"h03N","bonus[5]":"h03O","bonus[6]":"h03P","bonus[7]":"h03R","bonus[8]":"h03S","bonus[9]":"h03E","bonus[10]":"h03U","bonus[11]":"nef0"},A19H:{auraPickId:"A0AJ",raceInfoId:"A0O8",hero1:"Edem",hero2:"Eevi",hero3:"Nngs",hero4:"HM0m",castle1:"o00T",castle2:"o00U",castle3:"o00S",barrack1:"h009",barrack2:"h00W",barrack3:"h00X",barrack4:"h01A",tower:"o01A",bonusBuilding:"o01W",t1Melee:"nmyr",t1Range:"nsnp",t1Mage:"nnsw",t2Siege:"nnrg",t3Air:"nwgs",t4Art:"nhyc",meleeUp:"Rnat",rangeUp:"Recb",magicUp:"Rnsw",armorUp:"Rnam",stenkaUp:"Reht","research[0]":"Repb","research[1]":"R01E","research[2]":"R01G","research[3]":"Reuv","research[4]":"Rews","research[5]":"R01F","research[6]":"R01H","research[7]":"R04W","research[8]":"R03Y","bonus[0]":"nshp","bonus[1]":"emow","bonus[2]":"nct1","bonus[3]":"etoa","bonus[4]":"nmrk","bonus[5]":"eate","bonus[6]":"nfv3","bonus[7]":"x012","bonus[8]":"n041","bonus[9]":"nfv0","bonus[10]":"etoe","bonus[11]":"nef0"},A19J:{auraPickId:"A213",raceInfoId:"A210",hero1:"O045",hero2:"O046",hero3:"O047",hero4:"O048",castle1:"o05B",castle2:"o05C",castle3:"o05D",barrack1:"o057",barrack2:"o058",barrack3:"o059",barrack4:"o05A",tower:"o056",bonusBuilding:"o05E",t1Melee:"o050",t1Range:"o051",t1Mage:"o052",t2Siege:"o053",t3Air:"o054",t4Art:"o055",meleeUp:"R081",rangeUp:"R082",magicUp:"R085",armorUp:"R083",stenkaUp:"R084","research[0]":"R08F","research[1]":"R087","research[2]":"R088","research[3]":"R089","research[4]":"R08G","research[5]":"R08B","research[6]":"R08C","research[7]":"R08D","research[8]":"R08E","bonus[0]":"o05V","bonus[1]":"o05L","bonus[2]":"o05M","bonus[3]":"o05J","bonus[4]":"o05H","bonus[5]":"o05S","bonus[6]":"o05F","bonus[7]":"o05Q","bonus[8]":"o05O","bonus[9]":"o05U","bonus[10]":"o05Y","bonus[11]":"nef0"},A19I:{auraPickId:"A18A",raceInfoId:"A189",hero1:"O041",hero2:"O042",hero3:"O043",hero4:"O044",castle1:"n02Y",castle2:"n02Z",castle3:"n030",barrack1:"n02S",barrack2:"n02T",barrack3:"n02U",barrack4:"n02V",tower:"o03O",bonusBuilding:"n031",t1Melee:"o03I",t1Range:"o03J",t1Mage:"o03K",t2Siege:"o03L",t3Air:"o03M",t4Art:"o03N",meleeUp:"R07A",rangeUp:"R07B",magicUp:"R07E",armorUp:"R07C",stenkaUp:"R07D","research[0]":"R07G","research[1]":"R07H","research[2]":"R07I","research[3]":"R07J","research[4]":"R07K","research[5]":"R07L","research[6]":"R07M","research[7]":"R07N","research[8]":"R07O","bonus[0]":"n032","bonus[1]":"n033","bonus[2]":"n034","bonus[3]":"n035","bonus[4]":"n036","bonus[5]":"n037","bonus[6]":"n038","bonus[7]":"n039","bonus[8]":"n03A","bonus[9]":"n03B","bonus[10]":"n03C","bonus[11]":"nef0"},A19K:{auraPickId:"A18B",raceInfoId:"A187",hero1:"E00J",hero2:"E00K",hero3:"E00M",hero4:"E00O",castle1:"e00E",castle2:"e00F",castle3:"e00G",barrack1:"h02N",barrack2:"h02U",barrack3:"h02V",barrack4:"h02W",tower:"o04M",bonusBuilding:"o04N",t1Melee:"n01N",t1Range:"n04C",t1Mage:"n04D",t2Siege:"n04E",t3Air:"n04F",t4Art:"n04G",meleeUp:"R02H",rangeUp:"R06J",magicUp:"R078",armorUp:"R076",stenkaUp:"R077","research[0]":"R090","research[1]":"R079","research[2]":"R07F","research[3]":"R07P","research[4]":"R07R","research[5]":"R07Z","research[6]":"R08M","research[7]":"R07X","research[8]":"R080","bonus[0]":"o04W","bonus[1]":"e00Q","bonus[2]":"e00S","bonus[3]":"e00V","bonus[4]":"e00W","bonus[5]":"e00Y","bonus[6]":"e015","bonus[7]":"e010","bonus[8]":"e013","bonus[9]":"h03G","bonus[10]":"n04R","bonus[11]":"nef0"},A19L:{auraPickId:"A1DT",raceInfoId:"A1EW",hero1:"N05K",hero2:"N05N",hero3:"N05L",hero4:"N05M",castle1:"n054",castle2:"n055",castle3:"n056",barrack1:"n05E",barrack2:"n05F",barrack3:"n05G",barrack4:"n05H",tower:"n05D",bonusBuilding:"n05I",t1Melee:"n057",t1Range:"n058",t1Mage:"n05A",t2Siege:"n059",t3Air:"n05B",t4Art:"n05C",meleeUp:"R0AA",rangeUp:"R0AE",magicUp:"R0AH",armorUp:"R0AF",stenkaUp:"R0AG","research[0]":"R0AJ","research[1]":"R0AK","research[2]":"R0AL","research[3]":"R0AN","research[4]":"R0AM","research[5]":"R0AO","research[6]":"R0AP","research[7]":"R0AQ","research[8]":"R0AS","bonus[0]":"n065","bonus[1]":"n05J","bonus[2]":"n05Z","bonus[3]":"n05Q","bonus[4]":"n061","bonus[5]":"n05S","bonus[6]":"n05U","bonus[7]":"n05V","bonus[8]":"n05X","bonus[9]":"n064","bonus[10]":"n066","bonus[11]":"nef0"}},codes:{A04A:"A04A",A09T:"A09T",A0A8:"A0A8",A0A9:"A0A9",A0AC:"A0AC",A0AE:"A0AE",A0AQ:"A0AQ",A0AR:"A0AR",A0AT:"A0AT",A0AU:"A0AU",A0AW:"A0AW",A0AZ:"A0AZ",A0IE:"A0IE",A0JY:"A0JY",A0MJ:"A0MJ",A0MM:"A0MM",A0OB:"A0OB",A0OD:"A0OD",A0OL:"A0OL",A0PQ:"A0PQ",A0Q0:"A0Q0",A0R2:"A0R2",A0R6:"A0R6",A0V7:"A0V7",A0V9:"A0V9",A0VV:"A0VV",A0YX:"A0YX",A104:"A104",A18E:"A18E",A190:"A190",A191:"A191",A192:"A192",A193:"A193",A194:"A194",A195:"A195",A196:"A196",A197:"A197",A198:"A198",A199:"A199",A19A:"A19A",A19B:"A19B",A19C:"A19C",A19D:"A19D",A19E:"A19E",A19F:"A19F",A19G:"A19G",A19H:"A19H",A19I:"A19I",A19J:"A19J",A19K:"A19K",A19L:"A19L",A19P:"A19P",A19R:"A19R",A19T:"A19T",A1BW:"A1BW",A1C0:"A1C0",A1DW:"A1DW",A1DY:"A1DY",A211:"A211",A214:"A214",A215:"A215",A24O:"A24O",A24P:"A24P",A24R:"A24R",A24X:"A24X",A24Y:"A24Y",A299:"A299",A34G:"A34G",A350:"A350",A351:"A351",ACsm:"ACsm",AM2s:"legacy1:AM2s",AM2t:"AM2v",E007:"E007",E009:"E009",E00J:"E00J",E00K:"E00K",E00M:"E00M",E00O:"E00O",E00P:"E00P",E01B:"E01B",Edem:"Edem",Edmm:"Edmm",Eevi:"Eevi",Efur:"Efur",Eill:"Eill",Eilm:"Eilm",Ekee:"Ekee",Ekgg:"Ekgg",Em1s:"Em1s",Emfr:"Emfr",Emns:"Emns",Emoo:"Emoo",Etyr:"Etyr",Ewar:"Ewar",Ewrd:"Ewrd",H01D:"H01D",H01J:"H01J",H028:"H028",H02G:"H02G",H02H:"H02H",H02I:"H02I",H02J:"H02J",H02K:"H02K",HGXZ:"HGXZ",HM01:"HM01",HM02:"HM02",HM03:"HM03",HM04:"HM04",HM05:"HM05",HM06:"HM06",HM07:"HM07",HM08:"HM08",HM09:"HM09",HM0a:"HM0a",HM0b:"HM0b",HM0c:"HM0c",HM0d:"HM0d",HM0e:"HM0e",HM0f:"HM0f",HM0g:"HM0g",HM0h:"HM0h",HM0i:"HM0i",HM0j:"HM0j",HM0k:"HM0k",HM0l:"HM0l",HM0m:"HM0m",HM0n:"HM0n",HSar:"HSar",HTyr:"HTyr",Hamg:"Hamg",Hant:"Hant",Hapm:"Hapm",Harf:"Harf",Hdgo:"Hdgo",Hgam:"Hgam",Hhkl:"Hhkl",Hjai:"Hjai",Hkal:"Hkal",Hlgr:"Hlgr",Hmgd:"Hmgd",Hmkg:"Hmkg",Hpal:"Hpal",InAu:"InAu",N01I:"N01I",N04N:"N04N",N04Z:"N04Z",N053:"N053",N05K:"N05K",N05L:"N05L",N05M:"N05M",N05N:"N05N",N067:"N067",N0KJ:"N0KJ",Nalc:"Nalc",Nbbc:"Nbbc",Nbrn:"Nbrn",Nbst:"Nbst",Nfir:"Nfir",Nman:"Nman",Nngs:"Nngs",Npld:"Npld",Nplh:"Nplh",Nrob:"Nrob",Nsjs:"Nsjs",Ntin:"Ntin",O02X:"O02X",O02Y:"O02Y",O037:"O037",O038:"O038",O039:"O039",O03D:"O03D",O040:"O040",O041:"O041",O042:"O042",O043:"O043",O044:"O044",O045:"O045",O046:"O046",O047:"O047",O048:"O048",O049:"O049",O04C:"O04C",O04O:"O04O",O04U:"O04U",O04Y:"O04Y",O04Z:"O04Z",O05N:"O05N",O060:"O060",Obla:"Obla",Ocb2:"Ocb2",Ocbh:"Ocbh",Odrt:"Odrt",Ofar:"Ofar",Ogld:"Ogld",Ogrh:"Ogrh",Opgh:"Opgh",Orex:"Orex",Orkn:"Orkn",Osam:"Osam",Oshd:"Oshd",Otch:"Otch",Othr:"Othr",R000:"R000",R001:"R001",R002:"R002",R003:"R003",R004:"R004",R005:"R005",R006:"R006",R007:"R007",R008:"R008",R009:"R009",R00A:"R00A",R00B:"R00B",R00C:"R00C",R00D:"R00D",R00E:"R00E",R00F:"R00F",R00G:"R00G",R00H:"R00H",R00I:"R00I",R00J:"R00J",R00K:"R00K",R00L:"R00L",R00M:"R00M",R00N:"R00N",R00O:"R00O",R00P:"R00P",R00Q:"R00Q",R00R:"R00R",R00S:"R00S",R00T:"R00T",R00U:"R00U",R00V:"R00V",R00W:"R00W",R00X:"R00X",R00Y:"R00Y",R00Z:"R00Z",R010:"R010",R011:"R011",R012:"R012",R013:"R013",R014:"R014",R015:"R015",R016:"R016",R017:"R017",R018:"R018",R019:"R019",R01A:"R01A",R01B:"R01B",R01C:"R01C",R01D:"R01D",R01E:"R01E",R01F:"R01F",R01G:"R01G",R01H:"R01H",R01I:"R01I",R01J:"R01J",R01K:"R01K",R01L:"R01L",R01M:"R01M",R01N:"R01N",R01O:"R01O",R01P:"R01P",R01Q:"R01Q",R01R:"R01R",R01S:"R01S",R01T:"R01T",R01U:"R01U",R01V:"R01V",R01W:"R01W",R01X:"R01X",R01Y:"R01Y",R01Z:"R01Z",R020:"R020",R021:"R021",R022:"R022",R023:"R023",R024:"R024",R025:"R025",R026:"R026",R027:"R027",R028:"R028",R029:"R029",R02A:"R02A",R02B:"R02B",R02C:"R02C",R02D:"R02D",R02E:"R02E",R02F:"R02F",R02H:"R02H",R02I:"R02I",R02J:"R02J",R02K:"R02K",R02L:"R02L",R02N:"R02N",R02O:"R02O",R02P:"R02P",R02Q:"R02Q",R02R:"R02R",R02S:"R02S",R02U:"R02U",R02V:"R02V",R02W:"R02W",R02X:"R02X",R02Z:"R02Z",R030:"R030",R031:"R031",R032:"R032",R033:"R033",R034:"R034",R036:"R036",R037:"R037",R038:"R038",R039:"R039",R03A:"R03A",R03B:"R03B",R03C:"R03C",R03D:"R03D",R03F:"R03F",R03G:"R03G",R03H:"R03H",R03I:"R03I",R03J:"R03J",R03K:"R03K",R03L:"R03L",R03M:"R03M",R03N:"R03N",R03O:"R03O",R03P:"R03P",R03Q:"R03Q",R03R:"R03R",R03S:"R03S",R03T:"R03T",R03U:"R03U",R03V:"R03V",R03W:"R03W",R03X:"R03X",R03Y:"R03Y",R03Z:"R03Z",R040:"R040",R041:"R041",R042:"R042",R043:"R043",R044:"R044",R045:"R045",R046:"R046",R047:"R047",R048:"R048",R049:"R049",R04A:"R04A",R04B:"R04B",R04C:"R04C",R04D:"R04D",R04E:"R04E",R04F:"R04F",R04G:"R04G",R04H:"R04H",R04I:"R04I",R04J:"R04J",R04K:"R04K",R04L:"R04L",R04M:"R04M",R04N:"R04N",R04O:"R04O",R04P:"R04P",R04Q:"R04Q",R04R:"R04R",R04S:"R04S",R04T:"R04T",R04U:"R04U",R04V:"R04V",R04W:"R04W",R04X:"R04X",R04Y:"R04Y",R04Z:"R04Z",R050:"R050",R051:"R051",R052:"R052",R053:"R053",R054:"R054",R055:"R055",R056:"R056",R057:"R057",R058:"R058",R059:"R059",R05A:"R05A",R05B:"R05B",R05C:"R05C",R05D:"R05D",R05E:"R05E",R05F:"R05F",R05G:"R05G",R05H:"R05H",R05I:"R05I",R05J:"R05J",R05L:"R05L",R05N:"R05N",R05O:"R05O",R05P:"R05P",R05Q:"legacy1:R05Q",R05R:"R05R",R05S:"R05S",R05T:"R05T",R05U:"R05U",R05V:"R05V",R05W:"R05W",R05X:"R05X",R05Y:"R05Y",R05Z:"R05Z",R060:"R060",R061:"R061",R062:"R062",R063:"R063",R064:"R064",R065:"R065",R066:"R066",R067:"R067",R068:"R068",R069:"R069",R06A:"R06A",R06B:"R06B",R06C:"R06C",R06D:"R06D",R06E:"R06E",R06F:"R06F",R06G:"R06G",R06H:"R06H",R06I:"R06I",R06J:"R06J",R06K:"R06K",R06L:"R06L",R06M:"R06M",R06N:"R06N",R06O:"R06O",R06P:"R06P",R06Q:"R06Q",R06R:"R06R",R06S:"R06S",R06T:"R06T",R06U:"R06U",R06V:"R06V",R06W:"R06W",R06X:"R06X",R06Y:"R06Y",R06Z:"R06Z",R070:"R070",R071:"R071",R072:"R072",R073:"R073",R074:"R074",R075:"R075",R076:"R076",R077:"R077",R078:"R078",R079:"R079",R07A:"R07A",R07B:"R07B",R07C:"R07C",R07D:"R07D",R07E:"R07E",R07F:"R07F",R07G:"R07G",R07H:"R07H",R07I:"R07I",R07J:"R07J",R07K:"R07K",R07L:"R07L",R07M:"R07M",R07N:"R07N",R07O:"R07O",R07P:"R07P",R07Q:"R07Q",R07R:"R07R",R07S:"R07S",R07T:"R07T",R07U:"R07U",R07V:"R07V",R07W:"R07W",R07X:"R07X",R07Y:"R07Y",R07Z:"R07Z",R080:"R080",R081:"R081",R082:"R082",R083:"R083",R084:"R084",R085:"R085",R087:"R087",R088:"R088",R089:"R089",R08A:"R08A",R08B:"R08B",R08C:"R08C",R08D:"R08D",R08E:"R08E",R08F:"R08F",R08G:"R08G",R08H:"R08H",R08I:"R08I",R08J:"R08J",R08K:"R08K",R08L:"R08L",R08M:"R08M",R08N:"R08N",R08O:"R08O",R08P:"R08P",R08Q:"R08Q",R08R:"R08R",R08S:"R08S",R08T:"R08T",R08U:"R08U",R08V:"R08V",R08W:"R08W",R08X:"R08X",R08Y:"R08Y",R08Z:"R08Z",R090:"R090",R092:"R092",R093:"R093",R094:"R094",R095:"R095",R096:"R096",R097:"R097",R098:"R098",R099:"R099",R09A:"R09A",R09B:"R09B",R09C:"R09C",R09D:"R09D",R09E:"R09E",R09F:"R09F",R09G:"R09G",R09H:"R09H",R09I:"R09I",R09K:"R09K",R09L:"R09L",R09M:"R09M",R09N:"R09N",R09O:"R09O",R09P:"R09P",R09Q:"R09Q",R09R:"R09R",R09S:"R09S",R09T:"R09T",R09U:"R09U",R09V:"R09V",R09W:"R09W",R09X:"R09X",R09Y:"R09Y",R09Z:"R09Z",R0A0:"R0A0",R0A1:"R0A1",R0A2:"R0A2",R0A3:"R0A3",R0A4:"R0A4",R0A5:"R0A5",R0A6:"R0A6",R0A7:"R0A7",R0A8:"R0A8",R0A9:"R0A9",R0AA:"R0AA",R0AB:"R0AB",R0AD:"R0AD",R0AE:"R0AE",R0AF:"R0AF",R0AG:"R0AG",R0AH:"R0AH",R0AI:"R0AI",R0AJ:"R0AJ",R0AK:"R0AK",R0AL:"R0AL",R0AM:"R0AM",R0AN:"R0AN",R0AO:"R0AO",R0AP:"R0AP",R0AQ:"R0AQ",R0AR:"R0AR",R0AS:"R0AS",R0AT:"R0AT",R0AU:"R0AU",R0AV:"R0AV",R0AW:"R0AW",R0AX:"R0AX",R0AY:"R0AY",R100:"R100",R139:"R139",R239:"R239",R339:"R339",RGPW:"RGPW",RM01:"RM01",RM02:"RM02",RM03:"RM03",RM04:"RM04",RM05:"RM05",RM06:"RM06",RM09:"RM09",RM0a:"RM0a",RM0b:"RM0b",RM0c:"RM0c",RM0d:"RM0d",RM0e:"RM0e",RM0f:"RM0f",RM0g:"RM0g",RM0h:"RM0h",RM0i:"RM0i",RM0j:"RM0j",RM0k:"RM0k",RM0l:"RM0l",RM0m:"RM0m",RM0n:"RM0n",RM0o:"RM0o",RM0p:"RM0p",RM0q:"RM0q",RM0r:"RM0r",RM0s:"RM0s",RM0t:"RM0t",RM0u:"RM0u",RM0v:"RM0v",RM0w:"RM0w",RM0x:"RM0x",RM0y:"RM0y",RM0z:"RM0z","RM0{":"RM0{","RM0|":"RM0|","RM0}":"RM0}","RM0~":"RM0~","RM1!":"RM1!",RM10:"RM10",RM11:"RM11",RM12:"RM12",RM13:"RM13",RM14:"RM14",RM15:"RM15",RM16:"RM16",RM17:"RM17",RM18:"RM18",RM19:"RM19",RM1a:"RM1b",RM1b:"RM1c",RM1c:"RM1d",RM1d:"RM1e",RM1e:"RM1a",RM1f:"RM1f",RM1g:"RM1g",RM1h:"RM1h",RM1i:"RM1i",RM1j:"RM1j",RM1k:"RM1k",RM1l:"RM1l",RM1m:"RM1m",RM1n:"RM1n",RM1o:"RM1o",RM1q:"RM1q",RM1r:"RM1r",RM1s:"RM1s",RM1t:"RM1t",RM1u:"RM1u",RM1v:"RM1v",RM1w:"RM1w",RM1x:"RM1x",RM1y:"RM1y",RM1z:"RM1z","RM1{":"RM1{","RM1|":"RM1|","RM1}":"RM1}","RM1~":"RM1~",RM20:"RM20",RM21:"RM21",RM22:"RM22",RM23:"RM23",RM24:"RM24",RM25:"RM25",RM26:"RM26",RM27:"RM27",RM28:"RM28",RM29:"RM29",RM2a:"RM2a",RM2b:"RM2b",RM2c:"RM2c",Recb:"Recb",Redc:"Redc",Redt:"Redt",Reeb:"Reeb",Reec:"Reec",Rehs:"Rehs",Reht:"Reht",Reib:"Reib",Rema:"Rema",Remg:"Remg",Remk:"Remk",Renb:"Renb",Repb:"Repb",Repm:"Repm",Rerh:"Rerh",Rers:"Rers",Resc:"Resc",Resi:"Resi",Resm:"Resm",Resw:"Resw",Reuv:"Reuv",Rews:"Rews",Rgfo:"Rgfo",Rguv:"Rguv",Rhac:"Rhac",Rhan:"Rhan",Rhar:"Rhar",Rhcd:"Rhcd",Rhde:"Rhde",Rhfc:"Rhfc",Rhfl:"Rhfl",Rhfs:"Rhfs",Rhgb:"Rhgb",Rhhb:"Rhhb",Rhla:"Rhla",Rhlh:"Rhlh",Rhme:"Rhme",Rhpm:"Rhpm",Rhpt:"Rhpt",Rhra:"Rhra",Rhri:"Rhri",Rhrt:"Rhrt",Rhse:"Rhse",Rhss:"Rhss",Rhst:"Rhst",Rnam:"Rnam",Rnat:"Rnat",Rnen:"Rnen",Rnsb:"Rnsb",Rnsi:"Rnsi",Rnsw:"Rnsw",Roar:"Roar",Robf:"Robf",Robk:"Robk",Robs:"Robs",Roen:"Roen",Rolf:"Rolf",Rome:"Rome",Ropg:"Ropg",Ropm:"Ropm",Rora:"Rora",Rorb:"Rorb",Rosp:"Rosp",Rotr:"Rotr",Rovs:"Rovs",Rowd:"Rowd",Rows:"Rows",Rowt:"Rowt",Ruac:"Ruac",Ruar:"Ruar",Ruba:"Ruba",Rubu:"Rubu",Rucr:"Rucr",Ruex:"Ruex",Rufb:"Rufb",Rugf:"Rugf",Rume:"Rume",Rune:"Rune",Rupc:"Rupc",Rupm:"Rupm",Rura:"Rura",Rusf:"Rusf",Rusl:"Rusl",Rusm:"Rusm",Rusp:"Rusp",Ruwb:"Ruwb",Rwdm:"Rwdm",U00A:"U00A",U00B:"U00B",U00C:"U00C",U00D:"U00D",U00E:"U00E",U00G:"U00G",U00H:"U00H",U00I:"U00I",U00J:"U00J",U00L:"U00L",U00M:"U00M",U010:"U010",U01Z:"U01Z",U04Z:"U04Z",Uanb:"Uanb",Ucrl:"Ucrl",Udea:"Udea",Udre:"Udre",Udth:"Udth",Uktl:"Uktl",Ulic:"Ulic",Uwar:"Uwar",bshi:"bshi",darc:"darc",durg:"durg",dwhm:"dwhm",dwhr:"dwhr",dwhs:"dwhs",e000:"e000",e001:"e001",e002:"e002",e003:"e003",e004:"efon",e005:"e005",e006:"e006",e00B:"e00B",e00C:"e00C",e00D:"e00D",e00E:"e00E",e00F:"e00F",e00G:"e00G",e00H:"e00H",e00I:"e00I",e00N:"e00N",e00Q:"e00Q",e00R:"e00R",e00S:"e00S",e00T:"e00T",e00U:"e00U",e00V:"e00V",e00W:"e00W",e00X:"e00X",e00Y:"e00Y",e00Z:"e00Z",e010:"e010",e011:"e011",e012:"e012",e013:"e013",e014:"e014",e015:"e015",e016:"e016",e017:"e017",e018:"e018",e019:"e019",e01A:"e01A",e01C:"e01C",e01D:"e01D",e020:"e020",e066:"e066",e067:"e067",eaoe:"eaoe",eaom:"eaom",eaow:"eaow",earc:"earc",eate:"eate",ebal:"ebal",echm:"echm",edab:"edab",edcm:"edcm",eden:"eden",edob:"edob",edoc:"edoc",edos:"edos",edot:"edot",edrr:"edrr",edry:"edry",edtm:"edtm",efdr:"efdr",efon:"efon",ehpr:"ehpr",eilw:"eilw",emow:"emow",enec:"enec",ensh:"ensh",esen:"esen",eshd:"eshd",etoa:"etoa",etoe:"etoe",etol:"etol",etrp:"etrp",h000:"h000",h001:"h001",h002:"h002",h003:"h003",h004:"h004",h005:"h005",h006:"h006",h007:"h007",h008:"h008",h009:"h009",h00A:"h00A",h00B:"h00B",h00C:"h00C",h00D:"h00D",h00E:"h00E",h00F:"h00F",h00G:"h00G",h00H:"h00H",h00I:"h00I",h00J:"h00J",h00K:"h00K",h00L:"h00L",h00M:"h00M",h00N:"h00N",h00O:"h00O",h00P:"h00P",h00Q:"h00Q",h00R:"h00R",h00S:"h00S",h00T:"h00T",h00U:"h00U",h00V:"h00V",h00W:"h00W",h00X:"h00X",h00Y:"h00Y",h00Z:"h00Z",h010:"h010",h011:"h011",h012:"h012",h013:"h013",h014:"h014",h015:"h015",h016:"h016",h017:"h017",h018:"h018",h019:"h019",h01A:"h01A",h01B:"h01B",h01C:"h01C",h01E:"h01E",h01F:"h01F",h01G:"h01G",h01H:"h01H",h01I:"h01I",h01K:"h01K",h01L:"h01L",h01M:"h01M",h01N:"h01N",h01O:"h01O",h01P:"h01P",h01Q:"h01Q",h01R:"h01R",h01S:"h01S",h01T:"h01T",h01U:"h01U",h01V:"h01V",h01W:"h01W",h01X:"h01X",h01Y:"h01Y",h01Z:"h01Z",h020:"h020",h021:"h021",h022:"h022",h023:"h023",h024:"h024",h025:"h025",h026:"h026",h027:"h027",h029:"h029",h02A:"h02A",h02B:"h02B",h02C:"h02C",h02D:"h02D",h02E:"h02E",h02F:"h02F",h02L:"h02L",h02M:"h02M",h02N:"h02N",h02O:"h02O",h02Q:"h02Q",h02R:"h02R",h02S:"h02S",h02T:"h02T",h02U:"h02U",h02V:"h02V",h02W:"h02W",h02X:"h02X",h02Y:"h02Y",h02Z:"h02Z",h030:"h030",h031:"h031",h032:"h032",h033:"h033",h034:"h034",h035:"h035",h036:"h036",h037:"h037",h038:"h038",h039:"h039",h03A:"h03A",h03B:"h03B",h03C:"h03C",h03D:"h03D",h03E:"h03E",h03F:"h03F",h03G:"h03G",h03H:"h03H",h03I:"h03I",h03J:"h03J",h03K:"h03K",h03L:"h03L",h03M:"h03M",h03N:"h03N",h03O:"h03O",h03P:"h03P",h03R:"h03R",h03S:"h03S",h03U:"h03U",h03Y:"h03Y",h04P:"h04P",h0BQ:"h0BQ",h0RU:"h0RU",halt:"halt",harm:"harm",hars:"hars",hbar:"hbar",hbew:"hbew",hbla:"hbla",hboq:"hboq",hbot:"hbot",hbsh:"hbsh",hcas:"hcas",hcth:"hcth",hctq:"hctq",hctw:"hctw",hdhw:"hdhw",hfoo:"hfoo",hgra:"hgra",hgry:"hgry",hgtw:"hgtw",hgyr:"hgyr",hhes:"hhes",hkni:"hkni",hlum:"hlum",hmil:"hmil",hmpr:"hmpr",hmtt:"hmtt",hrif:"hrif",hrtt:"hrtt",hshy:"hshy",hsor:"hsor",hspt:"hspt",hvlt:"hvlt",hwat:"hwat",hwt2:"hwt2",hwt3:"hwt3",hwtw:"hwtw",n000:"n000",n001:"n001",n005:"n005",n006:"n006",n007:"n007",n008:"n008",n00A:"n00A",n00B:"n00B",n00C:"n00C",n00D:"n00D",n00E:"n00E",n00F:"n00F",n00G:"n00G",n00H:"n00H",n00I:"n00I",n00J:"n00J",n00K:"n00K",n00L:"n00L",n00M:"n00M",n00N:"n00N",n00O:"n00O",n00P:"n00P",n00Q:"n00Q",n00R:"n00R",n00S:"n00S",n00T:"n00T",n00U:"n00U",n00V:"n00V",n00W:"n00W",n00X:"n00X",n00Y:"n00Y",n00Z:"n00Z",n010:"n010",n011:"n011",n012:"n012",n013:"n013",n014:"n014",n015:"n015",n016:"n016",n017:"n017",n018:"n018",n019:"n019",n01A:"n01A",n01B:"n01B",n01D:"n01D",n01E:"n01E",n01F:"n01F",n01G:"n01G",n01J:"n01J",n01K:"n01K",n01L:"n01L",n01M:"n01M",n01N:"n01N",n01O:"n01O",n01P:"n01P",n01Q:"n01Q",n01R:"n01R",n01S:"n01S",n01T:"n01T",n01U:"n01U",n01V:"n01V",n01W:"n01W",n01X:"n01X",n01Y:"n01Y",n020:"n020",n021:"n021",n022:"n022",n023:"n023",n024:"n024",n025:"n025",n026:"n026",n027:"n027",n028:"n028",n029:"n029",n02A:"n02A",n02B:"n02B",n02C:"n02C",n02D:"n02D",n02E:"n02E",n02F:"n02F",n02G:"n02G",n02I:"n02I",n02J:"n02J",n02K:"n02K",n02L:"n02L",n02M:"n02M",n02N:"n02N",n02O:"n02O",n02P:"n02P",n02Q:"n02Q",n02R:"n02R",n02S:"n02S",n02T:"n02T",n02U:"n02U",n02V:"n02V",n02W:"n02W",n02X:"n02X",n02Y:"n02Y",n02Z:"n02Z",n030:"n030",n031:"n031",n032:"n032",n033:"n033",n034:"n034",n035:"n035",n036:"n036",n037:"n037",n038:"n038",n039:"n039",n03A:"n03A",n03B:"n03B",n03C:"n03C",n03H:"n03H",n03I:"n03I",n03J:"n03J",n03K:"n03K",n03L:"n03L",n03M:"n03M",n03P:"n03P",n03Q:"n03Q",n03R:"n03R",n03S:"n03S",n03T:"n03T",n03U:"n03U",n03V:"n03V",n03W:"n03W",n03X:"n03X",n03Y:"n03Y",n03Z:"n03Z",n040:"n040",n041:"n041",n042:"n042",n043:"n043",n044:"n044",n045:"n045",n046:"n046",n047:"n047",n048:"n048",n049:"n049",n04A:"n04A",n04C:"n04C",n04D:"n04D",n04E:"n04E",n04F:"n04F",n04G:"n04G",n04I:"n04I",n04J:"n04J",n04K:"n04K",n04L:"n04L",n04M:"n04M",n04N:"n04N",n04O:"n04O",n04P:"n04P",n04R:"n04R",n04S:"n04S",n04T:"n04T",n04U:"n04U",n04V:"n04V",n04W:"n04W",n04X:"n04X",n04Y:"n04Y",n04Z:"n04Z",n050:"n050",n051:"n051",n052:"n052",n054:"n054",n055:"n055",n056:"n056",n057:"n057",n058:"n058",n059:"n059",n05A:"n05A",n05B:"n05B",n05C:"n05C",n05D:"n05D",n05E:"n05E",n05F:"n05F",n05G:"n05G",n05H:"n05H",n05I:"n05I",n05J:"n05J",n05O:"n05O",n05P:"n05P",n05Q:"n05Q",n05R:"n05R",n05S:"n05S",n05T:"n05T",n05U:"n05U",n05V:"n05V",n05W:"n05W",n05X:"n05X",n05Y:"n05Y",n05Z:"n05Z",n060:"n060",n061:"n061",n062:"n062",n064:"n064",n065:"n065",n066:"n066",n06C:"n06C",n08T:"n08T",n991:"n991",nano:"nano",nass:"nass",nban:"nban",nbee:"nbee",nbel:"nbel",nbld:"nbld",nbrg:"nbrg",ncat:"ncat",ncaw:"ncaw",ncb0:"ncb0",ncb1:"ncb1",ncb2:"ncb2",ncb3:"ncb3",ncb4:"ncb4",ncb6:"ncb6",ncb7:"ncb7",ncb8:"ncb8",ncb9:"ncb9",ncba:"ncba",ncbb:"ncbb",ncbc:"ncbc",ncbd:"ncbd",nchg:"nchg",nchp:"nchp",nchr:"nchr",nchw:"nchw",ncnt:"ncnt",nct1:"nct1",nct2:"nct2",ndch:"ndch",ndh0:"ndh0",ndh1:"ndh1",ndmu:"ndmu",ndqn:"ndqn",ndqt:"ndqt",ndrb:"ndrb",ndrg:"ndrg",ndrk:"ndrk",ndro:"ndro",ndrr:"ndrr",ndrz:"ndrz",ndtr:"ndtr",nef0:"nef0",nef2:"nef2",nef3:"nef3",nef4:"nef4",nef5:"nef5",nef6:"nef6",nefm:"nefm",negm:"negm",nelb:"nelb",nele:"nele",nemi:"nemi",nenf:"nenf",nerd:"nerd",ners:"ners",nerw:"nerw",nfel:"nfel",nfgl:"nfgl",nfh0:"nfh0",nfod:"nfod",nfoh:"nfoh",nfot:"nfot",nfrl:"nfrl",nft1:"nft1",nftb:"nftb",nftr:"nftr",nftt:"nftt",nfv0:"nfv0",nfv2:"nfv2",nfv3:"nfv3",nfv4:"nfv4",ngad:"ngad",nggr:"nggr",ngir:"ngir",nglm:"nglm",ngme:"ngme",ngna:"ngna",ngns:"ngns",ngnw:"ngnw",ngrk:"ngrk",ngsp:"ngsp",ngwr:"ngwr",nhea:"nhea",nhef:"nhef",nhew:"nhew",nhyc:"nhyc",nhyh:"nhyh",nhym:"nhym",nina:"nina",ninc:"ninc",ninf:"ninf",nith:"nith",nitt:"nitt",nitw:"nitw",njg1:"njg1",njga:"njga",njgb:"njgb",njks:"njks",nkog:"nkog",nlld:"nlld",nlv1:"nlv1",nlv2:"nlv2",nlv3:"nlv3",nmed:"nmed",nmer:"nmer",nmfs:"nmfs",nmoo:"nmoo",nmpe:"nmpe",nmr0:"nmr0",nmr2:"nmr2",nmr3:"nmr3",nmr4:"nmr4",nmr5:"nmr5",nmr6:"nmr6",nmr7:"nmr7",nmr9:"nmr9",nmra:"nmra",nmrb:"nmrb",nmrc:"nmrc",nmrf:"nmrf",nmrk:"nmrk",nmsn:"nmsn",nmyr:"nmyr",nndk:"nndk",nnmg:"nnmg",nnrg:"nnrg",nnrs:"nnrs",nnsu:"nnsu",nnsw:"nnsw",nntr:"nntr",nnwr:"nnwr",nomg:"nomg",npfl:"npfl",npfm:"npfm",npgf:"npgf",npgr:"npgr",nplb:"nplb",nplg:"nplg",nqb3:"nqb3",nrel:"nrel",nrig:"nrig",nrog:"nrog",nsel:"nsel",nsgg:"nsgg",nshp:"nshp",nshr:"nshr",nska:"nska",nskf:"nskf",nskm:"nskm",nsko:"nsko",nslr:"nslr",nsnp:"nsnp",nsog:"nsog",nspp:"nspp",nsra:"nsra",nssn:"nssn",nsts:"nsts",nthr:"nthr",nttt:"nttt",nvdd:"nvdd",nvde:"nvde",nvdg:"nvdg",nvdl:"nvdl",nvdw:"nvdw",nvr0:"nvr0",nvr1:"nvr1",nvr2:"nvr2",nwc1:"nwc1",nwc2:"nwc2",nwen:"nwen",nwgs:"nwgs",nwgt:"nwgt",nwrg:"nwrg",nws1:"nws1",nwwg:"nwwg",nyym:"nyym",nzep:"nzep",nzom:"nzom",o000:"o000",o001:"o001",o002:"o002",o003:"o003",o004:"o004",o005:"o005",o006:"o006",o007:"o007",o008:"o008",o009:"o009",o00A:"o00A",o00B:"o00B",o00C:"o00C",o00D:"o00D",o00E:"o00E",o00F:"o00F",o00G:"o00G",o00H:"o00H",o00I:"o00I",o00J:"o00J",o00K:"o00K",o00L:"o00L",o00M:"o00M",o00N:"o00N",o00O:"o00O",o00P:"o00P",o00Q:"o00Q",o00R:"o00R",o00S:"o00S",o00T:"o00T",o00U:"o00U",o00V:"o00V",o00W:"o00W",o00X:"o00X",o00Y:"o00Y",o00Z:"o00Z",o010:"o010",o011:"o011",o012:"o012",o013:"o013",o014:"o014",o015:"o015",o016:"o016",o017:"o017",o018:"o018",o019:"o019",o01A:"o01A",o01B:"o01B",o01C:"o01C",o01D:"o01D",o01E:"o01E",o01F:"o01F",o01G:"o01G",o01H:"o01H",o01I:"o01I",o01J:"o01J",o01K:"o01K",o01L:"o01L",o01M:"o01M",o01N:"o01N",o01O:"o01O",o01P:"o01P",o01Q:"o01Q",o01R:"o01R",o01S:"o01S",o01T:"o01T",o01U:"o01U",o01V:"o01V",o01W:"o01W",o01X:"o01X",o01Z:"o01Z",o020:"o020",o021:"o021",o022:"o022",o023:"o023",o024:"o024",o025:"o025",o026:"o026",o027:"o027",o028:"o028",o029:"o029",o02B:"o02B",o02C:"o02C",o02D:"o02D",o02E:"o02E",o02F:"o02F",o02G:"o02G",o02H:"o02H",o02I:"o02I",o02J:"o02J",o02K:"o02K",o02L:"o02L",o02M:"o02M",o02N:"o02N",o02O:"o02O",o02P:"o02P",o02Q:"o02Q",o02R:"o02R",o02S:"o02S",o02T:"o02T",o02U:"o02U",o02V:"o02V",o02W:"o02W",o02Z:"o02Z",o030:"o030",o031:"o031",o032:"o032",o033:"o033",o034:"o034",o035:"o035",o03A:"o03A",o03C:"o03C",o03E:"o03E",o03F:"o03F",o03G:"o03G",o03H:"o03H",o03I:"o03I",o03J:"o03J",o03K:"o03K",o03L:"o03L",o03M:"o03M",o03N:"o03N",o03O:"o03O",o03P:"o03P",o03Q:"o03Q",o03R:"o03R",o03S:"o03S",o03T:"o03T",o03U:"o03U",o03V:"o03V",o03W:"o03W",o03X:"o03X",o03Y:"o03Y",o03Z:"o03Z",o04A:"o04A",o04B:"o04B",o04D:"o04D",o04E:"o04E",o04F:"o04F",o04G:"o04G",o04H:"o04H",o04I:"o04I",o04J:"o04J",o04K:"o04K",o04L:"o04L",o04M:"o04M",o04N:"o04N",o04P:"o04P",o04Q:"o04Q",o04R:"o04R",o04S:"o04S",o04T:"o04T",o04V:"o04V",o04W:"o04W",o04X:"o04X",o050:"o050",o051:"o051",o052:"o052",o053:"o053",o054:"o054",o055:"o055",o056:"o056",o057:"o057",o058:"o058",o059:"o059",o05A:"o05A",o05B:"o05B",o05C:"o05C",o05D:"o05D",o05E:"o05E",o05F:"o05F",o05G:"o05G",o05H:"o05H",o05I:"o05I",o05J:"o05J",o05K:"o05K",o05L:"o05L",o05M:"o05M",o05O:"o05O",o05P:"o05P",o05Q:"o05Q",o05S:"o05S",o05T:"o05T",o05U:"o05U",o05V:"o05V",o05W:"o05W",o05X:"o05X",o05Y:"o05Y",o1zg:"o1zg",oalt:"oalt",obar:"obar",obea:"obea",ocat:"ocat",ocbw:"ocbw",odkt:"odkt",odoc:"odoc",oeye:"oeye",ofor:"ofor",ofrt:"ofrt",ogre:"ogre",ogrk:"ogrk",ogru:"ogru",ohun:"ohun",okod:"okod",onzg:"onzg",oosc:"oosc",orai:"orai",oshm:"oshm",oshy:"oshy",osp2:"osp2",ospm:"ospm",ospw:"ospw",ostr:"ostr",osw1:"osw1",osw2:"osw2",oswy:"oswy",otau:"otau",otbr:"otbr",otrb:"otrb",otto:"otto",ovln:"ovln",owar:"owar",ownr:"ownr",owyv:"owyv",pivo:"pivo",seg0:"seg0",u001:"u001",u002:"u002",u003:"u003",u004:"u004",u009:"u009",u00O:"u00O",u00P:"u00P",u00Q:"u00Q",u00R:"u00R",u00S:"u00S",u00T:"u00T",u00U:"u00U",u00V:"u00V",u00W:"u00W",u00X:"u00X",u00Y:"u00Y",u00Z:"u00Z",u012:"u012",u013:"u013",u014:"u014",u015:"u015",u016:"u016",u017:"u017",u018:"u018",u019:"u019",u01A:"u01A",u01C:"u01C",u020:"u020",u021:"u021",u022:"u022",u04U:"u04Z",u04X:"u04Z",u04Z:"u04Z",u99T:"u99T",uabo:"uabo",uaod:"uaod",uarb:"uarb",uban:"uban",ubsp:"ubsp",ucry:"ucry",ufro:"ufro",ugar:"ugar",ugho:"ugho",ugol:"ugol",ugrv:"ugrv",umtw:"umtw",unec:"unec",unp1:"unp1",unp2:"unp2",usap:"usap",ushp:"ushp",uzg4:"uzg4",uzg5:"uzg5",uzg6:"uzg6",x002:"x002",x003:"x003",x007:"x007",x008:"x008",x009:"x009",x00a:"x00a",x00b:"x00b",x00c:"x00c",x00d:"x00d",x00e:"x00e",x00f:"x00f",x00g:"x00g",x00h:"x00h",x00i:"x00i",x00j:"x00j",x00k:"x00k",x00l:"x00l",x00m:"x00q",x00o:"legacy1:x00o",x00p:"legacy1:x00p",x00q:"legacy1:x00q",x00r:"x00p",x00s:"x00s",x00t:"x00t",x00u:"x00u",x00v:"x00v",x00w:"x00w",x00x:"x00x",x00y:"x00y",x00z:"x00z","x00{":"x00{","x00|":"x010","x00}":"x00}","x00~":"x00~","x01!":"x01!",x010:"x010",x011:"x011",x012:"x012",x013:"x013",x014:"x014",x015:"x015",x016:"x016",x017:"x017",x018:"x018",x019:"x019",x01a:"x01a",x01b:"x01b",x01c:"x01c",x01d:"x01d",x01e:"x01e",x01f:"x01f",x01g:"x01g",x01h:"x01h",x01i:"x01i",x01j:"x01j",x01k:"x01k",x01l:"x01l",x01m:"x01m",x01n:"x01n",x01o:"x01o",x01p:"x01p",x01q:"x01q",x01r:"x01r",x01s:"x01s",x01t:"x01t",x01u:"x01u",x01v:"x01v",x01w:"x01w",x01x:"x01x",x01y:"x01y",x01z:"x01z","x01{":"x01{","x01|":"x01|","x01}":"x01}","x01~":"x01~","x02!":"x02!",x020:"x020",x021:"x021",x022:"x022",x023:"x023",x024:"x024",x026:"legacy1:x026",x027:"legacy1:x027",x028:"legacy1:x028",x029:"x029",x02a:"x02a",x02b:"x02b",x02c:"x02c",x02d:"x02d",x02e:"x02e",x02f:"x02f",x02g:"x02g",x02h:"x02h",x02i:"x02i",x02j:"x02j",x02k:"x02k",x02l:"x02l",x02m:"x02m",x02n:"legacy1:x02n",x02o:"legacy1:x02o",x02p:"legacy1:x02p",x02q:"x02q",x02r:"x02r",x02s:"x02s",x02t:"x02t",x02u:"x02u",x02v:"x02v",x02w:"x02w",x02x:"x02x",x02y:"x02y",x02z:"x02z","x02{":"x02{","x02|":"x02|","x02}":"x02}","x02~":"x02~",x030:"x030",x031:"x031",x032:"x032",x033:"x033",x034:"x034",x035:"x035",x036:"x036",x037:"x037",x038:"x038",x039:"x039",x03a:"x03a",x03b:"x03b",x03d:"x03d",x03g:"x03g",x03j:"x03j",x03k:"x03k",x03l:"x03l",x03m:"x03m",x03n:"x03n",x03o:"x03o",x03v:"x03v",x03w:"x03w"}},{id:"current",map:"SurvivalChaosReforgedRank_1.59a.w3x",sha256:"0a5a0438692db6159c8d4c2f6a0ffc79927bef2ad0da31f42887230c2a71b4ec",races:{A190:{auraPickId:"AM0|",raceInfoId:"AM0{",hero1:"HM0a",hero2:"HM0g",hero3:"HM0f",hero4:"HM0h",castle1:"x008",castle2:"o04Q",castle3:"x009",barrack1:"x029",barrack2:"x02a",barrack3:"x02b",barrack4:"x02c",tower:"x02d",bonusBuilding:"x02e",t1Melee:"n00O",t1Range:"x01z",t1Mage:"x01{",t2Siege:"x01t",t3Air:"n00Q",t4Art:"x01|",meleeUp:"RM0d",rangeUp:"RM0e",magicUp:"RM0h",armorUp:"RM0f",stenkaUp:"RM0g","research[0]":"R031","research[1]":"RM1s","research[2]":"RM1r","research[3]":"RM1z","research[4]":"RM1u","research[5]":"RM1}","research[6]":"RM24","research[7]":"RM1|","research[8]":"RM1t","bonus[0]":"n02N","bonus[1]":"n00I","bonus[2]":"n00J","bonus[3]":"n00E","bonus[4]":"h01C","bonus[5]":"n00G","bonus[6]":"n00H","bonus[7]":"h02E","bonus[8]":"n00K","bonus[9]":"h02F","bonus[10]":"n02M","bonus[11]":"nef0"},A191:{auraPickId:"AM0a",raceInfoId:"AM09",hero1:"H02G",hero2:"H02H",hero3:"H02I",hero4:"H02J",castle1:"x002",castle2:"o04R",castle3:"x003",barrack1:"x02q",barrack2:"x02r",barrack3:"x02s",barrack4:"x02t",tower:"x02f",bonusBuilding:"x02u",t1Melee:"x00x",t1Range:"x00z",t1Mage:"x00{",t2Siege:"x00y",t3Air:"x02v",t4Art:"x02w",meleeUp:"RM01",rangeUp:"RM02",magicUp:"RM06",armorUp:"RM03",stenkaUp:"RM04","research[0]":"RM1g","research[1]":"RM0c","research[2]":"RM25","research[3]":"RM27","research[4]":"RM26","research[5]":"RM1f","research[6]":"RM1l","research[7]":"RM28","research[8]":"R020","bonus[0]":"o04X","bonus[1]":"n02P","bonus[2]":"h02R","bonus[3]":"h02X","bonus[4]":"n00C","bonus[5]":"n00D","bonus[6]":"n00A","bonus[7]":"n00B","bonus[8]":"n02L","bonus[9]":"h02Y","bonus[10]":"h02Z","bonus[11]":"nef0"},A192:{auraPickId:"A0V5",raceInfoId:"A0V4",hero1:"U00A",hero2:"U00B",hero3:"U00C",hero4:"U00E",castle1:"o02F",castle2:"o02G",castle3:"o02H",barrack1:"o02P",barrack2:"o02Q",barrack3:"o02R",barrack4:"o02S",tower:"o02O",bonusBuilding:"n00T",t1Melee:"o02I",t1Range:"o02J",t1Mage:"o02K",t2Siege:"o02L",t3Air:"o02M",t4Art:"o02N",meleeUp:"R04Z",rangeUp:"R054",magicUp:"R05E",armorUp:"R057",stenkaUp:"R059","research[0]":"R05F","research[1]":"R05G","research[2]":"R05H","research[3]":"R05I","research[4]":"R05J","research[5]":"RM0v","research[6]":"R05L","research[7]":"RM0u","research[8]":"","bonus[0]":"n016","bonus[1]":"n02C","bonus[2]":"n00Y","bonus[3]":"n00Z","bonus[4]":"n014","bonus[5]":"n011","bonus[6]":"n013","bonus[7]":"n02B","bonus[8]":"n02G","bonus[9]":"x010","bonus[10]":"n02F","bonus[11]":"nef0"},A193:{auraPickId:"AM2w",raceInfoId:"x00r",hero1:"HM09",hero2:"HM08",hero3:"Em1s",hero4:"HM0j",castle1:"o02C",castle2:"o04P",castle3:"x00q",barrack1:"x02x",barrack2:"x02y",barrack3:"x02z",barrack4:"x02{",tower:"x02}",bonusBuilding:"x02|",t1Melee:"nenf",t1Range:"nbrg",t1Mage:"nmed",t2Siege:"nano",t3Air:"x02!",t4Art:"x020",meleeUp:"RM1b",rangeUp:"RM1d",magicUp:"AM2v",armorUp:"RM1c",stenkaUp:"RM1e","research[0]":"R055","research[1]":"RM1n","research[2]":"R05C","research[3]":"RM29","research[4]":"R058","research[5]":"R05A","research[6]":"RM1h","research[7]":"R056","research[8]":"R05B","bonus[0]":"h0RU","bonus[1]":"n991","bonus[2]":"n02E","bonus[3]":"h032","bonus[4]":"n02O","bonus[5]":"h033","bonus[6]":"h034","bonus[7]":"edab","bonus[8]":"h02B","bonus[9]":"nttt","bonus[10]":"h035","bonus[11]":"nef0"},A194:{auraPickId:"A107",raceInfoId:"A106",hero1:"O02X",hero2:"O037",hero3:"O038",hero4:"O039",castle1:"h01Z",castle2:"h01K",castle3:"h01L",barrack1:"h01N",barrack2:"h01O",barrack3:"h01P",barrack4:"h01Q",tower:"n01R",bonusBuilding:"h01M",t1Melee:"o03Y",t1Range:"o02Z",t1Mage:"o030",t2Siege:"o031",t3Air:"o032",t4Art:"o033",meleeUp:"R05P",rangeUp:"R05R",magicUp:"R05V",armorUp:"R05S",stenkaUp:"R05U","research[0]":"R05Y","research[1]":"R05Z","research[2]":"R061","research[3]":"R068","research[4]":"R069","research[5]":"R06A","research[6]":"R06B","research[7]":"R06C","research[8]":"R06D","bonus[0]":"h01W","bonus[1]":"n021","bonus[2]":"h01U","bonus[3]":"h01R","bonus[4]":"n01K","bonus[5]":"h02A","bonus[6]":"h01V","bonus[7]":"h01T","bonus[8]":"n01M","bonus[9]":"n01P","bonus[10]":"n01Q","bonus[11]":"nef0"},A195:{auraPickId:"AM2c",raceInfoId:"AM7y",hero1:"HM0b",hero2:"HM0l",hero3:"HM0c",hero4:"HM0k",castle1:"u99T",castle2:"n01V",castle3:"n01W",barrack1:"h01X",barrack2:"h01Y",barrack3:"h020",barrack4:"h021",tower:"o03C",bonusBuilding:"x030",t1Melee:"x031",t1Range:"x032",t1Mage:"x033",t2Siege:"x034",t3Air:"x038",t4Art:"x035",meleeUp:"RM0w",rangeUp:"RM0y",magicUp:"RM0{",armorUp:"RM0x",stenkaUp:"RM0z","research[0]":"RM2a","research[1]":"RM2c","research[2]":"RM23","research[3]":"RM1!","research[4]":"R0AD","research[5]":"RM20","research[6]":"RM21","research[7]":"RM22","research[8]":"RM2b","bonus[0]":"h036","bonus[1]":"h037","bonus[2]":"n018","bonus[3]":"o02V","bonus[4]":"h038","bonus[5]":"n00S","bonus[6]":"n00F","bonus[7]":"h039","bonus[8]":"h03A","bonus[9]":"h03B","bonus[10]":"u012","bonus[11]":"nef0"},A196:{auraPickId:"A06L",raceInfoId:"A0NY",hero1:"Hpal",hero2:"Hapm",hero3:"Hamg",hero4:"HTyr",castle1:"o002",castle2:"o003",castle3:"o004",barrack1:"h001",barrack2:"h00D",barrack3:"h00C",barrack4:"h010",tower:"o014",bonusBuilding:"o01M",t1Melee:"hfoo",t1Range:"ngna",t1Mage:"nemi",t2Siege:"hkni",t3Air:"hgry",t4Art:"hrtt",meleeUp:"Rhme",rangeUp:"Rhlh",magicUp:"Rhpt",armorUp:"Rhar",stenkaUp:"Rhac","research[0]":"R000","research[1]":"Rhde","research[2]":"R001","research[3]":"R002","research[4]":"R003","research[5]":"Rhan","research[6]":"Rhfl","research[7]":"R01Q","research[8]":"R04L","bonus[0]":"hvlt","bonus[1]":"hwtw","bonus[2]":"nmr7","bonus[3]":"ncb8","bonus[4]":"ncb9","bonus[5]":"hbar","bonus[6]":"h03L","bonus[7]":"hgtw","bonus[8]":"ncba","bonus[9]":"hars","bonus[10]":"o04T","bonus[11]":"nef0"},A197:{auraPickId:"A0AI",raceInfoId:"A0O1",hero1:"Nbst",hero2:"Ogrh",hero3:"Othr",hero4:"Nsjs",castle1:"o00B",castle2:"o00C",castle3:"o00D",barrack1:"h004",barrack2:"h00E",barrack3:"h00H",barrack4:"h013",tower:"o012",bonusBuilding:"o01P",t1Melee:"ogru",t1Range:"nass",t1Mage:"oshm",t2Siege:"orai",t3Air:"owyv",t4Art:"ncat",meleeUp:"Ropg",rangeUp:"Rora",magicUp:"R071",armorUp:"Roar",stenkaUp:"Rosp","research[0]":"R00F","research[1]":"Roen","research[2]":"Rovs","research[3]":"Rorb","research[4]":"R00G","research[5]":"Robf","research[6]":"R00H","research[7]":"R01T","research[8]":"R04N","bonus[0]":"ofrt","bonus[1]":"obar","bonus[2]":"ncb1","bonus[3]":"ncb3","bonus[4]":"n01D","bonus[5]":"ncb2","bonus[6]":"oalt","bonus[7]":"ncb0","bonus[8]":"obea","bonus[9]":"npgr","bonus[10]":"n024","bonus[11]":"nef0"},A198:{auraPickId:"A0AB",raceInfoId:"A0O0",hero1:"Hant",hero2:"Hmkg",hero3:"Hkal",hero4:"Hhkl",castle1:"o005",castle2:"o006",castle3:"o000",barrack1:"h003",barrack2:"h00F",barrack3:"h00G",barrack4:"h011",tower:"o015",bonusBuilding:"o01N",t1Melee:"hhes",t1Range:"hrif",t1Mage:"hcth",t2Siege:"hmtt",t3Air:"hgyr",t4Art:"hbew",meleeUp:"Rhrt",rangeUp:"Rhra",magicUp:"Rhcd",armorUp:"Rhpm",stenkaUp:"Rhse","research[0]":"R004","research[1]":"RGPW","research[2]":"R005","research[3]":"Rhgb","research[4]":"Rhfs","research[5]":"R006","research[6]":"R007","research[7]":"R01R","research[8]":"R03F","bonus[0]":"hbla","bonus[1]":"n01X","bonus[2]":"hctw","bonus[3]":"e00I","bonus[4]":"nmr3","bonus[5]":"nct2","bonus[6]":"harm","bonus[7]":"hgra","bonus[8]":"nmer","bonus[9]":"ndch","bonus[10]":"u022","bonus[11]":"nef0"},A199:{auraPickId:"A0AN",raceInfoId:"A0O7",hero1:"Ewrd",hero2:"Emoo",hero3:"Efur",hero4:"Ekee",castle1:"e001",castle2:"e002",castle3:"e000",barrack1:"h00A",barrack2:"h00V",barrack3:"h00U",barrack4:"h019",tower:"o019",bonusBuilding:"o01V",t1Melee:"edoc",t1Range:"earc",t1Mage:"edot",t2Siege:"esen",t3Air:"ehpr",t4Art:"nmpe",meleeUp:"Resm",rangeUp:"Resw",magicUp:"Redt",armorUp:"Rema",stenkaUp:"Renb","research[0]":"Reeb","research[1]":"Rehs","research[2]":"Remk","research[3]":"Reib","research[4]":"Remg","research[5]":"Reec","research[6]":"Rerh","research[7]":"R01Z","research[8]":"Rgfo","bonus[0]":"nmr6","bonus[1]":"eaow","bonus[2]":"eaom","bonus[3]":"n08T","bonus[4]":"eaoe","bonus[5]":"n04M","bonus[6]":"etrp","bonus[7]":"eden","bonus[8]":"edos","bonus[9]":"etol","bonus[10]":"edob","bonus[11]":"nef0"},A19A:{auraPickId:"A0AK",raceInfoId:"A0O3",hero1:"Otch",hero2:"Osam",hero3:"Ogld",hero4:"Ocb2",castle1:"o00A",castle2:"o00I",castle3:"o00H",barrack1:"h005",barrack2:"h00I",barrack3:"h00L",barrack4:"h014",tower:"o011",bonusBuilding:"o01R",t1Melee:"nban",t1Range:"ngnw",t1Mage:"ospw",t2Siege:"otau",t3Air:"ownr",t4Art:"eilw",meleeUp:"Rome",rangeUp:"Robs",magicUp:"Rowt",armorUp:"Rotr",stenkaUp:"Robk","research[0]":"R00P","research[1]":"R03Z","research[2]":"R00S","research[3]":"R00U","research[4]":"R00T","research[5]":"R00R","research[6]":"R00V","research[7]":"R01V","research[8]":"R04Q","bonus[0]":"nft1","bonus[1]":"o04B","bonus[2]":"ncbc","bonus[3]":"ncbd","bonus[4]":"nmr0","bonus[5]":"otto","bonus[6]":"nmr9","bonus[7]":"ostr","bonus[8]":"ogre","bonus[9]":"o02E","bonus[10]":"ofor","bonus[11]":"nef0"},A19B:{auraPickId:"A0AH",raceInfoId:"A0O9",hero1:"Eill",hero2:"Ewar",hero3:"H028",hero4:"Etyr",castle1:"o00W",castle2:"o00X",castle3:"o00V",barrack1:"h00B",barrack2:"h00Z",barrack3:"h00Y",barrack4:"h01B",tower:"o01B",bonusBuilding:"o01X",t1Melee:"nbel",t1Range:"eshd",t1Mage:"hsor",t2Siege:"hmpr",t3Air:"hdhw",t4Art:"ebal",meleeUp:"Resc",rangeUp:"Rers",magicUp:"Redc",armorUp:"Repm",stenkaUp:"Resi","research[0]":"R01J","research[1]":"R01K","research[2]":"R01L","research[3]":"R01M","research[4]":"R01N","research[5]":"R01O","research[6]":"R01P","research[7]":"R021","research[8]":"R04I","bonus[0]":"n02K","bonus[1]":"nfv2","bonus[2]":"nvr2","bonus[3]":"ncb4","bonus[4]":"nvr1","bonus[5]":"nfv4","bonus[6]":"n02J","bonus[7]":"nvr0","bonus[8]":"n026","bonus[9]":"ncb7","bonus[10]":"ncb6","bonus[11]":"nef0"},A19C:{auraPickId:"A0AF",raceInfoId:"A0NZ",hero1:"Nrob",hero2:"Nalc",hero3:"Ntin",hero4:"Hdgo",castle1:"o007",castle2:"o008",castle3:"o009",barrack1:"h002",barrack2:"h00J",barrack3:"h00K",barrack4:"h012",tower:"o013",bonusBuilding:"o01O",t1Melee:"nfrl",t1Range:"nitt",t1Mage:"nsra",t2Siege:"nwrg",t3Air:"nzep",t4Art:"nnmg",meleeUp:"Rhhb",rangeUp:"Rhst",magicUp:"Rhfc",armorUp:"Rhla",stenkaUp:"Rhri","research[0]":"R00A","research[1]":"R00B","research[2]":"R00C","research[3]":"R00D","research[4]":"R00E","research[5]":"R008","research[6]":"R009","research[7]":"R01S","research[8]":"R04K","bonus[0]":"h030","bonus[1]":"nmr4","bonus[2]":"hcas","bonus[3]":"hlum","bonus[4]":"nefm","bonus[5]":"ndh1","bonus[6]":"h02S","bonus[7]":"halt","bonus[8]":"ngwr","bonus[9]":"nmr5","bonus[10]":"ndh0","bonus[11]":"nef0"},A19D:{auraPickId:"A0AG",raceInfoId:"A0O2",hero1:"Obla",hero2:"Oshd",hero3:"Odrt",hero4:"E007",castle1:"o00E",castle2:"o00F",castle3:"o00J",barrack1:"h000",barrack2:"h00M",barrack3:"h00N",barrack4:"h015",tower:"o010",bonusBuilding:"o01Q",t1Melee:"ogrk",t1Range:"ohun",t1Mage:"odoc",t2Siege:"onzg",t3Air:"otbr",t4Art:"ocat",meleeUp:"Rolf",rangeUp:"Rows",magicUp:"Rowd",armorUp:"Rwdm",stenkaUp:"Ropm","research[0]":"R00I","research[1]":"R00J","research[2]":"R00K","research[3]":"R00L","research[4]":"R00M","research[5]":"R00N","research[6]":"R00O","research[7]":"R01U","research[8]":"R02L","bonus[0]":"oshy","bonus[1]":"npgf","bonus[2]":"ndrb","bonus[3]":"ocbw","bonus[4]":"ovln","bonus[5]":"h03C","bonus[6]":"nwc2","bonus[7]":"n01Y","bonus[8]":"ncbb","bonus[9]":"nwc1","bonus[10]":"otrb","bonus[11]":"nef0"},A19E:{auraPickId:"A0AL",raceInfoId:"A0O4",hero1:"Nplh",hero2:"Ucrl",hero3:"Nfir",hero4:"Uwar",castle1:"o00N",castle2:"o00O",castle3:"o00P",barrack1:"h007",barrack2:"h00P",barrack3:"h00O",barrack4:"h016",tower:"o017",bonusBuilding:"o01S",t1Melee:"n04Z",t1Range:"ndqn",t1Mage:"nerd",t2Siege:"nfel",t3Air:"ubsp",t4Art:"nina",meleeUp:"Rume",rangeUp:"Rubu",magicUp:"Ruba",armorUp:"Ruar",stenkaUp:"Ruex","research[0]":"Rucr","research[1]":"R00W","research[2]":"R00X","research[3]":"R00Y","research[4]":"R00Z","research[5]":"R010","research[6]":"R011","research[7]":"R01W","research[8]":"R04J","bonus[0]":"usap","bonus[1]":"ugrv","bonus[2]":"nmrf","bonus[3]":"bshi","bonus[4]":"h0BQ","bonus[5]":"nmra","bonus[6]":"u00R","bonus[7]":"ncnt","bonus[8]":"nmrb","bonus[9]":"uaod","bonus[10]":"nmrc","bonus[11]":"nef0"},A19F:{auraPickId:"A0AM",raceInfoId:"A0O6",hero1:"Opgh",hero2:"Nbbc",hero3:"Ofar",hero4:"Nman",castle1:"o00Q",castle2:"o00G",castle3:"o00R",barrack1:"h008",barrack2:"h00T",barrack3:"h00S",barrack4:"h018",tower:"o016",bonusBuilding:"o01U",t1Melee:"nchg",t1Range:"ngns",t1Mage:"nchw",t2Siege:"nchr",t3Air:"o03G",t4Art:"ninc",meleeUp:"Rusl",rangeUp:"Rura",magicUp:"Rupm",armorUp:"Rusm",stenkaUp:"Rugf","research[0]":"R018","research[1]":"R019","research[2]":"R01A","research[3]":"R01B","research[4]":"R01C","research[5]":"Rusp","research[6]":"R01D","research[7]":"R01Y","research[8]":"R02W","bonus[0]":"nef3","bonus[1]":"o04H","bonus[2]":"negm","bonus[3]":"nef4","bonus[4]":"nef5","bonus[5]":"nef6","bonus[6]":"nef2","bonus[7]":"unp1","bonus[8]":"ugol","bonus[9]":"unp2","bonus[10]":"ushp","bonus[11]":"nef0"},A19G:{auraPickId:"A0AO",raceInfoId:"A0O5",hero1:"Udea",hero2:"Nbrn",hero3:"Ulic",hero4:"Uktl",castle1:"o00K",castle2:"o00L",castle3:"o00M",barrack1:"h006",barrack2:"h00Q",barrack3:"h00R",barrack4:"h017",tower:"o018",bonusBuilding:"h03Y",t1Melee:"ugho",t1Range:"ucry",t1Mage:"unec",t2Siege:"uabo",t3Air:"ugar",t4Art:"umtw",meleeUp:"Ruwb",rangeUp:"Ruac",magicUp:"Rune",armorUp:"Rusf",stenkaUp:"Rufb","research[0]":"R012","research[1]":"Rupc","research[2]":"R014","research[3]":"R013","research[4]":"R015","research[5]":"R016","research[6]":"R017","research[7]":"R01X","research[8]":"R04H","bonus[0]":"h03J","bonus[1]":"h03K","bonus[2]":"h03D","bonus[3]":"h03M","bonus[4]":"h03N","bonus[5]":"h03O","bonus[6]":"h03P","bonus[7]":"h03R","bonus[8]":"h03S","bonus[9]":"h03E","bonus[10]":"h03U","bonus[11]":"nef0"},A19H:{auraPickId:"A0AJ",raceInfoId:"A0O8",hero1:"Edem",hero2:"Eevi",hero3:"Nngs",hero4:"HM0m",castle1:"o00T",castle2:"o00U",castle3:"o00S",barrack1:"h009",barrack2:"h00W",barrack3:"h00X",barrack4:"h01A",tower:"o01A",bonusBuilding:"o01W",t1Melee:"nmyr",t1Range:"nsnp",t1Mage:"nnsw",t2Siege:"nnrg",t3Air:"nwgs",t4Art:"nhyc",meleeUp:"Rnat",rangeUp:"Recb",magicUp:"Rnsw",armorUp:"Rnam",stenkaUp:"Reht","research[0]":"Repb","research[1]":"R01E","research[2]":"R01G","research[3]":"Reuv","research[4]":"Rews","research[5]":"R01F","research[6]":"R01H","research[7]":"R04W","research[8]":"R03Y","bonus[0]":"nshp","bonus[1]":"emow","bonus[2]":"nct1","bonus[3]":"etoa","bonus[4]":"nmrk","bonus[5]":"eate","bonus[6]":"nfv3","bonus[7]":"x012","bonus[8]":"n041","bonus[9]":"nfv0","bonus[10]":"etoe","bonus[11]":"nef0"},A19J:{auraPickId:"A213",raceInfoId:"A210",hero1:"O045",hero2:"O046",hero3:"O047",hero4:"O048",castle1:"o05B",castle2:"o05C",castle3:"o05D",barrack1:"o057",barrack2:"o058",barrack3:"o059",barrack4:"o05A",tower:"o056",bonusBuilding:"o05E",t1Melee:"o050",t1Range:"o051",t1Mage:"o052",t2Siege:"o053",t3Air:"o054",t4Art:"o055",meleeUp:"R081",rangeUp:"R082",magicUp:"R085",armorUp:"R083",stenkaUp:"R084","research[0]":"R08F","research[1]":"R087","research[2]":"R088","research[3]":"R089","research[4]":"R08G","research[5]":"R08B","research[6]":"R08C","research[7]":"R08D","research[8]":"R08E","bonus[0]":"o05V","bonus[1]":"o05L","bonus[2]":"o05M","bonus[3]":"o05J","bonus[4]":"o05H","bonus[5]":"o05S","bonus[6]":"o05F","bonus[7]":"o05Q","bonus[8]":"o05O","bonus[9]":"o05U","bonus[10]":"o05Y","bonus[11]":"nef0"},A19I:{auraPickId:"A18A",raceInfoId:"A189",hero1:"O041",hero2:"O042",hero3:"O043",hero4:"O044",castle1:"n02Y",castle2:"n02Z",castle3:"n030",barrack1:"n02S",barrack2:"n02T",barrack3:"n02U",barrack4:"n02V",tower:"o03O",bonusBuilding:"n031",t1Melee:"o03I",t1Range:"o03J",t1Mage:"o03K",t2Siege:"o03L",t3Air:"o03M",t4Art:"o03N",meleeUp:"R07A",rangeUp:"R07B",magicUp:"R07E",armorUp:"R07C",stenkaUp:"R07D","research[0]":"R07G","research[1]":"R07H","research[2]":"R07I","research[3]":"R07J","research[4]":"R07K","research[5]":"R07L","research[6]":"R07M","research[7]":"R07N","research[8]":"R07O","bonus[0]":"n032","bonus[1]":"n033","bonus[2]":"n034","bonus[3]":"n035","bonus[4]":"n036","bonus[5]":"n037","bonus[6]":"n038","bonus[7]":"n039","bonus[8]":"n03A","bonus[9]":"n03B","bonus[10]":"n03C","bonus[11]":"nef0"},A19K:{auraPickId:"A18B",raceInfoId:"A187",hero1:"E00J",hero2:"E00K",hero3:"E00M",hero4:"E00O",castle1:"e00E",castle2:"e00F",castle3:"e00G",barrack1:"h02N",barrack2:"h02U",barrack3:"h02V",barrack4:"h02W",tower:"o04M",bonusBuilding:"o04N",t1Melee:"n01N",t1Range:"n04C",t1Mage:"n04D",t2Siege:"n04E",t3Air:"n04F",t4Art:"n04G",meleeUp:"R02H",rangeUp:"R06J",magicUp:"R078",armorUp:"R076",stenkaUp:"R077","research[0]":"R090","research[1]":"R079","research[2]":"R07F","research[3]":"R07P","research[4]":"R07R","research[5]":"R07Z","research[6]":"R08M","research[7]":"R07X","research[8]":"R080","bonus[0]":"o04W","bonus[1]":"e00Q","bonus[2]":"e00S","bonus[3]":"e00V","bonus[4]":"e00W","bonus[5]":"e00Y","bonus[6]":"e015","bonus[7]":"e010","bonus[8]":"e013","bonus[9]":"h03G","bonus[10]":"n04R","bonus[11]":"nef0"},A19L:{auraPickId:"A1DT",raceInfoId:"A1EW",hero1:"N05K",hero2:"N05N",hero3:"N05L",hero4:"N05M",castle1:"n054",castle2:"n055",castle3:"n056",barrack1:"n05E",barrack2:"n05F",barrack3:"n05G",barrack4:"n05H",tower:"n05D",bonusBuilding:"n05I",t1Melee:"n057",t1Range:"n058",t1Mage:"n05A",t2Siege:"n059",t3Air:"n05B",t4Art:"n05C",meleeUp:"R0AA",rangeUp:"R0AE",magicUp:"R0AH",armorUp:"R0AF",stenkaUp:"R0AG","research[0]":"R0AJ","research[1]":"R0AK","research[2]":"R0AL","research[3]":"R0AN","research[4]":"R0AM","research[5]":"R0AO","research[6]":"R0AP","research[7]":"R0AQ","research[8]":"R0AS","bonus[0]":"n065","bonus[1]":"n05J","bonus[2]":"n05Z","bonus[3]":"n05Q","bonus[4]":"n061","bonus[5]":"n05S","bonus[6]":"n05U","bonus[7]":"n05V","bonus[8]":"n05X","bonus[9]":"n064","bonus[10]":"n066","bonus[11]":"nef0"}},codes:{}}];var Oi=`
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
`;var Ii=`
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
`;window.GAMEDATA={};window.GAMEDATA.raceObjects=xi;window.GAMEDATA.catalogBuilds=Wi;window.GAMEDATA.raceHeroes=Object.assign({},Gi);window.GAMEDATA.cols=Vi;window.GAMEDATA.cell=Di;window.GAMEDATA.codes=Object.assign({},Ei,Ci,Ti,Bi,Pi,Hi,Li,Ui,Mi,$i);window.GAMEDATA.races=Object.assign({},Ai,wi);window.GAMEDATA.lines_ru=Object.assign({},yi);window.GAMEDATA.factions_ru=Object.assign({},Si);window.GAMEDATA.diff_ru=Object.assign({},Ri);window.I18N={};window.I18N.ru=Object.assign({},ki,vi,bi);window.I18N.en=Object.assign({},fi,hi,gi);window.GUIDE={en:Oi,ru:Ii};var Fi="survival-chaos",Kt=Object.freeze({"survival-chaos":Object.freeze({id:"survival-chaos",name:"Survival Chaos",active:!0})});function Ni(D){let p=new URLSearchParams(D).get("game");return Kt[p]?.active?p:Fi}function d0(D,p,E){let F=new URL(D,E);if(["w3battle.net","www.w3battle.net","api.w3battle.net"].includes(F.hostname)&&F.pathname.startsWith("/exports/daily/")){let C=new URL(E);F.protocol=C.protocol,F.host=C.host}return F.origin===E&&/^\/(?:chat|forum|admin|season|streams|tournaments)(?:\/|$)/.test(F.pathname)&&F.searchParams.set("game",Kt[p]?.active?p:Fi),F.href}function ji(D,p,E){return(F,C={})=>D(d0(F,p,E),{...C,signal:C.signal||AbortSignal.timeout(15e3)})}var _t=D=>String(D??"").replace(/[&<>"']/g,p=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[p]),ir=D=>typeof D=="string"&&/^[A-Z]{2}$/.test(D)?D:null,$a=D=>String(D||"").toLowerCase();function qi(D,p="en"){let E=ir(D);if(!E)return"";let F=E;try{F=new Intl.DisplayNames([p],{type:"region"}).of(E)}catch{}return`<img class="cflag" src="/assets/flags-v1/${E.toLowerCase()}.svg" width="20" height="15" alt="${_t(F)}" title="${_t(F)}" loading="lazy">`}function Ki(D,p,E="en"){let F=String(D||"");return F?`<span class="player-label" data-player-tag="${_t(F)}"><span data-country-flag>${qi(p,E)}</span><span class="player-name">${_t(F.split("#")[0])}</span></span>`:"—"}function _i({fetcher:D,now:p=Date.now,language:E=()=>"en",ttl:F=3e5}){let C=new Map,Be=new Map,n=null;function Te(ge,J){ge&&ir(J)&&C.set($a(ge),{code:J,at:p()})}function Re(ge){let J=C.get($a(ge));return J&&p()-J.at<F?J:null}function xe(ge,J){if(!ge.isConnected)return;let Q=ge.querySelector("[data-country-flag]");if(!Q)return;let Ae=qi(J,E());Q.innerHTML!==Ae&&(Q.innerHTML=Ae),ge.dataset.countryHydrated=String(p())}async function d(){let ge=[...Be.values()];Be.clear();try{for(let J=0;J<ge.length;J+=50){let Q=ge.slice(J,J+50),Ae=new URLSearchParams;Q.forEach(Ne=>Ae.append("tag",Ne.tag));try{let Ne=await D("/community/players?"+Ae,{headers:{Accept:"application/json"}});if(!Ne.ok)throw new Error("country_lookup_failed");let Se=await Ne.json();if(!Array.isArray(Se.players))throw new Error("invalid_country_response");let Mn=new Map(Se.players.map(Cn=>[$a(Cn.battletag),ir(Cn.country_code)]));for(let Cn of Q){let ln=Mn.get($a(Cn.tag))||null;C.set($a(Cn.tag),{code:ln,at:p()}),Cn.labels.forEach(dn=>xe(dn,ln))}}catch{Q.forEach(Ne=>Ne.labels.forEach(Se=>{Se.dataset.countryHydrated=String(p()-F+3e4)}))}}}finally{n=null,Be.size&&(n=Promise.resolve().then(d))}}function $e(ge){for(let J of ge.querySelectorAll(".player-label[data-player-tag]")){if(J.dataset.countryHydrated&&p()-Number(J.dataset.countryHydrated)<F)continue;let Q=J.dataset.playerTag,Ae=Re(Q);if(Ae){xe(J,Ae.code);continue}if(!Q||!Q.includes("#")){xe(J,null);continue}let Ne=$a(Q),Se=Be.get(Ne)||{tag:Q,labels:new Set};Se.labels.add(J),Be.set(Ne,Se),J.dataset.countryHydrated=String(p())}return Be.size&&!n&&(n=Promise.resolve().then(d)),n||Promise.resolve()}return{remember:Te,lookup:Re,hydrate:$e}}var c0=Object.freeze({UP_FORT2:"castle2",UP_FORT3:"castle3",UP_BARRACK2:"barrack2",UP_BARRACK3:"barrack3",UP_BARRACK4:"barrack4"});function zi(D,p,E,F,C=[]){let Be=c0[D[1]];if(!Be)return D[2];let n=p.find(Re=>Re.slot===D[0])?.race;for(let Re of C){if(Re===D)break;Re[0]===D[0]&&Re[3]<=D[3]&&(Re[1]==="INITIAL_RACE"||Re[1]==="REPICK_RACE")&&(n=Re[2])}let Te=E[n]?.[Be];return Te&&F[Te]?Te:D[2]}var Yi={UP_FORT2:"castle2",UP_FORT3:"castle3",UP_BARRACK2:"barrack2",UP_BARRACK3:"barrack3",UP_BARRACK4:"barrack4"};function u0(D,p){let E=p.at(-1),F=D.tl?.e||[],C=p.filter(Be=>{let n=Object.fromEntries(D.players.map(Te=>[Te.slot,Te.initRace||Te.race]));for(let Te of F){let[Re,xe,d]=Te;(xe==="INITIAL_RACE"||xe==="REPICK_RACE")&&(n[Re]=d);let $e=Be.races[n[Re]];if($e&&(Yi[xe]&&$e[Yi[xe]]!==d||xe==="PICK_BONUS"&&!Object.entries($e).some(([ge,J])=>ge.startsWith("bonus[")&&J===d)))return!1}for(let Te of D.players){let Re=Be.races[Te.race];if(Re&&Te.bonus.some(xe=>!Object.entries(Re).some(([d,$e])=>d.startsWith("bonus[")&&$e===xe)))return!1}return!0});return C.length===1?C[0]:C.find(Be=>Be.map.endsWith(`_${D.ver}.w3x`))||C.at(-1)||E}function Ji(D,p){let E=u0(D,p),F=C=>E.codes[C]||C;D.catalogBuild=E.id;for(let C of D.players)C.rawBonus=[...C.bonus],C.rawAura=C.aura,C.rawUltimate=C.ult,C.bonus=C.bonus.map(F),C.aura=F(C.aura),C.ult=F(C.ult);return D.tl&&(D.tl.e=D.tl.e.map(C=>[C[0],C[1],F(C[2]),C[3],C[2]])),D}(function(){"use strict";let D=window.GAMEDATA,p=(e,a=document)=>a.querySelector(e),E=p("#app"),F={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,a){try{localStorage.setItem(e,a)}catch{}}},C=F.get("lang")||"en";window.I18N[C]||(C="en");let Be=()=>window.I18N[C];function n(e,a){let t=e.split(".").reduce((s,r)=>s==null?s:s[r],Be());return typeof t!="string"?e:(a&&(t=t.replace(/\{(\w+)\}/g,(s,r)=>a[r]!=null?a[r]:"")),t)}let Te=["system","light","dark"],Re=F.get("theme")||"system";function xe(){Re==="system"?document.documentElement.removeAttribute("data-theme"):document.documentElement.setAttribute("data-theme",Re)}xe();let d=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),$e=()=>C==="ru"?"ru-RU":"en-GB",ge=e=>new Intl.NumberFormat($e()).format(e),J=(e,a)=>a?Math.round(e/a*1e3)/10:0,Q=e=>e==null||isNaN(e)?"—":`${String(e).replace(".",C==="ru"?",":".")}%`;function Ae(e,a){if(e==null||!isFinite(e)||e<=0)return"—";let t=Math.round(e/1e3),s=Math.floor(t/60),r=t%60;return`${a?"~":""}${s}:${String(r).padStart(2,"0")}`}let Ne=e=>e?`${Math.round(e/6e4)} ${n("common.min")}`:"—";function Se(e,a=!0){if(!e)return"—";let t=new Date(e.replace(" ","T")+(/[zZ]|[+-]\d\d:?\d\d$/.test(e)?"":"Z"));return isNaN(t)?"—":new Intl.DateTimeFormat($e(),a?{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}:{day:"numeric",month:"short"}).format(t)}function Mn(e){let a=new Date(e),t=(Date.now()-a)/1e3;if(!isFinite(t)||t<0)return Se(e);let s=new Intl.RelativeTimeFormat($e(),{numeric:"auto"});return t<3600?s.format(-Math.max(1,Math.round(t/60)),"minute"):t<86400?s.format(-Math.round(t/3600),"hour"):t<86400*7?s.format(-Math.round(t/86400),"day"):Se(e,!1)}let Cn=e=>e&&/^[A-Z]{2}$/.test(e)?String.fromCodePoint(...[...e].map(a=>127397+a.charCodeAt(0))):"",ln=e=>d(String(e||"").split("#")[0]),dn=e=>{let a=String(e||"").indexOf("#");return a>0?d(e.slice(a)):""},Jn=e=>D.races[e].en.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),zt=e=>D.races&&D.races[e]?e:Object.keys(D.races||{}).find(a=>Jn(a)===String(e||"").toLowerCase()),O=(...e)=>"/"+(e[0]==="race"&&D.races&&D.races[e[1]]?[e[0],Jn(e[1]),...e.slice(2)]:e).map(a=>encodeURIComponent(a)).join("/"),re=()=>location.pathname,Ma=e=>({eu:"eu",us:"us",americas:"us",kr:"kr",asia:"kr",cn:"cn"})[e]||"unknown",Zi=["ladder","matches","match","player","races","race","stats","guide","me","forum","admin","tournaments","tournament","lab","tiers","builds","balance"];function lr(e){if(typeof e!="string"||!e.startsWith("/")||e.startsWith("//"))return!1;let a=e.slice(1).split(/[/?#]/)[0];return a===""||Zi.includes(a)}function ve(e,a){let t=String(e||"/").replace(/^#\/?/,"/");if(!lr(t))return void location.assign(t);let s=t.replace(/[?#].*$/,"")+location.search;(s!==location.pathname+location.search||a)&&history[a?"replaceState":"pushState"](null,"",s),window.dispatchEvent(new Event("w3l:route"))}function x(e){if(!e)return"—";let a=D.races[e];if(a)return C==="ru"?a.ru:a.en;let t=D.codes[e];return t?t.n:e}function q(e,a=32,t){let s=D.codes[e],r=a===32?"":` s${a}`,o=d(t||x(e));if(!s||s.i==null)return`<span class="ic blank${r}" title="${o}" role="img" aria-label="${o}">${d(Ua(x(e)))}</span>`;let i=s.i%D.cols,l=Math.floor(s.i/D.cols);return`<span class="ic${r}" role="img" aria-label="${o}" title="${o}" style="background-size:${D.cols*a}px auto;background-position:-${i*a}px -${l*a}px"></span>`}function Ua(e){let a=String(e||"?").replace(/\(.*?\)/g,"").split(/[\s'-]+/).filter(t=>/^[\p{L}\d]/u.test(t));return((a[0]||"?")[0]+(a[1]?a[1][0]:(a[0]||"")[1]||"")).toUpperCase()}let Zn=e=>e==null||isNaN(e)?"—":e.toFixed(2).replace(".",C==="ru"?",":"."),ue=(e,a)=>String(e||"").toLowerCase()===String(a||"").toLowerCase();function dr(e,a){if(!a)return[0,0];let t=1.96,s=e/a,r=1+t*t/a,o=(s+t*t/(2*a))/r,i=t*Math.sqrt(s*(1-s)/a+t*t/(4*a*a))/r;return[Math.max(0,o-i)*100,Math.min(1,o+i)*100]}let Un=864e5,En=()=>Date.now();function Yt(e){let a=new Date(Qi(e));if(isNaN(a))return"—";let t=s=>String(s).padStart(2,"0");return`${t(a.getDate())}.${t(a.getMonth()+1)} ${t(a.getHours())}:${t(a.getMinutes())}`}function Qi(e){return e?Date.parse(e.replace(" ","T")+(/[zZ]|[+-]\d\d:?\d\d$/.test(e)?"":"Z")):NaN}let Ln={START:1500,MIN_GAMES:3,TZ_OFFSET_HOURS:0},Jt=Ni(location.search),pe=ji(window.fetch.bind(window),Jt,location.origin),Zt=_i({fetcher:pe,language:()=>C});function Y(e,a){let t=a||Me&&Me.find(s=>ue(s.tag,e))?.cc||na.get(String(e||"").toLowerCase())?.country_code;return Zt.remember(e,t),Ki(e,Zt.lookup(e)?.code,C)}function mn(e){try{let a=new URL(String(e).replace(/^https:\/\/w3battle\.net\//,"/"),location.origin);return["https:","http:"].includes(a.protocol)?a.href:""}catch{return""}}function Xi(){let e=p("#game-selector");e&&(e.innerHTML=Object.values(Kt).filter(a=>a.active).map(a=>'<option value="'+d(a.id)+'">'+d(a.name)+"</option>").join(""),e.value=Jt,e.onchange=()=>{let a=new URL(location.href);a.searchParams.set("game",e.value),location.assign(a.href)})}let Qt=new Map;function cr(e,a){return!a||a.revision!==void 0||!Qt.has(e)?a:{...a,revision:Qt.get(e)}}function Xt(e,a){Number.isSafeInteger(a?.revision)&&Qt.set(e,a.revision)}function Qa(e){return["revision_conflict","revision_required"].includes(e?.message)?"This record changed. Reload the page, review the latest values, and try again.":null}let el=e=>C==="ru"&&D.lines_ru[e]||e;function ur(e){return e?Date.parse(e.replace(" ","T")+(/[zZ]|[+-]\d\d:?\d\d$/.test(e)?"":"Z")):NaN}let Qn={w3c:"W3C ",custom:"Custom "},Hn=e=>(Qn[e.src]||"")+"#"+(e.num??""),pr=e=>Qn[e.src]?Hn(e):e.num;function La(e){let a=/^(?:(w3c|w3champions?|custom)(?:\s+game)?\s*:?\s*)?#?\s*(\d+)$/i.exec(String(e??"").trim());return a&&{src:a[1]?/^w3c/i.test(a[1])?"w3c":"custom":"bot",num:a[2]}}let Xa=(e,a)=>!!a&&(e.src||"bot")===a.src&&String(e.num)===a.num;function nl(e){let a=e.statistics&&e.statistics.status!=="missing"&&e.statistics.players?e.statistics:null,t={};a&&a.players.forEach(o=>t[o.slot]=o);let s=e.players.map(o=>{let i=t[o.slot]||{};return{slot:o.slot,tag:o.battletag,region:o.battle_net_region,result:o.result,cc:o.country_code||null,w3c:Number.isFinite(o.w3c_mmr_before)&&Number.isFinite(o.w3c_mmr_after)?[o.w3c_mmr_before,o.w3c_mmr_after-o.w3c_mmr_before]:null,race:i.race||null,bonus:i.bonus||[],aura:i.aura||null,ult:i.ultimate||null,place:i.place||null,alive:i.time_alive_ms||null,rerolls:i.rerolls||0,initRace:i.initial_race||null,rerollRaces:i.reroll_races||[]}}),r=e.timeline&&e.timeline.events&&e.timeline.events.length?{st:e.timeline.status,e:e.timeline.events.map(o=>[o.slot,o.type,o.id,o.time])}:null;return al(Ji({id:e.id,num:e.game_number,src:e.source||"bot",name:e.game_name,ver:e.map_version,status:e.status,start:e.started_at||e.created_at,end:e.finalized_at,dur:a?a.duration_ms:null,winner:a?a.winner_slot:null,hasStats:!!a,replay:e.replay_url?mn(e.replay_url):null,tl:r,players:s},D.catalogBuilds))}function al(e){let a=e.players.filter(t=>t.result==="WIN");if(e.status==="validated"?e.winner=a.length===1?a[0].slot:null:e.status==="void"||e.status==="disputed"?e.winner=null:e.winner==null&&a.length===1&&(e.winner=a[0].slot),e.players.forEach(t=>{!t.place&&t.slot===e.winner&&(t.place=1)}),e.players.sort((t,s)=>(t.place||9)-(s.place||9)||t.slot-s.slot),e.t=ur(e.start),!e.dur&&e.start&&e.end){let t=ur(e.end)-e.t;t>6e4&&t<4*36e5&&(e.dur=t,e.durApprox=!0)}return e.races=e.players.map(t=>t.race).filter(Boolean),e}let Dn=(()=>{let e=null;function a(){return e||(e=new Promise((t,s)=>{try{let r=indexedDB.open("w3ladder",1);r.onupgradeneeded=()=>r.result.createObjectStore("kv"),r.onsuccess=()=>t(r.result),r.onerror=()=>s(r.error)}catch(r){s(r)}})),e}return{async get(t){try{let s=await a();return await new Promise(r=>{let o=s.transaction("kv").objectStore("kv").get(t);o.onsuccess=()=>r(o.result),o.onerror=()=>r(void 0)})}catch{return}},async set(t,s){try{(await a()).transaction("kv","readwrite").objectStore("kv").put(s,t)}catch{}}}})();async function Vn(e,a){let t=await pe(e,Object.assign({headers:{Accept:"application/json"}},a));if(!t.ok&&t.status!==304){let s=new Error("HTTP "+t.status);throw s.status=t.status,s}return t}let K={all:null,done:!1,loading:null,daysTotal:0,daysLoaded:0,onUpdate:null},et=null;Object.defineProperty(K,"list",{get(){return this.all?typeof In=="function"&&In()?this.all:((!et||et.all!==this.all)&&(et={all:this.all,list:this.all.filter(a=>a.status!=="void"&&a.status!=="untracked")}),et.list):this.all},set(e){this.all=e}});function nt(e,a){let t=[...e.values()].map(nl).sort((s,r)=>r.t-s.t);K.list=t,K.done=a,a&&K.fullResolve(t),K.onUpdate&&K.onUpdate()}function Le(e){K.loading||(K.done=!1,K.fullP=new Promise((t,s)=>{K.fullResolve=t,K.fullReject=s}),K.fullP.catch(()=>{}),K.loading=new Promise((t,s)=>{let r=!1,o=()=>{!r&&K.list&&(r=!0,t(K.list))};(async()=>{let i=new Map,l=await Dn.get("idx");if(l){for(let w of l.days){let f=await Dn.get("day:"+w.date);f&&f.data.matches.forEach(v=>i.set(v.id,v))}i.size&&(nt(i,!1),o())}let c;try{c=await(await Vn("/exports/daily/index.json",{cache:"no-cache"})).json()}catch(w){if(i.size){K.stale=!0,nt(i,!0),o();return}throw w}let u=(c.days||[]).slice().sort((w,f)=>w.date<f.date?1:-1);K.revision=c.revision,K.daysTotal=u.length,K.daysLoaded=0;let g=l&&l.revision===c.revision,m=new Map,h=0,k=!1;async function y(){for(;h<u.length;){let w=u[h++],f="day:"+w.date,v=await Dn.get(f);try{if(v&&g)v.data.matches.forEach(R=>m.set(R.id,R));else{let R=await Vn(w.url,{headers:v&&v.etag?{"If-None-Match":v.etag,Accept:"application/json"}:{Accept:"application/json"}}),$;R.status===304&&v?$=v.data:($=await R.json(),Dn.set(f,{etag:R.headers.get("ETag"),data:$})),$.matches.forEach(L=>m.set(L.id,L))}}catch{k=!0,v&&v.data.matches.forEach(R=>m.set(R.id,R))}K.daysLoaded++,!r&&m.size&&(nt(m,!1),o())}}if(await Promise.all([y(),y(),y(),y()]),k||await Dn.set("idx",{revision:c.revision,days:u.map(w=>({date:w.date}))}),k&&!m.size&&u.length)throw new Error("match_data_unavailable");K.stale=k,nt(m,!0),o()})().catch(i=>{K.fullReject(i),K.loading=null,r||s(i)})}));let a=K.fullP;return(e?K.loading.then(()=>a):K.loading).then(()=>K.list)}let mr=e=>({rank:e.rank,tag:e.battletag,wins:e.wins,losses:e.losses,games:e.games,mmr:e.mmr,prov:e.provisional,cc:e.country_code,region:e.battle_net_region,wr:e.winrate}),Me=null,es=0;async function je(){if(Me&&Date.now()-es<6e4)return Me;try{let a=JSON.parse(sessionStorage.getItem("lb")||"null");if(a&&Date.now()-a.at<6e4)return es=a.at,Me=a.rows}catch{}let e=[];for(let a=1;a<=200;a++){let t=await(await Vn(`/v1/leaderboard?limit=100&page=${a}`)).json();if(t.players.forEach(s=>e.push(mr(s))),!t.pagination||a>=t.pagination.total_pages)break}try{sessionStorage.setItem("lb",JSON.stringify({at:Date.now(),rows:e}))}catch{}return es=Date.now(),Me=e}async function tl(e){let a=(await je().catch(()=>[])).find(t=>ue(t.tag,e));try{let t=await(await Vn("/v1/players?battletag="+encodeURIComponent(e))).json();return{rank:t.rank,tag:t.battletag,wins:t.wins,losses:t.losses,games:t.games,mmr:t.mmr,prov:t.provisional,cc:t.country_code,region:t.battle_net_region||a&&a.region,wr:t.winrate,w3c:t.w3c&&t.w3c.mmr_games?{mmr:t.w3c.mmr,rank:t.w3c.rank,wins:t.w3c.wins,losses:t.w3c.losses,games:t.w3c.games,wr:t.w3c.winrate,prov:t.w3c.provisional}:null}}catch(t){if(t.status===404||t.status===400)return a||null;if(a)return a;throw t}}function Pn(e){let a=new Map;return e.forEach(t=>t&&a.set(t,(a.get(t)||0)+1)),[...a.entries()].sort((t,s)=>s[1]-t[1])}function Xn(e){let a={};Object.keys(D.races).forEach(s=>a[s]={picks:0,wins:0,placeSum:0,placeN:0,aliveSum:0,aliveN:0,places:[0,0,0,0]});let t=0;return e.forEach(s=>{s.hasStats&&s.players.forEach(r=>{if(!r.race||!a[r.race])return;let o=a[r.race];t++,o.picks++,r.place===1&&o.wins++,r.place&&(o.placeSum+=r.place,o.placeN++,o.places[r.place-1]++),r.alive&&(o.aliveSum+=r.alive,o.aliveN++)})}),Object.values(a).forEach(s=>{s.wr=s.picks?J(s.wins,s.picks):null,s.place=s.placeN?s.placeSum/s.placeN:null,s.alive=s.aliveN?s.aliveSum/s.aliveN:null,s.ci=dr(s.wins,s.picks)}),{R:a,total:t}}function at(e,a){let t=new Map;return e.forEach(s=>{s.hasStats&&s.players.forEach(r=>{(a==="bonus"?r.bonus:[a==="aura"?r.aura:r.ult]).forEach(o=>{if(!o)return;let i=t.get(o)||{picks:0,wins:0,placeSum:0,placeN:0};i.picks++,r.place===1&&i.wins++,r.place&&(i.placeSum+=r.place,i.placeN++),t.set(o,i)})})}),[...t.entries()].map(([s,r])=>({c:s,picks:r.picks,wins:r.wins,wr:J(r.wins,r.picks),place:r.placeN?r.placeSum/r.placeN:null,ci:dr(r.wins,r.picks)}))}function gr(e){let a={},t={};return e.forEach(s=>{if(!s.hasStats)return;let r=s.players.filter(o=>o.race&&o.place);for(let o of r)for(let i of r){if(o===i||o.race===i.race)continue;let l=o.race+"|"+i.race;t[l]=(t[l]||0)+1,o.place<i.place&&(a[l]=(a[l]||0)+1)}}),{W:a,N:t}}function sl(e,a){let t=a.filter(v=>v.players.some(R=>ue(R.tag,e))),s=v=>v.players.find(R=>ue(R.tag,e)),r=t.map(v=>({m:v,p:s(v)})),o=r.filter(v=>v.p.place&&v.m.hasStats),i=[0,0,0,0];o.forEach(v=>i[v.p.place-1]++);let l=o.length?o.reduce((v,R)=>v+R.p.place,0)/o.length:null,c=o.filter(v=>v.p.alive),u=c.length?c.reduce((v,R)=>v+R.p.alive,0)/c.length:null,g={};o.forEach(v=>{let R=g[v.p.race]||(g[v.p.race]={n:0,w:0,ps:0});R.n++,v.p.place===1&&R.w++,R.ps+=v.p.place});let m=Object.entries(g).map(([v,R])=>({c:v,n:R.n,w:R.w,wr:J(R.w,R.n),place:R.ps/R.n})).sort((v,R)=>R.n-v.n||v.place-R.place),h={};o.forEach(v=>v.p.bonus.forEach(R=>{let $=h[R]||(h[R]={n:0,w:0,ps:0});$.n++,v.p.place===1&&$.w++,$.ps+=v.p.place}));let k=Object.entries(h).map(([v,R])=>({c:v,n:R.n,w:R.w,wr:J(R.w,R.n),place:R.ps/R.n})).sort((v,R)=>R.n-v.n||v.place-R.place),y={};r.forEach(({m:v,p:R})=>v.players.forEach($=>{if(ue($.tag,e))return;let L=y[$.tag]||(y[$.tag]={tag:$.tag,n:0,up:0,down:0});L.n++;let U=R.place||(R.result==="WIN"?1:null),A=$.place||($.result==="WIN"?1:null);U&&A?U<A?L.up++:A<U&&L.down++:R.result==="WIN"?L.up++:$.result==="WIN"&&L.down++}));let w=Object.values(y).sort((v,R)=>R.n-v.n||R.up-R.down-(v.up-v.down)),f=r.filter(v=>v.p.result==="WIN"||v.p.result==="LOSS").slice(0,10);return{mine:t,rows:r,placed:o,places:i,avgPlace:l,avgAlive:u,raceList:m,bonusList:k,rivals:w,form:f,realTag:r.length?r[0].p.tag:e}}let tt=new Map,ns=[],hr=6e4,as=0;function fr(){for(;as<4&&ns.length;){let e=ns.shift();as++,e().finally(()=>{as--,fr()})}}function ts(e){let a=K.revision??null,t=tt.get(e);if(t&&t.revision===a&&Date.now()-t.at<hr)return t.promise;let s={at:Date.now(),revision:a,promise:null};return s.promise=new Promise(r=>{ns.push(async()=>{try{let o="rc-v2:"+e,i=await Dn.get(o);if(i&&i.revision===a&&Date.now()-i.at<hr){s.at=i.at,r(i.value);return}let l=await pe("/v1/matches/"+encodeURIComponent(e),{headers:{Accept:"application/json"},cache:"no-cache"});if(!l.ok){tt.delete(e),r(null);return}let c=await l.json(),u={};if(c.status==="validated")for(let m of c.players||[])Number.isFinite(m.mmr_before)&&Number.isFinite(m.mmr_change)&&(u[m.slot]=[m.mmr_before,m.mmr_change]);let g=Object.keys(u).length?u:null;s.at=Date.now(),await Dn.set(o,{value:g,revision:a,at:s.at}),r(g)}catch{tt.delete(e),r(null)}}),fr()}),tt.set(e,s),s.promise}async function br(e,a,t=60){let s=a.filter(r=>r.status==="validated"&&r.players.some(o=>ue(o.tag,e))).slice(0,t);return(await Promise.all(s.map(r=>ts(r.id).then(o=>({m:r,r:o}))))).map(({m:r,r:o})=>{let i=r.players.find(c=>ue(c.tag,e)),l=o&&o[i.slot];return l?{m:r,before:l[0],change:l[1],after:l[0]+l[1],win:i.result==="WIN"}:null}).filter(Boolean).sort((r,o)=>r.m.t-o.m.t)}let vr=["ladder","w3c"],Ue={cur:F.get("pool")==="w3c"?"w3c":"ladder",lb:{},at:{}},gn=e=>e&&e.src==="w3c"?"w3c":"ladder",st=e=>gn(e)===Ue.cur;async function hn(e=Ue.cur){if(e!=="w3c")return je();if(Ue.lb.w3c&&Date.now()-Ue.at.w3c<6e4)return Ue.lb.w3c;let a=[];for(let t=1;t<=200;t++){let s=await(await Vn(`/v1/leaderboard?pool=w3c&limit=100&page=${t}`)).json();if(s.players.forEach(r=>a.push(mr(r))),!s.pagination||t>=s.pagination.total_pages)break}return Ue.at.w3c=Date.now(),Ue.lb.w3c=a}let rl=e=>gn(e)==="w3c"?Ue.lb.w3c||null:Me;function Qe(){return`<div class="poolbar"><span class="lbl" aria-hidden="true">${n("pool.label")}</span><div class="seg poolsw" role="radiogroup" aria-label="${d(n("pool.label"))}" title="${d(n("pool.hint"))}">${vr.map(e=>`<button type="button" role="radio" data-pool="${e}" aria-checked="${Ue.cur===e}" aria-pressed="${Ue.cur===e}">${n("pool."+e)}</button>`).join("")}</div></div>`}function ol(e){if(!(!vr.includes(e)||e===Ue.cur)){if(Ue.cur=e,F.set("pool",e),X.current==="home"){fe.home(!0);return}X({preserveScroll:!0})}}document.addEventListener("click",e=>{let a=e.target.closest&&e.target.closest("[data-pool]");a&&(e.preventDefault(),ol(a.dataset.pool))});function rt(e){let a={validated:"ok",reported:"ok",pending:"wait",void:"bad",disputed:"bad",untracked:"off"}[e]||"off",t=n("status."+e);return`<span class="pill ${a}">${d(t==="status."+e?e:t)}</span>`}function ss(e){return e?`<span class="place p${e}" aria-label="${n("match.place")} ${e}">${e}</span>`:""}function rs(e){return e&&e<=3?`<span class="medal m${e}" title="#${e}">${e}</span>`:""}let _=()=>`<div class="loading"><span class="spin" aria-hidden="true"></span>${n("common.loading")}</div>`,te=()=>`<div class="empty err">${n("common.error")}</div>`;function ea(){return""}function il(){return K.stale?'<p class="note">Some match data could not be refreshed. Showing available records.</p>':K.done||!K.daysTotal?"":`<p class="note" id="loadnote">${n("common.loadingDays",{a:K.daysLoaded,b:K.daysTotal})}</p>`}let fn=e=>e.src==="w3c",ll=(e,a)=>fn(e)?Gn(a.w3c):e.status==="validated"?`<span class="dm-slot" data-s="${a.slot}"></span>`:"";function bn(e){if(e.players.length!==4)return null;let a=fn(e)?null:rl(e);if(!a&&!fn(e))return null;let t=e.players.map(s=>{if(fn(e))return s.w3c?s.w3c[0]:null;let r=a.find(o=>ue(o.tag,s.tag));return r?r.mmr:null});return t.every(Number.isFinite)?Math.round(t.reduce((s,r)=>s+r,0)/t.length):null}let os=e=>n(e?"lo.pick":"lo.random"),is=(e,a)=>`${x(e)} (${os(a)})`;function dl(e,a=24){if(!e.race)return"";let t=(s,r,o=i=>{})=>r.filter(Boolean).length?`<span class="lg" title="${d(s)}">${r.map((i,l)=>i?q(i,a,o(i,l)):"").join("")}</span>`:"";return`<span class="lo">${t(n("match.bonus"),e.bonus,is)}${t(n("match.aura"),[e.aura])}${t(n("match.ult"),[e.ult])}</span>`}function ls(e,a={}){let t=a.hi,s=e.players.map(o=>`
    <div class="mpl${o.slot===e.winner?" win":""}${t&&ue(o.tag,t)?" me":""}">
      ${ss(o.place)}
      ${o.race?q(o.race,32):""}
      <div class="t"><b>${Y(o.tag,o.cc)}</b><span>${o.race?d(x(o.race)):o.result==="WIN"?n("match.win"):o.result==="LOSS"?n("match.loss"):"—"}</span></div>
      ${ll(e,o)}
      ${a.loadout!==!1&&e.hasStats?dl(o,22)+Br(o):""}
    </div>`).join(""),r=bn(e);return`<a class="panel match" href="${O("match",e.id)}" data-mid="${d(e.id)}">
    <div class="mh"><b>${d(Hn(e))}</b>
      <span class="meta"><span>${Mn(e.start)}</span><span class="dur"><span class="num">${Ae(e.dur,e.durApprox)}</span>${e.dur?`<i class="durbar"><i style="width:${Math.min(100,e.dur/36e5*100)}%"></i></i>`:""}</span>
      ${r?`<span title="${d(n("matches.lobbyHint"))}">MMR <span class="num">${r}</span></span>`:""}<span>v${d(e.ver)}</span>${e.hasStats?"":`<span>${n("matches.noStats")}</span>`}</span>
      ${rt(e.status)}</div>
    <div class="mp">${s}</div></a>`}function ds(e){return`<span class="who"><b>${Y(e.tag)}</b>${nn(e.tag)}<span class="tag">${dn(e.tag)}</span>${e.prov?` <span class="pill wait">${n("ladder.prov")}</span>`:""}${de()&&ue(de(),e.tag)?` <span class="pill ok">${n("cab.you")}</span>`:""}</span>`}function kr(e,a){return e.map(t=>`<tr data-go="${O("player",t.tag)}" tabindex="0"${de()&&ue(de(),t.tag)?' class="mine"':""}>
    <td class="rank r${t.rank}">${t.rank}</td>
    <td>${ds(t)}</td>
    ${a?`<td class="c-fav">${gs(t.tag,1)}</td>`:`<td class="hide-sm muted">${d(n("regions."+Ma(t.region)))}</td><td class="hide-sm">${gs(t.tag)}</td>`}
    <td class="n mmr">${t.mmr}</td>
    <td class="n hide-sm c-g">${t.games}</td>
    <td class="n wl"><span class="w">${t.wins}</span><span class="sep">–</span><span class="l">${t.losses}</span></td>
    <td class="n"><span class="wr"><span class="num">${Q(t.wr)}</span><span class="wrbar hide-sm"><i style="width:${Math.min(100,t.wr||0)}%"></i></span></span></td>
  </tr>`).join("")}function Rr(e){return`<thead><tr><th>${n("ladder.rank")}</th><th>${n("ladder.player")}</th>${e?`<th title="${d(n("ladder.favOneHint"))}">${n("ladder.favOne")}</th>`:`<th class="hide-sm">${n("ladder.region")}</th><th class="hide-sm">${n("ladder.fav")}</th>`}<th class="n">${n("ladder.mmr")}</th>
    <th class="n hide-sm c-g">${n("ladder.games")}</th><th class="n" title="${d(n("ladder.wlHint"))}">${n("ladder.wl")}</th><th class="n">${n("ladder.wr")}</th></tr></thead>`}function Sr(e,a,t,s){return e.length?`<div class="bars">${e.map(([r,o])=>`
    <${s?`a href="${O("race",r)}"`:"div"} class="bar">${q(r,24)}<div class="name"><span>${d(x(r))}</span><span class="track"><i style="width:${Math.max(3,o/a*100)}%"></i></span></div><span class="v">${t?t(o):o}</span></${s?"a":"div"}>`).join("")}</div>`:'<div class="empty">—</div>'}function yr(e,a,t){return t?`<span class="wrci" title="${d(n("stats.ciHint",{a:Math.round(a[0]),b:Math.round(a[1])}))}"><span class="num">${Q(e)}</span>
    <span class="ci"><i class="rng" style="left:${a[0]}%;width:${Math.max(1,a[1]-a[0])}%"></i><i class="pt" style="left:${e}%"></i><i class="half"></i></span></span>`:'<span class="muted">—</span>'}function wr(e){let a=e.reduce((t,s)=>t+s,0);return a?`<span class="pbar" title="${e.map((t,s)=>`${s+1}: ${t}`).join(" · ")}">${e.map((t,s)=>t?`<i class="q${s+1}" style="width:${t/a*100}%"></i>`:"").join("")}</span>`:'<span class="muted">—</span>'}function Ar(e){return e.length?`<span class="form">${e.map(({m:a,p:t})=>`<a href="${O("match",a.id)}" class="${t.result==="WIN"?"w":"l"}" title="${d(Hn(a))} · ${t.place?n("match.place")+" "+t.place:""}">${t.result==="WIN"?n("cab.W"):n("cab.L")}</a>`).join("")}</span>`:""}function cl(e,a){if(!e.length)return'<div class="empty">—</div>';let t=720,s=220,r=34,o=10,i=14,l=34,c=Math.max(1,...e.flatMap(f=>[f[1],f[2]])),u=Math.max(1,Math.ceil(c/4)),g=u*Math.ceil(c/u),m=(t-r-o)/e.length,h=f=>i+(s-i-l)*(1-f/g),k=e.length>16?Math.ceil(e.length/12):1,y="";for(let f=0;f<=g;f+=u)y+=`<line x1="${r}" x2="${t-o}" y1="${h(f)}" y2="${h(f)}" stroke="var(--line)" stroke-width="1"/><text x="${r-6}" y="${h(f)+4}" text-anchor="end" font-size="11" fill="var(--muted)" font-family="var(--f-data)">${f}</text>`;let w=e.map(([f,v,R],$)=>{let L=r+$*m+m*.12,U=m*.38,A=(b,M,P)=>`<rect x="${L+M}" y="${h(b)}" width="${U}" height="${Math.max(0,h(0)-h(b))}" rx="2" fill="${P}" opacity="${b?.9:0}"/>`;return`<g><title>${d(f)}: ${n("pool.ladder")} ${v} · ${n("pool.w3c")} ${R}</title>${A(v,0,"var(--ember)")}${A(R,U,"var(--gold)")}
      ${$%k===0?`<text x="${L+U}" y="${s-l+16}" text-anchor="middle" font-size="11" fill="var(--muted)" font-family="var(--f-data)">${d(f)}</text>`:""}</g>`}).join("");return`<div class="chart"><svg viewBox="0 0 ${t} ${s}" width="100%" role="img" aria-label="${d(a)}" style="min-width:${Math.min(480,e.length*22)}px">${y}${w}</svg></div>`}function ot(e,a){if(!e.length)return'<div class="empty">—</div>';let t=720,s=220,r=34,o=10,i=14,l=34,c=Math.max(1,...e.map(f=>f[1])),u=Math.max(1,Math.ceil(c/4)),g=u*Math.ceil(c/u),m=(t-r-o)/e.length,h=f=>i+(s-i-l)*(1-f/g),k=e.length>16?Math.ceil(e.length/12):1,y="";for(let f=0;f<=g;f+=u)y+=`<line x1="${r}" x2="${t-o}" y1="${h(f)}" y2="${h(f)}" stroke="var(--line)" stroke-width="1"/><text x="${r-6}" y="${h(f)+4}" text-anchor="end" font-size="11" fill="var(--muted)" font-family="var(--f-data)">${f}</text>`;let w=e.map(([f,v],R)=>{let $=r+R*m+m*.16,L=m*.68;return`<g><title>${d(f)}: ${v}</title><rect x="${$}" y="${h(v)}" width="${L}" height="${Math.max(0,h(0)-h(v))}" rx="2" fill="var(--ember)" opacity="${v?.9:0}"/>
      ${R%k===0?`<text x="${$+L/2}" y="${s-l+16}" text-anchor="middle" font-size="11" fill="var(--muted)" font-family="var(--f-data)">${d(f)}</text>`:""}</g>`}).join("");return`<div class="chart"><svg viewBox="0 0 ${t} ${s}" width="100%" role="img" aria-label="${d(a)}" style="min-width:${Math.min(480,e.length*22)}px">${y}${w}</svg></div>`}let ae={user:null,available:!1,checked:!1};async function ul(){try{let e=await pe("/auth/me",{credentials:"same-origin",headers:{Accept:"application/json"},cache:"no-store"});if(e.status===200){let a=await e.json();a&&a.battletag&&(ae.user=a,ae.available=!0)}else e.status===401&&(ae.available=!0)}catch{}ae.checked=!0}let de=()=>ae.user?ae.user.battletag:null,na=new Map,it=!1;async function pl(){try{let e=await pe("/chat/users",{headers:{Accept:"application/json"}});if(!e.ok)return;((await e.json()).users||[]).forEach(a=>na.set(a.bt.toLowerCase(),a)),it=!0}catch{}}let aa=e=>na.has(String(e||"").toLowerCase()),$r=e=>{let a=na.get(String(e||"").toLowerCase());return a&&a.since?Se(new Date(a.since).toISOString(),!1):""},cs='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1 2.5 3v4.2c0 3.4 2.3 6.4 5.5 7.6 3.2-1.2 5.5-4.2 5.5-7.6V3z" fill="currentColor"/><path d="m5.3 8.1 1.9 1.9 3.6-3.8" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',us='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 3.2 3.6v3.6c0 3 2 5.6 4.8 6.7 2.8-1.1 4.8-3.7 4.8-6.7V3.6z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2 1.6"/></svg>';function nn(e){return it?aa(e)?`<span class="vb ok" title="${d(n("reg.yes"))}" aria-label="${d(n("reg.yes"))}">${cs}</span>`:`<span class="vb no" title="${d(n("reg.no"))}" aria-label="${d(n("reg.no"))}">${us}</span>`:""}let Ha=F.get("vfilt")||"",ps=e=>!Ha||(Ha==="ok"?aa(e):!aa(e));function Mr(e){if(!it)return"";let a=e.length,t=e.filter(s=>aa(s.tag)).length;return`<div class="vbar"><span class="vleg"><span class="vb ok">${cs}</span>${n("reg.legOk")}<span class="vb no">${us}</span>${n("reg.legNo")}</span>
    <span class="vcount muted">${n("reg.count",{a:t,b:a})}</span>
    <span class="seg" role="group" aria-label="${d(n("reg.filter"))}">${[["",n("reg.fAll")],["ok",n("reg.fOk")],["no",n("reg.fNo")]].map(([s,r])=>`<button type="button" class="chipbtn" data-vf="${s}" aria-pressed="${Ha===s}">${r}</button>`).join("")}</span>
    </div>`}function Ur(e,a){e.querySelectorAll("[data-vf]").forEach(t=>t.onclick=()=>{Ha=t.dataset.vf,F.set("vfilt",Ha),a()})}function Lr(){return"/auth/login?return="+encodeURIComponent(location.pathname+"?game="+Jt)}function vn(e){return ae.available?`<a class="btn bnet${e?" big":""}" href="${Lr()}">${n("cab.bnet")}</a>`:""}function lt(e){if(!Number.isFinite(e))return"—";let a=new Intl.NumberFormat($e(),{maximumFractionDigits:3}).format(Math.abs(e));return e>0?"+"+a:e<0?"−"+a:"±0"}function ms(e){if(!Number.isFinite(e))return"—";let a=Math.round(Math.abs(e));return e>0?"+"+a:e<0?"−"+a:"±0"}function Gn(e){if(!e)return"";let a=e[1],t=s=>new Intl.NumberFormat($e(),{maximumFractionDigits:3}).format(s);return`<span class="dm ${a>0?"up":a<0?"down":""}" title="MMR ${t(e[0])} → ${t(e[0]+a)} (${lt(a)})">${ms(a)}</span>`}function Hr(e){return e?`<span class="w3cmmr" title="${d(n("match.w3cMmr"))}: ${e[0]} → ${e[0]+e[1]}"><span class="num muted small">W3C ${e[0]}</span>${Gn(e)}</span>`:""}let dt=null;function ml(e){let a=[...(e||document).querySelectorAll("[data-mid]:not([data-hyd])")];if(!a.length)return;let t=s=>{s.setAttribute("data-hyd","1"),ts(s.dataset.mid).then(r=>{!r||!s.isConnected||s.querySelectorAll("[data-s]").forEach(o=>o.outerHTML=Gn(r[o.dataset.s]))})};if(!("IntersectionObserver"in window))return a.forEach(t);dt||(dt=new IntersectionObserver(s=>s.forEach(r=>{r.isIntersecting&&(dt.unobserve(r.target),t(r.target))}),{rootMargin:"300px"})),a.forEach(s=>dt.observe(s))}function gl(e){if(e.length<2)return`<div class="empty">${n("player.needGames")}</div>`;let a=[e[0].before,...e.map($=>$.after)],t=720,s=220,r=44,o=14,i=14,l=26,c=Math.min(...a),u=Math.max(...a),g=Math.max(8,(u-c)*.12);c-=g,u+=g;let m=Math.max(5,Math.ceil((u-c)/4/5)*5);c=Math.floor(c/m)*m,u=Math.ceil(u/m)*m;let h=$=>r+$/(a.length-1)*(t-r-o),k=$=>i+(s-i-l)*(1-($-c)/(u-c)),y="";for(let $=c;$<=u+.01;$+=m)y+=`<line x1="${r}" x2="${t-o}" y1="${k($)}" y2="${k($)}" stroke="var(--line)"/><text x="${r-6}" y="${k($)+4}" text-anchor="end" font-size="11" fill="var(--muted)" font-family="var(--f-data)">${$}</text>`;let w=a.map(($,L)=>`${L?"L":"M"}${h(L).toFixed(1)},${k($).toFixed(1)}`).join(""),f=`${w}L${h(a.length-1).toFixed(1)},${k(c)}L${h(0)},${k(c)}Z`,v=e.map(($,L)=>`<a href="${O("match",$.m.id)}"><circle cx="${h(L+1)}" cy="${k($.after)}" r="${e.length>40?3:4.5}" fill="${$.win?"var(--good)":"var(--bad)"}" stroke="var(--surface)" stroke-width="1.5"><title>${d(Hn($.m))} · ${Se($.m.start)} · ${Math.round($.before)} → ${Math.round($.after)} (${lt($.change)})</title></circle></a>`).join(""),R=e[e.length-1];return`<div class="chart"><svg viewBox="0 0 ${t} ${s}" width="100%" role="img" aria-label="${d(n("player.mmrChart"))}">${y}
    <path d="${f}" fill="var(--ember)" opacity=".12"/><path d="${w}" fill="none" stroke="var(--ember)" stroke-width="2.2" stroke-linejoin="round"/>${v}
    <text x="${h(a.length-1)-6}" y="${k(R.after)-10}" text-anchor="end" font-size="12" font-weight="700" fill="var(--fg)" font-family="var(--f-data)">${Math.round(R.after)}</text></svg></div>`}function Pr(e,a){if(!e||!/^[A-Z]{2}$/.test(e))return'<span class="cflag none" aria-hidden="true"></span>';let t=e;try{t=new Intl.DisplayNames([C],{type:"region"}).of(e)}catch{}let s=d(n("ladder.country",{c:t}));return`<img class="cflag${a?" big":""}" src="/assets/flags-v1/${e.toLowerCase()}.svg" width="${a?30:20}" height="${a?22:15}" alt="${s}" title="${s}" loading="lazy">`}let kn=null;function ct(e){kn=new Map,e.forEach(a=>{a.hasStats&&a.players.forEach(t=>{if(!t.race)return;let s=t.tag.toLowerCase(),r=kn.get(s)||{},o=r[t.race]||(r[t.race]={n:0,w:0});o.n++,t.place===1&&o.w++,kn.set(s,r)})})}function gs(e,a=3){if(!kn)return'<span class="muted small">…</span>';let t=kn.get(String(e).toLowerCase());return t?`<span class="fav">${Object.entries(t).sort((s,r)=>r[1].n-s[1].n||r[1].w-s[1].w).slice(0,a).map(([s,r])=>`<span class="fv" title="${d(x(s))}: ${d(n("ladder.favTip",{n:r.n,w:r.w}))}">${q(s,24)}<b class="num">${r.n}</b></span>`).join("")}</span>`:'<span class="muted small">—</span>'}function Br(e){if(!e.race)return"";let a=[];return e.bonus.length&&a.push(`<span><i>${n("lo.bonus")}:</i> ${e.bonus.map((t,s)=>t?`${d(x(t))} (${os(s)})`:"").filter(Boolean).join(", ")}</span>`),e.aura&&a.push(`<span><i>${n("lo.aura")}:</i> ${d(x(e.aura))}</span>`),a.push(`<span><i>${n("lo.ult")}:</i> ${e.ult?d(x(e.ult)):n("lo.noUlt")}</span>`),e.rerolls&&a.push(`<span><i>${n("lo.reroll")}:</i> ${d(x(e.initRace))} → ${d(x(e.race))}</span>`),`<div class="lotext">${a.join("")}</div>`}let Pa={base:"/replays/",files:null};async function Tr(){try{let e=await pe(Pa.base,{headers:{Accept:"application/json"},cache:"no-cache"});if(!e.ok)return;let a=await e.json(),t=new Map;(Array.isArray(a)?a:[]).forEach(s=>{if(!s||s.type!=="file"||!/\.w3g$/i.test(s.name))return;let r=Pa.base+encodeURIComponent(s.name),o={url:r,size:s.size||0},i=s.name.match(/[0-9a-f]{32}/i);i&&t.set("i:"+i[0].toLowerCase(),o);let l=s.name.replace(/\.w3g$/i,"").match(/(\d+)(?!.*\d)/);l&&t.set("n:"+ +l[1],o)}),Pa.files=t}catch{}}function hl(e){if(e.replay&&mn(e.replay))return{url:mn(e.replay)};let a=Pa.files;return a&&(a.get("i:"+String(e.id).toLowerCase())||!Qn[e.src]&&a.get("n:"+ +e.num))||null}let Cr='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v9m0 0-3.5-3.5M10 12l3.5-3.5M4 14.5V16h12v-1.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',Er=e=>e>=1048576?(e/1048576).toFixed(1).replace(".",C==="ru"?",":".")+" "+n("replay.mb"):Math.max(1,Math.round(e/1024))+" "+n("replay.kb");function hs(e,a){if(!Pa.files&&!e.replay)return"";let t=hl(e);if(!t)return`<span class="rpbtn off${a?" big":""}" title="${d(n("replay.none"))}">${Cr}${a?`<span>${n("replay.none")}</span>`:""}</span>`;let s=`w3battle-${Qn[e.src]?e.src+"-":""}${e.num}.w3g`,r=(Qn[e.src]?`${n("replay.dl")} · ${Hn(e)}`:n("replay.get",{n:e.num}))+(t.size?` · ${Er(t.size)}`:""),o=`href="${d(t.url)}" download="${d(s)}"`;return`<a class="rpbtn${a?" big":""}" ${o} title="${d(r)}" aria-label="${d(r)}">${Cr}${a?`<span>${n("replay.dl")}${t.size?` <small>${Er(t.size)}</small>`:""}</span>`:""}</a>`}let N={last:0,msgs:[],me:null,online:null,avail:null,timer:null,busy:!1,polling:!1,presenceAt:0,features:{},styles:{},roles:{},attach:null};function fs(){return`<section class="chat"><div class="sec-h"><h2>${n("chat.title")}</h2><span class="muted small" id="chon"></span></div>
    <div class="chwrap">
      <div class="panel chatbox">
        <div class="chlist" id="chlist" aria-live="polite">${_()}</div>
        <form class="chform" id="chform" autocomplete="off"></form>
      </div>
      <aside class="panel chside" id="chusers" aria-label="${d(n("chat.here"))}"></aside>
    </div></section>`}function fl(e){let a=Me&&Me.find(r=>ue(r.tag,e.bt)),t=new Date(e.at),s=r=>String(r).padStart(2,"0");return`<div class="cm${de()&&ue(de(),e.bt)?" mine":""}" data-id="${e.id}">
    <span class="ct num" title="${d(Se(t.toISOString()))}">${s(t.getHours())}:${s(t.getMinutes())}</span>
    <span class="cb"><a class="cn" href="${O("player",e.bt)}">${a&&a.rank<=3?rs(a.rank):""}${qr(e.bt)}</a>${jr(e.bt)}${a?`<span class="cr num">#${a.rank} · ${a.mmr}</span>`:""}
      ${N.me&&N.me.admin?`<button type="button" class="cdel" data-del="${e.id}" title="${d(n("chat.del"))}">✕</button><button type="button" class="cdel" data-mute="${d(e.bt)}" title="${d(n("chat.mute"))}">🔇</button><button type="button" class="cdel" data-fx="${d(e.bt)}" title="${d(n("chat.fx.edit"))}">✨</button>`:""}
      ${e.text?`<span class="cx${Sl(e.text)?" cx-emoji":""}">${d(e.text)}</span>`:""}${Ll(e)}</span></div>`}function bl(e){let a=p("#chlist");if(!a)return;let t=a.scrollHeight-a.scrollTop-a.clientHeight<40;a.innerHTML=N.msgs.length?N.msgs.map(fl).join(""):`<div class="empty">${n("chat.empty")}</div>`,(e||t)&&(a.scrollTop=a.scrollHeight),a.querySelectorAll("[data-del]").forEach(r=>r.onclick=()=>Gr("/chat/delete",{id:+r.dataset.del})),a.querySelectorAll("[data-mute]").forEach(r=>r.onclick=()=>Gr("/chat/mute",{battletag:r.dataset.mute,minutes:60})),a.querySelectorAll("[data-fx]").forEach(r=>r.onclick=()=>ks(r.dataset.fx,r));let s=N.online;s&&(p("#chon").textContent=n("chat.online",{u:s.users.length,g:s.guests}),Hl(s))}function bs(){let e=p("#chform");if(e){if(N.avail===!1){e.innerHTML=`<p class="note">${n("chat.noService")}</p>`;return}if(!ae.user){e.innerHTML=`<span class="muted small">${n("chat.loginToWrite")}</span>${vn(!1)}`;return}e.innerHTML=`<label class="sr" for="chin">${n("chat.ph")}</label><div class="chattach" id="chattach" hidden></div><span class="chtools" id="chtools"></span><span class="chemo" id="chemo"><button type="button" class="chemobtn" id="chemobtn" aria-haspopup="dialog" aria-controls="chemopop" title="${d(n("chat.emoji.title"))}" aria-label="${d(n("chat.emoji.title"))}">😊</button></span><input id="chin" type="text" maxlength="300" placeholder="${n("chat.ph")}" autocomplete="off"><button class="btn primary" type="submit">${n("chat.send")}</button><span class="cherr small" id="cherr" role="status"></span>`,wl(p("#chin")),$l(p("#chin")),Tl(e,p("#chin")),gt(),e.onsubmit=async a=>{a.preventDefault(),await Vr(null)}}}function Dr(e){let a="chat.err."+(e||"other"),t=n(a);return t===a?n("chat.err.other"):t}async function Vr(e){let a=p("#chin"),t=p("#cherr"),s=a?a.value.trim():"";if(N.busy||!e&&!s&&!N.attach)return;N.busy=!0,t&&(t.textContent="");try{!e&&N.attach&&(e={image:await Bl()});let o=await pe("/chat/send",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(e?{text:s,media:e}:{text:s})}),i=await o.json().catch(()=>({}));o.ok?(a&&(a.value=""),e&&e.image&&N.attach&&(URL.revokeObjectURL(N.attach.url),N.attach=null,gt()),await Ba(!0)):t&&(t.textContent=Dr(i.error))}catch(o){t&&(t.textContent=Dr(o&&o.code))}N.busy=!1;let r=p("#chin");r&&r.focus()}async function Gr(e,a){await pe(e,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)}).catch(()=>null),N.last=0,N.msgs=[],Ba(!0)}async function Ba(e){if(!N.polling){N.polling=!0;try{Date.now()-N.presenceAt>=6e4&&(N.presenceAt=Date.now(),pe("/chat/presence",{method:"POST",credentials:"same-origin",signal:AbortSignal.timeout(5e3)}).catch(()=>{}));let a=await pe("/chat/messages",{credentials:"same-origin",headers:{Accept:"application/json"},cache:"no-store"});if(a.status===404){N.avail=!1,bs();let o=p("#chlist");o&&(o.innerHTML=`<div class="empty">${n("chat.noService")}</div>`);return}if(!a.ok)throw new Error("chat_unavailable");let t=await a.json();if(!Array.isArray(t.messages))throw new Error("invalid_chat_response");let s=JSON.stringify(t.features||{}),r=s!==JSON.stringify(N.features||{});N.features=t.features||{},N.styles=t.styles||{},N.roles=t.roles||{},(N.avail!==!0||r)&&(N.avail=!0,bs()),N.msgs=t.messages,N.last=N.msgs.at(-1)?.id||0,N.me=t.me,N.online=t.online,bl(e===!0)}catch{}finally{N.polling=!1}}}function vl(){clearInterval(N.timer),N.last=0,N.msgs=[],bs(),Ba(!0),N.timer=setInterval(()=>{if(X.current!=="home"){clearInterval(N.timer);return}document.hidden||Ba()},4e3)}let ut=[["smileys","😀",["😀 grin smile|улыбка радость","😃 smiley happy|улыбка счастье","😄 smile laugh|смех улыбка","😁 beaming grin|ухмылка зубы","😆 laughing xd|ржу смех","😅 sweat smile|пот неловко","🤣 rofl rolling|ору катаюсь","😂 joy tears lol|слёзы смех лол","🙂 slight smile|улыбка","🙃 upside down|перевёрнутый","😉 wink|подмигивание","😊 blush|румянец мило","😇 innocent angel|ангел","🥰 hearts love|влюблён","😍 heart eyes|сердечки глаза","🤩 star struck|звёзды восторг","😘 kiss|поцелуй","😋 yum tasty|вкусно","😛 tongue|язык","😜 wink tongue|дразнит","🤪 zany crazy|безумный","😝 squint tongue|кривляется","🤑 money|деньги","🤗 hug|обнимашки","🤭 oops hand|ой","🤫 shush quiet|тихо","🤔 thinking hmm|думаю хм","🤐 zipper mouth|молчу","🤨 raised eyebrow|бровь подозрение","😐 neutral|нейтрально","😑 expressionless|без эмоций","😶 no mouth|нет слов","😏 smirk|ухмылка","😒 unamused|недоволен","🙄 eye roll|закатил глаза","😬 grimace|гримаса","😌 relieved|облегчение","😔 pensive|задумчив грусть","😪 sleepy|сонный","😴 sleeping zzz|сплю","😷 mask sick|маска болею","🤒 fever|температура","🤢 nauseated|тошнит","🤮 vomit|блюю","🥵 hot|жарко","🥶 cold freeze|холодно мороз","😵 dizzy|голова кругом","🤯 mind blown|взрыв мозга","🤠 cowboy|ковбой","🥳 party|праздник вечеринка","😎 cool sunglasses|круто очки","🤓 nerd|ботан","🧐 monocle|монокль","😕 confused|растерян","😟 worried|переживаю","🙁 frown|грустно","😮 open mouth wow|ого","😯 hushed|удивлён","😲 astonished|изумлён","😳 flushed|покраснел","🥺 pleading|умоляю","😦 frowning|хмурый","😧 anguished|страдание","😨 fearful|страшно","😰 anxious sweat|тревога","😥 sad relieved|фух","😢 cry|плачу","😭 sob|рыдаю","😱 scream|крик ужас","😖 confounded|мучение","😣 persevere|терплю","😞 disappointed|разочарован","😓 downcast sweat|устал","😩 weary|изнемог","😫 tired|устал","🥱 yawn|зеваю","😤 triumph huff|пыхтит","😡 rage|ярость","😠 angry|злой","🤬 cursing|мат ругань","😈 devil smile|чертёнок","👿 imp|бес","💀 skull dead|череп умер","☠️ skull crossbones|смерть","💩 poop|какашка","🤡 clown|клоун","👹 ogre|огр","👺 goblin|гоблин","👻 ghost|призрак","👽 alien|пришелец","👾 invader game|пиксель","🤖 robot bot|робот бот"]],["people","👍",["👍 thumbs up like|лайк класс","👎 thumbs down dislike|дизлайк","👌 ok|окей","🤌 pinched|итальянец","✌️ victory peace|мир победа","🤞 fingers crossed|удачи","🤟 love you|люблю","🤘 rock|рок","🤙 call me|позвони","👈 left|налево","👉 right|направо","👆 up|вверх","👇 down|вниз","☝️ point up|внимание","✋ hand stop|стоп","👋 wave hi bye|привет пока","🖐️ hand five|пять","🖖 vulcan|вулкан","👏 clap|аплодисменты","🙌 raise hands|ура","👐 open hands|руки","🤲 palms|ладони","🤝 handshake gg|рукопожатие","🙏 pray thanks please|спасибо пожалуйста","✊ fist|кулак","👊 punch|удар","🤛 left fist|кулак","🤜 right fist|кулак","💪 muscle strong|сила мышцы","🦾 robot arm|протез","🖕 middle finger|фак","✍️ writing|пишу","👀 eyes look|глаза смотрю","👁️ eye|глаз","🧠 brain|мозг","👅 tongue|язык","👶 baby|малыш","🧒 child|ребёнок","👦 boy|мальчик","👧 girl|девочка","🧑 person|человек","👨 man|мужчина","👩 woman|женщина","🧓 old|пожилой","🙋 raise hand|я","🙅 no|нет","🙆 ok gesture|окей","🤷 shrug|пожимаю плечами","🤦 facepalm|рукалицо","🙇 bow|поклон","💁 tipping hand|инфа","🧙 mage wizard|маг волшебник","🧛 vampire|вампир","🧟 zombie undead|зомби нежить","🧝 elf|эльф","🧌 troll|тролль","🥷 ninja|ниндзя","🦸 hero|герой","🦹 villain|злодей","👑 crown king|корона король"]],["game","⚔️",["⚔️ swords fight|мечи бой","🗡️ dagger|кинжал","🛡️ shield|щит","🏹 bow arrow|лук стрела","🪓 axe|топор","🔨 hammer|молот","🪄 wand magic|палочка магия","🔮 crystal ball|шар","🏆 trophy win|кубок победа","🥇 gold first|золото первый","🥈 silver second|серебро","🥉 bronze third|бронза","🏅 medal|медаль","🎖️ military medal|орден","🎮 game controller|игра геймпад","🕹️ joystick|джойстик","🎲 dice random|кубик рандом","♟️ chess|шахматы","🎯 target|цель","🧩 puzzle|пазл","🔥 fire lit|огонь","💥 boom|взрыв","⚡ lightning|молния","❄️ snow frost|снег мороз","🌪️ tornado|торнадо","☄️ comet|комета","💣 bomb|бомба","🧨 dynamite|динамит","🏰 castle|замок","🗼 tower|башня","⛏️ pick|кирка","💰 gold money bag|золото мешок","💎 gem|кристалл","🪙 coin|монета","🧪 potion|зелье","📜 scroll|свиток","🗺️ map|карта","🧭 compass|компас","⏳ hourglass|песочные часы","⏰ alarm|будильник","🐉 dragon|дракон","🐲 dragon face|дракон","🦄 unicorn|единорог","🐺 wolf|волк","🦅 eagle|орёл","🕷️ spider|паук","🐍 snake|змея","🦂 scorpion|скорпион","🐗 boar|кабан","🦇 bat|летучая мышь","🐻 bear|медведь","🐸 frog|лягушка","🐱 cat|кот","🐶 dog|собака","🦊 fox|лиса","🐼 panda|панда","🐔 chicken|курица","🐧 penguin|пингвин","🐢 turtle slow|черепаха","🐌 snail|улитка"]],["food","🍕",["🍺 beer|пиво","🍻 cheers|за победу","🍷 wine|вино","🥂 toast|бокалы","☕ coffee|кофе","🍵 tea|чай","🧃 juice|сок","🥤 drink|напиток","🍕 pizza|пицца","🍔 burger|бургер","🍟 fries|картошка","🌭 hotdog|хотдог","🌮 taco|тако","🍣 sushi|суши","🍜 ramen|лапша","🍝 pasta|паста","🍩 donut|пончик","🍪 cookie|печенье","🎂 cake birthday|торт","🍰 cake|пирожное","🍫 chocolate|шоколад","🍿 popcorn|попкорн","🍎 apple|яблоко","🍌 banana|банан","🍉 watermelon|арбуз","🍓 strawberry|клубника","🥩 meat|мясо","🍗 drumstick|ножка","🧀 cheese|сыр","🥚 egg|яйцо","🥕 carrot|морковь","🌶️ pepper hot|перец"]],["symbols","❤️",["❤️ red heart love|сердце любовь","🧡 orange heart|оранжевое сердце","💛 yellow heart|жёлтое сердце","💚 green heart|зелёное сердце","💙 blue heart|синее сердце","💜 purple heart|фиолетовое сердце","🖤 black heart|чёрное сердце","🤍 white heart|белое сердце","💔 broken heart|разбитое сердце","💕 two hearts|сердечки","💯 hundred|сто","💢 anger|злость","💤 zzz sleep|сон","💨 dash fast|быстро","💫 dizzy star|звёздочка","💬 speech|сообщение","✅ check yes|да галочка","❌ cross no|нет крестик","❓ question|вопрос","❗ exclamation|восклицание","‼️ double exclamation|внимание","⚠️ warning|внимание","🚫 forbidden|запрещено","⛔ no entry|нельзя","⭐ star|звезда","🌟 glowing star|сияет","✨ sparkles|блёстки","🎉 tada party|ура праздник","🎊 confetti|конфетти","🎁 gift|подарок","🔔 bell|колокол","📢 loudspeaker|объявление","🆗 ok button|ок","🆕 new|новое","🔝 top|топ","🆘 sos|помогите","➕ plus|плюс","➖ minus|минус","♻️ recycle|снова","🔁 repeat|повтор","🇷🇺 russia|россия","🇺🇦 ukraine|украина","🇧🇾 belarus|беларусь","🇰🇿 kazakhstan|казахстан","🇩🇪 germany|германия","🇫🇷 france|франция","🇺🇸 usa|сша","🇧🇷 brazil|бразилия","🇵🇱 poland|польша","🇹🇷 turkey|турция","🇨🇳 china|китай","🇰🇷 korea|корея"]]].map(([e,a,t])=>({id:e,icon:a,items:t.map(s=>{let r=s.indexOf(" "),[o,i]=s.slice(r+1).split("|");return{e:s.slice(0,r),en:o.split(" "),ru:i.split(" ")}})})),pt=ut.flatMap(e=>e.items),xr="chatEmojiRecent";function vs(){try{let e=JSON.parse(F.get(xr)||"[]");return Array.isArray(e)?e.filter(a=>typeof a=="string"&&a.length<=16).slice(0,24):[]}catch{return[]}}function Wr(e){F.set(xr,JSON.stringify([e,...vs().filter(a=>a!==e)].slice(0,24)))}function kl(e){return(C==="ru"?e.ru:e.en)[0]}function Or(e,a){return e.en.some(t=>t.startsWith(a))||e.ru.some(t=>t.startsWith(a))}let Rl=/^(?:\p{Extended_Pictographic}|\p{Regional_Indicator}|\uFE0F|\u200D|\p{Emoji_Modifier}|\s)+$/u;function Sl(e){return Rl.test(e)&&[...e.replace(/\s/g,"")].filter(a=>/\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(a)).length<=6}function Ir(e){return e.map(a=>`<button type="button" class="emo" data-emo="${d(a.e)}" title="${d(":"+kl(a)+":")}">${a.e}</button>`).join("")}function yl(e){if(e){let s=pt.filter(r=>Or(r,e));return s.length?`<div class="emogrid">${Ir(s)}</div>`:`<p class="muted small emonone">${n("chat.emoji.none")}</p>`}let a=vs().map(s=>pt.find(r=>r.e===s)||{e:s,en:[""],ru:[""]});return(a.length?[{id:"recent",items:a},...ut]:ut).map(s=>`<h4 class="emoh" id="emo-${s.id}">${n("chat.emoji.cat."+s.id)}</h4><div class="emogrid">${Ir(s.items)}</div>`).join("")}function wl(e){let a=p("#chemo"),t=p("#chemobtn");if(!a||!t||!e)return;let s=document.createElement("div");s.className="emopop",s.id="chemopop",s.hidden=!0,s.setAttribute("role","dialog"),s.setAttribute("aria-label",n("chat.emoji.title")),s.innerHTML=`<input type="search" class="emosearch" placeholder="${d(n("chat.emoji.search"))}" aria-label="${d(n("chat.emoji.search"))}">
    <div class="emotabs">${[{id:"recent",icon:"🕘"},...ut].map(u=>`<button type="button" class="emotab" data-tab="${u.id}" title="${d(n("chat.emoji.cat."+u.id))}">${u.icon}</button>`).join("")}</div>
    <div class="emobody"></div>`,a.appendChild(s);let r=s.querySelector(".emosearch"),o=s.querySelector(".emobody"),i=()=>{o.innerHTML=yl(r.value.trim().toLowerCase().replace(/^:/,"")),s.querySelector('[data-tab="recent"]').hidden=!vs().length},l=()=>{s.hidden=!0,t.setAttribute("aria-expanded","false"),document.removeEventListener("pointerdown",c,!0)},c=u=>a.contains(u.target)||l();t.setAttribute("aria-expanded","false"),t.onclick=()=>{if(!s.hidden)return l(),e.focus();r.value="",i(),s.hidden=!1,t.setAttribute("aria-expanded","true"),document.addEventListener("pointerdown",c,!0),r.focus()},r.oninput=i,s.onkeydown=u=>{u.key==="Escape"&&(u.preventDefault(),l(),e.focus())},s.querySelector(".emotabs").onclick=u=>{let g=u.target.closest("[data-tab]");if(!g)return;r.value&&(r.value="",i());let m=o.querySelector("#emo-"+g.dataset.tab);m&&(o.scrollTop=m.offsetTop)},o.onclick=u=>{let g=u.target.closest("[data-emo]");g&&(Al(e,g.dataset.emo),u.shiftKey||l())}}function Al(e,a){let t=+e.maxLength>0?+e.maxLength:300;if(e.value.length+a.length>t)return;let s=e.selectionStart??e.value.length,r=e.selectionEnd??s;e.setRangeText(a,s,r,"end"),e.focus(),Wr(a)}function $l(e){e.addEventListener("input",()=>{let a=e.selectionStart??e.value.length,s=e.value.slice(0,a).match(/(^|\s):([\p{L}\d_]{2,20}):$/u);if(!s)return;let r=s[2].toLowerCase(),o=pt.find(l=>l.en[0]===r||l.ru[0]===r)||pt.find(l=>Or(l,r));if(!o)return;let i=a-s[2].length-2;e.setRangeText(o.e,i,a,"end"),Wr(o.e)})}let Fr=["glow","neon","rainbow","fire","ice","gold","pulse","shadow"],mt={streamer:"🎥",caster:"🎙️",champion:"🏆",vip:"💎",veteran:"🛡️",mapmaker:"🗺️",tester:"🧪",helper:"🤝"},Ml=["#ff4d4d","#ff9f1a","#ffd84d","#5cff7a","#33ccff","#4d7bff","#b84dff","#ff4dd2","#ffffff"],Nr={owner:"owner",admin:"admin",moderator:"mod"};function Ul(e){let a=N.styles&&N.styles[e],t=N.roles&&N.roles[e];if((!a||!a.c&&!a.fx)&&Nr[t])return{cls:" nfx nfx-role nfx-"+Nr[t],css:""};if(!a)return{cls:"",css:""};let s=/^#[0-9a-f]{6}$/.test(a.c||"")?a.c:"",r=Fr.includes(a.fx)?a.fx:"";return{cls:" nfx"+(r?" nfx-"+r:""),css:s?` style="--nc:${s}"`:""}}function jr(e){let a=N.styles&&N.styles[e];if(!a)return"";let t=(a.tags||[]).filter(s=>mt[s]).map(s=>`<span class="ntag ntag-${s}" title="${d(n("chat.tag."+s))}">${mt[s]}<b>${d(n("chat.tag."+s))}</b></span>`);return a.label&&t.push(`<span class="ntag ntag-custom">${d(a.label)}</span>`),t.length?`<span class="ntags">${t.join("")}</span>`:""}function qr(e){let a=Ul(e);return a.cls?`<span class="${a.cls.trim()}"${a.css}>${Y(e)}</span>`:Y(e)}function Ll(e){let a=e.media;if(!a)return"";let t=Math.max(1,+a.w||1),s=Math.max(1,+a.h||1),r=`width="${t}" height="${s}" style="aspect-ratio:${t}/${s}"`;return a.t==="img"&&/^chat\/[0-9a-f]{32}\.(jpg|png|webp|gif)$/.test(a.k||"")?`<a class="cmedia" href="/chat/media/${a.k}" target="_blank" rel="noopener"><img src="/chat/media/${a.k}" alt="${d(n("chat.media.photo"))}" loading="lazy" decoding="async" ${r}></a>`:a.t==="gif"&&/^[A-Za-z0-9]{5,40}$/.test(a.id||"")?`<span class="cmedia cgif"><img src="https://i.giphy.com/media/${a.id}/giphy.webp" alt="GIF" loading="lazy" decoding="async" referrerpolicy="no-referrer" ${r}></span>`:""}function Hl(e){let a=p("#chusers");if(!a||!e)return;let t=N.roles||{};a.innerHTML=`<h3 class="chside-h">${n("chat.here")} <span class="num">${e.users.length}</span></h3>
    <ul class="chside-list">${e.users.map(s=>`<li><span class="dot-me on"></span><a class="chside-n${t[s]?" role-"+t[s]:""}" href="${O("player",s)}">${qr(s)}</a>${jr(s)}${N.me&&N.me.admin?`<button type="button" class="cfx" data-fx="${d(s)}" title="${d(n("chat.fx.edit"))}">✨</button>`:""}</li>`).join("")}</ul>
    ${e.guests?`<p class="muted small chside-g">+ ${n("chat.guests",{n:e.guests})}</p>`:""}`,a.querySelectorAll("[data-fx]").forEach(s=>s.onclick=()=>ks(s.dataset.fx,s))}async function ks(e,a){document.querySelector(".fxpop")?.remove();let t=N.styles&&N.styles[e],s=!1,r=!!(N.me&&["admin","owner"].includes(N.me.role));if(!t||r){let w=await pe("/chat/style?battletag="+encodeURIComponent(e),{credentials:"same-origin",headers:{Accept:"application/json"}}).catch(()=>null),f=w&&w.ok?await w.json():{};t=t||f.style||{},s=!!f.lobby_admin}let o=t.c||"",i=t.fx||"",l=new Set(t.tags||[]),c=t.label||"",u=document.createElement("div");u.className="fxpop",u.setAttribute("role","dialog"),u.setAttribute("aria-label",n("chat.fx.edit"));let g=()=>{u.innerHTML=`<div class="fxprev"><span class="nfx${i?" nfx-"+i:""}"${o?` style="--nc:${o}"`:""}>${d(e.split("#")[0])}</span></div>
      <div class="fxlbl">${n("chat.fx.color")}</div>
      <div class="fxcolors">${Ml.map(w=>`<button type="button" class="fxc${w===o?" on":""}" data-c="${w}" style="background:${w}" aria-label="${w}"></button>`).join("")}<label class="fxc fxcustom" title="${d(n("chat.fx.custom"))}"><input type="color" value="${o||"#ffffff"}" aria-label="${d(n("chat.fx.custom"))}"></label><button type="button" class="fxc fxnone${o?"":" on"}" data-c="" aria-label="${d(n("chat.fx.noColor"))}">∅</button></div>
      <div class="fxlbl">${n("chat.fx.effect")}</div>
      <div class="fxlist">${["",...Fr].map(w=>`<button type="button" class="fxe${w===i?" on":""}" data-e="${w}"><span class="nfx${w?" nfx-"+w:""}"${o?` style="--nc:${o}"`:""}>${d(n("chat.fx.e."+(w||"none")))}</span></button>`).join("")}</div>
      <div class="fxlbl">${n("chat.tag.title")}</div>
      <div class="fxtags">${Object.keys(mt).map(w=>`<button type="button" class="fxt${l.has(w)?" on":""}" data-t="${w}">${mt[w]} ${d(n("chat.tag."+w))}</button>`).join("")}</div>
      ${r?`<div class="fxtags"><button type="button" class="fxt${s?" on":""}" data-la title="${d(n("chat.tag.lobbyAdminHint"))}">🎮 ${d(n("chat.tag.lobbyAdmin"))}</button></div>`:""}
      <input class="fxlabel" maxlength="16" placeholder="${d(n("chat.tag.custom"))}" aria-label="${d(n("chat.tag.custom"))}" value="${d(c)}">
      <div class="fxact"><button type="button" class="btn ghost" data-act="cancel">${n("chat.fx.cancel")}</button><button type="button" class="btn primary" data-act="save">${n("chat.fx.save")}</button></div>
      <p class="cherr small" role="status"></p>`};g(),u.onclick=async w=>{let f=w.target.closest("[data-c]"),v=w.target.closest("[data-e]"),R=w.target.closest("[data-t]"),$=w.target.closest("[data-act]");if(w.target.closest("[data-la]")){let U=await pe("/chat/lobby-admin",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({battletag:e,enabled:!s})}).catch(()=>null);if(U&&U.ok)s=!s,g();else{let A=U?await U.json().catch(()=>({})):{};u.querySelector(".cherr").textContent=A.error==="user_not_found"?n("chat.fx.noAccount"):A.error==="forbidden"?n("chat.fx.forbidden"):n("chat.err.other")}}else if(R)l.has(R.dataset.t)?l.delete(R.dataset.t):l.add(R.dataset.t),g();else if(f)o=f.dataset.c,g();else if(v)i=v.dataset.e,g();else if($&&$.dataset.act==="cancel")u.remove();else if($){let U=await pe("/chat/style",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({battletag:e,color:o||null,effect:i||null,tags:[...l],label:c.trim()||null})}).catch(()=>null);if(U&&U.ok){let A={...o?{c:o}:{},...i?{fx:i}:{},...l.size?{tags:[...l]}:{},...c.trim()?{label:c.trim()}:{}};N.styles={...N.styles,[e]:A},u.remove(),typeof he=="function"&&X.current==="admin"&&he(n("chat.fx.saved")),Ba()}else{let A=U?await U.json().catch(()=>({})):{};u.querySelector(".cherr").textContent=A.error==="forbidden"?n("chat.fx.forbidden"):n("chat.err.other")}}},u.oninput=w=>{w.target.type==="color"?(o=w.target.value.toLowerCase(),g()):w.target.classList.contains("fxlabel")&&(c=w.target.value)},u.onkeydown=w=>w.key==="Escape"&&u.remove(),document.body.appendChild(u);let m=a.getBoundingClientRect(),h=u.offsetWidth,k=u.offsetHeight;u.style.left=Math.max(8,Math.min(window.innerWidth-h-8,m.right-h))+"px",u.style.top=Math.max(8,Math.min(window.innerHeight-k-8,m.bottom+6))+"px";let y=w=>{u.isConnected?u.contains(w.target)||w.target===a||(u.remove(),document.removeEventListener("pointerdown",y,!0)):document.removeEventListener("pointerdown",y,!0)};document.addEventListener("pointerdown",y,!0)}let Kr=4*1024*1024;async function Pl(e){if(!/^image\/(jpeg|png|webp|gif)$/.test(e.type))throw new Error("type");if(e.type==="image/gif"){if(e.size>Kr)throw new Error("size");return{blob:e,type:e.type}}let a=await createImageBitmap(e),t=Math.min(1,1600/Math.max(a.width,a.height)),s=Math.round(a.width*t),r=Math.round(a.height*t),o=document.createElement("canvas");o.width=s,o.height=r,o.getContext("2d").drawImage(a,0,0,s,r),a.close?.();for(let[i,l]of[["image/webp",.85],["image/jpeg",.85],["image/jpeg",.7]]){let c=await new Promise(u=>o.toBlob(u,i,l));if(c&&c.type===i&&c.size<=Kr)return{blob:c,type:i}}throw new Error("size")}function Rs(e){let a=p("#cherr");Pl(e).then(t=>{N.attach&&URL.revokeObjectURL(N.attach.url),N.attach={...t,url:URL.createObjectURL(t.blob)},gt()}).catch(t=>{a&&(a.textContent=n(t.message==="size"?"chat.media.tooBig":"chat.media.badType"))})}function gt(){let e=p("#chattach");if(!e)return;let a=N.attach;e.hidden=!a,e.innerHTML=a?`<img src="${a.url}" alt=""><span class="muted small">${n("chat.media.ready")}</span><button type="button" class="cdel" data-unattach aria-label="${d(n("chat.media.remove"))}">✕</button>`:"",a&&(e.querySelector("[data-unattach]").onclick=()=>{URL.revokeObjectURL(a.url),N.attach=null,gt()})}async function Bl(){let e=N.attach,a=await pe("/chat/upload",{method:"POST",credentials:"same-origin",headers:{"Content-Type":e.type},body:e.blob}),t=await a.json().catch(()=>({}));if(!a.ok)throw Object.assign(new Error("upload"),{code:t.error||"other"});return t.key}function Tl(e,a){let t=N.features||{},s=e.querySelector("#chtools");if(!s)return;s.innerHTML=`${t.images?`<label class="chtool" title="${d(n("chat.media.photo"))}"><input type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden id="chfile">📎</label>`:""}${t.gifs?'<span class="chgifw"><button type="button" class="chtool chgifbtn" id="chgifbtn" aria-haspopup="dialog" title="GIF">GIF</button></span>':""}`;let r=p("#chfile");if(r&&(r.onchange=()=>{r.files[0]&&Rs(r.files[0]),r.value=""}),t.images){a.onpaste=i=>{let l=[...i.clipboardData?.items||[]].find(c=>c.kind==="file"&&c.type.startsWith("image/"));l&&(i.preventDefault(),Rs(l.getAsFile()))};let o=e.closest(".chatbox");o&&(o.ondragover=i=>{[...i.dataTransfer.items].some(l=>l.kind==="file")&&(i.preventDefault(),o.classList.add("drop"))},o.ondragleave=i=>i.target===o&&o.classList.remove("drop"),o.ondrop=i=>{o.classList.remove("drop");let l=[...i.dataTransfer.files].find(c=>c.type.startsWith("image/"));l&&(i.preventDefault(),Rs(l))})}t.gifs&&Cl(p("#chgifbtn"))}function Cl(e){let a=e.parentElement,t=document.createElement("div");t.className="emopop gifpop",t.hidden=!0,t.setAttribute("role","dialog"),t.setAttribute("aria-label","GIF"),t.innerHTML=`<input type="search" class="emosearch" placeholder="${d(n("chat.gif.search"))}" aria-label="${d(n("chat.gif.search"))}"><div class="gifbody"></div><div class="gifby">Powered by GIPHY</div>`,a.appendChild(t);let s=t.querySelector(".emosearch"),r=t.querySelector(".gifbody"),o=0,i=0,l=async()=>{let g=++i;r.innerHTML=_();try{let h=await(await pe("/chat/gifs?lang="+C+"&q="+encodeURIComponent(s.value.trim()),{credentials:"same-origin",headers:{Accept:"application/json"}})).json();if(g!==i)return;r.innerHTML=h.gifs&&h.gifs.length?h.gifs.map(k=>`<button type="button" class="gifitem" data-gif="${d(k.id)}"><img src="https://i.giphy.com/media/${d(k.id)}/200w.webp" alt="GIF" loading="lazy" referrerpolicy="no-referrer" width="${k.width}" height="${k.height}"></button>`).join(""):`<p class="muted small emonone">${n("chat.emoji.none")}</p>`}catch{g===i&&(r.innerHTML=`<p class="muted small emonone">${n("chat.err.other")}</p>`)}},c=()=>{t.hidden=!0,document.removeEventListener("pointerdown",u,!0)},u=g=>a.contains(g.target)||c();e.onclick=()=>{if(!t.hidden)return c();t.hidden=!1,document.addEventListener("pointerdown",u,!0),s.focus(),r.childElementCount||l()},s.oninput=()=>{clearTimeout(o),o=setTimeout(l,350)},t.onkeydown=g=>g.key==="Escape"&&c(),r.onclick=async g=>{let m=g.target.closest("[data-gif]");!m||N.busy||(c(),await Vr({gif:m.dataset.gif}))}}let fe={};fe.home=async function(e=!1){let a=Ue.cur;e?(E.querySelectorAll("[data-pool]").forEach(t=>{let s=t.dataset.pool===Ue.cur;t.setAttribute("aria-checked",s),t.setAttribute("aria-pressed",s)}),se.on&&Vo(!0)):(E.innerHTML=se.on?Id():`
  <section class="hero"><div class="wrap">
    <div class="eyebrow">${n("hero.eyebrow")}</div>
    <h1>${n("hero.title")}</h1>
    <p class="lead">${n("hero.lead")}</p>
    <div class="cta"><a class="btn primary" href="/guide">${n("hero.play")}</a><a class="btn ghost" href="/ladder">${n("hero.ladder")}</a></div>
    <div class="facts" id="facts">
      <div><b>—</b><span>${n("hero.f.players")}</span></div>
      <div><b>—</b><span>${n("hero.f.today")}</span></div><div><b>—</b><span>${n("hero.f.avg")}</span></div>
    </div>
    <p class="credit">${n("credits",{v:"1.59a"})}</p>
  </div></section>
  <div class="wrap"><main class="page">
    ${ea()}
    <div id="h-me"></div>
    <div class="grid2">
      <section><div class="sec-h"><h2>${n("home.top")}</h2><a href="/ladder">${n("home.all")} →</a></div>${Qe()}
        <div class="panel tablewrap" id="h-top">${_()}</div></section>
      ${fs()}
    </div>
    <div class="grid2">
      <section><div class="sec-h"><h2>${n("home.recent")}</h2><span class="seg" id="hrt"></span><a href="/matches">${n("home.allm")} →</a></div>${Qe()}
        <div class="matches c2" id="h-recent">${_()}</div></section>
      <div class="stack" style="gap:28px">
        <section><div class="sec-h"><h2>${n("home.meta")}</h2><a href="/stats">${n("nav.stats")} →</a></div>
          <div class="panel" id="h-meta">${_()}</div><p class="muted small">${n("home.metaNote",{n:3})}</p></section>
        <section><div class="sec-h"><h2>${n("home.start")}</h2><a href="/guide">${n("home.startAll")} →</a></div>
          <ol class="steps panel pad">${Be().steps.map(t=>`<li><div>${t}</div></li>`).join("")}</ol></section>
      </div>
    </div>
  </main></div>`,vl(),wa(),se.on&&Vo());try{let[t,s]=await Promise.all([hn(),Le(!0)]),r=s.filter(st),o=Math.floor(Date.now()/Un)*Un,i=s.filter(U=>U.t>=o),l=i.filter(U=>gn(U)==="w3c").length,c=`${ge(l)} · ${ge(i.length-l)}`,u=r.filter(U=>U.hasStats&&U.dur).map(U=>U.dur),g=u.length?u.reduce((U,A)=>U+A,0)/u.length:null,m=p("#facts");if(a!==Ue.cur)return;m&&(m.innerHTML=`
      <div><b>${ge(t.length)}</b><span>${n("hero.f.players")}</span></div>
      <div><b>${c}</b><span>${n("hero.f.today")}</span></div><div><b>${g?Math.round(g/6e4):"—"}</b><span>${n("hero.f.avg")}, ${n("common.min")}</span></div>`);let h=p("#h-top"),k=()=>{a===Ue.cur&&h&&h.isConnected&&(h.innerHTML=`<table class="lt lt-c">${Rr(!0)}<tbody>${kr(t.slice(0,10),!0)}</tbody></table>`)};k(),Le(!0).then(U=>{ct(U),k()}).catch(()=>{});let y=F.get("hrec")||"stats",w=()=>{let U=p("#h-recent");if(!U)return;let A=(y==="stats"?r.filter(b=>b.hasStats):r).slice(0,4);p("#hrt").innerHTML=["stats","all"].map(b=>`<button type="button" data-r="${b}" aria-pressed="${y===b}">${n("home.rec."+b)}</button>`).join(""),p("#hrt").querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{y=b.dataset.r,F.set("hrec",y),w()}),U.innerHTML=A.map(b=>ls(b)).join("")||'<div class="panel empty">—</div>'};w();let{R:f}=Xn(r),v=Object.entries(f).filter(([,U])=>U.picks>=3).sort((U,A)=>A[1].wr-U[1].wr||A[1].picks-U[1].picks).slice(0,6),R=p("#h-meta");R&&(R.innerHTML=v.length?`<div class="bars">${v.map(([U,A])=>`
      <a class="bar" href="${O("race",U)}">${q(U,24)}<div class="name"><span>${d(x(U))}</span><span class="track"><i style="width:${A.wr}%"></i></span></div><span class="v">${Q(A.wr)}</span></a>`).join("")}</div>`:`<div class="empty">${n("races.fewData")}</div>`);let $=p("#h-me"),L=Ue.cur==="ladder"&&de()&&t.find(U=>ue(U.tag,de()));if($&&L){let U=t.filter(A=>A.rank<L.rank).at(-1);$.innerHTML=`<a class="panel mebar" href="${O("player",L.tag)}"><span class="mebar-n">${rs(L.rank)||"#"+L.rank}</span>
        <span><b>${Y(L.tag)}</b> · MMR <span class="num">${L.mmr}</span>${U?` · ${n("cab.toNext",{n:U.mmr-L.mmr+1,r:U.rank})}`:` · ${n("cab.top1")}`}</span><span class="go">${n("cab.myProfile")} →</span></a>`}}catch(t){console.error(t);let s=p("#h-top");s&&(s.innerHTML=te())}};let ta=[["bronze","Bronze",-1/0,1200],["silver","Silver",1200,1400],["gold","Gold",1400,1600],["platinum","Platinum",1600,1800],["diamond","Diamond",1800,2e3],["adept","Adept",2e3,2200],["master","Master",2200,2400],["grandmaster","Grand Master",2400,1/0]];function xn(e){return!e||e.prov||!Number.isFinite(e.mmr)?"unranked":ta.find(a=>e.mmr>=a[2]&&e.mmr<a[3])[0]}function _r(e,a=""){let t=$e().startsWith("ru"),s=[["",t?"Все лиги":"All leagues"],...ta.map(r=>[r[0],r[1]+" · "+(r[2]===-1/0?"<1200":r[3]===1/0?"2400+":r[2]+"–"+(r[3]-1))]),["unranked",t?"Без лиги":"Unranked"]];return'<label for="'+e+'">'+(t?"Лига по MMR":"MMR league")+'</label><select id="'+e+'">'+s.map(([r,o])=>'<option value="'+r+'"'+(r===a?" selected":"")+">"+d(o)+"</option>").join("")+"</select>"}function ht(e){let a=xn(e),t=ta.findIndex(o=>o[0]===a),s=ta[t];if(!s)return"";let r=t%4*100/3+"% "+(t<4?"0%":"100%");return'<span class="mmr-league-icon" role="img" aria-label="'+d(s[1])+'" title="'+d(s[1])+'" style="background-image:url(/assets/site-v1/art-6727a0ebdb47d520/img/league-emblems.png);background-position:'+r+'"></span>'}function El(e){return e.map(a=>kr([a]).replace(ds(a),'<span class="league-player-inline">'+ht(a)+ds(a)+"</span>")).join("")}let Rn="season";fe.ladder=async function(){E.innerHTML=`<div class="wrap"><main class="page">
    <header><h1>${n("ladder.title")}</h1><p>${n("ladder.sub")}</p></header>
    ${ea()}
    ${Qe()}
    <div class="ptabs" role="tablist"><button type="button" role="tab" data-lt="season" aria-selected="${Rn==="season"}">${n("season.tab")}</button><button type="button" role="tab" data-lt="all" aria-selected="${Rn==="all"}">${n("season.allTime")}</button></div>
    <div id="lseason" ${Rn==="season"?"":"hidden"}></div>
    <div id="lall" ${Rn==="all"?"":"hidden"}><div class="filters">
      <label class="sr" for="lq">${n("ladder.search")}</label><input id="lq" type="search" placeholder="${n("ladder.search")}" autocomplete="off" spellcheck="false">
      <label class="sr" for="lr">${n("ladder.region")}</label>
      <select id="lr"><option value="">${n("ladder.allRegions")}</option>${["eu","us","kr","cn","unknown"].map(g=>`<option value="${g}">${n("regions."+g)}</option>`).join("")}</select>
      ${_r("ll")}
      ${de()?`<button class="chipbtn" id="lme" type="button">${n("cab.findMe")}</button>`:""}
    </div>
    <div id="league-rewards-all">${Ss()}</div>
    <div id="lvb"></div><div class="panel"><div class="tablewrap" id="lt">${_()}</div><div class="pager" id="lp"></div></div></div>
  </main></div>`,E.querySelectorAll("[data-lt]").forEach(g=>g.onclick=()=>{Rn=g.dataset.lt,E.querySelectorAll("[data-lt]").forEach(m=>m.setAttribute("aria-selected",m===g)),p("#lseason").hidden=Rn!=="season",p("#lall").hidden=Rn!=="all",Rn==="season"&&!p("#lseason").innerHTML&&Wn(p("#lseason"))}),Rn==="season"&&je().catch(()=>null).then(()=>{Le(!0).then(ct).catch(()=>{}),Wn(p("#lseason"))});let e;try{e=await hn()}catch{p("#lt").innerHTML=te();return}Le(!0).then(g=>{ct(g),X.current==="ladder"&&c()}).catch(()=>{});let a=25,t=1,s=p("#ll");s.onchange=()=>{t=1;let g=p("#league-rewards-all");g&&(g.innerHTML=s.value==="unranked"?"":Ss(s.value)),c()};let r=p("#lq"),o=p("#lr"),i=F.get("ladderRegion");i&&(o.value=i);let l=()=>{let g=r.value.trim().toLowerCase(),m=o.value;return e.filter(h=>(!g||h.tag.toLowerCase().includes(g))&&(!m||Ma(h.region)===m)&&ps(h.tag)&&(!s.value||xn(h)===s.value))};function c(){let g=p("#lvb");g&&(g.innerHTML=Mr(e),Ur(g,()=>{t=1,c()}));let m=l(),h=Math.max(1,Math.ceil(m.length/a));t>h&&(t=h),p("#lt").innerHTML=m.length?`<table class="lt">${Rr()}<tbody>${El(m.slice((t-1)*a,t*a))}</tbody></table>`:`<div class="empty">${n("ladder.none")}</div>`,p("#lp").innerHTML=h>1?`<button id="pp" ${t<=1?"disabled":""}>${n("ladder.prev")}</button><span class="muted">${n("ladder.page",{p:t,n:h})}</span><button id="pn" ${t>=h?"disabled":""}>${n("ladder.next")}</button>`:"";let k=p("#pp"),y=p("#pn");k&&(k.onclick=()=>{t--,c()}),y&&(y.onclick=()=>{t++,c()})}r.oninput=()=>{t=1,c()},r.onkeydown=g=>{g.key==="Enter"&&r.value.includes("#")&&ve(O("player",r.value.trim()))},o.onchange=()=>{F.set("ladderRegion",o.value),t=1,c()};let u=p("#lme");u&&(u.onclick=()=>{r.value="",o.value="",s.value="";let g=l().findIndex(h=>ue(h.tag,de()));t=g>=0?Math.floor(g/a)+1:1,c();let m=p("#lt tr.mine");m&&m.scrollIntoView({block:"center"})}),c()};let j={q:"",races:[null,null,null,null],status:"",ver:"",stats:!1,sort:"new",pick:-1,view:F.get("mview")||"table",per:+(F.get("mper")||25),page:1,lo:null,hi:null},sa=["Alliance","Horde","Chaos","Ancients","Neutral"];function Dl(e,a){return`<div class="picker panel" role="dialog" aria-label="${n("matches.pickRace")}">
    <div class="picker-h"><b>${n("matches.pickRace")}</b><button type="button" class="chipbtn" data-race="">${n("matches.anyRace")}</button></div>
    ${sa.map(t=>`<div class="pf"><span class="muted small">${n("factions."+t)}</span><div class="pg">${Object.entries(D.races).filter(([,s])=>s.f===t).map(([s])=>`<button type="button" class="pick${e===s?" on":""}" data-race="${s}" title="${d(x(s))}">${q(s,40)}<span>${d(x(s))}</span></button>`).join("")}</div></div>`).join("")}
  </div>`}fe.matches=async function(){E.innerHTML=`<div class="wrap"><main class="page">
    <header><h1>${n("matches.title")}</h1><p>${n("matches.sub")}</p></header>
    ${ea()}<div id="mnote"></div>
    ${Qe()}
    <section class="panel mfilter">
      <div class="mf-row">
        <div class="mf-col"><span class="lbl">${n("matches.matchup")}</span><div class="slots" id="slots"></div></div>
        <div class="mf-col grow"><label class="lbl" for="mq">${n("matches.filter")}</label><input id="mq" type="search" placeholder="${n("matches.filterPh")}" autocomplete="off" spellcheck="false"></div>
      </div>
      <div id="pickwrap"></div>
      <div class="mf-row">
        <label class="mf-col"><span class="lbl">${n("match.status")}</span><select id="ms"><option value="">${n("matches.all")}</option>${(In()?["validated","pending","void","untracked"]:["validated","pending"]).map(h=>`<option value="${h}">${n("status."+h)}</option>`).join("")}</select></label>
        <label class="mf-col"><span class="lbl">${n("match.version")}</span><select id="mv"><option value="">${n("matches.allVer")}</option></select></label>
        <label class="mf-col"><span class="lbl">${n("matches.sort")}</span><select id="mo">${["new","old","long","short","mmr"].map(h=>`<option value="${h}">${n("matches.sorts."+h)}</option>`).join("")}</select></label>
        <div class="mf-col range-col"><span class="lbl">${n("matches.lobby")} <b class="num" id="rlab"></b></span>
          <div class="dual"><input type="range" id="rlo" aria-label="${n("matches.lobbyMin")}"><input type="range" id="rhi" aria-label="${n("matches.lobbyMax")}"><i class="dual-fill" id="rfill"></i></div></div>
      </div>
      <div class="mf-row">
        <label class="check"><input id="mst" type="checkbox"> ${n("matches.onlyStats")}</label>
        <button class="chipbtn" id="mreset" type="button">${n("matches.reset")}</button>
        <span class="grow"></span>
        <span class="seg" id="mview"><button type="button" data-v="table" aria-pressed="${j.view==="table"}">${n("matches.vTable")}</button><button type="button" data-v="cards" aria-pressed="${j.view==="cards"}">${n("matches.vCards")}</button></span>
        <label class="small muted">${n("matches.per")} <select id="mper">${[10,25,50,100].map(h=>`<option${j.per===h?" selected":""}>${h}</option>`).join("")}</select></label>
      </div>
    </section>
    <div class="found" id="mfound"></div>
    <div id="ml">${_()}</div><nav class="pager pages" id="mm" aria-label="${n("matches.pages")}"></nav>
  </main></div>`,p("#mq").value=j.q,p("#ms").value=j.status,p("#mo").value=j.sort,p("#mst").checked=j.stats;try{await Le(),await je().catch(()=>null),await hn().catch(()=>null)}catch{p("#ml").innerHTML=te();return}function e(){let h=[...new Set(K.list.map(k=>k.ver).filter(Boolean))].sort().reverse();p("#mv").innerHTML=`<option value="">${n("matches.allVer")}</option>`+h.map(k=>`<option value="${d(k)}">${d(k)}</option>`).join(""),p("#mv").value=j.ver}let a=1400,t=1700;function s(){let h=K.list.map(bn).filter(Boolean);h.length&&(a=Math.floor(Math.min(...h)/10)*10,t=Math.ceil(Math.max(...h)/10)*10),[p("#rlo"),p("#rhi")].forEach(k=>{k.min=a,k.max=t,k.step=5}),p("#rlo").value=j.lo??a,p("#rhi").value=j.hi??t,r()}function r(){let h=+p("#rlo").value,k=+p("#rhi").value;p("#rlab").textContent=`${Math.min(h,k)}–${Math.max(h,k)}`;let y=p("#rfill"),w=t-a||1;y.style.left=(Math.min(h,k)-a)/w*100+"%",y.style.width=Math.abs(k-h)/w*100+"%"}function o(){let h=+p("#rlo").value,k=+p("#rhi").value,y=Math.min(h,k),w=Math.max(h,k);j.lo=y>a?y:null,j.hi=w<t?w:null,j.page=1,r(),g()}function i(){p("#slots").innerHTML=j.races.map((k,y)=>`${y?'<span class="vs">vs</span>':""}<button type="button" class="slot s${y}b${j.pick===y?" active":""}" data-slot="${y}" aria-label="${n("matches.slot",{n:y+1})}: ${k?d(x(k)):n("matches.anyRace")}">${k?q(k,32):'<span class="ic blank">?</span>'}</button>`).join(""),p("#slots").querySelectorAll("[data-slot]").forEach(k=>k.onclick=()=>{let y=+k.dataset.slot;j.pick=j.pick===y?-1:y,i()});let h=p("#pickwrap");h.innerHTML=j.pick>=0?Dl(j.races[j.pick]):"",h.querySelectorAll("[data-race]").forEach(k=>k.onclick=()=>{j.races[j.pick]=k.dataset.race||null,j.pick=-1,j.page=1,i(),g()})}function l(){let h=j.q.trim().toLowerCase(),k=La(h),y=j.races.filter(Boolean),w=K.list.filter(v=>{if(!st(v)||j.status&&v.status!==j.status||j.ver&&v.ver!==j.ver||j.stats&&!v.hasStats)return!1;if(y.length){let R=v.races.slice();for(let $ of y){let L=R.indexOf($);if(L<0)return!1;R.splice(L,1)}}if(j.lo!=null||j.hi!=null){let R=bn(v);if(!R||j.lo!=null&&R<j.lo||j.hi!=null&&R>j.hi)return!1}return!(h&&!(Xa(v,k)||v.players.some(R=>R.tag.toLowerCase().includes(h))))}),f={new:(v,R)=>R.t-v.t,old:(v,R)=>v.t-R.t,long:(v,R)=>(R.dur||0)-(v.dur||0),short:(v,R)=>(v.dur||9e9)-(R.dur||9e9),mmr:(v,R)=>(bn(R)||0)-(bn(v)||0)}[j.sort];return w.sort(f)}function c(h){return`<div class="panel tablewrap"><table class="arch"><thead><tr>
      <th>${n("matches.colNum")}</th><th>${n("matches.colDate")}</th><th>${n("matches.colPlayers")}</th><th class="hide-sm">${n("matches.colGame")}</th><th>${n("match.duration")}</th><th class="hide-sm">${n("match.status")}</th><th class="rpcol" title="${d(n("replay.col"))}">${n("replay.col")}</th></tr></thead><tbody>
      ${h.map(k=>{let y=bn(k);return`<tr data-go="${O("match",k.id)}" tabindex="0" data-mid="${d(k.id)}">
        <td class="num">${d(pr(k))}</td>
        <td class="num nowrap">${Yt(k.start)}</td>
        <td><div class="hgrid${k.hasStats?"":" slim"}">${k.players.slice().sort((w,f)=>w.slot-f.slot).map(w=>Yr(k,w,de()||"",!0)).join("")}</div>${k.hasStats?"":`<div class="nostat muted small">${n("matches.noStatsLong")}</div>`}</td>
        <td class="hide-sm"><div class="gcell"><span>${d(k.name?k.name.replace(/^\[RANKED\]\s*/,""):"#"+k.num)}</span><span class="muted small">v${d(k.ver)}${y?` · <b class="lobby">MMR ${y}</b>`:""}</span></div></td>
        <td><div class="dcell"><span class="num">${Ae(k.dur,k.durApprox)}</span>${k.dur?`<i class="durbar wide"><i style="width:${Math.min(100,k.dur/45e5*100)}%"></i></i>`:""}</div></td>
        <td class="hide-sm">${rt(k.status)}</td><td class="rpcol">${hs(k)}</td></tr>`}).join("")}</tbody></table></div>`}function u(h){let k=Math.max(1,Math.ceil(h/j.per));if(j.page>k&&(j.page=k),k===1)return"";let y=j.page,w=[...new Set([1,k,y-2,y-1,y,y+1,y+2].filter(R=>R>=1&&R<=k))].sort((R,$)=>R-$),f=`<button data-pg="${y-1}" ${y<=1?"disabled":""} aria-label="${n("ladder.prev")}">‹</button>`,v=0;return w.forEach(R=>{R-v>1&&(f+='<span class="muted">…</span>'),f+=`<button data-pg="${R}"${R===y?' aria-current="page" class="on"':""}>${R}</button>`,v=R}),f+=`<button data-pg="${y+1}" ${y>=k?"disabled":""} aria-label="${n("ladder.next")}">›</button>`,f+=`<span class="jump"><label for="mjump" class="small muted">${n("matches.goto")}</label><input id="mjump" type="number" min="1" max="${k}" inputmode="numeric"><button id="mgo">${n("matches.go")}</button></span>`,f}function g(){let h=l(),k=h.slice((j.page-1)*j.per,j.page*j.per);p("#mfound").innerHTML=`<span class="lbl">${n("matches.allGames")}</span> <b class="num">${ge(K.list.length)}</b>${h.length!==K.list.length?` · ${n("matches.found",{n:ge(h.length),m:ge(K.list.length)})}`:""}`,p("#ml").innerHTML=h.length?j.view==="table"?c(k):`<div class="matches">${k.map(v=>ls(v)).join("")}</div>`:`<div class="panel empty">${n("matches.none")}</div>`;let y=p("#mm");y.innerHTML=u(h.length),y.querySelectorAll("[data-pg]").forEach(v=>v.onclick=()=>{j.page=+v.dataset.pg,g(),p("#mfound").scrollIntoView({block:"start"})});let w=()=>{let v=+p("#mjump").value;v>=1&&(j.page=v,g(),p("#mfound").scrollIntoView({block:"start"}))},f=p("#mgo");f&&(f.onclick=w,p("#mjump").onkeydown=v=>{v.key==="Enter"&&w()}),p("#mnote").innerHTML=il()}let m=()=>{j.page=1,g()};p("#mq").oninput=h=>{j.q=h.target.value,m()},p("#ms").onchange=h=>{j.status=h.target.value,m()},p("#mv").onchange=h=>{j.ver=h.target.value,m()},p("#mo").onchange=h=>{j.sort=h.target.value,m()},p("#mst").onchange=h=>{j.stats=h.target.checked,m()},p("#rlo").oninput=o,p("#rhi").oninput=o,p("#mper").onchange=h=>{j.per=+h.target.value,F.set("mper",j.per),m()},p("#mview").querySelectorAll("[data-v]").forEach(h=>h.onclick=()=>{j.view=h.dataset.v,F.set("mview",j.view),p("#mview").querySelectorAll("[data-v]").forEach(k=>k.setAttribute("aria-pressed",k===h)),g()}),p("#mreset").onclick=()=>{Object.assign(j,{q:"",races:[null,null,null,null],status:"",ver:"",stats:!1,sort:"new",pick:-1,page:1,lo:null,hi:null}),fe.matches()},K.onUpdate=()=>{X.current==="matches"&&(e(),s(),g())},e(),s(),i(),g()},fe.match=async function(e){E.innerHTML=`<div class="wrap"><main class="page">${_()}</main></div>`;try{await Le(),await je().catch(()=>null)}catch{E.innerHTML=`<div class="wrap"><main class="page">${te()}</main></div>`;return}let a=K.list.find(c=>c.id===e);if(!a&&!K.done&&(await Le(!0),a=K.list.find(c=>c.id===e)),!a){E.innerHTML=`<div class="wrap"><main class="page"><a href="/matches" class="back">${n("match.back")}</a><div class="panel empty">${n("match.notFound")}</div></main></div>`;return}gn(a)==="w3c"&&await hn("w3c").catch(()=>null);let t=bn(a),s=a.status==="validated"&&!fn(a)?await ts(a.id):null,r=c=>{if(fn(a))return c.w3c?"":'<span class="muted small">—</span>';let u=s&&s[c.slot];return u?`<span class="mmrcell"><span class="num muted">${Math.round(u[0])} → <b>${Math.round(u[0]+u[1])}</b></span>${Gn(u)}</span>`:`<span class="muted small">${a.status==="pending"?n("match.rcPending"):"—"}</span>`},o=a.players.map(c=>`<tr data-go="${O("player",c.tag)}" tabindex="0">
    <td>${ss(c.place)}</td>
    <td><span class="who"><b>${Y(c.tag)}</b><span class="tag">${dn(c.tag)}</span></span><div class="muted small">${d(n("regions."+Ma(c.region)))}${Me&&!fn(a)?(u=>u?` · MMR ${u.mmr}`:"")(Me.find(u=>ue(u.tag,c.tag))):""}</div></td>
    <td>${c.race?`<span class="who">${q(c.race,32)}<span>${d(x(c.race))}${c.rerolls?`<div class="muted small">${n("match.from",{r:d(x(c.initRace))})}</div>`:""}</span></span>`:"—"}</td>
    <td><div class="named">${c.bonus.length?c.bonus.map((u,g)=>u?`<span class="nm">${q(u,32,is(u,g))}<span>${d(x(u))}<div class="muted small">${os(g)}</div></span></span>`:"").join(""):"—"}</div></td>
    <td>${c.aura?`<span class="nm">${q(c.aura,32)}<span>${d(x(c.aura))}</span></span>`:"—"}</td>
    <td>${c.ult?`<span class="nm">${q(c.ult,32)}<span>${d(x(c.ult))}</span></span>`:`<span class="muted small">${n("lo.noUlt")}</span>`}</td>
    <td class="n num hide-sm">${c.alive?Ae(c.alive):"—"}</td>
    <td><div class="rescell">${c.result==="WIN"?`<span class="res-w">${n("match.win")}</span>`:c.result==="LOSS"?`<span class="res-l">${n("match.loss")}</span>`:"—"}${r(c)}${Hr(c.w3c)}</div></td>
  </tr>`).join(""),i=Math.max(...a.players.map(c=>c.alive||0),a.dur||0),l=a.hasStats&&i?`<section><div class="sec-h"><h2>${n("match.life")}</h2></div><div class="panel life">${a.players.map(c=>`
    <div class="lrow"><span class="lname">${ss(c.place)}${c.race?q(c.race,24):""}<b>${Y(c.tag)}</b></span>
      <span class="ltrack"><i style="width:${(c.alive||0)/i*100}%"></i></span><span class="num muted">${Ae(c.alive)}</span></div>`).join("")}</div></section>`:"";E.innerHTML=`<div class="wrap"><main class="page">
    <a href="/matches" class="back">${n("match.back")}</a>
    <header class="mhead"><h1>${d(a.name||"#"+a.num)}</h1>${hs(a,!0)}</header>
    <div class="panel kv k5">
      <div><b class="sm">${Se(a.start)}</b><span>${n("match.started")}</span></div>
      <div><b>${Ae(a.dur,a.durApprox)}</b><span>${n("match.duration")}</span></div>
      <div><b>${t||"—"}</b><span>${n("matches.lobby")}</span></div>
      <div><b class="sm">v${d(a.ver)}</b><span>${n("match.version")}</span></div>
      <div><b class="sm">${rt(a.status)}</b><span>${n("match.status")}</span></div>
    </div>
    <div id="mannul"></div>
    ${a.hasStats?"":`<p class="note">${n("match.noStats")}</p>`}
    <div class="panel tablewrap"><table class="mtable"><thead><tr>
      <th>${n("match.place")}</th><th>${n("match.player")}</th><th>${n("match.race")}</th><th>${n("match.bonus")}</th><th>${n("match.aura")}</th><th>${n("match.ult")}</th>
      <th class="n hide-sm">${n("match.alive")}</th><th>${n("match.result")} · MMR</th></tr></thead><tbody>${o}</tbody></table></div>
    ${l}
  </main></div>`,Mo(a)};function p0(e){let a=new Set(["INITIAL_RACE","REPICK_RACE","RACE_BAN","PICK_BONUS","PICK_AURA","PICK_ULTIMATE","USE_ULTIMATE","HERO_BUY","UP_FORT2","UP_FORT3","UP_BARRACK2","UP_BARRACK3","UP_BARRACK4"]),t={};e.players.forEach(l=>t[l.slot]=l.tag);let s="key",r=null,o=p("#tl");function i(){let l=e.tl.e.filter(c=>(s==="all"||a.has(c[1]))&&(r==null||c[0]===r));o.innerHTML=`<div class="tl-filter">
      <button data-mode="key" aria-pressed="${s==="key"}">${n("match.tlKey")}</button><button data-mode="all" aria-pressed="${s==="all"}">${n("match.tlAll")} · ${e.tl.e.length}</button>
      <span class="sp"></span>
      <button data-who="" aria-pressed="${r==null}">${n("match.tlAllPlayers")}</button>
      ${e.players.map(c=>`<button data-who="${c.slot}" aria-pressed="${r===c.slot}"><span class="dot s${c.slot%4}"></span>${Y(c.tag)}</button>`).join("")}
    </div><div class="timeline">${l.map(c=>{let u=zi(c,e.players,D.raceObjects,D.codes,e.tl.e);return`<div class="tl-row">
      <span class="time">${Ae(c[3])==="—"?"0:00":Ae(c[3])}</span><span class="slot s${c[0]%4}" title="${d(t[c[0]]||"")}"></span>
      <span class="txt">${q(u,24)}<span>${d(x(u))}</span><span class="kind">${d(n("ev."+c[1])==="ev."+c[1]?c[1]:n("ev."+c[1]))} · ${Y(t[c[0]])}</span></span>
    </div>`}).join("")}</div>`,o.querySelectorAll("[data-mode]").forEach(c=>c.onclick=()=>{s=c.dataset.mode,i()}),o.querySelectorAll("[data-who]").forEach(c=>c.onclick=()=>{r=c.dataset.who===""?null:+c.dataset.who,i()})}i()}function Vl(e){let a=e.reduce((s,r)=>s+r,0);if(!a)return'<div class="empty">—</div>';let t=Math.max(...e);return`<div class="pdist">${e.map((s,r)=>`<div class="pd"><span class="place p${r+1}">${r+1}</span><span class="track"><i class="q${r+1}" style="width:${s/t*100}%"></i></span><span class="num muted">${s} · ${Q(J(s,a))}</span></div>`).join("")}</div>`}function Gl(e){return e.length?`<table><thead><tr><th>${n("stats.col.race")}</th><th class="n">${n("player.games")}</th><th class="n">${n("stats.col.wr")}</th><th class="n">${n("stats.col.place")}</th></tr></thead><tbody>
    ${e.map(a=>`<tr data-go="${O("race",a.c)}" tabindex="0"><td><span class="who">${q(a.c,24)}<b>${d(x(a.c))}</b></span></td><td class="n">${a.n}</td><td class="n">${Q(a.wr)}</td><td class="n">${Zn(a.place)}</td></tr>`).join("")}</tbody></table>`:'<div class="empty">—</div>'}function xl(e){return e.length?`<table><thead><tr><th>${n("player.opp")}</th><th class="n">${n("player.together")}</th><th class="n">${n("player.score")}</th></tr></thead><tbody>
    ${e.map(a=>`<tr data-go="${O("player",a.tag)}" tabindex="0"><td><span class="who"><b>${Y(a.tag)}</b><span class="tag">${dn(a.tag)}</span></span></td><td class="n">${a.n}</td>
      <td class="n"><span class="${a.up>a.down?"res-w":a.up<a.down?"res-l":"muted"}">${a.up}–${a.down}</span></td></tr>`).join("")}</tbody></table>`:'<div class="empty">—</div>'}function zr(e,a){let t=a&&a[0];if(t)return`<div class="ava">${q(t.c,96,x(t.c))}</div>`;let s=0;for(let r of String(e))s=(s*31+r.charCodeAt(0))%360;return`<div class="ava ini" style="--h:${s}"><span>${d(Ua(String(e).split("#")[0]))}</span></div>`}let ke={tab:"history",q:"",per:+(F.get("pper")||10),page:1};function Yr(e,a,t,s){return`<div class="hp${ue(a.tag,t)?" self":""}${a.slot===e.winner?" won":""}">
      <span class="hline"><i class="sq s${a.slot%4}" aria-hidden="true"></i><a href="${O("player",a.tag)}" class="hn" title="${d(a.tag)}">${a.slot===e.winner?'<span class="crown">♛</span>':""}${Y(a.tag)}</a>${a.place&&e.hasStats?`<span class="pl muted small">${a.place}</span>`:""}${s&&!fn(e)&&e.status==="validated"?`<span class="dm-slot" data-s="${a.slot}"></span>`:""}${Hr(a.w3c)}</span>
      ${a.race?`<span class="hl">${q(a.race,24)}${a.bonus.map((r,o)=>r?q(r,24,is(r,o)):"").join("")}${a.aura?`<i class="gap"></i>${q(a.aura,24)}`:""}${a.ult?q(a.ult,24):""}</span>${Br(a)}`:""}</div>`}function Wl(e,a){return`<div class="panel tablewrap"><table class="htable"><thead><tr><th>${n("matches.colNum")}</th><th class="hide-sm">${n("matches.colDate")}</th><th>${n("matches.colPlayers")}</th><th class="n">ELO</th><th class="n">${n("player.time")}</th><th class="rpcol"><span class="sr">${n("replay.col")}</span></th></tr></thead><tbody>
    ${e.map(t=>{let s=t.players.find(o=>ue(o.tag,a)),r=bn(t);return`<tr data-go="${O("match",t.id)}" tabindex="0" data-mid="${d(t.id)}">
      <td class="num">${d(pr(t))}<div class="muted small show-sm">${Yt(t.start)}</div>${t.status!=="validated"?`<div class="stmini ${t.status}">${d(n("status."+t.status))}</div>`:""}</td><td class="num nowrap hide-sm">${Yt(t.start)}</td>
      <td><div class="hgrid${t.hasStats?"":" slim"}">${t.players.slice().sort((o,i)=>o.slot-i.slot).map(o=>Yr(t,o,a)).join("")}</div>${t.hasStats?"":`<div class="nostat muted small">${n("matches.noStatsLong")}</div>`}</td>
      <td class="n elo">${fn(t)?s&&s.w3c?Gn(s.w3c):'<span class="muted small">—</span>':t.status==="validated"&&s?`<span class="dm-slot" data-s="${s.slot}">…</span>`:`<span class="muted small">${t.status==="pending"?"⏳":"—"}</span>`}</td>
      <td class="n"><div class="tcell"><span class="num">${Ae(t.dur,t.durApprox)}</span>${r?`<b class="lobby small">MMR ${r}</b>`:""}</div></td>
      <td class="rpcol">${hs(t)}</td></tr>`}).join("")}</tbody></table></div>`}fe.player=async function(e){E.innerHTML=`<div class="wrap"><main class="page">${_()}</main></div>`;let a,t;try{[a,t]=await Promise.all([tl(e),Le(!0)]),await je().catch(()=>null),t.some(f=>gn(f)==="w3c"&&f.players.some(v=>ue(v.tag,e)))&&await hn("w3c").catch(()=>null)}catch{E.innerHTML=`<div class="wrap"><main class="page">${te()}</main></div>`;return}let s=sl(e,t);if(!a&&!s.mine.length&&!(ae.user&&ue(ae.user.battletag,e))){E.innerHTML=`<div class="wrap"><main class="page"><a href="/ladder" class="back">${n("player.back")}</a><div class="panel empty">${n("player.notFound")}</div></main></div>`;return}let r=a?a.tag:s.realTag||e;a&&!a.region&&s.rows.length&&(a.region=s.rows[0].p.region);let o=de()&&ue(de(),r);ke.tag!==r&&(ke.tag=r,ke.page=1,ke.q="",ke.tab="history");let i=a&&a.w3c,l=(f,v,R,$)=>`<div class="srow"><span class="si" aria-hidden="true">${f}</span><span>${v}</span><b class="num"${$?` id="${$}"`:""}>${R}</b></div>`;E.innerHTML=`<div class="wrap"><main class="page">
    ${o?`<header class="personal-profile-heading"><span class="eyebrow">${C==="ru"?"ЛИЧНЫЙ КАБИНЕТ":"MY ACCOUNT"}</span><h1>${C==="ru"?"Мой профиль":"My profile"}</h1><p>${C==="ru"?"Ваша история матчей, статистика и прогресс на арене.":"Your matches, statistics and arena progress."}</p></header>`:`<a href="/ladder" class="back">${n("player.back")}</a>`}
    <div class="profile" data-league="${xn(a)!=="unranked"?xn(a):xn(i)}">
      <aside class="panel pside">
        <div class="pname">${rs(a&&a.rank)}<div><h1>${Y(r,a&&a.cc)} ${nn(r)} </h1><span class="muted small">${dn(r)}${a?" · "+d(n("regions."+Ma(a.region))):""}</span></div></div>
        ${zr(r,s.raceList)}
        ${Jr(a,"W3Battle")}
        ${a&&a.w3c?Jr(a.w3c,"W3Champions"):""}
        <a class="tlplink" href="/tiers/by/${encodeURIComponent(r)}">${n("tl.playerLink")} ›</a>
        <div class="psec"><span class="lbl">${n("player.form")}</span>${s.form.length?Ar(s.form.slice().reverse()):'<span class="muted">—</span>'}
          ${s.form.length?`<span class="formbar"><i style="width:${J(s.form.filter(f=>f.p.result==="WIN").length,s.form.length)}%"></i></span>`:""}</div>
        <section class="profile-rating-switch"><div class="profile-rating-tabs" role="tablist" aria-label="MMR"><button type="button" role="tab" data-profile-pool="ladder" aria-selected="true" aria-controls="profile-mmr-ladder">W3Battle</button><button type="button" role="tab" data-profile-pool="w3c" aria-selected="false" aria-controls="profile-mmr-w3c">W3Champions</button></div><div id="profile-mmr-ladder" role="tabpanel">
        <div class="slist">
          ${l("⇅","MMR",a?a.mmr:"…","pmmr")}
          ${l("↶",n("player.prevMmr"),"…","pprev")}
          ${l("#",n("player.rank"),a?"#"+a.rank:"—")}
          ${l("▲",n("ladder.wins"),a?a.wins:s.rows.filter(f=>f.p.result==="WIN").length)}
          ${l("▼",n("ladder.losses"),a?a.losses:s.rows.filter(f=>f.p.result==="LOSS").length)}
          ${l("%",n("ladder.wr"),a?Q(a.wr):s.form.length?Q(J(s.rows.filter(f=>f.p.result==="WIN").length,s.rows.filter(f=>f.p.result).length)):"—")}
          ${l("Σ",n("ladder.games"),a?a.games:s.mine.length)}
          ${l("★",n("player.peakMmr"),"…","ppeak")}
        </div>
        </div><div id="profile-mmr-w3c" role="tabpanel" hidden>
        ${i?`<div class="psec pw3c"><span class="lbl">${n("pool.w3c")}</span><div class="slist">
          ${l("⇅","MMR",i.mmr)}
          ${l("↶",n("player.prevMmr"),"…","pw3prev")}
          ${l("#",n("player.rank"),i.rank?"#"+i.rank:"—")}
          ${l("▲",n("ladder.wins"),i.wins)}
          ${l("▼",n("ladder.losses"),i.losses)}
          ${l("%",n("ladder.wr"),Q(i.wr))}
          ${l("Σ",n("ladder.games"),i.games)}
          ${l("★",n("player.peakMmr"),"…","pw3peak")}
        </div>${i.prov?`<span class="pill wait">${n("ladder.prov")}</span>`:""}</div>`:`<div class="psec pw3c"><span class="lbl profile-platform-title">W3Champions</span><div class="slist">${l("⇅","MMR","—")}${l("#",n("player.rank"),"—")}</div><small class="muted">${C==="ru"?"Нет рейтинговых данных W3Champions":"No W3Champions rating data"}</small></div>`}
        </div></section>
        ${it?`<div class="regline ${aa(r)?"yes":"no"}">${aa(r)?`${cs}<span><b>${n("reg.yes")}</b>${$r(r)?`<small>${n("reg.since",{d:$r(r)})}</small>`:""}</span>`:`${us}<span><b>${n("reg.noShort")}</b><small>${n("reg.no")}</small></span>`}</div>`:""}
        ${o?`<button class="btn ghost2 wide" id="plogout" type="button">${n("cab.logout")}</button>`:""}
        ${a&&a.prov?`<span class="pill wait">${n("ladder.prov")}</span>`:""}
      </aside>
      <section class="pmain">
        ${ql(s)}
        ${o&&a?Ol(a,Me||[],s):""}
        <div class="ptabs" role="tablist">${["history","stats","rivals","info"].map(f=>`<button type="button" role="tab" data-tab="${f}" aria-selected="${ke.tab===f}">${n("player.tabs."+f)}</button>`).join("")}</div>
        <div id="ptab"></div>
      </section>
    </div>
  </main></div>`;let c=br(r,t.filter(f=>gn(f)==="ladder"));i&&br(r,t.filter(f=>gn(f)==="w3c")).then(f=>{let v=p("#pw3prev"),R=f[f.length-1];v&&(v.innerHTML=R?`${Math.round(R.before)} ${Gn([R.before,R.change])}`:"—");let $=p("#pw3peak");$&&($.textContent=f.length?Math.round(Math.max(...f.map(L=>L.after))):"—")}).catch(()=>{}),c.then(f=>{if(!f.length){["#pprev","#ppeak","#pmmr"].forEach(R=>{let $=p(R);$&&$.textContent==="…"&&($.textContent="—")});return}let v=f[f.length-1];!a&&p("#pmmr")&&(p("#pmmr").textContent=Math.round(v.after)),p("#pprev")&&(p("#pprev").innerHTML=`${Math.round(v.before)} ${Gn([v.before,v.change])}`),p("#ppeak")&&(p("#ppeak").textContent=Math.round(Math.max(...f.map(R=>R.after))))});function u(){let f=p("#ptab"),v=ke.q.trim().toLowerCase(),R=La(v),$=s.mine.filter(M=>!v||Xa(M,R)||M.players.some(P=>!ue(P.tag,r)&&P.tag.toLowerCase().includes(v))||M.races.some(P=>x(P).toLowerCase().includes(v))),L=Math.max(1,Math.ceil($.length/ke.per));ke.page>L&&(ke.page=L);let U=$.slice((ke.page-1)*ke.per,ke.page*ke.per);f.innerHTML=`<div class="filters">
        <label class="sr" for="phq">${n("player.searchHist")}</label><input id="phq" type="search" placeholder="${n("player.searchHist")}" value="${d(ke.q)}" autocomplete="off" spellcheck="false">
        <label class="small muted">${n("matches.per")} <select id="pper">${[10,25,50,100].map(M=>`<option${ke.per===M?" selected":""}>${M}</option>`).join("")}</select></label>
      </div>
      ${$.length?Wl(U,r):`<div class="panel empty">${n("matches.none")}</div>`}
      <nav class="pager pages" id="php"></nav>`;let A=p("#php");if(L>1){let M=ke.page,P=[...new Set([1,L,M-1,M,M+1].filter(W=>W>=1&&W<=L))].sort((W,oe)=>W-oe),V=`<button data-pg="${M-1}" ${M<=1?"disabled":""}>‹</button>`,B=0;P.forEach(W=>{W-B>1&&(V+='<span class="muted">…</span>'),V+=`<button data-pg="${W}"${W===M?' class="on" aria-current="page"':""}>${W}</button>`,B=W}),A.innerHTML=V+`<button data-pg="${M+1}" ${M>=L?"disabled":""}>›</button>`,A.querySelectorAll("[data-pg]").forEach(W=>W.onclick=()=>{ke.page=+W.dataset.pg,u()})}let b=p("#phq");b.oninput=()=>{ke.q=b.value,ke.page=1;let M=b.selectionStart;u();let P=p("#phq");P.focus(),P.setSelectionRange(M,M)},p("#pper").onchange=M=>{ke.per=+M.target.value,F.set("pper",ke.per),ke.page=1,u()}}function g(){p("#ptab").innerHTML=`<div class="stack" style="gap:24px">
      <section><div class="sec-h"><h2 class="h3">${n("player.mmrChart")}</h2><span class="muted small" id="pmx"></span></div><div class="panel" id="pmc">${_()}</div></section>
      <div class="grid2">
        <section><div class="sec-h"><h2 class="h3">${n("player.places")}</h2></div><div class="panel">${Vl(s.places)}</div></section>
        <section><div class="sec-h"><h2 class="h3">${n("player.bonuses")}</h2></div><div class="panel">${s.bonusList.length?Sr(s.bonusList.slice(0,6).map(f=>[f.c,f.n]),s.bonusList[0].n,f=>n("player.played",{n:f})):'<div class="empty">—</div>'}</div></section>
      </div>
      <section><div class="sec-h"><h2 class="h3">${n("player.races")}</h2></div><div class="panel tablewrap">${Gl(s.raceList)}</div></section>
    </div>`,c.then(f=>{let v=p("#pmc");if(v&&(v.innerHTML=gl(f),f.length)){let R=f.filter($=>En()-$.m.t<7*Un).reduce(($,L)=>$+L.change,0);p("#pmx").innerHTML=`${n("player.week")} <span class="dm ${R>0?"up":R<0?"down":""}" title="${lt(R)}">${ms(R)}</span>`}})}function m(){p("#ptab").innerHTML=`<div class="panel tablewrap">${xl(s.rivals.slice(0,40))}</div><p class="muted small">${n("player.scoreHint")}</p>`}function h(){let f=s.mine.map(P=>P.t).filter(Boolean),v=f.length?Math.min(...f):null,R=f.length?Math.max(...f):null,$=s.rows.reduce((P,V)=>P+(V.p.alive||V.m.dur||0),0),L=Pn(s.placed.map(P=>P.p.aura)).slice(0,1)[0],U=Pn(s.placed.map(P=>P.p.ult)).slice(0,1)[0],A=s.placed.filter(P=>P.p.rerolls>0).length,b=new Set(s.mine.map(P=>(P.start||"").slice(0,10))).size,M=(P,V)=>`<div class="srow"><span>${P}</span><b>${V}</b></div>`;p("#ptab").innerHTML=`<div class="panel slist info">
      ${M("BattleTag",Y(r,a&&a.cc)+dn(r))}
      ${M(n("ladder.region"),a?d(n("regions."+Ma(a.region))):"—")}
      ${M(n("player.country"),a&&a.cc?`${Pr(a.cc)} <span class="small muted">${d(n("player.countryNote"))}</span>`:"—")}
      ${M(n("player.first"),v?Se(new Date(v).toISOString()):"—")}
      ${M(n("player.last"),R?Se(new Date(R).toISOString()):"—")}
      ${M(n("player.daysActive"),b)}
      ${M(n("player.timePlayed"),$?Ne($):"—")}
      ${M(n("player.avgAlive"),s.avgAlive?Ae(s.avgAlive):"—")}
      ${M(n("player.avgPlace"),Zn(s.avgPlace))}
      ${M(n("player.favAura"),L?`<span class="who">${q(L[0],24)}${d(x(L[0]))}</span>`:"—")}
      ${M(n("player.favUlt"),U?`<span class="who">${q(U[0],24)}${d(x(U[0]))}</span>`:"—")}
      ${M(n("player.rerolled"),s.placed.length?`${A} / ${s.placed.length}`:"—")}
    </div>`}let k={history:u,stats:g,rivals:m,info:h};E.querySelectorAll("[data-tab]").forEach(f=>f.onclick=()=>{ke.tab=f.dataset.tab,E.querySelectorAll("[data-tab]").forEach(v=>v.setAttribute("aria-selected",v===f)),k[ke.tab]()}),k[ke.tab]();let y=f=>{E.querySelectorAll("[data-profile-pool]").forEach($=>$.setAttribute("aria-selected",$.dataset.profilePool===f));let v=p("#profile-mmr-ladder"),R=p("#profile-mmr-w3c");v&&(v.hidden=f!=="ladder"),R&&(R.hidden=f!=="w3c"),ke.ratingPool=f};E.querySelectorAll("[data-profile-pool]").forEach(f=>f.onclick=()=>y(f.dataset.profilePool)),y(ke.ratingPool||"ladder"),Kl(),Nl(r,!!o);let w=p("#plogout");w&&(w.onclick=Il)};function Ol(e,a,t){let s=a.filter(u=>u.rank<e.rank).at(-1),r=a.find(u=>u.rank>e.rank),o=a.find(u=>u.rank>=10),i=En(),l=t.rows.filter(u=>i-u.m.t<Un),c=s?Math.max(4,Math.min(100,(e.mmr-(r?r.mmr:e.mmr-50))/Math.max(1,s.mmr-(r?r.mmr:e.mmr-50))*100)):100;return`<div class="panel cab"><div class="cab-rank">
    <div class="big-rank"><b>#${e.rank}</b><span>${n("cab.of",{n:a.length})}</span></div>
    <div class="goal">
      <div class="goal-h"><span class="eyebrow">${n("cab.progress")}</span>${s?`<span>${n("cab.toNext",{n:s.mmr-e.mmr+1,r:s.rank})} · ${Y(s.tag)}</span>`:`<span>${n("cab.top1")}</span>`}</div>
      <span class="track big"><i style="width:${c}%"></i></span>
      <div class="goal-f muted small">${o&&e.rank>10?n("cab.toTop10",{n:o.mmr-e.mmr+1}):e.rank<=10?n("cab.inTop10"):""}${r?` · ${n("cab.lead",{n:e.mmr-r.mmr,who:Y(r.tag)})}`:""} · ${n("cab.today")}: ${l.length}</div>
    </div></div></div>`}async function Il(){try{if(!(await pe("/auth/logout",{method:"POST",credentials:"same-origin"})).ok)throw new Error("logout_failed")}catch{he(n("common.error"));return}ae.user=null,Yn(),X()}fe.me=async function(){if(ae.user){await fe.player(ae.user.battletag);return}E.innerHTML=`<div class="wrap"><main class="page narrow">
    <header><span class="eyebrow">Battle.net</span><h1>${n("cab.setupT")}</h1><p>${n("cab.loginP")}</p></header>
    <div class="panel pad stack login">${vn(!0)||`<p class="note">${n("cab.noService")}</p>`}<p class="muted small">${n("cab.bnetWhy")}</p></div>
  </main></div>`};let Fl=["AD","AE","AF","AG","AI","AL","AM","AO","AQ","AR","AS","AT","AU","AW","AX","AZ","BA","BB","BD","BE","BF","BG","BH","BI","BJ","BL","BM","BN","BO","BQ","BR","BS","BT","BV","BW","BY","BZ","CA","CC","CD","CF","CG","CH","CI","CK","CL","CM","CN","CO","CR","CU","CV","CW","CX","CY","CZ","DE","DJ","DK","DM","DO","DZ","EC","EE","EG","EH","ER","ES","ET","FI","FJ","FK","FM","FO","FR","GA","GB","GD","GE","GF","GG","GH","GI","GL","GM","GN","GP","GQ","GR","GS","GT","GU","GW","GY","HK","HM","HN","HR","HT","HU","ID","IE","IL","IM","IN","IO","IQ","IR","IS","IT","JE","JM","JO","JP","KE","KG","KH","KI","KM","KN","KP","KR","KW","KY","KZ","LA","LB","LC","LI","LK","LR","LS","LT","LU","LV","LY","MA","MC","MD","ME","MF","MG","MH","MK","ML","MM","MN","MO","MP","MQ","MR","MS","MT","MU","MV","MW","MX","MY","MZ","NA","NC","NE","NF","NG","NI","NL","NO","NP","NR","NU","NZ","OM","PA","PE","PF","PG","PH","PK","PL","PM","PN","PR","PS","PT","PW","PY","QA","RE","RO","RS","RU","RW","SA","SB","SC","SD","SE","SG","SH","SI","SJ","SK","SL","SM","SN","SO","SR","SS","ST","SV","SX","SY","SZ","TC","TD","TF","TG","TH","TJ","TK","TL","TM","TN","TO","TR","TT","TV","TW","TZ","UA","UG","UM","US","UY","UZ","VA","VC","VE","VG","VI","VN","VU","WF","WS","XK","YE","YT","ZA","ZM","ZW"];async function Nl(e,a){let t=E.querySelector(".pside");if(!t)return;E.querySelector(".profile")?.classList.add("dota-profile");let r={country:"",bio:"",avatar:null};try{let f=await pe("/account-profile?tag="+encodeURIComponent(e));f.ok&&(r=await f.json())}catch{}if(!t.isConnected)return;let o=t.querySelector(".ava")?.outerHTML||"";function i(){let f=t.querySelector(".ava");f&&r.avatar&&(f.innerHTML='<img class="custom-profile-photo" src="'+d(r.avatar)+'" alt="Фото игрока">',f.classList.add("custom-avatar"));let v=t.querySelector(".pname h1");if(v){let $=v.querySelector(".chosen-country");$||($=document.createElement("span"),$.className="chosen-country",v.prepend($)),$.innerHTML=r.country?Pr(r.country):"",r.country&&v.querySelectorAll(".player-label [data-country-flag]").forEach(L=>L.hidden=!0)}let R=t.querySelector(".profile-bio");R||(R=document.createElement("p"),R.className="profile-bio",t.querySelector(".ava")?.after(R)),R.textContent=r.bio||"",R.hidden=!r.bio}if(i(),!a)return;let l=document.createElement("details");l.className="profile-editor",l.innerHTML="<summary>✎ "+(C==="ru"?"Редактировать профиль":"Edit profile")+'</summary><form><label>Фото профиля<input name="photo" type="file" accept="image/jpeg,image/png,image/webp"></label><small>JPG, PNG или WebP, до 8 МБ. Фото будет обрезано по центру.</small><img class="photo-preview" alt="Предпросмотр" hidden><label>Страна<select name="country"><option value="">Не показывать флаг</option></select></label><label>О себе<textarea name="bio" maxlength="240" rows="3" placeholder="Расскажите о себе"></textarea></label><div class="profile-editor-actions"><button class="btn primary" type="submit">Сохранить</button><button class="btn" type="button" data-cancel>Отмена</button></div><p role="status" class="profile-save-status"></p></form>',t.querySelector(".ava")?.after(l);let c=l.querySelector("form"),u=c.elements.country,g=c.querySelector(".photo-preview"),m=c.querySelector("[role=status]"),h=new Intl.DisplayNames([C],{type:"region"}),k=Fl.map(f=>({code:f,name:h.of(f)})).sort((f,v)=>f.name.localeCompare(v.name,C));for(let{code:f,name:v}of k){let R=document.createElement("option");R.value=f,R.textContent=v,u.append(R)}u.value=r.country||"",c.elements.bio.value=r.bio||"";let y=null,w=null;c.elements.photo.onchange=async()=>{m.textContent="";let f=c.elements.photo.files[0];if(y=null,!!f){if(!["image/jpeg","image/png","image/webp"].includes(f.type)||f.size>8*1024*1024){m.textContent="Выберите JPG, PNG или WebP до 8 МБ.";return}try{let v=await createImageBitmap(f),R=document.createElement("canvas");R.width=R.height=384;let $=R.getContext("2d");$.fillStyle="#21191c",$.fillRect(0,0,384,384);let L=Math.min(v.width,v.height);$.drawImage(v,(v.width-L)/2,(v.height-L)/2,L,L,0,0,384,384),v.close(),y=await new Promise(U=>R.toBlob(U,"image/jpeg",.86)),w&&URL.revokeObjectURL(w),w=URL.createObjectURL(y),g.src=w,g.hidden=!1}catch{m.textContent="Не удалось прочитать изображение."}}},c.querySelector("[data-cancel]").onclick=()=>{l.open=!1,c.reset(),u.value=r.country||"",c.elements.bio.value=r.bio||"",y=null,g.hidden=!0,m.textContent="",w&&(URL.revokeObjectURL(w),w=null)},c.onsubmit=async f=>{f.preventDefault();let v=c.querySelector("[type=submit]");v.disabled=!0,m.textContent="Сохраняем…";try{if(y){if(!(await pe("/account-profile/avatar",{method:"POST",headers:{"Content-Type":"image/jpeg"},body:y})).ok)throw Error("Не удалось загрузить фото. Попробуйте ещё раз.");r.avatar="/account-profile/avatar?tag="+encodeURIComponent(e)+"&v="+Date.now()}let R={country:u.value,bio:c.elements.bio.value};if(!(await pe("/account-profile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(R)})).ok)throw Error("Не удалось сохранить профиль. Проверьте вход в аккаунт.");Object.assign(r,R),i(),y=null,m.textContent="Профиль сохранён",w&&(URL.revokeObjectURL(w),w=null),g.hidden=!0,c.elements.photo.value=""}catch(R){m.textContent=R.message}finally{v.disabled=!1}}}function Jr(e,a){let t=xn(e),s=ta.find(o=>o[0]===t),r=e&&Number.isFinite(Number(e.mmr))?Math.round(Number(e.mmr)):"—";return'<div class="profile-league-card">'+ht(e)+"<div><small>"+d(a)+"</small><strong>"+d(s?s[1]:C==="ru"?"Без лиги":"Unranked")+"</strong></div><b>"+r+"<small>MMR</small></b></div>"}let Zr={A196:"human",A198:"dwarf",A193:"rogue",A19J:"kul_tiras",A197:"orc",A19A:"tauren",A194:"vulpera",A19C:"goblin",A19D:"troll",A195:"satyr",A19E:"demon",A19F:"fel_orc",A19G:"undead",A19L:"venthyr",A199:"night_elf",A19B:"blood_elf",A19H:"naga",A19K:"murloc",A190:"pandaren",A191:"arakkoa",A192:"draconid",A19I:"gnoll"};function jl(e){if(!e)return"";let a=C==="ru",t=Zr[e.c],s=d(x(e.c));return`<div class="profile-favorite" data-race="${d(e.c)}"><div class="profile-favorite-copy"><span class="favorite-eyebrow">${a?"САМАЯ ЛЮБИМАЯ РАСА":"SIGNATURE RACE"} <b>01</b></span><h3>${s}</h3><p>${a?"Твоя сила на арене":"Your strength in the arena"}</p><div class="favorite-record"><span><b>${e.n}</b>${a?"матчей":"matches"}</span><span><b>${Q(e.wr)}</b>${a?"побед":"wins"}</span></div><a class="favorite-explore" href="${O("race",e.c)}">${a?"ИЗУЧИТЬ РАСУ":"EXPLORE RACE"} ↗</a></div><div class="profile-favorite-stage"><div class="favorite-aura"></div>${t?`<small class="unit-status" role="status">${a?"Загрузка 3D-модели…":"Loading 3D model…"}</small>`:q(e.c,96)}<span class="favorite-pedestal"></span></div></div>`}function ql(e){let a=C==="ru",t=e.raceList[0],s=e.raceList.slice(1,4),r=e.form.slice(-10),o=e.rows.filter(l=>l.p.result==="WIN").length,i=e.rows.filter(l=>["WIN","LOSS"].includes(l.p.result)).length;return`<section class="career-showcase"><div class="career-summary"><div><span>${a?"КАРЬЕРА НА АРЕНЕ":"ARENA CAREER"}</span><h2>${a?"Боевой путь":"Battle record"}</h2></div><div class="career-numbers"><div><b>${e.mine.length}</b><small>${a?"матчей в истории":"recorded matches"}</small></div><div><b>${i?Math.round(o/i*100)+"%":"—"}</b><small>${a?"побед в сыгранных":"recorded win rate"}</small></div></div></div><div class="career-races"><header><span>${a?"ЛЮБИМЫЕ РАСЫ":"FEATURED RACES"}</span><small>${a?"По числу сыгранных матчей":"By games played"}</small></header>${jl(t)}<div class="career-race-grid">${t?s.map((l,c)=>`<a href="${O("race",l.c)}" class="career-race"><span class="career-race-no">0${c+2}</span>${q(l.c,56)}<strong>${d(x(l.c))}</strong><span>${l.n} ${a?"игр":"games"} · ${Q(l.wr)} ${a?"побед":"wins"}</span><i><b style="width:${l.wr}%"></b></i></a>`).join(""):`<p class="muted">${a?"Расы появятся после матчей с полной статистикой.":"Races appear after games with full statistics."}</p>`}</div></div><div class="career-recent"><span>${a?"ПОСЛЕДНИЕ РЕЗУЛЬТАТЫ":"RECENT RESULTS"}</span>${r.length?Ar(r.slice().reverse()):"<small>—</small>"}</div></section>`}function Ss(e=""){let a=C==="ru";return`<details class="league-rewards" open><summary><span>${a?"Награды лиг MMR":"MMR league rewards"}</span><small>${a?"Эмблемы и оформление профиля":"Emblems and profile styles"} ↓</small></summary><p>${a?"Лига определяется текущим MMR. Её эмблема отображается рядом с ником, а цвет лиги оформляет профиль. W3Battle и W3Champions считаются отдельно.":"Your current MMR determines the emblem beside your name and profile frame color. W3Battle and W3Champions are counted separately."}</p><div class="league-rewards-grid">${ta.filter(t=>!e||t[0]===e).map((t,s)=>`<article data-league="${t[0]}">${ht({mmr:t[2]===-1/0?1199:t[2]})}<strong>${t[1]}</strong><span>${t[2]===-1/0?"до 1199":t[3]===1/0?"2400+":t[2]+"–"+(t[3]-1)} MMR</span><small>${["adept","master","grandmaster"].includes(t[0])?a?"Эмблема + огненная рамка":"Emblem + flame frame":a?"Эмблема + рамка профиля":"Emblem + profile frame"}</small></article>`).join("")}</div></details>`}function Kl(){let e=E.querySelector(".profile-favorite-stage"),a=Zr[e?.closest("[data-race]")?.dataset.race];if(!a)return;let t="/assets/chaos/profile-unit-v2.js",s=e.querySelector(".unit-status");function r(){s&&(s.textContent=C==="ru"?"3D-модель недоступна":"3D model unavailable")}import(t).then(o=>o.mount(e,a,C)).then(()=>{e.classList.contains("unit-ready")?s?.remove():r()}).catch(r)}fe.races=async function(e){e=ro.includes(e)?e:"races";let a=F.get("raceFaction")||"";if(E.innerHTML=`<div class="wrap"><main class="page">
    <header><h1>${n("races.title")}</h1><p>${n("races.sub")}</p></header>
    ${sd(e)}${e==="races"?'<div class="seg" id="rf"></div><div id="rg"></div>':'<div id="kb"></div>'}</main></div>`,e!=="races")return rd(e);let t=null;Le(!0).then(r=>{t=Xn(r).R,X.current==="races"&&s()}).catch(()=>{});function s(){p("#rf").innerHTML=[""].concat(sa).map(o=>`<button data-f="${o}" aria-pressed="${a===o}">${n(o?"factions."+o:"races.all")}</button>`).join(""),p("#rf").querySelectorAll("button").forEach(o=>o.onclick=()=>{a=o.dataset.f,F.set("raceFaction",a),s()});let r=(a?[a]:sa).map(o=>{let i=Object.entries(D.races).filter(([,l])=>l.f===o);return`<section style="margin-top:18px"><div class="sec-h"><h2>${n("factions."+o)}</h2></div><div class="races">${i.map(([l,c])=>{let u=t&&t[l];return`<a class="panel race" href="${O("race",l)}">${q(l,56)}<div><h3>${d(C==="ru"?c.ru:c.en)}</h3>
          <div class="sub"><span class="diff d-${d(c.diff)}">${d(C==="ru"&&D.diff_ru[c.diff]||c.diff)}</span>${C==="ru"?` · ${d(c.en)}`:""}</div>
          <div class="stat muted">${u?`<span>${u.picks} ${n("races.picks")}</span><span>${u.picks?Q(u.wr)+" "+n("races.wr"):""}</span>`:"&nbsp;"}</div></div></a>`}).join("")}</div></section>`}).join("");p("#rg").innerHTML=r}s()},fe.race=async function(e,a){e=zt(e);let t=D.races[e];if(!t){ve("/races");return}a=eo.includes(a)?a:"overview";let s=a==="overview"?O("race",e):O("race",e,a);re()!==s&&history.replaceState(history.state,"",s);let r=re(),o=()=>X.current==="race"&&re()===r,i=Xr(eo.map(c=>[c,n("kb.tab."+c),c==="overview"?O("race",e):O("race",e,c)]),a,x(e)),l=["Units","Buildings","Upgrades","Magic"].filter(c=>t.sec[c]&&t.sec[c].length);E.innerHTML=`<div class="wrap"><main class="page">
    <a href="/races" class="back">${n("races.back")}</a>
    <header class="racehead">${q(e,64)}<div><h1>${d(C==="ru"?t.ru:t.en)}</h1>
      <div class="muted">${d(n("factions."+t.f))} · ${n("races.diff")}: <span class="diff d-${d(t.diff)}">${d(C==="ru"&&D.diff_ru[t.diff]||t.diff)}</span>
      ${t.by?" · "+d(n("races.by",{a:t.by})):""}${t.rw?", "+d(n("races.rw",{a:t.rw})):""}</div></div></header>
    <div class="panel kv" id="rk">${["picks","wr","place","alive"].map(c=>`<div><b>—</b><span>${n("races.k."+c)}</span></div>`).join("")}</div>
    ${i}${a==="overview"?`<div class="panel"><p class="trait">${d(t.tr[C])}</p>
      <div class="cols">${l.map(c=>`<section><h3>${d((C==="ru"?{Units:"Юниты",Buildings:"Здания",Upgrades:"Улучшения",Magic:"Магия"}:{Units:"Units",Buildings:"Buildings",Upgrades:"Upgrades",Magic:"Magic"})[c])}</h3>
        <ul>${t.sec[c].map(u=>`<li>${d(el(u))}</li>`).join("")}</ul></section>`).join("")}</div>
    </div>`:""}
    ${a==="stats"?`<div class="grid2" id="rpop">${_()}</div>
    <section id="rmu"></section>
    <section><div class="sec-h"><h2>${n("races.recent")}</h2></div><div class="matches" id="rrec"></div></section>`:`<div id="kb"><p class="muted">${n("kb.loading")}</p></div>`}
  </main></div>`,a!=="stats"&&Ta(e).then(c=>{o()&&(p("#kb").innerHTML=ed(c,a)+`<p class="note">${n("kb.note",{v:d(c.version)})}</p>`)}).catch(()=>{o()&&(p("#kb").innerHTML=te())});try{let c=await Le(!0),u=Xn(c).R[e];if(!o()||(p("#rk").innerHTML=`<div><b>${u.picks}</b><span>${n("races.k.picks")}</span></div><div><b>${u.picks?Q(u.wr):"—"}</b><span>${n("races.k.wr")}</span></div>
      <div><b>${u.place?u.place.toFixed(2).replace(".",C==="ru"?",":"."):"—"}</b><span>${n("races.k.place")}</span></div><div><b>${u.alive?Ae(u.alive):"—"}</b><span>${n("races.k.alive")}</span></div>`,a!=="stats"))return;let g=c.filter(A=>A.hasStats).flatMap(A=>A.players.filter(b=>b.race===e).map(b=>({p:b,m:A}))),m=Pn(g.flatMap(A=>A.p.bonus)).slice(0,8),h=Pn(g.map(A=>A.p.aura)).slice(0,6),k=Pn(g.map(A=>A.p.ult)).slice(0,6),y=Pn(c.filter(A=>A.tl).flatMap(A=>{let b=A.players.find(M=>M.race===e);return b?A.tl.e.filter(M=>M[0]===b.slot&&M[1]==="HERO_BUY").map(M=>M[2]):[]})).slice(0,8),w=(A,b)=>`<section><div class="sec-h"><h2 style="font-size:1.3rem">${A}</h2></div><div class="panel">${b.length?Sr(b,b[0][1]):'<div class="empty">—</div>'}</div></section>`;p("#rpop").innerHTML=`<div class="stack">${w(n("races.pop.bonus"),m)}${w(n("races.pop.hero"),y)}</div>
      <div class="stack" style="align-content:start">${w(n("races.pop.aura"),h)}${w(n("races.pop.ult"),k)}</div>`,u.picks<10&&p("#rpop").insertAdjacentHTML("afterend",`<p class="note">${n("races.fewData")}</p>`);let{W:f,N:v}=gr(c),R=Object.keys(D.races).filter(A=>A!==e&&v[e+"|"+A]).map(A=>({c:A,n:v[e+"|"+A],w:f[e+"|"+A]||0})).map(A=>({...A,v:J(A.w,A.n)})),$=R.filter(A=>A.v>=50).sort((A,b)=>b.v-A.v||b.n-A.n).slice(0,5),L=R.filter(A=>A.v<50).sort((A,b)=>A.v-b.v||b.n-A.n).slice(0,5),U=A=>A.length?`<div class="bars">${A.map(b=>`<a class="bar" href="${O("race",b.c)}">${q(b.c,24)}<div class="name"><span>${d(x(b.c))}</span><span class="track"><i style="width:${b.v}%"></i></span></div><span class="v">${b.w}/${b.n}</span></a>`).join("")}</div>`:'<div class="empty">—</div>';p("#rmu").innerHTML=`<div class="sec-h"><h2>${n("races.vs")}</h2><span class="muted small">${n("races.vsHint")}</span></div>
      <div class="grid2"><div><h3 class="lbl" style="margin:0 0 8px">${n("races.vsGood")}</h3><div class="panel">${U($)}</div></div><div><h3 class="lbl" style="margin:0 0 8px">${n("races.vsBad")}</h3><div class="panel">${U(L)}</div></div></div>
      <div class="panel pad" style="margin-top:14px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span class="lbl">${n("stats.col.places")}</span>${wr(u.places)}<span class="muted small">${u.places.map((A,b)=>`${b+1}: ${A}`).join(" · ")}</span></div>`,p("#rrec").innerHTML=c.filter(A=>A.players.some(b=>b.race===e)).slice(0,6).map(ls).join("")||'<div class="panel empty">—</div>'}catch{a==="stats"&&o()&&(p("#rpop").innerHTML=te())}},fe.guide=async function(){let e=["about","start","modes","gold","cmd","rating","credits"],a=C==="ru"?["Об игре","Как начать","Режимы","Золото и здания","Команды","Рейтинг","Авторы"]:["About","Getting started","Modes","Gold and buildings","Commands","Rating","Credits"];E.innerHTML=`<div class="wrap"><main class="page">
    <header><h1>${n("guide.title")}</h1><p>${n("guide.sub")}</p></header>
    <div class="guide"><nav aria-label="${n("guide.title")}">${e.map((t,s)=>`<a href="#g-${t}" data-jump="g-${t}">${a[s]}</a>`).join("")}</nav>
    <article class="prose">${window.GUIDE[C]}</article></div>
  </main></div>`,E.querySelectorAll("[data-jump]").forEach(t=>t.onclick=s=>{s.preventDefault();let r=document.getElementById(t.dataset.jump);r&&r.scrollIntoView({behavior:"smooth",block:"start"})})};let ys="/assets/site-v1/art-6727a0ebdb47d520/kb",ws={files:{}},Qr=e=>e?`/assets/kb-v1/${encodeURIComponent(e.replace(/ /g,"-"))}`:ys;function qe(e,a=""){let t=a+"/"+e;return ws.files[t]||(ws.files[t]=window.fetch(Qr(a)+"/"+e+".json",{headers:{Accept:"application/json"}}).then(s=>{if(!s.ok)throw new Error("kb "+s.status);return s.json()}).then(s=>(s.base=Qr(a),s)).catch(s=>{throw delete ws.files[t],s}))}async function Ta(e,a=""){let t=await qe("index",a),s=t.races[e];if(!s)throw new Error("kb race "+e);return qe(s,a)}let _l=/<br\s*\/?>|<hr\s*\/?>|<span class="w3-colored" style="color:\s*#([0-9a-fA-F]{6})(?:[0-9a-fA-F]{2})?;?">|<span class="diff (added|removed)">|<\/span>|<[A-Za-z0-9|~]{4},[A-Za-z0-9]+>/gi;function an(e){e=String(e??"");let a="",t=0,s=0;for(let r of e.matchAll(_l)){a+=d(e.slice(s,r.index)),s=r.index+r[0].length;let o=r[0].toLowerCase();o.startsWith("<br")?a+="<br>":o.startsWith("<hr")?a+='<hr class="w3hr">':o==="</span>"?t>0&&(a+="</span>",t--):r[1]?(a+=`<span class="w3c" style="--c:#${r[1].toLowerCase()}">`,t++):r[2]?(a+=`<span class="cl-${r[2].toLowerCase()}">`,t++):a+="…"}return a+d(e.slice(s))+"</span>".repeat(t)}let ft=e=>String(e??"").replace(/<[^>]*>/g,"").replace(/\s+/g," ").trim(),ie=e=>ft(e&&e.name).replace(/\s*-?\s*\[(?:Level \d+|[^\]]{1,3})\]\s*$/i,"").replace(/\s*\[[^\]]{1,3}\]\s*$/,"").trim()||e&&e.id||"",cn=e=>e&&typeof e.hotkey=="string"&&/^[A-Z]$/i.test(e.hotkey.trim())?e.hotkey.trim().toUpperCase():"";function zl(e,a){let t=e&&e.icons||{};return t[a]?a:t[a+"-1"]?a+"-1":a}function We(e,a,t=40,s){let r=e&&e.icons||{},o=zl(e,a),i=r[o],l=d(s||a);if(!i||!e.sprite)return`<span class="kbi blank" style="width:${t}px;height:${t}px" role="img" aria-label="${l}" title="${l}">${d(Ua(s||a))}</span>`;let c=t/i[2],u=g=>+(g*c).toFixed(2)+"px";return`<span class="kbi" role="img" aria-label="${l}" title="${l}" style="width:${t}px;height:${t}px;background-image:url(${e.base||ys}/img/${d(e.key)}.webp);background-size:${u(e.sprite.w)} ${u(e.sprite.h)};background-position:-${u(i[0])} -${u(i[1])}"></span>`}let ne=e=>e==null||e===""||e===" - "||/NaN|undefined/.test(String(e))?"—":typeof e=="number"?Yl(Math.round(e*100)/100):d(String(e).trim());function Yl(e){return new Intl.NumberFormat($e(),{maximumFractionDigits:2}).format(e)}let Xe=(e,a)=>{let t=n("kb."+e+"."+a);return t==="kb."+e+"."+a?d(a):t};function bt(e,a=""){let t=(e||[]).filter(s=>s!=null);return t.length?(t.every(s=>s===t[0])?[t[0]]:t).map(s=>ne(s)+a).join(" / "):""}let un=(e,a)=>`<img class="kbsi${["atk","def","weapon","baseSpeed"].includes(e)?" kbsm":""}" src="/assets/site-v1/art-6727a0ebdb47d520/img/stat-${e}.png" alt="${d(a)}" title="${d(a)}">`;function Jl(e,a){let t=[],s=(r,o,i)=>t.push([a?un(r,o):o,i]);return e.cost&&s("cost",n("kb.s.cost"),ne(e.cost)),s("hp",n("kb.s.hp"),ne(e.hp)+(e.hpReg&&e.hpReg!==" - "&&+e.hpReg?` <span class="muted">+${ne(e.hpReg)} ${n("kb.s.reg")}</span>`:"")),e.mp!=null&&String(e.mp).trim()!=="-"&&ne(e.mp)!=="—"&&s("mp",n("kb.s.mp"),ne(e.mp)+(e.mpReg&&+e.mpReg?` <span class="muted">+${ne(e.mpReg)} ${n("kb.s.reg")}</span>`:"")),s("def",n("kb.s.def"),`${ne(e.def)} <span class="muted">${Xe("def",e.defType)}</span>`),e.atk&&String(e.atk).trim()!=="-"&&s("atk",n("kb.s.atk"),`${ne(e.atk)} <span class="muted">${Xe("atk",e.atkType)}</span>`),e.weaponType&&e.weaponType!=="_"&&s("weapon",n("kb.s.weapon"),Xe("weapon",e.weaponType)+(e.atkRange?` · ${n("kb.s.range")} ${ne(e.atkRange)}`:"")),e.atkBase&&s("baseSpeed",n("kb.s.baseSpeed"),ne(e.atkBase)+" "+n("kb.s.sec")),e.atkSpeed&&s("speed",n("kb.s.speed"),ne(e.atkSpeed)+" "+n("kb.s.sec")),e.bounty&&s("bounty",n("kb.s.bounty"),ne(e.bounty)),`<dl class="kbstats">${t.map(([r,o])=>`<div><dt>${r}</dt><dd>${o}</dd></div>`).join("")}</dl>`}function vt(e){let a=[],t=[],s=bt(e.cooldown),r=bt(e.cost),o=bt(e.area),i=bt(e.range);return s&&s!=="0"&&!/cooldown/i.test(e.description||"")&&a.push(`${un("time",n("kb.s.cd")).replace('class="kbsi"','class="kbsi kbsm kbinl"')} ${s} ${n("kb.s.sec")}`),r&&r!=="0"&&a.push(`${un("mana",n("kb.s.mana")).replace('class="kbsi"','class="kbsi kbsm kbinl"')} ${r}`),i&&i!=="0"&&t.push(`${un("weapon",n("kb.s.castRange")).replace('class="kbsi kbsm"','class="kbsi kbsm kbinl"')} ${i}`),o&&o!=="0"&&t.push(`${un("area",n("kb.s.area")).replace('class="kbsi"','class="kbsi kbsm kbinl"')} ${o}`),[a,t].filter(l=>l.length).map(l=>`<div class="kbmeta kbmline">${l.join(" · ")}</div>`).join("")}function Ca(e,a){if(!a||!a.name&&!a.description)return"";let t=a.name?ie(a):"";return`<li class="kbskill">${We(e,a.id,28,t)}<div>${t?`<b>${d(t)}</b>`:""}${cn(a)?` <kbd>${cn(a)}</kbd>`:""}
    ${a.description?`<div class="w3txt">${an(a.description)}</div>`:""}${vt(a)}</div></li>`}function Oe(e,a,t=""){return`<article class="kbcard">${We(e,a.id,48,ie(a))}<div class="kbbody">
    <h3>${d(ie(a))}${cn(a)?` <kbd>${cn(a)}</kbd>`:""}</h3>
    ${a.description?`<div class="w3txt">${an(a.description)}</div>`:""}${t}</div></article>`}function Zl(e,a){let t=(a||[]).filter(r=>r&&(r.name||r.description));if(!e.usedIds){e.usedIds=new Set;let r=(o,i)=>{if(Array.isArray(o))return o.forEach(l=>r(l,i));if(!(!o||typeof o!="object"||i==="spells")){typeof o.id=="string"&&e.usedIds.add(o.id);for(let[l,c]of Object.entries(o))r(c,l)}};r(e.data)}let s=t.filter(r=>e.usedIds.has(r.id));return s.length?s:t}function Ea(e,a,t){let s=Math.max((a.cost||[]).length,(a.timers||[]).length),r=[];for(let m=0;m<s;m++)r.push(`<td class="n">${ne(a.cost&&a.cost[m])}</td>`);let o=[];for(let m=0;m<s;m++)o.push(`<td class="n">${ne(a.timers&&a.timers[m])}</td>`);let i=un("cost",n("kb.s.gold")).replace('class="kbsi"','class="kbsi kbsm kbinl"'),l=un("time",n("kb.s.time")).replace('class="kbsi"','class="kbsi kbsm kbinl"'),c=s===1?`<div class="kbmeta">${i} ${ne(a.cost&&a.cost[0])}${a.timers&&a.timers.length?` · ${l} ${ne(a.timers[0])} ${n("kb.s.sec")}`:""}</div>`:"",u=s>1?`<div class="kbscroll"><table class="kbtbl kbupt"><thead><tr><th>${n("kb.s.lv")}</th>${Array.from({length:s},(m,h)=>`<th class="n">${h+1}</th>`).join("")}</tr></thead>
    <tbody><tr><th>${i}</th>${r.join("")}</tr>${a.timers&&a.timers.length?`<tr><th>${l}</th>${o.join("")}</tr>`:""}</tbody></table></div>`:"";if(t&&t.length)return Oe(e,a,c+u+`<ul class="kbskills kbgives">${t.map(m=>Ca(e,m)).join("")}</ul>`);let g=Zl(e,a.spells);return Oe(e,a,c+u+(g.length?`<details class="kbmore"><summary>${n("kb.h.skills")} (${g.length})</summary><ul class="kbskills">${g.map(m=>Ca(e,m)).join("")}</ul></details>`:""))}function He(e,a,t){return a?`<section class="kbsec"><div class="sec-h"><h2>${e}</h2>${t?`<span class="muted small">${t}</span>`:""}</div>${a}</section>`:""}let Ke=e=>e.length?`<div class="kbgrid">${e.join("")}</div>`:"";function Xr(e,a,t){return`<nav class="kbtabs" aria-label="${d(t)}">${e.map(([s,r,o])=>`<a href="${o}"${s===a?' aria-current="page"':""}>${r}</a>`).join("")}</nav>`}let eo=["overview","fort","towers","bonuses","units","heroes","stats"];function no(e){let a={};return[...Object.values(e.baseUpgrades||{}),...e.towerUpgrades||[],...e.magic||[]].forEach(t=>t&&t.id&&(a[t.id]=t)),a}function ao(e){if(!e||!e.length)return"";let a=(t,s)=>`<tr><th>${t}</th>${e.map(r=>`<td class="n">${s(r)}</td>`).join("")}</tr>`;return`<div class="kbscroll"><table class="kbtbl kblv"><thead><tr><th></th>${e.map(t=>`<th class="n">${d(ie(t))}</th>`).join("")}</tr></thead><tbody>
    ${a(n("kb.s.hp"),t=>ne(t.hp)+(t.hpReg&&+t.hpReg?`<small> +${ne(t.hpReg)}</small>`:""))}
    ${a(n("kb.s.def"),t=>`${ne(t.def)} <small>${Xe("def",t.defType)}</small>`)}
    ${a(n("kb.s.atk"),t=>`${ne(t.atk)} <small>${Xe("atk",t.atkType)}</small>`)}
    ${a(n("kb.s.range"),t=>ne(t.atkRange))}
    ${a(n("kb.s.speed"),t=>ne(t.atkSpeed))}
    ${e.some(t=>t.cost)?a(n("kb.s.cost"),t=>ne(t.cost)):""}
    ${a(n("kb.s.bounty"),t=>ne(t.bounty))}</tbody></table></div>`}function Da(e,a){let t=(a||[]).filter(s=>s&&(s.name||s.description));return t.length?`<ul class="kbskills">${t.map(s=>Ca(e,s)).join("")}</ul>`:""}function kt(e,a){let t=new Set,s=[];return(a||[]).forEach(r=>(r.skills||[]).forEach(o=>{let i=ie(o);o&&(o.name||o.description)&&!t.has(i)&&(t.add(i),s.push(o))})),Da(e,s)}function Ql(e,a,t){let s=(a||[]).filter(r=>t[r]);return s.length?`<div class="kbups"><span class="lbl">${n("kb.h.upgrades")}</span>${s.map(r=>We(e,r,28,ie(t[r]))).join("")}</div>`:""}function As(e,a,t,s){let r=(a.tags||[]).filter(i=>typeof i=="string"),o=(r.length?`<div class="kbmeta">${n("kb.s.tags")}: ${r.map(d).join(", ")}</div>`:"")+Ql(e,a.upgrades,t)+(Da(e,a.skills)?`<details class="kbmore"><summary>${n("kb.h.skills")}</summary>${Da(e,a.skills)}</details>`:"");return s?`<article class="kbcard kbunit">${We(e,a.id,48,ie(a))}<div class="kbbody">
    <h3>${d(ie(a))}${cn(a)?` <kbd>${cn(a)}</kbd>`:""}</h3>${to(a)}${$s(a)}${o}</div></article>`:Oe(e,a,Jl(a)+o)}function $s(e){let a=c=>c!=null&&String(c).trim()!=="-"&&ne(c)!=="—",t=c=>c&&c!==" - "&&+c?` <small>+${ne(c)}/${n("kb.s.sec")}</small>`:"",s=(c,u,g,m,h)=>`<div class="kbbar ${c}" title="${d(g)}">${ne(m)}${t(h)}</div>`,r=(c,u,g,m)=>`<div class="kbpair" title="${d(m||u)}">${un(c,u)}<span>${g}</span></div>`,o=c=>ne(c)+" "+n("kb.s.sec"),i=[a(e.atk)&&r("atk",n("kb.s.atk"),ne(e.atk),`${n("kb.s.atk")}: ${Xe("atk",e.atkType)}`),r("def",n("kb.s.def"),ne(e.def),`${n("kb.s.def")}: ${Xe("def",e.defType)}`),e.weaponType&&e.weaponType!=="_"&&r("weapon",n("kb.s.weapon"),`${ne(e.atkRange)}`,`${Xe("weapon",e.weaponType)} · ${n("kb.s.range")}`),(e.atkBase||e.str==null&&e.atkSpeed)&&r("baseSpeed",n("kb.s.baseSpeed"),o(e.atkBase||e.atkSpeed))].filter(Boolean).join(""),l=e.str==null?"":["str","agi","int"].map(c=>`<div class="kbattr${e.stat===c?" main":""}" title="${d(n("kb.s."+c)+(e.stat===c?" · "+n("kb.s.main"):""))}">${un(c,n("kb.s."+c))}<b>${ne(e[c])}<small>+${ne(e[c+"Lvl"])}</small></b></div>`).join("");return`<div class="kbhs"><div class="kbbars">${s("hp","hp",n("kb.s.hp"),e.hp,e.hpReg)}${a(e.mp)?s("mp","mp",n("kb.s.mp"),e.mp,e.mpReg):""}</div>
    <div class="kbpairs">${i}</div>${l?`<div class="kbattrs">${l}</div>`:""}</div>`}let Xl=/(?:<br\s*\/?>\s*)?<span class="w3-colored"[^>]*>\s*Roles?:\s*<\/span>(?:\s*<span class="w3-colored"[^>]*>[^<]*<\/span>)+\s*(?:<br\s*\/?>)?/i;function to(e){let a=String(e.description||""),t=Xl.exec(a),s=t?a.slice(0,t.index)+a.slice(t.index+t[0].length):a,r=(u,g,m)=>`<div class="kbhline" title="${d(g)}">${un(u,g)}<span>${m}</span></div>`,o=(t?`<div class="kbhline">${an(t[0].replace(/^(?:<br\s*\/?>\s*)+|(?:<br\s*\/?>\s*)+$/gi,""))}</div>`:"")+(e.cost?r("cost",n("kb.s.cost"),ne(e.cost)):"")+(e.bounty?r("bounty",n("kb.s.bounty"),ne(e.bounty)):""),i=/(?:<br\s*\/?>\s*){2,}/.exec(s),l=i?s.slice(0,i.index):s,c=i?s.slice(i.index+i[0].length):"";return s||o?`<div class="kbhdesc"><div class="w3txt">${an(l)}</div>${o?`<div class="w3txt kbhside">${o}</div>`:""}</div>${c?`<div class="w3txt kbhrest">${an(c)}</div>`:""}`:""}function so(e,a){let t=(a.skills||[]).filter(s=>s&&s.name);return`<article class="kbcard kbhero">${We(e,a.id,64,ie(a))}<div class="kbbody">
    <h3>${d(a.fullName?ft(a.fullName):ie(a))}${cn(a)?` <kbd>${cn(a)}</kbd>`:""}</h3>
    <div class="kbhcols"><div class="kbhtext">${to(a)}</div><div class="kbhnums">${$s(a)}
    ${t.length?`<details class="kbmore"><summary>${n("kb.h.skills")} (${t.length})</summary><ul class="kbskills">${t.map(s=>Ca(e,s)).join("")}</ul></details>`:""}</div></div></div></article>`}function ed(e,a){let t=e.data,s=no(t),r=t.buildings||{};if(a==="overview"){let o=[t.t1spell,t.t2spell].filter(i=>i&&i.name).map(i=>Oe(e,i,vt(i)));return He(n("kb.h.spells"),Ke(o))+He(n("kb.h.magic"),Ke((t.magic||[]).map(i=>Ea(e,i))))}if(a==="fort"){let o=r.fort||[];return He(n("kb.h.fortLv"),`<div class="panel">${ao(o)}</div>${kt(e,o)?`<div class="panel pad">${kt(e,o)}</div>`:""}`)+He(n("kb.h.auras"),Ke((t.auras||[]).map(i=>Oe(e,i))))+He(n("kb.h.baseUp"),Ke(Object.values(t.baseUpgrades||{}).map(i=>Ea(e,i))))}if(a==="towers"){let o=r.tower;return He(n("kb.h.tower"),o?Ke([As(e,o,s)]):"")+He(n("kb.h.towerUp"),Ke((t.towerUpgrades||[]).map(i=>Ea(e,i))))}if(a==="bonuses"){let o=(t.bonusBuildings||[]).map(l=>({bb:l,list:(t.bonuses||[]).filter(c=>c.buildingId===l.id)})).filter(l=>l.list.length),i=(t.bonuses||[]).filter(l=>!(t.bonusBuildings||[]).some(c=>c.id===l.buildingId));return He(n("kb.h.bonusBld"),o.map(l=>`<h3 class="kbsub">${We(e,l.bb.id,28,ie(l.bb))}${d(ie(l.bb))}</h3>${Ke(l.list.map(c=>Oe(e,c)))}`).join("")+(i.length?Ke(i.map(l=>Oe(e,l))):""))}if(a==="units"){let o=["melee","range","mage","siege","air","catapult"],i=t.units||{},l=r.barrack||[];return He(n("kb.h.barracks"),`<div class="panel">${ao(l)}</div>${kt(e,l)?`<div class="panel pad">${kt(e,l)}</div>`:""}`)+He(n("kb.h.units"),Ke(o.filter(c=>i[c]).concat(Object.keys(i).filter(c=>!o.includes(c))).map(c=>As(e,i[c],s))))}return a==="heroes"?He(n("kb.h.heroes"),`<div class="kbheroes">${(t.heroes||[]).map(o=>so(e,o)).join("")}</div>`):""}let ro=["races","artifacts","ultimates","misc"],oo=["normal","pierce","siege","magic","chaos","hero","spells"],io=["small","medium","large","fort","normal","hero","divine","none"],lo=[[70,"-10","",""],[80,"-20","",""],[90,"-30","+10%",""],[100,"-40","+20%","+30%"],[110,"-50","+30%","+60%"],[120,"-60","+40%","+90%"]];function nd(e){let a=e.data.items||[],t=Object.fromEntries(a.map(l=>[l.id,l])),s=e.data.combineMap||{},r={};Object.entries(s).forEach(([l,c])=>c.forEach(u=>u.forEach(g=>(r[g]=r[g]||new Set).add(l))));let o=l=>t[l]?`<span class="kbchip">${We(e,l,24,ie(t[l]))}${d(ie(t[l]))}</span>`:"",i=l=>Oe(e,l,(s[l.id]||[]).map(c=>`<div class="kbrec"><span class="lbl">${n("kb.h.recipes")}</span>${c.map(o).join('<span class="kbplus">+</span>')}</div>`).join("")+(r[l.id]?`<div class="kbrec"><span class="lbl">${n("kb.h.usedIn")}</span>${[...r[l.id]].map(o).join("")}</div>`:""));return[1,2,3,4].map(l=>He(n("kb.h.level",{n:l}),Ke(a.filter(c=>c.level===l).map(i)))).join("")}function ad(e){let a=e.data,t=a.requires||{};return He(n("kb.sec.ultimates"),Ke((a.pickers||[]).map(s=>{let r=Object.entries(s.requires||{}).map(([i,l])=>`<span class="kbchip">${d(t[i]||i)}${l>1?` × ${l}`:""}</span>`).join(""),o=(a.spells||{})[s.id]||[];return Oe(e,s,(r?`<div class="kbrec"><span class="lbl">${n("kb.h.requires")}</span>${r}</div>`:"")+(o.length?`<details class="kbmore"><summary>${n("kb.h.ultSpells")} (${o.length})</summary>${Da(e,o)}</details>`:""))})))}function td(e,a){let t=e.data,s=t.damage||{},r=f=>`<td class="n ${f>100?"kbgood":f<100?"kbbad":""}">${f==null?"—":f+"%"}</td>`,o=`<div class="panel"><div class="kbscroll"><table class="kbtbl"><thead><tr><th></th>${io.map(f=>`<th class="n">${Xe("def",f)}</th>`).join("")}</tr></thead>
    <tbody>${oo.filter(f=>s[f]).map(f=>`<tr><th>${Xe("atk",f)}</th>${s[f].map(r).join("")}</tr>`).join("")}</tbody></table></div></div>`,i=["melee","range","mage","siege","air","catapult","hero","su","tower","fort","barracks"],l=t.bounty||{},c=Object.keys(l).sort((f,v)=>sa.indexOf((D.races[f]||{}).f)-sa.indexOf((D.races[v]||{}).f)||x(f).localeCompare(x(v))),u=f=>Array.isArray(f)?f.length?f.map(ne).join(" / "):"—":ne(f),g=`<div class="panel"><div class="kbscroll"><table class="kbtbl"><thead><tr><th>${n("kb.h.race")}</th>${i.map(f=>`<th class="n">${n("kb.bounty."+f)}</th>`).join("")}</tr></thead>
    <tbody>${c.map(f=>`<tr><th><a href="${O("race",f)}">${d(x(f))}</a></th>${i.map(v=>`<td class="n">${u(l[f][v])}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`,m=`<div class="panel"><div class="kbscroll"><table class="kbtbl"><thead><tr><th>${n("kb.s.minute")}</th><th class="n">${n("kb.s.bArmor")}</th><th class="n">${n("kb.s.uMs")}</th><th class="n">${n("kb.s.uDmg")}</th></tr></thead>
    <tbody>${lo.map(f=>`<tr><th>${f[0]}</th>${f.slice(1).map(v=>`<td class="n">${v||"—"}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`,h={Q:1,E:2,W:3},k=t.shrines||[],y=[1,2,3].map(f=>{let v=k.filter(R=>h[cn(R)]===f);return v.length?`<h3 class="kbsub">${n("kb.h.tier",{n:f})}</h3>${Ke(v.map(R=>Oe(e,R,vt(R))))}`:""}).join(""),w=Ke((t.neutrals||[]).map(f=>Oe(e,f,Da(e,f.skills))));return He(n("kb.h.damage"),o,n("kb.h.damageHint"))+He(n("kb.h.triggers"),m,n("kb.h.triggersHint"))+He(n("kb.h.shrines"),y,n("kb.h.shrineTimes"))+He(n("kb.h.neutrals"),w)+He(n("kb.h.bounty"),g)}function sd(e){return Xr(ro.map(a=>[a,n("kb.sec."+a),a==="races"?"/races":O("races",a)]),e,n("nav.races"))}async function rd(e){let a=p("#kb");a.innerHTML=`<p class="muted">${n("kb.loading")}</p>`;try{let t=await qe(e);if(X.current!=="races")return;a.innerHTML=(e==="artifacts"?nd(t):e==="ultimates"?ad(t):td(t))+`<p class="note">${n("kb.note",{v:d(t.version)})}</p>`}catch{X.current==="races"&&(a.innerHTML=te())}}let be={period:"all",ver:"",items:"bonus",min:2,sort:"picks",isort:"picks",allItems:!1};function co(e){let a=D.codes[e]&&D.codes[e].d;return a&&a.split(`
`).map(t=>t.trim()).find(t=>t&&!/:$/.test(t)&&!/^\+?\d+ level of/i.test(t))||""}function od(e){let a=Date.now(),t=e.reduce((u,g)=>g.start&&g.start.slice(0,10)<u?g.start.slice(0,10):u,new Date(a).toISOString().slice(0,10)),s=Math.min(30,Math.round((Date.parse(new Date(a).toISOString().slice(0,10))-Date.parse(t))/Un)+1),r=Array.from({length:s},(u,g)=>new Date(a-(s-1-g)*Un).toISOString().slice(0,10)),o=["ladder","w3c"],i=Object.fromEntries(o.map(u=>[u,Object.fromEntries(r.map(g=>[g,0]))]));e.forEach(u=>{let g=(u.start||"").slice(0,10),m=gn(u);g in i[m]&&i[m][g]++});let l=(u,g)=>e.filter(m=>gn(m)===u&&a-m.t<g*Un),c=u=>{let g=l(u,30);return`<tr><th><i class="actdot ${u}"></i>${n("pool."+u)}</th><td class="n">${ge(i[u][r[r.length-1]])}</td><td class="n">${ge(l(u,7).length)}</td><td class="n">${ge(g.length)}</td>
      <td class="n">${ge(new Set(g.flatMap(m=>m.players.map(h=>h.tag))).size)}</td></tr>`};return`<div class="sec-h"><h2>${n("stats.act.title")}</h2><span class="muted small">${n("stats.act.hint")}</span></div>
    <div class="panel tablewrap"><table class="rtable"><thead><tr><th></th><th class="n">${n("stats.act.today")}</th><th class="n">${n("stats.act.d7")}</th><th class="n">${n("stats.act.d30")}</th><th class="n">${n("stats.act.players")}</th></tr></thead>
      <tbody>${o.map(c).join("")}</tbody></table></div>
    <div class="panel">${cl(r.map(u=>[Se(u+"T12:00:00Z",!1),i.ladder[u],i.w3c[u]]),n("stats.act.title"))}</div>`}fe.stats=async function(){E.innerHTML=`<div class="wrap"><main class="page">
    <header><h1>${n("stats.title")}</h1><p>${n("stats.sub")}</p></header>${ea()}
    <section id="sact"></section>
    ${Qe()}
    <div class="filters seg" id="sper"></div>
    <div id="sb">${_()}</div></main></div>`;let e,a;try{[e,a]=await Promise.all([Le(!0),hn()]),p("#sact").innerHTML=od(e),e=e.filter(st)}catch{p("#sb").innerHTML=te();return}let t=Date.now(),s=[...new Set(e.map(i=>i.ver).filter(Boolean))].sort().reverse();function r(){p("#sper").innerHTML=["all","30","7","1"].map(i=>`<button type="button" data-p="${i}" aria-pressed="${be.period===i}">${n("stats.period."+i)}</button>`).join("")+`<span class="sp"></span><label class="sr" for="sver">${n("match.version")}</label><select id="sver"><option value="">${n("matches.allVer")}</option>${s.map(i=>`<option value="${d(i)}">${d(i)}</option>`).join("")}</select>`,p("#sver").value=be.ver,p("#sper").querySelectorAll("[data-p]").forEach(i=>i.onclick=()=>{be.period=i.dataset.p,r(),o()}),p("#sver").onchange=i=>{be.ver=i.target.value,o()}}function o(){let i=e.filter(B=>(be.period==="all"||t-B.t<+be.period*Un)&&(!be.ver||B.ver===be.ver)),l=i.filter(B=>B.hasStats),c=l.map(B=>B.dur).filter(Boolean),u=c.length?c.reduce((B,W)=>B+W,0)/c.length:null,g=new Set(i.flatMap(B=>B.players.map(W=>W.tag))).size,{R:m,total:h}=Xn(i),k=l.flatMap(B=>B.players.filter(W=>W.race)),y=k.filter(B=>B.rerolls>0),w=k.filter(B=>!B.rerolls),f=B=>B.length?J(B.filter(W=>W.place===1).length,B.length):null,v=Pn(i.map(B=>(B.start||"").slice(0,10))).sort((B,W)=>B[0]<W[0]?-1:1),R=Array(24).fill(0);i.forEach(B=>{let W=new Date(B.t);isNaN(W)||R[W.getHours()]++});let $={};c.forEach(B=>{let W=Math.min(90,Math.floor(B/3e5)*5);$[W]=($[W]||0)+1});let L=Object.keys($).map(Number).sort((B,W)=>B-W),U=L.length?Array.from({length:(L[L.length-1]-L[0])/5+1},(B,W)=>[L[0]+W*5,$[L[0]+W*5]||0]):[],A=Pn(i.map(B=>B.status)),b=l.filter(B=>B.dur&&B.dur<5*6e4).length;p("#sb").innerHTML=`<div class="stack" style="gap:30px">
      <div class="panel kv k5"><div><b>${ge(i.length)}</b><span>${n("stats.k.matches")}</span></div><div><b>${ge(l.length)}</b><span>${n("stats.k.withStats")}</span></div>
        <div><b>${ge(g)}</b><span>${n("stats.k.players")}</span></div><div><b>${Ne(u)}</b><span>${n("stats.k.avg")}</span></div>
        <div><b>${k.length?Q(J(y.length,k.length)):"—"}</b><span>${n("stats.k.rerolls")}</span></div></div>
      ${l.length<100?`<p class="note">${n("stats.fewNote",{n:l.length})}</p>`:""}
      <section><div class="sec-h"><h2>${n("stats.raceTable")}</h2><span class="muted small">${n("stats.raceHint")}</span></div><div class="panel tablewrap" id="rt"></div></section>
      <section><div class="sec-h"><h2>${n("stats.matrix")}</h2><span class="muted small">${n("stats.matrixHint")}</span></div><div class="panel" id="mx"></div></section>
      <section><div class="sec-h"><h2>${n("stats.items")}</h2>
        <span class="seg" id="itabs">${["bonus","aura","ult"].map(B=>`<button type="button" data-i="${B}" aria-pressed="${be.items===B}">${n("stats.itab."+B)}</button>`).join("")}</span>
        <label class="small muted">${n("stats.minPicks")} <select id="imin">${[1,2,3,5,10].map(B=>`<option${be.min===B?" selected":""}>${B}</option>`).join("")}</select></label></div>
        <div class="panel tablewrap" id="it"></div></section>
      <div class="grid2">
        <section><div class="sec-h"><h2 class="h3">${n("stats.perDay")}</h2></div><div class="panel">${ot(v.map(([B,W])=>[Se(B+"T12:00:00Z",!1),W]),n("stats.perDay"))}</div></section>
        <section><div class="sec-h"><h2 class="h3">${n("stats.hours")}</h2></div><div class="panel">${ot(R.map((B,W)=>[String(W),B]),n("stats.hours"))}</div><p class="muted small">${n("stats.hoursNote")}</p></section>
      </div>
      <div class="grid2">
        <section><div class="sec-h"><h2 class="h3">${n("stats.durHist")}</h2></div><div class="panel">${ot(U.map(([B,W])=>[String(B),W]),n("stats.durHist"))}</div><p class="muted small">${n("stats.durNote")}${b?" "+n("stats.shortNote",{n:b}):""}</p></section>
        <section><div class="sec-h"><h2 class="h3">${n("stats.rerollT")}</h2></div><div class="panel kv k2">
          <div><b>${Q(f(y))}</b><span>${n("stats.rerollYes",{n:y.length})}</span></div><div><b>${Q(f(w))}</b><span>${n("stats.rerollNo",{n:w.length})}</span></div></div>
          <div class="sec-h" style="margin-top:22px"><h2 class="h3">${n("stats.status")}</h2></div><div class="panel pad chips">${A.map(([B,W])=>`<span>${rt(B)} <span class="num">${W}</span></span>`).join("")}</div></section>
      </div>
    </div>`;function M(){let B=Object.entries(m).sort((oe,G)=>{let S=oe[1],H=G[1];return be.sort==="wr"?(H.picks?H.ci[0]:-1)-(S.picks?S.ci[0]:-1)||H.picks-S.picks:be.sort==="place"?(S.place??9)-(H.place??9):be.sort==="alive"?(H.alive||0)-(S.alive||0):H.picks-S.picks}),W=(oe,G,S="")=>`<th class="n ${S}"><button class="sortb" data-sort="${oe}" aria-pressed="${be.sort===oe}">${G}${be.sort===oe?" ↓":""}</button></th>`;p("#rt").innerHTML=`<table class="rtable"><thead><tr><th>${n("stats.col.race")}</th>${W("picks",n("stats.col.picks"))}<th class="n hide-sm">${n("stats.col.share")}</th>
        ${W("wr",n("stats.col.wr"))}${W("place",n("stats.col.place"))}<th class="hide-sm">${n("stats.col.places")}</th>${W("alive",n("stats.col.alive"),"hide-sm")}</tr></thead><tbody>
        ${B.map(([oe,G])=>`<tr data-go="${O("race",oe)}" tabindex="0"><td><span class="who">${q(oe,24)}<b>${d(x(oe))}</b></span></td>
          <td class="n">${G.picks}</td><td class="n hide-sm">${Q(J(G.picks,h))}</td><td class="n">${yr(G.wr,G.ci,G.picks)}</td>
          <td class="n">${Zn(G.place)}</td><td class="hide-sm">${wr(G.places)}</td><td class="n hide-sm num">${G.alive?Ae(G.alive):"—"}</td></tr>`).join("")}</tbody></table>`,p("#rt").querySelectorAll("[data-sort]").forEach(oe=>oe.onclick=G=>{G.stopPropagation(),be.sort=oe.dataset.sort,M()})}function P(){let{W:B,N:W}=gr(i),oe=Object.entries(m).filter(([,G])=>G.picks>0).sort((G,S)=>S[1].picks-G[1].picks).map(([G])=>G);if(oe.length<2){p("#mx").innerHTML='<div class="empty">—</div>';return}p("#mx").innerHTML=`<div class="mxwrap"><table class="mx"><thead><tr><th></th>${oe.map(G=>`<th title="${d(x(G))}">${q(G,24)}</th>`).join("")}</tr></thead><tbody>
        ${oe.map(G=>`<tr><th title="${d(x(G))}">${q(G,24)}</th>${oe.map(S=>{if(G===S)return'<td class="self"></td>';let H=W[G+"|"+S]||0,T=B[G+"|"+S]||0;if(!H)return'<td class="none"></td>';let z=Math.round(T/H*100);return`<td style="--v:${z};--a:${Math.min(1,.35+H/8)}" title="${d(n("stats.mxCell",{a:x(G),b:x(S),w:T,n:H}))}">${z}</td>`}).join("")}</tr>`).join("")}</tbody></table></div>
        <div class="mxlegend muted small"><span class="sw lo"></span>${n("stats.mxLo")}<span class="sw hi"></span>${n("stats.mxHi")}<span>${n("stats.mxN")}</span></div>`}function V(){let B=at(i,be.items).filter(G=>G.picks>=be.min).sort((G,S)=>be.isort==="wr"?S.ci[0]-G.ci[0]||S.picks-G.picks:be.isort==="place"?G.place-S.place:S.picks-G.picks),W=(G,S)=>`<th class="n"><button class="sortb" data-isort="${G}" aria-pressed="${be.isort===G}">${S}${be.isort===G?" ↓":""}</button></th>`;p("#it").innerHTML=B.length?`<table><thead><tr><th>${n("stats.itab."+be.items)}</th>${W("picks",n("stats.col.picks"))}${W("wr",n("stats.col.wr"))}${W("place",n("stats.col.place"))}</tr></thead><tbody>
        ${B.slice(0,be.allItems?400:25).map(G=>`<tr><td><span class="who">${q(G.c,24)}<b>${d(x(G.c))}</b></span>${co(G.c)?`<div class="muted small clamp">${d(co(G.c))}</div>`:""}</td>
          <td class="n">${G.picks}</td><td class="n">${yr(G.wr,G.ci,G.picks)}</td><td class="n">${Zn(G.place)}</td></tr>`).join("")}</tbody></table>${B.length>25&&!be.allItems?`<div class="pager"><button id="iall">${n("stats.showAll",{n:B.length})}</button></div>`:""}`:`<div class="empty">${n("stats.noItems")}</div>`;let oe=p("#iall");oe&&(oe.onclick=()=>{be.allItems=!0,V()}),p("#it").querySelectorAll("[data-isort]").forEach(G=>G.onclick=()=>{be.isort=G.dataset.isort,V()})}p("#itabs").querySelectorAll("[data-i]").forEach(B=>B.onclick=()=>{be.items=B.dataset.i,p("#itabs").querySelectorAll("[data-i]").forEach(W=>W.setAttribute("aria-pressed",W===B)),V()}),p("#imin").onchange=B=>{be.min=+B.target.value,V()},M(),P(),V()}r(),o()};async function uo(e,a){let t=Ue.cur,s=Va(e,a)+"/"+t,r=po.cache.get(s);if(r&&Date.now()-r.fetchedAt<6e4)return r;let i=await(await Vn(`/season/standings?year=${e}&quarter=${a}&pool=${t}`,{cache:"no-store"})).json();if(!Array.isArray(i.players))throw new Error("invalid_season_response");if(i.policy&&(i.policy.minGames!==3||i.policy.tzOffsetHours!==0))throw new Error("unsupported_season_policy");if(!Number.isFinite(i.policy?.start))throw new Error("invalid_season_policy");let l={players:i.players,matches:i.matches,at:i.computedAt,start:i.policy.start,server:!0,fetchedAt:Date.now()};return po.cache.set(s,l),l}function Ms(e){let a=new Date(e+Ln.TZ_OFFSET_HOURS*36e5);return{y:a.getUTCFullYear(),q:Math.floor(a.getUTCMonth()/3)+1}}function Us(e,a){let t=Ln.TZ_OFFSET_HOURS*36e5;return{from:Date.UTC(e,(a-1)*3,1)-t,to:Date.UTC(a===4?e+1:e,a===4?0:a*3,1)-t}}let Va=(e,a)=>`${e}-Q${a}`,po={cache:new Map};function mo(e){let a=e.filter(r=>r.games>=Ln.MIN_GAMES).map(r=>({...r})),t=e.filter(r=>r.games<Ln.MIN_GAMES).map(r=>({...r,rank:null})),s=a.every(r=>Number.isInteger(r.rank));return a.sort((r,o)=>s?r.rank-o.rank:o.pts-r.pts),s||a.forEach((r,o)=>{r.rank=o&&r.pts===a[o-1].pts?a[o-1].rank:o+1}),t.sort((r,o)=>o.pts-r.pts||o.games-r.games),{q:a,nq:t}}function Rt(e){if(e<=0)return"0";let a=Math.floor(e/1e3),t=Math.floor(a/86400),s=Math.floor(a%86400/3600),r=Math.floor(a%3600/60),o=a%60;return n("season.left",{d:t,h:String(s).padStart(2,"0"),m:String(r).padStart(2,"0"),s:String(o).padStart(2,"0")})}let _e={data:null};async function go(){try{let e=await pe("/season/prizes",{headers:{Accept:"application/json"},cache:"no-cache"});if(e.ok){let a=await e.json();_e.data=a.prizes||{},Xt("season-prizes",a)}}catch{}}function Ls(e,a,t){let s=_e.data||{},r=a?Va(a,t):null;return(r&&Object.hasOwn(s,r)?s[r]:s.default)?.[e-1]||{text:"",skin:"",note:""}}let Hs=e=>e?{title:e,rarity:"",hero:""}:null,ho=(e,a,t)=>{let s=Ls(e,a??ee.y,t??ee.q),r=Hs(s.skin);return[s.text,r?r.title:""].filter(Boolean).join(" + ")||"—"},id=e=>{let a=Ls(e,ee.y,ee.q),t=Hs(a.skin);return a.text||(t?t.title:"—")};function fo(e,a,t){let s=Ls(e,a,t),r=Hs(s.skin);return`${s.text?`<b>${d(s.text)}</b>`:""}${r?`<span class="pskin ${r.rarity}">${q(r.hero,24)}<span>${d(r.title)}</span></span>`:""}${s.note?`<small class="muted">${d(s.note)}</small>`:""}${!s.text&&!r?"<b>—</b>":""}`}let ee={y:null,q:null};async function Wn(e){if(!e||!e.isConnected)return;let a=(ee.requestVersion||0)+1;ee.requestVersion=a;let t=En(),s=Ms(t);ee.y==null&&(ee.y=s.y,ee.q=s.q);let{from:r,to:o}=Us(ee.y,ee.q),i=t<r?"future":t>=o?"past":"live",l=Math.max(0,Math.min(100,(t-r)/(o-r)*100)),c=b=>new Intl.DateTimeFormat($e(),{day:"numeric",month:"long",timeZone:"UTC"}).format(new Date(b));if(e.innerHTML=`
    <div class="seasons">${[1,2,3,4].map(b=>{let M=Us(ee.y,b),P=t<M.from?"future":t>=M.to?"past":"live";return`<button type="button" class="sbtn ${P}" data-q="${b}" aria-pressed="${ee.q===b}"><b>${n("season.name",{q:b})}</b><span>${n("season.months."+b)}</span>${P==="live"?`<i class="livedot" title="${n("season.now")}"></i>`:""}</button>`}).join("")}
      <span class="syear"><button type="button" class="chipbtn" data-y="-1" aria-label="${ee.y-1}">‹</button><b class="num">${ee.y}</b><button type="button" class="chipbtn" data-y="1" aria-label="${ee.y+1}" ${ee.y>=s.y?"disabled":""}>›</button></span></div>
    <div class="panel shead">
      <div class="shead-t"><span class="eyebrow">${n(i==="live"?"season.now":i==="past"?"season.finished":"season.notYet")}</span>
        <h2>${n("season.name",{q:ee.q})} · ${ee.y}</h2><span class="muted">${c(r)} — ${c(o-1)}</span></div>
      ${i==="live"?`<div class="sprog"><span class="track big"><i style="width:${l}%"></i></span><div class="sprog-f"><b class="num">${Math.floor(l)}%</b><span id="scd" class="num">${Rt(o-t)}</span></div></div>`:""}
      <div class="prizes">${[1,2,3].map(b=>`<div class="prize p${b}"><span class="medal m${b}">${b}</span><div class="pbody"><span class="lbl">${n("season.place",{n:b})}</span>${fo(b,ee.y,ee.q)}</div></div>`).join("")}</div>
      <p class="muted small srule"></p>
    </div>
    <div id="sbody">${i==="future"?`<div class="panel empty">${n("season.futureNote",{d:c(r)})}</div>`:_()}</div>`,e.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{ee.q=+b.dataset.q,ee.allNq=!1,Wn(e)}),e.querySelectorAll("[data-y]").forEach(b=>b.onclick=()=>{ee.y+=+b.dataset.y,Wn(e)}),clearInterval(ee.timer),i==="live"&&(ee.timer=setInterval(()=>{let b=p("#scd");if(!b||X.current!=="ladder")return clearInterval(ee.timer);b.textContent=Rt(o-En())},1e3)),i==="future")return;let u,g;try{[u,g]=await Promise.all([uo(ee.y,ee.q),hn()])}catch{e.isConnected&&ee.requestVersion===a&&(e.querySelector("#sbody").innerHTML=te());return}if(!e.isConnected||ee.requestVersion!==a)return;let m=e.querySelector("#sbody");if(!m)return;let h=u.start;e.querySelector(".srule").textContent=n("season.rule",{s:h,n:Ln.MIN_GAMES});let k=new Map(g.map(b=>[b.tag.toLowerCase(),b])),y=b=>k.get(b.tag.toLowerCase()),w=b=>!ee.league||xn(y(b))===ee.league,{q:f,nq:v}=mo(u.players),R=f.filter(b=>ps(b.tag)&&w(b)),$=v.filter(b=>ps(b.tag)&&w(b));if(!f.length&&!v.length){m.innerHTML=`<div class="panel empty">${n("season.noGames")}</div>`;return}let L=i==="past"&&!ee.league&&R.length?`<div class="podium">${[2,1,3].map(b=>R[b-1]?`<a class="pod p${b}" href="${O("player",R[b-1].tag)}"><span class="medal m${b}">${b}</span><b>${Y(R[b-1].tag)}</b><span class="num">${Math.round(R[b-1].pts)}</span><span class="small muted">${d(ho(b))}</span></a>`:"").join("")}</div>`:"",U=(b,M)=>`<tr data-go="${O("player",b.tag)}" tabindex="0" class="${b.rank&&b.rank<=3?"prizezone":""}${b.rank?"":" unq"}${de()&&ue(de(),b.tag)?" mine":""}">
    <td class="rank r${b.rank||0}">${b.rank||"—"}</td>
    <td><span class="who league-player-inline">${ht(y(b))}<b>${Y(b.tag)}</b>${nn(b.tag)}<span class="tag">${dn(b.tag)}</span>${b.rank&&b.rank<=3?`<span class="pill prize-pill" title="${d(ho(b.rank))}">${d(id(b.rank))}</span>`:""}</span>
      ${b.rank?"":`<div class="muted small">${n("season.needMore",{n:Ln.MIN_GAMES-b.games})}</div>`}</td>
    <td class="hide-sm">${gs(b.tag)}</td>
    <td class="n mmr">${Math.round(b.pts)}</td>
    <td class="n"><span class="dm ${b.pts>h?"up":b.pts<h?"down":""}" title="${lt(b.pts-h)}">${ms(b.pts-h)}</span></td>
    <td class="n hide-sm">${b.games}</td>
    <td class="n wl"><span class="w">${b.wins}</span><span class="sep">–</span><span class="l">${b.losses}</span></td>
    <td class="n">${Q(J(b.wins,b.games))}</td></tr>`;m.innerHTML=`${L}<div class="filters">${_r("sl",ee.league||"")}</div>${ee.league==="unranked"?"":Ss(ee.league||"")}<p class="muted small">${$e().startsWith("ru")?"Лиги сайта по текущему MMR выбранного рейтинга. Места определяются итогами сезона.":"Site leagues use current MMR in the selected pool. Positions follow season standings."}</p>${Mr(f.concat(v))}<div class="panel tablewrap"><table class="stable"><thead><tr><th>#</th><th>${n("ladder.player")}</th><th class="hide-sm">${n("ladder.fav")}</th><th class="n">${n("season.pts")}</th><th class="n" title="${d(n("season.gainHint",{s:h}))}">${n("season.gain")}</th><th class="n hide-sm">${n("ladder.games")}</th><th class="n">${n("ladder.wl")}</th><th class="n">${n("ladder.wr")}</th></tr></thead>
    <tbody>${!R.length&&!$.length?`<tr><td colspan="8" class="empty">${n("ladder.none")}</td></tr>`:""}${R.map(U).join("")}${$.length?`<tr class="sep-row"><td colspan="8">${n("season.unqualified",{n:Ln.MIN_GAMES})} · ${$.length}</td></tr>`+$.slice(0,ee.allNq?$.length:15).map(U).join(""):""}</tbody></table>
    ${$.length>15&&!ee.allNq?`<div class="pager"><button id="snq">${n("stats.showAll",{n:$.length})}</button></div>`:""}</div>
    <p class="muted small">${n("season.based",{n:u.matches})}</p>`,Ur(m,()=>Wn(e)),e.querySelector("#sl").onchange=b=>{ee.league=b.target.value,ee.allNq=!1,Wn(e)};let A=p("#snq");A&&(A.onclick=()=>{ee.allNq=!0,Wn(e)})}let Ps={news:'<path d="M4 6h12v12H6a2 2 0 0 1-2-2zM16 9h4v7a2 2 0 0 1-2 2M7 9h6M7 12h6M7 15h4"/>',rules:'<path d="M7 4h10v16H7zM10 8h4M10 12h4M10 16h2"/>',talk:'<path d="M4 6h11v8H9l-3 3v-3H4zM15 10h5v7h-2v2l-3-2h-3v-3"/>',guide:'<path d="M5 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H5zM19 5h-4a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h4z"/>',balance:'<path d="M12 4v16M6 20h12M5 8h14M5 8l-3 6h6zM19 8l-3 6h6z"/>',replay:'<path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4M10 9v6l5-3z"/>',report:'<path d="M6 21V4M6 4h11l-2 4 2 4H6"/>',bug:'<path d="M9 8a3 3 0 0 1 6 0M8 9h8v5a4 4 0 0 1-8 0zM12 9v9M4 12h4M16 12h4M5 7l3 2M19 7l-3 2M5 18l3-2M19 18l-3-2"/>',offtop:'<path d="M5 15a7 7 0 0 1 14 0zM4 15h16M9 15v4M15 15v4M12 4v4"/>'},St=e=>`<span class="fico" aria-hidden="true"><svg viewBox="0 0 24 24">${Ps[e]||Ps.talk}</svg></span>`,Fe=e=>Mn(new Date(e).toISOString()),ra=e=>new Intl.DateTimeFormat($e(),{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(e)),oa=e=>n("forum.err."+e)!=="forum.err."+e?n("forum.err."+e):n("forum.err.other");function yt(e){let a=[],t=d(e).replace(/\[code\]([\s\S]*?)\[\/code\]/gi,(r,o)=>(a.push(o.replace(/^\n+|\n+$/g,"")),`\0${a.length-1}\0`)),s=r=>/^https?:\/\/[^\s<>"']+$/i.test(r)?r:null;t=t.replace(/\[url=([^\]\s]{4,300})\]([\s\S]*?)\[\/url\]/gi,(r,o,i)=>s(o)?`<a href="${o}" target="_blank" rel="noopener nofollow ugc">${i}</a>`:r).replace(/\[url\](https?:\/\/[^\s[<]{4,300})\[\/url\]/gi,(r,o)=>`<a href="${o}" target="_blank" rel="noopener nofollow ugc">${o}</a>`).replace(/(^|[\s(>])(https?:\/\/[^\s<[\]]{4,300})/g,(r,o,i)=>`${o}<a href="${i.replace(/[.,!?)]+$/,"")}" target="_blank" rel="noopener nofollow ugc">${i.replace(/[.,!?)]+$/,"")}</a>${i.match(/[.,!?)]+$/)?i.match(/[.,!?)]+$/)[0]:""}`);for(let[r,o]of[["b","strong"],["i","em"],["u","u"],["s","s"]])t=t.replace(new RegExp(`\\[${r}\\]([\\s\\S]*?)\\[\\/${r}\\]`,"gi"),`<${o}>$1</${o}>`);for(let r=0;r<6;r++){let o=t;if(t=t.replace(/\[quote(?:=([^\]\n]{1,40}))?\]((?:(?!\[quote)[\s\S])*?)\[\/quote\]/gi,(i,l,c)=>`<blockquote class="fq">${l?`<cite>${l} ${n("forum.wrote")}</cite>`:""}${c.replace(/^\n+|\n+$/g,"")}</blockquote>`).replace(/\[spoiler(?:=([^\]\n]{1,60}))?\]((?:(?!\[spoiler)[\s\S])*?)\[\/spoiler\]/gi,(i,l,c)=>`<details class="fsp"><summary>${l||n("forum.spoiler")}</summary><div>${c.replace(/^\n+|\n+$/g,"")}</div></details>`),t===o)break}return t=t.replace(/(^|[\s(>])((?:(?:w3c|w3champions?|custom)(?:\s+game)?\s*:?\s*)?#\d{1,6})\b/gi,(r,o,i,l,c)=>{let u=La(i),m=!(u?.src==="bot"&&/\b(?:w3c|w3champions?|custom)(?:\s+game)?\W*$/i.test(c.slice(0,l)+o))&&K.list&&K.list.find(h=>Xa(h,u));return m?`${o}<a href="${O("match",m.id)}" class="fgame">${i}</a>`:r}),t=t.replace(/\n/g,"<br>").replace(/(<\/(?:blockquote|details)>)(?:<br>){1,2}/g,"$1"),t.replace(/\u0000(\d+)\u0000/g,(r,o)=>`<pre class="fcode">${a[+o]}</pre>`)}async function ze(e,a){let t=e.includes("?")?"&":"?",s=await pe("/forum/"+e+(a?"":t+"lang="+C),a?{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(a)}:{headers:{Accept:"application/json"},cache:"no-cache"}),r=null;try{r=await s.json()}catch{}if(!s.ok||!r){let o=new Error(r&&r.error||(s.status===404&&!r?"no_service":"other"));throw o.status=s.status,o}return r}let On=(...e)=>`<nav class="fcrumbs" aria-label="${n("forum.crumbs")}"><a href="/forum">${n("nav.forum")}</a>${e.map(([a,t])=>`<span aria-hidden="true">›</span>${t?`<a href="${t}">${d(a)}</a>`:`<span>${d(a)}</span>`}`).join("")}</nav>`,ia=e=>`<a class="fwho" href="${O("player",e)}">${Y(e)}</a>${nn(e)}`;function la(e,a,t){if(a<=1)return"";let s=[...new Set([1,a,e-2,e-1,e,e+1,e+2].filter(i=>i>=1&&i<=a))].sort((i,l)=>i-l),r="",o=0;return s.forEach(i=>{i-o>1&&(r+='<span class="muted">…</span>'),r+=i===e?`<span class="on" aria-current="page">${i}</span>`:`<a href="${t(i)}">${i}</a>`,o=i}),`<div class="pager fpager">${e>1?`<a href="${t(e-1)}" aria-label="${n("ladder.prev")}">‹</a>`:""}${r}${e<a?`<a href="${t(e+1)}" aria-label="${n("ladder.next")}">›</a>`:""}</div>`}function Ga(e){return e&&e.message==="no_service"?`<div class="panel empty">${n("forum.noService")}</div>`:e&&e.status===404?`<div class="panel empty">${n("forum.notFound")} <a href="/forum">${n("forum.toIndex")}</a></div>`:te()}let wt=()=>"";function At(e){return ae.available?`<div class="panel flogin"><p>${e||n("forum.loginToWrite")}</p>${vn()}</div>`:""}function Bs(e,a={}){let t=[["b","B",n("forum.tb.b")],["i","I",n("forum.tb.i")],["u","U",n("forum.tb.u")],["s","S",n("forum.tb.s")],["quote","❝",n("forum.tb.quote")],["spoiler","▸",n("forum.tb.spoiler")],["url","🔗",n("forum.tb.url")],["code","{ }",n("forum.tb.code")]];return`<div class="fed" data-ed="${e}">
    ${a.title!=null?`<label class="sr" for="${e}-t">${n("forum.title")}</label><input id="${e}-t" class="ftitle" maxlength="100" placeholder="${n("forum.titlePh")}" value="${d(a.title)}">`:""}
    <div class="fbar" role="toolbar" aria-label="${n("forum.format")}">${t.map(([s,r,o])=>`<button type="button" data-tag="${s}" title="${d(o)}" aria-label="${d(o)}" class="tb-${s}">${r}</button>`).join("")}
      <span class="sp"></span><button type="button" class="chipbtn" data-prev aria-pressed="false">${n("forum.preview")}</button></div>
    <label class="sr" for="${e}-x">${n("forum.text")}</label><textarea id="${e}-x" rows="${a.rows||7}" maxlength="8000" placeholder="${n("forum.textPh")}">${d(a.text||"")}</textarea>
    <div class="fpv post-body" hidden></div>
    <div class="fedf"><span class="muted small" data-cnt></span><span class="ferr" role="alert"></span>${a.cancel?`<button type="button" class="btn ghost2" data-cancel>${n("forum.cancel")}</button>`:""}<button type="button" class="btn primary" data-send>${a.submit||n("forum.send")}</button></div>
  </div>`}function Ts(e,a,t){let s=e.querySelector("textarea"),r=e.querySelector(".fpv"),o=e.querySelector("[data-cnt]"),i=e.querySelector(".ferr"),l=e.querySelector(".ftitle"),c=()=>{o.textContent=`${s.value.length} / 8000`};s.addEventListener("input",c),c(),e.querySelectorAll("[data-tag]").forEach(h=>h.onclick=()=>{let k=h.dataset.tag,y=s.selectionStart,w=s.selectionEnd,f=s.value.slice(y,w),v=`[${k}]`,R=`[/${k}]`,$=f;k==="url"&&(v=`[url=${f&&/^https?:\/\//.test(f)?f:"https://"}]`,$=f&&!/^https?:\/\//.test(f)?f:n("forum.linkText")),s.setRangeText(v+$+R,y,w,"select"),s.setSelectionRange(y+v.length,y+v.length+$.length),s.focus(),c()}),s.addEventListener("keydown",h=>{(h.ctrlKey||h.metaKey)&&h.key==="Enter"&&e.querySelector("[data-send]").click(),(h.ctrlKey||h.metaKey)&&/^[biu]$/i.test(h.key)&&(h.preventDefault(),e.querySelector(`[data-tag="${h.key.toLowerCase()}"]`).click())});let u=e.querySelector("[data-prev]");u.onclick=()=>{let h=u.getAttribute("aria-pressed")!=="true";u.setAttribute("aria-pressed",h),r.hidden=!h,s.hidden=h,h&&(r.innerHTML=s.value.trim()?yt(s.value):`<span class="muted">${n("forum.empty")}</span>`)};let g=e.querySelector("[data-send]");g.onclick=async()=>{if(i.textContent="",l&&l.value.trim().length<3){i.textContent=oa("short_title"),l.focus();return}if(s.value.trim().length<2){i.textContent=oa("empty"),s.focus();return}g.disabled=!0;try{await a({title:l?l.value:void 0,text:s.value})}catch(h){i.textContent=oa(h.message)}finally{g.disabled=!1}};let m=e.querySelector("[data-cancel]");return m&&t&&(m.onclick=t),{ta:s,insert(h){let k=s.value&&!s.value.endsWith(`
`)?`
`:"";s.value+=k+h,s.focus(),s.setSelectionRange(s.value.length,s.value.length),c()}}}async function ld(){E.innerHTML=`<div class="wrap"><main class="page forum">
    <header class="fhead"><div><h1>${n("forum.title")}</h1><p>${n("forum.sub")}</p></div>
      <form class="fsearch" id="fsf" role="search"><label class="sr" for="fq">${n("forum.search")}</label><input id="fq" type="search" placeholder="${n("forum.search")}" autocomplete="off"><button class="btn ghost2" type="submit">${n("forum.find")}</button></form></header>
    ${wt()}<div id="fbody">${_()}</div></main></div>`,p("#fsf").onsubmit=s=>{s.preventDefault();let r=p("#fq").value.trim();r&&ve(O("forum","search",r))};let e;try{await je().catch(()=>null),e=await ze("index")}catch(s){p("#fbody").innerHTML=Ga(s);return}if(X.current!=="forum")return;let a=s=>`<tr data-go="${O("forum","s",s.id)}" tabindex="0">
      <td class="fic">${St(s.icon)}</td>
      <td><a class="fsec" href="${O("forum","s",s.id)}">${d(s.title)}</a>${s.ro?` <span class="pill">${n("forum.ro")}</span>`:""}<div class="muted small">${d(s.desc)}</div>
        <div class="muted small show-sm">${n("forum.nTopics",{n:s.topics})} · ${n("forum.nPosts",{n:s.posts})}</div></td>
      <td class="n hide-sm"><b class="num">${s.topics}</b><div class="muted small">${n("forum.topics")}</div></td>
      <td class="n hide-sm"><b class="num">${s.posts}</b><div class="muted small">${n("forum.posts")}</div></td>
      <td class="flast hide-sm">${s.last?`<a href="${O("forum","t",s.last.topic,"p"+s.last.post)}" class="ell">${d(s.last.title)}</a><div class="muted small">${ia(s.last.bt)} · ${Fe(s.last.at)}</div>`:`<span class="muted small">${n("forum.noTopics")}</span>`}</td></tr>`,t=e.online||{users:[],guests:0};p("#fbody").innerHTML=`${e.cats.map(s=>`<section class="panel fcat"><h2 class="fcat-h">${d(s.title)}</h2><div class="tablewrap"><table class="ftable">${s.sections.map(a).join("")}</table></div></section>`).join("")}
    <div class="grid2 fside">
      <section class="panel fbox"><h2>${n("forum.latest")}</h2>${e.latest.length?`<ol class="flatest">${e.latest.map(s=>`<li><a href="${O("forum","t",s.topic,"p"+s.post)}" class="ell">${s.first?"":`<span class="muted">${n("forum.re")}</span> `}${d(s.title)}</a><span class="muted small">${ia(s.bt)} · ${Fe(s.at)}</span></li>`).join("")}</ol>`:`<p class="muted">${n("forum.noPosts")}</p>`}</section>
      <section class="panel fbox"><h2>${n("forum.stats")}</h2>
        <div class="fstats"><div><b class="num">${e.stats.topics}</b><span>${n("forum.topics")}</span></div><div><b class="num">${e.stats.posts}</b><span>${n("forum.posts")}</span></div><div><b class="num">${e.stats.members}</b><span>${n("forum.members")}</span></div></div>
        <h3>${n("forum.onlineNow")}</h3><p class="fonline">${t.users.length?t.users.map(ia).join(", "):`<span class="muted">${n("forum.nobody")}</span>`}${t.guests?` <span class="muted">${n("forum.andGuests",{n:t.guests})}</span>`:""}</p>
        ${e.me?"":At()}</section>
    </div>`}async function dd(e,a){E.innerHTML=`<div class="wrap"><main class="page forum">${_()}</main></div>`;let t;try{await je().catch(()=>null),t=await ze(`section?id=${encodeURIComponent(e)}&page=${a}`)}catch(i){p("main").innerHTML=On()+Ga(i);return}if(X.current!=="forum")return;let s=t.me&&(!t.section.ro||t.me.admin),r=i=>O("forum","s",e,i),o=i=>{let l=Math.ceil((i.replies+1)/20);return`<tr data-go="${O("forum","t",i.id)}" tabindex="0" class="${i.pinned?"fpin":""}">
      <td class="fic">${i.pinned?'<span class="fst pin" title="'+n("forum.pinned")+'">📌</span>':i.locked?'<span class="fst lock" title="'+n("forum.locked")+'">🔒</span>':'<span class="fst"></span>'}</td>
      <td><a class="ftopic" href="${O("forum","t",i.id)}">${d(i.title)}</a>${i.locked&&i.pinned?' <span class="fst lock" title="'+n("forum.locked")+'">🔒</span>':""}
        <div class="muted small">${ia(i.bt)} · ${Fe(i.at)}${l>1?` · ${n("forum.pages")}: ${Array.from({length:Math.min(l,4)},(c,u)=>`<a href="${O("forum","t",i.id,u+1)}">${u+1}</a>`).join(" ")}${l>4?` … <a href="${O("forum","t",i.id,l)}">${l}</a>`:""}`:""}</div></td>
      <td class="n"><b class="num">${i.replies}</b><div class="muted small hide-sm">${n("forum.replies")}</div></td>
      <td class="flast hide-sm">${i.last?`<span class="small">${ia(i.last.bt)}</span><div class="muted small"><a href="${O("forum","t",i.id,"p"+i.last.id)}">${Fe(i.last.at)}</a></div>`:""}</td></tr>`};p("main").innerHTML=`${On([t.section.title])}
    <header class="fhead"><div class="fsech">${St(t.section.icon)}<div><h1>${d(t.section.title)}</h1><p>${d(t.section.desc)}</p></div></div>
      ${s?`<a class="btn primary" href="${O("forum","new",e)}">+ ${n("forum.newTopic")}</a>`:""}</header>
    ${wt()}
    ${!t.me&&!t.section.ro?At(n("forum.loginToTopic")):""}
    ${t.section.ro&&!(t.me&&t.me.admin)?`<p class="muted small">${n("forum.roNote")}</p>`:""}
    <div class="panel tablewrap">${t.topics.length?`<table class="ftable ftopics"><thead><tr><th></th><th>${n("forum.topic")}</th><th class="n">${n("forum.replies")}</th><th class="hide-sm">${n("forum.lastPost")}</th></tr></thead><tbody>${t.topics.map(o).join("")}</tbody></table>`:`<div class="empty">${n("forum.noTopicsYet")}</div>`}</div>
    ${la(t.page,t.pages,r)}`}async function Cs(e,a){E.innerHTML=`<div class="wrap"><main class="page forum">${_()}</main></div>`;let t=/^p\d+$/.test(a||"")?+a.slice(1):0,s=t?1:+a||1,r;try{[r]=await Promise.all([ze(`topic?id=${e}&page=${s}${t?"&post="+t:""}`),je().catch(()=>null),Le(!0).then(ct).catch(()=>null)])}catch(v){p("main").innerHTML=On()+Ga(v);return}if(X.current!=="forum")return;document.title=`${r.topic.title} — ${n("nav.forum")} — W3Battle`;let o=r.topic,i=r.me,l=i&&i.admin,c=v=>i&&ue(i.battletag,v),u=v=>Date.now()-v<(r.editMinutes||1440)*6e4,g=(v,R)=>{let $=Me&&Me.find(A=>ue(A.tag,v)),L=kn&&kn.get(v.toLowerCase()),U=L?Object.entries(L).sort((A,b)=>b[1].n-A[1].n)[0]:null;return`<aside class="fauth">${zr(v,U?[{c:U[0]}]:null)}
      <div class="fauth-n">${ia(v)}</div>
      ${R&&(R.role||R.admin)?ca(R.role||"moderator"):""}
      <dl>${$?`<div><dt>MMR</dt><dd class="num">${$.mmr}</dd></div><div><dt>${n("ladder.rank")}</dt><dd class="num">#${$.rank}</dd></div>`:""}
        <div><dt>${n("forum.posts")}</dt><dd class="num">${R?R.posts:"—"}</dd></div>
        ${R&&R.since?`<div><dt>${n("forum.since")}</dt><dd>${Se(new Date(R.since).toISOString(),!1)}</dd></div>`:""}</dl></aside>`},m=v=>`<article class="panel fpost${v.id===t?" fhl":""}" id="fp-${v.id}" data-pid="${v.id}">
      ${g(v.bt,r.authors[v.bt.toLowerCase()])}
      <div class="fmain"><header class="fph"><span class="muted small" title="${d(ra(v.at))}">${Fe(v.at)}</span>${v.edited?`<span class="muted small">· ${n("forum.edited")}</span>`:""}<a class="fpn muted small" href="${O("forum","t",o.id,"p"+v.id)}">#${v.n}</a></header>
        <div class="post-body">${yt(v.text)}</div>
        ${(()=>{let R=[i&&(!o.locked||l)?`<button type="button" class="linkbtn" data-q="${v.id}">${n("forum.quote")}</button>`:"",i&&(l||c(v.bt)&&u(v.at))?`<button type="button" class="linkbtn" data-e="${v.id}">${n("forum.edit")}</button>`:"",i&&(l||c(v.bt)&&u(v.at)&&v.id!==o.first)?`<button type="button" class="linkbtn danger" data-d="${v.id}">${v.id===o.first?n("forum.delTopic"):n("forum.delete")}</button>`:""].join("");return R?`<footer class="fpf">${R}</footer>`:""})()}</div></article>`,h=v=>O("forum","t",o.id,v),k=l?(await ze("index").catch(()=>({cats:[]}))).cats.flatMap(v=>v.sections):[];p("main").innerHTML=`${On([r.section.title,O("forum","s",r.section.id)],[o.title])}
    <header class="fhead ftop"><h1>${o.pinned?'<span class="fst pin" title="'+n("forum.pinned")+'">📌</span> ':""}${o.locked?'<span class="fst lock" title="'+n("forum.locked")+'">🔒</span> ':""}${d(o.title)}</h1>
      <span class="muted small">${n("forum.nPosts",{n:r.total})}</span></header>
    ${wt()}
    ${l?`<div class="fmod panel"><b class="small">${n("forum.modTools")}</b>
      <button type="button" class="chipbtn" data-m="${o.pinned?"unpin":"pin"}">${o.pinned?n("forum.unpin"):n("forum.pin")}</button>
      <button type="button" class="chipbtn" data-m="${o.locked?"unlock":"lock"}">${o.locked?n("forum.unlock"):n("forum.lock")}</button>
      <label class="small">${n("forum.moveTo")} <select id="fmv">${k.map(v=>`<option value="${v.id}"${v.id===o.sec?" selected":""}>${d(v.title)}</option>`).join("")}</select></label>
      <button type="button" class="chipbtn danger" data-m="delete">${n("forum.delTopic")}</button></div>`:""}
    ${la(r.page,r.pages,h)}
    <div class="fposts">${r.posts.map(m).join("")}</div>
    ${la(r.page,r.pages,h)}
    <section id="freply">${o.locked&&!l?`<div class="panel empty">🔒 ${n("forum.lockedNote")}</div>`:i?`<div class="panel"><h2 class="fr-h">${n("forum.reply")}</h2>${Bs("fr",{submit:n("forum.send")})}</div>`:At()}</section>`;let y=v=>{v?ve(O("forum","t",o.id,"p"+v)):Cs(e,a)},w=p("#freply [data-ed]")?Ts(p("#freply [data-ed]"),async v=>{let R=await ze("reply",{topic:o.id,text:v.text});re()===O("forum","t",o.id,"p"+R.post)?Cs(e,"p"+R.post):y(R.post)}):null;E.querySelectorAll("[data-q]").forEach(v=>v.onclick=()=>{let R=r.posts.find(U=>U.id===+v.dataset.q);if(!w)return;let $=String(window.getSelection?window.getSelection():"").trim(),L=$&&v.closest(".fpost").contains(window.getSelection().anchorNode)?$:R.text.replace(/\[quote(=[^\]]*)?\][\s\S]*?\[\/quote\]\s*/gi,"").trim().slice(0,600);w.insert(`[quote=${Y(R.bt)}]${L}[/quote]
`),p("#freply").scrollIntoView({behavior:"smooth",block:"center"})}),E.querySelectorAll("[data-e]").forEach(v=>v.onclick=()=>{let R=r.posts.find(b=>b.id===+v.dataset.e),$=v.closest(".fmain"),L=$.querySelector(".post-body"),U=$.querySelector(".fpf");L.hidden=!0,U.hidden=!0;let A=document.createElement("div");A.innerHTML=Bs("fe"+R.id,{text:R.text,title:R.id===o.first?o.title:void 0,submit:n("forum.save"),cancel:!0,rows:8}),$.appendChild(A),Ts(A.firstElementChild,async b=>{await ze("edit",{post:R.id,text:b.text,title:b.title}),y()},()=>{A.remove(),L.hidden=!1,U.hidden=!1})}),E.querySelectorAll("[data-d]").forEach(v=>v.onclick=async()=>{let R=+v.dataset.d,$=R===o.first;if(v.dataset.sure!=="1"){v.dataset.sure="1",v.textContent=n("forum.sure"),setTimeout(()=>{v.isConnected&&(v.dataset.sure="",v.textContent=n($?"forum.delTopic":"forum.delete"))},4e3);return}try{(await ze("delete",{post:R})).topicDeleted?ve(O("forum","s",o.sec)):y()}catch(L){v.textContent=oa(L.message)}}),E.querySelectorAll("[data-m]").forEach(v=>v.onclick=async()=>{let R=v.dataset.m;if(R==="delete"&&v.dataset.sure!=="1"){v.dataset.sure="1",v.textContent=n("forum.sure");return}try{await ze("mod",{topic:o.id,action:R}),R==="delete"?ve(O("forum","s",o.sec)):y()}catch($){v.textContent=oa($.message)}});let f=p("#fmv");if(f&&(f.onchange=async()=>{try{await ze("mod",{topic:o.id,action:"move",sec:f.value}),y()}catch{}}),t){let v=p("#fp-"+t);v&&setTimeout(()=>v.scrollIntoView({block:"start"}),30)}}async function cd(e){E.innerHTML=`<div class="wrap"><main class="page forum">${_()}</main></div>`;let a;try{a=await ze("index")}catch(l){p("main").innerHTML=On()+Ga(l);return}let t=a.cats.flatMap(l=>l.sections),s=a.me&&a.me.admin,r=t.find(l=>l.id===e),o=t.filter(l=>!l.ro||s);p("main").innerHTML=`${On(...r?[[r.title,O("forum","s",r.id)]]:[],[n("forum.newTopic")])}
    <header class="fhead"><h1>${n("forum.newTopic")}</h1></header>${wt()}
    ${a.me?`<div class="panel fnew"><label class="small" for="fsec">${n("forum.section")}</label>
      <select id="fsec">${o.map(l=>`<option value="${l.id}"${l.id===e?" selected":""}>${d(l.title)}</option>`).join("")}</select>
      ${Bs("fn",{title:"",rows:12,submit:n("forum.create")})}
      <p class="muted small">${n("forum.hint")}</p></div>`:At(n("forum.loginToTopic"))}`;let i=p("main [data-ed]");i&&Ts(i,async l=>{let c=await ze("new",{sec:p("#fsec").value,title:l.title,text:l.text});ve(O("forum","t",c.topic))})}async function ud(e){E.innerHTML=`<div class="wrap"><main class="page forum">${On([n("forum.search")])}
    <header class="fhead"><h1>${n("forum.searchT")}</h1><form class="fsearch" id="fsf" role="search"><label class="sr" for="fq">${n("forum.search")}</label><input id="fq" type="search" value="${d(e||"")}" autocomplete="off"><button class="btn ghost2" type="submit">${n("forum.find")}</button></form></header>
    <div id="fres">${_()}</div></main></div>`,p("#fsf").onsubmit=t=>{t.preventDefault();let s=p("#fq").value.trim();s&&ve(O("forum","search",s))};let a;try{a=await ze("search?q="+encodeURIComponent(e||""))}catch(t){p("#fres").innerHTML=Ga(t);return}p("#fres").innerHTML=a.results.length?`<p class="muted small">${n("forum.found",{n:a.results.length})}</p><div class="fresults">${a.results.map(t=>`<a class="panel fres" href="${O("forum","t",t.topic,"p"+t.post)}"><b>${d(t.title)}</b><span class="muted small">${d(t.secTitle)} · ${Y(t.bt)} · ${Fe(t.at)}</span><span class="small">${d(t.snip)}</span></a>`).join("")}</div>`:`<div class="panel empty">${n("forum.nothing")}</div>`}fe.forum=function(e,a,t){return e==="s"&&a?dd(a,+t||1):e==="t"&&a?Cs(+a,t):e==="new"?cd(a):e==="search"?ud(a):ld()};let en={owner:3,admin:2,moderator:1},In=()=>!!(ae.user&&en[ae.user.role]),da=e=>n("adm.role."+e),ca=e=>e?`<span class="pill rp-${e}">${da(e)}</span>`:"",De={tab:"overview",users:{q:"",filter:"",sort:"seen",page:1},posts:{q:"",page:1},log:{q:"",page:1}};function he(e){let a=document.getElementById("toast");a||(a=document.createElement("div"),a.id="toast",a.setAttribute("role","status"),document.body.appendChild(a)),a.textContent=e,a.className="show",clearTimeout(a._t),a._t=setTimeout(()=>a.className="",2600)}async function ye(e,a){a=cr(e.split("?")[0],a);let t=await pe("/admin/"+e,a?{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(a)}:{headers:{Accept:"application/json"},cache:"no-store"}),s=null;try{s=await t.json()}catch{}if(!t.ok||!s){let r=new Error(s&&s.error||(t.status===404&&!s?"no_service":"other"));throw r.status=t.status,r.data=s,r}return Xt(e.split("?")[0],s),s}let Ve=e=>{if(Qa(e))return Qa(e);let a="adm.err."+(e&&e.message);return n(a)!==a?n(a):n("adm.err.other")},bo=["overview","tours","season","streams","staff","users","forum","chat","log"];fe.admin=async function(e,a){if(bo.includes(e)&&(De.tab=e),De.sub=a||"",!ae.user){E.innerHTML=`<div class="wrap"><main class="page narrow"><header><h1>${n("adm.title")}</h1><p>${n("adm.needLogin")}</p></header>${vn(!0)}</main></div>`;return}if(!In()){E.innerHTML=`<div class="wrap"><main class="page narrow"><header><h1>${n("adm.title")}</h1><p>${n("adm.noAccess")}</p></header></main></div>`;return}E.innerHTML=`<div class="wrap"><main class="page admin">
    <header class="mghead"><div><span class="eyebrow">${n("adm.eyebrow")}</span><h1>${n("adm.title")}</h1></div>
      <span class="mgme">${`${Y(de())} ${ca(ae.user.role)}`}</span></header>

    <nav class="mgtabs" role="tablist">${bo.map(t=>`<a role="tab" href="/admin/${t}" aria-selected="${De.tab===t}" data-at="${t}">${vo(t)}<span>${n("adm.tabs."+t)}</span></a>`).join("")}</nav>
    <div id="mgbody">${_()}</div></main></div>`,document.title=`${n("adm.title")} — W3Battle`;try{await{overview:gd,tours:vd,season:kd,streams:dc,staff:ko,users:Fn,forum:fd,chat:Ro,log:Es}[De.tab](p("#mgbody"))}catch(t){let s=p("#mgbody");s&&(s.innerHTML=t.message==="no_service"?`<div class="panel empty">${n("adm.noService")}</div>`:t.status===403?`<div class="panel empty">${n("adm.noAccess")}</div>`:te())}};function vo(e){return`<svg viewBox="0 0 24 24" aria-hidden="true">${{overview:'<path d="M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-4H4zM14 4v4h6V4z"/>',staff:'<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',forum:'<path d="M4 5h12v9H8l-4 3zM20 9v10l-3-2h-7"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>',log:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/>',season:'<circle cx="12" cy="9" r="5"/><path d="M9 13.5 7.5 21l4.5-2.5 4.5 2.5-1.5-7.5"/>',streams:'<path d="M4 4h16v11h-5l-3 3-3-3H4z"/><path d="M10 8v4M14 8v4"/>',tours:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1.5A3.5 3.5 0 0 0 8 11M16 6h3v1.5A3.5 3.5 0 0 1 16 11M12 13v4M8.5 20h7"/>'}[e]}</svg>`}let $t=e=>e?`<span title="${d(ra(e))}">${Fe(e)}</span>`:'<span class="muted">—</span>',Sn=e=>e?`<a href="${O("player",e)}" class="fwho">${Y(e)}</a><span class="muted small">${d(dn(e))}</span>`:'<span class="muted">—</span>';function pd(e){let a="adm.act."+e.action.replace(".","_"),t=n(a)!==a?n(a):e.action;return`<tr><td class="nowrap small">${$t(e.at)}</td><td>${Sn(e.by)}</td><td><b class="mgact a-${d(e.action.split(".")[0])}">${d(t)}</b></td><td>${e.target?So(e):""}</td><td class="small muted mgwrap">${d(e.details||"")}</td></tr>`}let md=e=>e.length?`<div class="tablewrap"><table class="mgt"><thead><tr><th>${n("adm.when")}</th><th>${n("adm.who")}</th><th>${n("adm.action")}</th><th>${n("adm.target")}</th><th>${n("adm.details")}</th></tr></thead><tbody>${e.map(pd).join("")}</tbody></table></div>`:`<div class="empty">${n("adm.logEmpty")}</div>`,Mt={p:null};async function gd(e){let a=await ye("overview");Mt.p=a.perms;let t=(s,r,o,i,l)=>`<a class="panel mgstat" href="/admin/${l}"><span class="mgsi">${vo(s)}</span><b class="num">${r}</b><span>${o}</span>${i?`<small class="muted">${i}</small>`:""}</a>`;e.innerHTML=`<div class="mgstats">
      ${t("users",a.users.total,n("adm.ov.users"),n("adm.ov.usersSub",{a:a.users.today,b:a.users.newToday}),"users")}
      ${t("overview",a.online.users.length+a.online.guests,n("adm.ov.online"),n("adm.ov.onlineSub",{a:a.online.users.length,b:a.online.guests}),"users")}
      ${t("forum",a.forum.topics,n("adm.ov.topics"),n("adm.ov.posts",{n:a.forum.posts}),"forum")}
      ${t("chat",a.chat.today,n("adm.ov.chat"),"","chat")}
      ${t("staff",a.staff.length,n("adm.ov.staff"),"","staff")}
      ${t("log",a.mutes,n("adm.ov.mutes"),"","users")}
    </div>
    <div class="grid2">
      <section class="panel mgbox"><div class="sec-h"><h2>${n("adm.tabs.staff")}</h2><a href="/admin/staff">${n("adm.manage")} →</a></div>
        <ul class="mgteam">${a.staff.map(s=>`<li>${Sn(s.bt)}${ca(s.role)}<span class="muted small">${s.seen?Fe(s.seen):""}</span></li>`).join("")}</ul></section>
      <section class="panel mgbox"><div class="sec-h"><h2>${n("adm.lastActions")}</h2><a href="/admin/log">${n("adm.tabs.log")} →</a></div>
        ${a.log.length?`<ul class="mgfeed">${a.log.map(s=>{let r="adm.act."+s.action.replace(".","_");return`<li><span>${Sn(s.by)} <b class="mgact a-${d(s.action.split(".")[0])}">${d(n(r)!==r?n(r):s.action)}</b> ${s.target?So(s):""}</span><span class="muted small">${Fe(s.at)}${s.details?" · "+d(s.details):""}</span></li>`}).join("")}</ul>`:`<p class="muted">${n("adm.logEmpty")}</p>`}</section>
    </div>`,Ds(e),Lo(e),Uo(e)}async function ko(e){let a=await ye("staff"),t=Mt.p=a.perms,s=de(),r=l=>!l.fixed&&!ue(l.bt,s)&&(l.role==="admin"?t.grantAdmin:t.grantMod);e.innerHTML=`<div class="mgroles">${["owner","admin","moderator"].map(l=>`<div class="panel mgrole r-${l}">${ca(l)}<p class="small">${n("adm.roleDesc."+l)}</p></div>`).join("")}</div>
    ${t.grantMod?`<form class="panel mgadd" id="mgadd"><h2>${n("adm.addTitle")}</h2>
      <div class="mgrow"><label class="sr" for="mgbt">BattleTag</label><input id="mgbt" list="mgregs" placeholder="${n("adm.btPh")}" autocomplete="off" required>
        <datalist id="mgregs">${[...na.values()].map(l=>`<option value="${d(l.bt)}">`).join("")}</datalist>
        <label class="sr" for="mgrole">${n("adm.roleCol")}</label><select id="mgrole"><option value="moderator">${da("moderator")}</option>${t.grantAdmin?`<option value="admin">${da("admin")}</option>`:""}</select>
        <button class="btn primary" type="submit">${n("adm.grant")}</button></div>
      <p class="muted small">${n("adm.addHint")}</p><p class="mgerr" role="alert"></p></form>`:""}
    <section class="panel"><div class="tablewrap"><table class="mgt"><thead><tr><th>${n("adm.player")}</th><th>${n("adm.roleCol")}</th><th class="hide-sm">${n("adm.grantedBy")}</th><th class="hide-sm">${n("adm.seen")}</th><th></th></tr></thead><tbody>
      ${a.staff.map(l=>`<tr><td>${Sn(l.bt)}${l.registered?"":` <span class="pill">${n("adm.notRegistered")}</span>`}</td><td>${ca(l.role)}${l.fixed?`<div class="muted small">${n("adm.fixed")}</div>`:""}</td>
        <td class="hide-sm small">${l.by?`${Sn(l.by)} · ${Fe(l.at)}`:'<span class="muted">—</span>'}</td><td class="hide-sm small">${$t(l.seen)}</td>
        <td class="mgacts">${r(l)?`${t.grantAdmin?`<select data-rch="${d(l.bt)}" aria-label="${n("adm.roleCol")}"><option value="moderator"${l.role==="moderator"?" selected":""}>${da("moderator")}</option><option value="admin"${l.role==="admin"?" selected":""}>${da("admin")}</option></select>`:""}<button type="button" class="chipbtn danger" data-rm="${d(l.bt)}">${n("adm.remove")}</button>`:""}</td></tr>`).join("")}
    </tbody></table></div></section>`;let o=async(l,c,u)=>{try{await ye("role",{battletag:l,role:c}),he(c?n("adm.done.role",{n:ln(l),r:da(c)}):n("adm.done.removed",{n:ln(l)})),ko(e)}catch(g){u?u.textContent=Ve(g):he(Ve(g))}},i=p("#mgadd");i&&(i.onsubmit=l=>{l.preventDefault();let c=p("#mgbt").value.trim(),u=i.querySelector(".mgerr");if(u.textContent="",!/^[^\s#]{2,24}#\d{3,7}$/u.test(c)){u.textContent=n("adm.err.bad_battletag");return}o(c,p("#mgrole").value,u)}),e.querySelectorAll("[data-rch]").forEach(l=>l.onchange=()=>o(l.dataset.rch,l.value)),e.querySelectorAll("[data-rm]").forEach(l=>l.onclick=()=>{if(l.dataset.sure!=="1"){l.dataset.sure="1",l.textContent=n("adm.sure");return}o(l.dataset.rm,null)})}let hd=[[15,"15m"],[60,"1h"],[1440,"1d"],[10080,"7d"],[43200,"30d"],[-1,"forever"]];async function Fn(e){let a=De.users,t=`users?q=${encodeURIComponent(a.q)}&filter=${a.filter}&sort=${a.sort}&page=${a.page}`,s=await ye(t),r=Mt.p=s.perms,o=de(),i=r.role==="admin"?en.owner:en[r.role]||0,l=u=>u.mute?`<span class="pill ${u.mute.forever?"st-ban":"st-mute"}">${u.mute.forever?n("adm.banned"):n("adm.mutedUntil",{d:ra(u.mute.until)})}</span>${u.mute.reason?`<div class="small muted">${d(u.mute.reason)}</div>`:""}${u.mute.by?`<div class="small muted">${n("adm.by")} ${Y(u.mute.by)}</div>`:""}`:'<span class="muted small">—</span>';e.innerHTML=`<div class="filters mgfilters">
      <label class="sr" for="auq">${n("adm.search")}</label><input id="auq" type="search" placeholder="${n("adm.search")}" value="${d(a.q)}" autocomplete="off">
      <span class="seg">${[["","all"],["online","online"],["staff","staff"],["muted","muted"]].map(([u,g])=>`<button type="button" class="chipbtn" data-uf="${u}" aria-pressed="${a.filter===u}">${n("adm.uf."+g)}</button>`).join("")}</span>
      <label class="sr" for="aus">${n("adm.sort")}</label><select id="aus">${["seen","since","posts","name"].map(u=>`<option value="${u}"${a.sort===u?" selected":""}>${n("adm.us."+u)}</option>`).join("")}</select>
      <span class="muted small">${n("adm.total",{n:s.total})}</span></div>
    <section class="panel"><div class="tablewrap"><table class="mgt adusers"><thead><tr><th>${n("adm.player")}</th><th class="hide-sm">${n("adm.since")}</th><th class="hide-sm">${n("adm.seen")}</th><th class="n hide-sm">${n("adm.forumPosts")}</th><th class="n hide-sm">${n("adm.chatMsgs")}</th><th>${n("adm.status")}</th><th></th></tr></thead><tbody>
      ${s.users.length?s.users.map(u=>{let g=!ue(u.bt,o)&&(en[u.role]||0)<i;return`<tr data-u="${d(u.bt)}"><td>${Sn(u.bt)} ${ca(u.role)}</td><td class="hide-sm small">${$t(u.since)}</td><td class="hide-sm small">${$t(u.seen)}</td><td class="n hide-sm">${u.posts}</td><td class="n hide-sm">${u.chat}</td><td>${l(u)}</td>
        <td class="mgacts"><button type="button" class="chipbtn" data-fx="${d(u.bt)}" title="${d(n("chat.fx.edit"))}">✨</button>${g?u.mute?`<button type="button" class="chipbtn" data-unmute="${d(u.bt)}">${n("adm.unmute")}</button>`:`<button type="button" class="chipbtn danger" data-mute="${d(u.bt)}">${n("adm.muteBtn")}</button>`:""}</td></tr>`}).join(""):`<tr><td colspan="7" class="empty">${n("adm.noUsers")}</td></tr>`}
    </tbody></table></div></section>${la(s.page,s.pages,u=>"/admin/users/"+u)}`,e.querySelectorAll(".fpager a").forEach(u=>u.onclick=g=>{g.preventDefault(),a.page=+u.getAttribute("href").split("/").pop(),Fn(e)});let c;p("#auq").oninput=u=>{clearTimeout(c),c=setTimeout(()=>{a.q=u.target.value.trim(),a.page=1,Fn(e).then(()=>{let g=p("#auq");g.focus(),g.setSelectionRange(g.value.length,g.value.length)})},300)},e.querySelectorAll("[data-uf]").forEach(u=>u.onclick=()=>{a.filter=u.dataset.uf,a.page=1,Fn(e)}),p("#aus").onchange=u=>{a.sort=u.target.value,Fn(e)},e.querySelectorAll("[data-unmute]").forEach(u=>u.onclick=async()=>{try{await ye("mute",{battletag:u.dataset.unmute,minutes:0}),he(n("adm.done.unmuted",{n:ln(u.dataset.unmute)})),Fn(e)}catch(g){he(Ve(g))}}),e.querySelectorAll("[data-fx]").forEach(u=>u.onclick=()=>ks(u.dataset.fx,u)),e.querySelectorAll("[data-mute]").forEach(u=>u.onclick=()=>{let g=u.closest("tr");if(g.nextElementSibling&&g.nextElementSibling.classList.contains("mgmute")){g.nextElementSibling.remove();return}let m=u.dataset.mute,h=document.createElement("tr");h.className="mgmute",h.innerHTML=`<td colspan="7"><div class="mgmuteform"><b>${n("adm.muteFor",{n:Y(m)})}</b>
      <span class="seg">${hd.filter(([k])=>k>0||r.ban).map(([k,y],w)=>`<label class="chipbtn"><input type="radio" name="mdur" value="${k}"${w===1?" checked":""}> ${n("adm.dur."+y)}</label>`).join("")}</span>
      <label class="sr" for="mreason">${n("adm.reason")}</label><input id="mreason" maxlength="200" placeholder="${n("adm.reasonPh")}">
      <button type="button" class="btn primary" data-go>${n("adm.apply")}</button><span class="mgerr" role="alert"></span></div><p class="muted small">${n("adm.muteHint")}</p></td>`,g.after(h),h.querySelector("[data-go]").onclick=async()=>{let k=+h.querySelector("input[name=mdur]:checked").value;try{await ye("mute",{battletag:m,minutes:k,reason:h.querySelector("#mreason").value}),he(k<0?n("adm.done.banned",{n:ln(m)}):n("adm.done.muted",{n:ln(m)})),Fn(e)}catch(y){h.querySelector(".mgerr").textContent=Ve(y)}}})}async function fd(e){e.innerHTML=`<div class="mgsplit"><section id="mgsecs">${_()}</section><section id="mgposts">${_()}</section></div>`,bd(p("#mgsecs")).catch(a=>{p("#mgsecs").innerHTML=`<div class="panel empty">${Ve(a)}</div>`}),Ut(p("#mgposts")).catch(a=>{p("#mgposts").innerHTML=`<div class="panel empty">${Ve(a)}</div>`})}async function bd(e){let a=await ye("sections");if(!a.perms.sections){e.innerHTML=`<div class="panel mgbox"><h2>${n("adm.sections")}</h2><p class="muted">${n("adm.sectionsNoRight")}</p>${a.cats.map(g=>`<h3>${d(g.ru)}</h3><ul>${g.items.map(m=>`<li>${d(m.ru[0])} <span class="muted small">${n("forum.nTopics",{n:m.topics||0})}</span></li>`).join("")}</ul>`).join("")}</div>`;return}let t=JSON.parse(JSON.stringify(a.cats)),s=new Map;a.cats.forEach(g=>g.items.forEach(m=>s.set(m.id,m)));let r=Object.keys(Ps),o=g=>String(g||"").toLowerCase().replace(/[^a-z0-9-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,24)||"sec";function i(g){let m=t.flatMap(k=>k.items.map(y=>y.id)),h=[...s.values()].filter(k=>!m.includes(k.id)&&k.topics>0);e.innerHTML=`<div class="panel mgbox mgsec"><div class="sec-h"><h2>${n("adm.sections")}</h2><button type="button" class="chipbtn" data-addcat>+ ${n("adm.addCat")}</button></div>
      <p class="muted small">${n("adm.sectionsHint")}</p>
      ${t.map((k,y)=>`<fieldset class="mgcat" data-ci="${y}"><legend class="sr">${d(k.ru)}</legend>
        <div class="mgcath"><input data-f="cru" value="${d(k.ru)}" aria-label="${n("adm.catName")}" placeholder="${n("adm.catName")}"><input data-f="cen" value="${d(k.en||"")}" aria-label="${n("adm.catNameEn")}" placeholder="EN" class="mgen">
          <span class="mgmove"><button type="button" data-cu="${y}" ${y?"":"disabled"} aria-label="${n("adm.up")}">↑</button><button type="button" data-cd="${y}" ${y<t.length-1?"":"disabled"} aria-label="${n("adm.down")}">↓</button>
          <button type="button" data-cdel="${y}" ${k.items.length?`disabled title="${n("adm.catNotEmpty")}"`:""} aria-label="${n("adm.delete")}">✕</button></span></div>
        ${k.items.map((w,f)=>`<div class="mgsrow${g===w.id?" err":""}" data-si="${f}">
          <select data-f="icon" aria-label="${n("adm.icon")}" class="mgico">${r.map(v=>`<option value="${v}"${w.icon===v?" selected":""}>${n("adm.icons."+v)}</option>`).join("")}</select>${St(w.icon)}
          <div class="mgsf"><input data-f="t" value="${d(w.ru[0]||"")}" placeholder="${n("adm.secTitle")}" aria-label="${n("adm.secTitle")}"><input data-f="d" value="${d(w.ru[1]||"")}" placeholder="${n("adm.secDesc")}" aria-label="${n("adm.secDesc")}">
            <details><summary class="small muted">English · id: ${d(w.id)}${s.has(w.id)?` · ${n("forum.nTopics",{n:s.get(w.id).topics})}`:` · ${n("adm.new")}`}</summary><input data-f="te" value="${d(w.en&&w.en[0]||"")}" placeholder="Title"><input data-f="de" value="${d(w.en&&w.en[1]||"")}" placeholder="Description"></details></div>
          <label class="small mgro"><input type="checkbox" data-f="ro"${w.ro?" checked":""}> ${n("adm.ro")}</label>
          <span class="mgmove"><button type="button" data-su="${f}" aria-label="${n("adm.up")}">↑</button><button type="button" data-sd="${f}" aria-label="${n("adm.down")}">↓</button><button type="button" data-sdel="${f}" aria-label="${n("adm.delete")}">✕</button></span></div>`).join("")}
        <button type="button" class="linkbtn" data-addsec="${y}">+ ${n("adm.addSec")}</button></fieldset>`).join("")}
      ${h.length?`<div class="mgmoves"><b class="small">${n("adm.moveTopics")}</b>${h.map(k=>`<label class="small">«${d(k.ru[0])}» (${n("forum.nTopics",{n:k.topics})}) → <select data-mv="${k.id}">${t.flatMap(y=>y.items).map(y=>`<option value="${y.id}">${d(y.ru[0]||y.id)}</option>`).join("")}</select></label>`).join("")}</div>`:""}
      <div class="mgsave"><span class="mgerr" role="alert"></span><button type="button" class="btn ghost2" data-reset>${n("adm.reset")}</button><button type="button" class="btn primary" data-save>${n("adm.save")}</button></div></div>`,u()}function l(){e.querySelectorAll(".mgcat").forEach(g=>{let m=t[+g.dataset.ci];m.ru=g.querySelector("[data-f=cru]").value,m.en=g.querySelector("[data-f=cen]").value,g.querySelectorAll(".mgsrow").forEach(h=>{let k=m.items[+h.dataset.si];k.icon=h.querySelector("[data-f=icon]").value,k.ru=[h.querySelector("[data-f=t]").value,h.querySelector("[data-f=d]").value],k.en=[h.querySelector("[data-f=te]").value,h.querySelector("[data-f=de]").value],k.ro=h.querySelector("[data-f=ro]").checked})})}let c=(g,m,h)=>{[g[m],g[h]]=[g[h],g[m]]};function u(){let g=(m,h)=>e.querySelectorAll(m).forEach(k=>k.onclick=()=>{l(),h(k),i()});g("[data-addcat]",()=>t.push({cat:"cat-"+Date.now().toString(36).slice(-4),ru:n("adm.newCat"),en:"",items:[]})),g("[data-cu]",m=>c(t,+m.dataset.cu,+m.dataset.cu-1)),g("[data-cd]",m=>c(t,+m.dataset.cd,+m.dataset.cd+1)),g("[data-cdel]",m=>t.splice(+m.dataset.cdel,1)),g("[data-addsec]",m=>{let h=n("adm.newSec"),k=o("section-"+Date.now().toString(36).slice(-4));t[+m.dataset.addsec].items.push({id:k,icon:"talk",ro:!1,ru:[h,""],en:["",""]})}),e.querySelectorAll(".mgcat").forEach(m=>{let h=t[+m.dataset.ci];m.querySelectorAll("[data-su]").forEach(k=>k.onclick=()=>{l();let y=+k.dataset.su;if(y>0)c(h.items,y,y-1);else{let w=+m.dataset.ci;w>0&&t[w-1].items.push(h.items.shift())}i()}),m.querySelectorAll("[data-sd]").forEach(k=>k.onclick=()=>{l();let y=+k.dataset.sd;if(y<h.items.length-1)c(h.items,y,y+1);else{let w=+m.dataset.ci;w<t.length-1&&t[w+1].items.unshift(h.items.pop())}i()}),m.querySelectorAll("[data-sdel]").forEach(k=>k.onclick=()=>{l(),h.items.splice(+k.dataset.sdel,1),i()})}),e.querySelectorAll("[data-f=icon]").forEach(m=>m.onchange=()=>{m.nextElementSibling.outerHTML=St(m.value)}),e.querySelector("[data-reset]").onclick=()=>{t=JSON.parse(JSON.stringify(a.cats)),i()},e.querySelector("[data-save]").onclick=async()=>{l();let m=e.querySelector(".mgerr");m.textContent="";let h={};e.querySelectorAll("[data-mv]").forEach(y=>h[y.dataset.mv]=y.value);let k={cats:t.map(y=>({cat:y.cat,ru:y.ru,en:y.en,items:y.items.map(w=>({id:w.id,icon:w.icon,ro:w.ro,ru:w.ru,en:w.en}))})),moves:h};try{let y=await ye("sections",k);he(n("adm.done.sections")),a.cats=y.cats,t=JSON.parse(JSON.stringify(y.cats)),s.clear(),y.cats.forEach(w=>w.items.forEach(f=>s.set(f.id,f))),i()}catch(y){m.textContent=Ve(y),y.data&&y.data.section&&(i(y.data.section),e.querySelector(".mgerr").textContent=Ve(y))}}}i()}async function Ut(e){let a=De.posts,t=await ye(`posts?page=${a.page}&q=${encodeURIComponent(a.q)}`);e.innerHTML=`<div class="panel mgbox"><div class="sec-h"><h2>${n("adm.recentPosts")}</h2><span class="muted small">${n("adm.total",{n:t.total})}</span></div>
    <input id="apq" type="search" placeholder="${n("adm.postSearch")}" value="${d(a.q)}" aria-label="${n("adm.postSearch")}">
    ${t.posts.length?`<ul class="mgposts">${t.posts.map(r=>`<li><div class="mgph"><a href="${O("forum","t",r.topic,"p"+r.id)}" class="ell"><b>${r.first?"":n("forum.re")+" "}${d(r.title)}</b></a>${r.pinned?" 📌":""}${r.locked?" 🔒":""}</div>
      <div class="small muted">${Sn(r.bt)} · ${Fe(r.at)}</div><p class="small mgsnip">${d(r.text.replace(/\[\/?[a-z]+(=[^\]]*)?\]/gi,""))}</p>
      <div class="mgpa"><a class="chipbtn" href="${O("forum","t",r.topic,"p"+r.id)}">${n("adm.open")}</a><button type="button" class="chipbtn danger" data-pdel="${r.id}" data-first="${r.first?1:0}">${r.first?n("forum.delTopic"):n("forum.delete")}</button></div></li>`).join("")}</ul>`:`<p class="muted">${n("forum.noPosts")}</p>`}
    ${la(t.page,t.pages,r=>"/admin/forum/"+r)}</div>`,e.querySelectorAll(".fpager a").forEach(r=>r.onclick=o=>{o.preventDefault(),a.page=+r.getAttribute("href").split("/").pop(),Ut(e)});let s;p("#apq").oninput=r=>{clearTimeout(s),s=setTimeout(()=>{a.q=r.target.value.trim(),a.page=1,Ut(e).then(()=>{let o=p("#apq");o.focus(),o.setSelectionRange(o.value.length,o.value.length)})},300)},e.querySelectorAll("[data-pdel]").forEach(r=>r.onclick=async()=>{if(r.dataset.sure!=="1"){r.dataset.sure="1",r.textContent=n("forum.sure");return}try{await ze("delete",{post:+r.dataset.pdel}),he(n("adm.done.deleted")),Ut(e)}catch(o){he(oa(o.message))}})}async function Ro(e){let a=await ye("chat"),t=Mt.p||{};e.innerHTML=`<section class="panel mgbox"><div class="sec-h"><h2>${n("adm.chatTitle")}</h2><span class="muted small">${n("adm.chatHint")}</span></div>
    ${a.messages.length?`<ul class="mgchat">${a.messages.map(s=>`<li><span class="small muted nowrap">${Fe(s.at)}</span>${Sn(s.bt)}<span class="mgct">${d(s.text)}</span>
      <span class="mgpa"><button type="button" class="chipbtn danger" data-cdel="${s.id}">${n("forum.delete")}</button>${t.ban?`<button type="button" class="chipbtn" data-cclr="${d(s.bt)}" title="${n("adm.clearHint")}">${n("adm.clearAll")}</button>`:""}<a class="chipbtn" href="/admin/users" data-cmute="${d(s.bt)}">${n("adm.muteBtn")}</a></span></li>`).join("")}</ul>`:`<p class="muted">${n("chat.empty")}</p>`}</section>`,e.querySelectorAll("[data-cdel]").forEach(s=>s.onclick=async()=>{let r=await pe("/chat/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:+s.dataset.cdel})}).catch(()=>null);r&&r.ok?(s.closest("li").remove(),he(n("adm.done.deleted"))):he(n("adm.err.other"))}),e.querySelectorAll("[data-cclr]").forEach(s=>s.onclick=async()=>{if(s.dataset.sure!=="1"){s.dataset.sure="1",s.textContent=n("adm.sure");return}try{let r=await ye("chat/clear",{battletag:s.dataset.cclr});he(n("adm.done.cleared",{n:r.deleted})),Ro(e)}catch(r){he(Ve(r))}}),e.querySelectorAll("[data-cmute]").forEach(s=>s.onclick=()=>{De.users.q=s.dataset.cmute.split("#")[0],De.users.filter="",De.users.page=1})}async function Es(e){let a=De.log,t=await ye(`log?page=${a.page}&q=${encodeURIComponent(a.q)}`);e.innerHTML=`<div class="filters"><label class="sr" for="alq">${n("adm.search")}</label><input id="alq" type="search" placeholder="${n("adm.logSearch")}" value="${d(a.q)}"><span class="muted small">${n("adm.total",{n:t.total})}</span></div>
    <section class="panel">${md(t.log)}</section>${la(t.page,t.pages,r=>"/admin/log/"+r)}`,e.querySelectorAll(".fpager a").forEach(r=>r.onclick=o=>{o.preventDefault(),a.page=+r.getAttribute("href").split("/").pop(),Es(e)});let s;p("#alq").oninput=r=>{clearTimeout(s),s=setTimeout(()=>{a.q=r.target.value.trim(),a.page=1,Es(e).then(()=>{let o=p("#alq");o.focus(),o.setSelectionRange(o.value.length,o.value.length)})},300)}}async function vd(e){if(De.sub==="new")return e.innerHTML=`<div class="sec-h"><h2>${n("tour.create")}</h2><a href="/admin/tours">${n("adm.toursBack")}</a></div><div id="mgtnew"></div>`,Co(null,p("#mgtnew"));let a=await tn("list"),t={running:0,registration:1,upcoming:2,finished:3,cancelled:4},s=a.tournaments.slice().sort((r,o)=>t[r.status]-t[o.status]||(o.startAt||0)-(r.startAt||0));e.innerHTML=`<div class="sec-h"><h2>${n("nav.tournaments")}</h2><a class="btn primary" href="/admin/tours/new">+ ${n("tour.create")}</a></div>
    <p class="muted small">${n("adm.toursHint")}</p>
    <section class="panel">${s.length?`<div class="tablewrap"><table class="mgt"><thead><tr><th>${n("tour.k.title")}</th><th>${n("adm.status")}</th><th class="hide-sm">${n("tour.k.format")}</th><th class="n">${n("tour.k.players")}</th><th class="hide-sm">${n("tour.start")}</th><th></th></tr></thead><tbody>
      ${s.map(r=>`<tr><td><a class="fwho" href="/tournament/${r.id}">${d(r.title)}</a>${r.champion?`<div class="small muted">${n("tour.champion")}: ${Y(r.champion)}</div>`:""}</td><td>${pa(r.status)}</td>
        <td class="hide-sm small">${d(Nn(r))}</td><td class="n">${r.count}/${r.size}</td><td class="hide-sm small">${rn(r.startAt)}</td>
        <td class="mgacts"><a class="chipbtn" href="/tournament/${r.id}/manage">${n("adm.manageT")}</a>${r.status==="running"?`<a class="chipbtn" href="/tournament/${r.id}/bracket">${n("tour.tabs.bracket")}</a>`:""}</td></tr>`).join("")}
    </tbody></table></div>`:`<div class="empty">${n("tour.none")}</div>`}</section>`}async function kd(e){await go();let a=Ms(En()),t=["default"];for(let o=a.y;o<=a.y+1;o++)for(let i=1;i<=4;i++)(o>a.y||i>=a.q)&&t.push(Va(o,i));for(let o of Object.keys(_e.data||{}))t.includes(o)||t.push(o);De.pkey=t.includes(De.pkey)?De.pkey:Va(a.y,a.q);let s=o=>{if(o==="default")return n("adm.sp.default");let[i,l]=o.split("-Q");return`${n("season.name",{q:l})} · ${i}${o===Va(a.y,a.q)?" · "+n("season.now").toLowerCase():""}${_e.data&&_e.data[o]?" ✓":""}`},r=()=>{let o=De.pkey,i=(_e.data||{})[o],l=i||o!=="default"&&_e.data&&_e.data.default||[],[c,u]=o==="default"?[null,null]:o.split("-Q").map(Number);e.innerHTML=`<div class="sec-h"><h2>${n("adm.sp.title")}</h2></div><p class="muted small">${n("adm.sp.hint",{n:Ln.MIN_GAMES})}</p>
      <section class="panel mgbox mgsp">
        <label class="tf"><span>${n("adm.sp.for")}</span><select id="spkey">${t.map(y=>`<option value="${y}"${y===o?" selected":""}>${d(s(y))}</option>`).join("")}</select></label>
        ${o!=="default"&&!i?`<p class="muted small">${n("adm.sp.inherits")}</p>`:""}
        ${[1,2,3].map(y=>{let w=l[y-1]||{};return`<div class="sprow"><span class="medal m${y}">${y}</span>
          <label class="tf"><span>${n("adm.sp.text")}</span><input data-tx="${y-1}" maxlength="80" value="${d(w.text||"")}" placeholder="${n("adm.sp.textPh")}"></label>
          <label class="tf"><span>${n("adm.sp.note")}</span><input data-nt="${y-1}" maxlength="160" value="${d(w.note||"")}" placeholder="${n("adm.sp.notePh")}"></label></div>`}).join("")}
        <div class="sppreview"><span class="small muted">${n("adm.sp.preview")}</span><div class="prizes" id="sppv"></div></div>
        <div class="mgsave"><span class="mgerr" role="alert"></span>${o!=="default"&&i?`<button type="button" class="btn ghost2" data-reset>${n("adm.sp.reset")}</button>`:""}<button type="button" class="btn primary" data-save>${n("adm.save")}</button></div>
      </section>`;let g=()=>[0,1,2].map(y=>({text:e.querySelector(`[data-tx="${y}"]`).value.trim(),skin:"",note:e.querySelector(`[data-nt="${y}"]`).value.trim()})),m=()=>{let y=g(),w=_e.data;_e.data=Object.assign({},w,{[o]:y}),p("#sppv").innerHTML=[1,2,3].map(f=>`<div class="prize p${f}"><span class="medal m${f}">${f}</span><div class="pbody"><span class="lbl">${n("season.place",{n:f})}</span>${fo(f,o==="default"?null:c,u)}</div></div>`).join(""),_e.data=w};e.querySelectorAll("input, select").forEach(y=>y.addEventListener(y.tagName==="SELECT"?"change":"input",m)),m(),p("#spkey").onchange=y=>{De.pkey=y.target.value,r()};let h=e.querySelector(".mgerr");e.querySelector("[data-save]").onclick=async()=>{try{let y=await ye("season-prizes",{key:o,places:g()});_e.data=y.prizes,he(n("adm.sp.saved")),r()}catch(y){h.textContent=Ve(y)}};let k=e.querySelector("[data-reset]");k&&(k.onclick=async()=>{try{let y=await ye("season-prizes",{key:o,reset:!0});_e.data=y.prizes,he(n("adm.sp.saved")),r()}catch(y){h.textContent=Ve(y)}})};r()}async function Ds(e){if(!e||!ae.user||en[ae.user.role]<en.admin)return;let a=p("#mgpools");a||(a=document.createElement("section"),a.id="mgpools",a.className="panel mgbox",e.appendChild(a));let t;try{t=await ye("mmr-pools")}catch{a.innerHTML=`<h2>${n("adm.pools.title")}</h2>${te()}`;return}let s=(r,o,i)=>`<div><b>${r}</b><span class="muted small">${n("adm.pools.counts",{m:o,r:i})}</span></div>`;a.innerHTML=`<div class="sec-h"><h2>${n("adm.pools.title")}</h2></div>
    <p class="${t.separated?"mgok":"mgwarn"}">${n(t.separated?"adm.pools.ok":"adm.pools.need")}</p>
    <div class="mgpools">${s(n("pool.ladder"),t.ladder_matches,t.ladder_ranked)}${s(n("pool.w3c"),t.w3c_matches,t.w3c_ranked)}</div>
    <p class="muted small">${n("adm.pools.hint")}</p>
    <div class="mgpools-act"><button type="button" class="btn ${t.separated?"ghost":"primary"}" id="mgpgo">${n("adm.pools.run")}</button></div>`,p("#mgpgo").onclick=()=>{let r=a.querySelector(".mgpools-act");r.innerHTML=`<span>${n("adm.pools.sure")}</span><button type="button" class="btn primary" id="mgpyes">${n("adm.pools.yes")}</button><button type="button" class="btn ghost" id="mgpno">${n("adm.pools.no")}</button>`,p("#mgpno").onclick=()=>Ds(e),p("#mgpyes").onclick=async o=>{o.target.disabled=!0,o.target.textContent=n("adm.pools.running");try{let i=await ye("mmr-pools/rebuild",{confirm:!0});he(n("adm.pools.done",{n:i.matches})),Me=null,Ue.lb={};try{sessionStorage.removeItem("lb")}catch{}}catch(i){he(Ve(i))}Ds(e)}}}let So=e=>e.action.startsWith("match.")?`<a href="${O("match",e.target)}">${d(e.target)}</a>`:Sn(e.target),yo=()=>!!(ae.user&&en[ae.user.role]>=en.admin);function Rd(){Me=null,Ue.lb={};try{sessionStorage.removeItem("lb")}catch{}K.list=null,K.loading=null}async function wo(e,a,t){let s=await ye("matches/"+e,{match_id:a,reason:t||"",confirm:!0});return Rd(),s}function Ao(e,a){return`<div class="anrow">
      <div class="anmain">${a?`<a href="${O("match",e.match_id)}"><b>${d(e.map_name||e.match_id)}</b></a>`:`<b>${n("adm.annul.state")}</b>`}
        <span class="anreason">${d(e.reason||"—")}</span>
        <span class="muted small">${n("adm.annul.by",{who:d(e.actor||n("adm.annul.admin")),when:Se(new Date(e.created_at).toISOString())})}</span></div>
      <div class="anact" data-anact="${d(e.match_id)}"><button type="button" class="btn ghost" data-anrestore>${n("adm.annul.restore")}</button></div>
    </div>`}function $o(e,a){e.querySelectorAll("[data-anact]").forEach(t=>{let s=t.querySelector("[data-anrestore]");s&&(s.onclick=()=>{t.innerHTML=`<span class="small">${n("adm.annul.restoreSure")}</span><button type="button" class="btn primary" data-yes>${n("adm.annul.restoreYes")}</button><button type="button" class="btn ghost" data-no>${n("adm.annul.no")}</button>`,t.querySelector("[data-no]").onclick=a,t.querySelector("[data-yes]").onclick=async r=>{r.target.disabled=!0,r.target.textContent=n("adm.annul.restoring");try{await wo("restore",t.dataset.anact),he(n("adm.annul.restored"))}catch(o){he(Ve(o))}a()}})})}async function Mo(e){let a=p("#mannul");if(!a||!yo()||e.src==="w3c")return;let t;try{t=(await ye("annulments")).matches||[]}catch{return}if(!a.isConnected)return;let s=t.find(o=>o.match_id===e.id),r=()=>Mo(e);if(s){a.className="panel anbox on",a.innerHTML=Ao(s,!1),$o(a,()=>fe.match(e.id));return}if(e.status==="void")return a.className="",a.innerHTML="";a.className="panel anbox",a.innerHTML=`<div class="anrow"><div class="anmain"><b>${n("adm.annul.title")}</b><span class="muted small">${n("adm.annul.hint")}</span></div>
    <div class="anact"><button type="button" class="btn ghost danger" id="ango">${n("adm.annul.btn")}</button></div></div>`,p("#ango").onclick=()=>{a.innerHTML=`<label class="anform"><span class="lbl">${n("adm.annul.reason")}</span>
        <input id="anreason" maxlength="300" placeholder="${d(n("adm.annul.reasonPh"))}"></label>
      <p class="small">${n("adm.annul.sure")}</p>
      <div class="anact"><button type="button" class="btn primary danger" id="anyes">${n("adm.annul.yes")}</button><button type="button" class="btn ghost" id="anno">${n("adm.annul.no")}</button></div>`;let o=p("#anreason");o.focus(),p("#anno").onclick=r,p("#anyes").onclick=async i=>{let l=o.value.trim();if(!l)return o.focus(),he(n("adm.err.reason_required"));i.target.disabled=!0,i.target.textContent=n("adm.annul.running");try{let c=await wo("annul",e.id,l);he(n(c.rated?"adm.annul.done":"adm.annul.doneUnrated")),fe.match(e.id)}catch(c){he(Ve(c)),i.target.disabled=!1,i.target.textContent=n("adm.annul.yes")}}}}async function Uo(e){if(!e||!yo())return;let a=p("#mgannul");a||(a=document.createElement("section"),a.id="mgannul",a.className="panel mgbox",e.appendChild(a));let t;try{t=(await ye("annulments")).matches||[]}catch{a.innerHTML=`<h2>${n("adm.annul.title")}</h2>${te()}`;return}a.innerHTML=`<div class="sec-h"><h2>${n("adm.annul.title")}</h2></div><p class="muted small">${n("adm.annul.hint")}</p>
    ${t.length?`<div class="anlist">${t.map(s=>Ao(s,!0)).join("")}</div>`:`<div class="empty">${n("adm.annul.empty")}</div>`}`,$o(a,()=>Uo(e))}async function Lo(e){if(!e||!ae.user||en[ae.user.role]<en.admin)return;let a=p("#mgranked");a||(a=document.createElement("section"),a.id="mgranked",a.className="panel mgbox",e.appendChild(a));let t;try{t=(await ye("ranked-maps")).maps||[]}catch{a.innerHTML=`<h2>${n("adm.ranked.title")}</h2>${te()}`;return}let s=["mmr","legacy","list"],r=i=>`<div class="mgrk-row">
      <input class="mgrk-name" maxlength="100" placeholder="${d(n("adm.ranked.name"))}" aria-label="${d(n("adm.ranked.name"))}" value="${d(i.name)}">
      <input class="mgrk-ver" maxlength="400" placeholder="${d(n("adm.ranked.versions"))}" aria-label="${d(n("adm.ranked.versions"))}" value="${d(i.versions.join(", "))}">
      <select class="mgrk-kind" aria-label="${d(n("adm.ranked.session"))}">${s.map(l=>`<option value="${l}"${l===i.session?" selected":""}>${n("adm.ranked."+l)}</option>`).join("")}</select>
      <button type="button" class="btn ghost mgrk-del" title="${d(n("adm.ranked.remove"))}" aria-label="${d(n("adm.ranked.remove"))}">✕</button></div>`;a.innerHTML=`<div class="sec-h"><h2>${n("adm.ranked.title")}</h2></div>
    <p class="muted small">${n("adm.ranked.hint")}</p>
    <div class="mgrk">${t.map(r).join("")}</div>
    <div class="mgpools-act"><button type="button" class="btn ghost" id="mgrkadd">${n("adm.ranked.add")}</button><button type="button" class="btn primary" id="mgrksave">${n("adm.ranked.save")}</button></div>`;let o=a.querySelector(".mgrk");o.onclick=i=>i.target.closest(".mgrk-del")&&i.target.closest(".mgrk-row").remove(),p("#mgrkadd").onclick=()=>{o.insertAdjacentHTML("beforeend",r({name:"",versions:[],session:"mmr"})),o.lastElementChild.querySelector("input").focus()},p("#mgrksave").onclick=async i=>{let l=[...o.querySelectorAll(".mgrk-row")].map(u=>({name:u.querySelector(".mgrk-name").value.trim(),versions:u.querySelector(".mgrk-ver").value.split(",").map(g=>g.trim()).filter(Boolean),session:u.querySelector(".mgrk-kind").value})),c=l.map(u=>u.name.toLowerCase());if(c.some(u=>!u)||new Set(c).size!==c.length)return he(n("adm.ranked.bad"));i.target.disabled=!0;try{await ye("ranked-maps",{maps:l}),he(n("adm.ranked.saved"))}catch(u){he(Ve(u))}Lo(e)}}async function tn(e,a){let t=a?.id??new URLSearchParams(e.split("?")[1]||"").get("id"),s="tournament:"+t;a=cr(s,a);let r=await pe("/tournaments/"+e,a?{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(a)}:{headers:{Accept:"application/json"},cache:"no-store"}),o=null;try{o=await r.json()}catch{}if(!r.ok||!o){let i=new Error(o&&o.error||(r.status===404&&!o?"no_service":"other"));throw i.status=r.status,i}return t!=null&&Xt(s,o),o}let ua=e=>{if(Qa(e))return Qa(e);let a="tour.err."+(e&&e.message);return n(a)!==a?n(a):n("tour.err.other")},xa={filter:""},sn=(e,a="")=>`<svg class="tico ${a}" viewBox="0 0 24 24" aria-hidden="true">${{trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5v1.5A3.5 3.5 0 0 0 8 11M16 6h3.5v1.5A3.5 3.5 0 0 1 16 11M12 13v4M8.5 20h7M10 17h4v3h-4z"/>',bracket:'<path d="M3 5h5v4H3zM3 15h5v4H3zM16 10h5v4h-5zM8 7h3v10H8M11 12h5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',table:'<path d="M4 5h16v14H4zM4 10h16M4 15h16M10 5v14"/>',log:'<path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4M12 8v4l3 2"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',play:'<path d="M7 5v14l11-7z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0M19 8v6M16 11h6"/>',flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',hash:'<path d="M9 4 7 20M17 4l-2 16M4 9h16M3 15h16"/>',money:'<path d="M3 7h18v10H3z"/><circle cx="12" cy="12" r="2.5"/><path d="M6 10v4M18 10v4"/>'}[e]||""}</svg>`,pa=e=>`<span class="tpill ts-${e}">${n("tour.st."+e)}</span>`,rn=e=>e?new Intl.DateTimeFormat($e(),{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(e)):"—",Sd=e=>e?new Intl.DateTimeFormat($e(),{day:"numeric",month:"long"}).format(new Date(e)):"",Nn=e=>n("tour.fmt."+(e.format||"se")),Ho=e=>{let a=e.lobbySize||4,t=e.format||"se";return t==="swiss"?`${Nn(e)} · ${n("tour.toursN",{n:e.swissRounds})} · ${n("tour.lobbyK",{k:a})}${e.finalTop?" · "+n("tour.finalTopK",{k:a}):""}`:t==="groups"?`${Nn(e)} · ${n("tour.groupsOf",{k:a})} · ${n("tour.gamesN",{n:e.groupGames})} · ${n("tour.qualN",{n:e.groupAdvance})}`:`${Nn(e)} · ${n("tour.lobbyK",{k:a})} · ${n("tour.advN",{n:e.advance})}`},Wa=e=>String.fromCharCode(65+e);function Po(e,a){let t=e.lobbySize,s=e.advance,r=l=>l<=t?1:Math.ceil(l/t),o=(l,c)=>{let u=Array(c).fill(0);for(let g=0;g<l;g++){let m=Math.floor(g/c),h=g%c;u[m%2?c-1-h:h]++}return u},i=(l,c)=>{let u=[];for(let g=0;g<20&&l>0;g++){let m=r(l);if(u.push({stage:m===1?"final":c,lobbies:m}),m===1)break;l=o(l,m).reduce((h,k)=>h+Math.min(s,Math.max(1,k-1)),0)}return u};if(a=Math.max(2,a),e.format==="swiss"){let l=Array.from({length:e.swissRounds},()=>({stage:"swiss",lobbies:r(a)}));return e.finalTop&&a>t&&l.push({stage:"final",lobbies:1}),l}if(e.format==="groups"){let l=r(a),c=Array.from({length:e.groupGames},()=>({stage:"group",lobbies:l}));return l>1&&c.push(...i(o(a,l).reduce((u,g)=>u+Math.min(e.groupAdvance,g),0),"se")),c}return i(a,"se")}let Vs=e=>{let a={};return e.map(t=>(a[t.stage]=(a[t.stage]||0)+1,`${n("tour.stg."+t.stage)}${t.stage==="final"?"":" "+a[t.stage]}${t.lobbies>1?` (${n("tour.lobbiesN",{n:t.lobbies})})`:""}`)).join(" → ")},Bn=e=>`<a class="tn" href="${O("player",e)}">${Y(e)}</a>`,Tn=e=>{let a=0;for(let t of String(e))a=(a*31+t.charCodeAt(0))%360;return`<i class="tdot" style="--h:${a}"></i>`},Bo=e=>{if(!e)return"";let a=La(e),t=K.list&&K.list.find(s=>a?Xa(s,a):s.id===String(e));return t?`<a class="tgame" href="${O("match",t.id)}">${d(t.num==null?e:Hn(t))}</a>`:`<span class="tgame">${d(e)}</span>`},Gs=(e,a)=>{let t=`/tournament/${e}/${a}`;re()===t?fe.tournament(String(e),a):ve(t)},yd=(e,a,t)=>a==="final"?n("tour.final"):a==="swiss"?n("tour.tourN",{n:t}):a==="group"?n("tour.groupGame",{n:t}):e.format==="groups"?n("tour.playoffN",{n:t}):n("tour.round",{n:t}),Lt=(e,a)=>{let t=e.plan[a]||{},s=e.rounds[a]&&e.rounds[a].stage||t.stage||"se",r=e.rounds[a]&&e.rounds[a].stageN||e.plan.slice(0,a+1).filter(o=>o.stage===s).length;return yd(e,s,r)};fe.tournaments=async function(){E.innerHTML=`<div class="wrap"><main class="page tours">
    <header class="panel thead"><span class="thead-i">${sn("trophy")}</span><div><h1>${n("tour.title")}</h1><p>${n("tour.sub")}</p></div></header>

    <div class="tfilter" role="tablist">${[["","list","all"],["running","play","running"],["registration","user","registration"],["finished","flag","finished"]].map(([t,s,r])=>`<button type="button" role="tab" data-tf="${t}" aria-selected="${xa.filter===t}">${sn(s)}${n("tour.f."+r)}</button>`).join("")}</div>
    <div id="tlist">${_()}</div></main></div>`;let e;try{[e]=await Promise.all([tn("list"),Le(!0).catch(()=>null)])}catch(t){p("#tlist").innerHTML=t.message==="no_service"?`<div class="panel empty">${n("tour.noService")}</div>`:te();return}let a=()=>{let t=e.tournaments.filter(s=>!xa.filter||s.status===xa.filter||xa.filter==="registration"&&s.status==="upcoming");p("#tlist").innerHTML=t.length?`<div class="tcards">${t.map(s=>{let r=s.progress.total?Math.round(s.progress.done/s.progress.total*100):0;return`<a class="panel tcard tc-${s.status}" href="/tournament/${s.id}">${pa(s.status)}${s.prizeFund?`<span class="tfund">${sn("money")}${d(s.prizeFund)}</span>`:""}
        <h2>${d(s.title)}</h2><p class="muted small">${Nn(s)} · ${n("tour.nPlayers",{n:s.status==="registration"||s.status==="upcoming"?s.size:s.count})} · ${rn(s.startAt)}</p>
        ${s.status==="finished"&&s.champion?`<b class="tchamp">🏆 ${Y(s.champion)}</b>`:s.status==="running"?`<div class="tprog"><span class="track"><i style="width:${r}%"></i></span><span class="small muted">${n("tour.lobbiesPlayed",{a:s.progress.done,b:s.progress.total})}</span></div>`:s.status==="registration"?`<div class="tprog"><span class="track"><i style="width:${Math.round(s.count/s.size*100)}%"></i></span><span class="small"><b>${s.count}/${s.size}</b> ${n("tour.registered")}</span></div>`:`<span class="muted small">${n("tour.st."+s.status)}</span>`}</a>`}).join("")}</div>`:`<div class="panel empty">${n("tour.none")}</div>`};a(),E.querySelectorAll("[data-tf]").forEach(t=>t.onclick=()=>{xa.filter=t.dataset.tf,E.querySelectorAll("[data-tf]").forEach(s=>s.setAttribute("aria-selected",s===t)),a()})};let To=["info","bracket","table","log","manage"];fe.tournament=async function(e,a){if(e==="new"){ve("/admin/tours/new",!0);return}a=To.includes(a)?a:"info",E.innerHTML=`<div class="wrap"><main class="page tours">${_()}</main></div>`;let t;try{[t]=await Promise.all([tn("get?id="+encodeURIComponent(e)),Le(!0).catch(()=>null),je().catch(()=>null)])}catch(i){p("main").innerHTML=`<a class="back" href="/tournaments">← ${n("tour.all")}</a>`+(i.status===404?`<div class="panel empty">${n("tour.notFound")}</div>`:i.message==="no_service"?`<div class="panel empty">${n("tour.noService")}</div>`:te());return}if(X.current!=="tournament")return;document.title=`${t.title} — ${n("tour.title")} — W3Battle`;let s=To.filter(i=>i!=="manage"||t.me&&t.me.canManage);s.includes(a)||(a="info");let r=t.status==="registration"||t.status==="upcoming"?t.size:t.count;p("main").innerHTML=`<header class="panel thead">${'<span class="thead-i">'+sn("bracket")+"</span>"}<div><h1>${d(t.title)}</h1><p>${Ho(t)} · ${n("tour.nPlayers",{n:r})}</p></div>
      <span class="thead-r">${pa(t.status)}<a class="btn ghost2 sm" href="/tournaments">${n("tour.all")}</a></span></header>

    <nav class="tfilter" role="tablist">${s.map(i=>`<a role="tab" href="/tournament/${t.id}/${i}" aria-selected="${i===a}">${sn({info:"info",bracket:"bracket",table:"trophy",log:"log",manage:"gear"}[i])}${n("tour.tabs."+i)}</a>`).join("")}</nav>
    <div id="tbody"></div>`;let o=p("#tbody");({info:Ad,bracket:Md,table:Ld,log:Hd,manage:Pd})[a](t,o)};function wd(e){let a=e.progress.total?Math.round(e.progress.done/e.progress.total*100):0,t=e.status==="registration"||e.status==="upcoming"?e.count+" / "+e.size:e.count;return`<aside class="panel tticket"><div class="tprog"><span class="track big"><i style="width:${a}%"></i></span><span class="small muted">${n("tour.lobbiesPlayed",{a:e.progress.done,b:e.progress.total})}</span><b class="small">${a}%</b></div>
    ${pa(e.status)}<h2>${d(e.title)}</h2><p class="muted">${Nn(e)} · ${n("tour.nPlayers",{n:e.status==="registration"||e.status==="upcoming"?e.size:e.count})}</p>
    <dl><div><dt>${n("tour.k.format")}</dt><dd>${Nn(e)}</dd></div><div><dt>${n("tour.k.players")}</dt><dd>${t}</dd></div><div><dt>${n("tour.k.games")}</dt><dd>${n("tour.lobbyK",{k:e.lobbySize||4})}</dd></div>
      ${e.format==="swiss"?`<div><dt>${n("tour.k.tours")}</dt><dd>${e.swissRounds}${e.finalTop?" + "+n("tour.final").toLowerCase():""}</dd></div><div><dt>${n("tour.k.points")}</dt><dd>${(e.points||[]).join(" / ")}</dd></div>`:e.format==="groups"?`<div><dt>${n("tour.k.groupGames")}</dt><dd>${e.groupGames}</dd></div><div><dt>${n("tour.k.qual")}</dt><dd>${e.groupAdvance}</dd></div><div><dt>${n("tour.k.points")}</dt><dd>${(e.points||[]).join(" / ")}</dd></div><div><dt>${n("tour.k.advance")}</dt><dd>${n("tour.advN",{n:e.advance})}</dd></div>`:`<div><dt>${n("tour.k.advance")}</dt><dd>${n("tour.advN",{n:e.advance})}</dd></div>`}
      <div><dt>${n("tour.k.rounds")}</dt><dd>${e.totalRounds}</dd></div><div><dt>${n("tour.k.seeding")}</dt><dd>${n("tour.seed."+(e.seeding||"mmr"))}</dd></div><div><dt>${n("tour.k.map")}</dt><dd>${d(e.map||"—")}</dd></div></dl>
    <div class="tstub">${d(e.map||"Survival Chaos")}</div></aside>`}function Ad(e,a){let t=e.me||{},s=g=>e.prizes&&e.prizes[g-1]||"",r="";if(e.status==="finished"&&e.champion){let g=e.standings[0],m=Math.max(1,Math.round(((e.finishedAt||0)-(e.startAt||e.startedAt||0))/864e5));r=`<section class="panel tchampbox"><div class="tcb-main"><span class="eyebrow">${n("tour.champion")} · ${Sd(e.finishedAt)}</span>
        <h2>${Tn(g.bt)}${Bn(g.bt)}</h2>
        <div class="tcstats"><div><b>${sn("trophy")}${g.firsts}/${g.played}</b><span>${n("tour.firsts")}</span></div><div><b>${sn("hash")}${g.seed}</b><span>${n("tour.seedL")}</span></div><div><b>${sn("clock")}${m} ${n("tour.daysShort")}</b><span>${n("tour.lasted")}</span></div></div>
        ${s(1)?`<span class="tfund big">${sn("money")}${d(s(1))}</span>`:""}
        <h3>${n("tour.path")}</h3><ol class="tpath">${e.championPath.map((h,k)=>`<li><span class="tpn">${k+1}</span><div><b>${Lt(e,h.round-1)}</b>${h.group!=null?` <span class="muted small">· ${n("tour.groupL",{g:Wa(h.group)})}</span>`:""} <span class="muted small">${n("tour.gameN",{n:h.lobby})} · ${n("tour.placeN",{n:h.place})}${h.game?" · ":""}</span>${Bo(h.game)}
          <div class="small"><span class="muted">${n("tour.beat")}:</span> ${h.rivals.map(y=>Y(y)).join(", ")}</div></div></li>`).join("")}</ol>
        <a class="small" href="/tournament/${e.id}/table">${n("tour.allPlaces",{n:e.standings.length})} →</a>
        <span class="tcup" aria-hidden="true">${sn("trophy")}</span></div>
      <div class="tpodium"><span class="eyebrow">${n("tour.prizewinners")}</span>${e.standings.slice(1,4).map(h=>`<div class="tpz pz${h.place}"><span class="tpl">${h.place}</span>${h.place<=3?`<span class="eyebrow">${n("tour.medal."+h.place)}</span>`:""}
        <b>${Tn(h.bt)}${Bn(h.bt)}</b><span class="small muted">${h.round===e.rounds.length?n("tour.final")+", ":""}${n("tour.placeN",{n:h.place})} · ${n("tour.seedL")} #${h.seed} · ${n("tour.firstsShort")} ${h.firsts}/${h.played}</span>${s(h.place)?`<span class="tfund">${d(s(h.place))}</span>`:""}</div>`).join("")}</div></section>`}else if(e.status==="running"){let g=e.rounds[e.rounds.length-1],m=e.rounds.length-1;r=`<section class="panel tnow"><span class="eyebrow">${n("tour.st.running")} · ${Lt(e,m)} · ${n("tour.roundOf",{a:m+1,b:e.totalRounds})}</span>
      <h2>${n("tour.lobbiesLeft",{n:g.lobbies.filter(h=>!h.done).length})}</h2>
      <div class="tlobbymini">${g.lobbies.map(h=>`<div class="tlm${h.done?" done":""}"><b>${h.group!=null?n("tour.groupL",{g:Wa(h.group)})+" · ":""}${n("tour.gameN",{n:h.id})}</b>${h.players.map(k=>`<span>${k.place?`<i class="tplc p${k.place}">${k.place}</i>`:""}${Y(k.bt)}</span>`).join("")}</div>`).join("")}</div>
      <a class="btn ghost2" href="/tournament/${e.id}/bracket">${n("tour.openBracket")} →</a></section>`}else{let g=(e.startAt||0)-Date.now();r=`<section class="panel tnow"><span class="eyebrow">${e.status==="registration"?n("tour.regOpen"):n("tour.st."+e.status)}</span>
      <h2>${e.startAt?n("tour.startsAt",{d:rn(e.startAt)}):n("tour.noDate")}</h2>${g>0?`<p class="muted">${n("tour.in",{d:Rt(g)})}</p>`:""}
      <div class="tprog"><span class="track big"><i style="width:${Math.round(e.count/e.size*100)}%"></i></span><span><b>${e.count}/${e.size}</b> ${n("tour.registered")}</span></div>
      <div class="treg">${e.status!=="registration"?"":t.battletag?t.registered?`<span class="pill ok">✓ ${n("tour.youIn")}</span><button class="btn ghost2" type="button" data-leave>${n("tour.leave")}</button>`:e.count>=e.size?`<span class="muted">${n("tour.full")}</span>`:`<button class="btn primary" type="button" data-join>${n("tour.join")}</button>`:`${vn()}<span class="muted small">${n("tour.loginToJoin")}</span>`}<span class="terr" role="alert"></span></div>
      ${e.players.length?`<h3>${n("tour.participants")}</h3><div class="tchips">${e.players.map(m=>`<a class="tchip" href="${O("player",m.bt)}">${Tn(m.bt)}${Y(m.bt)}${nn(m.bt)}</a>`).join("")}</div>`:""}</section>`}let o=(e.prizes||[]).map((g,m)=>[m+1,g]).filter(([,g])=>g);a.innerHTML=`<div class="tinfo">${wd(e)}<div class="tright">${r}
    <div class="tgrid2">
      <section class="panel tbox"><h3>${n("tour.dates")}</h3><p><b>${n("tour.start")}:</b> ${rn(e.startAt)}</p><p class="muted small">${n("tour.created",{d:rn(e.createdAt)})}${e.startedAt?" · "+n("tour.startedAt",{d:rn(e.startedAt)}):""}</p>
        ${e.finishedAt?`<p><b>${n("tour.end")}:</b> ${rn(e.finishedAt)}</p>`:""}</section>
      <section class="panel tbox"><h3>${n("tour.organizer")}</h3><div class="torg"><span class="tava">${d(Ua(String(e.organizer||"?").split("#")[0]))}</span>${e.organizer?Bn(e.organizer):"—"}</div></section>
      <section class="panel tbox"><h3>${n("tour.prizeFund")}${e.prizeFund?` <span class="tfund">${sn("money")}${d(e.prizeFund)}</span>`:""}</h3>${o.length?`<ul class="tprizes">${o.map(([g,m])=>`<li><span>${n("tour.placeN",{n:g})}</span><b>${d(m)}</b></li>`).join("")}</ul>`:`<p class="muted">${n("tour.noPrizes")}</p>`}</section>
      <section class="panel tbox"><h3>${n("tour.sponsors")}</h3>${e.sponsors&&e.sponsors.length?`<div class="tchips">${e.sponsors.map(g=>`<span class="tchip">${Y(g)}</span>`).join("")}</div>`:'<p class="muted">—</p>'}</section>
    </div>
    ${e.desc?`<section class="panel tbox"><h3>${n("tour.about")}</h3><div class="post-body">${yt(e.desc)}</div></section>`:""}
    ${e.rules?`<section class="panel tbox"><h3>${n("tour.rules")}</h3><div class="post-body">${yt(e.rules)}</div></section>`:""}
  </div></div>`;let i=a.querySelector(".terr"),l=async g=>{try{await tn(g,{id:e.id}),Gs(e.id,"info")}catch(m){i&&(i.textContent=ua(m))}},c=a.querySelector("[data-join]");c&&(c.onclick=()=>l("register"));let u=a.querySelector("[data-leave]");u&&(u.onclick=()=>l("unregister"))}function $d(e){return!e.groups||!e.groups.length?"":`<section class="tgroups">${e.groups.map(a=>`<div class="panel tgrp"><h3>${n("tour.groupL",{g:Wa(a.group)})}<span class="muted small">${n("tour.gamesPlayed",{a:a.played,b:a.total})}</span></h3>
    <table class="mgt"><thead><tr><th>#</th><th>${n("tour.player")}</th><th class="n">${n("tour.pts")}</th><th class="n">${n("tour.firstsShort")}</th></tr></thead><tbody>${a.rows.map(t=>`<tr class="${t.qualified?"q":""}"><td>${t.rank}</td><td>${Tn(t.bt)}${Bn(t.bt)}</td><td class="n"><b>${t.points}</b></td><td class="n">${t.firsts}/${t.played}</td></tr>`).join("")}</tbody></table></div>`).join("")}</section>`}function Md(e,a){if(!e.rounds.length){a.innerHTML=`<div class="panel empty">${n("tour.noBracket2",{p:Vs(e.plan)})}</div>`;return}let t=e.me&&e.me.canManage&&e.status==="running",s=[];for(let o=0;o<e.totalRounds;o++){let i=e.rounds[o],l=e.plan[o]||{lobbies:1,players:4},c=Lt(e,o),u=t&&i&&(o===e.rounds.length-1||o===e.rounds.length-2&&!e.rounds[o+1].lobbies.some(g=>g.done));s.push(`<section class="tcol"><h3>${c}<span class="muted small">${i?n("tour.lobbiesN",{n:i.lobbies.length}):n("tour.waiting")}</span></h3>
      ${i?i.lobbies.map(g=>`<article class="tlob${g.done?" done":""}${g.bye?" bye":""}" data-lob="${g.id}"><header><b>${g.group!=null?n("tour.groupL",{g:Wa(g.group)})+" · ":""}${n("tour.gameN",{n:g.id})}</b>${Bo(g.game)}${g.bye?`<span class="muted small">${n("tour.bye")}</span>`:g.done?'<span class="tok">✓</span>':`<span class="muted small">${n("tour.pending")}</span>`}</header>
        <ol>${g.players.slice().sort((m,h)=>(m.place||9)-(h.place||9)||m.seed-h.seed).map(m=>`<li class="${m.advances||g.bye?"mgv":""}${m.place===1&&!g.bye?" win":""}">${m.place&&!g.bye?`<i class="tplc p${m.place}">${m.place}</i>`:'<i class="tplc">·</i>'}${Tn(m.bt)}${Bn(m.bt)}${m.pts!=null?`<span class="tpts">+${m.pts}</span>`:""}<span class="tsd">#${m.seed}</span></li>`).join("")}</ol>
        ${u&&!g.bye?`<button type="button" class="linkbtn" data-res="${g.id}">${g.done?n("tour.editResult"):n("tour.enterResult")}</button>`:""}</article>`).join(""):Array.from({length:l.lobbies},()=>`<article class="tlob ghost"><header><b>${n("tour.tbd")}</b></header><ol>${Array.from({length:Math.min(e.lobbySize||4,Math.max(1,Math.ceil((l.players||4)/l.lobbies)))},()=>'<li><i class="tplc">·</i><span class="muted">—</span></li>').join("")}</ol></article>`).join("")}</section>`)}let r=e.format==="swiss"?n("tour.hintSwiss",{p:(e.points||[]).join("/")}):e.format==="groups"?n("tour.hintGroups",{q:e.groupAdvance,n:e.advance}):n("tour.bracketHint",{n:e.advance});a.innerHTML=`<p class="muted small">${r}</p>${$d(e)}<div class="tbracket">${s.join("")}</div>`,a.querySelectorAll("[data-res]").forEach(o=>o.onclick=()=>Ud(e,+o.dataset.res,o.closest(".tlob")))}function Ud(e,a,t){let s=e.rounds.flatMap(u=>u.lobbies).find(u=>u.id===a);if(!s||t.querySelector(".tresf"))return;let r=s.players.length,o=document.createElement("div");o.className="tresf",o.innerHTML=`<p class="small muted">${n("tour.resHint")}</p>${s.players.map((u,g)=>`<label class="tresr"><span>${Y(u.bt)}</span><select data-p="${d(u.bt)}">${Array.from({length:r},(m,h)=>`<option value="${h+1}"${(u.place||g+1)===h+1?" selected":""}>${h+1}</option>`).join("")}</select></label>`).join("")}
    <label class="tresr"><span>${n("tour.gameNum")}</span><input data-g value="${d(s.game||"")}" placeholder="#293" maxlength="40"></label>
    <div class="tresa"><span class="terr" role="alert"></span>${s.done?`<button type="button" class="linkbtn danger" data-clear>${n("tour.clearResult")}</button>`:""}<button type="button" class="btn ghost2 sm" data-cancel>${n("forum.cancel")}</button><button type="button" class="btn primary sm" data-save>${n("adm.save")}</button></div>`,t.appendChild(o);let i=o.querySelector(".terr");o.querySelector("[data-cancel]").onclick=()=>o.remove();let l=async u=>{try{await tn("result",Object.assign({id:e.id,lobby:s.id},u)),Gs(e.id,"bracket")}catch(g){i.textContent=ua(g)}};o.querySelector("[data-save]").onclick=()=>{let u={};if(o.querySelectorAll("[data-p]").forEach(g=>u[g.dataset.p]=+g.value),new Set(Object.values(u)).size!==r){i.textContent=n("tour.err.bad_places");return}l({places:u,game:o.querySelector("[data-g]").value})};let c=o.querySelector("[data-clear]");c&&(c.onclick=()=>l({clear:!0}))}function Ld(e,a){if(!e.standings.length){a.innerHTML=`<div class="panel">${e.players.length?`<div class="tablewrap"><table class="mgt"><thead><tr><th>#</th><th>${n("tour.player")}</th><th>${n("tour.regAt")}</th></tr></thead><tbody>${e.players.map((r,o)=>`<tr><td>${o+1}</td><td>${Tn(r.bt)}${Bn(r.bt)} ${nn(r.bt)}</td><td class="small muted">${rn(r.at)}</td></tr>`).join("")}</tbody></table></div>`:`<div class="empty">${n("tour.noPlayers")}</div>`}</div>`;return}let t=r=>e.prizes&&e.prizes[r-1]||"",s=e.status==="finished";a.innerHTML=`<section class="panel"><div class="tablewrap"><table class="mgt tstand"><thead><tr><th>${n("tour.place")}</th><th>${n("tour.player")}</th><th class="n">${n("tour.seedL")}</th><th>${n("tour.reached")}</th>${e.format!=="se"?`<th class="n">${n("tour.pts")}</th>`:""}<th class="n">${n("tour.firstsShort")}</th><th class="hide-sm">${n("tour.prize")}</th></tr></thead><tbody>
    ${e.standings.map(r=>`<tr class="${s&&r.place<=3?"pz"+r.place:""}"><td>${s?r.place<=3?`<span class="medal m${r.place}">${r.place}</span>`:r.place:r.alive?'<span class="muted">—</span>':r.place}</td>
      <td>${Tn(r.bt)}${Bn(r.bt)} ${nn(r.bt)}</td><td class="n">#${r.seed}</td>
      <td>${r.alive?`<span class="tpill ts-running">${n("tour.playing")}</span> `:""}${r.round?Lt(e,r.round-1):r.stage==="group"?n("tour.groupL",{g:Wa(r.group)})+(r.groupRank?` · ${n("tour.placeN",{n:r.groupRank})}`:""):n("tour.stg.swiss")}${r.lobbyPlace&&r.round?` <span class="muted small">· ${n("tour.placeInLobby",{n:r.lobbyPlace})}</span>`:""}</td>${e.format!=="se"?`<td class="n"><b>${r.points}</b></td>`:""}
      <td class="n">${r.firsts}/${r.played}</td><td class="hide-sm">${s&&t(r.place)?`<b class="tfund">${d(t(r.place))}</b>`:""}</td></tr>`).join("")}
  </tbody></table></div></section>${s?"":`<p class="muted small">${n("tour.tableNote")}</p>`}`}function Hd(e,a){let t={create:"✚",edit:"✎",join:"＋",leave:"－",add:"＋",remove:"－",open:"🔓",close:"🔒",start:"▶",unstart:"↶",result:"✓",clear:"↺",finish:"🏆",cancel:"✕",reopen:"↻"};a.innerHTML=`<section class="panel tbox">${e.log.length?`<ul class="tlog">${e.log.map(s=>`<li><span class="tli">${t[s.type]||"•"}</span><div><b>${n("tour.ev."+s.type)}</b>${s.by?` <span class="muted">· ${Y(s.by)}</span>`:""}${s.text?`<div class="small">${s.type==="finish"?d(n("tour.champion"))+": "+Y(s.text):s.type==="add"||s.type==="remove"?Y(s.text):d(s.type==="start"?n("tour.nPlayers",{n:s.text}):s.text)}</div>`:""}</div><span class="small muted nowrap">${rn(s.at)}</span></li>`).join("")}</ul>`:`<p class="muted">${n("adm.logEmpty")}</p>`}</section>`}function Pd(e,a){Co(e,a)}async function Co(e,a){if(!a&&(E.innerHTML=`<div class="wrap"><main class="page tours"><a class="back" href="/tournaments">← ${n("tour.all")}</a><header><h1>${n("tour.create")}</h1></header><div id="tbody"></div></main></div>`,a=p("#tbody"),!In())){a.innerHTML=`<div class="panel empty">${n("tour.err.forbidden")}</div>`;return}let t=e||{title:"",size:16,advance:1,format:"se",lobbySize:4,points:[3,2,1,0],swissRounds:3,finalTop:!0,groupGames:2,groupAdvance:2,seeding:"mmr",map:"Survival Chaos Reborn 1.59a",prizes:[],sponsors:[],prizeFund:"",desc:"",rules:"",startAt:null,organizer:""},s=e&&!["upcoming","registration"].includes(e.status),r=m=>{if(!m)return"";let h=new Date(m),k=y=>String(y).padStart(2,"0");return`${h.getFullYear()}-${k(h.getMonth()+1)}-${k(h.getDate())}T${k(h.getHours())}:${k(h.getMinutes())}`},o=e?e.status:null,i=(m,h,k="ghost2")=>`<button type="button" class="btn ${k} sm" data-ta="${m}">${h}</button>`;a.innerHTML=`${e?`<section class="panel tbox tctl"><h3>${n("tour.state")}: ${pa(o)}</h3><div class="tctlb">
      ${o==="upcoming"||o==="cancelled"?i("open",n("tour.a.open")):""}${o==="registration"?i("close",n("tour.a.close")):""}
      ${o==="upcoming"||o==="registration"?i("start",n("tour.a.start",{n:e.players.length}),"primary"):""}
      ${o==="running"&&!e.rounds.some(m=>m.lobbies.some(h=>h.done))?i("unstart",n("tour.a.unstart")):""}
      ${o==="finished"?i("reopen",n("tour.a.reopen")):""}${o!=="finished"&&o!=="cancelled"?i("cancel",n("tour.a.cancel")):""}
      ${e.me&&e.me.canDelete?`<button type="button" class="btn ghost2 sm danger" data-ta="delete">${n("tour.a.delete")}</button>`:""}</div>
      <p class="terr" role="alert" id="tcerr"></p></section>`:""}
    <form class="panel tbox tform" id="tform"><h3>${n(e?"tour.settings":"tour.newT")}</h3>
      <label class="tf wide"><span>${n("tour.k.title")}</span><input name="title" maxlength="80" required value="${d(t.title)}" placeholder="Tournament November #1"></label>
      <label class="tf"><span>${n("tour.start")}</span><input name="startAt" type="datetime-local" value="${r(t.startAt)}"></label>
      <fieldset class="tfmt wide"${s?" disabled":""}><legend>${n("tour.k.format")}</legend>${["se","swiss","groups"].map(m=>`<label class="tfo"><input type="radio" name="format" value="${m}"${(t.format||"se")===m?" checked":""}><b>${n("tour.fmt."+m)}</b><span class="small muted">${n("tour.fmtDesc."+m)}</span></label>`).join("")}</fieldset>
      <label class="tf"><span>${n("tour.k.size")}</span><input name="size" type="number" min="2" max="128" step="1" value="${t.size||16}" ${s?"disabled":""}></label>
      <label class="tf"><span>${n("tour.k.lobbySize")}</span><select name="lobbySize" ${s?"disabled":""}>${[2,3,4].map(m=>`<option value="${m}"${(t.lobbySize||4)===m?" selected":""}>${n("tour.lobbyK",{k:m})}</option>`).join("")}</select></label>
      <label class="tf" data-for="se groups"><span>${n("tour.k.advance")}</span><select name="advance" ${s?"disabled":""} data-adv></select></label>
      <label class="tf" data-for="swiss"><span>${n("tour.k.tours")}</span><input name="swissRounds" type="number" min="1" max="12" value="${t.swissRounds||3}" ${s?"disabled":""}></label>
      <label class="tf tchk" data-for="swiss"><input name="finalTop" type="checkbox"${t.finalTop!==!1?" checked":""} ${s?"disabled":""}><span>${n("tour.k.finalTop")}</span></label>
      <label class="tf" data-for="groups"><span>${n("tour.k.groupGames")}</span><input name="groupGames" type="number" min="1" max="6" value="${t.groupGames||2}" ${s?"disabled":""}></label>
      <label class="tf" data-for="groups"><span>${n("tour.k.qual")}</span><select name="groupAdvance" ${s?"disabled":""} data-qual></select></label>
      <div class="tf wide" data-for="swiss groups"><span>${n("tour.k.pointsFull")}</span><div class="tpinputs" data-pts></div></div>
      <p class="tplanbox wide" id="tplan"></p>
      <label class="tf"><span>${n("tour.k.seeding")}</span><select name="seeding" ${s?"disabled":""}>${["mmr","random","order"].map(m=>`<option value="${m}"${t.seeding===m?" selected":""}>${n("tour.seed."+m)}</option>`).join("")}</select></label>
      <label class="tf"><span>${n("tour.k.map")}</span><input name="map" maxlength="60" value="${d(t.map||"")}"></label>
      <label class="tf"><span>${n("tour.organizer")}</span><input name="organizer" maxlength="32" value="${d(t.organizer||"")}" placeholder="Name#1234" list="tregs"></label>
      <label class="tf"><span>${n("tour.prizeFund")}</span><input name="prizeFund" maxlength="60" value="${d(t.prizeFund||"")}" placeholder="5000 ₽"></label>
      ${[1,2,3,4].map(m=>`<label class="tf"><span>${n("tour.prizeN",{n:m})}</span><input name="prize${m}" maxlength="80" value="${d((t.prizes||[])[m-1]||"")}"></label>`).join("")}
      <label class="tf wide"><span>${n("tour.sponsors")}</span><input name="sponsors" maxlength="300" value="${d((t.sponsors||[]).join(", "))}" placeholder="${n("tour.sponsorsPh")}"></label>
      <label class="tf wide"><span>${n("tour.about")}</span><textarea name="desc" rows="4" maxlength="3000">${d(t.desc||"")}</textarea></label>
      <label class="tf wide"><span>${n("tour.rules")}</span><textarea name="rules" rows="4" maxlength="3000">${d(t.rules||"")}</textarea></label>
      ${s?`<p class="muted small wide">${n("tour.lockedNote")}</p>`:""}
      <div class="tresa wide"><span class="terr" role="alert"></span><button class="btn primary" type="submit">${n(e?"adm.save":"tour.create")}</button></div></form>
    ${e&&(o==="upcoming"||o==="registration")?`<section class="panel tbox"><h3>${n("tour.participants")} · ${e.count}/${e.size}</h3>
      <form class="mgrow" id="tadd"><input id="tbt" list="tregs" placeholder="${n("adm.btPh")}" autocomplete="off"><button class="btn ghost2" type="submit">${n("tour.addPlayer")}</button></form><p class="terr" id="taerr" role="alert"></p>
      <ul class="tplist">${e.players.map(m=>`<li>${Tn(m.bt)}${Bn(m.bt)}${nn(m.bt)}<span class="muted small">${rn(m.at)}</span><button type="button" class="linkbtn danger" data-rmp="${d(m.bt)}">${n("adm.remove")}</button></li>`).join("")}</ul></section>`:""}
    <datalist id="tregs">${[...na.values()].map(m=>`<option value="${d(m.bt)}">`).join("")}</datalist>`;let l=m=>{ve(`/tournament/${m}/manage`),e&&+m===e.id&&fe.tournament(String(m),"manage")},c=p("#tform"),u=()=>{let m=(c.querySelector("[name=format]:checked")||{}).value||"se",h=+c.elements.lobbySize.value;c.querySelectorAll("[data-for]").forEach(L=>L.hidden=!L.dataset.for.split(" ").includes(m));let k=(L,U)=>{let A=+L.value||U;L.innerHTML=Array.from({length:h-1},(b,M)=>`<option value="${M+1}"${Math.min(A,h-1)===M+1?" selected":""}>${n("tour.advN",{n:M+1})}</option>`).join("")};k(c.querySelector("[data-adv]"),t.advance||1),k(c.querySelector("[data-qual]"),t.groupAdvance||2);let y=c.querySelector("[data-pts]"),w=[...y.querySelectorAll("input")].map(L=>+L.value);if(w.length!==h){let L=(w.length?null:t.points&&t.points.length===h?t.points:{2:[1,0],3:[2,1,0],4:[3,2,1,0]}[h])||{2:[1,0],3:[2,1,0],4:[3,2,1,0]}[h];y.innerHTML=L.map((U,A)=>`<label><span class="small muted">${n("tour.placeN",{n:A+1})}</span><input type="number" min="0" max="100" value="${U}" ${s?"disabled":""}></label>`).join("")}let f=Math.max(2,Math.min(128,+c.elements.size.value||2)),v=e&&e.count?e.count:f,R={format:m,lobbySize:h,advance:+c.elements.advance.value||1,swissRounds:+c.elements.swissRounds.value||3,finalTop:c.elements.finalTop.checked,groupGames:+c.elements.groupGames.value||2,groupAdvance:+c.elements.groupAdvance.value||1},$=Po(R,f);p("#tplan").innerHTML=`<b>${n("tour.planFor",{n:f})}:</b> ${Vs($)} <span class="muted">· ${n("tour.lobbiesTotal",{n:$.reduce((L,U)=>L+U.lobbies,0)})}</span>${e&&e.count&&e.count!==f?`<br><span class="muted small">${n("tour.planNow",{n:e.count,p:Vs(Po(R,e.count))})}</span>`:""}`};c.addEventListener("input",u),c.addEventListener("change",u),u(),p("#tform").onsubmit=async m=>{m.preventDefault();let h=m.target,k=h.querySelector(".terr");k.textContent="";let y=f=>h.elements[f]?h.elements[f].value:"",w={title:y("title"),startAt:y("startAt")?new Date(y("startAt")).getTime():0,size:+y("size"),advance:+y("advance"),format:(h.querySelector("[name=format]:checked")||{}).value||"se",lobbySize:+y("lobbySize"),swissRounds:+y("swissRounds"),finalTop:!!(h.elements.finalTop&&h.elements.finalTop.checked),groupGames:+y("groupGames"),groupAdvance:+y("groupAdvance"),points:[...h.querySelectorAll("[data-pts] input")].map(f=>+f.value||0),seeding:y("seeding"),map:y("map"),organizer:y("organizer").trim(),prizeFund:y("prizeFund"),prizes:[1,2,3,4].map(f=>y("prize"+f)),sponsors:y("sponsors").split(",").map(f=>f.trim()).filter(Boolean),desc:y("desc"),rules:y("rules")};if(w.title.trim().length<3){k.textContent=n("tour.err.short_title");return}try{let f=await tn("save",Object.assign({fields:w},e?{id:e.id}:{}));he(n("tour.saved")),l(f.id)}catch(f){k.textContent=ua(f)}},a.querySelectorAll("[data-ta]").forEach(m=>m.onclick=async()=>{let h=m.dataset.ta;if(["start","cancel","delete","unstart","reopen"].includes(h)&&m.dataset.sure!=="1"){m.dataset.sure="1",m.textContent=n("adm.sure")+" "+m.textContent;return}try{let k=await tn("action",{id:e.id,action:h});he(n("tour.saved")),k.deleted?ve("/tournaments"):Gs(e.id,h==="start"?"bracket":"manage")}catch(k){p("#tcerr").textContent=ua(k)}});let g=p("#tadd");g&&(g.onsubmit=async m=>{m.preventDefault();let h=p("#tbt").value.trim();try{await tn("action",{id:e.id,action:"add",battletag:h}),fe.tournament(String(e.id),"manage")}catch(k){p("#taerr").textContent=ua(k)}}),a.querySelectorAll("[data-rmp]").forEach(m=>m.onclick=async()=>{try{await tn("action",{id:e.id,action:"remove",battletag:m.dataset.rmp}),fe.tournament(String(e.id),"manage")}catch(h){p("#taerr").textContent=ua(h)}})}let se={on:!1},Eo=["red","white","map"];(function(){try{let e=new URLSearchParams(location.search).get("design");(e==="new"||e==="old")&&F.set("design",e)}catch{}se.fan=F.get("design")==="old",document.documentElement.classList.toggle("fan-design",se.fan),se.on=!0,se.skin=Eo.includes(F.get("skin"))?F.get("skin"):"red",document.documentElement.classList.toggle("d2",se.on),xs()})();function xs(){let e=document.documentElement;["red","white"].forEach(a=>e.classList.toggle(a,se.on&&(se.fan?a==="red":se.skin===a))),se.on?e.setAttribute("data-theme",se.skin==="white"?"light":"dark"):xe()}let Oa=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Bd(e){F.set("design",e?"new":"old"),se.fan=!e,se.on=!0;let a=()=>{document.documentElement.classList.add("d2"),document.documentElement.classList.toggle("fan-design",se.fan),xs(),Yn(),X()};document.startViewTransition&&!Oa()?document.startViewTransition(a):a()}function Td(e){F.set("skin",e),se.skin=e;let a=()=>{xs(),Yn(),X()};document.startViewTransition&&!Oa()?document.startViewTransition(a):a()}let Ws={home:'<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',ladder:'<path d="M5 20V10M12 20V4M19 20v-7"/>',tournaments:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1.5A3.5 3.5 0 0 0 8 11M16 6h3v1.5A3.5 3.5 0 0 1 16 11M12 13v4M8.5 20h7"/>',matches:'<path d="M4 5h16v14H4zM4 9h16M9 13h6"/>',races:'<path d="M12 3 4 7v6c0 4 3.5 7 8 8 4.5-1 8-4 8-8V7z"/>',stats:'<path d="M4 19h16M7 16v-5M12 16V6M17 16v-8"/>',labstats:'<path d="M4 19h16M7 16v-5M12 16V6M17 16v-8"/><circle cx="18" cy="5" r="2"/>',lab:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M7.5 14h9"/>',guide:'<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM17 7h2v13"/>',forum:'<path d="M4 5h12v9H8l-4 3zM20 9v10l-3-2h-6"/>',tiers:'<path d="M3 4h5v5H3zM10 6.5h11M3 10h5v5H3zM10 12.5h8M3 16h5v5H3zM10 18.5h5"/>',builds:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/><circle cx="4" cy="7" r="2"/><circle cx="16" cy="10" r="2"/>',balance:'<path d="M12 4v16M5 20h14M4 8h16M4 8l-2.5 6h5zM20 8l-2.5 6h5z"/>',discord:'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4h0A2.5 2.5 0 0 1 4 13.5z"/><circle cx="8.5" cy="10" r="1"/><circle cx="12" cy="10" r="1"/><circle cx="15.5" cy="10" r="1"/>'},Ht="https://discord.gg/y9JuVjhJZA",Cd=[["play",["home","ladder","tournaments","matches"]],["know",["races","stats","lab","labstats","tiers","builds","balance","guide"]],["community",["discord","patreon","boosty","paypal"]]],Ia={patreon:["Patreon","https://www.patreon.com/c/SurvivalChaosReborn"],boosty:["Boosty","https://boosty.to/thepuppetmaster"],paypal:["PayPal","https://www.paypal.com/donate/?business=lyapareyko%40gmail.com&currency_code=USD"]},Ed=["races","stats"],Do=e=>e==="balance"?!!(ae.user&&ae.user.balance):!Ed.includes(e)||ae.user&&(en[ae.user.role]||0)>=2;function Dd(e){e=e.filter(Do);let a=t=>Ia[t]?`<a href="${Ia[t][1]}" class="ndiscord" target="_blank" rel="noopener">${se.on?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>':""}<span>${Ia[t][0]}</span><i class="next" aria-hidden="true">↗</i></a>`:t==="discord"?`<a href="${Ht}" class="ndiscord" target="_blank" rel="noopener">${se.on?`<svg viewBox="0 0 24 24" aria-hidden="true">${Ws.discord}</svg>`:""}<span>${n("nav.discord")}</span><i class="next" aria-hidden="true">↗</i></a>`:`<a href="/${{home:"",labstats:"lab/stats"}[t]??t}" data-k="${t}">${se.on?`<svg viewBox="0 0 24 24" aria-hidden="true">${Ws[t]||""}</svg>`:""}<span>${n("nav."+t)}</span></a>`;return se.on?Cd.map(([t,s])=>`<div class="ngroup"><span class="nglabel">${n("d2.ng."+t)}</span>${s.filter(Do).map(a).join("")}</div>`).join(""):e.map(a).join("")}function Vd(){let e=p("#lang");!e||!se.on||(e.innerHTML=`<span class="lseg"><b class="${C==="ru"?"on":""}">Русский</b><b class="${C==="en"?"on":""}">English</b></span>`)}function Gd(){let e=document.querySelector(".top .tools");if(!e)return;let a=p("#design");a||(a=document.createElement("button"),a.id="design",a.type="button",a.onclick=()=>Bd(se.fan)),se.on?(a.className="chipbtn designbtn",e.insertBefore(a,p("#lang"))):(a.className="designfab",document.body.appendChild(a)),a.innerHTML=se.fan?`<span class="spark" aria-hidden="true">✦</span><span>${n("d2.try")}</span>`:`<span class="db-l">${n("d2.back")}</span><span class="db-s">${n("d2.backShort")}</span>`,a.title=se.fan?n("d2.tryHint"):n("d2.backHint");let t=p("#skin");se.on?(t||(t=document.createElement("div"),t.id="skin",t.className="chipbtn skinseg",t.setAttribute("role","radiogroup"),t.onclick=r=>{let o=r.target.closest("[data-skin]");o&&o.dataset.skin!==se.skin&&Td(o.dataset.skin)}),e.insertBefore(t,a),t.setAttribute("aria-label",n("d2.skin")),t.title=n("d2.skinHint"),t.innerHTML=Eo.map(r=>`<button type="button" role="radio" data-skin="${r}" aria-checked="${se.skin===r}"${se.skin===r?' class="on"':""}><i class="skdot sk-${r}" aria-hidden="true"></i>${n("d2.skins."+r)}</button>`).join("")):t&&t.remove();let s=p("#d2search");se.on?(s||(s=document.createElement("button"),s.id="d2search",s.type="button",s.className="d2search",document.querySelector(".top .wrap").insertBefore(s,p("#nav")),s.onclick=()=>Bt()),s.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg><span>${n("d2.search")}</span><kbd>Ctrl K</kbd>`):s&&s.remove()}function xd(){let e=ae.user?.battletag;return e?`<a class="fan-join fan-profile" href="/me"><img class="fan-profile-crest" src="/assets/chaos/survival-chaos-emblem-v2.svg" alt="" width="48" height="48"><small>ЛИЧНЫЙ ПРОФИЛЬ</small><strong>${d(e.split("#")[0])}</strong><span>МОЙ КАБИНЕТ →</span></a>`:'<a class="fan-join" href="/me"><strong>ВСТУПАЙ В БИТВУ</strong><span>ВОЙТИ ЧЕРЕЗ BATTLE.NET →</span></a>'}function Wd(){let e=n("d2.heroTitle"),a=/^(\S+)\s+(.*?)(born)$/i.exec(e);return a?`${d(a[1])}<br><span class="nw">${d(a[2])}<span class="d2born">${d(a[3])}<img class="d2dragon" src="/assets/site-v1/art-6727a0ebdb47d520/img/dragon.webp" alt="" width="520" height="421" decoding="async"></span></span>`:d(e)}function Od(){return`<section class="hero d2hero">
      <div class="wrap">
        <div class="d2intro">
          <h1 class="d2title">${Wd()}</h1>
          <p class="lead">${n("d2.heroLead")}</p>
          <div class="cta"><a class="btn primary" href="/ladder">${n("d2.ctaLadder")}</a><a class="btn ghost" href="/tournaments">${n("nav.tournaments")}</a><button type="button" class="btn ghost" data-pal>${n("d2.findPlayer")}</button></div>
          <div class="facts" id="facts"><div><b>—</b><span>${n("hero.f.players")}</span></div><div><b>—</b><span>${n("hero.f.today")}</span></div><div><b>—</b><span>${n("hero.f.avg")}</span></div></div>
        </div>
        <div class="d2hero-stats">
          <article class="panel d2card" id="d2season"><h2>${n("d2.season")}</h2>${_()}</article>
          <section class="d2hero-races"><div class="sec-h"><h2>${n("home.meta")}</h2><a href="/stats">${n("nav.stats")}</a></div>${Qe()}<div class="panel" id="h-meta">${_()}</div><p class="muted small">${n("home.metaNote",{n:3})}</p></section>
        </div>
      </div>
    </section>
    <div class="wrap"><main class="page d2home">
      ${ea()}
      <div id="h-me"></div>
      <div class="d2row3 d2home-community">
        <article class="panel d2card" id="d2tour"><h2>${n("nav.tournaments")}</h2>${_()}</article>
        <article class="panel d2card d2discord" id="d2discord">${Go()}</article>
      </div>
      <div class="d2chat">${fs()}</div>
      <div class="grid2">
        <section><div class="sec-h"><h2>${n("d2.leaders")}</h2><a href="/ladder">${n("home.all")}</a></div>${Qe()}<div class="panel tablewrap" id="h-top">${_()}</div></section>
        <div class="d2side">
          <section><div class="sec-h"><h2>${n("str.title")}</h2><a href="https://www.twitch.tv/directory/category/warcraft-iii" target="_blank" rel="noopener">${n("str.all")}</a></div><div class="panel strpanel" id="h-streams">${_()}</div></section>
        </div>
      </div>
      <section><div class="sec-h"><h2>${n("d2.recent")}</h2><span class="seg" id="hrt"></span><a href="/matches">${n("home.allm")}</a></div>${Qe()}<div class="matches c2" id="h-recent">${_()}</div></section>
      <section class="d2news" id="d2news" hidden></section>
    </main></div>`}function Id(){return se.fan?Fd():Od()}function Fd(){return`<div class="fan-home"><section class="fan-cover"><div class="fan-cover-art"></div><div class="fan-title"><span>WARCRAFT III COMMUNITY</span><h1>SURVIVAL<br><em>CHAOS</em></h1><p>Четыре армии. Одна арена. Один победитель.</p></div></section>
<main class="fan-layout wrap page d2home"><div class="fan-primary">
<a class="fan-feature" href="/guide"><div><span class="fan-tag">SURVIVAL CHAOS REBORN</span><h2>Твоя армия.<br>Твоя история.</h2><p>Вступай в битву за центр арены</p><span class="fan-feature-link">Начать играть <b>↗</b></span><span class="fan-feature-chapter">01 / ВСТУПЛЕНИЕ В АРЕНУ</span></div></a>
<div class="fan-ticker"><b>W3BATTLE</b><span>Рейтинг · Сезоны · Матчи · Сообщество</span><a href="/matches">Все матчи →</a></div>
<div class="d2chat fan-block fan-chat-priority">${fs()}</div>
<section class="fan-block"><div class="sec-h"><h2>ПОСЛЕДНИЕ СРАЖЕНИЯ</h2><span class="seg" id="hrt"></span><a href="/matches">Все матчи →</a></div>${Qe()}<div class="matches c2" id="h-recent">${_()}</div></section>
<section class="fan-block"><div class="sec-h"><h2>ЛЕГЕНДЫ АРЕНЫ</h2><a href="/ladder">Рейтинг →</a></div>${Qe()}<div class="panel tablewrap" id="h-top">${_()}</div></section>
<section class="fan-block fan-streams"><div class="sec-h"><h2>НАБЛЮДАЙ ЗА ИГРОЙ</h2><a href="https://www.twitch.tv/directory/category/warcraft-iii" target="_blank" rel="noopener">Twitch ↗</a></div><div class="panel strpanel" id="h-streams">${_()}</div></section>
<section class="d2news" id="d2news" hidden></section>
</div><aside class="fan-sidebar">${xd()}<div class="fan-side-links"><a href="/ladder"><i>01</i><strong>Рейтинг</strong><small>Путь к вершине</small><b aria-hidden="true">↗</b></a><a href="/tournaments"><i>02</i><strong>Турниры</strong><small>Сражайся за титул</small><b aria-hidden="true">↗</b></a><a href="/stats"><i>03</i><strong>Статистика</strong><small>Изучи свою игру</small><b aria-hidden="true">↗</b></a><a href="/guide"><i>04</i><strong>Как играть</strong><small>Твой первый бой</small><b aria-hidden="true">↗</b></a></div>
<div class="fan-race-art"><span>ЗНАЙ СВОЮ АРМИЮ</span><strong>Сила каждой расы</strong><a href="/stats">Исследовать →</a></div>
<article class="panel d2card" id="d2season"><h2>СЕЗОН АРЕНЫ</h2>${_()}</article>
<section class="fan-block"><div class="sec-h"><h2>РАСЫ НА АРЕНЕ</h2></div>${Qe()}<div class="panel" id="h-meta">${_()}</div></section>
<article class="panel d2card" id="d2tour"><h2>ТУРНИРЫ</h2>${_()}</article><article class="panel d2card d2discord" id="d2discord">${Go()}</article>
<div class="facts" id="facts"><div><b>—</b><span>игроков</span></div><div><b>—</b><span>матчей сегодня</span></div><div><b>—</b><span>минут в игре</span></div></div></aside><div class="fan-personal">${ea()}<div id="h-me"></div></div></main></div>`}async function Vo(e=!1){e||(E.querySelectorAll("[data-pal]").forEach(t=>t.onclick=()=>Bt()),Dt(p("#h-streams")).catch(()=>{let t=p("#h-streams");t&&(t.innerHTML=te())}));let a=[];try{a=(await Le(!0)).filter(st),await je().catch(()=>null),await hn().catch(()=>null)}catch{}X.current!=="home"||!se.on||((async()=>{let t=p("#d2season");if(t)try{let s=Ms(En()),{to:r}=Us(s.y,s.q),o=await uo(s.y,s.q),{q:i}=mo(o.players);if(!t.isConnected)return;t.innerHTML=`<h2>${n("season.name",{q:s.q})} · ${s.y}</h2>${Qe()}<p class="muted small">${Rt(r-En())}</p>
        ${i.length?`<ol class="d2top">${i.slice(0,5).map(l=>`<li><span class="d2r r${l.rank}">${l.rank}</span><a href="${O("player",l.tag)}">${Y(l.tag)}</a>${nn(l.tag)}<b class="num">${Math.round(l.pts)}</b></li>`).join("")}</ol>`:`<p class="muted">${n("season.noGames")}</p>`}
        <a class="d2more" href="/ladder">${n("d2.seasonTable")}</a>`}catch{t.innerHTML=`<h2>${n("d2.season")}</h2><p class="muted">${n("d2.noData")}</p>`}})(),(async()=>{let t=p("#d2tour");if(t)try{let s=(await tn("list")).tournaments,r=s.find(i=>i.status==="running")||s.filter(i=>i.status==="registration").sort((i,l)=>(i.startAt||9e15)-(l.startAt||9e15))[0]||s.find(i=>i.status==="finished");if(!t.isConnected)return;if(!r){t.innerHTML=`<h2>${n("nav.tournaments")}</h2><p class="muted">${n("tour.none")}</p>`;return}let o=r.status==="registration"?Math.round(r.count/r.size*100):r.progress.total?Math.round(r.progress.done/r.progress.total*100):0;t.innerHTML=`<h2>${n("nav.tournaments")}</h2><a class="d2tlink" href="/tournament/${r.id}">${pa(r.status)}<b>${d(r.title)}</b><span class="muted small">${Ho(r)}</span>
        ${r.status==="finished"&&r.champion?`<span class="d2champ">${n("tour.champion")}: ${Y(r.champion)}</span>`:`<span class="tprog"><span class="track"><i style="width:${o}%"></i></span><span class="small">${r.status==="registration"?`${r.count}/${r.size} ${n("tour.registered")} · ${rn(r.startAt)}`:n("tour.lobbiesPlayed",{a:r.progress.done,b:r.progress.total})}</span></span>`}</a>
        <a class="d2more" href="/tournaments">${n("tour.all")}</a>`}catch{t.innerHTML=`<h2>${n("nav.tournaments")}</h2><p class="muted">${n("d2.noData")}</p>`}})())}function Go(){return`<div class="dchead"><span class="dcico" aria-hidden="true"><svg viewBox="0 0 24 24">${Ws.discord}</svg></span><h2>${n("d2.discord.title")}</h2></div>
    <p class="muted">${n("d2.discord.text")}</p>
    <div class="dctags"><span>${n("d2.discord.p1")}</span><span>${n("d2.discord.p2")}</span><span>${n("d2.discord.p3")}</span></div>
    <a class="btn primary dcjoin" href="${Ht}" target="_blank" rel="noopener">${n("d2.discord.join")}<i aria-hidden="true">↗</i></a>`}function m0(e){let a=p("#warmap");if(!a)return;if(!e){a.querySelector(".wm-cap").textContent=n("d2.noData");return}let t=[[70,70],[330,70],[330,330],[70,330]],s=[200,200],r=e.players.slice().sort((g,m)=>g.slot-m.slot).slice(0,4),o=g=>{let m=0;for(let h of String(g))m=(m*31+h.charCodeAt(0))%360;return m},i=[];r.forEach((g,m)=>{let[h,k]=t[m],y=t[(m+1)%4];i.push({d:`M${h} ${k} L${s[0]} ${s[1]}`,p:g,i:m}),i.push({d:`M${h} ${k} L${y[0]} ${y[1]}`,p:g,i:m})});let l=!Oa(),c=`<svg viewBox="0 0 400 400" class="wm-svg" aria-hidden="true">
    ${i.map(g=>`<path d="${g.d}" class="wm-lane" style="--c:hsl(${o(g.p.tag)} 70% 62%)"/>`).join("")}
    ${l?i.map((g,m)=>[0,1,2].map(h=>`<circle r="${g.p.slot===e.winner?4.2:3.2}" class="wm-wave" style="--c:${g.p.slot===e.winner?"var(--gold)":`hsl(${o(g.p.tag)} 70% 62%)`}"><animateMotion dur="${(5+m%3).toFixed(1)}s" begin="${(h*1.7+m*.23).toFixed(2)}s" repeatCount="indefinite" path="${g.d}"/></circle>`).join("")).join(""):""}
    <circle cx="200" cy="200" r="20" class="wm-core"/></svg>`,u=(g,m)=>`<a class="wm-p c${m}${g.slot===e.winner?" win":""}" href="${O("player",g.tag)}" style="--c:hsl(${o(g.tag)} 70% 62%)">
      ${g.race?q(g.race,40,x(g.race)):`<span class="wm-ini">${d(Ua(ln(g.tag)))}</span>`}
      <span class="wm-n"><b>${Y(g.tag)}</b><small>${g.place?n("tour.placeN",{n:g.place}):g.result==="WIN"?n("match.win"):g.result==="LOSS"?n("match.loss"):""}${g.race?" · "+d(x(g.race)):""}</small></span>${g.slot===e.winner?'<span class="wm-crown" aria-hidden="true">♛</span>':""}</a>`;a.querySelector(".wm-board").innerHTML=c+r.map(u).join("")+`<a class="wm-mid" href="${O("match",e.id)}"><b>${d(Hn(e))}</b><span>${Ae(e.dur,e.durApprox)}</span></a>`,a.querySelector(".wm-cap").innerHTML=`${n("d2.lastBattle")} · ${Mn(new Date(e.t||Date.parse(e.start)).toISOString())} · <a href="${O("match",e.id)}">${n("d2.openMatch")}</a>`}let Pt=null;function Bt(){if(Pt){Pt.input.focus();return}let e=document.activeElement,a=document.createElement("div");a.className="pal-wrap",a.innerHTML=`<div class="pal" role="dialog" aria-modal="true" aria-label="${d(n("d2.search"))}">
    <div class="pal-in"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg><input type="text" placeholder="${d(n("d2.palPh"))}" aria-label="${d(n("d2.search"))}" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div>
    <ul class="pal-res" role="listbox"></ul><p class="pal-hint small muted">${n("d2.palHint")}</p></div>`,document.body.appendChild(a);let t=a.querySelector("input"),s=a.querySelector(".pal-res"),r=[],o=0,i=null;tn("list").then(m=>{i=m.tournaments,c()}).catch(()=>{}),je().then(c).catch(()=>{});function l(m){let h=m.trim().toLowerCase(),k=[],y=["home","ladder","tournaments","matches","races","stats","guide"].map(f=>({g:"page",label:n("nav."+f),href:"/"+(f==="home"?"":f)}));In()&&y.push({g:"page",label:n("adm.title"),href:"/admin"});let w=La(h);return w&&K.list&&K.list.filter(f=>(f.src||"bot")===w.src&&String(f.num).startsWith(w.num)).slice(0,4).forEach(f=>k.push({g:"game",label:Qn[f.src]?Hn(f):`${n("d2.game")} #${f.num}`,players:f.players.map(v=>v.tag),href:O("match",f.id)})),h&&(Me||[]).filter(f=>f.tag.toLowerCase().includes(h)).slice(0,6).forEach(f=>k.push({g:"player",label:ln(f.tag),sub:`#${f.rank} · MMR ${f.mmr} · ${f.wins}–${f.losses}`,href:O("player",f.tag),tag:f.tag})),h&&i&&i.filter(f=>f.title.toLowerCase().includes(h)).slice(0,3).forEach(f=>k.push({g:"tour",label:f.title,sub:n("tour.st."+f.status),href:"/tournament/"+f.id})),h&&Object.keys(D.races||{}).filter(f=>x(f).toLowerCase().includes(h)).slice(0,4).forEach(f=>k.push({g:"race",label:x(f),href:O("race",f),race:f})),y.filter(f=>!h||f.label.toLowerCase().includes(h)).forEach(f=>k.push(f)),k.slice(0,14)}function c(){r=l(t.value),o>=r.length&&(o=Math.max(0,r.length-1));let m="";s.innerHTML=r.length?r.map((k,y)=>{let w=k.g!==m?`<li class="pal-g" role="presentation">${n("d2.pg."+k.g)}</li>`:"";return m=k.g,`${w}<li role="option" id="pal-${y}" aria-selected="${y===o}" data-i="${y}">${k.race?q(k.race,24):""}<span><b>${k.tag?Y(k.tag):d(k.label)}</b>${k.players?`<small>${k.players.map(f=>Y(f)).join(", ")}</small>`:k.sub?`<small>${d(k.sub)}</small>`:""}</span>${k.tag?nn(k.tag):""}</li>`}).join(""):`<li class="pal-empty">${n("d2.palNone")}</li>`,t.setAttribute("aria-activedescendant",r.length?"pal-"+o:"");let h=s.querySelector('[aria-selected="true"]');h&&h.scrollIntoView({block:"nearest"})}let u=m=>{let h=r[m];h&&(g(),ve(h.href))};function g(){a.remove(),Pt=null,e&&e.focus&&e.focus()}t.addEventListener("input",()=>{o=0,c()}),t.addEventListener("keydown",m=>{m.key==="ArrowDown"?(m.preventDefault(),o=Math.min(r.length-1,o+1),c()):m.key==="ArrowUp"?(m.preventDefault(),o=Math.max(0,o-1),c()):m.key==="Enter"?(m.preventDefault(),u(o)):m.key==="Escape"?(m.preventDefault(),g()):m.key==="Tab"&&m.preventDefault()}),s.addEventListener("click",m=>{let h=m.target.closest("[data-i]");h&&u(+h.dataset.i)}),s.addEventListener("mousemove",m=>{let h=m.target.closest("[data-i]");h&&+h.dataset.i!==o&&(o=+h.dataset.i,s.querySelectorAll("[data-i]").forEach(k=>k.setAttribute("aria-selected",+k.dataset.i===o)))}),a.addEventListener("mousedown",m=>{m.target===a&&g()}),Pt={input:t,close:g},c(),t.focus()}let Ye={el:null,timer:0,link:null};function Nd(e){let a=(()=>{try{return decodeURIComponent((e.getAttribute("href")||e.dataset.go||"").split("/")[2]||"")}catch{return""}})();if(!a)return;let t=Me&&Me.find(k=>ue(k.tag,a)),s=(K.list||[]).filter(k=>k.players.some(y=>ue(y.tag,a))).slice(0,6),r=s.map(k=>{let y=k.players.find(w=>ue(w.tag,a));return y.result==="WIN"?'<i class="fw">W</i>':y.result==="LOSS"?'<i class="fl">L</i>':"<i>·</i>"}).join(""),o=kn&&kn.get(a.toLowerCase()),i=o?Object.entries(o).sort((k,y)=>y[1].n-k[1].n).slice(0,3):[];if(!t&&!s.length)return;let l=Ye.el||(Ye.el=Object.assign(document.createElement("div"),{className:"hcard",role:"tooltip"}));l.innerHTML=`<div class="hc-h"><b>${Y(a,t&&t.cc)}</b>${nn(a)}<span class="muted small">${d(dn(a))}</span></div>
    ${t?`<div class="hc-s"><div><b class="num">#${t.rank}</b><span>${n("tour.place")}</span></div><div><b class="num">${t.mmr}</b><span>MMR</span></div><div><b class="num">${t.wins}–${t.losses}</b><span>${n("ladder.wl")}</span></div><div><b class="num">${Q(t.wr)}</b><span>${n("ladder.wr")}</span></div></div>`:""}
    ${i.length?`<div class="hc-r">${i.map(([k,y])=>`<span title="${d(x(k))}">${q(k,24)}<small>${y.n}</small></span>`).join("")}</div>`:""}
    ${r?`<div class="hc-f"><span class="muted small">${n("d2.form")}</span>${r}</div>`:""}`,document.body.appendChild(l);let c=(e.querySelector(".who")||e).getBoundingClientRect(),u=l.offsetWidth,g=l.offsetHeight,m=c.left,h=c.bottom+8;m+u>innerWidth-12&&(m=innerWidth-u-12),h+g>innerHeight-12&&(h=c.top-g-8),l.style.left=Math.max(12,m)+"px",l.style.top=Math.max(12,h)+"px",l.classList.add("on")}function Fa(){clearTimeout(Ye.timer),Ye.link=null,Ye.el&&Ye.el.classList.remove("on")}document.addEventListener("mouseover",e=>{if(!se.on||!matchMedia("(hover: hover)").matches)return;let a=e.target.closest&&(e.target.closest('a[href^="/player/"]')||e.target.closest('tr[data-go^="/player/"]'));!a||a===Ye.link||(Fa(),Ye.link=a,Ye.timer=setTimeout(()=>{Ye.link===a&&a.isConnected&&Nd(a)},320))}),document.addEventListener("mouseout",e=>{Ye.link&&!(e.relatedTarget&&Ye.link.contains(e.relatedTarget))&&(e.target.closest&&(e.target.closest('a[href^="/player/"]')||e.target.closest('tr[data-go^="/player/"]')))===Ye.link&&Fa()}),window.addEventListener("scroll",Fa,{passive:!0}),window.addEventListener("w3l:route",Fa),window.addEventListener("popstate",Fa);let Os={h:"",l:"ladder",t:"tournaments",m:"matches",r:"races",s:"stats"},Tt=0;document.addEventListener("keydown",e=>{if(!se.on)return;let a=/INPUT|TEXTAREA|SELECT/.test(e.target&&e.target.tagName||"")||e.target&&e.target.isContentEditable;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault(),Bt();return}if(!(a||e.ctrlKey||e.metaKey||e.altKey)){if(e.key==="/"){e.preventDefault(),Bt();return}if(e.key==="?"){e.preventDefault(),jd();return}if(e.key==="g"){Tt=Date.now();return}Tt&&Date.now()-Tt<1200&&Os[e.key]!=null&&(Tt=0,ve("/"+Os[e.key]))}});function jd(){if(p(".keys-wrap"))return;let e=document.activeElement,a=document.createElement("div");a.className="pal-wrap keys-wrap",a.innerHTML=`<div class="pal keys" role="dialog" aria-modal="true" aria-label="${d(n("d2.keys"))}"><h2>${n("d2.keys")}</h2><dl>
    <div><dt><kbd>Ctrl</kbd> <kbd>K</kbd> ${n("d2.or")} <kbd>/</kbd></dt><dd>${n("d2.search")}</dd></div>
    ${Object.entries(Os).map(([s,r])=>`<div><dt><kbd>g</kbd> <kbd>${s}</kbd></dt><dd>${n("nav."+(r||"home"))}</dd></div>`).join("")}
    <div><dt><kbd>?</kbd></dt><dd>${n("d2.keys")}</dd></div></dl><button type="button" class="btn ghost2">${n("d2.close")}</button></div>`,document.body.appendChild(a);let t=()=>{a.remove(),e?.focus?.()};a.querySelector("button").onclick=t,a.querySelector("button").focus(),a.addEventListener("mousedown",s=>{s.target===a&&t()}),a.addEventListener("keydown",s=>{s.key==="Tab"&&(s.preventDefault(),a.querySelector("button").focus()),(s.key==="Escape"||s.key==="?")&&t()})}let I={tips:[],pinned:null,mode:"metrics",sort:"wr",min:1,race:null,rmode:"metrics",src:"w3c",ver:""};function qd(e){return e.rerolls&&e.initRace?[e.initRace,...e.rerollRaces].slice(0,e.rerolls+1):[e.race]}function Is(e,a,t){let s=new Map;return e.forEach(r=>{let o=a(r);if(!o)return;let i=s.get(o)||{c:o,picks:0,wins:0};i.picks++,r.place===1&&i.wins++,s.set(o,i)}),[...s.values()].map(r=>({...r,wr:J(r.wins,r.picks),share:J(r.picks,t||1)})).sort((r,o)=>o.picks-r.picks)}function Kd(){return I.archive||=pe(ys+"/archive.json").then(e=>e.json()).then(({versions:e,codes:a,games:t})=>t.map((s,r)=>{let o=i=>i<0?null:a[i];return{id:"arch-"+r,src:"archive",ver:e[s[0]],status:"validated",hasStats:!0,t:s[1]*1e3,dur:s[2]*1e3,mmr:s[3]||null,players:s.slice(4).map((i,l)=>({slot:l,tag:"",race:o(i[0]),place:i[1]||null,alive:i[2]*1e3,mmr:i[3]||null,rerolls:i[4],bonus:[o(i[5]),o(i[6])],aura:o(i[7]),ult:o(i[8]),initRace:o(i[9]),rerollRaces:i.slice(10).map(o)}))}})).catch(e=>{throw I.archive=null,e})}let xo=["A196","A198","A193","A19J","A197","A19A","A194","A19C","A19D","A195","A19E","A19F","A19G","A19L","A199","A19B","A19H","A19K","A190","A191","A192","A19I"],yn=()=>sa.flatMap(e=>Object.keys(D.races).filter(a=>D.races[a].f===e)).sort((e,a)=>(xo.indexOf(e)+1||99)-(xo.indexOf(a)+1||99)),jn=Jn,Fs=e=>D.races[e]?e:yn().find(a=>jn(a)===String(e||"").toLowerCase());function Wo(e,a){return`<nav class="labstrip" aria-label="${d(n("nav.races"))}">${yn().map(t=>`<a href="${a}${jn(t)}"${t===e?' aria-current="page"':""} title="${d(x(t))}">${q(t,50)}</a>`).join("")}</nav>`}let ma=["Q","W","E","R","A","S","D","F","Z","X","C","V"],Na=50,Ns=32;function Ie(e,a,t,s=Na,r=a&&a.hotkey){if(!a||!a.id)return"";let o=I.tips.push(t)-1,i=String(r||"").replace(/<[^>]*>/g,"").trim().toUpperCase();return`<button type="button" class="labico" data-tip="${o}" data-id="${d(a.id)}"${i?` data-hk="${d(i)}"`:""} aria-label="${d(ie(a))}">${We(e,a.id,s,ie(a))}</button>`}function _d(e,a=[]){let t=Array(ma.length).fill(void 0),s=[],r=[];a.forEach(i=>t[ma.indexOf(i)]=null),e.forEach(i=>{let l=ma.indexOf(/data-hk="([^"]*)"/.exec(i)?.[1]);l<0?s.push(i):t[l]?r.push([l,i]):t[l]=i}),r.forEach(([i,l])=>{let c=i%4;for(;t[c]!==void 0;)c+=4;t[c]=l}),s.forEach(i=>{let l=t.findIndex(c=>c===void 0);l<0?t.push(i):t[l]=i});let o=[];for(let i=0;i<t.length;i+=4){let l=[0,1,2,3].map(c=>t[i+c]);l.some(Boolean)&&o.push(l.map(c=>c||'<span class="labgap"></span>').join(""))}return o.join("")}let Ct=(e,a)=>`<ul class="kbskills">${Ca(e,a)}</ul>`;function wn(e,a,t){let s=t.filter(([,r])=>r.length).map(([r,o,i])=>`${r?`<div class="lablbl">${r}</div>`:""}<div class="labicons labcmd">${_d(o,i)}</div>`).join("");return s?`<section class="labcard"><h2 class="labh">${a?`<span class="labhico">${a}</span>`:""}${e}</h2>${s}</section>`:""}function zd(e,a,t,s,r){let o=a.data,i=o.buildings||{},l=no(o),c=D.races[e],u=t&&t[e];I.tips=[];let g=S=>Oe(a,S),m=S=>Ea(a,S),h=S=>As(a,S,l,!0),k=(S,H)=>{let T=new Set,z=(o.magic||[]).slice(0,H+1).flatMap(Z=>Z.gives||[]).filter(Z=>!T.has(Z.id)&&T.add(Z.id));return Ea(a,S,z)},y=(S,H,T)=>{let z=H.get(S.id),Z=[...H.values()].reduce((me,Ee)=>me+Ee.picks,0)||1,we=me=>`<div class="labstat"><div class="labbar" title="${d(n("stats.col.picks"))}"><i style="width:${(me.picks/Z*100).toFixed(1)}%">${me.rnd==null?"":`<u style="width:${(me.rnd/(me.picks||1)*100).toFixed(1)}%"></u>`}</i></div>
      <p class="labbarl">${n("stats.col.picks")}: ${me.picks} / ${Z} · ${Q(J(me.picks,Z))}${me.rnd==null?"":` · <span class="labrnd">${n("lab.rolled")}: ${me.rnd}</span> · <span class="labpk">${n("lab.chosen")}: ${me.picks-me.rnd}</span>`}</p>
      <div class="labbar" title="${d(n("stats.col.wr"))}"><i class="wr" style="width:${Math.min(100,me.wr).toFixed(1)}%"></i></div>
      <p class="labbarl">${n("stats.col.wr")}: ${Q(me.wr)}</p>${me.rnd==null?"":`
      <div class="labbar"><i class="rnd" style="width:${J(me.rndWins,me.rnd)}%"></i></div>
      <p class="labbarl">${n("lab.wrRandom")}: ${me.rndWins} / ${me.rnd} · ${Q(J(me.rndWins,me.rnd))}</p>
      <div class="labbar"><i class="pk" style="width:${J(me.pickWins,me.pickN)}%"></i></div>
      <p class="labbarl">${n("lab.wrPick")}: ${me.pickWins} / ${me.pickN} · ${Q(J(me.pickWins,me.pickN))}</p>`}</div>`,on=z?`<span class="labwr" title="${d(n("stats.col.wr"))}">${Q(z.wr)}</span>`:"",Aa=S.unit?`<div class="labbunit"><b>${d(ie(S.unit))}</b>${$s(S.unit)}</div>`:"";return Ie(a,S,Oe(a,S,Aa)+(z?we(z):""),Na,T).replace("</button>",on+"</button>")},w=S=>y(S,s,Array.isArray(S.pos)?ma[S.pos[1]*4+S.pos[0]]:S.hotkey),f={melee:"A",range:"S",mage:"D",siege:"F",air:"E",catapult:"R"},v=o.units||{},R=((i.barrack||[]).find(S=>(S.skills||[]).length)||{}).skills||[],$=(i.fort||[])[1]||(i.fort||[])[0],L=(i.barrack||[])[0],U=/(?:<br\s*\/?>\s*)*<span class="w3-colored"[^>]*>\s*Diff?icult?y:\s*<\/span>\s*<span class="w3-colored"[^>]*>[^<]*<\/span>/i,A=String(o.description||""),b=U.exec(A),M=b?A.slice(0,b.index)+A.slice(b.index+b[0].length):A,P=`<section class="labcard labrace"><div class="labrhd"><span class="labrico">${q(e,75)}</span>
    <div class="labrname"><h1>${d(C==="ru"?c.ru:c.en)}</h1>${b?`<div class="w3txt labrdiff">${an(b[0].replace(/^(?:<br\s*\/?>\s*)+/i,""))}</div>`:""}</div>
    <a class="btn ghost labmore" href="${O("race",e)}">${n("lab.more")} →</a></div>
    ${M?`<div class="w3txt">${an(M)}</div>`:""}
    ${C==="ru"?`<p class="labtrait">${d(c.tr.ru)}</p>
    <p>${n("races.diff")}: <span class="diff d-${d(c.diff)}">${d(C==="ru"&&D.diff_ru[c.diff]||c.diff)}</span></p>`:""}
    <div class="labkv"><div><b>${u?u.picks:"—"}</b><span>${n("races.k.picks")}</span></div><div><b>${u&&u.picks?Q(u.wr):"—"}</b><span>${n("races.k.wr")}</span></div>
      <div><b>${u?Zn(u.place):"—"}</b><span>${n("races.k.place")}</span></div></div></section>`,V=Object.values(v),B=[...Object.values(o.baseUpgrades||{}),...o.towerUpgrades||[],...o.magic||[]];I.rel={},B.forEach(S=>I.rel[S.id]=[S.id,...V.filter(H=>(H.upgrades||[]).includes(S.id)).map(H=>H.id),...(o.bonuses||[]).filter(H=>(H.relatedID||[]).includes(S.id)).map(H=>H.id)]),V.forEach(S=>I.rel[S.id]=[S.id,...S.upgrades||[]]);let W=new Map(B.map(S=>[ie(S).toLowerCase(),S.id])),oe=S=>{let H=String(S.description||"").split(/Upgrades used:/i)[1];return H?H.split(/<[^>]*>|\r?\n/).map(z=>z.trim().toLowerCase()).filter(Boolean).map(z=>W.get(z)).filter(Boolean):[]};(o.bonuses||[]).forEach(S=>I.rel[S.id]=[S.id,...new Set([...S.relatedID||[],...oe(S)])]);let G=[wn(n("kb.tab.fort"),$&&Ie(a,$,h($),Ns),[[n("kb.h.auras"),(o.auras||[]).map(S=>y(S,r))],[n("kb.h.upgrades"),[...(o.magic||[]).map((S,H)=>Ie(a,S,k(S,H),Na,ma[H])),...Object.values(o.baseUpgrades||{}).map(S=>Ie(a,S,m(S)))]],[n("kb.h.skills"),[o.t1spell,o.t2spell,o.ultiData].filter(S=>S&&S.id).map(S=>Ie(a,S,Ct(a,S)))]]),wn(n("kb.tab.towers"),i.tower&&Ie(a,i.tower,h(i.tower),Ns),[["",[...(i.tower&&i.tower.skills||[]).map((S,H)=>Ie(a,S,Ct(a,S),Na,S.hotkey||ma[H])),...(o.towerUpgrades||[]).map(S=>Ie(a,S,m(S)))],["Q","W"]]]),wn(n("kb.tab.bonuses"),"",[["",(o.bonuses||[]).map(w)]]),wn(n("lab.barracks"),L&&Ie(a,L,h(L),Ns),[[n("kb.h.units"),[...R.map(S=>Ie(a,S,Ct(a,S))),...Object.entries(v).map(([S,H])=>Ie(a,H,h(H),Na,f[S]))]],[n("kb.h.heroes"),(o.heroes||[]).map(S=>Ie(a,S,so(a,S)))]])];return`<div class="labgrid">${P}<div class="labpanels">${G.join("")}</div></div>`}function js(e){let a=p("#labtip"),t=i=>{a.innerHTML=I.tips[+i.dataset.tip]||"",a.hidden=!1,a.scrollTop=0,s(i)},s=i=>{let l=i.getBoundingClientRect(),c=a.offsetWidth,u=a.offsetHeight,g=document.documentElement.clientWidth,m=l.right+10,h=l.top;m+c>g-8&&(m=l.left-c-10>=8?l.left-c-10:Math.max(8,g-c-8)),h+u>innerHeight-8&&(h=Math.max(8,innerHeight-u-8)),a.style.left=m+"px",a.style.top=h+"px"},r=i=>{let l=i&&(I.rel||{})[i.dataset.id];e.querySelectorAll(".labpanels .labico").forEach(c=>{let u=!!l&&l.length>1;c.classList.toggle("labdim",u&&!l.includes(c.dataset.id)),c.classList.toggle("labrel",u&&c!==i&&l.includes(c.dataset.id))})},o=()=>{I.pinned||(a.hidden=!0,r(null))};a.addEventListener("toggle",()=>I.pinned&&s(I.pinned),!0),e.querySelectorAll(".labico").forEach(i=>{i.onmouseenter=()=>I.pinned||(t(i),r(i)),i.onmouseleave=o,i.onclick=l=>{l.stopPropagation(),I.pinned=I.pinned===i?null:i,I.pinned?(t(i),r(i)):(a.hidden=!0,r(null))}}),document.addEventListener("click",i=>{I.pinned&&!a.contains(i.target)&&(I.pinned=null,a.hidden=!0,r(null))}),document.addEventListener("keydown",i=>{i.key==="Escape"&&(I.pinned=null,a.hidden=!0,r(null))}),addEventListener("scroll",()=>I.pinned||(a.hidden=!0),{passive:!0})}function Oo(e,a){let t=new Map,s=new Map,r=(i,l,c)=>{if(!l)return;let u=i.get(l)||{n:0,w:0};u.n++,c.place===1&&u.w++,i.set(l,u)};a==="bonus"&&e.forEach(i=>i.players.forEach(l=>l.bonus&&(r(t,l.bonus[0],l),r(s,l.bonus[1],l))));let o=(i,l)=>i.get(l)||{n:0,w:0};return new Map(at(e,a).map(i=>[i.c,a==="bonus"?{...i,rnd:o(t,i.c).n,rndWins:o(t,i.c).w,pickN:o(s,i.c).n,pickWins:o(s,i.c).w}:{...i,rnd:null}]))}fe.lab=async function(e,a){if(e==="stats")return Yd();if(e==="changelog")return Xd(a);if(e==="misc")return ac();a=Fs(a)||yn()[0];let t=await qe("versions").catch(()=>({history:[]})),s=new URLSearchParams(location.search).get("v")||"",r=t.history.includes(s)?s:"",o=r?"?v="+encodeURIComponent(r):"",i="/lab/race/"+jn(a)+o;re()+location.search!==i&&history.replaceState(history.state,"",i);let l=re(),c=()=>X.current==="lab"&&re()===l;E.innerHTML=`<div class="lab"><div class="wrap"><main class="page">
    <p class="labnote">${n("lab.note")} · <a href="/lab/stats">${n("nav.stats")}</a> · <a href="/lab/misc${o}">${n("lab.misc")}</a> · <a href="/lab/changelog/">${n("lab.changelog")}</a>
      <label class="labver">${n("lab.version")} <select id="labkbv"><option value="">v${d(t.current||"")} (${n("lab.latest")})</option>
        ${t.history.map(y=>`<option value="${d(y)}"${y===r?" selected":""}>v${d(y)}</option>`).join("")}</select></label></p>
    ${Wo(a,"/lab/race/")}<div id="labbody">${_()}</div></main></div><div id="labtip" class="labtip" role="tooltip" hidden></div></div>`,p("#labkbv").onchange=y=>{history.pushState(null,"","/lab/race/"+jn(a)+(y.target.value?"?v="+encodeURIComponent(y.target.value):"")),dispatchEvent(new Event("w3l:route"))};let u=[];try{u=(await Le(!0)).filter(y=>y.hasStats)}catch{}let g;try{g=await Ta(a,r)}catch{c()&&(p("#labbody").innerHTML=r?`<div class="panel empty">${n("lab.noRace",{v:d(r)})}</div>`:te());return}if(!c())return;let m=String(r||t.current||g.version||"").replace(/^v/i,""),h=m?u.filter(y=>String(y.ver||"").replace(/^v/i,"")===m):u;u=h.length||r?h:u;let k=u.map(y=>({...y,players:y.players.filter(w=>w.race===a)}));p("#labbody").innerHTML=zd(a,g,Xn(u).R,Oo(k,"bonus"),Oo(k,"aura"))+`<p class="note">${n("kb.note",{v:d(g.version)})}</p>`,js(p("#labbody"))};function Et(e,a,t){return e.length?`<div class="labchart"><div class="labaxis">${[100,75,50,25,0].map(s=>`<span style="bottom:${s}%">${s}%</span>`).join("")}</div>
    <div class="labcols">${t!=null?`<i class="labref" style="bottom:calc(30px + ${t*2.2}px)"></i>`:""}${e.map(s=>`<div class="labcol" title="${d(s.title)}">
      <div class="labbars">${a.map(r=>`<i class="lb-${r}" style="height:${Math.max(.5,Math.min(100,s[r]||0))}%"><span>${s[r]==null?"":Math.round(s[r])}</span></i>`).join("")}</div>${s.icon}</div>`).join("")}</div></div>`:`<div class="empty">${n("lab.noData")}</div>`}function Io(e){return e.length?`<div class="labchart"><div class="labaxis">${[100,75,50,25,0].map(a=>`<span style="bottom:${a}%">${a}%</span>`).join("")}</div>
    <div class="labcols">${e.map(a=>{let t=a.places.reduce((s,r)=>s+r,0)||1;return`<div class="labcol" title="${d(a.title+" — "+a.places.map((s,r)=>`${r+1}: ${s}`).join(", "))}"><div class="labbars stack">${a.places.map((s,r)=>`<i class="lp-${r+1}" style="height:${s/t*100}%"></i>`).join("")}</div>${a.icon}</div>`}).join("")}</div></div>`:`<div class="empty">${n("lab.noData")}</div>`}let qn=e=>`<div class="lablegend">${e.map(([a,t])=>`<span><i class="${a}"></i>${t}</span>`).join("")}</div>`,Fo=(e,a)=>`<span class="seg labtoggle" id="${e}">${["metrics","places"].map(t=>`<button type="button" data-m="${t}" aria-pressed="${a===t}">${n("lab."+t)}</button>`).join("")}</span>`;async function Yd(){E.innerHTML=`<div class="lab"><div class="wrap"><main class="page">
    <p class="labnote">${n("lab.note")} · <a href="/lab/race/">${n("nav.races")}</a> · <a href="/lab/misc">${n("lab.misc")}</a></p>
    <section class="labcard"><h1 class="labh big">${n("nav.stats")}</h1><div id="labf"></div><p class="note" id="labarchnote" hidden>${n("lab.archiveNote")}</p><div id="labkpi"></div></section>
    <div id="labsb">${_()}</div></main></div></div>`;let e;try{[e]=await Promise.all([Le(!0),hn().catch(()=>null)]),e=e.filter(o=>o.hasStats)}catch{p("#labsb").innerHTML=te();return}let a=o=>I.src==="archive"?o.src==="archive":o.src!=="archive"&&o.src==="w3c"==(I.src==="w3c"),t=async()=>{I.src!=="archive"||e.some(o=>o.src==="archive")||(e=e.concat(await Kd().catch(()=>[])))},s=()=>{let o=[...new Set(e.filter(a).map(i=>i.ver).filter(Boolean))].sort().reverse();o.includes(I.ver)||(I.ver=""),p("#labver").innerHTML=`<option value="">${n("matches.allVer")}</option>${o.map(i=>`<option value="${d(i)}">${d(i)}</option>`).join("")}`,p("#labver").value=I.ver};p("#labf").innerHTML=`<span class="seg" id="labsrc">${[["w3c","W3Champions"],["battle","W3Battle"],["archive",n("lab.archive")]].map(([o,i])=>`<button type="button" data-src="${o}" aria-pressed="${I.src===o}">${i}</button>`).join("")}</span>
    <label class="lablbl" for="labver">${n("match.version")}</label> <select id="labver"></select>`,p("#labsrc").onclick=o=>{let i=o.target.closest("[data-src]");i&&(I.src=i.dataset.src,p("#labsrc").querySelectorAll("[data-src]").forEach(l=>l.setAttribute("aria-pressed",l===i)),t().then(()=>(s(),r())))},await t(),s(),p("#labver").onchange=o=>{I.ver=o.target.value,r()};function r(){let o=e.filter(R=>a(R)&&(!I.ver||R.ver===I.ver)),i=o.map(R=>R.t).filter(Boolean).sort((R,$)=>R-$),l=o.map(R=>R.dur).filter(Boolean),c=o.map(R=>R.mmr??bn(R)).filter(Number.isFinite),u=R=>R.length?R.reduce(($,L)=>$+L,0)/R.length:null;p("#labarchnote").hidden=I.src!=="archive",p("#labkpi").innerHTML=`<div class="labkv wide"><div><b>${ge(o.length)}</b><span>${n("lab.k.matches")}</span></div>
      <div><b>${i.length?Se(new Date(i[0]).toISOString()):"—"}</b><span>${n("lab.k.first")}</span></div>
      <div><b>${i.length?Se(new Date(i[i.length-1]).toISOString()):"—"}</b><span>${n("lab.k.last")}</span></div>
      <div><b>${Ne(u(l))}</b><span>${n("lab.k.dur")}</span></div><div><b>${c.length?Math.round(u(c)):"—"}</b><span>${n("lab.k.mmr")}</span></div></div>`;let{R:g,total:m}=Xn(o),h=o.length||1;p("#labsb").innerHTML=`<section class="labcard"><div class="labhead"><h2 class="labh">${n("lab.allRaces")}</h2>${Fo("labm",I.mode)}</div>
        <div class="labctl"><label>${n("lab.min")} <input id="labmin" type="number" min="1" max="999" value="${I.min}"></label>
          <label>${n("lab.sort")} <select id="labsort">${["wr","pick","place"].map(R=>`<option value="${R}"${I.sort===R?" selected":""}>${n("lab.s."+R)}</option>`).join("")}</select></label></div>
        <div id="labrc"></div></section>
      <section class="labcard"><h2 class="labh">${n("lab.rerolls")}</h2><div id="labrr"></div></section>
      <section class="labcard"><h2 class="labh">${n("lab.auraByRace")}</h2><div id="labar"></div></section>
      <section class="labcard"><h2 class="labh">${n("lab.byMmr")}</h2><div id="labmmr"></div></section>
      <section class="labcard"><div class="labhead"><h2 class="labh">${n("lab.byRace")}</h2>${Fo("labrm",I.rmode)}</div>
        ${Wo(I.race,"#").replace(/href="#([^"]*)"/g,'href="#" data-race="$1"')}<div id="labrd"></div></section>`;function k(){let R=Object.entries(g).filter(([,$])=>$.picks>=I.min).map(([$,L])=>({c:$,r:L,title:`${x($)} — ${L.picks} ${n("races.picks")}, ${Q(L.wr)}`,icon:`<a href="/lab/race/${jn($)}">${q($,24)}</a>`,pick:J(L.picks,h),wr:L.wr,places:L.places}));R.sort(($,L)=>I.sort==="pick"?L.pick-$.pick:I.sort==="place"?($.r.place??9)-(L.r.place??9):(L.wr??-1)-($.wr??-1)||L.pick-$.pick),p("#labrc").innerHTML=I.mode==="places"?Io(R)+qn([1,2,3,4].map($=>["lp-"+$,n("lab.place",{n:$})])):Et(R,["pick","wr"],25)+qn([["lb-pick",n("lab.pick")],["lb-wr",n("lab.wr")]])+`<p class="muted small">${n("lab.pickHint",{n:m})}</p>`}function y(){let R={};c.forEach(L=>{let U=Math.floor(L/50)*50;R[U]=(R[U]||0)+1});let $=Object.keys(R).map(Number).sort((L,U)=>L-U);p("#labmmr").innerHTML=$.length?ot($.map(L=>[String(L),R[L]]),n("lab.byMmr")):`<div class="empty">${n("lab.noData")}</div>`}function w(){let R=o.flatMap(b=>b.players.filter(M=>M.race)),$={},L={};R.forEach(b=>qd(b).forEach((M,P,V)=>{$[M]=($[M]||0)+1,P<V.length-1&&(L[M]=(L[M]||0)+1)}));let U=Object.keys($).map(b=>({c:b,n:$[b],rr:J(L[b]||0,$[b])})).sort((b,M)=>M.rr-b.rr||M.n-b.n),A=R.filter(b=>b.rerolls>0).length;p("#labrr").innerHTML=`<p class="muted small" style="text-align:center">${n("lab.rerollShare",{p:Q(J(A,R.length||1)),n:R.length})}</p>`+Et(U.map(b=>({title:`${x(b.c)} — ${n("lab.rerollTip",{n:b.n,g:L[b.c]||0})}`,icon:q(b.c,24),rr:b.rr})),["rr"])+qn([["lb-rr",n("lab.rerollLeg")]])}function f(){let R=o.flatMap(A=>A.players.filter(b=>b.race&&b.aura)),$=Is(R,A=>A.aura,R.length);if(!$.length)return void(p("#labar").innerHTML=`<div class="empty">${n("lab.noData")}</div>`);I.aura=$.some(A=>A.c===I.aura)?I.aura:$[0].c;let L={};R.forEach(A=>{let b=L[A.race]||(L[A.race]={n:0,k:0});b.n++,A.aura===I.aura&&b.k++});let U=Object.keys(L).map(A=>({c:A,...L[A],pick:J(L[A].k,L[A].n)})).sort((A,b)=>b.pick-A.pick);p("#labar").innerHTML=`<div class="labauras">${$.map(A=>`<button type="button" class="labaura" data-aura="${d(A.c)}" aria-pressed="${A.c===I.aura}" title="${d(x(A.c)+" — "+Q(A.share))}">${q(A.c,24)}</button>`).join("")}</div>
        <p class="labrhead">${q(I.aura,40)}<b>${d(x(I.aura))}</b><span class="muted small">${n("lab.auraTotal",{p:Q(J($.find(A=>A.c===I.aura).picks,R.length))})}</span></p>`+Et(U.map(A=>({title:`${x(A.c)} — ${A.k} / ${A.n}`,icon:`<a href="/lab/race/${jn(A.c)}">${q(A.c,24)}</a>`,pick:A.pick})),["pick"])+qn([["lb-pick",n("lab.auraLeg")]]),p("#labar").querySelectorAll("[data-aura]").forEach(A=>A.onclick=()=>{I.aura=A.dataset.aura,f()})}function v(){let R=I.race&&g[I.race]?I.race:Object.entries(g).sort((S,H)=>H[1].picks-S[1].picks)[0][0],$=g[R];I.race=R,p("#labsb").querySelectorAll("[data-race]").forEach(S=>Fs(S.dataset.race)===R?S.setAttribute("aria-current","page"):S.removeAttribute("aria-current"));let L=o.filter(S=>S.players.some(H=>H.race===R)),U=L.map(S=>({...S,players:S.players.filter(H=>H.race===R)})),A=U.flatMap(S=>S.players),b=Is(A,S=>S.bonus[0],A.length),M=Is(A,S=>S.bonus[1],A.length),P=at(U,"aura").sort((S,H)=>H.picks-S.picks),V=at(U,"ult").sort((S,H)=>H.picks-S.picks),B=S=>({title:`${x(S.c)} — ${S.picks}, ${Q(S.share)} · ${n("lab.wr")} ${Q(S.wr)}`,icon:q(S.c,24),pick:S.share,wr:S.wr}),W=S=>({title:`${x(S.c)} — ${S.picks} ${n("races.picks")}, ${Q(S.wr)}`,icon:q(S.c,24),pick:J(S.picks,$.picks||1),wr:S.wr,places:[0,0,0,0]}),oe=`<div class="labrhead">${q(R,56)}<div><h3><a href="/lab/race/${jn(R)}">${d(x(R))}</a></h3><span class="muted">${$.picks} ${n("races.picks")} · ${Q($.wr)} ${n("races.wr")} · ${n("races.k.place")} ${Zn($.place)}</span></div></div>`;if(I.rmode==="places"){p("#labrd").innerHTML=oe+Io([{title:x(R),icon:q(R,24),places:$.places}])+qn([1,2,3,4].map(S=>["lp-"+S,n("lab.place",{n:S})]));return}let G=(S,H,T,z,Z)=>`<div class="labsub"><h4>${S}</h4>${Et(H,T,Z)}${z}</div>`;p("#labrd").innerHTML=oe+`<div class="labsubs">
        ${G(n("lab.bonusRandom"),b.map(B),["pick","wr"],qn([["lb-pick",n("lab.dropRate")],["lb-wr",n("lab.wr")]]),25)}
        ${G(n("lab.bonusPicked"),M.map(B),["pick","wr"],qn([["lb-pick",n("lab.pick")],["lb-wr",n("lab.wr")]]),25)}
        ${G(n("stats.itab.aura"),P.map(W),["pick","wr"],"",25)}
        ${G(n("stats.itab.ult"),V.map(W),["pick","wr"],"",25)}</div>`}k(),w(),f(),y(),m&&v(),p("#labm").querySelectorAll("[data-m]").forEach(R=>R.onclick=()=>{I.mode=R.dataset.m,p("#labm").querySelectorAll("[data-m]").forEach($=>$.setAttribute("aria-pressed",$===R)),k()}),p("#labrm").querySelectorAll("[data-m]").forEach(R=>R.onclick=()=>{I.rmode=R.dataset.m,p("#labrm").querySelectorAll("[data-m]").forEach($=>$.setAttribute("aria-pressed",$===R)),m&&v()}),p("#labmin").onchange=R=>{I.min=Math.max(1,+R.target.value||1),k()},p("#labsort").onchange=R=>{I.sort=R.target.value,k()},p("#labsb").querySelectorAll("[data-race]").forEach(R=>R.onclick=$=>{$.preventDefault(),I.race=Fs(R.dataset.race),m&&v()}),m||(p("#labrd").innerHTML=`<div class="empty">${n("lab.noData")}</div>`)}r()}let Jd=["hp","atk","def","cost","bounty"];function Zd(e,a){let t=ie(a||e),s=e&&ie(e),r=(l,c)=>l?`<div><div class="cllbl">${n("lab.cl."+c)}</div>${l.description?`<div class="w3txt">${an(l.description)}</div>`:""}</div>`:"",o=l=>Array.isArray(l)?l.join(" / "):l,i=Jd.filter(l=>e&&a&&a[l]!=null&&JSON.stringify(e[l])!==JSON.stringify(a[l])).map(l=>`<li>${n("kb.s."+l)}: <span class="cl-removed">${d(o(e[l]))}</span> → <span class="cl-added">${d(o(a[l]))}</span></li>`).join("");return`<b>${d(t)}</b>${s&&s!==t?` <span class="muted">(${n("lab.cl.was")} ${d(s)})</span>`:""}
    ${i?`<ul class="clstats">${i}</ul>`:""}<div class="clcols">${r(e,"before")}${r(a,"after")}</div>`}function qs(e,a,t){let[,s,r]=a,o=r||s;if(!o||!o.id)return"";let i=I.tips.push(Zd(s,r))-1,l=String(t??o.hotkey??"").replace(/<[^>]*>/g,"").trim().toUpperCase(),c=s&&e.icons[s.iconId],u=r&&e.icons[r.iconId],m=!c||!u||c.join()===u.join()?We(e,(r||s).iconId,40,ie(o)):`<span class="clsplit">${We(e,s.iconId,40,ie(o))}${We(e,r.iconId,40,ie(o))}</span>`;return`<button type="button" class="labico" data-tip="${i}" data-id="${d(o.id)}"${l?` data-hk="${d(l)}"`:""} aria-label="${d(ie(o))}">${m}</button>`}let No=e=>e.replace("-"," → ").replace(/_/g," "),pn=e=>e?typeof e[0]=="string"?[e]:Array.isArray(e)?e:Object.entries(e).map(([a,t])=>Object.assign(t,{role:a})):[];function Qd(e,a,t,s){let r={melee:"A",range:"S",mage:"D",siege:"F",air:"E",catapult:"R"},o=c=>qs(e,c),i=t.description?`<div class="clcols cldesc"><div><div class="cllbl">${n("lab.cl.before")}</div><div class="w3txt">${an(t.description[1])}</div></div>
    <div><div class="cllbl">${n("lab.cl.after")}</div><div class="w3txt">${an(t.description[2])}</div></div></div>`:"",l=[wn(n("kb.tab.fort"),"",[[n("kb.h.auras"),pn(t.auras).map(o)],[n("kb.h.upgrades"),[...pn(t.magic).map(o),...pn(t.upgrades).map(o)]],[n("kb.h.skills"),[...pn(t.t1spell),...pn(t.t2spell)].map(o)]]),wn(n("kb.tab.towers"),"",[["",pn(t.towerUpgrades).map(o)]]),wn(n("kb.tab.bonuses"),"",[["",pn(t.bonuses).map(o)]]),wn(n("lab.barracks"),"",[[n("kb.h.units"),pn(t.units).map(c=>qs(e,c,r[c.role]))],[n("kb.h.heroes"),pn(t.heroes).map(o)]])].join("");return`<section class="clrace" id="cl-${d(a)}"><h2 class="labcard clhead">${s?q(s,40):""}<span>${d(t.name||a)}</span></h2>
    ${i?`<div class="labcard">${i}</div>`:""}<div class="labpanels clpanels">${l}</div></section>`}async function Xd(e){let a=await qe("versions").catch(()=>({changelogs:[]})),t=a.changelogs||[];e=t.includes(e)?e:t[0];let s="/lab/changelog/"+(e||"");re()!==s&&history.replaceState(history.state,"",s+location.search);let r=re(),o=()=>X.current==="lab"&&re()===r;if(E.innerHTML=`<div class="lab"><div class="wrap"><main class="page">
    <p class="labnote">${n("lab.note")} · <a href="/lab/race/">${n("nav.races")}</a> · <a href="/lab/stats">${n("nav.stats")}</a> · <a href="/lab/misc">${n("lab.misc")}</a></p>
    <section class="labcard"><h1 class="labh big">${n("lab.changelog")}</h1>
      <p class="clver">${e?d(No(e)):"—"}</p>
      <label class="lablbl" for="labcl">${n("lab.cl.compare")}</label> <select id="labcl">${t.map(h=>`<option value="${d(h)}"${h===e?" selected":""}>${d(No(h))}</option>`).join("")}</select>
      <p class="note">${n("lab.cl.note")}</p><nav class="clnav" id="clnav"></nav></section>
    <div id="clbody">${e?_():'<div class="panel empty">—</div>'}</div></main></div><div id="labtip" class="labtip cltip" role="tooltip" hidden></div></div>`,p("#labcl").onchange=h=>{history.pushState(null,"","/lab/changelog/"+h.target.value+location.search),dispatchEvent(new Event("w3l:route"))},!e)return;let i,l;try{i=await qe(e,"changelog"),l=await qe("index",i.to).catch(()=>({races:{}}))}catch{o()&&(p("#clbody").innerHTML=te());return}if(!o())return;let c={...i,key:e},u={};Object.entries(l.races||{}).forEach(([h,k])=>u[k]=h),I.tips=[];let g=Object.entries(i.changes||{}).filter(([,h])=>Object.keys(h).some(k=>k!=="name")),m=pn(i.ultimates&&i.ultimates.pickers);p("#clnav").innerHTML=g.map(([h,k])=>`<a href="#cl-${d(h)}">${u[h]?q(u[h],24):""}${d(k.name||h)}</a>`).join("")+(m.length?`<a href="#cl-ultimates">${n("lab.cl.ult")}</a>`:""),p("#clbody").innerHTML=g.map(([h,k])=>Qd(c,h,k,u[h])).join("")+(m.length?`<section class="clrace" id="cl-ultimates"><h2 class="labcard clhead"><span>${n("lab.cl.ult")}</span></h2><div class="labpanels clpanels">${wn(n("lab.cl.ult"),"",[["",m.map(h=>qs(c,h))]])}</div></section>`:"")||`<div class="panel empty">${n("lab.cl.none")}</div>`,p("#clnav").querySelectorAll("a").forEach(h=>h.onclick=k=>{k.preventDefault(),p(h.getAttribute("href")).scrollIntoView({behavior:"smooth",block:"start"})}),js(p("#clbody"))}let ec={1:0,2:20,3:40};function nc(e){let a=e.data,t=a.damage||{};I.tips=[],I.rel={};let s=w=>`<td class="n ${w>100?"kbgood":w<100?"kbbad":""}">${w??"—"}</td>`,r=`<section class="labcard"><h2 class="labh">${n("kb.h.damage")}</h2><div class="kbscroll"><table class="kbtbl labtbl">
    <thead><tr><th></th>${io.map(w=>`<th class="n">${Xe("def",w)}</th>`).join("")}</tr></thead>
    <tbody>${oo.filter(w=>t[w]).map(w=>`<tr><th>${Xe("atk",w)}</th>${t[w].map(s).join("")}</tr>`).join("")}</tbody></table></div>
    <p class="note">${n("kb.h.damageHint")}</p></section>`,o=Object.values(a.bounty||{}),i=w=>{let f=w==="summon"?o.flatMap(L=>L[w]||[]).filter(L=>L>0).map(ne):o.map(L=>L[w]).filter(L=>L!=null&&!(Array.isArray(L)&&!L.length)).map(L=>Array.isArray(L)?L.map(ne).join(" / "):ne(L));if(!f.length)return null;let v={};f.forEach(L=>v[L]=(v[L]||0)+1);let[R,$]=Object.entries(v).sort((L,U)=>U[1]-L[1])[0];return($<f.length?"~":"")+R},l=["melee","range","mage","siege","air","catapult","summon","hero","su","tower","fort","barracks"].map(w=>[w,i(w)]).filter(([,w])=>w),c=`<section class="labcard"><h2 class="labh">${n("kb.h.bounty")}</h2><div class="kbscroll"><table class="kbtbl labtbl">
    <thead><tr><th></th><th class="n">${n("lab.allRacesCol")}</th></tr></thead>
    <tbody>${l.map(([w,f])=>`<tr><th>${n("kb.bounty."+w)}</th><td class="n">${f}</td></tr>`).join("")}</tbody></table></div></section>`,u=`<section class="labcard"><h2 class="labh">${n("kb.h.triggers")}</h2><div class="kbscroll"><table class="kbtbl labtbl">
    <thead><tr><th>${n("kb.s.minute")}</th><th class="n">${n("kb.s.bArmor")}</th><th class="n">${n("kb.s.uMs")}</th><th class="n">${n("kb.s.uDmg")}</th></tr></thead>
    <tbody>${lo.map(w=>`<tr><th>${w[0]}</th>${w.slice(1).map(f=>`<td class="n">${f||"—"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    <p class="note">${n("kb.h.triggersHint")}</p></section>`,g=(a.neutrals||[]).map(w=>`<div class="labneutral"><h3>${d(ie(w))}</h3><div class="labicons">${[Ie(e,w,Oe(e,w)),...(w.skills||[]).filter(f=>f&&(f.name||f.description)).map(f=>Ie(e,f,Ct(e,f)))].join("")}</div></div>`).join(""),m={Q:1,E:2,W:3},h=a.shrines||[],k=[1,2,3].map(w=>[w,Object.keys(m).find(f=>m[f]===w),h.filter(f=>m[cn(f)]===w)]),y=`<section class="labcard"><h2 class="labh">${n("kb.h.shrines")}</h2><div class="labshrines">
    <div><h3 class="lablbl">${n("lab.shrineTimes")}</h3><ul class="labtimes">${k.map(([w,f])=>`<li>${n("kb.h.tier",{n:w})} [${f}]: <b>${String(ec[w]).padStart(2,"0")}:00</b></li>`).join("")}</ul></div>
    <div><h3 class="lablbl">${n("lab.shrineSpells")}</h3>${k.filter(([,,w])=>w.length).map(([w,f,v])=>`<div class="labtier"><span>${n("kb.h.tier",{n:w})} [${f}]</span><div class="labicons">${v.map(R=>Ie(e,R,Oe(e,R,vt(R)))).join("")}</div></div>`).join("")}</div></div></section>`;return`<div class="labmisc">${r}${c}${u}</div>
    ${g?`<section class="labcard"><h2 class="labh">${n("kb.h.neutrals")}</h2><div class="labneutrals">${g}</div></section>`:""}${y}`}async function ac(){let e=await qe("versions").catch(()=>({history:[]})),a=new URLSearchParams(location.search).get("v")||"",t=e.history.includes(a)?a:"",s="/lab/misc"+(t?"?v="+encodeURIComponent(t):"");re()+location.search!==s&&history.replaceState(history.state,"",s);let r=re()+location.search,o=()=>X.current==="lab"&&re()+location.search===r;E.innerHTML=`<div class="lab"><div class="wrap"><main class="page">
    <p class="labnote">${n("lab.note")} · <a href="/lab/race/">${n("nav.races")}</a> · <a href="/lab/stats">${n("nav.stats")}</a> · <a href="/lab/changelog/">${n("lab.changelog")}</a>
      <label class="labver">${n("lab.version")} <select id="labkbv"><option value="">v${d(e.current||"")} (${n("lab.latest")})</option>
        ${e.history.map(l=>`<option value="${d(l)}"${l===t?" selected":""}>v${d(l)}</option>`).join("")}</select></label></p>
    <h1 class="labh big">${n("lab.misc")}</h1><div id="labbody">${_()}</div></main></div><div id="labtip" class="labtip" role="tooltip" hidden></div></div>`,p("#labkbv").onchange=l=>{history.pushState(null,"","/lab/misc"+(l.target.value?"?v="+encodeURIComponent(l.target.value):"")),dispatchEvent(new Event("w3l:route"))};let i;try{i=await qe("misc",t)}catch{o()&&(p("#labbody").innerHTML=t?`<div class="panel empty">${n("lab.noMisc",{v:d(t)})}</div>`:te());return}o()&&(p("#labbody").innerHTML=nc(i)+`<p class="note">${n("kb.note",{v:d(i.version)})}</p>`,js(p("#labbody")))}async function tc(){if(Pe.data&&Date.now()-Pe.at<6e4)return Pe.data;let a=await(await Vn("/streams/list",{cache:"no-store"})).json();if(!Array.isArray(a.streams))throw new Error("invalid_stream_response");return Pe.data=a,Pe.at=Date.now(),a}let Pe={data:null,play:!1},sc='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.3 3 3 6.4v13.3h4.6V22h2.6l2.4-2.3h3.7l5-4.9V3zm15.4 11.1-2.9 2.8h-4.6l-2.4 2.3v-2.3H5.9V4.7h13.8z"/><path d="M16.9 7.6h-1.7v4.9h1.7zm-4.6 0h-1.7v4.9h1.7z"/></svg>',rc='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/></svg>',jo=e=>e==="youtube"?rc:sc;function qo(e,a){return e.avatar&&mn(e.avatar)?`<img class="${a}" src="${d(mn(e.avatar))}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<span class="${a} strini">${d((e.name||"?").slice(0,1).toUpperCase())}</span>`}function oc(){let e=new Set([location.hostname]);try{for(let a of Array.from(location.ancestorOrigins||[]))e.add(new URL(a).hostname)}catch{}return[...e].filter(Boolean).map(a=>"parent="+encodeURIComponent(a)).join("&")}function g0(e){let a=Math.max(1,Math.round((Date.now()-e)/6e4));return a<60?`${a} ${C==="ru"?"мин":"min"}`:`${Math.floor(a/60)} ${C==="ru"?"ч":"h"} ${a%60} ${C==="ru"?"мин":"min"}`}let An=e=>e.platform+":"+(e.channel||e.url);function ic(e,a){let t=!!location.hostname&&location.protocol==="https:"&&e.platform==="twitch"&&!!e.channel;if(t&&(e.live||Pe.play===An(e)))return`<div class="strplayer"><iframe src="${`https://player.twitch.tv/?channel=${encodeURIComponent(e.channel)}&${oc()}&muted=true&autoplay=true`}" title="${d(e.name)} — Twitch" allowfullscreen allow="autoplay; fullscreen" loading="lazy"></iframe></div>`;let s=e.live&&e.thumb&&mn(e.thumb)?`style="background-image:url(${d(JSON.stringify(mn(e.thumb)))})"`:"",r=e.unknown??a.unknown;return`<div class="strplayer strcover${e.live?" on":""}" ${s}>
      <div class="strcov-in">
        ${qo(e,"strava big")}
        <div class="strcov-t"><b>${d(e.name)}</b>
          ${e.live?`<span class="strlive">${n("str.liveLead")}${e.viewers!=null?" · "+n("str.viewers",{n:e.viewers}):""}</span>${e.title?`<span class="strtitle">${d(e.title)}</span>`:""}`:`<span class="strtitle">${d(e.note||n(r?"str.unknownLead":"str.offlineLead"))}</span>`}</div>
        <div class="strbtns">${t?`<button type="button" class="btn primary strplay" data-strplay><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>${n(e.live?"str.watch":"str.watchOffline")}</button>`:""}
          <a class="btn ghost strtw" href="${d(mn(e.url))}" target="_blank" rel="noopener">${jo(e.platform)}${n(e.platform==="twitch"?"str.openTwitch":"str.openChannel")}</a></div>
      </div>
    </div>`}function lc(e,a,t){let s=e.live?`<span class="strdot"></span>${e.viewers!=null?n("str.viewers",{n:e.viewers}):n("str.live")}`:`<span class="muted small">${n(e.unknown??t.unknown?"str.unknown":"str.offline")}</span>`;return`<div class="strrow${e.live?" on":""}${e===a?" cur":""}">
      <button type="button" class="strsel" data-strsel="${d(An(e))}" aria-pressed="${e===a}">
        ${qo(e,"strava")}
        <span class="strn"><b>${d(e.name)}</b><small>${e.live?d(e.title||n("str.liveLead")):d(e.note||(e.auto?n("str.found"):e.platform==="twitch"?"twitch.tv/"+e.channel:e.url.replace(/^https:\/\/(www\.)?/,"")))}</small></span>
        <span class="strst">${s}</span>
      </button>
      <a class="strpf ${d(e.platform)}" href="${d(mn(e.url))}" target="_blank" rel="noopener" title="${d(n(e.platform==="twitch"?"str.openTwitch":"str.openChannel"))}" aria-label="${d(e.name)} — ${d(n(e.platform==="twitch"?"str.openTwitch":"str.openChannel"))}">${jo(e.platform)}</a>
    </div>`}async function Dt(e,a){if(!e)return;let t=await tc(),s=(t.streams||[]).filter(Boolean);if(e.isConnected===!1)return;if(!s.length){e.innerHTML=`<div class="empty">${n("str.empty")}</div>`;return}let r=s.find(h=>An(h)===Pe.sel);r||(r=s.find(h=>h.live)||s[0],Pe.sel=An(r));let o=s.indexOf(r),i=An(r)+"|"+(r.live||Pe.play===An(r)?"play":"cover"),l=s.length>1?`<div class="strnav">
      <button type="button" class="chipbtn" data-strnav="-1" aria-label="${d(n("str.prev"))}">‹</button>
      <span class="strnav-t">${r.live?'<span class="strdot"></span>':""}<b>${d(r.name)}</b><span class="muted small">${n("str.of",{a:o+1,b:s.length})}</span></span>
      <button type="button" class="chipbtn" data-strnav="1" aria-label="${d(n("str.next"))}">›</button></div>`:"",c=s.map(h=>lc(h,r,t)).join(""),u=e.querySelector(".strstage");if(a&&u&&Pe.shown===i?(e.querySelector(".strnavwrap").innerHTML=l,e.querySelector(".strlist").innerHTML=c):(e.innerHTML=`<div class="strnavwrap">${l}</div><div class="strstage">${ic(r,t)}</div>
      <div class="strlist">${c}</div><p class="muted small strjoin">${n("str.join")}</p>`,Pe.shown=i),!e.querySelectorAll)return;let g=h=>{Pe.sel=An(h),Dt(e)};e.querySelectorAll("[data-strnav]").forEach(h=>h.onclick=()=>g(s[(o+ +h.dataset.strnav+s.length)%s.length])),e.querySelectorAll("[data-strsel]").forEach(h=>h.onclick=()=>{let k=s.find(y=>An(y)===h.dataset.strsel);k&&k!==r&&g(k)});let m=e.querySelector("[data-strplay]");m&&(m.onclick=()=>{Pe.play=An(r),Dt(e)}),clearInterval(Pe.timer),Pe.timer=setInterval(()=>{if(e.isConnected===!1)return clearInterval(Pe.timer);Pe.at=0,Dt(e,!0).catch(()=>{})},9e4)}async function dc(e){let a=((await ye("streamers")).list||[]).map(r=>Object.assign({},r)),t=["twitch","youtube","kick"],s=()=>{e.innerHTML=`<div class="sec-h"><h2>${n("adm.st.title")}</h2></div><p class="muted small">${n("adm.st.hint")}</p>
      <section class="panel mgbox mgst">
        ${a.map((o,i)=>`<div class="strow" data-i="${i}"><span class="strnum">${i+1}</span>
          <label class="tf"><span>${n("adm.st.platform")}</span><select data-f="platform">${t.map(l=>`<option value="${l}"${l===o.platform?" selected":""}>${l==="other"?"—":l[0].toUpperCase()+l.slice(1)}</option>`).join("")}</select></label>
          <label class="tf"><span>${n("adm.st.channel")}</span><input data-f="channel" maxlength="60" value="${d(o.channel||o.url||"")}" placeholder="${n("adm.st.channelPh")}"></label>
          <label class="tf"><span>${n("adm.st.name")}</span><input data-f="name" maxlength="40" value="${d(o.name||"")}"></label>
          <label class="tf"><span>${n("adm.st.note")}</span><input data-f="note" maxlength="120" value="${d(o.note||"")}" placeholder="${n("adm.st.notePh")}"></label>
          <span class="stbtn">${i?`<button type="button" class="btn ghost2 small" data-up title="${n("adm.st.up")}">↑</button>`:""}<button type="button" class="btn ghost2 small" data-del title="${n("adm.st.del")}">✕</button></span></div>`).join("")||`<p class="muted">${n("str.empty")}</p>`}
        <div class="mgsave"><button type="button" class="btn ghost2" data-add>+ ${n("adm.st.add")}</button><span class="mgerr" role="alert"></span><button type="button" class="btn primary" data-save>${n("adm.save")}</button></div>
      </section>`;let r=()=>e.querySelectorAll(".strow").forEach(o=>{let i=a[+o.dataset.i];o.querySelectorAll("[data-f]").forEach(l=>{i[l.dataset.f]=l.value.trim()})});e.querySelectorAll(".strow").forEach(o=>{let i=+o.dataset.i,l=o.querySelector("[data-del]");l&&(l.onclick=()=>{r(),a.splice(i,1),s()});let c=o.querySelector("[data-up]");c&&(c.onclick=()=>{r(),[a[i-1],a[i]]=[a[i],a[i-1]],s()})}),e.querySelector("[data-add]").onclick=()=>{r(),a.push({platform:"twitch",channel:"",name:"",note:""}),s()},e.querySelector("[data-save]").onclick=async()=>{r();let o=a.map(i=>/^https:\/\//i.test(i.channel)&&!/twitch\.tv|kick\.com|youtube\.com/i.test(i.channel)?Object.assign({},i,{url:i.channel,channel:""}):i);try{a=(await ye("streamers",{list:o})).list.map(i=>Object.assign({},i)),Pe.data=null,he(n("adm.st.saved")),s()}catch(i){e.querySelector(".mgerr").textContent=Ve(i)}}};s()}let ce={kind:"",ver:""},Vt=50,ja=24,ga=["race","bonus","combo","tower"],ha=["#ff7f7f","#ffbf7f","#ffdf7f","#ffff7f","#bfff7f","#7fff7f","#7fffff","#7fbfff","#7f7fff","#ff7fff","#bf7fbf","#cfcfcf"],Ko=()=>["S+","S","A","B","C","D"].map((e,a)=>({name:e,color:ha[a],items:[]})),_o='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h5v5H3zM10 6.5h11M3 10h5v5H3zM10 12.5h8M3 16h5v5H3zM10 18.5h5"/></svg>',qa=e=>n("tl.err."+e)!=="tl.err."+e?n("tl.err."+e):n("tl.err.other");async function Je(e,a){let t=await pe("/tierlists/"+e,a?{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(a)}:{headers:{Accept:"application/json"},cache:"no-store"}),s=null;try{s=await t.json()}catch{}if(!t.ok||!s){let r=new Error(s&&s.error||"other");throw r.status=t.status,r.data=s,r}return s}async function $n(){let e=await qe("versions").catch(()=>({}));return ce.cur=e.current||"",[e.current,...e.history||[]].filter(Boolean)}let Ks=e=>!e||e===ce.cur?"":e;async function cc(e,a,t){await $n();let s=Ks(t);if(e==="race"){let o=await qe("index",s).catch(()=>null);return yn().filter(i=>!o||o.races[i]).map(i=>({c:i,name:x(i),ico:l=>q(i,l)}))}let r=await Ta(a,s);return((e==="tower"?r.data.towerUpgrades:r.data.bonuses)||[]).map(o=>({c:a+":"+o.id,race:a,name:ie(o),ico:i=>We(r,o.id,i,ie(o))}))}let zo=e=>({c:e,lost:!0,race:e.split(":")[1]?e.split(":")[0]:"",name:e,ico:a=>`<span class="kbi blank" style="width:${a}px;height:${a}px" role="img" aria-label="${d(e)}" title="${d(e)}">${d(e.split(":").pop().slice(0,2))}</span>`}),fa=e=>e.includes(":")?e.split(":")[0]:"";function Gt(e,a){let t={},s={kind:e,ver:a,pools:t,load:r=>t[r]?Promise.resolve(t[r]):cc(e==="combo"?"bonus":e,r,a).then(o=>t[r]=o),loadAll:r=>Promise.all([...new Set(r)].map(o=>s.load(o).catch(()=>t[o]=[]))),find(r){if(e==="race")return(t.race||[]).find(u=>u.c===r)||zo(r);let o=fa(r),i=r.slice(o.length+1);if(!i.includes("+"))return(t[o]||[]).find(u=>u.c===r)||zo(r);let[l,c]=i.split("+").map(u=>s.find(o+":"+u));return{c:r,race:o,lost:l.lost||c.lost,name:l.name+" + "+c.name,ico:u=>`<span class="tlcombo">${l.ico(u)}${c.ico(u)}</span>`}}};return s}function Ka(e){return e.kind==="race"||!e.race?e:{...e,tiers:e.tiers.map(a=>({...a,items:a.items.map(t=>t.includes(":")?t:e.race+":"+t)}))}}let Ze=e=>[...new Set((e.tiers||e.rows).flatMap(a=>a.items.map(fa)).filter(Boolean))],_s=e=>e.kind==="race"||Ze(e).length!==1?"":Ze(e)[0];async function xt(e){let a=Gt(e.kind,e.version);return await(e.kind==="race"?a.load("race").catch(()=>a.pools.race=[]):a.loadAll(Ze(e))),a}let Kn=e=>n({race:"tl.races",bonus:"tl.bonuses",combo:"tl.combos",tower:"tl.towers"}[e]||"tl.races"),Wt=e=>(e.kind==="race"||!e.race?Kn(e.kind):`${Kn(e.kind)} · ${d(x(e.race))}`)+(e.version?` · <span class="tlver">${d(e.version)}</span>`:""),Ot=e=>e.kind==="race"?"":Ze(e).slice(0,8).filter(a=>D.races[a]).map(a=>q(a,ja)).join(""),Yo=e=>`<div class="tllabel" style="background:${/^#[0-9a-f]{6}$/.test(e.color)?e.color:"#cfcfcf"}"><span>${d(e.name)}</span></div>`,zs=(e,a,t)=>t&&e.race&&D.races[e.race]?`<span class="tlpic">${e.ico(a)}<span class="tlrb">${q(e.race,20)}</span></span>`:e.ico(a),_a=e=>e.race&&D.races[e.race]?`${e.name} (${x(e.race)})`:e.name;function za(e,a,t=Vt){let s=t>=Vt&&new Set(e.flatMap(r=>r.items.map(fa)).filter(Boolean)).size>1;return`<div class="tlboard${t<Vt?" mini":""}">${e.map(r=>`<div class="tlrow">${Yo(r)}<div class="tldrop">${r.items.map(o=>{let i=a.find(o);return`<span class="tlitem" title="${d(_a(i))}">${zs(i,t,s)}</span>`}).join("")}</div></div>`).join("")}</div>`}let ba=e=>`<a class="fwho" href="${O("player",e)}">${Y(e)}</a>`;function uc(e,a){let t=e.preview,s=t.tiers.filter(l=>l.items.length).slice(0,5),r=s.map(l=>({...l,items:l.items.slice(0,10)})),o=ga.filter(l=>e.counts[l]).map(l=>`<span class="tlchip">${Kn(l)}${e.counts[l]>1?` <b>×${e.counts[l]}</b>`:""}</span>`).join(""),i="/tiers/by/"+encodeURIComponent(e.by);return`<article class="panel tlcard"><a class="tlcard-a" href="${i}"><h2>${n("tl.of",{name:d(e.by.split("#")[0])})}</h2></a>
    <p class="muted small tlmeta">${ba(e.by)} · ${Mn(new Date(e.updated).toISOString())}</p>
    <p class="tlchips">${o}</p>
    <a class="tlcard-b" href="${i}" tabindex="-1" aria-hidden="true"><span class="muted small tlprevt">${Ot(t)}${Wt(t)}</span>${za(r,a,ja)}</a>${ka(t)}</article>`}async function Jo(){E.innerHTML=`<div class="wrap"><main class="page tlpage">
    <header class="panel thead"><span class="thead-i tlhico">${_o}</span><div><h1>${n("tl.title")}</h1><p>${n("tl.sub")}</p></div>
      <div class="tlacts"><a class="btn ghost2" href="/tiers/avg">${n("tl.avg")}</a><a class="btn primary tlnew" href="${de()?"/tiers/by/"+encodeURIComponent(de()):"/tiers/new"}">${de()?n("tl.myCard"):"＋ "+n("tl.create")}</a></div></header>
    <div class="tfilter" role="tablist">${["",...ga].map(i=>`<button type="button" role="tab" data-tlk="${i}" aria-selected="${ce.kind===i}">${i?Kn(i):n("tl.f.all")}</button>`).join("")}
      <select id="tlverf" aria-label="${d(n("tl.version"))}"><option value="">${n("tl.allVersions")}</option></select></div>
    <div id="tlpins"></div><div id="tllist">${_()}</div><div class="tlmore" id="tlmore"></div></main></div>`;let e=re(),a=()=>X.current==="tiers"&&re()===e,t=1,s=0,r=async()=>{let i=new URLSearchParams({page:String(t)});ce.kind&&i.set("kind",ce.kind),ce.ver&&i.set("version",ce.ver),t===1&&hc(p("#tlpins"),new URLSearchParams([...i].filter(([h])=>h!=="page"))).catch(()=>{});let l=await Je("authors?"+i),c=l.authors.map(h=>Ka(h.preview)),u=await Promise.all(c.map(xt));if(!a())return;s+=l.authors.length;let g=p("#tllist"),m=l.authors.map((h,k)=>uc({...h,preview:c[k]},u[k])).join("");t===1?g.innerHTML=s?`<div class="tlcards">${m}</div>`:`<div class="panel empty">${n("tl.none")}</div>`:g.querySelector(".tlcards").insertAdjacentHTML("beforeend",m),p("#tlmore").innerHTML=l.more?`<button type="button" class="btn ghost2" id="tlmorebtn">${n("tl.more")}</button>`:"",l.more&&(p("#tlmorebtn").onclick=h=>{h.target.disabled=!0,t++,r().catch(()=>h.target.disabled=!1)})},o=()=>{t=1,s=0,p("#tllist").innerHTML=_(),r().catch(()=>a()&&(p("#tllist").innerHTML=te()))};E.querySelectorAll("[data-tlk]").forEach(i=>i.onclick=()=>{ce.kind=i.dataset.tlk,E.querySelectorAll("[data-tlk]").forEach(l=>l.setAttribute("aria-selected",l===i)),o()}),$n().then(i=>{let l=a()&&p("#tlverf");l&&(l.insertAdjacentHTML("beforeend",i.map(c=>`<option value="${d(c)}"${c===ce.ver?" selected":""}>${d(c)}</option>`).join("")),l.onchange=()=>(ce.ver=l.value,o()))}),await r().catch(()=>a()&&(p("#tllist").innerHTML=te()))}fe.tiers=async function(e,a,t){return e?e==="by"&&a?mc(a):e==="new"?Qo(null,a,t):e==="avg"?fc():/^\d+$/.test(e)?a==="edit"?Qo(+e):pc(+e):Jo():Jo()};async function pc(e){E.innerHTML=`<div class="wrap"><main class="page tlpage"><a href="/tiers" class="back">${n("tl.back")}</a><div id="tlv">${_()}</div></main></div>`;let a=re(),t=()=>X.current==="tiers"&&re()===a,s,r;try{s=Ka((await Je("get?id="+e)).list),r=await xt(s)}catch(i){t()&&(p("#tlv").innerHTML=i.status===404?`<div class="panel empty">${n("tl.notFound")}</div>`:te());return}if(!t())return;document.title=`${s.title} — W3Battle`,p("#tlv").innerHTML=`<section class="panel tlhead"><div class="tlhead-t"><h1>${d(s.title)}</h1>
      <p class="muted small tlmeta">${Ot(s)}<span>${Wt(s)}</span> · ${ba(s.by)} · <span title="${d(ra(s.at))}">${ra(s.updated)}</span></p></div>
      <div class="tlacts">${s.mine?`<a class="btn primary" href="/tiers/${s.id}/edit">${n("tl.edit")}</a>`:""}
        <button type="button" class="btn ghost2" id="tlcopy">${n("tl.copy")}</button>
        ${Xo(s)}
        ${s.canDelete?`<button type="button" class="btn ghost2 tldel" id="tldel">${n("tl.delete")}</button>`:""}
        ${s.mine?"":`<button type="button" class="btn ghost2" id="tlbase">${n("tl.useBase")}</button>`}</div>
      <span class="mgerr" role="alert" id="tlerr"></span></section>
    ${ka(s)}${za(s.tiers,r)}
    <p class="muted small"><a href="/tiers/by/${encodeURIComponent(s.by)}">${n("tl.moreBy",{name:d(s.by.split("#")[0])})}</a></p>`,p("#tlcopy").onclick=async i=>{try{await navigator.clipboard.writeText(location.origin+"/tiers/"+s.id),i.target.textContent=n("tl.copied")}catch{p("#tlerr").textContent=location.origin+"/tiers/"+s.id}},ei(p("#tlv"),[s]),p("#tlbase")&&(p("#tlbase").onclick=()=>Js(s.kind,s.version,s.tiers));let o=p("#tldel");o&&(o.onclick=async()=>{if(confirm(n(s.mine?"tl.delConfirm":"tl.delConfirmStaff",{name:s.by})))try{await Je("delete",{id:s.id}),ve("/tiers")}catch(i){p("#tlerr").textContent=qa(i.message)}})}async function va(e){let a=await qe("index",Ks(e)).catch(()=>null);return yn().filter(t=>!a||a.races[t])}let Zo=async(e,a)=>(await Je("list?"+new URLSearchParams({by:de(),kind:e,version:a}))).lists;async function Ys(e,a,t,s=""){return(await Zo(e,a)).find(r=>r.id!==t&&(e==="race"||r.race===s))}let It=(e,a)=>(!a||confirm(n("tl.existsOpen",{title:e.title})))&&(ve("/tiers/"+e.id+"/edit",!a),!0);async function Qo(e,a,t){let s=de()?"/tiers/by/"+encodeURIComponent(de()):"/tiers";E.innerHTML=`<div class="wrap"><main class="page tlpage"><a href="${s}" class="back">${n("tl.back")}</a><div id="tle">${_()}</div></main></div>`;let r=re(),o=()=>X.current==="tiers"&&re()===r;if(!de()){p("#tle").innerHTML=`<div class="panel empty tlsign"><p>${n("tl.signIn")}</p>${vn(!0)}</div>`;return}let i=await $n(),l={id:e,kind:ga.includes(a)?a:"race",race:yn()[0],ver:i.includes(t)?t:i[0]||"",title:"",rows:Ko(),sel:null,gear:null,drag:null,cat:null,extra:[],part:null};if(!e){let S=await Zo(l.kind,l.ver).catch(()=>[]);if(l.kind==="race"&&S[0])return void It(S[0]);let H=l.kind==="race"?[]:await va(l.ver);l.race=H.find(T=>!S.some(z=>z.race===T))||H[0]||l.race}if(e){let S;try{S=Ka((await Je("get?id="+e)).list)}catch(H){o()&&(p("#tle").innerHTML=H.status===404?`<div class="panel empty">${n("tl.notFound")}</div>`:te());return}if(!S.mine)return ve("/tiers/"+e,!0);Object.assign(l,{kind:S.kind,race:S.kind==="race"?l.race:Ze(S)[0]||S.race||l.race,ver:S.version||"",title:S.title,rows:S.tiers.map(H=>({...H,items:[...H.items]}))}),S.kind==="combo"&&(l.extra=S.tiers.flatMap(H=>H.items))}let c=ce.base&&ce.base.kind===l.kind&&ce.base.ver===l.ver?ce.base:null;ce.base=null,c&&(l.rows=c.rows,l.kind==="combo"&&(l.extra=c.rows.flatMap(S=>S.items)),l.kind==="race"||(l.race=Ze(l)[0]||l.race));let u;try{l.cat=Gt(l.kind,l.ver),u=await va(l.ver),await l.cat.load(l.kind==="race"?"race":l.race),l.kind==="race"||await l.cat.loadAll(Ze(l))}catch{o()&&(p("#tle").innerHTML=te());return}if(!o())return;let g=S=>!l.cat.find(S).lost;c&&(l.rows.forEach(S=>S.items=S.items.filter(g)),l.extra=l.extra.filter(g));let m=()=>new Set(l.rows.flatMap(S=>S.items)),h=()=>l.cat.pools[l.kind==="race"?"race":l.race]||[],k=()=>{let S=Ze(l),H=l.kind!=="race"&&S.length>1?"":S[0]||l.race;return n({race:"tl.defRaces",bonus:"tl.defBonuses",combo:"tl.defCombos",tower:"tl.defTowers"}[l.kind]+(H?"":"All"),{race:x(H)})},y=()=>u.map(S=>`<option value="${d(S)}"${S===l.race?" selected":""}>${d(x(S))}</option>`).join("");p("#tle").innerHTML=`<section class="panel tlhead tlform">
      <label class="tf tltitle"><span>${n("tl.name")}</span><input id="tltitle" maxlength="80" value="${d(l.title)}" placeholder="${d(k())}"></label>
      <label class="tf"><span>${n("tl.version")}</span><select id="tlver">${[...new Set([...i,l.ver])].map(S=>`<option value="${d(S)}"${S===l.ver?" selected":""}>${S?d(S):"—"}</option>`).join("")}</select></label>
      <div class="tf"><span>${n("tl.what")}</span><span class="seg" role="group">${ga.map(S=>`<button type="button" class="chipbtn" data-tlkind="${S}" aria-pressed="${l.kind===S}">${Kn(S)}</button>`).join("")}</span></div>
      <div class="tf" id="tlracef"${l.kind==="race"?" hidden":""}><span>${n("tl.poolRace")}</span><span class="tlracesel"><button type="button" class="chipbtn" data-rstep="-1" aria-label="${d(n("tl.prevRace"))}">‹</button><select id="tlrace" aria-label="${d(n("tl.poolRace"))}">${y()}</select><button type="button" class="chipbtn" data-rstep="1" aria-label="${d(n("tl.nextRace"))}">›</button></span></div>
    </section>
    <p class="muted small tlhint">${n("tl.hint")}</p>
    <div id="tlb"></div>
    <div class="tlsave"><span class="mgerr" role="alert" id="tlerr"></span><a class="btn ghost2" href="${s}">${n("tl.cancel")}</a><button type="button" class="btn primary" id="tlsavebtn">${n("tl.save")}</button></div>`,document.querySelectorAll(".tlbar").forEach(S=>S.remove());let w=document.createElement("div"),f=()=>{w.remove(),removeEventListener("w3l:route",f),removeEventListener("popstate",f)};w.className="tlbar",w.hidden=!0,document.body.appendChild(w),addEventListener("w3l:route",f),addEventListener("popstate",f);let v=p("#tlb"),R=(S,H)=>`<button type="button" class="tlitem${l.sel===S.c?" sel":""}" draggable="true" data-c="${d(S.c)}" title="${d(_a(S))}" aria-label="${d(_a(S))}" aria-pressed="${l.sel===S.c}">${zs(S,Vt,H)}</button>`,$=S=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${S?"M6 9l6 6 6-6":"M6 15l6-6 6 6"}"/></svg>`,L='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"/><path d="M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.4-2.4 1a7.5 7.5 0 0 0-2.6-1.5L14 2.5h-4l-.4 2.5A7.5 7.5 0 0 0 7 6.5l-2.4-1-2 3.4 2 1.6a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.4 2.4-1a7.5 7.5 0 0 0 2.6 1.5l.4 2.5h4l.4-2.5a7.5 7.5 0 0 0 2.6-1.5l2.4 1 2-3.4z"/></svg>',U=(S,H)=>`<div class="tlgear">
      <label class="tf"><span>${n("tl.rowName")}</span><input data-gname="${H}" maxlength="32" value="${d(S.name)}"></label>
      <div class="tf"><span>${n("tl.rowColor")}</span><span class="tlsw">${ha.map(T=>`<button type="button" data-gcolor="${T}" style="background:${T}" aria-pressed="${T===S.color}" aria-label="${T}"></button>`).join("")}</span></div>
      <div class="tlgbtn">${l.rows.length<10?`<button type="button" class="btn ghost2 small" data-gadd="0">${n("tl.addAbove")}</button><button type="button" class="btn ghost2 small" data-gadd="1">${n("tl.addBelow")}</button>`:""}
        <button type="button" class="btn ghost2 small" data-gclear>${n("tl.clearRow")}</button>
        ${l.rows.length>1?`<button type="button" class="btn ghost2 small tldel" data-gdel>${n("tl.delRow")}</button>`:""}
        <button type="button" class="btn primary small" data-gclose>${n("tl.done")}</button></div></div>`,A=()=>{let S=m(),H=Ze(l).length>1||Ze(l).some(Z=>Z!==l.race),T=l.kind==="combo"?l.extra.filter(Z=>fa(Z)===l.race&&!S.has(Z)).map(l.cat.find):h().filter(Z=>!S.has(Z.c)),z=l.kind!=="combo"?"":`<div class="tlbuild"><p class="muted small">${n("tl.buildCombo")}</p><div class="tlbuild-i">${h().map(Z=>`<button type="button" class="tlpart${l.part===Z.c?" sel":""}" data-part="${d(Z.c)}" title="${d(Z.name)}" aria-label="${d(Z.name)}" aria-pressed="${l.part===Z.c}">${Z.ico(36)}</button>`).join("")}</div></div>`;v.innerHTML=`<div class="tlboard edit">${l.rows.map((Z,we)=>`<div class="tlrow${l.gear===we?" open":""}">${Yo(Z).replace('class="tllabel"',`class="tllabel" role="button" tabindex="0" data-rename="${we}" title="${d(n("tl.rename"))}"`)}
        <div class="tldrop" data-drop="${we}">${Z.items.map(on=>R(l.cat.find(on),H)).join("")}</div>
        <div class="tlctl"><button type="button" class="tlgearb" data-gear="${we}" aria-label="${d(n("tl.rowSettings"))}" aria-expanded="${l.gear===we}">${L}</button>
          <span class="tlarr"><button type="button" data-move="-1" data-row="${we}" aria-label="${d(n("tl.rowUp"))}"${we?"":" disabled"}>${$(0)}</button><button type="button" data-move="1" data-row="${we}" aria-label="${d(n("tl.rowDown"))}"${we<l.rows.length-1?"":" disabled"}>${$(1)}</button></span></div></div>
        ${l.gear===we?U(Z,we):""}`).join("")}</div>
      ${z}<div class="tlpoolh"><span>${n("tl.pool")}${l.kind==="race"?"":" · "+d(x(l.race))} · ${T.length}</span>${l.rows.length<10?`<button type="button" class="btn ghost2 small" data-addrow>＋ ${n("tl.addRow")}</button>`:""}</div>
      <div class="tldrop tlpool" data-drop="pool">${T.map(Z=>R(Z)).join("")||`<span class="muted small">${n(l.kind==="combo"?"tl.comboEmpty":"tl.poolEmpty")}</span>`}</div>`,p("#tltitle").placeholder=k(),M()},b=S=>l.rows.findIndex(H=>H.items.includes(S)),M=()=>{let S=w,H=l.sel&&l.cat.find(l.sel);if(S.hidden=!H,!H)return void(S.innerHTML="");let T=b(l.sel);S.innerHTML=`<span class="tlbar-i">${H.ico(ja)}<b>${d(_a(H))}</b></span>
      <span class="tlbar-to">${l.rows.map((z,Z)=>`<button type="button" data-to="${Z}" style="background:${z.color}" aria-pressed="${T===Z}">${d(z.name)}</button>`).join("")}<button type="button" class="tlbar-pool" data-to="pool" aria-pressed="${T<0}">${n("tl.unrank")}</button></span>
      ${T<0?"":`<button type="button" class="chipbtn" data-shift="-1" aria-label="${d(n("tl.left"))}">‹</button><button type="button" class="chipbtn" data-shift="1" aria-label="${d(n("tl.right"))}">›</button>`}
      ${l.sel.includes("+")?`<button type="button" class="chipbtn tldel" data-uncombo>${n("tl.delCombo")}</button>`:""}
      <button type="button" class="chipbtn" data-unsel aria-label="${d(n("tl.done"))}">✕</button>`},P=(S,H,T,z)=>{if(S.includes("+")&&!l.extra.includes(S)&&l.extra.push(S),l.rows.forEach(on=>on.items=on.items.filter(Aa=>Aa!==S)),H==="pool")return;let Z=l.rows[H].items,we=T&&T!==S?Z.indexOf(T):-1;we<0?Z.push(S):Z.splice(we+(z?1:0),0,S)},V=S=>p("#tlerr").textContent=S||"";v.onclick=S=>{let H=S.target.closest("button,.tldrop,[data-rename]");if(H){if(H.dataset.rename){l.gear=+H.dataset.rename,A();let T=v.querySelector("[data-gname]");return void(T&&(T.focus(),T.select()))}if(H.matches(".tlitem"))l.sel=l.sel===H.dataset.c?null:H.dataset.c;else if(H.dataset.part){let T=H.dataset.part,z=l.part&&l.part!==T&&l.race+":"+[l.part,T].map(Z=>Z.slice(l.race.length+1)).sort().join("+");l.part=l.part===T||z?null:T,z&&!l.extra.includes(z)&&l.extra.push(z)}else if(H.dataset.gear)l.gear=l.gear===+H.dataset.gear?null:+H.dataset.gear;else if(H.dataset.move){let T=+H.dataset.row,z=T+ +H.dataset.move;[l.rows[T],l.rows[z]]=[l.rows[z],l.rows[T]],l.gear===T?l.gear=z:l.gear===z&&(l.gear=T)}else if(H.hasAttribute("data-addrow"))l.rows.push({name:"?",color:ha[l.rows.length%ha.length],items:[]});else if(H.dataset.gcolor)l.rows[l.gear].color=H.dataset.gcolor;else if(H.dataset.gadd){let T=l.gear+ +H.dataset.gadd;l.rows.splice(T,0,{name:"?",color:ha[l.rows.length%ha.length],items:[]}),l.gear=T}else if(H.hasAttribute("data-gclear"))l.rows[l.gear].items=[];else if(H.hasAttribute("data-gdel"))l.rows.splice(l.gear,1),l.gear=null;else if(H.hasAttribute("data-gclose"))l.gear=null;else if(H.matches(".tldrop")&&l.sel)P(l.sel,H.dataset.drop==="pool"?"pool":+H.dataset.drop);else return;A()}},v.onkeydown=S=>{let H=(S.key==="Enter"||S.key===" ")&&S.target.closest("[data-rename]");H&&(S.preventDefault(),H.click())},v.oninput=S=>{let H=S.target.dataset.gname;H!=null&&(l.rows[+H].name=S.target.value,v.querySelectorAll(".tlrow")[+H].querySelector(".tllabel span").textContent=S.target.value)},v.ondragstart=S=>{let H=S.target.closest&&S.target.closest(".tlitem");H&&(l.drag=H.dataset.c,S.dataTransfer.effectAllowed="move",S.dataTransfer.setData("text/plain",l.drag),H.classList.add("dragging"))},v.ondragover=S=>{let H=l.drag&&S.target.closest(".tldrop");H&&(S.preventDefault(),S.dataTransfer.dropEffect="move",v.querySelectorAll(".tldrop.over").forEach(T=>T!==H&&T.classList.remove("over")),H.classList.add("over"))},v.ondrop=S=>{let H=l.drag&&S.target.closest(".tldrop");if(!H)return;S.preventDefault();let T=S.target.closest(".tlitem"),z=T&&T.getBoundingClientRect();P(l.drag,H.dataset.drop==="pool"?"pool":+H.dataset.drop,T&&T.dataset.c,z&&S.clientX>z.left+z.width/2),l.drag=null,A()},v.ondragend=()=>{l.drag=null,v.querySelectorAll(".dragging,.over").forEach(S=>S.classList.remove("dragging","over"))},w.onclick=S=>{let H=S.target.closest("button");if(!(!H||!l.sel)){if(H.dataset.to)P(l.sel,H.dataset.to==="pool"?"pool":+H.dataset.to);else if(H.dataset.shift){let T=l.rows[b(l.sel)],z=T.items.indexOf(l.sel),Z=z+ +H.dataset.shift;Z>=0&&Z<T.items.length&&([T.items[z],T.items[Z]]=[T.items[Z],T.items[z]])}else if(H.hasAttribute("data-uncombo")){let T=l.sel;l.rows.forEach(z=>z.items=z.items.filter(Z=>Z!==T)),l.extra=l.extra.filter(z=>z!==T),l.sel=null}else H.hasAttribute("data-unsel")&&(l.sel=null);A()}};let B=()=>{p("#tlrace").value=l.race,p("#tlver").value=l.ver},W=c?"":JSON.stringify([l.title,l.rows]),oe=()=>JSON.stringify([p("#tltitle").value.trim()||l.title,l.rows])!==W,G=async(S,H,T)=>{if(S===l.kind&&H===l.race&&T===l.ver)return;if(l.id&&(S!==l.kind||T!==l.ver)){if(oe()&&!confirm(n("tl.unsaved")))return B();let Ee=await Ys(S,T,l.id,S===l.kind?_s(l):"").catch(()=>null);return Ee?It(Ee):ve(`/tiers/new/${S}/${encodeURIComponent(T)}`)}if(S==="race"&&(S!==l.kind||T!==l.ver)){let Ee=await Ys(S,T,l.id).catch(()=>null);if(Ee)return It(Ee,!0)||B()}let z=S===l.kind,Z=T===l.ver,we=z&&Z?l.cat:Gt(S,T),on=u;try{Z||(on=await va(T)),on.includes(H)||(H=on[0]),await we.load(S==="race"?"race":H),z&&S!=="race"&&await we.loadAll(Ze(l))}catch{return B(),V(n("tl.err.other"))}let Aa=z?[...m()].filter(Ee=>we.find(Ee).lost).length:m().size;if(Aa&&!confirm(z?n("tl.versionConfirm",{n:Aa}):n("tl.resetConfirm")))return B();let me=Ee=>z&&!we.find(Ee).lost;Object.assign(l,{kind:S,race:H,ver:T,cat:we,part:null}),u=on,l.rows.forEach(Ee=>Ee.items=Ee.items.filter(me)),l.extra=l.extra.filter(me),l.sel&&!me(l.sel)&&(l.sel=null),E.querySelectorAll("[data-tlkind]").forEach(Ee=>Ee.setAttribute("aria-pressed",Ee.dataset.tlkind===S)),p("#tlrace").innerHTML=y(),p("#tlracef").hidden=S==="race",V(),A()};E.querySelectorAll("[data-tlkind]").forEach(S=>S.onclick=()=>G(S.dataset.tlkind,l.race,l.ver)),p("#tlrace").onchange=S=>G(l.kind,S.target.value,l.ver),p("#tlver").onchange=S=>G(l.kind,l.race,S.target.value),E.querySelectorAll("[data-rstep]").forEach(S=>S.onclick=()=>G(l.kind,u[(u.indexOf(l.race)+ +S.dataset.rstep+u.length)%u.length],l.ver)),p("#tlsavebtn").onclick=async S=>{let H=l.rows.map(T=>({name:T.name.trim().slice(0,32)||"?",color:T.color,items:T.items}));if(!m().size)return V(n("tl.err.empty"));S.target.disabled=!0,V();try{let T=await Je("save",{...l.id?{id:l.id}:{},kind:l.kind,...l.kind==="race"?{}:{race:Ze(l).length===1?Ze(l)[0]:""},version:l.ver,title:p("#tltitle").value.trim()||k(),tiers:H});ce.tab=T.list.kind,ce.pver=T.list.version,ve(s)}catch(T){if(S.target.disabled=!1,T.message==="exists"&&T.data&&It({id:T.data.id,title:""},!0))return;V(qa(T.message))}},A()}async function mc(e){E.innerHTML=`<div class="wrap"><main class="page tlpage"><a href="/tiers" class="back">${n("tl.back")}</a><div id="tlp">${_()}</div></main></div>`;let a=re(),t=()=>X.current==="tiers"&&re()===a,s=!!de()&&ue(e,de()),r=[],o;try{o=await $n();for(let y=1;y<10;y++){let w=await Je("list?"+new URLSearchParams({by:e,page:String(y)}));if(r=r.concat(w.lists.map(Ka)),!w.more)break}}catch{t()&&(p("#tlp").innerHTML=te());return}if(!t())return;let i=d((r[0]?.by||e).split("#")[0]),l=r[0]?.by||e;document.title=`${n("tl.of",{name:(r[0]?.by||e).split("#")[0]})} — W3Battle`;let c=new Set(r.map(y=>y.version)),u=y=>y?o.indexOf(y)+1||999:1e4,g=[...new Set([...s?o:[],...c])].sort((y,w)=>u(y)-u(w));if(!g.length){p("#tlp").innerHTML=`<div class="panel empty">${n("tl.noneBy")}</div>`;return}let m=g.find(y=>c.has(y)),h=g.includes(ce.pver)&&c.has(ce.pver)?ce.pver:m??g[0],k=async()=>{let y=()=>t()&&p("#tlpb"),w=r.filter(M=>M.version===h),f=M=>w.filter(P=>P.kind===M).length,v=ga.filter(M=>s||f(M));ce.tab=v.includes(ce.tab)&&(f(ce.tab)||s)?ce.tab:v.find(f)||v[0],p("#tlp").innerHTML=`<section class="panel tlhead"><div class="tlhead-t"><h1>${n("tl.of",{name:i})}</h1>
        <p class="muted small tlmeta">${ba(l)}</p></div>
        <label class="tf"><span>${n("tl.version")}</span><select id="tlpv">${g.map(M=>`<option value="${d(M)}"${M===h?" selected":""}>${M?d(M):"—"}${c.has(M)?"":" · "+d(n("tl.empty"))}</option>`).join("")}</select></label></section>
      <div class="tfilter" role="tablist">${v.map(M=>`<button type="button" role="tab" data-tlt="${M}" aria-selected="${ce.tab===M}">${Kn(M)}${f(M)?` <b class="tlcount">${f(M)}</b>`:""}</button>`).join("")}</div>
      <div id="tlpb">${_()}</div>`,p("#tlpv").onchange=M=>(h=ce.pver=M.target.value,k()),E.querySelectorAll("[data-tlt]").forEach(M=>M.onclick=()=>(ce.tab=M.dataset.tlt,k()));let R=w.filter(M=>M.kind===ce.tab),$=await Promise.all(R.map(xt));if(!y())return;let L=`/tiers/new/${ce.tab}/${encodeURIComponent(h)}`,U=s&&ce.tab!=="race"?`<a class="btn primary small" href="${L}">＋ ${n("tl.addRace")}</a>`:"",A=ce.tab!=="race"&&R.length>1?R.map(M=>{let P=_s(M),V=P&&D.races[P]?q(P,28):`<span class="tljmix">${d(n("tl.mixed"))}</span>`;return`<button type="button" class="tljump" data-tljump="${M.id}" title="${d(P?x(P):M.title)}">${V}</button>`}).join(""):"",b=U||A?`<div class="panel tlpbar">${U}<div class="tljumps">${A}</div></div>`:"";p("#tlpb").innerHTML=R.length?b+R.map((M,P)=>`<section class="tlsec" id="tl-${M.id}">
        <div class="tlsec-h"><div><h2>${d(M.title)}</h2><p class="muted small tlmeta">${Ot(M)}<span>${Wt(M)}</span> · ${Mn(new Date(M.updated).toISOString())}</p></div>
          <div class="tlacts">${M.mine?`<a class="btn primary small" href="/tiers/${M.id}/edit">${n("tl.edit")}</a>`:""}
            <a class="btn ghost2 small" href="/tiers/${M.id}">${n("tl.link")}</a>
            ${M.mine?"":`<button type="button" class="btn ghost2 small" data-tlbase="${M.id}">${n("tl.useBase")}</button>`}
            ${Xo(M,"small")}
            ${M.canDelete?`<button type="button" class="btn ghost2 small tldel" data-tldel="${M.id}">${n("tl.delete")}</button>`:""}</div></div>
        ${ka(M)}${za(M.tiers,$[P])}</section>`).join(""):`<div class="panel empty tlsign"><p>${n(s?"tl.fillHint":"tl.notFilled")}</p>${s?`<a class="btn primary" href="${L}">${n("tl.fill")}</a>`:""}</div>`,ei(p("#tlpb"),r),p("#tlpb").querySelectorAll("[data-tljump]").forEach(M=>M.onclick=()=>p("#tl-"+M.dataset.tljump)?.scrollIntoView({behavior:"smooth",block:"start"})),p("#tlpb").querySelectorAll("[data-tlbase]").forEach(M=>M.onclick=()=>{let P=r.find(V=>V.id===+M.dataset.tlbase);Js(P.kind,P.version,P.tiers)}),p("#tlpb").querySelectorAll("[data-tldel]").forEach(M=>M.onclick=async()=>{let P=r.find(V=>V.id===+M.dataset.tldel);if(confirm(n(P.mine?"tl.delConfirm":"tl.delConfirmStaff",{name:P.by})))try{await Je("delete",{id:P.id}),r=r.filter(V=>V!==P),k()}catch(V){alert(qa(V.message))}})};await k()}let le={kind:"race",ver:null,plat:"",min:"",max:"",race:""},Xo=(e,a="")=>e.canPin?`<button type="button" class="btn ghost2 ${a}" data-tlpin="${e.id}" aria-pressed="${e.pinned}">${n(e.pinned?"tl.unpin":"tl.pin")}</button>`:"";function ei(e,a,t){e.querySelectorAll("[data-tlpin]").forEach(s=>s.onclick=async()=>{let r=a.find(o=>o.id===+s.dataset.tlpin);s.disabled=!0;try{let o=await Je("pin",{id:r.id,pin:!r.pinned});r.pinned=o.list.pinned,t?t(r):(s.textContent=n(r.pinned?"tl.unpin":"tl.pin"),s.setAttribute("aria-pressed",r.pinned))}catch(o){alert(qa(o.message))}s.disabled=!1})}async function Js(e,a,t){if(!de())return ve("/tiers/new");let s=await $n(),r=s.includes(a)?a:s[0]||"",o=await Ys(e,r,0,_s({kind:e,rows:t})).catch(()=>null);o&&!confirm(n("tl.baseReplace",{title:o.title}))||(ce.base={kind:e,ver:r,rows:t.map(i=>({name:i.name,color:i.color,items:[...i.items]}))},ve(o?`/tiers/${o.id}/edit`:`/tiers/new/${e}/${encodeURIComponent(r)}`))}function gc(e,a){let t=e.tiers.filter(s=>s.items.length).slice(0,5).map(s=>({...s,items:s.items.slice(0,10)}));return`<article class="panel tlcard tlpinc"><a class="tlcard-a" href="/tiers/${e.id}"><h2>${d(e.title)}</h2></a>
    <p class="muted small tlmeta">${ba(e.by)} · ${Ot(e)}<span>${Wt(e)}</span></p>
    <a class="tlcard-b" href="/tiers/${e.id}" tabindex="-1" aria-hidden="true">${za(t,a,ja)}</a>${ka(e)}</article>`}async function hc(e,a){let t=await Je("pinned?"+a),s=t.lists.map(Ka),r=await Promise.all(s.map(xt));e.innerHTML=s.length?`<section class="tlpinned"><h2 class="tlpin-h">${n("tl.pinned")}</h2><div class="tlcards">${s.map((o,i)=>gc(o,r[i])).join("")}</div></section>`:""}async function fc(){E.innerHTML=`<div class="wrap"><main class="page tlpage"><a href="/tiers" class="back">${n("tl.back")}</a>
    <header class="panel thead"><span class="thead-i tlhico">${_o}</span><div><h1>${n("tl.avg")}</h1><p>${n("tl.avgSub")}</p></div></header>
    <div id="tlaf">${_()}</div><div id="tlab"></div></main></div>`;let e=re(),a=()=>X.current==="tiers"&&re()===e,t,s;try{t=await $n(),le.ver=le.ver??t[0]??"",s=await va(le.ver)}catch{a()&&(p("#tlaf").innerHTML=te());return}if(!a())return;let r=(c,u,g)=>`<option value="${d(c)}"${c===g?" selected":""}>${d(u)}</option>`,o=()=>{p("#tlaf").innerHTML=`<div class="tfilter" role="tablist">${ga.map(u=>`<button type="button" role="tab" data-tak="${u}" aria-selected="${le.kind===u}">${Kn(u)}</button>`).join("")}</div>
      <section class="panel tlavgf">
        <label class="tf"><span>${n("tl.version")}</span><select id="tlav">${t.map(u=>r(u,u,le.ver)).join("")}</select></label>
        <label class="tf"><span>${n("tl.platform")}</span><select id="tlap">${[["","tl.platAll"],["bnet","tl.platBnet"],["w3c","tl.platW3c"]].map(([u,g])=>r(u,n(g),le.plat)).join("")}</select></label>
        <label class="tf"><span>${n("tl.ratingMin")}</span><input id="tlamin" type="number" min="0" max="10000" step="50" inputmode="numeric" value="${d(le.min)}" placeholder="—"></label>
        <label class="tf"><span>${n("tl.ratingMax")}</span><input id="tlamax" type="number" min="0" max="10000" step="50" inputmode="numeric" value="${d(le.max)}" placeholder="—"></label>
        ${le.kind==="race"?"":`<label class="tf"><span>${n("tl.poolRace")}</span><select id="tlar">${r("",n("tl.allRaces"),le.race)}${s.map(u=>r(u,x(u),le.race)).join("")}</select></label>`}
      </section>`,E.querySelectorAll("[data-tak]").forEach(u=>u.onclick=()=>(le.kind=u.dataset.tak,o(),l())),p("#tlav").onchange=async u=>{le.ver=u.target.value,s=await va(le.ver).catch(()=>s),s.includes(le.race)||(le.race=""),o(),l()},p("#tlap").onchange=u=>(le.plat=u.target.value,l());let c=u=>g=>(le[u]=/^\d{1,5}$/.test(g.target.value)?g.target.value:"",l());p("#tlamin").onchange=c("min"),p("#tlamax").onchange=c("max"),p("#tlar")&&(p("#tlar").onchange=u=>(le.race=u.target.value,l()))},i=0,l=async()=>{let c=++i,u=p("#tlab"),g=new URLSearchParams({kind:le.kind,version:le.ver});le.plat&&g.set("platform",le.plat),le.min&&g.set("min",le.min),le.max&&g.set("max",le.max),u.innerHTML=_();let m,h;try{m=await Je("average?"+g),m.items=m.items.filter(w=>le.kind==="race"||!le.race||fa(w.c)===le.race),h=Gt(le.kind,le.ver),await(le.kind==="race"?h.load("race"):h.loadAll(m.items.map(w=>fa(w.c)).filter(Boolean)))}catch{c===i&&a()&&(u.innerHTML=te());return}if(c!==i||!a())return;if(!m.items.length)return void(u.innerHTML=`<div class="panel empty">${n("tl.avgNone")}</div>`);let k=Ko(),y=k.length-1;m.items.forEach(w=>k[Math.min(y,Math.round((1-w.score)*y))].items.push(w.c)),u.innerHTML=`<div class="tlavgh"><p class="muted small tlavgn">${n("tl.avgStats",{lists:m.lists,authors:m.authors})}</p>
        <button type="button" class="btn ghost2 small" id="tlabase">${n("tl.useBase")}</button></div>
      ${za(k,h)}
      <div class="panel tlavgt"><table><thead><tr><th>#</th><th>${n("tl.item")}</th><th>${n("tl.score")}</th><th>${n("tl.votes")}</th></tr></thead><tbody>
      ${m.items.map((w,f)=>{let v=h.find(w.c);return`<tr><td class="muted">${f+1}</td><td><span class="tlavgi">${zs(v,ja,!1)}<span>${d(_a(v))}</span></span></td>
          <td><span class="tlbarv"><span style="width:${Math.round(w.score*100)}%"></span></span> ${Math.round(w.score*100)}%</td><td>${w.n}</td></tr>`}).join("")}</tbody></table></div>
      <p class="muted small">${n("tl.avgHint")}</p>`,p("#tlabase").onclick=()=>Js(le.kind,le.ver,k)};o(),await l()}function ka(e){let a=C==="ru",t=de()?'<button type="button" data-vote title="'+(a?"Один голос на все тир-листы":"One vote across all tier lists")+'" aria-pressed="'+!!e.liked+'" aria-label="'+(a?"Нравится":"Like")+'">♥ '+e.likes+"</button>":'<a href="/auth/login?return='+encodeURIComponent(re())+'">♡ '+e.likes+" · "+(a?"Войти":"Sign in")+"</a>";return'<div class="tl-likes" data-tier-id="'+e.id+'">'+t+'<button type="button" data-voters aria-expanded="false">'+(a?"Кто лайкнул":"Liked by")+"</button><div data-names hidden></div></div>"}let Zs=!1;document.addEventListener("click",async e=>{let a=e.target.closest?.("[data-vote],[data-voters]"),t=a?.closest(".tl-likes");if(!t)return;let s=Number(t.dataset.tierId),r=t.querySelector("[data-names]");if(!(a.hasAttribute("data-vote")&&Zs)){a.hasAttribute("data-vote")&&(Zs=!0),a.disabled=!0;try{if(a.hasAttribute("data-vote")){let{list:o}=await Je("like",{id:s,on:a.getAttribute("aria-pressed")!=="true"});for(let i of document.querySelectorAll(".tl-likes")){let l=Number(i.dataset.tierId),c=i.querySelector("[data-vote]");l===s?i.outerHTML=ka(o):o.liked&&c?.getAttribute("aria-pressed")==="true"&&(i.outerHTML=ka({id:l,liked:!1,likes:Math.max(0,Number(c.textContent.slice(1).trim())-1)}))}for(let i of document.querySelectorAll(".tlcards")){let l=c=>Number(c.querySelector("[data-vote]")?.textContent.slice(1).trim())||0;i.append(...Array.from(i.children).sort((c,u)=>l(u)-l(c)))}}else if(a.getAttribute("aria-expanded")==="true")r.hidden=!0,a.setAttribute("aria-expanded","false");else{let{players:o}=await Je("likers?id="+s);r.innerHTML=o.length?o.map(ba).join(" · "):C==="ru"?"Пока никто не лайкнул":"No likes yet",r.hidden=!1,a.setAttribute("aria-expanded","true")}}catch(o){r.textContent=qa(o.message),r.hidden=!1}finally{a.hasAttribute("data-vote")&&(Zs=!1),a.disabled=!1}}});let Ge={race:"",ver:null,base:null},Ya=40,ni=[5,10,15,20,25,30,35,40,45,50,60,0],bc='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/><circle cx="4" cy="7" r="2"/><circle cx="16" cy="10" r="2"/></svg>',ai=e=>n("bd.err."+e)!=="bd.err."+e?n("bd.err."+e):n("tl.err.other");async function Ja(e,a){let t=await pe("/racebuilds/"+e,a?{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(a)}:{headers:{Accept:"application/json"},cache:"no-store"}),s=null;try{s=await t.json()}catch{}if(!t.ok||!s){let r=new Error(s&&s.error||"other");throw r.status=t.status,r}return s}let Ft=e=>e?n("bd.until",{n:e}):n("bd.late");async function Ra(e,a){await $n();let t=await Ta(e,Ks(a)),s=t.data,r=new Map,o=u=>(ie(u)+`
`+ft(u.description||"")).trim().slice(0,400),i=(u,g)=>u&&u.id&&!r.has(u.id)&&r.set(u.id,{c:u.id,group:g,name:ie(u),tip:o(u),max:g==="aura"?1:Math.max(1,(u.cost||[]).length||u.iconsCount||1),ico:m=>We(t,u.id,m,ie(u))});(s.towerUpgrades||[]).forEach(u=>i(u,"tower")),(s.auras||[]).forEach(u=>i(u,"aura")),Object.values(s.baseUpgrades||{}).forEach(u=>i(u,"base"));let l=(s.bonuses||[]).map(u=>({c:u.id,name:ie(u),tip:o(u),ico:g=>We(t,u.id,g,ie(u))})),c=u=>({c:u,lost:!0,name:u,tip:u,max:20,ico:g=>`<span class="kbi blank" style="width:${g}px;height:${g}px" role="img" aria-label="${d(u)}">${d(u.slice(0,2))}</span>`});return{pack:t,items:r,bonuses:l,item:u=>r.get(u)||c(u),bonus:u=>l.find(g=>g.c===u)||c(u)}}let vc=(e,a,t)=>e.bonuses.map(s=>{let r=a.bonus(s);return`<span class="bdbon" title="${d(r.tip)}">${r.ico(t)}</span>`}).join("");function kc(e,a){return`<section class="panel bdstage"><h3 class="bdstage-h"><span class="bdclock" aria-hidden="true">◷</span>${d(Ft(e.until))}</h3>
    ${e.items.length?`<div class="bditems">${e.items.map(t=>{let s=a.item(t.c);return`<span class="bditem" title="${d(s.tip)}">${s.ico(Ya)}<span class="bdlv">${s.max>1?`${t.lv}/${s.max}`:"✓"}</span><span class="bdname">${d(s.name)}</span></span>`}).join("")}</div>`:""}
    ${e.note?`<p class="bdnote">${d(e.note)}</p>`:""}</section>`}function Rc(e,a){return`<a class="panel bdcard" href="/builds/${e.id}"><div class="bdcard-t">${q(e.race,32)}<div><h2>${d(e.title)}</h2>
      <p class="muted small">${d(x(e.race))}${e.version?` · <span class="tlver">${d(e.version)}</span>`:""} · ${Y(e.by)} · ${Mn(new Date(e.updated).toISOString())}</p></div></div>
    ${e.bonuses.length?`<div class="bdbons">${vc(e,a,30)}</div>`:""}
    <p class="muted small bdstages-s">${e.stages.filter(t=>t.items.length||t.note).map(t=>d(Ft(t.until))).join(" → ")}</p></a>`}async function Sc(){E.innerHTML=`<div class="wrap"><main class="page tlpage">
    <header class="panel thead"><span class="thead-i tlhico">${bc}</span><div><h1>${n("bd.title")}</h1><p>${n("bd.sub")}</p></div>
      <div class="tlacts"><a class="btn primary" href="/builds/new">＋ ${n("bd.create")}</a></div></header>
    <div class="tfilter"><select id="bdrf" aria-label="${d(n("bd.race"))}"><option value="">${n("bd.allRaces")}</option></select>
      <select id="bdvf" aria-label="${d(n("tl.version"))}"><option value="">${n("tl.allVersions")}</option></select></div>
    <div id="bdlist">${_()}</div><div class="tlmore" id="bdmore"></div></main></div>`;let e=re(),a=()=>X.current==="builds"&&re()===e,t=1,s=async()=>{let i=new URLSearchParams({page:String(t)});Ge.race&&i.set("race",Ge.race),Ge.ver&&i.set("version",Ge.ver);let l=await Ja("list?"+i),c=await Promise.all(l.builds.map(m=>Ra(m.race,m.version).catch(()=>Ra(m.race,""))));if(!a())return;let u=l.builds.map((m,h)=>Rc(m,c[h])).join(""),g=p("#bdlist");t===1?g.innerHTML=u?`<div class="bdcards">${u}</div>`:`<div class="panel empty">${n("bd.none")}</div>`:g.querySelector(".bdcards").insertAdjacentHTML("beforeend",u),p("#bdmore").innerHTML=l.more?`<button type="button" class="btn ghost2" id="bdmorebtn">${n("tl.more")}</button>`:"",l.more&&(p("#bdmorebtn").onclick=m=>(m.target.disabled=!0,t++,s().catch(()=>m.target.disabled=!1)))},r=()=>(t=1,p("#bdlist").innerHTML=_(),s().catch(()=>a()&&(p("#bdlist").innerHTML=te()))),o=p("#bdrf");o.insertAdjacentHTML("beforeend",yn().map(i=>`<option value="${i}"${i===Ge.race?" selected":""}>${d(x(i))}</option>`).join("")),o.onchange=()=>(Ge.race=o.value,r()),$n().then(i=>{let l=a()&&p("#bdvf");l&&(l.insertAdjacentHTML("beforeend",i.map(c=>`<option value="${d(c)}"${c===Ge.ver?" selected":""}>${d(c)}</option>`).join("")),l.onchange=()=>(Ge.ver=l.value,r()))}),await s().catch(()=>a()&&(p("#bdlist").innerHTML=te()))}async function yc(e){E.innerHTML=`<div class="wrap"><main class="page tlpage"><a href="/builds" class="back">${n("bd.back")}</a><div id="bdv">${_()}</div></main></div>`;let a=re(),t=()=>X.current==="builds"&&re()===a,s,r;try{s=(await Ja("get?id="+e)).build,r=await Ra(s.race,s.version).catch(()=>Ra(s.race,""))}catch(o){t()&&(p("#bdv").innerHTML=o.status===404?`<div class="panel empty">${n("bd.notFound")}</div>`:te());return}t()&&(document.title=`${s.title} — W3Battle`,p("#bdv").innerHTML=`<section class="panel tlhead"><div class="tlhead-t"><h1>${d(s.title)}</h1>
      <p class="muted small tlmeta">${q(s.race,24)}<span>${d(x(s.race))}</span>${s.version?` · <span class="tlver">${d(s.version)}</span>`:""} · ${ba(s.by)} · ${ra(s.updated)}</p></div>
      <div class="tlacts">${s.mine?`<a class="btn primary" href="/builds/${s.id}/edit">${n("tl.edit")}</a>`:`<button type="button" class="btn ghost2" id="bdbase">${n("tl.useBase")}</button>`}
        <button type="button" class="btn ghost2" id="bdcopy">${n("tl.copy")}</button>
        ${s.canDelete?`<button type="button" class="btn ghost2 tldel" id="bddel">${n("tl.delete")}</button>`:""}</div>
      <span class="mgerr" role="alert" id="bderr"></span></section>
    ${s.bonuses.length?`<section class="panel bdbonsec"><h2>${n("bd.bonuses")}</h2><ol class="bdbonl">${s.bonuses.map(o=>{let i=r.bonus(o);return`<li title="${d(i.tip)}">${i.ico(Ya)}<span>${d(i.name)}</span></li>`}).join("")}</ol></section>`:""}
    ${s.note?`<section class="panel bdnotep"><p class="bdnote">${d(s.note)}</p></section>`:""}
    <div class="bdline">${s.stages.filter(o=>o.items.length||o.note).map(o=>kc(o,r)).join("")}</div>`,p("#bdcopy").onclick=async o=>{try{await navigator.clipboard.writeText(location.origin+"/builds/"+s.id),o.target.textContent=n("tl.copied")}catch{p("#bderr").textContent=location.origin+"/builds/"+s.id}},p("#bdbase")&&(p("#bdbase").onclick=()=>(Ge.base=s,ve("/builds/new"))),p("#bddel")&&(p("#bddel").onclick=async()=>{if(confirm(n(s.mine?"bd.delConfirm":"tl.delConfirmStaff",{name:s.by})))try{await Ja("delete",{id:s.id}),ve("/builds")}catch(o){p("#bderr").textContent=ai(o.message)}}))}fe.builds=async function(e,a){return e==="new"?ti(null):/^\d+$/.test(e||"")?a==="edit"?ti(+e):yc(+e):Sc()};async function ti(e){E.innerHTML=`<div class="wrap"><main class="page tlpage"><a href="${e?"/builds/"+e:"/builds"}" class="back">${n("bd.back")}</a><div id="bde">${_()}</div></main></div>`;let a=re(),t=()=>X.current==="builds"&&re()===a;if(!de()){p("#bde").innerHTML=`<div class="panel empty tlsign"><p>${n("bd.signIn")}</p>${vn(!0)}</div>`;return}let s=await $n(),r=await va(s[0]||"").catch(()=>yn()),o=()=>[20,30,0].map(U=>({until:U,note:"",items:[]})),i={id:e,race:Ge.race&&r.includes(Ge.race)?Ge.race:r[0],ver:s[0]||"",title:"",note:"",bonuses:[],stages:o(),active:0,cat:null},l=U=>Object.assign(i,{race:U.race,ver:U.version||i.ver,note:U.note||"",bonuses:[...U.bonuses],stages:U.stages.map(A=>({until:A.until,note:A.note||"",items:A.items.map(b=>({...b}))}))});if(e){let U;try{U=(await Ja("get?id="+e)).build}catch(A){t()&&(p("#bde").innerHTML=A.status===404?`<div class="panel empty">${n("bd.notFound")}</div>`:te());return}if(!U.mine)return ve("/builds/"+e,!0);l(U),i.title=U.title}else Ge.base&&(l(Ge.base),Ge.base=null);try{i.cat=await Ra(i.race,i.ver)}catch{t()&&(p("#bde").innerHTML=te());return}if(!t())return;let c=(U="")=>p("#bderr").textContent=U,u=()=>n("bd.defTitle",{race:x(i.race)}),g=(U,A,b)=>`<option value="${d(String(U))}"${U===b?" selected":""}>${d(A)}</option>`;p("#bde").innerHTML=`<section class="panel tlhead tlform">
      <label class="tf tltitle"><span>${n("tl.name")}</span><input id="bdtitle" maxlength="80" value="${d(i.title)}" placeholder="${d(u())}"></label>
      <label class="tf"><span>${n("bd.race")}</span><select id="bdrace">${r.map(U=>g(U,x(U),i.race)).join("")}</select></label>
      <label class="tf"><span>${n("tl.version")}</span><select id="bdver">${[...new Set([...s,i.ver])].map(U=>g(U,U||"—",i.ver)).join("")}</select></label></section>
    <section class="panel bdsec"><h2>${n("bd.bonuses")} <span class="muted small">${n("bd.bonusHint")}</span></h2><div class="bdpick" id="bdbon"></div></section>
    <section class="panel bdsec"><label class="tf"><span>${n("bd.note")}</span><textarea id="bdnote" maxlength="2000" rows="3" placeholder="${d(n("bd.notePh"))}">${d(i.note)}</textarea></label></section>
    <div class="bdline bdedit" id="bdst"></div>
    <section class="panel bdsec bdpal"><h2 id="bdpalh"></h2><p class="muted small">${n("bd.palHint")}</p><div id="bdpal"></div></section>
    <div class="tlsave"><span class="mgerr" role="alert" id="bderr"></span><a class="btn ghost2" href="${e?"/builds/"+e:"/builds"}">${n("tl.cancel")}</a><button type="button" class="btn primary" id="bdsave">${n("tl.save")}</button></div>`;let m=()=>{p("#bdbon").innerHTML=i.cat.bonuses.map(U=>{let A=i.bonuses.indexOf(U.c)+1;return`<button type="button" class="bdpk${A?" on":""}" data-bon="${d(U.c)}" title="${d(U.tip)}" aria-pressed="${!!A}">${U.ico(Ya)}${A?`<b class="bdn">${A}</b>`:""}<span>${d(U.name)}</span></button>`}).join(""),p("#bdbon").querySelectorAll("[data-bon]").forEach(U=>U.onclick=()=>{let A=U.dataset.bon,b=i.bonuses.indexOf(A);if(b>=0)i.bonuses.splice(b,1);else if(i.bonuses.length<4)i.bonuses.push(A);else return c(n("bd.err.fourBonuses"));c(),m()})},h=()=>{i.active=Math.min(i.active,i.stages.length-1),p("#bdst").innerHTML=i.stages.map((b,M)=>`<section class="panel bdstage${M===i.active?" on":""}" data-st="${M}">
      <div class="bdstage-h"><select data-until="${M}" aria-label="${d(n("bd.stageTime"))}">${[...new Set([...ni,b.until])].sort((P,V)=>(P||1e3)-(V||1e3)).map(P=>g(P,Ft(P),b.until)).join("")}</select>
        ${i.stages.length>1?`<button type="button" class="bdrm bdx" data-delst="${M}" title="${d(n("bd.delStage"))}" aria-label="${d(n("bd.delStage"))}">×</button>`:""}</div>
      <div class="bditems">${b.items.map((P,V)=>{let B=i.cat.item(P.c),W=B.max>1?n("bd.lvTip",{lv:P.lv,max:B.max}):"";return`<span class="bditem e" draggable="true" data-it="${M}:${V}" data-c="${d(P.c)}" title="${d(B.tip+(W?`

`+W:""))}">
          <button type="button" class="bdico" data-lv="${M}:${V}"${B.max>1?` aria-label="${d(B.name+": "+W)}"`:` aria-label="${d(B.name)}" disabled`}>${B.ico(Ya)}<b class="bdn">${B.max>1?P.lv:"✓"}</b></button>
          <span class="bdname">${d(B.name)}${B.max>1?` <span class="muted small">${P.lv}/${B.max}</span>`:""}</span>
          <button type="button" class="bdrm" data-rm="${M}:${V}" aria-label="${d(n("bd.remove"))}">×</button></span>`}).join("")||`<span class="muted small">${n(M===i.active?"bd.stageEmptyOn":"bd.stageEmpty")}</span>`}</div>
      <textarea class="bdsn" data-note="${M}" maxlength="500" rows="2" placeholder="${d(n("bd.stageNote"))}">${d(b.note)}</textarea></section>`).join("")+(i.stages.length<8?`<button type="button" class="btn ghost2 bdadd" id="bdaddst">＋ ${n("bd.addStage")}</button>`:"");let U=p("#bdst");U.querySelectorAll("[data-st]").forEach(b=>b.addEventListener("click",M=>{M.target.closest("button,select,textarea")||+b.dataset.st===i.active||(i.active=+b.dataset.st,h(),k())})),U.querySelectorAll("[data-until]").forEach(b=>b.onchange=()=>(i.stages[+b.dataset.until].until=+b.value,k())),U.querySelectorAll("[data-note]").forEach(b=>b.oninput=()=>i.stages[+b.dataset.note].note=b.value),U.querySelectorAll("[data-delst]").forEach(b=>b.onclick=()=>{let M=i.stages[+b.dataset.delst];(M.items.length||M.note)&&!confirm(n("bd.delStageConfirm"))||(i.stages.splice(+b.dataset.delst,1),h(),k())}),U.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{let[M,P]=b.dataset.lv.split(":").map(Number),V=i.stages[M].items[P],B=i.cat.item(V.c).max;V.lv=V.lv>=B?1:V.lv+1,h(),k()}),U.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>{let[M,P]=b.dataset.rm.split(":").map(Number);i.stages[M].items.splice(P,1),h(),k()});let A=p("#bdaddst");A&&(A.onclick=()=>{let b=i.stages.map(P=>P.until),M=ni.find(P=>P&&!b.includes(P)&&P>Math.max(0,...b))??0;i.stages.push({until:M,note:"",items:[]}),i.active=i.stages.length-1,h(),k()})},k=()=>{let U=i.stages[i.active],A=[["tower","bd.towers"],["aura","bd.auras"],["base","bd.base"]];p("#bdpalh").textContent=n("bd.addTo",{stage:Ft(U.until)}),p("#bdpal").innerHTML=A.map(([b,M])=>{let P=[...i.cat.items.values()].filter(V=>V.group===b);return P.length?`<h3 class="bdpalg">${n(M)}</h3><div class="bdpick">${P.map(V=>{let B=U.items.find(W=>W.c===V.c);return`<button type="button" class="bdpk${B?" on":""}" draggable="true" data-add="${d(V.c)}" title="${d(V.tip)}">${V.ico(Ya)}${B?`<b class="bdn">${V.max>1?B.lv:"✓"}</b>`:""}<span>${d(V.name)}</span></button>`}).join("")}</div>`:""}).join(""),p("#bdpal").querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{let M=i.cat.item(b.dataset.add),P=U.items.find(V=>V.c===M.c);if(P)P.lv=Math.min(M.max,P.lv+1);else{if(U.items.length>=24)return c(n("bd.err.full"));U.items.push({c:M.c,lv:y(U,M.c)})}c(),h(),k()})},y=(U,A)=>{let b=Math.max(0,...i.stages.filter(M=>M!==U&&(M.until||1e3)<(U.until||1e3)).flatMap(M=>M.items.filter(P=>P.c===A).map(P=>P.lv)));return Math.min(i.cat.item(A).max,b+1)},w=p("#bde"),f=()=>w.querySelectorAll(".dragging,.over").forEach(U=>U.classList.remove("dragging","over")),v=null;w.addEventListener("dragstart",U=>{let A=U.target.closest&&U.target.closest("[data-it],[data-add]");A&&(v=A.dataset.it?{c:A.dataset.c,si:+A.dataset.it.split(":")[0]}:{c:A.dataset.add,si:-1},U.dataTransfer.effectAllowed="move",U.dataTransfer.setData("text/plain",v.c),A.classList.add("dragging"))});let R=U=>v&&(U.target.closest("[data-st]")||v.si>=0&&U.target.closest(".bdpal"));w.addEventListener("dragover",U=>{let A=R(U);A&&(U.preventDefault(),U.dataTransfer.dropEffect="move",w.querySelectorAll(".over").forEach(b=>b!==A&&b.classList.remove("over")),A.classList.add("over"))}),w.addEventListener("drop",U=>{let A=R(U),b=v;if(!A)return;U.preventDefault(),v=null,f();let M=b.si>=0?i.stages[b.si]:null;if(!A.dataset.st)return M.items=M.items.filter(T=>T.c!==b.c),c(),h(),k();let P=+A.dataset.st,V=i.stages[P],B=U.target.closest("[data-it]"),W=B&&B.getBoundingClientRect();if(M!==V&&V.items.length>=24&&!V.items.some(T=>T.c===b.c))return c(n("bd.err.full"));let oe=M&&M.items.find(T=>T.c===b.c),G=V.items.find(T=>T.c===b.c);M&&(M.items=M.items.filter(T=>T.c!==b.c)),V.items=V.items.filter(T=>T.c!==b.c);let S={c:b.c,lv:Math.max(oe?oe.lv:0,G?G.lv:0)||y(V,b.c)},H=B&&B.dataset.c!==b.c?V.items.findIndex(T=>T.c===B.dataset.c):-1;H<0?V.items.push(S):V.items.splice(H+(U.clientY>W.top+W.height/2?1:0),0,S),i.active=P,c(),h(),k()}),w.addEventListener("dragend",()=>(v=null,f()));let $=()=>i.bonuses.length+i.stages.reduce((U,A)=>U+A.items.length,0),L=async(U,A)=>{if(U!==i.race&&$()&&!confirm(n("bd.raceConfirm")))return p("#bdrace").value=i.race,p("#bdver").value=i.ver;let b;try{b=await Ra(U,A)}catch{return p("#bdrace").value=i.race,p("#bdver").value=i.ver,c(n("tl.err.other"))}U!==i.race?(i.bonuses=[],i.stages.forEach(M=>M.items=[])):(i.bonuses=i.bonuses.filter(M=>b.bonuses.some(P=>P.c===M)),i.stages.forEach(M=>M.items=M.items.filter(P=>b.items.has(P.c)))),Object.assign(i,{race:U,ver:A,cat:b}),p("#bdtitle").placeholder=u(),m(),h(),k()};p("#bdrace").onchange=U=>L(U.target.value,i.ver),p("#bdver").onchange=U=>L(i.race,U.target.value),p("#bdnote").oninput=U=>i.note=U.target.value,p("#bdsave").onclick=async U=>{let A=[...i.stages].sort((b,M)=>(b.until||1e3)-(M.until||1e3)).map(b=>({until:b.until,note:b.note.trim(),items:b.items}));if(!i.bonuses.length&&!A.some(b=>b.items.length||b.note))return c(n("bd.err.empty_build"));U.target.disabled=!0,c();try{let b=await Ja("save",{...i.id?{id:i.id}:{},race:i.race,version:i.ver,title:p("#bdtitle").value.trim()||u(),bonuses:i.bonuses,note:i.note.trim(),stages:A});Ge.race=i.race,ve("/builds/"+b.build.id)}catch(b){U.target.disabled=!1,c(ai(b.message))}},m(),h(),k()}function h0(e){if(!se.fan||["home","me","player"].includes(e))return;let a=E.querySelector("main.page");if(!a||a.querySelector(".race-presence"))return;let t=["ladder","matches","match","tiers","forum"].includes(e)?"undead":["lab","race","races","stats","labstats","builds"].includes(e)?"naga":"tauren",s={undead:C==="ru"?"Власть над полем боя":"Command the battlefield",naga:C==="ru"?"Сила древних глубин":"Power of the ancient depths",tauren:C==="ru"?"Наследие великих воинов":"Legacy of great warriors"},r=document.createElement("section");if(r.className="race-presence race-illustration race-illustration-"+t,r.setAttribute("aria-label","Survival Chaos"),r.innerHTML='<img class="race-character-cutout" src="/assets/chaos/'+t+'-cutout-v1.png" alt="" decoding="async"><div class="race-presence-copy"><span>SURVIVAL CHAOS REBORN</span><strong>'+s[t]+"</strong><small>"+(C==="ru"?"Нежить · Наги · Таурены":"Undead · Naga · Tauren")+"</small></div>",e==="ladder"){let o=a.querySelector(".shead");o?(o.classList.add("race-character-anchor"),o.append(r)):(a.classList.add("race-character-anchor"),a.append(r))}else{let o=a.querySelector(".career-showcase")||a.querySelector(".panel:not(.tablewrap)")||a.querySelector(".panel")||a;o.classList.add("race-character-anchor"),(o===a||o.getBoundingClientRect().top<300)&&o.classList.add("race-character-side"),o===a?o.prepend(r):o.append(r)}}let Sa={state:"open",data:null},wc=["next","backlog","wontfix"],si='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M5 20h14M4 8h16M4 8l-2.5 6h5zM20 8l-2.5 6h5z"/></svg>',Qs=e=>n("bal.err."+e)!=="bal.err."+e?n("bal.err."+e):n("tl.err.other"),Nt=()=>ae.user&&ae.user.balance||null;async function _n(e,a){let t=await pe("/balancevotes/"+e,a?{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(a)}:{headers:{Accept:"application/json"},cache:"no-store"}),s=null;try{s=await t.json()}catch{}if(!t.ok||!s){let r=new Error(s&&s.error||"other");throw r.status=t.status,r}return s}let Ac=e=>String(e||"").toLowerCase().replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),$c=e=>String(e||"").replace(/<br\s*\/?>/gi,`
`).replace(/<[^>]*>/g,"").split(`
`).map(a=>a.replace(/\s+/g," ").trim()).join(`
`).replace(/\n{3,}/g,`

`).trim(),ri=(e,a)=>t=>({kind:a,c:t.id,name:ie(t),slug:Ac(ie(t)),desc:t.description||"",now:($c(t.description)+(Array.isArray(t.cost)&&t.cost.some(s=>s)?`
`+n("bal.cost")+": "+t.cost.filter(s=>s!=null).join(" / "):"")).trim(),ico:s=>We(e,t.id,s,ie(t))}),oi=e=>e.map(a=>!a.slug||e.filter(t=>t.slug===a.slug).length>1?{...a,slug:a.c}:a);async function Mc(e){let a=await Ta(e),t=a.data,s=r=>ri(a,r);return oi([...(t.bonuses||[]).map(s("bonus")),...(t.towerUpgrades||[]).map(s("upgrade")),...(t.heroes||[]).map((r,o)=>({...s("hero")(r),...o===3?{group:"super"}:{}})),...[t.t1spell,t.t2spell].filter(r=>r&&r.id).map(s("skill"))])}let Xs={shrines:"shrine",ultimates:"ultimate"};async function Uc(e){let a=await qe(e==="shrine"?"misc":"ultimates");return oi(((e==="shrine"?a.data.shrines:a.data.pickers)||[]).map(ri(a,e)))}let zn=e=>e.race||e.kind,er=e=>Xs[e+"s"]?Uc(e):Mc(e),nr=e=>e?`<span class="bdn">${e}</span>`:"",ar=(e,a)=>e.filter(t=>t.open&&a(t)).length;function Lc(e){let a=Math.max(0,Math.ceil((e.closes-Date.now())/36e5));return a>=48?n("bal.daysLeft",{n:Math.ceil(a/24)}):n("bal.hoursLeft",{n:Math.max(1,a)})}function Hc(e,a){let t=Nt()==="developer",s=e.kind==="race"?`${q(e.race,32)}<b>${d(x(e.race))}</b>`:`${a?a.ico(32):e.race?q(e.race,32):""}<b>${d(a?a.name:e.code)}</b><span class="muted small">${e.race?d(x(e.race))+" · ":""}${n("bal.kind."+(a&&a.group||e.kind))}</span>`,r=e.open?`<span class="blstate open">${n("bal.voting")} · ${Lc(e)}</span>`:`<span class="blstate ${e.result}">${n("bal.result."+e.result)}</span>`,o=e.verdict?`<div class="blverdict v-${e.verdict.mark}"><b>${n("bal.verdict."+e.verdict.mark)}</b>${e.verdict.note?`<span>${d(e.verdict.note)}</span>`:""}<span class="muted small">${Y(e.verdict.by)}</span></div>`:"",i=e.ballots.length?`<ul class="blballots">${e.ballots.map(u=>`<li class="bl-${u.vote}"><span class="blv">${u.vote==="for"?"▲":"▼"}</span>${Y(u.by)}${u.comment?`<p>${d(u.comment)}</p>`:""}</li>`).join("")}</ul>`:"",l=e.canVote?`<div class="blvote"><button type="button" class="btn ${e.myVote==="for"?"primary":"ghost2"}" data-v="for">▲ ${n("bal.for")}</button>
      <button type="button" class="btn ${e.myVote==="against"?"primary blagainst":"ghost2"}" data-v="against">▼ ${n("bal.against")}</button>
      ${e.myVote?`<button type="button" class="btn ghost2" data-v="">${n("bal.withdraw")}</button>`:""}
      <div class="blwhy" hidden><textarea class="bdsn" rows="2" maxlength="1000" placeholder="${d(n("bal.whyPh"))}"></textarea><button type="button" class="btn primary" data-v="against!">${n("bal.sendAgainst")}</button></div></div>`:"",c=t?`<details class="bldev"><summary>${n("bal.mark")}</summary><div class="bldevf"><select class="bdsn" aria-label="${d(n("bal.mark"))}"><option value="">${n("bal.noMark")}</option>${wc.map(u=>`<option value="${u}"${e.verdict&&e.verdict.mark===u?" selected":""}>${n("bal.verdict."+u)}</option>`).join("")}</select>
      <input class="bdsn" maxlength="500" placeholder="${d(n("bal.markNote"))}" value="${d(e.verdict?e.verdict.note:"")}"><button type="button" class="btn primary" data-mark>${n("bal.save")}</button></div></details>`:"";return`<article class="panel blcard${e.open?"":" "+e.result}" id="p${e.id}" data-id="${e.id}">
    <div class="blhead"><span class="blsubj">${s}</span>${r}</div>
    <p class="blmeta muted small">${Y(e.by)} · ${Fe(e.at)}</p>
    ${e.before?`<div class="blcmp"><div class="blbefore"><span class="blcmph">${n("bal.before")}</span><p>${d(e.before)}</p></div><span class="blarrow" aria-hidden="true">→</span><div class="blafter"><span class="blcmph">${n("bal.after")}</span><p>${d(e.text)}</p></div></div>`:`<p class="bltext">${d(e.text)}</p>`}
    ${e.reason?`<p class="blreason"><span class="blcmph">${n("bal.reason")}</span>${d(e.reason)}</p>`:""}
    <div class="bltally"><span class="blfor">▲ ${e.votes.for}</span><span class="blag">▼ ${e.votes.against}</span></div>
    ${i}${o}${l}${c}
    <div class="blfoot"><span class="mgerr" role="alert"></span>${e.canDelete?`<button type="button" class="btn ghost2 tldel" data-del>${n("tl.delete")}</button>`:""}</div></article>`}let Pc=[["bonus","bd.bonuses"],["upgrade","bd.towers"],["hero","kb.h.heroes"],["super","bal.kind.superH"],["skill","bal.skills"],["shrine",""],["ultimate",""]];async function ii(e,a){E.innerHTML=`<div class="wrap"><main class="page tlpage blpage"><div id="blbox">${_()}</div></main></div>`;let t=re(),s=()=>X.current==="balance"&&re()===t,r=p("#blbox");if(!de())return r.innerHTML=`<div class="panel empty tlsign"><p>${n("bal.signIn")}</p>${vn(!0)}</div>`;if(!Nt())return r.innerHTML=`<div class="panel empty">${n("bal.noAccess")}</div>`;let o=yn(),i=Xs[String(e).toLowerCase()]||"",l=!i&&o.includes(zt(e))?zt(e):"",c=l||i,u=[],g=[];try{[u,g]=await Promise.all([c?er(c).catch(()=>[]):[],_n("list?state=all").then(b=>b.proposals)])}catch(b){return s()&&(r.innerHTML=b.status===403?`<div class="panel empty">${n("bal.noAccess")}</div>`:te())}if(!s())return;let m=u.find(b=>b.c===a||b.slug===a.toLowerCase())||null,h=Nt()==="developer",k=new Map,y=b=>b.kind!=="race"?(k.get(zn(b))||new Map).get(b.code):null;if(c&&k.set(c,new Map(u.map(b=>[b.c,b]))),await Promise.all([...new Set(g.filter(b=>b.kind!=="race"&&!k.has(zn(b))).map(zn))].map(b=>er(b).then(M=>k.set(b,new Map(M.map(P=>[P.c,P])))).catch(()=>{}))),!s())return;let w=m?{kind:m.kind,...l?{race:l}:{},code:m.c}:l?{kind:"race",race:l,code:l}:null,f=g.filter(b=>(!c||zn(b)===c&&(!m||b.code===m.c)&&(l||b.kind===i))&&(Sa.state==="all"||Sa.state==="open"===b.open)),v="/balance",R=l?v+"/"+Jn(l):i?v+"/"+i+"s":v,$=l?`${q(l,24)} <a href="${R}">${d(x(l))}</a>`:`<a href="${R}">${n("bal.shared."+i)}</a>`,L=m||l;r.innerHTML=`<header class="panel thead"><span class="thead-i tlhico">${si}</span><div><h1>${n("bal.title")}</h1><p>${n("bal.sub")}</p></div>
      ${h?`<div class="tlacts"><a class="btn ghost2" href="/balance/comments">${n("bal.comments")}</a><button type="button" class="btn ghost2" id="blhelp">${n("bal.helpers")}</button></div>`:""}</header>
    <div id="blhelpers" hidden></div>
    <nav class="labstrip blraces" aria-label="${d(n("bd.race"))}">${o.map(b=>`<a href="${v}/${Jn(b)}"${b===l?' aria-current="page"':""} title="${d(x(b))}">${q(b,50)}${nr(ar(g,M=>M.race===b))}</a>`).join("")}
      ${Object.entries(Xs).map(([b,M])=>`<a class="blshared" href="${v}/${b}"${M===i?' aria-current="page"':""}><span>${n("bal.shared."+M)}</span>${nr(ar(g,P=>P.kind===M))}</a>`).join("")}</nav>
    ${c?`<section class="panel bdsec"><h2>${$}${m?` › ${d(m.name)}`:""}</h2>
      ${Pc.map(([b,M])=>u.some(P=>(P.group||P.kind)===b)?`${M?`<h3 class="bdpalg">${n(M)}</h3>`:""}<div class="bdpick">${u.filter(P=>(P.group||P.kind)===b).map(P=>`<a class="bdpk${P===m?" on":""}" href="${R}/${P.slug}" title="${d(ft(P.desc).slice(0,400))}">${P.ico(32)}<span>${d(P.name)}</span>${nr(ar(g,V=>zn(V)===c&&V.code===P.c))}</a>`).join("")}</div>`:"").join("")}
      ${m&&m.desc?`<details class="bldesc"><summary>${n("bal.desc")}</summary><p>${an(m.desc)}</p></details>`:""}
      ${L?`<div class="blform"><h3 class="bdpalg">${n(m?"bal.proposeFor."+(m.group||m.kind):"bal.proposeFor.race",{name:m?m.name:x(l)})}</h3>
        <div class="blcmp blcmpf"><label class="blbefore"><span class="blcmph">${n("bal.before")}</span><textarea id="blbefore" class="bdsn" rows="5" maxlength="2000" placeholder="${d(n("bal.beforePh"))}">${d(m?m.now:"")}</textarea></label>
          <span class="blarrow" aria-hidden="true">→</span>
          <label class="blafter"><span class="blcmph">${n("bal.after")}</span><textarea id="bltext" class="bdsn" rows="5" maxlength="2000" placeholder="${d(n("bal.textPh"))}"></textarea></label></div>
        <label class="blreasonf"><span class="blcmph">${n("bal.reason")}</span><textarea id="blreason" class="bdsn" rows="2" maxlength="2000" placeholder="${d(n("bal.reasonPh"))}"></textarea></label>
        <div class="blformb"><span class="muted small">${n("bal.week")}</span><span class="mgerr" role="alert" id="blerr"></span><button type="button" class="btn primary" id="blsend">${n("bal.propose")}</button></div></div>`:`<p class="muted">${n("bal.pickShared")}</p>`}</section>`:`<p class="muted blpick">${n("bal.pick")}</p>`}
    <div class="tfilter bltabs" role="tablist">${["open","all","closed"].map(b=>`<button type="button" role="tab" class="btn ${Sa.state===b?"primary":"ghost2"}" data-st="${b}" aria-selected="${Sa.state===b}">${n("bal.state."+b)}</button>`).join("")}</div>
    <div class="blcards">${f.map(b=>Hc(b,y(b))).join("")||`<div class="panel empty">${n("bal.none")}</div>`}</div>`;let U=c?R+(m?"/"+m.slug:""):v;re()!==U&&history.replaceState(history.state,"",U+location.search);let A=()=>{let b=window.scrollY;return ii(e,a).then(()=>window.scrollTo(0,b))};r.querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>(Sa.state=b.dataset.st,A())),p("#blsend")&&(p("#blsend").onclick=async b=>{let M=p("#bltext").value.trim();if(!M)return p("#blerr").textContent=n("bal.err.bad_text");b.target.disabled=!0;try{await _n("propose",{...w,before:p("#blbefore").value.trim(),text:M,reason:p("#blreason").value.trim()}),Sa.state="open",A()}catch(P){b.target.disabled=!1,p("#blerr").textContent=Qs(P.message)}}),r.querySelectorAll(".blcard").forEach(b=>{let M=+b.dataset.id,P=b.querySelector(".mgerr"),V=async(oe,G)=>{try{await _n(oe,{id:M,...G}),A()}catch(S){P.textContent=Qs(S.message)}};b.querySelectorAll("[data-v]").forEach(oe=>oe.onclick=()=>{let G=oe.dataset.v,S=b.querySelector(".blwhy");if(G==="against")return S.hidden=!S.hidden,S.hidden||S.querySelector("textarea").focus();if(G==="against!"){let H=S.querySelector("textarea").value.trim();return H?V("vote",{vote:"against",comment:H}):P.textContent=n("bal.err.reason_required")}V("vote",{vote:G||null})});let B=b.querySelector("[data-mark]");B&&(B.onclick=()=>V("verdict",{verdict:b.querySelector(".bldev select").value||null,note:b.querySelector(".bldev input").value.trim()}));let W=b.querySelector("[data-del]");W&&(W.onclick=()=>confirm(n("bal.delConfirm"))&&V("delete",{}))}),p("#blhelp")&&(p("#blhelp").onclick=()=>li(p("#blhelpers")))}async function li(e){if(!(e.hidden=!e.hidden)){e.innerHTML=`<section class="panel bdsec">${_()}</section>`;let a;try{a=await _n("helpers")}catch{return e.innerHTML=`<section class="panel bdsec">${te()}</section>`}let t=(en[ae.user.role]||0)>=2;e.innerHTML=`<section class="panel bdsec blhelpers"><h2>${n("bal.helpers")}</h2><p class="muted small">${n("bal.helpersHint")}</p>
      <ul>${a.helpers.map(c=>`<li>${c.pending?d(c.bt):Y(c.bt)}<span class="pill">${n("bal.role."+c.role)}</span><span class="muted small">${c.pending?n("bal.pending"):d(c.id)}</span>
        ${c.role==="helper"||t?`<button type="button" class="btn ghost2" data-rm="${d(c.bt)}">${n("bal.remove")}</button>`:""}</li>`).join("")||`<li class="muted">${n("bal.noHelpers")}</li>`}</ul>
      <div class="blformb"><input class="bdsn" id="blwho" maxlength="64" placeholder="${d(n("bal.whoPh"))}">
        ${t?`<select class="bdsn" id="blrole"><option value="helper">${n("bal.role.helper")}</option><option value="developer">${n("bal.role.developer")}</option></select>`:""}
        <button type="button" class="btn primary" id="bladd">${n("bal.add")}</button><span class="mgerr" role="alert" id="blherr"></span></div>
      <div class="blsugg" id="blsugg"></div></section>`;let s=()=>p("#blrole")?p("#blrole").value:"helper",r=p("#blsugg"),o=(c,u)=>r.innerHTML=c.length?`${u?`<p class="muted small">${u}</p>`:""}<div class="blsuggl">${c.map(g=>`<button type="button" class="btn ghost2" data-pick="${d(g.bt)}">${d(g.bt)} <span class="muted small">${d(g.id)}${g.role?" · "+n("bal.role."+g.role):""}</span></button>`).join("")}</div>`:"",i=async(c,u,g)=>{p("#blherr").textContent="";try{let m=await _n("helper",{battletag:c,role:u,...g?{force:!0}:{}});if(m.similar)return o(m.similar,n("bal.similar",{who:c})),r.insertAdjacentHTML("beforeend",`<button type="button" class="btn ghost2" id="blforce">${n("bal.inviteAnyway",{who:d(c)})}</button>`),p("#blforce").onclick=()=>i(c,u,!0);e.hidden=!0,li(e)}catch(m){p("#blherr").textContent=Qs(m.message)}};r.addEventListener("click",c=>{let u=c.target.closest("[data-pick]");u&&i(u.dataset.pick,s())});let l=0;p("#blwho").oninput=c=>{clearTimeout(l);let u=c.target.value.trim();l=setTimeout(()=>u.length<2?o([]):_n("users?q="+encodeURIComponent(u)).then(g=>p("#blwho").value.trim()===u&&o(g.users,n("bal.found"))).catch(()=>{}),250)},p("#bladd").onclick=()=>{let c=p("#blwho").value.trim();c&&i(c,s())},e.querySelectorAll("[data-rm]").forEach(c=>c.onclick=()=>i(c.dataset.rm,null))}}fe.balance=(e,a)=>e==="comments"?Bc():ii(e||"",a||"");async function Bc(){E.innerHTML=`<div class="wrap"><main class="page tlpage blpage"><a href="/balance" class="back">‹ ${n("bal.title")}</a><div id="blbox">${_()}</div></main></div>`;let e=re(),a=()=>X.current==="balance"&&re()===e,t=p("#blbox");if(!de())return t.innerHTML=`<div class="panel empty tlsign"><p>${n("bal.signIn")}</p>${vn(!0)}</div>`;if(Nt()!=="developer")return t.innerHTML=`<div class="panel empty">${n("bal.devOnly")}</div>`;t.innerHTML=`<header class="panel thead"><span class="thead-i tlhico">${si}</span><div><h1>${n("bal.comments")}</h1><p>${n("bal.commentsSub")}</p></div></header>
    <div class="blcards" id="blclist"></div><div class="tlmore" id="blcmore"></div>`;let s=new Map,r=p("#blclist"),o=1,i=async()=>{let l=await _n("comments?page="+o);if(await Promise.all([...new Set(l.comments.filter(u=>u.proposal.kind!=="race").map(u=>zn(u.proposal)))].filter(u=>!s.has(u)).map(u=>er(u).then(g=>s.set(u,new Map(g.map(m=>[m.c,m])))).catch(()=>s.set(u,new Map)))),!a())return;let c=l.comments.map(u=>{let g=u.proposal,m=g.kind==="race"?null:(s.get(zn(g))||new Map).get(g.code),h=g.race?"/balance/"+Jn(g.race)+(m?"/"+m.slug:g.kind==="race"?"":"/"+g.code):"/balance/"+g.kind+"s/"+(m?m.slug:g.code),k=g.kind==="race"?`${q(g.race,28)}<b>${d(x(g.race))}</b>`:`${m?m.ico(28):g.race?q(g.race,28):""}<b>${d(m?m.name:g.code)}</b><span class="muted small">${g.race?d(x(g.race))+" · ":""}${n("bal.kind."+(m&&m.group||g.kind))}</span>`,y=g.open?`<span class="blstate open">${n("bal.voting")}</span>`:`<span class="blstate ${g.result}">${n("bal.result."+g.result)}</span>`;return`<article class="panel blcard blcomment${g.open?"":" "+g.result}">
        <div class="blhead"><a class="blsubj" href="${h}">${k}</a>${y}</div>
        <p class="blquote muted small">${Y(g.by)}: ${d(g.text.length>240?g.text.slice(0,240)+"…":g.text)}</p>
        <ul class="blballots"><li class="bl-${u.vote}"><span class="blv">${u.vote==="for"?"▲":"▼"}</span>${Y(u.by)}<span class="muted small">${Fe(u.at)}</span><p>${d(u.comment)}</p></li></ul>
        ${g.verdict?`<div class="blverdict v-${g.verdict}"><b>${n("bal.verdict."+g.verdict)}</b></div>`:""}</article>`}).join("");o===1?r.innerHTML=c||`<div class="panel empty">${n("bal.noComments")}</div>`:r.insertAdjacentHTML("beforeend",c),p("#blcmore").innerHTML=l.more?`<button type="button" class="btn ghost2" id="blcmorebtn">${n("tl.more")}</button>`:"",l.more&&(p("#blcmorebtn").onclick=u=>(u.target.disabled=!0,o++,i().catch(()=>u.target.disabled=!1)))};await i().catch(()=>a()&&(r.innerHTML=te()))}let Ce={list:[],open:!1,timer:0},tr="newsSeen",di=30*864e5,Tc='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v3.2L4.5 15.5h15L18 12.2V9a6 6 0 0 0-6-6z" fill="currentColor"/><path d="M9.5 18a2.5 2.5 0 0 0 5 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',Za=()=>+F.get(tr)||0,sr=()=>!!(ae.user&&["admin","owner"].includes(ae.user.role));function Cc(){let e=Za(),a=Date.now();return Ce.list.filter(t=>t.id>e&&a-t.at<di).length}function jt(){let e=p("#newsbell");if(!e)return;let a=Cc();e.querySelector(".nbadge").textContent=a>9?"9+":a?String(a):"",e.classList.toggle("has",a>0),e.setAttribute("aria-label",a?n("news.unread",{n:a}):n("news.title")),e.title=n("news.title")}function Ec(e,a){return`<article class="nitem${a?" fresh":""}"><header><b>${d(e.title)}</b>${sr()?`<button type="button" class="cdel" data-ndel="${e.id}" title="${d(n("news.delete"))}">✕</button>`:""}</header>
    ${e.body?`<p>${d(e.body).replace(/\n/g,"<br>")}</p>`:""}<footer class="muted small">${d(Se(new Date(e.at).toISOString()))}</footer></article>`}function qt(){let e=p("#newspop");if(!e)return;let a=+e.dataset.seen||0;e.innerHTML=`<div class="nhead"><b>${n("news.title")}</b><button type="button" class="cdel" data-nclose aria-label="${d(n("news.close"))}">✕</button></div>
    ${sr()?`<form class="nform"><input name="title" maxlength="120" required placeholder="${d(n("news.newTitle"))}" aria-label="${d(n("news.newTitle"))}"><textarea name="body" maxlength="4000" rows="3" placeholder="${d(n("news.newBody"))}" aria-label="${d(n("news.newBody"))}"></textarea><div class="nfrow"><span class="cherr small" role="status"></span><button class="btn primary" type="submit">${n("news.publish")}</button></div></form>`:""}
    <div class="nlist">${Ce.list.length?Ce.list.map(s=>Ec(s,s.id>a)).join(""):`<p class="muted small nempty">${n("news.empty")}</p>`}</div>`,e.querySelector("[data-nclose]").onclick=()=>ya(!1),e.querySelectorAll("[data-ndel]").forEach(s=>s.onclick=async()=>{let r=await pe("/chat/news/delete",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:+s.dataset.ndel})}).catch(()=>null);r&&r.ok&&(Ce.list=(await r.json()).news||Ce.list,qt(),wa())});let t=e.querySelector(".nform");t&&(t.onsubmit=async s=>{s.preventDefault();let r=t.querySelector(".cherr"),o=await pe("/chat/news",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:t.title.value.trim(),body:t.body.value.trim()})}).catch(()=>null);o&&o.ok?(Ce.list=(await o.json()).news||[],F.set(tr,String(Ce.list[0]?.id||Za())),qt(),jt(),wa()):r.textContent=n("chat.err.other")})}function ya(e){let a=p("#newspop"),t=p("#newsbell");if(!(!a||!t)&&(Ce.open=e,a.hidden=!e,t.setAttribute("aria-expanded",String(e)),e)){a.dataset.seen=String(Za()),qt();let s=Ce.list[0];s&&s.id>Za()&&F.set(tr,String(s.id)),jt(),wa()}}async function ci(){try{let e=await pe("/chat/news",{headers:{Accept:"application/json"}});if(!e.ok)return;Ce.list=(await e.json()).news||[],jt(),wa(),Ce.open&&qt()}catch{}}function ui(){if(p("#newsbell"))return jt(),wa();let e=document.createElement("button"),a=document.createElement("div");e.type="button",e.id="newsbell",e.className="newsbell",e.setAttribute("aria-haspopup","dialog"),e.setAttribute("aria-controls","newspop"),e.setAttribute("aria-expanded","false"),e.innerHTML=Tc+'<span class="nbadge"></span>',a.id="newspop",a.className="newspop",a.hidden=!0,a.setAttribute("role","dialog"),a.setAttribute("aria-label",n("news.title")),document.body.append(e,a),e.onclick=()=>ya(!Ce.open),document.addEventListener("pointerdown",t=>{Ce.open&&!a.contains(t.target)&&!e.contains(t.target)&&ya(!1)},!0),document.addEventListener("keydown",t=>{Ce.open&&t.key==="Escape"&&(ya(!1),e.focus())}),ci(),clearInterval(Ce.timer),Ce.timer=setInterval(()=>document.hidden||ci(),3e5)}function wa(){let e=p("#d2news");if(!e)return;let a=Ce.list.slice(0,3),t=Za(),s=Date.now(),r=sr();if(e.hidden=!a.length&&!r,e.hidden)return void(e.innerHTML="");e.innerHTML=`<div class="sec-h"><h2>${n("news.title")}</h2><button type="button" class="linkbtn" data-nall>${n(r?"news.manage":"news.all")}</button></div>
    <div class="d2newsrow">${a.length?a.map(o=>{let i=o.id>t&&s-o.at<di,l=o.body.length>160?o.body.slice(0,157).trimEnd()+"…":o.body;return`<article class="panel d2ncard${i?" fresh":""}" data-nopen tabindex="0">${i?`<span class="d2nnew">${n("news.new")}</span>`:""}<h3>${d(o.title)}</h3>${l?`<p>${d(l).replace(/\n/g,"<br>")}</p>`:""}<time class="muted small">${d(Se(new Date(o.at).toISOString()))}</time></article>`}).join(""):`<button type="button" class="panel d2ncard d2nadd" data-nall><b>＋</b><span>${n("news.addFirst")}</span></button>`}</div>`,e.querySelectorAll("[data-nall],[data-nopen]").forEach(o=>{o.onclick=i=>(i.stopPropagation(),ya(!0)),o.onkeydown=i=>i.key==="Enter"&&ya(!0)})}function Yn(){document.documentElement.lang=C,Xi();let e=de();p("#nav").innerHTML=Dd(["home","ladder","matches","tournaments","stats","races","lab","labstats","tiers","builds","balance","discord"]),(()=>{if(!se.fan)return;let r=p("#nav"),o=[...r.querySelectorAll("a")],i=["home","ladder","tournaments","matches","lab","labstats","tiers","builds","balance","guide"].map(m=>o.find(h=>h.dataset.k===m)).filter(Boolean),l=document.createElement("details");l.className="fan-community";let c=C==="ru"?"Сообщество":"Community";l.innerHTML="<summary>"+c+' <span aria-hidden="true">⌄</span></summary><div class="fan-community-menu">'+["discord","patreon","boosty","paypal"].map(m=>o.find(h=>m==="discord"?h.href===Ht:Ia[m]&&h.href===new URL(Ia[m][1],location.origin).href)?.outerHTML||"").join("")+"</div>",i.push(l),r.replaceChildren(...i);let u=[...r.children],g=document.createElement("a");g.className="fan-nav-emblem",g.href="/",g.setAttribute("aria-label","W3Battle — главная"),g.innerHTML='<img src="/assets/chaos/survival-chaos-emblem-v2.svg" alt="Survival Chaos" width="64" height="64">',r.insertBefore(g,u[Math.floor(u.length/2)]||null)})(),Gd();let a=p("#login"),t=p("#userchip");if(a){let r=!ae.user&&(ae.available||!1);a.hidden=!r,a.textContent=n("cab.bnetShort"),a.href=Lr()}let s=p("#adminbtn");!s&&t&&(s=document.createElement("a"),s.id="adminbtn",s.className="chipbtn adminbtn",s.href="/admin",t.parentNode.insertBefore(s,t)),s&&(s.hidden=!In(),s.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/></svg><span>${n("adm.short")}</span>`,s.title=n("adm.title")),t&&(t.hidden=!ae.user,ae.user&&(t.href="/me",t.innerHTML=se.fan?`<img class="header-profile-avatar" src="/assets/chaos/survival-chaos-emblem-v2.svg" alt="" width="34" height="34"><span class="header-profile-copy"><small>${C==="ru"?"Личный профиль":"My profile"}</small><b>${d(ae.user.battletag.split("#")[0])}</b></span><span aria-hidden="true">↗</span>`:`<span class="dot-me on"></span>${Y(ae.user.battletag)}`,t.title=n("cab.myProfile"))),p("#lang").textContent=n("langBtn"),p("#lang").title=n("langTitle"),p("#lang").setAttribute("aria-label",n("langTitle")),p("#theme").innerHTML={system:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',light:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',dark:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>'}[Re],p("#theme").title=n("theme."+Re),p("#theme").setAttribute("aria-label",n("theme."+Re)),Vd(),p("#foot").innerHTML=`<span>${n("common.footer")}</span><span class="links">
    <a href="/guide">${n("nav.guide")}</a>
    <a href="${Ht}" target="_blank" rel="noopener">${n("common.ourDiscord")}</a>
    <a href="https://discord.gg/y9JuVjhJZA" target="_blank" rel="noopener">${n("common.discord")}</a>
    <a href="https://w3battle.net/exports/daily/" target="_blank" rel="noopener">${n("common.exports")}</a></span>`,pi()}function pi(){let e=X.current==="lab"&&re().startsWith("/lab/stats")?"labstats":{match:"matches",player:"player",race:"races",tournament:"tournaments"}[X.current]||X.current,a=p("#adminbtn");a&&(X.current==="admin"?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")),document.querySelectorAll("#nav a").forEach(t=>{t.dataset.k===e?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")})}function X(e={}){let a=location.pathname.replace(/^\/+/,""),[t,...s]=a.split("/").map(i=>{try{return decodeURIComponent(i)}catch{return i}}),r={"":"home",ladder:"ladder",matches:"matches",match:"match",player:"player",races:"races",race:"race",stats:"stats",guide:"guide",me:"me",forum:"forum",admin:"admin",tournaments:"tournaments",tournament:"tournament",lab:"lab",tiers:"tiers",builds:"builds",balance:"balance"}[t]||"home";X.current=r,K.onUpdate=null,pi(),document.documentElement.setAttribute("data-page",r),!e.preserveScroll&&E.animate&&!Oa()&&E.animate([{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"translateY(0)"}],{duration:350,easing:"ease-out"});let o={ladder:n("nav.ladder"),matches:n("nav.matches"),match:n("nav.matches"),player:s[0]||"",races:n("nav.races"),race:s[0]&&D.races[s[0]]?x(s[0]):n("nav.races"),stats:n("nav.stats"),guide:n("nav.guide"),me:n("nav.me"),forum:n("nav.forum"),admin:n("adm.title"),tournaments:n("nav.tournaments"),tournament:n("nav.tournaments"),lab:s[0]==="stats"?n("nav.labstats"):n("nav.lab"),tiers:n("nav.tiers"),builds:n("nav.builds"),balance:n("nav.balance")};document.title=r==="home"?"W3Battle — Survival Chaos Reborn":`${o[r]} — W3Battle`,!e.preserveScroll&&window.scrollTo(0,0),Promise.resolve(fe[r](...s)).catch(()=>{X.current===r&&(E.innerHTML='<div class="wrap"><main class="page">'+te()+"</main></div>")})}X.current="home",document.addEventListener("click",e=>{let a=e.target.closest("tr[data-go]");a&&!e.target.closest("a,button")&&ve(a.dataset.go)}),document.addEventListener("keydown",e=>{let a=e.target.closest&&e.target.closest("tr[data-go]");a&&e.key==="Enter"&&ve(a.dataset.go)}),p("#lang").onclick=()=>{C=C==="ru"?"en":"ru",F.set("lang",C),Yn(),X()},p("#theme").onclick=()=>{Re=Te[(Te.indexOf(Re)+1)%3],F.set("theme",Re),xe(),Yn()};let rr=()=>{if(!(se.on&&document.startViewTransition&&!Oa()))return X();let e=document.startViewTransition(X);e.ready.catch(()=>{}),e.finished.catch(()=>{})};function mi(){return/^#\//.test(location.hash)?(history.replaceState(null,"",location.hash.slice(1).replace(/[?#].*$/,"")+location.search),!0):!1}mi(),window.addEventListener("w3l:route",rr),window.addEventListener("popstate",rr),window.addEventListener("hashchange",()=>{mi()&&rr()}),document.addEventListener("click",e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let a=e.target.closest&&e.target.closest("a[href]");if(!a||a.target&&a.target!=="_self"||a.hasAttribute("download"))return;let t=a.getAttribute("href");lr(t)&&(e.preventDefault(),ve(t))});let or=0;new MutationObserver(()=>{or||(or=requestAnimationFrame(()=>{or=0,ml(E),Zt.hydrate(document)}))}).observe(document.body,{childList:!0,subtree:!0}),setInterval(()=>{if(Tr(),!document.hidden&&["home","matches"].includes(X.current)&&!(document.activeElement&&/INPUT|SELECT/.test(document.activeElement.tagName))){if(K.loading&&!K.done)return;K.loading=null,Me=null;try{sessionStorage.removeItem("lb")}catch{}Le().then(()=>{X.current==="home"&&fe.home()}).catch(()=>{})}},12e4),Promise.allSettled([ul(),pl(),Tr(),go()]).then(()=>{Yn(),ui(),/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||"")||X()}),setTimeout(()=>{je().catch(()=>{}),Le().catch(()=>{})},300),document.addEventListener("error",e=>{let a=e.target;a?.matches?.("img.cflag")&&(a.hidden=!0)},!0),Yn(),X(),ui()})();})();
