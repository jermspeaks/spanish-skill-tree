-- Reading progress for graded readers (chapter reached per story).
CREATE TABLE IF NOT EXISTS reading_progress (
  story_id TEXT PRIMARY KEY,
  chapter INTEGER NOT NULL DEFAULT 1,
  updated_at INTEGER NOT NULL
);
