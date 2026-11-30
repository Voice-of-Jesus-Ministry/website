# Arcade audit and expansion — 2026-11-30

Scope: arcade catalog and Star Match's round, practice and score flow.

## Findings and changes

| Priority | Finding | Result |
| --- | --- | --- |
| Medium | Star Match had a short 12-move round and open practice, but no longer score challenge or visible personal record. | Added a 24-move Marathon, a persistent local personal best and a clear round-complete result. The existing 12-move and practice modes remain available. |
| Low | The game catalog did not describe the scoring and replay path. | Updated the Star Match card to explain the Marathon and saved best. |

## Review notes

- Scores are stored only in this browser and are validated before use.
- If browser storage is unavailable, rounds still finish and the page explains that a new best could not be saved.
- Keyboard navigation and accessible tile selection continue to use the existing board controls.

## Verification

Verification: `npm run check` and `npm run lint` passed: TypeScript, 10 test suites, production build and 25 exported-page checks. Next uses its TypeScript API path because the CLI emitted empty `--showConfig` output when spawned in this workspace. CI and production deployment remain pending.
