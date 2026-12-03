-- Phase 4: ts-fsrs cards include a learning_steps field; store it.

ALTER TABLE vocab_card_state ADD COLUMN learning_steps INTEGER NOT NULL DEFAULT 0;
