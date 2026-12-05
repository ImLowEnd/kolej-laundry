# Security rules

These live in `database.rules.json` and Firebase checks them on every read and write. The page itself can't skip them.

- anything not listed is locked
- you have to be signed in (anonymous is enough)
- a machine update needs a real block and machine number, a valid state, your own ID, the server's time, an end time no more than 95 minutes away, a name of 1 to 20 characters, one of the six temperatures, and no extra fields
- in the waiting line you can only add or remove yourself
- machine records can't be deleted

I tried to break it: writing without signing in, a 2-hour cycle, an extra field and a made-up block. All four were rejected. Results are in [[Testing Log]].

On 5 Dec I found a hole in my own photo rule: it only checked that the photo text started like a JPEG, so someone could have added HTML after it that would run on everyone's phone. The rule now only accepts pure image data, and the page escapes it as well. The site also sends security headers (a content security policy, no framing, no MIME sniffing).

Related: [[Abuse Protection]]
