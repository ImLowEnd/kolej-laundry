<p align="center">
  <img src="banner.png" alt="Kolej Laundry logo: the name next to a washing machine icon">
</p>

<h1 align="center">Kolej Laundry</h1>

<p align="center">
  Live washer and dryer status for the Tualang and Dahlia residence blocks (UiTM),<br>
  with a fair waiting line for when every machine is taken.
</p>

<p align="center">
  <a href="https://youtu.be/nVICo9hvUiQ"><b>Watch the demo video (1:54)</b></a> ·
  <a href="https://kolej-laundry.web.app"><b>Open the live app</b></a> ·
  <a href="https://kolej-laundry.web.app/?block=DEMO">Try the Demo block</a> ·
  <a href="REAL_USERS.md">Real users</a> ·
  <a href="https://kolej-laundry.web.app/privacy.html">Privacy</a>
</p>

<p align="center">
  <img alt="Built for ILMUcode Jom Bina" src="https://img.shields.io/badge/ILMUcode-Jom%20Bina%202026-15803d">
  <img alt="Firebase" src="https://img.shields.io/badge/Firebase-Hosting%20%7C%20Realtime%20DB-1d2433">
  <img alt="No build step" src="https://img.shields.io/badge/stack-HTML%20%2B%20CSS%20%2B%20JS-1d2433">
  <img alt="Languages" src="https://img.shields.io/badge/languages-BM%20%7C%20EN-15803d">
</p>

<p align="center">
  <a href="https://youtu.be/nVICo9hvUiQ"><img src="https://img.youtube.com/vi/nVICo9hvUiQ/hqdefault.jpg" alt="Demo video: Kolej Laundry, ILMUcode Jom Bina (1:54)" width="480"></a>
</p>

<p align="center">
  <img src="docs/screenshots.png" alt="Three phone screenshots of the app: machine cards with free and in-use washers, the dark theme with a broken washer and a free dryer, and the Start sheet with dryer time and temperature" width="820">
</p>

## The problem

Each residence block shares a handful of machines: 3 washers and 1 dryer in each Tualang block, and 3–4 washers with 1–2 dryers in each Dahlia block. You carry your basket down and every machine is running, with no idea which one finishes first. Finished laundry sits inside because the owner forgot, and broken machines stay broken until someone loads one by accident. There's no app or display for any of this.

## What it does

- A card for every machine: free, in use with time left, finished, or broken (with the reason).
- Start a machine with the same settings as the real machines (checked with photos of the laundry room): washer 30 min with Normal Hot / Normal Warm / Perm Press Warm / Delicates Cold; dryer 45 or 90 min at Low 38°C / Medium 62°C / High 78°C.
- A summary line at the top shows how many washers and dryers are free right now.
- "Someone's using it": if a machine is running but nobody pressed Start, anyone can type the minutes left from the machine's display, so the board stays right even when not everyone uses the app. It goes back to free by itself when the time runs out.
- Bahasa Melayu or English: a BM / EN switch in the header. Phones set to Malay open in BM, and the choice is remembered.
- Every card shows when it was last updated ("Updated 12 min ago"), so you can tell how fresh the status is.
- Every phone shows the same countdown and updates within a second.
- All busy? Tap "Notify me" to join the line. When a machine frees up, the first person gets 5 minutes to claim it, and everyone else sees it as reserved.
- A warning 3 minutes before your own cycle ends.
- Only the person who started a machine can mark it collected for the first 10 minutes after it finishes. If nobody presses Done, the machine counts as free again 60 minutes after it finished.
- One running washer and one running dryer per person.
- Two colleges, seven blocks: Tualang 1–3 and Dahlia 1, 2A, 2B, 3. Each block has its own link (`?block=T1` … `?block=D3`) for its QR code.
- Report a broken machine with a reason and a photo as proof (required, so pranksters can't fake reports), shrunk on the phone before upload. ILMU's vision model checks the photo: a picture that isn't a washer or dryer is refused, and the card shows a one-line AI summary (for example "error code on display"). It runs in a small Vercel function (`vercel/api/check.js`) that keeps the ILMU key secret, accepts calls only from this site, and limits each address to 5 checks a minute. (`worker/` is the earlier Cloudflare version, not used.)
- A **Demo** practice block (`?block=DEMO`) with 1/2/5-minute cycles, so anyone, judges included, can try every feature without touching a real laundry room.

Several of these came from suggestions gathered while testing in Tualang during build week.

## How it works

There are no sensors on the machines. When someone presses Start, the page saves the time the cycle will **end**, and every phone works out the time left by itself, corrected against Firebase's server clock. Nothing has to be updated every second.

The waiting line has no server either: every phone runs the same rule on the same data, so they all agree whose turn it is.

```
phone (scans QR)
  -> Firebase Hosting      this page
  -> Firebase Auth         anonymous sign-in, a random ID per phone
  -> Realtime Database     machines, waiting lines, usage counter
                           checked by database.rules.json
```

## Real users

Seven residents outside the team (Tualang 1 and 2, Dahlia 1, 2, 2A and 3) answered our laundry survey. Six residents then used the live app and filled in an "I used it" form with a screenshot from their own phone, and the database recorded 9 real cycles on 7 Dec across five blocks. Those who agreed are named; the rest use placeholders. Everything is in [REAL_USERS.md](REAL_USERS.md).

## Built with

- One `index.html`: HTML, CSS and plain JavaScript, no build step
- Firebase Hosting, Realtime Database (Singapore) and anonymous auth, all on the free Spark plan
- One small Vercel function (free Hobby plan) for the AI photo check

## Safety and privacy

- The only personal data is a nickname (up to 20 characters). No email, phone number or student ID.
- `database.rules.json` checks every write on the server: valid values only, one change per phone every 10 seconds, you can only add or remove yourself in the line, nobody else can touch your machine while it runs, and a broken report must include a photo.
- Names are escaped before they're shown, so typed HTML does nothing.

## Run it locally

```
python -m http.server 8080
```

Then open http://localhost:8080. It uses the live Firebase project, so changes you make are real.

## Deploy

```
firebase deploy --only hosting,database
```

## How it was built

ILMUcode was the main build tool and wrote the features. Claude Code was used alongside it for planning, the database security rules, reviewing and testing ILMUcode's code, and a few small fixes. Every piece of code not written by ILMUcode is listed in [AI_TOOLS.md](AI_TOOLS.md), with the reason.

The project wasn't in git for the first day. The early commits were rebuilt from snapshots of `index.html` saved during development, each dated when the snapshot was taken. Everything after that is committed as it happens.

Planning notes and a project map are in [`vault/`](vault/) (an Obsidian vault).

![](banner-plain.png)
