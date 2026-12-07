# Abuse protection

The worry was someone marking every machine as broken for fun.

- Each phone can make one change every 10 seconds. The database enforces this, not the page.
- Junk data gets rejected by the [[Security Rules]].
- Reporting a machine broken needs a reason and a photo as proof (checked by the rules, not just the page), and Fixed asks "are you sure?" first.
- While a cycle runs, only the person who started it can change that machine, so nobody can report-then-fix it to make it look free.
- The AI photo check has its own limits: only our site, 5 checks a minute per address, 20 a minute in total, JPEG only.
- Names are shown as plain text, so typing HTML into the name box does nothing.

One gap I know about: clearing your browser data gives you a new anonymous ID, which resets the limit. For a laundry room I think that's fine. See [[Risks]].
