# Content Sources & Extraction Pipeline

How the books in `raws/` become draft material for the star path in `content/`. The pipeline is re-runnable and deterministic: raws are the immutable source, `content/extracted/` is derived data, `content/drafts/` is the editorial review surface.

## Sources and their roles

| Source (raws/) | Role | Notes |
| --- | --- | --- |
| Madrigal's Magic Key (epub) | Beginner on-ramp: cognate word-formation, starter vocab lists, first conversations | Clean epub HTML; 45 lessons |
| Gramática de uso del español A1-B2 (PDF) | Grammar spine — 126 units map to the concept nodes A1→B2 | Has an embedded OCR text layer (mediocre but usable) |
| Gramática de uso del español C1-C2 (PDF) | Advanced nodes C1→C2 | Scanned, no text layer — OCR'd with tesseract (`spa`, 200 dpi); 106 units extracted, TOC line for unit 47 recovered from body headings |

## Pipeline

```
raws/  ──extract──▶  content/extracted/<book>/{units,lessons}.json
                        │
                        ├── harvest ──▶  vocab-candidates.json (dictionary seed candidates)
                        │
                        └── source-map ─▶  content/drafts/source-map.json   (units → concepts + edges)
                                            content/drafts/lessons-draft.json (per-concept source excerpts)

content/drafts/ ──manual review──▶ content/graph.ts + content/lessons.ts (the live graph)
```

### Commands

```bash
npm run extract:madrigal   # epub → content/extracted/madrigal/
npm run extract:a1b2       # PDF text layer → content/extracted/gramatica-a1b2/
npm run extract:c1c2       # OCR (tesseract spa) + parse → content/extracted/gramatica-c1c2/
npm run harvest:vocab      # Madrigal tables → vocab-candidates.json
npm run content:drafts     # source-map.json + lessons-draft.json (curated mapping)
npm run extract:all        # everything above except the C1-C2 OCR
```

One-time setup for C1-C2 OCR: `curl -L -o /opt/homebrew/share/tessdata/spa.traineddata https://github.com/tesseract-ocr/tessdata_fast/raw/main/spa.traineddata`

## How units become concepts

`scripts/extract/build-source-map.mjs` contains the **curated mapping** — the only editorial decision encoded in the pipeline. Its shape:

- Each of the 126 A1-B2 units folds into exactly one concept node (coverage is asserted; the script fails if any unit is unmapped).
- Closely-related unit pairs merge into one node ("one concept per lesson" — e.g., comparative forms 15+16 → `comparative-adjectives`).
- The six v1 foundation nodes (`content/graph.ts`) absorb their matching units (ser/estar → `subject-pronouns-ser` / `estar-vs-ser`, etc.).
- Bands (the branches of the star) chain nodes in book order; a few cross-band edges encode the real pedagogy junctions (e.g., `preterite-vs-imperfect` requires both `preterite-irregulars` and `imperfect`).
- Every node carries a draft CEFR level for the map's visual grouping.

Current shape: **85 concepts, 83 edges**.

### Draft → live promotion (by hand)

1. Review an entry in `content/drafts/lessons-draft.json` (status `needs-authoring`).
2. Author the lesson (body, examples, `introducesVocab`) into `content/lessons.ts` and add the node + edges to `content/graph.ts` + `content/vocab.ts`.
3. Follow the normal content workflow (`docs/content-plan.md`): validate, sync, look at the map.

Do **not** auto-promote drafts. The extracted text is OCR raw material; lesson bodies must be rewritten, and `introducesVocab` must reference vocab that exists in the seed.

## Extraction quality caveats

- **A1-B2**: the embedded OCR layer garbles digits ("So" → 8o, "s" → 5) and splits words. The TOC parser therefore trusts the strict unit sequence, not OCR'd numbers, and units are sliced by book page (units are 2-page spreads). All 126 units verified to lead with their heading (a small divider-gap before the final "Otras cuestiones" section is auto-corrected).
- **C1-C2**: tesseract output is noisier. All 106 units extracted with page text; 6 headings couldn't be fuzzy-confirmed (OCR mangling) and 2 topic lines are garbled (units 47, 106) — the unit list and page anchors are reliable, body text needs cleanup before lesson authoring. The scan drifts from book page numbering mid-book, so each unit's page is found by window-searching for its heading, not by arithmetic.
- **Madrigal**: clean text; vocab tables harvest well (~1.2k candidate terms with gendered articles). Candidate terms still need translations + example sentences + dedup against the existing seed before entering the dictionary.

## Next steps (in order)

1. **C1-C2 source map**: extend `build-source-map.mjs` with a curated mapping of the 106 C1-C2 units (same band/edge process as A1-B2).
2. **Promote the first tranche**: author the first ~15 A1 nodes from `lessons-draft.json` into `content/` (graph + lessons + vocab), validate, sync, review the map in-app.
3. **Madrigal vocab curation**: review `vocab-candidates.json` (~1.2k terms), add translations/examples, dedupe against the seed; candidate feed for `vocab-theme` nodes.
4. **Madrigal lesson mapping**: lessons 1–5 word-formation categories map naturally onto `cognates-gender`; later lessons (irregular verb groups, pronouns, past tenses) provide examples + vocab for existing nodes.

## Non-goals

- No automated lesson generation from book text (copyright + quality: bodies are authored, sources are reference).
- No D1 sync for `content/extracted/` or `content/drafts/` — only curated `content/` gets synced.
