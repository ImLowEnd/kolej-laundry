# Security rules

These live in `database.rules.json` and Firebase checks them on every read and write. The page itself can't skip them.

- anything not listed is locked
- you have to be signed in (anonymous is enough)
- a machine update needs a real block and machine number, a valid state, your own ID, the server's time, an end time no more than 95 minutes away, a name of 1 to 20 characters, one of the real washer settings or dryer temperatures, and no extra fields
- a machine marked busy must have an end time, and a name unless it's a "Someone's using it" record
- in the waiting line you can only add or remove yourself
- machine records can't be deleted

I tried to break it: writing without signing in, a 2-hour cycle, an extra field and a made-up block. All four were rejected. Results are in [[Testing Log]].

On 5 Dec I found a hole in my own photo rule: it only checked that the photo text started like a JPEG, so someone could have added HTML after it that would run on everyone's phone. The rule now only accepts pure image data, and the page escapes it as well. The site also sends security headers (a content security policy, no framing, no MIME sniffing).

On 7 Dec I found another one: a busy record with no end time was accepted, and because owner protection compares against the end time, nobody else could free or report that machine again. A prankster could have locked machines for good. Now a busy machine must have an end time, and an old record without one can be cleared by anyone.

On 7 Dec I re-ran 29 attacks and normal actions against the live database (no end time, no name, 2-hour cycle, extra field, made-up block or machine, someone else's ID, no rate stamp, deleting, long name, bad setting, joining the line as someone else, faking the usage counter, HTML in a photo, a 3-hour slot, reading other people's data, skipping the one-machine limit, two writes in 10 seconds, taking over or restarting someone's running machine). Every attack was refused and every normal action still worked.

On 8 Dec the team spotted one more trick: report someone's running machine broken, then press Fixed, so it looked free while their clothes were inside. Now nobody but the owner can change a running cycle, and every broken report must include a photo as proof.

Related: [[Abuse Protection]]
