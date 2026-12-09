-- A report may name several offences (toxicity and leaving, say): all of them, as a JSON array, the
-- first also in `reason`. NULL: the one in `reason` alone (every report filed before).
ALTER TABLE web_mod_reports ADD COLUMN reasons TEXT;
