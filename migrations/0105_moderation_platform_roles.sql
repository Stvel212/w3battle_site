-- A member of the staff may moderate one platform only: 'w3c' (W3Champions) or 'bnet'
-- (Battle.net, W3Battle's games); NULL, both. The admins and the owner set it in the Team tab.
ALTER TABLE web_users ADD COLUMN mod_platform TEXT CHECK(mod_platform IN ('w3c','bnet'));
