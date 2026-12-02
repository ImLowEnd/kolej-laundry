# Waiting line

If there's no free machine of the type you need, you get a "Notify me when a washer is free" button (or dryer).

How it works:
- each block has a washer line and a dryer line
- when a machine frees up, the first person in line has 5 minutes to claim it
- everyone else sees "Reserved for (name)" on that machine, with no Start button
- if the 5 minutes run out, it goes to the next person
- starting a machine takes you out of the line
- anyone who's been in line for over 3 hours is skipped, since they've probably left

There's no server deciding whose turn it is. Every phone runs the same logic on the same data, so they all agree.

Related: [[Data Model]], [[Security Rules]]
