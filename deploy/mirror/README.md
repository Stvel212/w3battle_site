# Зеркало w3battle.net (ru.w3battle.net)

Для игроков, у которых провайдер замедляет Cloudflare (Россия). Зеркало — простой
прокси на своём сервере: каждый запрос уходит на w3battle.net, сайт остаётся один,
деплой не меняется. Воркер отвечает от имени зеркала (`src/mirror.js`), если его
адрес есть в `MIRROR_HOSTS` в `wrangler.jsonc`.

## Один раз настроить

1. **Сервер.** Любой VPS вне Cloudflare, лучше в соседней с Россией стране
   (Финляндия, Нидерланды, Казахстан). Ubuntu/Debian, открыты порты 80 и 443.
2. **DNS в Cloudflare.** Запись `A ru` → IP сервера, **облачко серое** (DNS only).
   С оранжевым облачком зеркало снова пойдёт через Cloudflare и смысла не будет.
3. **nginx и сертификат:**
   ```bash
   sudo apt install -y nginx certbot
   sudo mkdir -p /var/www/certbot /var/cache/nginx/w3battle
   echo 'proxy_cache_path /var/cache/nginx/w3battle keys_zone=w3battle:10m max_size=1g inactive=30d;' | sudo tee /etc/nginx/conf.d/w3battle-cache.conf
   sudo cp w3battle-proxy.conf /etc/nginx/snippets/
   sudo certbot certonly --webroot -w /var/www/certbot -d ru.w3battle.net   # сначала с одним блоком listen 80
   sudo cp nginx.conf /etc/nginx/sites-available/w3battle-mirror
   sudo ln -s /etc/nginx/sites-available/w3battle-mirror /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   ```
   Для первого выпуска сертификата временно оставьте в конфиге только блок
   `listen 80` (у nginx ещё нет файлов сертификата). Дальше certbot продлевает сам.
4. **Battle.net.** На develop.battle.net в настройках приложения сайта добавьте
   второй Redirect URL: `https://ru.w3battle.net/auth/callback`. Без него вход
   через зеркало не работает, остальное работает.

## Проверить

- `https://ru.w3battle.net` открывает сайт, в адресной строке остаётся ru.
- Вход через Battle.net возвращает на ru.w3battle.net.
- Заголовок `X-Mirror-Cache: HIT` у файлов `/assets/…` со второго раза.

## Правило для кода

Ссылки для браузера не строить на `https://w3battle.net/…`: брать адрес из
запроса (`url.origin`) или относительный путь. Иначе с зеркала они уведут на
Cloudflare. Боты, ресивер и W3Champions по-прежнему ходят на w3battle.net.
