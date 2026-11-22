-- An appeal: the player a report was decided against asks for the decision to be looked at
-- again, once per report. Another member of the staff than the one who decided the report
-- (and than the one who filed it) answers: the decision stands, or the appeal is granted.
ALTER TABLE web_mod_reports ADD COLUMN appeal_text TEXT NOT NULL DEFAULT '';
ALTER TABLE web_mod_reports ADD COLUMN appeal_at INTEGER;
ALTER TABLE web_mod_reports ADD COLUMN appeal_status TEXT CHECK(appeal_status IN ('open','granted','denied'));
ALTER TABLE web_mod_reports ADD COLUMN appeal_answer TEXT NOT NULL DEFAULT '';
ALTER TABLE web_mod_reports ADD COLUMN appeal_by TEXT REFERENCES web_users(id);
ALTER TABLE web_mod_reports ADD COLUMN appeal_decided_at INTEGER;
CREATE INDEX web_mod_reports_target ON web_mod_reports(target,id DESC);
