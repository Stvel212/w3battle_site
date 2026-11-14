-- A comment in a proposal's discussion may answer another: "n:<comment id>" for a comment,
-- "v:<battletag>" for the reason given with that helper's vote. Only a new empty column:
-- every comment there is stays as it is, answering no one.
ALTER TABLE web_balance_comments ADD COLUMN reply_to TEXT CHECK(reply_to IS NULL OR length(reply_to) <= 80);
