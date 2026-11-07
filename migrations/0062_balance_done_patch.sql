-- The patch a done proposal went into ("1.60"), shown with its Done mark and as a label
-- on its Trello card; the label last put on the card, to take it off when the patch changes.
ALTER TABLE web_balance_proposals ADD COLUMN done_patch TEXT NOT NULL DEFAULT '';
ALTER TABLE web_balance_proposals ADD COLUMN trello_patch_label TEXT;
