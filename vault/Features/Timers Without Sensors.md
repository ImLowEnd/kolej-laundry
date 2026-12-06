# Timers without sensors

I can't put anything on the machines, so there's no way to know when one actually stops.

What I did instead: when someone presses Start, the page saves the time the cycle will end, not a countdown. Every phone then works out "end time minus now" by itself. That way nothing has to be updated every second, and all phones show the same time.

Phone clocks can be a bit off, so the page asks Firebase how far its clock is from the server's and corrects for it.

When the end time passes, every phone switches the card to Finished at the same moment.

If nobody presses Done, the card counts as free again 60 minutes after the cycle ended, so a forgotten load doesn't block the summary or the waiting line forever.

Related: [[Data Model]], [[Cycle Modes and Temperature]]
