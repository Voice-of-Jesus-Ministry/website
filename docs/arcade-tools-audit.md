# Arcade and tools audit — 2026-11-29

Scope: the production website source in `Voice-of-Jesus-Ministry/website`, including arcade entry routes, guest progress, Quick Click, and study notes. Changes are prepared for review; local verification does not establish a production deployment.

## Findings and fixes

| Priority | Finding | Result |
| --- | --- | --- |
| High | When localStorage reads succeeded but writes failed, a later completed game replaced unsaved session results with the older stored record. | Merge session and stored best scores and bounded, deduplicated attempt history before recording the next result. Regression tests cover stale storage and repeated attempt IDs. |
| Medium | Quick Click polled every 40 ms even though its visible countdown changes once per second. | A cancellable timeout wakes at the next countdown, target spawn/expiry, or round end. Scoring, expiry checks, keyboard focus, and tab-switch completion stay intact. |
| Medium | Every notes keystroke performed a synchronous localStorage write. | A 300 ms typing-burst delay, with immediate flush on blur, backgrounding, pagehide, route cleanup, and confirmed clearing. Pending/error/saved states remain distinct; failed saves retain the downloadable draft. |
| Medium | Study notes had no direct link from the arcade or global footer. | Both entry points now expose the workspace; the tools route has its own title and description. |

## Verification

- `npm ci` completed using the existing lockfile.
- `npm run check` passed: TypeScript, 39 tests, and Next.js production build.
- Chromium exercised note typing (one storage write for a burst), reload, blur/pagehide flushing, text download, quota failure warnings, and continued availability of the draft.
- Quick Click keyboard mode focused its target; a hit, early finish, replay, and session-only best-score retention passed. No 40 ms game interval was installed.
- Hub crawl: five internal targets returned successful responses; five linked arcade/tools routes rendered at 390 px without page exceptions or horizontal overflow.

## Boundaries

Guest progress remains browser-local and best-score-based. Cross-tab storage events and explicit resets retain their existing behavior; simultaneous writes are not a transactional multi-user store. No account integration or server reward system is added. Full completion of every Matrix mission and production deployment verification remain separate checks.

## Gameplay accessibility follow-up

Star Match now uses one Tab stop with bounded arrow navigation, row Home/End and Ctrl+Home/End. Native Enter/Space selection remains available and instructions describe how to enter and leave the board. Chromium completed all 12 moves with hinted keyboard swaps, checked arrow bounds and Tab exit, then restarted at 390 px without exceptions or overflow. The latest `npm run check` passed TypeScript, 40 tests and the production build; `npm run lint` passed separately.
