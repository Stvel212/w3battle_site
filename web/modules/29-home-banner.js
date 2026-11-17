function homeTournamentBanner() {
  const ru = loc().startsWith("ru");
  const description = ru ? "Турнир по Survival Chaos — призовой фонд 30 000 рублей, 28.11.2026" : "Survival Chaos tournament — prize pool 30,000 rubles, 28 November 2026";
  return `<aside class="home-tournament-promo">
    <div class="home-tournament-banner">
      <img class="home-tournament-banner-art" src="/assets/banners/survival-chaos-20261128-v3.png" width="2172" height="724" alt="${description}" decoding="async">
    </div>
    <div class="home-tournament-actions"><a class="home-tournament-join" href="/tournament/5">${ru ? "Участвовать в турнире" : "Join the tournament"}<span aria-hidden="true">→</span></a></div>
  </aside>`;
}
