# Мониторинг w3battle

Две независимые проверки шлют сообщения в Discord через вебхук (один и тот же или разные).
В сообщении указано, откуда оно: `[Hetzner]` или `[Cloudflare]`.

| Откуда | Что проверяет | Как часто | Когда пишет |
|---|---|---|---|
| Сервер Hetzner 2.29.157.97 (`server/`) | https://w3battle.net/, `/v1/matches?limit=1`, https://ru.w3battle.net/, DNS-приёмник на 2.29.157.97:53 | каждую минуту | после 3 неудач подряд (~3 мин), и один раз при восстановлении |
| Cloudflare, воркер `w3battle-uptime` (`worker/`) | https://ru.w3battle.net/ и DNS-приёмник через резолвер Cloudflare; сайт — только для пометки «дело в сайте» | каждые 2 минуты | после 2 неудач подряд (~4 мин), и один раз при восстановлении |

Сервер следит за сайтом; Cloudflare следит за сервером (если сервер выключен целиком, об этом напишет Cloudflare).
Если Discord не принял сообщение, оно отправляется снова при следующей проверке.

Сообщения — карточки с заголовком 🖥️ Hetzner или ☁️ Cloudflare и цветной полосой:
- красная — «Не отвечает»; упоминает пользователя Discord, если задан его числовой ID (`W3BATTLE_UPTIME_PING` на сервере, `UPTIME_PING` в `vars` воркера);
- зелёная — «Снова работает»;
- оранжевая — тест или запуск, а также у Cloudflare «зеркало не отвечает, но и сам сайт тоже» (о сайте красным пишет Hetzner).

## Сервер

Установка (из папки `server/` на сервере, под root): `sh install.sh`.
Вебхук — файл `/etc/w3battle-uptime.env` (права 600), его пишет владелец:

    W3BATTLE_UPTIME_WEBHOOK=https://discord.com/api/webhooks/...

- Проверить без сообщений: `python3 /opt/w3battle-uptime/w3battle-uptime.py --check`
- Тестовое сообщение: `systemd-run --wait --pipe -p EnvironmentFile=/etc/w3battle-uptime.env -p DynamicUser=yes /usr/bin/python3 /opt/w3battle-uptime/w3battle-uptime.py --test` (с `--test --test-colors` — ещё красный и зелёный образцы)
- Журнал: `journalctl -u w3battle-uptime.service -n 50`

## Cloudflare

    npx.cmd wrangler deploy -c ops/uptime/worker/wrangler.jsonc
    npx.cmd wrangler secret put UPTIME_DISCORD_WEBHOOK -c ops/uptime/worker/wrangler.jsonc

Всегда с `-c`: без него wrangler выложит основной сайт. Первая проверка после ввода вебхука
присылает «мониторинг запущен». Состояние — в KV `w3battle-uptime` (ключ `state`).
Тест трёх цветов: `npx.cmd wrangler kv key put test 1 --namespace-id=82712bf5a569429fb2bd711524e028ca --remote` — придёт при следующей проверке.
После первой выкладки cron не запускался, пока триггер не выложили ещё раз:
`npx.cmd wrangler triggers deploy -c ops/uptime/worker/wrangler.jsonc`.

## Как выключить

- Сервер, на время: `systemctl disable --now w3battle-uptime.timer` (включить обратно: `systemctl enable --now w3battle-uptime.timer`).
- Сервер, совсем: то же, затем `rm /etc/systemd/system/w3battle-uptime.* /etc/w3battle-uptime.env && rm -r /opt/w3battle-uptime && systemctl daemon-reload`.
- Cloudflare, на время: в панели Workers → `w3battle-uptime` → Settings → Triggers удалить Cron (или убрать `triggers` из `wrangler.jsonc` и выложить заново).
- Cloudflare, совсем: `npx.cmd wrangler delete -c ops/uptime/worker/wrangler.jsonc`, затем удалить KV-namespace `w3battle-uptime` в панели.
- Только сообщения: удалить вебхук в настройках канала Discord — обе проверки замолчат.
