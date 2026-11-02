-- Retain the most recently inserted vote for each account.
DELETE FROM web_tier_likes WHERE rowid NOT IN (SELECT MAX(rowid) FROM web_tier_likes GROUP BY user_id);
CREATE UNIQUE INDEX web_tier_likes_one_per_user ON web_tier_likes(user_id);
