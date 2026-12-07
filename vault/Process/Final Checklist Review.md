# Final checklist review (7 Dec)

Three common checklists (legal, phone interruptions, hacking) run against the live app on the night before submission. ✅ done or already fine · 🔧 fixed tonight · ➖ doesn't apply · ⚠️ known limit

## Legal / "don't get sued"
| Item | Result |
|---|---|
| Privacy policy, terms of service | 🔧 New `privacy.html` (EN + BM), linked in the footer: what's stored, why, who handles it (Firebase, Vercel, ILMU AI for photos), how long, how to delete, terms of use |
| Refund policy, hidden fees, unsubscribe link in emails | ➖ No payments (machines take Touch 'n Go themselves), no emails |
| Cookie policy / consent banner | ➖ No cookies for tracking, no analytics, no ads. Only local storage the site needs to work (explained on the privacy page), so no consent banner |
| Form consents | ✅ Nickname only, asked when you first press Start or join the line. The resident survey asked for video consent; first names published only with consent ([[User Feedback]]) |
| No unnecessary data | ✅ Nickname (max 20) + random anonymous ID. No email, phone, matric number. See [[Privacy]] |
| Audit third-party SDKs | ✅ Firebase (Google, official CDN), Vercel function, ILMU vision API. All named on the privacy page |
| Dark patterns, fake reviews, unsupported claims | ✅ None. No ratings in the page metadata; [[User Feedback]] and `REAL_USERS.md` are the real answers |
| Alt text | ✅ Every image has alt text; decorative SVGs are hidden from screen readers |
| Colour contrast | 🔧 Light-theme grey text was 3.75–4.21:1, now ≥ 5.5:1 (dark theme ≥ 5.6:1) |
| Keyboard navigation | 🔧 Focus moves into the Start/Report sheet when it opens and back to the button when it closes; Escape closes sheets and the full-size photo; banners are announced to screen readers |
| Business details | ✅ Privacy page: student hackathon project, not connected to UiTM, the colleges or the machine operator |
| Kids' data | ➖ For university residents; no personal data beyond a nickname |
| Licensed fonts/images | ✅ System fonts only; all icons are our own inline SVG; `og.png` and `favicon.svg` made by us |
| Data deletion request | 🔧 Explained on the privacy page: clear site data on the phone; database removal via a GitHub issue or the team |

## Phone interruptions
| Item | Result |
|---|---|
| Battery dies / app switched / iOS kills the tab mid-save | ✅ Every action is one multi-path Firebase update: it saves completely or not at all. The countdown is worked out from the stored end time, so it is right again the moment the page reopens |
| Switch apps mid-upload (photo check) | ✅ If the AI check fails or times out (10 s), the photo is kept without a check and the report still works |
| Screen lock, Low Power Mode, Control Center | ✅ Timers can pause in the background; on return, the 1-second tick recalculates from the end time and Firebase reconnects ("Reconnecting…" note if it takes over 3 s) |
| Banner over a button | ✅ Banners sit above the header in the page flow, not on top of buttons |
| Back 3 days later | ✅ Saved snapshot older than 2 h is ignored; waiting-line entries older than 3 h are ignored; cards say "Updated 3 days ago"; a Finished machine counts as free 60 min after it ends |
| Call mid-checkout, 2FA code, Face ID, alarm while recording, headphones | ➖ No checkout, login, video or audio |
| Private browsing (storage blocked) | ✅ Every local-storage call is wrapped; the site still works, it just asks for the nickname again |

## Hacking
| Item | Result |
|---|---|
| Script in username | ✅ All names escaped before display; tested with HTML names |
| Change the URL id | ✅ `?block=` only accepts known blocks; the database rules check block and machine ids and your own ID on every write |
| /admin, admin at sign-up | ➖ No admin role or page exists (unknown paths give the 404 page) |
| API key in browser | ✅ Only the Firebase web key, which is public by design (access is decided by the rules). The ILMU key lives only in the Vercel function |
| Prompt injection (photo check) | ⚠️ A photo containing text could steer the AI's one-line summary. Limited: machine type must be washer/dryer/none, summary capped at 200 characters and escaped |
| Edited price / faked payment / redeem ×100 / −1 items | ➖ No payments. Same idea checked: cycle 1–95 min only, usage counter can only go up by 1, one change per 10 s |
| Guessed login code | ➖ No login codes (anonymous sign-in) |
| Not-a-photo upload | ✅ Rules accept only pure base64 JPEG under 200 KB (closed a stored-XSS hole on 5 Dec); the AI check refuses non-machine photos |
| .env in git | ✅ No secrets in any of the 48 commits; `vercel/.gitignore` blocks `.env*` and `.vercel` |
| AI endpoint ×10k | ⚠️ Only our site's origin is accepted and 5 checks/min per IP, but the origin can be faked and the limit is per server instance |
| Queried your DB | ✅ Anyone signed in can read the public board (machines, waiting line, report photos, daily counts) — that's the point of the app. Other people's slots and rate-limit stamps can't be read. 29 live attack tests on 7 Dec: all refused ([[Security Rules]]) |

Related: [[Security Rules]], [[Abuse Protection]], [[Privacy]], [[Testing Log]]
