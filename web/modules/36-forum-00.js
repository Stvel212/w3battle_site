const FI = {
  news: '<path d="M4 6h12v12H6a2 2 0 0 1-2-2zM16 9h4v7a2 2 0 0 1-2 2M7 9h6M7 12h6M7 15h4"/>',
  rules: '<path d="M7 4h10v16H7zM10 8h4M10 12h4M10 16h2"/>',
  talk: '<path d="M4 6h11v8H9l-3 3v-3H4zM15 10h5v7h-2v2l-3-2h-3v-3"/>',
  guide: '<path d="M5 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H5zM19 5h-4a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h4z"/>',
  balance: '<path d="M12 4v16M6 20h12M5 8h14M5 8l-3 6h6zM19 8l-3 6h6z"/>',
  replay: '<path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4M10 9v6l5-3z"/>',
  report: '<path d="M6 21V4M6 4h11l-2 4 2 4H6"/>',
  bug: '<path d="M9 8a3 3 0 0 1 6 0M8 9h8v5a4 4 0 0 1-8 0zM12 9v9M4 12h4M16 12h4M5 7l3 2M19 7l-3 2M5 18l3-2M19 18l-3-2"/>',
  offtop: '<path d="M5 15a7 7 0 0 1 14 0zM4 15h16M9 15v4M15 15v4M12 4v4"/>'
}, ficon = (k) => `<span class="fico" aria-hidden="true"><svg viewBox="0 0 24 24">${FI[k] || FI.talk}</svg></span>`, fdate = (ms) => timeAgo(new Date(ms).toISOString()), fdateFull = (ms) => new Intl.DateTimeFormat(loc(), { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Moscow" }).format(new Date(ms)), FERR = (e) => t("forum.err." + e) !== "forum.err." + e ? t("forum.err." + e) : t("forum.err.other");
