-- Grammar-rule drills (content-synced from content/drills.ts): a critical
-- rule's mnemonic plus choice (ser/estar-style) and write items.
CREATE TABLE rule_drill (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  mnemonic TEXT NOT NULL,
  concept_ids TEXT NOT NULL,   -- JSON array of concept ids the rule lives in
  choice TEXT NOT NULL,        -- JSON array of choice items
  write TEXT NOT NULL          -- JSON array of write items
);
