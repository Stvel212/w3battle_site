# W3Battle site

Before adding or changing anything the site shows (a block, a picture, a script, a style), read
[docs/performance.md](docs/performance.md): the rules that keep the pages fast and still, each with what broke
without it, and the checks to make before a deploy.

In short:
- nothing may move once it is shown: reserve the place of everything that arrives later, never insert a line
  above content already on the page;
- nothing from another site at page open (players and embeds on the visitor's first action);
- pictures at the size shown, with `width` and `height`; preloads that match what the page uses;
- one style sheet in the head, not split; animations by `transform` and `opacity` only;
- after a deploy, PageSpeed for phone and computer against the baseline in that file.

The database is spoiled or lost: [docs/restore.md](docs/restore.md) (Time Travel, or the daily copy and `tools/restore-backup.mjs`).
