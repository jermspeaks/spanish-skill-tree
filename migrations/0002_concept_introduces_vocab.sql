-- Phase 3: persist lesson extras on the concept row, so the lesson page
-- and later checkpoint generation work without re-running the bundle.

ALTER TABLE concept ADD COLUMN introduces_vocab TEXT NOT NULL DEFAULT '[]';
ALTER TABLE concept ADD COLUMN examples TEXT NOT NULL DEFAULT '[]';
