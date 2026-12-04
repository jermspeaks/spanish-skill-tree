-- Track where each FSRS card came from and when it was created, so the
-- vocabulary builder can enforce its daily intake limit (only builder-
-- created cards count against the daily cap).
ALTER TABLE vocab_card_state ADD COLUMN source TEXT NOT NULL DEFAULT 'seed';
ALTER TABLE vocab_card_state ADD COLUMN created_at INTEGER NOT NULL DEFAULT 0;
