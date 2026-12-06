# Data model

```
blocks/{block}/{w1..w4|d1..d2}        state, endsAt, temp, issue, by, uid, updatedAt, other
photos/{block}/{w1..w4|d1..d2}        img (small JPEG), uid, at, check (AI photo result)
queues/{block}/{washer|dryer}/{uid}    name, joinedAt
active/{uid}/{washer|dryer}            end time of your running cycle (one each)
stats/{date}/{starts|joins}            daily usage counter
actions/{uid}                          time of that phone's last change
```

Blocks are T1, T2, T3 (Tualang) and D1, D2A, D2B, D3 (Dahlia). Machines starting with w are washers and d are dryers; the page only shows the ones each block has. If a machine has no record yet, it counts as free. `other: true` marks "Someone's using it": a cycle nobody started in the app, which anyone may correct.

Every change is saved in a single write that also updates `actions/{uid}`. That's what the rate limit checks.

Related: [[Security Rules]], [[Waiting Line]], [[Timers Without Sensors]]
