# PROGRESS

Deadline: **Tue 8 Dec 2026, 11:59am** (official T&C 9.1). Live link: https://laundry-hackaton-1.web.app
Redeploy: `firebase deploy --only hosting,database`

## Done
- 2 Dec: `index.html` with fake data. 3 block tabs (A/B/C), 3 washers + 1 dryer each, 4 states, live countdown from `endsAt`.
- 2 Dec: Buttons work locally (written by ILMU, reviewed + browser-tested by Claude). Start (asks name once, 30/45 min), Done, Report broken (confirm), Fixed. Names HTML-escaped.
- 2 Dec: Firebase live: rules published, tested Start/Report/rate limit (10 s), cross-tab sync, cheats denied (no-auth, 2h cycle, extra field, bad block).
- 2 Dec: Dark mode (auto + toggle, saved). ILMU wrote, Claude tested.
- 2 Dec: DEPLOYED to Firebase Hosting. Live Start tested.
- 2 Dec: Queue (Notify me, #N in line, 5-min claim, Reserved for X, stale >3h ignored). Tested with 2 users. DEPLOYED.
- 2 Dec: Modes: washer 30/45/60 min Cold/Warm/Hot, dryer 45/60/90 min Low/Medium/High, bottom-sheet picker. Fixed sheet-always-visible bug. DEPLOYED.
- 2 Dec: SEO/polish: meta desc, OG image, canonical, favicon, JSON-LD, custom 404, robots.txt, sitemap.xml, llms.txt. Zero console errors. DEPLOYED.
- 2 Dec: Design cleanup by ILMU (left header, SVG theme icon, one button style, segmented options, 3-colour palette). Light badge contrast fixed by ILMU (now >= 7:1). DEPLOYED.
- 2 Dec: Obsidian vault in `vault/` (open as vault; `Project Map.canvas` for presenting). `AI_TOOLS.md` logs all non-ILMU code.
- 2 Dec: Hilmi (teammate) testing on the live site and gathering residents to try it.
- 2 Dec: Built from Hilmi's suggestions (teammate): owner-only pick-up for 10 min, 3-min warning (banner, vibrate, notification), 1 running washer + 1 dryer per person, broken reason picker, usage counter in footer, per-block links (?block=1/2/3) + remembers block. Rules updated. Tested live incl. 6 attacks (all refused). DEPLOYED.
- 2 Dec: Fixed bug live since 2 Dec: saved temperature followed the time choice.
- 2 Dec: Skipped from Hilmi's list: student ID login (privacy/PDPA), payment (machines already take TNG). Note: Hilmi is on the team, so his use does NOT count as Real User proof (T&C section 2). Need residents outside the team.
- 2 Dec: Dahlia added (college switch, per-block machine counts, ids w1-w4/d1-d2, links ?block=T1..D3). Renamed Kolej Laundry. Tested live: buttons, limits, 3-person queue on 2 dryers, invalid ids refused. DEPLOYED.
- 2 Dec: Demo practice block (?block=DEMO): 1/2/5-min cycles, no one-machine limit, not counted in usage stats. Tested live. DEPLOYED. Note: usage counter so far includes our own tests.
- 4 Dec: Photo on broken reports (shrunk on phone, ~25-140 KB, stored in DB, thumbnail + full view, cleared on Fixed/Start). Rules tested (non-JPEG, too big, fake check, other uid all refused). DEPLOYED.
- 4 Dec: AI photo check built (worker/, ilmu-vision-v1.3 -> glm-5.3 fallback, tested API directly) but NOT live: Cloudflare was degraded, login failed. To switch on: wrangler login, cd worker, wrangler deploy, wrangler secret put ILMU_API_KEY (user pastes key), then set CHECK_URL in index.html. If not done by Sat 5 Dec night, stay photo-only.
- 4 Dec: Matched real machines from laundry-room photos: washer fixed 30 min (RM3) with panel settings Normal Hot/Normal Warm/Perm Press Warm/Delicates Cold; dryer 45/90 min, Low 38°C/Medium 62°C/High 78°C with fabric tips. Design pass: free-machines summary line, Washers/Dryers headings, small Report broken link, quieter college switch, new footer. Contrast >= 5.5:1. DEPLOYED.
- 4 Dec: First outside use seen: Dahlia 1 Washer 1 reported 'Door stuck' + 1 real cycle. Ask Hilmi who, get consent + quote.
- 5 Dec: SECURITY: found stored XSS via photo field (rules only checked prefix). Fixed in rules (pure base64 only, tested: payload refused, real photo OK) + page (validated/escaped src, viewer built with DOM; ILMU audited all innerHTML). Added security headers (CSP, nosniff, X-Frame-Options DENY, HSTS, Referrer/Permissions-Policy), tested on a preview channel first. Compatibility: color-mix/inset fallbacks, noscript + nomodule messages. DEPLOYED, console clean.
- 2 Dec: ILMU CLI set up: config in `~/.ilmu/cli/config.json`.

## Plan (day by day)
| Day | Date | Work | Done when |
|---|---|---|---|
| 1 | Wed 2 Dec | Queue + modes + SEO: DONE | Live |
| 2 | Thu 3 Dec | **Real users** in laundry room (friends + block mates), phones on mobile data. Collect proof. Fix bugs. Check submission format. | Bug list empty or known; rules read |
| 3 | Fri 4 Dec | Polish: light-mode badge contrast, "offline / reconnecting" notice, empty/first-visit help text. Optional: browser notification when your turn comes. | Polished on phone |
| 4 | Sat 5 Dec | QR code poster (print A5). Ask college/block office permission to stick it up. Screenshots. | Poster printed |
| 5 | Sun 6 Dec | **Feature freeze.** Record demo video with a real user. Write submission + README. | Draft written |
| 6 | Mon 7 Dec | Full test on live link from phone on mobile data. Bug fixes only. Submit early if form allows edits. | Submitted / ready |
| 7 | Tue 8 Dec | Buffer morning. Final submit **before 12:00**. | Submitted |

## Judging (official, final)
- Working product 40% · Real user used it 30% · Creativity 20% · Demo video 10%.
- ILMUcode = main build tool. Any other AI coding use must be logged in `AI_TOOLS.md`.
- So: get REAL users this week and keep proof (screenshots, short quotes, photo of QR in use).

## Risks
- Submission format still not checked (Thu 3 Dec).
- ILMU API key billing: unknown if it uses the 700M token plan or pay-as-you-go. Check usage page.
- Posting QR in hostel needs permission.
- Prankster can clear browser data to get a new anonymous ID and bypass the 10 s limit. Acceptable for now; mention in write-up.
- Free plan limits (Spark): verify before demo if many users expected.

## Broken / open
- Sharing (organisers 4 Dec): use "Anyone with the link can view" for video/proof links. Private Drive -> hackathon@ilmu.ai after 2pm Mon 7 Dec.
- TODO (before 8 Dec): push repo to user's GitHub. User creates empty repo + copies noreply email (Settings > Emails), then Claude rewrites commit email and pushes.
- Dahlia: D1 4w+2d, D2A 3w+1d, D2B 3w+2d, D3 3w+1d.
- If `firebase deploy` says "Failed to get instance details", retry later or deploy `--only hosting`.
- Blocks: Tualang 1, 2, 3 (data keys A/B/C).
- API key was pasted in chat: rotate it.
