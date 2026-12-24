# Voice of Jesus Ministry

Voice of Jesus Ministry is a registered nonprofit offering Bible study, outreach, and learning resources.

Live site: https://www.voiceofjesusministry.net

## Site and arcade

| Route | Function |
| --- | --- |
| `/` | Ministry introduction, feeding photos, and Bible study/recording links |
| `/bible-study/schedule` | Thursday 8 p.m. Eastern Bible study on Messenger |
| `/videos` | On-site lesson video and the Voice of Jesus Ministry YouTube channel |
| `/donate` | Giving options and Mission 2026 impact updates |
| `/gallery` | Mission 2026 photo gallery |
| `/arcade` | Shared guest practice dashboard |
| `/arcade/bible-quiz` | Ten questions with answer explanations and Scripture references |
| `/arcade/quick-click` | Twenty-second star-catching challenge with pointer and keyboard modes |
| `/arcade/star-match` | Untimed 12-move match-three puzzle with hints and cascades |
| `/arcade/matrix-of-conscience` | Seven-chapter campaign with Scripture quizzes and mission upgrades |
| `/tools` | Browser-saved study notes and text download |
| `/account` | Guest progress summary and reset |
| Blog navigation | Links directly to https://voiceofjesusnet.blogspot.com/ |
| `/privacy` | Storage, privacy, and external-link disclosure |

Bible Quiz and Quick Click contribute up to 100 practice XP each (200 total). Matrix saves campaign progress separately in the browser. Star Match scores apply to the current round.

## Run and verify

Requires Node 24.x. CI and Vercel use Node 24.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For production verification:

```sh
npm run check
npm start
```

`check` runs TypeScript, gameplay/progress regression tests, and the production build. The CI workflow runs build, lint and tests; the Website quality workflow runs typecheck and `npm audit --omit=dev --audit-level=high`. Dependabot proposes weekly package and GitHub Actions updates.

## Deployment

See [deployment instructions](docs/deployment.md). Repository documentation identifies a Vercel `website` project in the `amazinggrace` team. The ministry also has a published [ChatGPT Site](https://voice-of-jesus-ministry.gulfnexus.chatgpt.site). Confirm the active deployment and domain settings before changing hosting or DNS.

The site runs without environment variables. Giving options on `/donate` appear when their `STRIPE_DONATION_LINK_*` variable is set in Vercel; checkout happens on Stripe or PayPal, and no payment details reach this site. `MINISTRY_IRS_501C3_VERIFIED` controls the tax-exempt wording. Before enabling real integrations, add authenticated server endpoints, encrypted token storage, revocable authorization, provider allowlists, usage controls, and server-owned scores/rewards. Never collect provider keys in browser storage.

## Audit and next steps

- [Current repository audit](docs/repository-audit.md)
- [Migration decision and source findings](docs/migration-audit.md)
- [Source file and exact-duplicate inventory](docs/source-inventory.json)
- [License and source attribution](THIRD_PARTY_NOTICES.md)

The [Matrix campaign guide](docs/matrix-campaign.md) describes missions, quiz points, and local saves.

## Ministry links

- Website: https://voiceofjesusministry.net
- Recordings: https://www.youtube.com/@VoiceofJesusMinistry
- Bible study: Thursdays at 8 pm Eastern
- Community: https://m.me/cm/AbYwya7_jv6a4Y_v/?send_source=cm%3Acopy_invite_link

Application source is GPL-3.0; see `LICENSE` and `THIRD_PARTY_NOTICES.md`. Ministry branding and separately authored content retain their existing ownership.
