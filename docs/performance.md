# Keeping the site fast: rules for anything added to it

These rules come from the speed work of November 2026 (PageSpeed on the home page went from 52 / no score to
97 / 98; the layout shift visitors' browsers reported for the whole site was 0.77 and is now 0.00-0.04 in
measurements). Each rule names what broke without it. Read this before adding a block, a picture, a script or a
style to the site, and check the list at the end before a deploy.

Baseline to compare with (PageSpeed, home page, 22 November 2026, no stream live):
phone 98, computer 97; accessibility, best practices and SEO 100; CLS 0.02; phone LCP 2.3 s.

## 1. Nothing may move after it has been shown (layout shift)

This was the site's one failing Core Web Vital, and it never showed in a quick look at the page.

- **Everything that arrives later gets its place from the start.** Pictures carry `width` and `height`. A block
  filled when data comes is given its final height before that (see `.strcover.strwait`: the stream's picture
  stands in the player's own 16:9 box).
- **A page that counts over the whole history stands in full before the games come.** `/stats` and `/lab/stats` put
  their upper blocks in with the data, seconds after the page, and pushed all below them down by 80-930 px (CLS up to
  0.19, not counting the scroll bar's part told below; until December 2026). The height of such a block cannot be
  written down: it is another one at every width and in every language. So the code that draws the block filled draws
  it at once without the games (`activity()`, `labKpi()`, `labRange()`), and `toCome(like)` stands in for each number:
  a faint bar as wide as `like`, a value like the one to come. Take a likely one: a date with its time breaks in one
  line or in three, by the window, the language and the visitor's time zone. The filters stand there from the start as
  well and keep what is chosen in them, so the games fill them and do not draw them again. One with nothing to choose
  yet is `disabled`: a change of language, or a language pack that comes late, draws the page anew and puts back the
  value of every field that is on (`langSet()`), and "…" put back over the filled list left the field empty. When
  nothing comes, the places are emptied and close (`:empty` in `web/styles/integration.css`): nothing of them may
  stay, a loading sign least of all. Check the page waiting and filled at one width: every block stands at the same
  height in both.
- **A block that may get much, little or nothing has one height for all of them.** A build's numbers were put above its
  guide once the whole history had been read, and pushed the guide and the stages 300 px down (CLS 0.12 on a computer,
  0.21 on a phone; until December 2026). The block stands in the page from its first frame now (`bdStatsHtml()` in
  `web/modules/42-builds-02.js`), and since then the numbers come with the build itself (section 4). How many games it
  names differs from build to build, a new build's are still being counted, and an old version's come from an archive read
  after the page, so it always keeps the room of the most, six lines. The room is real markup, hidden once the games are
  here, and what was found stands over it (`.bdlast` in `web/styles/style-14.css`): no height is written down, and
  nothing that comes - one game, a remark, the word that there are none or that they are not counted yet - can change it.
  Words with a number in them take one line with some numbers and two with others (in German, French, Polish and
  Portuguese, on a phone and near 800 px): the widest numbers lie under them unseen (`.bdvs`). The names wait a moment
  for their flags (`countries.ask()` in `web/player-countries.js`): a flag put in later moves the rest of its line. A
  card of the list has its line of numbers from the start as well, and an empty line is as high as a full one.
- **A line of numbers still to come is as high as the widest of them.** A card of `/races` says how often its race was taken
  and how many of those games it won. The line was empty until the whole match history had been read, one line high, and with
  the numbers in it it took two where the cards are narrow: at 800 px each of the ten rows of cards grew by 18 px, and what
  stands below went down by up to 183 px (until December 2026). Now the words stand there from the first frame with faint
  bars for the two numbers, and the widest numbers there can be lie under them unseen for good (`.race .stat` in
  `web/styles/style-1.css`). A guess at the numbers alone would not do: at some width in some language `4,876` breaks where
  `951` does not. The same is done for the numbers of a build (`.bdvs`).
- **What comes later must not decide where a row breaks.** Two rows at the top of the home page were made of parts as wide
  as what was in them. The old design's four numbers took two rows, three or four on a phone, and one or two at 540-740 px,
  by the language and the numbers: one more when the numbers came (51 px), and their words moved sideways at every width. The
  line of the tree's banner, in the new design, got the names of the last three players with the answer: 37-75 px on a phone
  with names of four or five letters, and up to 121 px, at nearly every width, with names of twelve (until December 2026).
  Now each part has its place without the answer:
  - its words are the same before and after. The unit of the last number was named only with it ("average game, min") and
    took a second line of the new design's card (`homeFactsHtml()` in `web/modules/30-pages-main-00.js`);
  - a number's place is as wide as the widest there can be, which lies under it unseen: `data-widest` on the number (the
    rule is in `web/styles/integration.css`). Look which digit is the widest in the font: in the old design's Friz Quadrata
    it is the four, a tenth wider than the eight, in the others all are alike;
  - the word after a number changes with it, 21 игрушка, 22 игрушки, 25 игрушек, and which form is the widest depends on the
    font. `data-widest` then holds all of them, a line each (`uiForms()` in `web/modules/20-ui-00.js`, `white-space:
    pre-line` on the unseen text), and `uiForm()` says the one the number asks for. In the catalogue they are one row, three
    forms in every language: for one, for a few, for the rest;
  - a list of names has no widest. It gets a place of its own width and one line, and is cut when it is longer
    (`.tree-last` in `web/styles/community.css`). The place is there with nobody in it, and holds the words that no answer
    came;
  - parts that do not fit into one row stand in set columns, not as many in a row as happen to fit;
  - what comes later beside a title has its place there from the start, or under it where both do not fit. How many are on
    the site took a line of its own under the chat's title when it came, at 320-480 px in six languages of ten, and the
    chat went down by 22-32 px (`#chon` in `web/modules/21-chat-00.js`);
  - what the page knows without asking is said in the first frame: the days until the New Year, and from January on the
    words of the closed tree (`treeSeason()` in `web/modules/38-community.js`). When the year turns on an open page, the
    banner and the header of the tree's own page keep their height: the words of the closed tree are the shorter ones, and
    the greeting that comes instead of the days lies in their place from the start. In Polish and Korean it is wider than
    they are, and the banner took a row more.

  Measure with the longest names and the largest numbers, not with today's: with short names the banner grew on phones only.
- **The page says who has opened it, and all of it is right from its first frame.** The server looks the session up for
  every page anyway and writes the answer into it (`src/web-page.js`): `data-signed-out`, or `data-account` with what
  `/auth/me` would say, which is then not asked. `AUTH.user` is there before the first drawing (`checkAuth()` in
  `web/modules/20-ui-05.js`). Drawn without the account, the classic design's left column got its button, the bell and
  the staff's items after it was shown. On windows from 1200 px the whole menu went down by 36-48 px for everybody
  signed in and by up to 207 px under the staff's items, on every page. And `/me` asked a player who is signed in to
  sign in, before it showed their profile.
- **The header keeps the account's place while the account is not known yet.** When the lookup failed, the page says
  nothing and the code asks `/auth/me`: the classic design keeps the height of the button's row
  (`web/styles/integration.css`), and only the staff's items still come late. The new design shows its button at once,
  empty and as large as it will be, until the answer comes (`web/modules/46-new-account.js`). Drawn only when it had
  come, it moved the bell and the palette aside and made a phone's header 4 px taller, the whole
  page with it (CLS 0.13-0.37).
- **A profile card is drawn with the answers about the player in it**, in both designs. The player's own words and the
  flag come from a request beside the page's data. So do the role, the date of joining and a friend's buttons in the
  new design, and the boxes under one's own Discord account in the classic one. Put in after the card was shown, they
  moved what stands under them, by 15-157 px in the new design and by 66-363 px in the classic one. The height of a
  player's words cannot be kept free beforehand, so all of them are asked for together with the page's data and the
  page waits for them, 1.5 seconds after its data at most (`profileCard()` in `web/modules/31-pages-player-07.js`).
  They answer sooner than the rating does (0.2 s against 0.5 s), so as a rule the card is shown no later than before.
  When the page's own data is there first, the card waits for them. Two things can still move it: an answer slower than
  the limit, and the main font, if it comes after the card and a long text on a 320 px phone then takes a line more or
  less.
- **A row of the season's table is drawn with its marks**, in the classic design. There "Streamer" and the prize go under
  the name when they have no room beside it, and such a row is 23 px taller. The marks come with two answers of the
  page's start, `/chat/users` and `/season/prizes`, which are there before the tables as a rule; in one opening of six
  they were 0.1 s late, and the rows below went down by up to 69 px on a phone. So the tables wait for them, 0.8 seconds
  after their own data at most (`rowMarks()` in `web/modules/34-seasons-02.js`). Marks later than that still move the
  rows. Late flags move none.
- **What stands under a table still to come is not shown before it.** On a phone and a tablet the old design's ladder has
  its two seasons one under the other. Whoever had scrolled saw the second one's block, and the first table pushed it out
  of the window when it came: 0.67 on a tablet, 0.07 on a phone. Now the second is not shown until the tables are there;
  its place is kept (`data-waits` on `.scols`: `seasonView()` in `web/modules/34-seasons-03.js`, the rule in
  `web/styles/integration.css`). Side by side both are seen from the start.
- **A list of unknown length above other content has one height.** Up to 900 px wide the list of who is here stands above
  the chat. It came with the first answer, in as many rows as the names took, and pushed the chat down by 100-300 px
  (0.04-0.41 for whoever had scrolled to it), and by a row more when somebody else came. Now it has two lines from the
  first frame, for nobody and for sixty names: their number and the guests', and the names in one row that goes sideways
  (`chatHere()` in `web/modules/21-chat-02.js`, `.chside` in `web/styles/integration.css`). The words beside the chat's
  title keep their height before they come too (`&nbsp;`): the row grew by 1-4 px with them.
- **What does not depend on an answer does not wait for it.** The editor's line of one's own profile was put in after
  the player's words had come, although it is the same without them: 78-103 px at every opening of the classic page,
  for players with nothing about themselves too. The line is drawn with the card; only its form sleeps (`inert`) until
  the stored words are in it, or saving it empty would wipe them. The whole right column of the community tree's page
  waited for the tree until December 2026, and the panel under the form went down by 160 px for guests and by 560-610
  px for players (CLS up to 0.03). A guest's words, the player's form and the closed tree are now drawn from the first
  frame, and the form sleeps until the player's own ornament has come. Its field is `disabled` as well, for the reason
  told above: a language pack that comes late would put its empty value back over the stored wish. The same with the
  rule over the rating's tables: its words are the site's own but for the starting points, and it was put in with the
  tables and pushed them down by 38-154 px. It is written at once (`SEASON.START`), and changed only if the table
  names another number.
- **What takes one line or two by its length has both kept where it can take two.** The first three of a season - the new
  design's cards, the classic design's podium of a finished one - came with the tables and pushed them down by 118-320 px.
  They are drawn at once with `toCome` (`seasonLeaderCards()`, `podium()` in `web/modules/34-seasons-03.js`). That
  alone was not enough at 761-920 px and on a phone: a name of eight letters breaks there, and so does the line of the
  games, by the language and by the number (at 761 px in Russian 8 games take one line and 88 two). Both lines are kept
  there (`min-height`). So measure with real names, with one digit and with three, in more than one language.
- **What only some visitors have stands beside what all have, not under it.** The button that takes one's ornament off
  the tree came with the answer, under the main one, and the form grew by 45 px for those who have an ornament. A place
  kept free for it is a hole for the others. It stands in the main button's row, where a long label has room for two
  lines (`.tree-form-actions` in `web/styles/community.css`). The list below has one height with many rows, with few and
  with none (`.tree-recent-list`).
- **A number still to come keeps the place of the widest one.** The left column's counter of players was 48 px wide
  with its dash, then 40 with one digit or 61 with three; the classic design's was 43 px, then 39 or 51, and moved the
  design switch beside it. Both have room for three digits from their first frame (`min-width: 3.2ch` in
  `web/new-design/design.css`, `1.75em` in `web/styles/style-game-activity.css`). The classic one is set in the site's
  own font, whose digits are wider than the stand-in's, so its room is in `em`: `ch` would grow when the font comes.
- **In a table one cell filled later moves the columns of every row.** The ladder's races have three places of one size
  in each row from the first drawing (`favCell()` in `web/modules/20-ui-11.js`, `.fav` in `web/styles/style-4.css`),
  for whoever has played fewer of them too. When the answer comes, each cell is filled where it stands: nothing is drawn
  anew and nothing moves, however late it is and even if it does not come at all.
- **Never put a line above content that is already on the page.** The match history showed a note above its
  filters while the days were read and removed it afterwards; the whole page moved 62 px down and back
  (CLS 0.11-0.14). A status belongs in a line that exists anyway (`loadingNote()` in the line of the count).
- **A message must not depend on a flag that is also true while loading.** `MS.stale` is true from the page's
  start until the first reading ends, so "could not refresh" was shown on every visit. Show a failure only
  when the reading has ended (`MS.stale && !MS.refreshing`).
- **`#app { min-height: 100vh }` stays.** It keeps the footer below the window and the scroll bar present from
  the first frame. Without it a page shorter than the window gets its scroll bar when the data arrives and
  everything jumps 7 px sideways: one shift of 0.79 on a 1920x1080 screen.
- **From 1200 to 1919 px the old design needs more than that.** It is drawn smaller there (`zoom: var(--z)` in
  `web/styles/style-d2-3.css`), and lengths in `vh` shrink with it: `100vh` is 576 px of a 1366x768 window. Since
  that scale came, on 26 November 2026, the jump was back on these screens: CLS 0.8 on the ladder, the match
  history and the statistics, 0.26 on the forum. Two rules after `#app` in `web/styles/integration.css` hold it
  (0.01 on the ladder and 0.00 on the other three, the statistics with their blocks kept as above):
  - `overflow-y: scroll` on **`body`** keeps the scroll bar's place on every page. On `html`, or as `scrollbar-gutter`,
    it takes the bar out of `100vw`, which the scale is counted from, and the whole page changes its size;
  - the footer is not shown while the page waits for its data. That holds at every width and in the new design as well:
    there the footer is below the window only until the visitor scrolls, and under a list that still waited on a phone it
    was thrown out of sight when the data came (0.48 on `/matches`, 0.20 on `/stats`). So a page or a panel that waits
    must say so, with `loadingBox()` or with `aria-busy="true"` on a block that is still empty, and must stop saying so
    when the data or an error has come: a box left waiting keeps the footer away for 20 seconds. A block that shows its
    old content while it is read anew (the players' search) keeps the footer too, or it would blink with every search. A
    page just opened waits until it is drawn the second time, with the rest of what the site asks for at its start, but
    no more than three seconds. `markWaits()` in `web/modules/99-boot-00.js` finds all this out and marks the footer,
    after every change in the page and before the next frame.

  `min-height: calc(100vh / var(--z))` is shorter and was not taken: every page that fits its window would get a
  scroll of the footer's height. For any other length in `vh` in the old design keep the same shrinking in mind.
- **The main font arrives after the page is drawn, and until then a stand-in of the same width holds its place.** The
  font is `W3Battle Sans`: IBM Plex Sans at its narrow width, cut by `tools/build-fonts.mjs` and, since December 2026,
  served by the site itself. The page names it when its files are here (`data-fonts` in `web/index.html`,
  `web/modules/00-font-loading.js`). Before that the text is set in `Plex Stand-in` (`web/styles/style-d2-0.css`): the
  visitor's own Arial or Roboto, scaled to the main font's width and line height, so that lines break where they will
  break. Six pages in four languages at 19 widths: the shifts add up to 11.0 without the stand-in and to 1.4 with it.
  Name the font by `var(--f-body)` or `var(--f-data)`, never directly. Another main font needs its own scale, measured
  on real pages, and must have Cyrillic letters: Google's family IBM Plex Sans Condensed has none, and Russian text
  was left to whatever font the visitor had.
- **No block gets its width from the letters beside it.** The ladder's rewards had what the title's line left of the row
  (`auto` beside `1fr`). The two fonts give that line up to 10 px more or less, and at 1350 px in English, which is how
  Google opens the page on a computer, the rewards were 1 to 3 px short of seven cards in a row. With letters 1% narrower
  seven stood there, and six when the main font came: 0.038 in a trial, 0.037 at Google in two runs of three, nothing on
  Windows. Now the title and the rewards have a half each, as the season's two cards below them (`.lhead` in
  `web/styles/integration.css`), and even letters a quarter wider move nothing. A look with a font of another width in
  the stand-in's place shows such a block at once.
- **A text at the edge of a line has a line more or less in the main font.** The stand-ins' letters are 1-3% wider, in bold
  capitals up to 4%, so at some width in some language the last word changes its line when the font comes, and everything
  below moves by a line: the top of the home page by 17-23 px at 320 px in Serbian and Ukrainian, at 411-414 in English
  (until December 2026). What helps is not the stand-in's scale but the place of the text:
  - where it has one line or two, by the window and the language, there is room for two: the words under the streamers'
    list up to 550 px (`.strjoin` in `web/styles/integration.css`). Another size only moves the widths at which the fonts
    disagree;
  - a heading of a few words can have a size at which both fonts break it alike at the phones' widths: 20.6 px for the
    tree's banner, right in all of 190 looks; at 20.5 px two were wrong, at 21 nine (`web/styles/community.css`). Between
    the phones it only holds for most: at 480 px three languages still lose a line;
  - short words under a number are small enough to stay in one line with room to spare (`.facts` in
    `web/styles/integration.css`).

  Measured at nineteen phones' widths in ten languages with Arial and with Roboto, Android's, in the main font's place (of
  Roboto only the regular cut was at hand, so bold text on Android is not proved): the top of the home page is now the
  same in all 190 looks of the new design. In the old one 11 of 190 still change, by a line
  of a text or by a row of the buttons under the title, all at 353-402 px. The new design's chat title has two lines in the
  stand-in and one in the main font at 360 px in Polish and at 430 in French. That came with the place for the count beside
  it: such a place moves the widths where the fonts disagree, and is still worth it, because the count came late on every
  visit and the font does so on the first only.
- **All files of the main font are waited for and named at once.** Each weight is a file of its own, and a Cyrillic
  line needs two of them: the letters come in one, the spaces, digits and signs in the other (a Polish line two as
  well, for ą and ł). With only one here the ladder's first line in Russian was too long for a 390 px phone and broke
  in two for a moment (CLS 0.036). And the page is laid out anew for every file that comes: 240-330 ms of the
  processor for the five or six files of the home page one after another, 100-110 ms for all of them at once. After
  three seconds the page takes what has come.
- **Every weight on a page is a file more: 19 KB for Latin letters and 14 for Cyrillic, 14 and 10 on a phone.** Text
  uses 400, 600 and 700; 500 is the classic design's menu, its table heads and the statistics of both designs. A
  weight used for a moment is loaded all the same: the new design's menu was laid out in the classic one's 500 before
  its own code came, and 20-34 KB were loaded for nothing (`html.d2.new-design .nav a`). A new weight that every page
  has goes into the list in `00-font-loading.js` as well, or its file comes by itself after the others. Phones have
  files of their own, without the hints by which Windows fits letters to its pixels: Google too sent phones lighter
  ones. The two sets stand under conditions that exclude each other (`pointer: coarse`), because `document.fonts.load`
  asks for every file that fits a letter. Files by weight are lighter for the processor than the one file for all
  weights that Google sent until December 2026, 74 KB for any page and 65 on a phone: a browser prepares that one anew
  for every size and weight. On a computer the home page takes 40-50 ms less of layout with them (119 pairs of loads in
  turn, the processor counted 2.2 times slower), and its blocking time has not grown; on a phone neither differs. Such
  builds have to be compared inside pairs of loads and over many of them: by the first 19 pairs the blocking time was
  shorter by 124 ms, by all 69 in that language by 43.
- **The main font is asked for when the page has been drawn for the first time** (`mainFont()`, called in
  `web/modules/99-boot-00.js`). Preloaded with the page, its three Latin files took the line from the first frame: on
  a phone at 1.6 Mbit/s that frame came 0.28 s later, and so did the largest picture. Asked for when the code starts,
  the files share the line with the answers that the first drawing waits for: `/chat/users` took 435 ms there in place
  of 351. A visitor who has been here holds the files: for them the font is asked for at once (`w3battle:main-font` in
  the browser's storage), and it is there before the first drawing.
- **An `<input>` without a width of its own changes it with the font.** The browser counts it from the font's measures:
  a field for MMR on the statistics was 80 px wide in the stand-in and 63 px in the main font, and its row broke in
  three lines, then in two. Write the width down (`.smmr input`).
- **A width counted in letters changes with the font as well.** `1ch` is as wide as a nought: 0.54em in the main font and
  0.506em in its stand-in. The guide, `70ch` wide, stood 7% narrower until the font came; then most of its paragraphs were
  broken into lines anew, and whoever had scrolled down saw the text go up by 54-70 px (CLS 0.09-0.15 on a computer, until
  December 2026; 0.0003 now). A text of more than a line or two gets its width in `em` (`.prose` in
  `web/styles/style-1.css`).
- **The headings' Cyrillic letters are asked for before the code draws the page.** The old design sets its headings in
  Friz Quadrata, with the Cyrillic in a file of its own, and a browser asks for a font only when some text needs it. The
  site's name in the header asks for the Latin file; the Cyrillic one was asked for by the first heading the code drew,
  and on a slow phone it came half a second to a second after it. Until then the heading stood in the visitor's own
  font, and where that gave it another number of lines the page jumped: the community tree's in Ukrainian by 109 px at
  1024 px (CLS 0.45), in Serbian at 320 px and in Russian at 440 px by a line (0.024). On 19 pages in the three
  languages, at 13 widths, with the own fonts of iPhones, Android and Windows, something was of another height in 106
  cases of 2223. `web/new-design/bootstrap.js` asks for the file in the first frame: asked for before that frame, it
  held the frame back by 0.1 s. The price on a slow phone is 0.1-0.3 s (five pages, opened with this request and without
  it in turns): the file's 22 KB go before the code, and the page's own content comes that much later, at once in its
  last look. A second visit has the file from the start and never jumped. The main font can wait for the first drawing
  because a stand-in holds its lines; the headings have none, and with a late file the page moves.
- **Do not redraw a whole panel on `pointerdown` or `touchstart`.** The press's own `click` is lost with the
  element it was aimed at. Replace only the part that changes (`streamsPanel(box, "stage")`).
- **A box that scrolls must not hold what its scroll bar makes lower.** On a computer the streamers' panel scrolled as
  a whole. With a stream on, 5-9 px of it did not fit; the bar took 15 px of the width, the stream's 16:9 picture became
  11 px lower for it, everything fitted, and the bar went. On windows from 1200 to 1920 px it came or went at each
  layout of the panel, so also when the main font arrived, and the list jumped by 8 px. Now only the list and the line
  under it scroll (`.strmore` in `web/styles/integration.css`), and six streamers with a stream on fit without a bar.
- **The streamers' panel stands in its whole height from the first frame, and what is learned later is fitted into it.** The
  home page was drawn with a loading sign in the panel and then asked who the streamers were. With the answer the panel grew
  from 79-109 px to 173-726, and the chat, the tables and the news under it went down: by 128-175 px on a phone, by up to
  315 px on a tablet (CLS up to 0.07 at every opening; until December 2026). Two things decide how high it is, the number of
  the streamers and whether a stream is on, and the page cannot guess either. So the server writes them into the page, as it
  last learned them (`data-streams`: `streamsSaid()` in `src/web-page.js`, `strPanel()` in `web/modules/40-streams-02.js`).
  That is two rows of the database, read once in half a minute for all the visitors of a data centre, never a question to
  Twitch, and the page waits 150 ms for it at most. What was learned more than ten minutes ago is not said, only its places
  are kept.
  - *An answer that comes by itself never changes the height.* The stage has one of two boxes, the player's 16:9 or the low one
    of a card (`strHigh()`), and keeps it: a stream that has begun is told of in the low card, with the button that plays
    it, one that has ended in the high box, and a list of another length scrolls in the box of the last one. The visitor's
    press gives the stage the box it needs. Beside the title, in windows of 1001-1950 px of the old design, the player's box is
    there always: it is only 40 px higher than the card, and the list stays where it is whoever is chosen.
  - *The low card has one height for all it may come to say*: the other words lie under the ones shown, unseen (`.strsay`).
  - *A page that was told nothing* (opened by a click on another page of the site, or the database was late) keeps the room of
    the low card and of six rows (`STR_ROWS`). With many more streamers than that, or far fewer, change the number.

Check a change at 412, 800, 1366 and 1920 px wide, by opening the page directly (not only by a click in the
menu), and once with the network slowed. Shifts within half a second of a click are not counted by browsers,
so a fast connection hides what a slow one shows.

## 2. Nothing from another site at page open

- A Twitch player put in as the home page opened cost 2 MB, two seconds of the processor, five cookies of
  another site and an error in the console: phone score 46, best practices 54. Players, embeds and widgets
  are shown as a picture with a button and loaded on the visitor's first action (`strWake` in
  `web/modules/40-streams-02.js`).
- A script or frame from another host needs an entry in the content policy of `src/web-page.js`. Add one only
  when the owner asks for it (the only one: Cloudflare Web Analytics).
- Fonts are the site's own too. Google Fonts sent Yandex Browser whole files, 432 KB on the home page where Chrome got
  74, and the page's text depended on two more addresses that not everybody can reach.

## 3. Pictures

- Send the size that is shown. The banner has 700, 1100 and 2172 px files in one `srcset`; the home page's top
  has its own file for phones. A new banner needs the same set.
- A preload in `web/index.html` must name exactly what the page then uses, with the same `srcset` and `sizes`
  as the `<img>`, or the picture is downloaded twice. Preloads of the home page carry `data-home-only`
  (`src/web-page.js` leaves them out of every other page).
- **One design does not ask for the other's pictures.** Until December 2026 the new design's home page was sent the
  background of the old one's top, 148 KB on a computer and 77 on a phone, and two things asked for it. The preloads
  stood in everybody's page: they now carry `data-old-top` too, and the server leaves them out for whoever has chosen
  the new design. The cookie `w3battle_design` tells it so; the page writes it at every open, and the switch before it
  reloads (`web/new-design/bootstrap.js`). Without that cookie, as for PageSpeed, the page has them: left out for
  everybody, the old design's background started 0.6 s into the page in place of 0.05. And the common sheet drew it
  until the new design's code had hidden it: what one design alone shows needs a rule there that keeps the other from
  asking for it (`.d2hero::before` in `web/styles/integration.css`).
- Two preloads that share the widths between them are a condition and its negation: `(max-width: 760px)` and
  `not all and (max-width: 760px)`. With `(min-width: 760.01px)` for the second, a window of 760 px asked for both.
- `loading="lazy"` on what is below the first screen; `width` and `height` on every `<img>`, on what people upload too:
  the size is read from the file as it arrives and kept in its name (`…-571x774`, `src/web-tournament-image.js`), so the
  page knows the place before the picture. A tournament's Game Settings picture had no size: a phone's page moved by 407 px
  when it came. The standard one was also a PNG of 626 KB, for a place 194–360 px wide; now it is a WebP of 50 KB
  (`tools/tournament-art.mjs`).
- A menu that is closed does not ask for its pictures: the language list is written when it is first opened
  (ten flags, one of them 54 KB, were asked for by every page). An `<img loading="lazy">` written into an
  element that is not yet in the page is loaded at once all the same.
- WebP for photos and art, small avatars at the size they are drawn (128 px, not 300 px PNG).
- **The site's icon is a light file** (`tools/tab-icon.mjs`): 4 KB with the sizes of a computer's tabs, and 5 KB of
  192 px, which Android asks for. Browsers ask for the icon at the page's `load` event, and it goes before the
  scripts. On a phone the home page has that event before its code comes, because the code waits for the first frame:
  the former icon, 86 KB and 52 on the way, would have kept the code back by a quarter of a second at 1.6 Mbit/s, the
  light one takes 0.02 s. As long as the page had Google's style sheet, the wait for it mostly put the event off and
  hid this.
- **A sheet of icons is as large as its largest icon needs on a screen of density 3, no larger.** The eight league
  emblems are drawn 24-52 px high, and until December 2026 the ladder sent every visitor their sheet as it was made, a
  PNG of 2.6 MB: more than a third of the page. At half the width it is a WebP of 107 KB (`tools/league-art.mjs`). The
  places in it are counted in shares (`leagueBadge`), so only its proportions have to stay.
- **A few icons are not worth the sheet of them all.** `icon()` takes them from `web/img/icons.webp`: 1,900 icons, 0.7 MB (1.25 MB until December 2026, at a quality nobody could tell from this one).
  A page that shows matches needs it anyway; the ladder shows the races alone, and they would have made up more than
  half of its weight. The 22 have a sheet of their own, 26 KB (`tools/race-icons.mjs`), drawn by `raceIcon()`. When a
  race or its icon changes, a test says so: run the tool and give the file a new number.
- **A picture seen in part is cut to that part.** The top of the new design's home page shows 64% of its landscape's
  width on a computer and less than half on a phone, and its New Year archer is 447 px wide at most. Until December 2026
  everybody was sent both drawings whole, as PNGs of 2.9 and 1.6 MB: at 1.6 Mbit/s the page had loaded after 29
  seconds; with 0.14-0.3 MB in their place it takes 7 to 9. `tools/home-art.mjs` writes the files into
  `public/assets/home`. The landscape's is chosen by the window's width (`--home-art` in `web/styles/integration.css`);
  the archer's by the screen's density too (`srcset`, whose `sizes` is the width the figure is drawn at, not that of its
  wider box). Browsers keep everything under `/assets/` for a year, so a changed picture needs a new name.

## 4. Code

- **The home page, the header, the ladder, the races, the statistics, a player's page, the forum and the tournaments do not
  read the match history** (`loadMatches`). It
  grows by some 400 games a day (7,385 on 22 November 2026, 20,013 a month later), and for the four numbers of the home
  page's top every visitor downloaded all of it: 53 files, 4.3 MB, and the count was the page's longest task. The ladder
  did so for one column, the races each player picks most: 3.7 of its 4.8 MB. `/races` did so for two numbers on a card,
  which came 3 s after the cards and on a slow line some 20 s. The list of the tournaments needed nothing of it and showed
  nothing until its last day was here. The server counts what these pages show, in the minute's sweep, once in ten minutes,
  from the days' stored documents (`src/day-counts.js`): `/v1/home-facts` (`src/home-facts.js`) answers with a few
  hundred bytes, `/v1/race-numbers` (`src/race-numbers.js`, by the rule of `web/race-numbers.js`, which the pages use for
  the games they show) with 2 KB, `/v1/favourite-races` (`src/favourite-races.js`) with 52 KB for 3,400 players. A
  number over the history that a page needs at open is counted there the same way: `/v1/race-statistics`
  (`src/race-pages.js`) is a race's part of 1 KB, `/v1/statistics` (`src/statistics.js`, by the rule of
  `web/stats-numbers.js`) one rating and one patch of the page "Statistics", some 55 KB before it is compressed. The
  history is loaded by the list of the games and the pages of the lab, and elsewhere on the visitor's action: a period or a
  rating chosen in the statistics, the first player's card under the mouse (`hoverCard`), a game's number typed in the
  search (`palette`).
  - *A count whose days are long is kept by month* (`month` in `src/day-counts.js`). A day of the statistics is some 80 KB,
    and a year of them, read every ten minutes, would not fit the worker's memory. A month is one summary of some 400 KB
    beside its days, and only a month in which a day changed is read.
  - *Where the server has counted nothing yet, the statistics read the history*, as before: for the minutes after a deploy
    that names a count anew.
- **A player's page asks for that player's games.** They were picked out of everybody's, 24,000 games in December 2026.
  `/exports/daily/player/<BattleTag>.json` finds them by the player's own rows (`gamesOfPlayer()` in
  `src/daily-exports.js`), in the form of the site's view of a day, so the page counts as it did (`playerGames()` in
  `web/modules/10-data-03.js`). The changes of the rating of the games on a page come in one answer
  (`/v1/ratings?matches=`), which took up to sixty.
- **Numbers that belong to one thing come with that thing.** A build's page and the list of the builds read all of the
  history for four numbers and six games: 3.7 MB, and they came 3-4 s after the build (until December 2026). They are
  counted in the same sweep now (`src/build-numbers.js`) and sent in the build's own answer, a few hundred bytes more
  (`withNumbers()` in `src/web-race-builds.js`): one request, and the page is drawn with them. Three things make this
  count unlike the other two:
  - *What is counted changes with every build saved.* Only the builds there are get counted, for every pair of bonuses
    would be 70 KB a day. The sums of a day say what they were made for (`about` in `src/day-counts.js`), and a new build
    has all the days read again: at the next sweep and not in ten minutes (`countSoon()`), a hundred older days a sweep,
    and the last answer stands until the new one is whole. The page says meanwhile that the games are being counted.
  - *Annulled games count for the staff only.* Such numbers are counted twice, and each reader is sent their own: an
    address with both would show everybody what is hidden from them.
  - *One rule, written once.* The server and the page both count by `web/build-numbers.js`; the page does so over the
    W3Champions archive, for a version the site has no games of. A test holds the server's numbers to those the page used
    to count (`test/build-numbers.test.js`). Change the rule there, and raise the number in `daysKey` and `answerKey`:
    the days summed up by the old rule are not read again otherwise.
- **What only the history can tell is put in later, where it stands.** A tournament needs it for the names of its games
  that are no bot lobbies and for a `#12` in its rules. The page is shown without them, asks for the history only if such
  a name is on it, and then puts each one right in its place (`gameLinks()` in `web/modules/36-forum-01.js`): the form
  of a result opened meanwhile is not drawn anew.
- **A page about one game asks for that game, not for the history.** The history comes from the newest day back, and a
  game's page looked for its game in it: 1.2-2.0 s when the game's own day was the first to come, 3.4-3.8 s when it was
  not, and up to 3.7 MB (until December 2026). `loadGame()` in `web/modules/10-data-03.js` asks for
  `/exports/daily/match/<id>.json`, which the server cuts out of the document of that game's day (`oneGame()` in
  `src/daily-exports.js`): 2 KB, and the game is there after 0.6-0.9 s, whatever its day. A game that is in memory is shown
  at once. The history is read only when that answer has no such game: that there is none is said when every day has been
  read. What is not the game's own does not hold its page: the ladders, which have the MMR, are waited for 0.8 s at most,
  the change of the rating not at all. Each has its place in the table from the start, as wide as its widest numbers
  (`ratingChange()` in `web/modules/30-pages-main-01.js`): a width written down was too small, and every column moved
  when the numbers came. On a slow line the main font comes after the game, and its numbers are 5 % wider than the
  stand-in's: the place has the main font's width from the start (`.mmrcell` in `web/styles/style-3.css`), or the
  columns move by 6-12 px once more. What is left there is what every table has: the words in the other columns, 3-11 px
  in the classic design on a computer (0.001-0.004), on a first visit over a slow line. A flag can have no such place,
  for many players have none. If the ladder does not have the player - so it is in one game of eight, in one of two
  after a month - the flag is asked for before the names are drawn (`countries.ask()`, 0.5 s at most).
- **What is shown last is asked for last.** The ladder's races were first asked for beside the tables' own data: 52 KB at
  the high priority every `fetch` has. On a phone at 1.6 Mbit/s the tables' rows came 0.2 s later. The new design's
  script, which the page's own code still asked for at that moment (section 6), came later too, and the page stood
  unseen without it: 0.1 s longer, and 2.3 s over HTTP/1.1, where a browser opens six connections and no more. The races
  are now asked for when the table shown first has its rows (`ladderRaces()` in `web/modules/20-ui-11.js`), and come half
  a second after them. A fast line shows nothing of this: measure on a slowed one, and in both designs.
- **What is read whole and is alike for every visitor goes through `shared()`** (`src/edge-cache.js`): the ranking, the
  season's table, the days of the history, the search for matches not yet rated. The answer is kept for its seconds,
  and whoever asks while it is being read waits for that one read. The database runs one statement at a time and
  refuses everybody for seconds when too much is asked of it ("D1 DB is overloaded"). Eight pages of the ladder and the
  match history opened together did that until December 2026: each read all of these for itself, and half of the visits
  lost data to 503. Right before its heavy statement, after its light ones, such a read awaits `alone()`: visitors come
  some 10-30 ms apart, to different instances of the Worker, and for that moment the instances do not see each other's
  reads; without it the season's table was still read twice. Pass `shared()` the request's `ctx`: the read is then
  finished for the others even if its own visitor leaves. What every request has to do, such as deciding the custom
  games whose minute is over before the index of the days, comes before `shared()`: with a kept answer nothing of the
  read is run. Count what a page costs in milliseconds of the database, times the visitors of one moment:
  `npx wrangler d1 insights w3rank-production` has them by statement.
- **A read that is made again and again begins with the few rows it needs, never with the whole history.** The database
  is paid for by the rows it reads, 25 billion a month are in the plan, and until December 2026 it read some 90: a
  search for one match, a page of twenty games or one day of them went through every game there had been, thousands of
  times a day. Triggers now keep small tables that say where those rows are (`migrations/0120_rows_read.sql`):
  `mmr_queue` (the matches waiting for their rating), `history_games` (every game the history shows, by its time and its
  day), `history_days` (how many a day), `player_regions`. A new list, count or table of games picks its games there and
  hands them to `historyOf()` (`src/match-history.js`). What the history shows is therefore written twice, in that file and
  in the views `history_lobbies` and `history_matches`: a change of one needs a migration that changes the other and fills
  the tables anew. A migration that makes one of the games' tables anew (a new one filled, the old one dropped, as 0078
  did) loses the triggers on it without a word: make them again in it. D1 refuses a write whose triggers call each
  other more than ten deep, the tests' database does too; the deepest chain is seven now. The tests compare the kept
  tables after every test and after thousands of random writes (`test/kept-tables.test.js`), the site once a day
  (`src/kept-tables.js`).
  The live database has no statistics of its tables, so the planner guesses: write the small table first and join the
  large one with `CROSS JOIN`, look at `EXPLAIN QUERY PLAN`, and count the rows, not the milliseconds:
  `npx wrangler d1 insights w3rank-production --sort-type sum --sort-by reads`.
- **A request one page makes many times must not search a whole table.** Each of the matches opened with the match
  history looked through all of them for one not yet rated: 13,500 of the 33,700 such searches a day, and those were
  the largest load the database had.
- **A page opened directly is drawn twice and asks for its data once.** It is drawn at once, and again when the list
  of players and the rest of the start's answers are here (`web/modules/99-boot-00.js`). Until December 2026 the
  second drawing asked for everything anew: eleven pages sent their requests again, 0-400 ms after the first ones. Now
  it is given what the first one was answered, or waits for the answer still on its way (`createStartAnswers()` in
  `web/game-context.js`). Each answer is given once to a drawing, and only while it runs, so a page's polls bring what
  is new. A page whose language pack comes late is drawn a third time (`langSet()`), and is given them too. One that
  failed is asked for again, and after anything sent to the server nothing is given. What a page sends by itself as it
  is drawn (the chat's presence, a visit to a profile) is no such change: add any other to `BY_ITSELF` there, or it is
  sent twice and the kept answers are thrown away. A page on which the visitor has typed, chosen or opened something
  is not drawn again: that would be lost. The start sees that by the events of the fields and of `summary`; what is
  chosen otherwise says so itself, `route.touched = route.generation`, as a place on the tree does. To check: every
  address once in the first two seconds, in a language with a pack too, and the polls as before.
- **What stands on one page asks for its data on that page only, and only for a visitor who may have it.** The New Year
  game stands on the home page for players who are signed in, but until December 2026 its module asked for the records
  on every page: twice at opening, every 30 seconds after, at every return to the window. Whoever was not signed in got
  401 and an error in the console each time; for the others the database was read with nowhere to show the answer. Now
  one test stands before the request (`refresh()` in `web/modules/49-winter-drop.js`): the tab is looked at, the home
  page is open, the visitor is signed in. Where it fails the timer is not set again. And the game is drawn with the
  page, the lines of its records kept unseen (`.drop-waiting`): while it waited for them to be drawn at all, it pushed
  the chat down in a tall window (CLS 0.11 at 1920x1300, 0.19 at 1366x1400).
- **A block that keeps itself up to date asks for what it shows and no more, as seldom as it can.** The banner of the
  community tree on the home page shows a number, a day and three names. Until December 2026 it asked for the whole tree
  every three seconds: 20 requests and 60 statements a minute from each open home page, 100 with a visitor signed in,
  and nothing of it was shared: 478 in the first minute of seven visitors. Now it has an answer of its own
  (`/community/tree-summary`), read once a minute for everybody with one statement, the same seven visitors' included,
  and given before the visitor is looked up (`src/web-public.js`): their session is a read of the database too. The page
  asks once a minute and keeps the numbers for its next drawing (`TREE_NEWS` in `web/modules/38-community.js`): the
  home page is drawn twice as it opens, and each drawing used to ask.
- **An answer alike for all but for the visitor's own line: share the common part, read their line for them.** The page
  of the tree does ask every three seconds, others' new ornaments have to appear in it. Its ornaments go through
  `shared()` for ten seconds, the visitor's own is read each time and takes the place of the kept one, so what they
  have just hung, moved or taken down is right at once. The write also drops the kept answers (`forget()`), but do not
  count on that alone: another data centre keeps its own, and a read begun before the write can put the old one back.
  This read does without `alone()`: it is a light one, and whoever had just hung an ornament waited 0.1 s for nothing.
- **Pages that work over the whole history** (matches, players, statistics): anything done per game must be linear,
  a lookup in a `Set` or a memo, never a search inside a loop (`isBonus` went from 398 ms to 34 ms, `favRaces` is
  remembered per list), and only for a block that is on the page.
- **Do not make `Intl.DateTimeFormat` objects per line.** Use `fmtWhen` / `timeFormat`, which keep them: the chat
  made some 200 at every poll (45-65 ms on a processor slowed twice).
- **Do not read the layout right after writing it** (`scrollHeight`, `getBoundingClientRect`, `offsetWidth`
  after `innerHTML`). Measure in `requestAnimationFrame` (`chatToEnd`, `d2FitChat`).
- **No smooth scrolling when a list is first filled**: PageSpeed could not measure the page at all (NO_LCP).
- **Keep what was already read.** Ladder and season tables use `heldCopy` (shown at once, refreshed behind);
  do not drop a copy on a timer just to read it again on the next click.
- **Data a visitor may never need is loaded on demand** (the interface languages: one file a language).
- **A page that waits asks after every wait whether it is still the one open**: `const here = pageHere();` at its start
  (`web/modules/00-core-02.js`), `if (!here()) return;` before it writes into the page, its title or its address.
  Visitors open the next page before the data of this one has come. A game's page then came up over whatever they had
  opened, a page of the lab put its own address back, and the next page, its places written over, said that its data
  could not be loaded. The router shows a page's failure only while no later drawing has begun. `here()` is false for the
  first of a page's two drawings too: the filters of the builds and of the tier lists had each version of the map twice,
  added by both of them.
- **The answer to a button asks the same.** `here` is taken at the press, and only while it says yes may the answer
  draw the page again or open another one. A tournament and an annulled game used to come up over the page the visitor
  had gone to. A refusal is then told by the notice at the bottom (`adminToast`), for its place on the page is gone.
  The buttons of a tournament send through `tact()` (`web/modules/38-tournaments-00.js`), those of the captains' room
  through `tdSend()`, which do this. Nor may the answer empty what the page opened meanwhile reads: annulling dropped
  the list of games, and its filters read it at every press. A page only drawn anew before the answer has come is
  still the visitor's, though `here()` says no: an annulled game and a saved tournament go by the address
  (`addressHere()`, beside `pageHere()`), the tabs of a tournament by `topen()`.
- **Take a feature's styles and helpers out with it.** 9 KB of rules and four functions had outlived the code
  that used them. A class name that comes from data (`.pskin.${rarity}`) cannot be found by a search - keep
  those rules.
- A file in `web/modules/` stays under 600 lines (a test refuses more).

## 5. Styles

- **One style sheet in the head. Do not split it.** A small first part with the whole sheet applied after the
  first frame was tried: the phone's first frame came 0.4 s earlier and its score did not change; the
  computer's score fell from 97 to 84 (blocking time 50 -> 280 ms, CLS 0.018 -> 0.062), because the sheet's
  application and the page's filling then happen in front of the visitor and are counted.
  (The split stayed on the site from 22 November until its removal in December 2026.)
- PageSpeed's "unused CSS 74 KiB" and "unused JavaScript 209 KiB" are other pages' rules and code, not dead
  weight (the home page uses 68 KB of the 401 KB sheet). They stay until code is loaded by page, which means
  rewriting how the modules share one scope. They do not lower the score.
- **Nothing is wider than a phone's screen.** The page does not scroll sideways (`overflow-x: clip` on the body), so
  what sticks out is lost: until December 2026 that was a table's last column, a spell's mana and an edit button. A
  grid column that holds a chart or a table is `minmax(0, 1fr)`: a chart asks for up to 480 px, and scrolls inside
  its own frame only when the column does not grow with it. A row of controls or figures has `flex-wrap: wrap`.
  So has a row with a player's name and a button: the names are up to 12 letters, and the page is as wide as the widest
  of them (the tournaments' pick room was up to 544 px on a phone of 360 until 27 December 2026, and only during a
  registration, so nobody measured it). Look at every state of a page, and as the staff see it too.
  Check at 360 and 390 px with the details open, in Russian and German too:
  `document.scrollingElement.scrollWidth` equals the width set in the device toolbar (not `innerWidth`: on a phone it
  grows with a page that is too wide).
- **A font file the browser refuses is downloaded all the same.** For a month every race page fetched 62 KB of
  `friz-quadrata-ctt.ttf` and drew no letter with it: its character map pointed to a glyph the file does not have.
  After adding a font open a page that uses it and look at `[...document.fonts].map((f) => f.family + " " + f.status)`:
  no `error`. A file with one alphabet only gets its `unicode-range`, so that pages without such letters do not ask for it.
  Text that is laid out and not seen asks for its fonts too (`visibility: hidden`, as the page is while the new design
  loads: two words of the classic header cost every page 51 KB); with `display: none` it does not.
- **No rule that styles something through a `:has()` on the block that holds the page** (`html`, `body`, `#app`,
  `main`, their `.wrap`): `#app:has(.loading) + footer`, `body:has(.mobile-keyboard) .host-panel`. After every small
  change in the page, a line of text or a tooltip, the browser goes through all of it, and a `:has(> …)` that looks at
  the children only costs the same. The first of the two took 5-8 ms on the ladder (4,500 elements) and 11-25 ms on
  the upgrade prices (7,200) on a fast computer; the second and one more like it, both for phones, took 7 ms on the
  ladder in the old design and 14 ms in the new one on the same computer until December 2026, and a phone is several
  times slower. Without them it is less than 1 ms. Let the code set a mark (a `MutationObserver` runs before the frame
  is drawn), or start from the element itself (`#mobile-navigation.mobile-keyboard ~ .host-panel`). On a small block
  `:has()` costs nothing, as long as the block has a name: `.panel :has(.on) b` asks every block up to `html`. Tried
  in a page already drawn such a rule looks free: measure it in the sheet from the page's start.
  `test/design-defaults.test.js` refuses it.
- Animate `transform` and `opacity` only. `box-shadow`, `text-shadow`, `top`, `left`, `height` are painted or
  laid out anew every frame.

## 6. The first frame

**The home page on a phone, in the old design.** `web/index.html` carries the top of the home page (title and
background), so a phone shows it before any code has run; the script of the head (`web/new-design/bootstrap.js`)
starts the data and the code after that frame. If the hero's markup, its styles or the header's height on a phone
change, change the carried copy in `web/index.html` and its rules in `web/styles/integration.css` with them, or the
title jumps when the code draws it.

**The new design opens with its ground and its header, before its code.** Its code runs after the page's own, and
until December 2026 the page stood hidden that long: on a slow phone the first opening after a deploy showed an empty
screen for 4.6-5.1 s, where the old design has its header after 1.2-1.5 s. Now the new one has it after 1.2-1.4 s, and
the page under it is shown 0.1-0.2 s earlier than before; the home page's large picture comes 0.05-0.15 s later. With the
files kept from an earlier visit the header is there after 0.3-0.4 s in place of 0.7-0.9.

- The finished header is drawn by two classes of the page's root, `rail-preview` and `preview-palette-active`. The
  head's script (`web/new-design/bootstrap.js`) sets both, and when the design's sheet is here the page shows its
  ground, the name (on a wide screen the logo and the bar at the top) and on a phone the search. Everything else waits
  unseen until the code has run (`html.new-design-loading`), and then stands in its place at once.
- **The first frame's header is the finished one to the pixel**, or the visitor sees it change. What the code puts there
  is therefore written a second time, at the end of the header's rules in `web/new-design/design.css`: the palette's
  usual colours, the logo, the bar. Whoever changes them in `web/new-design/design.js` or in
  `web/modules/48-site-appearance.js` changes them there too (`test/new-design-first-frame.test.js` compares them). To
  see it, keep back `app-*.js` in the browser's tools (a breakpoint for that request, or the line set to slow) and
  compare the header with the finished page's, in both themes, on a phone and on a wide screen.
- **A palette that was chosen is kept with its colours** (`look` in `w3battle:palette:v1`), and the head's script gives
  them to the page. Without them the header would open in the usual red and turn, say, blue with the code.
- **The design's sheet and code are asked for with the page.** Two lines with `data-new-design` in `web/index.html` do
  it; the server leaves them in for whoever has chosen the design, by the cookie of section 3. Asked for by the head's
  script, as for a visitor without that cookie, both start only when the main sheet is here, 1.1 s later, and the header
  comes after 1.7-1.9 s. Until December 2026 the code was asked for by the page's own code: a round trip more, when
  everything waited for it. Its line stands after the page's scripts and asks at a low priority, for their files should
  come first. The figures above are from a server that sends all files side by side (HTTP/1.1): there its 13 KB made the
  page's own code 0.06-0.09 s later, and the large picture with it.
- **A page drawn a second time does not come in a second time.** Opened directly, a page is drawn twice (section 1), and its
  entrance starts at 60%: 0.1-0.4 s after it was shown the page went dim before the visitor's eyes and came back. In the
  new design that was so at every opening on a fast line; on a slow one it used to be shown when both drawings were
  made, and is now shown between them. In the old design the entrance began anew before it was over. A page that stands
  there already is therefore drawn again without it (`.drawn-again`, `route()` in `web/modules/99-boot-00.js`).
  Whatever is shown earlier shows more of what happens on the way: film the opening frame by frame.
- **A page drawn a second time leaves open what the visitor has opened.** The phone's menu and the list of the hosts,
  opened in the first second, closed by themselves at the page's second drawing, 1-2 s after it had opened, or at the
  third: each drawing began by closing them, as going to a page does. `route()` closes them now only when a page is gone
  to. The menu is written again only when its words have changed, and then keeps its scroll and the focus
  (`mobileNavDraw()` in `web/modules/39-design2-08.js`); the list stays the same element, so it does not come in once
  more (`hostPanelAnew()` in `web/modules/39-design2-10-bots.js`); the window of who plays goes over to the counter drawn
  anew. To check anything that opens over the page: open it 0.3, 0.6 and 1 s after the address was opened, and wait 3 s.
- **A page drawn a second time stays where the visitor has scrolled it.** Every drawing began by taking the page to its top,
  the second one too, and whoever had begun to read stood at the title again. With the start's answers 1.2 s late `/`,
  `/ladder`, `/races`, `/guide`, `/stats` and `/map` all did it on a phone. Between the two drawings there are 0.1-0.3 s at
  1.6 Mbit/s and 0.5-0.8 s at 0.4 Mbit/s, on a phone's processor. Not to scroll is only half of the cure: new markup is low
  until its data is in it, and the browser takes whoever stands below the new end up to it. So `route()` keeps the page as
  high as it was (`holdPage()` in `web/modules/99-boot-00.js`, a `min-height` of `#app`), and `heldPage()` lets the height
  go where nobody sees it: when the page is as high again by itself, or, when it has ended lower, down to the window's
  lower edge, and on as the visitor scrolls up. A change of the language goes the same way: the scroll stays, and the lines
  in sight move only by what the text above them is longer or shorter in the other language (from English to German 4-35 px
  near the top of a page, 280 at the end of the guide on a phone). What it asks of a page:
  - its function returns its promise, and a part that still waits says so, as it does for the footer (section 1): both ask
    `pageWaits()` in `web/modules/20-ui-00.js`. A page that waits and does not say so counts as ended while it is low;
  - no drawing calls `scrollTo`, and a link to a part of a page (`/balance#p123`) goes there when the part is drawn;
  - what is known is drawn at once. The home page emptied its chat until the next answer: on a phone the list of who is
    here, above it, was gone for a moment, and all below moved by 147 px and back (`chatStart()` in
    `web/modules/21-chat-00.js`). The height the chat was fitted to is there at once too (`d2ChatHeight` in
    `web/modules/39-design2-03.js`). It is measured without the few pixels by which a page comes up as it opens (`rise`):
    with them the chat was 4 px too low until the next drawing.
- **The main font leaves in its place what is being read.** It comes right after that second drawing and gives the lines above
  the window another number: 23 px less in the guide on a phone. Browsers make up for that by themselves (scroll
  anchoring), but not all of them, and none in a frame in which a width counted in letters changes too. `keepSight()` in
  `web/modules/00-font-loading.js` puts the block in the middle of the window back; the two do not add up. To check both
  rules: hold `/chat/users` back by a second, turn the wheel before the page is drawn again, and watch a line of the text,
  not the scroll's number. Then once more from the very end of the page, where the footer stays too, and with the
  language pack 4 s late.
- **The page is now shown as soon as it is drawn, as in the old design**, and what its data and the main font do to it is
  counted on a slow line too: the empty screen used to hide it. Of 18 pages two had something to hide. The guide's long
  text gets its main font (CLS 0.002, section 1). On `/lab/changelog/` the list was written into the box of the loading
  line, under a menu that comes in the same frame: the browser counted the box as moved by the menu's height (CLS 0.10
  on a phone, 0.12 in the old design), though nobody had seen anything move. The list has an element of its own now
  (`labChangelog()`). That is right only where a waiting line goes in the very frame in which its content comes. What has
  been seen and stays needs its place, or the figure is cured and the jump is not.
- When the code or the sheet does not come, the class `rail-preview` goes and the page is shown with the old top, as it
  always was (`failed()` in `web/modules/45-new-design-mode.js`; when the page's own code does not come, after 15 s).
  The visitor then sees the header turn from the new one into the old: that is the price of showing it early.

## 7. Accessibility (it is a score too: 100 now)

- A button that shows only an icon has an `aria-label`. On a plain `span` or `div` a label is not read without a
  role: a picture made of one has `role="img"`, as the shield beside a player's name.
- Text has a contrast of 4.5:1 or more. Colours settled for that: chat time `#9498a5` on the dark panel,
  Battle.net button `#0074e0` (hover `#0067c8`), the phone menu's button `#df3020` under white text.
- The new design has a light theme as well. `--fg`, `--muted`, `--line`, `--surface`, `--gold`, `--good`, `--bad` change
  with it by themselves (`web/styles/style-appearance.css`), so a block made of them needs nothing. A colour or a
  background written out for a dark page needs its light one in `web/new-design/light.css`, after
  `html.d2.new-design[data-design-theme=light]`: with less in front it loses to the skins' rules (`html.d2.red ...`)
  and leaves dark text on a dark block, as the header had until December 2026. A colour that comes with the data
  goes through `ownInk()` or `.w3c`.
  The header (`.top`: the bar, the left column, the phone's top) stays dark in the light theme: `light.css` gives it the
  dark theme's colours by name, so a new button there needs nothing either. A new name in the light theme needs its
  dark value in that rule as well (`test/new-design-light-theme.test.js`).
- The accent is not read everywhere on a dark page: the red has 4.1:1 on a card, and white on it 3.7:1. A word in the
  accent takes `color:var(--accent-ink,var(--ember))`, a ground under white words `var(--accent-deep,var(--ember))`; the
  palette's script makes both readable for any accent chosen. Icons and headlines keep the accent itself. The classic
  design has neither name and keeps its look (`test/new-design-dark-theme.test.js`).
- What else is faint on a dark page in the shared sheets is put right at the end of `web/new-design/design.css`. Those
  rules hold for the light theme too: if a light page needs another value, `light.css` says it again.
  Both are stronger than the shared rule, so look at every place and state of the element: written that way, the prize
  rows no longer answered the mouse, and the see-through buttons of "My services" turned grey. Where a rule could reach
  too far, let the shared one take a name with its old value as the fallback, as `--prize-ground` does.
- A block with text is not faded by `opacity`: the muted words in it are faded twice and can't be read. It gets a paler
  `--fg` instead, or `--muted` (a player not ranked yet, a finished game, a card that is done).
- Buttons are at least 24 px in both directions and do not lie over one another (the menu's collapse button
  once covered the language button's arrow and took its clicks). Nothing inside the new design's top bar may be
  `position: fixed`: the bar's `backdrop-filter` makes the bar, not the window, what it is fixed to (the switch to
  the old design, meant for the window's corner, lay over the bell and the palette).

## Before a deploy

1. `npm run build`, then `npm test`.
2. Open the changed page directly at 360, 412, 800, 1366 and 1920 px: nothing moves once shown, nothing is wider than
   a phone's screen (section 5), the console is clean.
   Look at it in the new design's light theme too (the palette button in the header).
3. After the deploy run https://pagespeed.web.dev for the home page, phone and computer, and compare with the
   baseline above. One run can differ by a few points; a live stream on the home page changes the result.
   A Lighthouse run on your own machine gives lower and less steady numbers and is not a comparison.
4. Visitors' own numbers: Chrome's field data in the PageSpeed report covers 28 days and moves slowly;
   Cloudflare Web Analytics (Core Web Vitals) shows them by the day and names the element that moved.
