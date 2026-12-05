-- Gender for nouns (m / f), so the reader can record and display it.
-- Seed vocabulary derives this from the article in the term ("el libro").
ALTER TABLE vocabulary ADD COLUMN gender TEXT;
