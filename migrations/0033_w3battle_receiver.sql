-- The w3battle.net DNS receiver (and the operator's own host bot) registers its
-- ingestion key. Only the SHA-256 of the token is stored; the token itself was
-- generated on the receiver VPS and never left it. It relays the map's receipts
-- for every host bot, as the receiver key did before the move.
INSERT INTO ingestion_keys(id,token_hash,relays_receipts)
  VALUES('w3battle-receiver','de27c15044d8ab8722f6536253d787b7dd64b95213abe0bcb1da1d868af504ca',1);
