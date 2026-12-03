-- Spanish Star Path — initial schema
-- Content tables are owned by the content sync script (repo is source of truth).
-- State tables (card state, progress, attempts) are owned by the app.

CREATE TABLE IF NOT EXISTS vocabulary (
  id INTEGER PRIMARY KEY,
  term TEXT NOT NULL UNIQUE,
  translation TEXT NOT NULL,
  part_of_speech TEXT,
  example_sentence TEXT,
  tags TEXT NOT NULL DEFAULT '[]',
  added_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS vocab_card_state (
  vocab_id INTEGER PRIMARY KEY REFERENCES vocabulary(id),
  due INTEGER NOT NULL,
  stability REAL NOT NULL,
  difficulty REAL NOT NULL,
  elapsed_days INTEGER NOT NULL,
  scheduled_days INTEGER NOT NULL,
  reps INTEGER NOT NULL,
  lapses INTEGER NOT NULL,
  state INTEGER NOT NULL,          -- 0 new / 1 learning / 2 review / 3 relearning
  last_review INTEGER,
  uses_count INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS concept (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  kind TEXT NOT NULL,              -- conjugation | grammar | vocab-theme | idiom
  content TEXT NOT NULL,
  sort_key INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS concept_edge (
  from_concept TEXT NOT NULL REFERENCES concept(id),
  to_concept TEXT NOT NULL REFERENCES concept(id),
  PRIMARY KEY (from_concept, to_concept)
);

CREATE TABLE IF NOT EXISTS concept_progress (
  concept_id TEXT PRIMARY KEY REFERENCES concept(id),
  status TEXT NOT NULL,            -- locked | available | in_progress | mastered
  mastery REAL NOT NULL DEFAULT 0,
  completed_at INTEGER
);

CREATE TABLE IF NOT EXISTS sentence (
  id INTEGER PRIMARY KEY,
  text TEXT NOT NULL UNIQUE,
  translation TEXT NOT NULL,
  requires_vocab TEXT NOT NULL DEFAULT '[]',
  requires_concepts TEXT NOT NULL DEFAULT '[]'
);

CREATE TABLE IF NOT EXISTS exercise_attempt (
  id INTEGER PRIMARY KEY,
  kind TEXT NOT NULL,              -- reading | writing | review | checkpoint
  concept_id TEXT,
  payload TEXT NOT NULL,
  response TEXT,
  score REAL,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_vocab_due ON vocab_card_state(due);
CREATE INDEX IF NOT EXISTS idx_concept_edge_to ON concept_edge(to_concept);
