const GAME_ACTIVITY = { players: null, checked: 0, loading: false, started: false };
const ACTIVITY_LABELS = {
  ru: ['в игре', 'Игроки в матчах, ожидающих результата', 'Данные временно недоступны'],
  en: ['in game', 'Players in matches awaiting results', 'Data temporarily unavailable'],
  uk: ['у грі', 'Гравці в матчах, що очікують результату', 'Дані тимчасово недоступні'],
  de: ['im Spiel', 'Spieler in Spielen mit ausstehendem Ergebnis', 'Daten vorübergehend nicht verfügbar'],
  fr: ['en jeu', 'Joueurs dans les matchs en attente de résultat', 'Données temporairement indisponibles'],
  pl: ['w grze', 'Gracze w meczach oczekujących na wynik', 'Dane chwilowo niedostępne'],
  'pt-BR': ['em jogo', 'Jogadores em partidas aguardando resultado', 'Dados temporariamente indisponíveis'],
  sr: ['у игри', 'Играчи у мечевима који чекају резултат', 'Подаци тренутно нису доступни'],
  ko: ['게임 중', '결과를 기다리는 경기의 플레이어', '데이터를 일시적으로 사용할 수 없습니다'],
  zh: ['游戏中', '等待比赛结果的玩家', '数据暂时不可用']
};
function gameActivityContent() {
  const [label, hint, unavailable] = ACTIVITY_LABELS[lang] || ACTIVITY_LABELS.en;
  const fresh = Number.isSafeInteger(GAME_ACTIVITY.players) && Date.now() - GAME_ACTIVITY.checked < 90000;
  return { fresh, title: fresh ? hint : unavailable, html: `<i aria-hidden="true"></i><b>${fresh ? GAME_ACTIVITY.players : '—'}</b><small>${esc(label)}</small>` };
}
function gameActivityHtml() {
  const value = gameActivityContent();
  return `<div class="game-activity${value.fresh ? ' is-current' : ''}" data-game-activity role="status" aria-live="polite" aria-atomic="true" title="${esc(value.title)}">${value.html}</div>`;
}
function gameActivityDraw() {
  const value = gameActivityContent();
  document.querySelectorAll('[data-game-activity]').forEach(el => {
    if (el.innerHTML !== value.html) el.innerHTML = value.html;
    el.classList.toggle('is-current', value.fresh);
    el.title = value.title;
  });
}
async function gameActivityRefresh() {
  if (GAME_ACTIVITY.loading || document.hidden) return;
  GAME_ACTIVITY.loading = true;
  try {
    const response = await fetch('/v1/activity', { cache: 'no-cache' });
    if (!response.ok) throw Error('activity_unavailable');
    const data = await response.json();
    const age = Date.now() - Date.parse(data.updated_at);
    if (!Number.isSafeInteger(data.players) || data.players < 0 || !Number.isFinite(age) || age > 90000) throw Error('invalid_activity');
    GAME_ACTIVITY.players = data.players;
    GAME_ACTIVITY.checked = Date.now();
  } catch {
    GAME_ACTIVITY.players = null;
  } finally {
    GAME_ACTIVITY.loading = false;
    gameActivityDraw();
  }
}
function gameActivitySync() {
  gameActivityDraw();
  if (GAME_ACTIVITY.started) return;
  GAME_ACTIVITY.started = true;
  gameActivityRefresh();
  setInterval(gameActivityRefresh, 30000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { gameActivityDraw();gameActivityRefresh(); }
  });
}
