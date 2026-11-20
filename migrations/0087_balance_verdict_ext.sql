-- Extra developer marks (cancelled, rejected, ...). They keep verdict='wontfix' for the CHECK; the exact mark is here.
ALTER TABLE web_balance_proposals ADD COLUMN verdict_ext TEXT;
