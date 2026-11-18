// Keep the external stylesheet non-blocking until it is fully available.
// No inline onload handler: the site intentionally disallows inline scripts.
{
  const fonts = document.querySelector('#web-fonts');
  if (fonts) {
    const applyFonts = () => { fonts.media = 'all'; };
    if (fonts.sheet) applyFonts();
    else fonts.addEventListener('load', applyFonts, { once: true });
  }
}
