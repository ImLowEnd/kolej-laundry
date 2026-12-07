# Testing log

Things I checked, and what happened:

- Start, Done, Report broken and Fixed all work
- a name with HTML tags in it shows as plain text
- a second tab updates live
- tapping twice within 10 seconds shows "Too fast"
- reading or writing without signing in is refused
- a 2-hour cycle, an extra field and a made-up block are all refused
- joining the line, being #1, the claim message and leaving the line on Start all work
- a second user sees "Reserved for" on a held machine
- the dryer on 1 h 30 min, High works
- the live link, 404 page, robots.txt, sitemap, icon and preview image all load
- badge text contrast is at least 7:1 in both themes
- no errors in the browser console

- one running washer per person: second Start shows "You already have a washer running"
- someone else can't free, restart or take over a running machine, but can report it broken
- a broken reason that isn't on the list is refused
- the usage counter can't be bumped by more than 1
- 3-minute warning banner shows and hides on time
- the owner's Done frees their slot so they can start again
- found and fixed: the saved temperature was following the time choice

- Dahlia: college switch, 4 washers + 2 dryers in Dahlia 1, tabs fit a phone
- queue with 3 people on two dryers: first two get one dryer each in join order, third waits, claiming removes you from the line
- old block ids and machines a block doesn't have are refused

- Demo block: short cycles, two washers at once allowed, usage counter not bumped, warning shows

- report photos: attach, thumbnail, full view, cleared on Fixed; rules refuse non-JPEG, oversized, fake check results and other people's IDs
- ILMU vision API read a real washer photo correctly (Speed Queen, rinse light on, no fault) in 0.5 s

- 7 Dec: 29 live attacks on the rules, all refused; every flow tested on Demo with two users (start, too fast, queue join/claim, someone's using it, report, fixed, BM/EN, dark); light-theme contrast fixed to ≥ 5.5:1
- 7 Dec: residents used it on their own phones over mobile data (their screenshots show 4G/5G) — see `REAL_USERS.md`
- 8 Dec: report-then-fix trick closed and photo made required; 12 more live rule tests passed; code review fixed the Done button after the owner's 10 minutes, a one-machine-limit bypass, a stale "done" alert and the error text; AI photo check hardened and re-tested with a real washer photo
