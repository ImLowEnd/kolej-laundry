# Where we used a tool other than ILMUcode

ILMUcode is the main build tool. This log lists every piece of **code** written by another AI tool (Claude Code), with what we were trying to do and why ILMUcode wasn't used for it at the time. Planning, README, demo script and notes are non-code work and not listed.

## ILMUcode wrote (main features)
- Working buttons: Start, Done, Report broken, Fixed, name prompt, HTML escaping.
- Firebase connection: anonymous sign-in, live data, server clock, multi-path writes, error banner.
- Dark mode with toggle.
- Waiting line: join/leave, turn logic, 5-minute claim, "Reserved for", auto-remove expired entry.
- Cycle modes and temperature picker.
- Design cleanup (one button style, segmented options, left-aligned header, 3-colour palette).

## Claude Code wrote (and why)
| Date | Code | What we were trying to do | Why not ILMUcode at the time |
|---|---|---|---|
| 2 Dec | First static `index.html` with fake data | Get a visible starting page in minutes | ILMUcode's command-line tool wasn't working yet (sign-in failed with "fetch failed"; fixed later with an API key config) |
| 2 Dec | `database.rules.json` (security rules), incl. queue and temperature rules | Rate limit, validation, anti-prank | Security-critical; written by the reviewing tool so rules and client code were checked independently |
| 2 Dec | Fix: subscribe to database only once | Bug found in review of ILMUcode's Firebase code | One-line fix during review; faster than a new ILMUcode run |
| 2 Dec | Fix: show error instead of endless "Loading..." | Same review | Same |
| 2 Dec | Fix: ignore queue entries older than 3 h | Stale entries would hold machines forever | Same |
| 2 Dec | Fix: hide the cycle picker when closed (CSS) | Picker panel was always visible on screen | Same |
| 2 Dec | `<head>` meta/OG/canonical/JSON-LD tags | Link previews, search, polish | ILMUcode was busy editing `index.html`; avoided two tools editing one file |
| 2 Dec | `404.html`, `robots.txt`, `sitemap.xml`, `llms.txt`, `favicon.svg`, `og.png` (Python/Pillow) | Site polish basics | Done in parallel while ILMUcode built the queue |
| 2 Dec | Rules for owner-only pick-up, one-machine limit, broken reasons, usage counter, and the read rule for your own limit slot | Enforce my teammate Hilmi's suggestions on the server so they can't be bypassed | Security-critical; rules kept with the reviewing tool, as before. ILMUcode wrote all the matching page code |
| 2 Dec | Rules for Dahlia blocks and the new machine ids (w1-w4, d1-d2) | Server-side checks for the new layout | Same as the other rules. ILMUcode wrote the page changes |
| 2 Dec | Rules: allow the DEMO block and skip the one-machine limit there | Practice area for testers and judges | Same as the other rules. ILMUcode wrote the page changes |
| 4 Dec | Rules for report photos (`photos/`) | Size/type limits and owner checks for photos | Same as the other rules. ILMUcode wrote the Worker and the page code |
| 4 Dec | Rules: accept the real washer settings (normal-hot, normal-warm, perm-warm, delicate-cold) | Match the real machine panel | Same as the other rules. ILMUcode wrote all page changes, incl. the design pass |
| 5 Dec | Rule fix: photo field must be pure base64 JPEG (closed a stored-XSS hole) | Security bug found in review | Urgent server-side fix; ILMUcode fixed the page side |
| 5 Dec | Security headers in `firebase.json` (CSP, nosniff, frame, HSTS, referrer, permissions) | Harden the live site | Hosting config, tested on a preview channel before going live |
| 5 Dec | Rule: photo paths must use a real block and machine id; stale-doc fixes (404 title, sitemap date, llms.txt, PROGRESS, vault) | Consistency check before submission | Rules and docs; ILMUcode fixed the summary plural in the page |
| 5 Dec | Cache-Control headers in `firebase.json` (page always re-checked, images cached 7 days) | Phones were showing an old page after deploys | Hosting config; ILMUcode wrote the page performance changes |
| 5 Dec | New address kolej-laundry.web.app: second hosting site in `firebase.json`, links in page meta/sitemap/robots/llms/README swapped, `og.png` regenerated, Worker allows the new origin | More professional web address; old one kept working | Mechanical URL swap and config |
| 6 Dec | Rules for "Someone's using it" (`other: true`: no limit slot, anyone may correct it) | Board stays right when a resident uses a machine without the app | Same as the other rules. ILMUcode wrote the page code for this and for "Updated X ago" |
| 6 Dec | Photo check moved from Cloudflare to Vercel: `CHECK_URL` set in `index.html`, CSP `connect-src` allows the Vercel address, `vercel/` kept off Firebase Hosting | Cloudflare login kept failing, so the AI photo check was never live | Two config lines. ILMUcode wrote the Vercel function (`vercel/api/check.js`) |
| 6 Dec | In `vercel/api/check.js`: a log line with ILMU's status code, and a stricter prompt (blank/dark/blurry photo means "none", never guess a fault) | Found the wrong-key 401 from the logs; a blank test image made the model invent a fault | Small debugging fixes while testing the live function |
| 6 Dec | BM/EN switch review fixes: Malay wording (e.g. "Baju Halaman" -> machine panel names kept in English, "you" -> "anda"), summary number shown twice, "Practice" tab not translated or refreshed on switch | Bugs and wording found while testing every state in both languages | Small fixes during review. ILMUcode built the switch and the translations (114 keys) |
| 6 Dec | Finished machine counts as free 60 min after its cycle ends if nobody pressed Done (`displayState`), and the waiting line uses the time it really went free (`freeSinceOf`) so the next person's 5-minute turn isn't already expired | Bug found in the final repo check: a forgotten "Done" left a machine "Finished" forever, so the summary said 0 free and the queue stalled | Small fix in the last review, ILMUcode not needed for ~15 lines |
| 6 Dec | Visual upgrade review fixes: progress bar gets its starting width when a card is built (`progressPct`), so it doesn't restart from 0 on every update; logo and machine icons redrawn with a control-panel line so they read as a washer, not a camera | Bugs found while testing ILMUcode's redesign | Small fixes during review. ILMUcode wrote the redesign (icons, hero summary, pill tabs, progress bar, animations) |
| 7 Dec | Animation review fixes: a `--card-shadow-hover` variable so the hover shadow is not lighter than the normal one in dark mode; press effect kept on the "Notify me" button on desktop | Bugs found while testing ILMUcode's new hover/press animations | Two small CSS fixes during review. ILMUcode wrote the animations (card lift, icon tilt, press, pill pop, banner slide, growing underline) |
| 7 Dec | Rule fix: a busy machine must have an end time, and owner protection only applies when there is one | Security hole found in the final re-check: a busy record without `endsAt` locked the machine for everyone else forever (tested live on the Demo block, now refused) | Security rules stay with the reviewing tool, as before |
| 7 Dec | CSP `script-src` allows `https://apis.google.com` | Firebase Auth's helper script was blocked on a first visit, leaving a console error | One-line hosting config fix |
| 7 Dec | Final review fixes: error banner no longer overwritten ("Too fast – wait 10 seconds" showed as "Couldn't reach"); Done on someone else's finished machine no longer clears your own one-machine slot; grey text darker in the light theme (WCAG AA); rule: a normal busy machine needs a name | Bugs found in the final full review of `index.html` and the rules | Small fixes during the last review, ILMUcode not needed for ~15 lines |
| 7 Dec | `privacy.html` (privacy & terms, EN + BM) + footer link; keyboard focus into/out of the Start and Report sheets, Escape closes the photo viewer; banners announced to screen readers (`role=alert/status`) | Legal/accessibility checklist run before submission | Static page and small accessibility fixes during the final review |
| 8 Dec | Rules: nobody but the owner can change a running cycle (closed a report-broken-then-Fixed trick that made a running machine look free and left the owner's one-machine slot stuck); a broken report must include a photo saved in the same update. Page: "Report broken" hidden on others' running machines, Report needs a photo | Abuse cases found by the team just before submission | Security rules stay with the reviewing tool; two-line page changes |
| 8 Dec | `vercel/api/check.js`: shared cap of 20 checks/min per instance, refuse non-JPEG data before calling the model, no paid fallback when our own request was rejected, 9 s timeout (matches the page) | A review of the function found the Origin check can be faked, so ILMU tokens could be burned by a script | Small hardening during the final review. ILMUcode wrote the function |
| 8 Dec | Page fixes from a code review: Done button now appears for others when the owner's 10 minutes end (render signature), Done no longer resets the one-machine slot (bypass), no stale "done" alert days later, "Couldn't save – the machine just changed" instead of always "Too fast", no photo flash when switching blocks, numeric fields forced to numbers, AI summary shown only if it is text | Bugs found by a review of `index.html` just before submission | Small fixes during the last review |
| 2 Dec | Updated `og.png`, `llms.txt` and README text for Dahlia | Keep previews and docs accurate | Non-code assets and docs |
| 2 Dec | `firebase.json`, `.firebaserc` | Deploy config | Small config while setting up deploy |

## Notes for YTL AI Labs feedback
- The ILMUcode CLI bundled with the desktop app couldn't sign in from a terminal (`login` → `fetch failed`). Workaround: `~/.ilmu/cli/config.json` with an ILMU API key and the `https://api.ilmu.ai/anthropic` endpoint.
- `--max-turns` placed before `-p` made the CLI print help instead of running.
- Unclear whether API-key usage counts against the desktop plan's token balance.
