function flagImg(cc, big) {
  if (!cc || !/^[A-Z]{2}$/.test(cc)) return '<span class="cflag none" aria-hidden="true"></span>';
  let name = cc;
  try {
    name = new Intl.DisplayNames([lang], { type: "region" }).of(cc);
  } catch {
  }
  const tt = esc(t("ladder.country", { c: name }));
  return `<img class="cflag${big ? " big" : ""}" src="/assets/flags-v1/${cc.toLowerCase()}.svg" width="${big ? 30 : 20}" height="${big ? 22 : 15}" alt="${tt}" title="${tt}" loading="lazy">`;
}
