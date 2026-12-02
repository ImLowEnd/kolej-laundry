# Architecture

```
phone (scans QR)
  -> Firebase Hosting      the page itself
  -> Firebase Auth         anonymous sign-in, one random ID per phone
  -> Realtime Database     machine states and waiting lines (Singapore)
                           protected by the security rules
```

The whole app is one HTML file with plain JavaScript. No build step and no server of my own. Every open page listens to the database and redraws when something changes.

Related: [[Data Model]], [[Security Rules]], [[Tech Stack and Cost]]
