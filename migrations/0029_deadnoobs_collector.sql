-- A second hosting bot registers its own ingestion key. Only the SHA-256 of the
-- token is stored, so the secret never leaves the machine that generated it.
INSERT INTO ingestion_keys(id,token_hash)
  VALUES('deadnoobs-bot','efdd1ed0297554c80127a09ce75380dbdde4ceb8bf5b133c454749cbd8ba6648');
