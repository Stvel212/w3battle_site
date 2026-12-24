// The main font is asked for when the code starts and named when its files are here, all at once: until then the page
// names its stand-in (data-fonts, web/index.html; web/styles/style-d2-0.css). Asked for sooner, the files take the
// line from the pictures and the code of the first frame. Named sooner, the page is laid out anew with every file that
// comes, and a Cyrillic line is half in each font for a moment: a weight's letters come in one file, its spaces,
// digits and signs in another. Such a line is a little too long, and it broke in two.
{
  const root = document.documentElement, ready = () => { delete root.dataset.fonts; };
  if (document.fonts?.load) {
    // The weights every page has. 500 is one of them in the classic design's menu, which a phone keeps closed; where
    // else a text has it, its file comes by itself.
    const menu = !root.classList.contains('new-design') && matchMedia('(min-width: 761px)').matches;
    // A letter from each file the language needs of a weight: Cyrillic ones have theirs, Polish has one for its own.
    const letters = ['a', { ru: '\u044f', uk: '\u044f', sr: '\u044f', pl: '\u0142' }[lang]].filter(Boolean);
    Promise.all((menu ? [400, 500, 600, 700] : [400, 600, 700]).flatMap((weight) => letters.map((text) =>
      document.fonts.load(`${weight} 16px "W3Battle Sans"`, text)))).then(ready, ready);
    // On a very slow line the page takes what has come.
    setTimeout(ready, 3000);
  } else ready();
}
