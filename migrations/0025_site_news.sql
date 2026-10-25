-- Site updates the team posts; the bell in the corner shows them to every visitor.
-- user_id is NULL for posts from the site itself (shown as the W3Ladder team).
CREATE TABLE web_news (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL,
  title TEXT NOT NULL CHECK(length(title) BETWEEN 1 AND 120),
  body TEXT NOT NULL CHECK(length(body) <= 4000),
  user_id TEXT REFERENCES web_users(id),
  created_at INTEGER NOT NULL,
  deleted_at INTEGER
);
CREATE INDEX web_news_room ON web_news(game_id, id DESC);
INSERT INTO web_news(game_id, title, body, user_id, created_at) VALUES('survival-chaos',
  'Обновление сайта: чат, эффекты ников, новости',
  '💬 Чат: смайлы с поиском (можно писать :огонь:), гифки и фото — кнопки 😊, GIF и 📎 рядом с полем ввода, а также вставка Ctrl+V и перетаскивание.
👥 Кто на сайте — теперь справа от чата. Ники владельца 👑, админов ⚡ и модераторов 🛡️ светятся.
✨ Команда сайта выдаёт игрокам цвет и эффект ника и теги: 🎥 Стример, 🎙️ Комментатор, 🏆 Чемпион, 💎 VIP и другие.
🔗 Адреса без #: w3ladder.net/ladder, w3ladder.net/player/… Старые ссылки тоже работают.
🔔 Новости сайта — здесь и в колокольчике в углу.

EN: chat emoji, GIFs and photos; the online list on the right; name effects and tags from the staff; clean links without #; site news in the bell.',
  NULL, CAST(unixepoch('now') AS INTEGER) * 1000);
