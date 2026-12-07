-- Lesson exercises: authored typed-answer items per concept, plus a bank
-- of missed items for later variation re-practice.
CREATE TABLE IF NOT EXISTS exercise (
  id TEXT PRIMARY KEY,             -- `${conceptId}:${familyId}#${variant}`
  concept_id TEXT NOT NULL REFERENCES concept(id),
  idx INTEGER NOT NULL,            -- base order within the lesson
  family_id TEXT NOT NULL,
  variant INTEGER NOT NULL DEFAULT 0,  -- 0 = base (lesson), 1..n = variations
  kind TEXT NOT NULL,              -- fill | translate
  scenario TEXT NOT NULL,
  prompt TEXT NOT NULL,
  answer TEXT NOT NULL,
  accept TEXT NOT NULL DEFAULT '[]',
  en TEXT,
  hint TEXT
);

-- Exercises the learner missed; mistake practice serves a variation and
-- clears the row on a correct answer.
CREATE TABLE IF NOT EXISTS exercise_miss (
  exercise_id TEXT PRIMARY KEY REFERENCES exercise(id),
  family_id TEXT NOT NULL,
  concept_id TEXT NOT NULL,
  misses INTEGER NOT NULL DEFAULT 1,
  last_missed_at INTEGER NOT NULL
);
