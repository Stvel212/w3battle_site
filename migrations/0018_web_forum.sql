CREATE TABLE web_forum_categories (
  game_id TEXT NOT NULL,
  id TEXT NOT NULL,
  title_ru TEXT NOT NULL,
  title_en TEXT NOT NULL,
  position INTEGER NOT NULL,
  PRIMARY KEY(game_id,id)
);
CREATE TABLE web_forum_sections (
  game_id TEXT NOT NULL,
  id TEXT NOT NULL,
  category_id TEXT NOT NULL,
  title_ru TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_ru TEXT NOT NULL,
  description_en TEXT NOT NULL,
  icon TEXT NOT NULL,
  read_only INTEGER NOT NULL DEFAULT 0 CHECK(read_only IN (0,1)),
  position INTEGER NOT NULL,
  PRIMARY KEY(game_id,id),
  FOREIGN KEY(game_id,category_id) REFERENCES web_forum_categories(game_id,id)
);
CREATE TABLE web_forum_topics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL,
  section_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES web_users(id),
  title TEXT NOT NULL,
  search_title TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  pinned INTEGER NOT NULL DEFAULT 0 CHECK(pinned IN (0,1)),
  locked INTEGER NOT NULL DEFAULT 0 CHECK(locked IN (0,1)),
  revision INTEGER NOT NULL DEFAULT 0,
  creation_key TEXT NOT NULL UNIQUE,
  UNIQUE(game_id,id),
  FOREIGN KEY(game_id,section_id) REFERENCES web_forum_sections(game_id,id)
);
CREATE INDEX web_forum_topics_section ON web_forum_topics(game_id,section_id,pinned,id);
CREATE TABLE web_forum_posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL,
  topic_id INTEGER NOT NULL,
  user_id TEXT NOT NULL REFERENCES web_users(id),
  text TEXT NOT NULL,
  search_text TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  edited_at INTEGER,
  edited_by TEXT REFERENCES web_users(id),
  revision INTEGER NOT NULL DEFAULT 0,
  mutation_key TEXT NOT NULL UNIQUE,
  FOREIGN KEY(game_id,topic_id) REFERENCES web_forum_topics(game_id,id) ON DELETE CASCADE
);
CREATE INDEX web_forum_posts_topic ON web_forum_posts(game_id,topic_id,id);
CREATE INDEX web_forum_posts_recent ON web_forum_posts(game_id,created_at DESC,id DESC);
CREATE INDEX web_forum_posts_author ON web_forum_posts(game_id,user_id);
CREATE TABLE web_forum_cooldowns (
  game_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES web_users(id),
  kind TEXT NOT NULL CHECK(kind IN ('topic','reply')),
  last_at INTEGER NOT NULL,
  PRIMARY KEY(game_id,user_id,kind)
);
CREATE TABLE web_forum_config (
  game_id TEXT PRIMARY KEY,
  revision INTEGER NOT NULL DEFAULT 0,
  mutation_key TEXT
);

INSERT INTO web_forum_config(game_id) VALUES('survival-chaos'),('global');
INSERT INTO web_forum_categories VALUES
 ('survival-chaos','main','Общее','General',0),
 ('survival-chaos','game','Survival Chaos','Survival Chaos',1),
 ('survival-chaos','site','Рейтинг и сайт','Ladder & site',2),
 ('survival-chaos','misc','Разное','Other',3);
INSERT INTO web_forum_categories
 SELECT 'global',id,title_ru,title_en,position FROM web_forum_categories WHERE game_id='survival-chaos';
INSERT INTO web_forum_sections VALUES
 ('survival-chaos','news','main','Новости и объявления','News & announcements','Новости сайта, сезоны, турниры и призы','Site news, seasons, tournaments and prizes','news',1,0),
 ('survival-chaos','rules','main','Правила','Rules','Правила рейтинга, форума и чата','Ladder, forum and chat rules','rules',1,1),
 ('survival-chaos','talk','main','Общение','Community','Обо всём, что связано с игрой и сообществом','Anything about the game and community','talk',0,2),
 ('survival-chaos','guides','game','Гайды и тактики','Guides & tactics','Как играть за расы, сборки бонусов и ульт','Race play, bonus and ultimate builds','guide',0,0),
 ('survival-chaos','balance','game','Расы и баланс','Races & balance','Обсуждение баланса и версий карты','Balance and map versions','balance',0,1),
 ('survival-chaos','replays','game','Разбор игр и реплеи','Game reviews & replays','Делитесь играми, просите совета','Share games, ask for advice','replay',0,2),
 ('survival-chaos','reports','site','Жалобы на игроков','Player reports','Ливы, абуз, неспортивное поведение. Указывайте номер игры','Leavers, abuse, unsportsmanlike play. Include the game number','report',0,0),
 ('survival-chaos','bugs','site','Ошибки и предложения','Bugs & ideas','Что сломалось на сайте или в боте и что добавить','What is broken on the site or bot and what to add','bug',0,1),
 ('survival-chaos','offtop','misc','Оффтоп','Off-topic','Всё, что не про игру','Everything else','offtop',0,0);
INSERT INTO web_forum_sections
 SELECT 'global',id,category_id,title_ru,title_en,description_ru,description_en,icon,read_only,position
 FROM web_forum_sections WHERE game_id='survival-chaos';
