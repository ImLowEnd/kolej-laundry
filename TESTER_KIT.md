# Tester kit

## Message to send (copy and paste)

> Hi! Aku dan Hilmi buat website untuk tengok mesin basuh dan dryer mana yang kosong kat Tualang dan Dahlia, untuk hackathon ILMUcode Jom Bina. Boleh tolong cuba bila kau basuh baju nanti?
>
> Link: https://laundry-hackaton-1.web.app/?block=XX
>
> Kalau boleh, lepas guna hantar screenshot dan satu dua ayat pendapat kau. Kami nak guna screenshot dan ayat tu dalam submission hackathon dengan nama pertama kau (atau nickname kalau kau lebih suka). OK tak?
>
> (EN: We built a site that shows which washers and dryers are free in Tualang and Dahlia, for the ILMUcode Jom Bina hackathon. Could you try it next time you do laundry? Afterwards, please send a screenshot and a sentence or two. We'd like to use them in our submission, with your first name (or a nickname if you prefer). Is that OK?)

Replace `XX` with the block: `T1`, `T2`, `T3`, `D1`, `D2A`, `D2B`, `D3`.

Practice area (no real machines, short 1/2/5-minute cycles, press anything): https://laundry-hackaton-1.web.app/?block=DEMO
Use it to try the waiting line with friends and for the demo video. Real-block use during real laundry is the stronger proof for judging.

## What to ask them to try (only with their real laundry)
1. Open the link in the laundry room and check the cards match the real machines.
2. Press Start on the machine they actually use, pick time and temperature.
3. Come back when it's done and press "Done, collected".
4. If all machines are busy: tap "Notify me" and see if they get their turn.
5. If a machine is really broken: report it with the reason.

Don't press Start on machines they aren't using, and don't report broken machines that work. Other residents rely on the board.

## Proof to collect from each tester (T&C 9.1 and 16.1)
- [ ] Their "OK" to use it in the submission (screenshot of the chat reply is enough)
- [ ] A screenshot or short screen recording of them using the site
- [ ] One or two sentences: what it helped with, what was annoying
- [ ] Block and date
- [ ] Name as they want it shown: first name is ideal (no student IDs, phone numbers or faces unless they clearly agree)

Keep the proof in `evidence/` (it is in `.gitignore`, so it stays off GitHub and the site).

## Google Form (consent + feedback)

Title: **Kolej Laundry – tester feedback**
Description: "Website ni projek kami untuk hackathon ILMUcode Jom Bina (YTL AI Labs). Jawapan dan screenshot anda mungkin digunakan dalam submission kami. Kami hanya guna nama pertama anda; tiada no. matrik atau no. telefon dikumpul."

Settings: **don't** turn on "Collect email addresses", and **don't** add a file-upload question (both force Google sign-in and collect emails). Ask for screenshots by WhatsApp instead.

Questions:
1. **Name to show** (short answer, required) – "Nama pertama (atau nickname)"
2. **Block** (dropdown, required) – Tualang 1, Tualang 2, Tualang 3, Dahlia 1, Dahlia 2A, Dahlia 2B, Dahlia 3
3. **What did you use?** (checkboxes) – Check which machine is free, Start a machine, Done collected, Waiting line, Report broken, 3-minute warning
4. **Did it work as expected?** (linear scale 1-5)
5. **What was useful?** (paragraph)
6. **What was annoying or broken?** (paragraph)
7. **Consent** (checkboxes, required) –
   - "Saya setuju jawapan dan screenshot saya digunakan dalam submission hackathon ILMUcode Jom Bina, bersama nama yang saya beri di atas." / "I agree my answers and screenshots can be used in the ILMUcode Jom Bina hackathon submission with the name I gave above."
   - "Saya bukan ahli pasukan projek ini." / "I'm not a member of this project's team."

Export the responses to Google Sheets at the end for the proof.

## Tester log
| Name | Block | Date | Consent | Screenshot | Quote |
|---|---|---|---|---|---|
| | | | | | |
