# CalTracker QA & release protocol

Baseline: v0.4.0 / main at e33d094ac4f82a599e588b0348f88187ba0695c8 (2026-12-05).
This setup does not change application code or the production version.

## Branch policy
- main: production only. No direct commits or force pushes. Project Owner must explicitly approve each merge to main.
- develop: integration. Create feature/* or fix/* from current develop; review changes and test before integration.
- Before work, verify current main/develop heads, open PRs and potential conflicts. Never overwrite existing work.
- Release PR: develop -> main, with change summary, test evidence, known limitations, data compatibility, rollback plan and matching versions. No auto-merge.

## Automated baseline
Run Node.js 24 (no npm dependencies): `node --test tests/baseline.test.cjs`.
CI is test-only; it does not publish GitHub Pages.
The baseline covers script syntax, manifest/cache asset existence, version agreement, formula variants, validation, TDEE snapshots, legacy activity records, weekly goals, daily sums and week boundaries. It extracts existing application functions from inline JavaScript; if refactored, update extraction and verify tests still exercise production logic. It does not simulate a full browser, real storage, or service worker lifecycle.

## Browser regression checklist (not yet executed)
Serve the develop checkout locally: `python -m http.server 8000`; open http://localhost:8000 in a dedicated test browser profile. Do not reuse real personal data or the production origin.
- [ ] Desktop Chrome: profile, all activity options, food selections, quantities, add/remove and refresh.
- [ ] Android Chrome and iOS Safari: touch controls, narrow layout, PWA installation.
- [ ] Input boundaries: empty, negative, invalid, large, decimal; age 19 and 78; both formula variants.
- [ ] Daily/weekly goal modes; Monday/Sunday and year changes; missing food/activity must not be treated as zero intake.
- [ ] Change profile: prior recorded day must keep its snapshot unless explicitly edited.
- [ ] Legacy localStorage fixture (v0.3-era) survives update; export/import round trip preserves entries, profile and goals.
- [ ] Malformed JSON import: verify rejection without changing stored data; cancel replacement; invalid and extreme values.
- [ ] Storage blocked/full: visible warning and no silent claim that data was saved.
- [ ] PWA: install online, reopen offline, reconnect/update, verify cache version and history preservation.
- [ ] Accessibility: keyboard, focus, text contrast, non-color status cues.
- [ ] Check browser console and failed requests.

Record OS/browser/version, commit SHA, case ID, expected/actual, evidence, and status PASS/FAIL/NOT RUN. Never count unexecuted cases as passes.

## Release gate
1. All relevant automated and manual tests pass, or documented noncritical limitations receive explicit Owner approval. Data loss, serious calculation errors and critical security issues block release.
2. Back up test data; maintain existing storage keys and format compatibility. Test migration/rollback on synthetic fixtures.
3. Update application version, README, CHANGELOG and service worker cache version together for application releases.
4. Open PR; attach test results, risks, and rollback plan. Wait for explicit Owner approval.
5. After approved merge, verify Pages deployment, version and basic smoke flow. No manual clearing of production site data.

## Rollback
Record the last known-good main commit before release. If a release breaks, create a revert branch/PR for the approved release commit(s), test with existing-format and new-format fixtures, and obtain Owner approval before merging. Deploy through the normal Pages process; verify service worker refresh and history retention. Reverting code alone cannot reverse a destructive storage migration; never clear user localStorage. If migration is not backward compatible, plan a compatible recovery path before release. Keep export backups private.
