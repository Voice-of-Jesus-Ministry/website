# Arcade audit and expansion — 2026-11-30

Scope: arcade catalog and Star Match's round, practice and score flow.

## Findings and changes

| Priority | Finding | Result |
| --- | --- | --- |
| Medium | Star Match had a short 12-move round and open practice, but no longer score challenge or visible personal record. | Added a 24-move Marathon, separate persistent bests for each scored mode, and a clear round-complete result. The existing 12-move and practice modes remain available. |
| Low | The game catalog did not describe the scoring and replay path. | Updated the Star Match card to explain the Marathon and saved best. |

## Review notes

- Scores are stored only in this browser, validated before use and covered by mode-specific progression tests.
- If browser storage is unavailable, rounds still finish and the page explains that a new best could not be saved.
- Keyboard navigation and accessible tile selection continue to use the existing board controls.

## Verification

Verification: `npm run check` passed with TypeScript, 52 tests and the production build; `npm run lint` passed. Progression tests cover the 12/24 move limits, score validation, and separate mode records.
