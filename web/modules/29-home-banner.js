function homeTournamentBanner() {
  const ru = loc().startsWith("ru");
  const description = ru ? "Турнир по Survival Chaos — призовой фонд 30 000 рублей, 28.11.2026" : "Survival Chaos tournament — prize pool 30,000 rubles, 28 November 2026";
  return `<aside class="home-tournament-banner">
    <img class="home-tournament-banner-art" src="/assets/banners/survival-chaos-20261128-v2.png" width="2172" height="724" alt="${description}" decoding="async">
  </aside>`;
}
