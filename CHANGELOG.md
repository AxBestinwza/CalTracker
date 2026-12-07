# Changelog

## v0.6.3 — Staging
- Add 132 Thai everyday recipe estimates; 350 foods across 15 categories.
- Record assumed ingredient portions and calories, mark new entries as estimates.
- No changes to energy logic or storage keys; 500-entry target not yet reached.

## v0.6.2 — Staging
- Add 78 Thai food entries, total 218 foods across 15 categories.
- Keep existing food IDs, goal calculations, and storage keys unchanged.
- Document serving size, source and assumptions for new estimates.

## v0.6.1 — Staging
- Add 19 spicy salads and 17 grilled foods; 140 foods in 15 categories.
- Document source, serving and assumptions; all new values are estimates.
- No changes to energy calculation or storage keys.

## v0.6.0 — Staging
- Expand to 104 food entries and 13 categories with provenance and serving units.
- Add five goal presets and optional manual target; preserve historical snapshots and legacy backups.
- Show categories and frequent foods first; reject newly configured manual targets below 1,200 kcal/day.
- Goal estimates are illustrative; no guarantee of body-composition outcomes.

## v0.5.0 — Unreleased

- Add 56 food entries across 11 categories with serving details and sources; estimates explicitly marked.
- Add food search, favorites, frequent foods and persistent custom foods; allow decimals and per-entry calorie overrides.
- Replace fixed 1,500 kcal color threshold with daily goal-relative status and progress; weekly progress uses paired food/goal dates only.
- Preserve existing localStorage keys, historical totals and profile; add food preferences key and backup schema v4 (older backups supported).
- Update PWA cache version and README; no backend or cloud storage.

## v0.4.0
- Personal profile, BMR/TDEE, daily activity snapshots, daily/weekly goals and weekly energy reports.
