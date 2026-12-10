-- A report naming both a chat offence and one in the game is answered with two punishments in one
-- decision, a mute and a ban, each on its own scale (the rules' §1): the second points to the first,
-- which is the report's punishment_id. NULL: a punishment of its own.
ALTER TABLE web_mod_punishments ADD COLUMN with_id INTEGER REFERENCES web_mod_punishments(id);
