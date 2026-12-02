# Machine status cards

At the top you pick the college (Tualang or Dahlia), then the block. There's a card for each machine, and each block shows however many washers and dryers it really has. A card is in one of four states:

- **Free**: Start and Report broken buttons
- **In use**: countdown and the name of whoever started it
- **Finished**: "Waiting for (name) to collect", with a Done button
- **Broken**: shows the reason (won't start, won't drain, door stuck, other) and a Fixed button

Finished isn't saved anywhere. The page works it out when the timer runs out, see [[Timers Without Sensors]].

Related: [[Data Model]], [[Waiting Line]]
