// Keep the external stylesheet non-blocking until it is fully available.
// No inline onload handler: the site intentionally disallows inline scripts.
{
  const fonts = document.querySelector('#web-fonts');
  if (fonts) {
    const applyFonts = () => {
      fonts.media = 'all';
      // A Cyrillic line needs two files of the main font: its letters come in one, its spaces, digits and signs in
      // the other. With one of them here the line is half in each font, a little too long, and it broke in two for
      // a moment. The styles name the main font once both are here (data-fonts, web/styles/style-d2-0.css), or
      // after three seconds with what has come. The bold weights are asked for by name because Opera and Yandex
      // Browser are sent a file a weight; everywhere else the same two files hold them all.
      if (!['ru', 'uk', 'sr'].includes(lang) || !document.fonts?.load) return;
      const root = document.documentElement, ready = () => { delete root.dataset.fonts; };
      root.dataset.fonts = 'wait';
      Promise.all([400, 600, 700].flatMap((weight) => ['a', '\u044f'].map((text) =>
        document.fonts.load(`${weight} 16px "IBM Plex Sans"`, text)))).then(ready, ready);
      setTimeout(ready, 3000);
    };
    if (fonts.sheet) applyFonts();
    else fonts.addEventListener('load', applyFonts, { once: true });
  }
}
