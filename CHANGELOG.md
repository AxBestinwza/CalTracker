# Changelog

## v0.5.1 — 2026-12-05

- Remove fixed fallback TDEE values when profile is missing; preserve saved historical estimates and refresh today's legacy estimate once.
- Simplify activity choices, profile and weekly summaries; add emoji to all food categories.
- Preserve production storage keys and scope; update cache to v0.5.1.
- Known limitations: TDEE estimates only, profile ages 19–78, custom calorie targets are user-entered (not recommendations); real-device PWA testing pending.

## v0.5.0

- Add 56 food entries across 11 categories with serving details and sources; estimates explicitly marked.
- Add food search, favorites, frequent foods and persistent custom foods; allow decimals and per-entry calorie overrides.
- Replace fixed 1,500 kcal color threshold with daily goal-relative status and progress; weekly progress uses paired food/goal dates only.
- Preserve existing localStorage keys, historical totals and profile; add food preferences key and backup schema v4 (older backups supported).
- Update PWA cache version and README; no backend or cloud storage.

## v0.4.0
- Personal profile, BMR/TDEE, daily activity snapshots, daily/weekly goals and weekly energy reports.
