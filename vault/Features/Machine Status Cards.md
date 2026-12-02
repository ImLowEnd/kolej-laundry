# Machine status cards

There's a tab for each block and a card for each machine. A card is in one of four states:

- **Free**: Start and Report broken buttons
- **In use**: countdown and the name of whoever started it
- **Finished**: "Waiting for (name) to collect", with a Done button
- **Broken**: shows the reason (won't start, won't drain, door stuck, other) and a Fixed button

Finished isn't saved anywhere. The page works it out when the timer runs out, see [[Timers Without Sensors]].

Related: [[Data Model]], [[Waiting Line]]
