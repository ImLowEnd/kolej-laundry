# How I built it

ILMUcode was my main build tool. I described each feature and ILMUcode wrote it.

I used Claude Code alongside it to plan, write the specs I gave ILMUcode, write the database security rules, review what ILMUcode produced, test it in a browser and deploy. Any code Claude wrote is listed in `AI_TOOLS.md` with the reason, as the organisers asked.

Bugs caught during review before they went live:
- the start panel was stuck on screen even when closed
- the page could subscribe to the database twice
- it sat on "Loading..." forever if the database refused the request
- old waiting-line entries could hold machines forever

See [[Testing Log]].
