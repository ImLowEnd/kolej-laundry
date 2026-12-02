# Data model

```
blocks/{A|B|C}/{0..3}                 state, endsAt, temp, by, uid, updatedAt
queues/{A|B|C}/{washer|dryer}/{uid}   name, joinedAt
actions/{uid}                         time of that phone's last change
```

A, B and C are Tualang 1, 2 and 3. Machines 0 to 2 are washers, 3 is the dryer. If a machine has no record yet, it counts as free.

Every change is saved in a single write that also updates `actions/{uid}`. That's what the rate limit checks.

Related: [[Security Rules]], [[Waiting Line]], [[Timers Without Sensors]]
