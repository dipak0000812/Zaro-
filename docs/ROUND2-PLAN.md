# Round 2 plan: clear it, then push for the top 15

## 0. What the real rules say (this replaces my earlier assumptions)
- **No common problem statement.** Build any idea in one of the five themes. Zaro fits "Livelihoods and small business", so nothing needs swapping.
- **One final submission, due Mon 30 Nov, 11:59 pm.** After you click Submit, links and deck are checked within about a minute. If a check fails (repo not public, video private or too long) it goes back to draft with an email, and you can fix and resubmit before the deadline. Once verified it is locked. An unsubmitted draft is auto-submitted at the deadline.
- **Submit:** (1) public GitHub repo that starts without secret keys, (2) YouTube demo, public or unlisted, **max 3 minutes** (Vimeo and Drive are rejected), (3) pitch deck PDF, **max 30 pages and 10 MB, and only its text is read, not images**, (4) optional live link (small bonus).
- **Must run with `docker compose up`** and show its main screen with no `.env` and no real keys. Include `.env.example`. Keep the repo public until the Round 2 results (until Round 3 ends if shortlisted).
- **Round 1 is not scored. Round 3 continues the same idea.**
- **Not visible to me: the scoring criteria and weights.** Paste "View full brief" and "See all rules" here. Do not guess the rubric.

## 1. Timeline (today is Fri 27 Nov)
| Day | Do | Done when |
|---|---|---|
| Fri 27 | Unzip, `git init`, tag baseline, `npm ci && npm test && npm run build`, `docker compose up --build`, push to a PRIVATE GitHub repo. Decide the photo question (section 5). | Compose runs on your machine and tests are green |
| Sat 28 | README check, make repo public, fresh-clone test. Record the video (3 takes). Draft deck text. | Public repo clones and runs on a clean folder |
| Sun 29 | Finalise deck text. Upload video as unlisted, play it logged out. Optional: deploy live link (HTTPS, same code). | All four links ready |
| Mon 30 | **Submit by afternoon.** Leave hours for a failed check to bounce back. Do not submit at 11:50 pm. | Status shows verified |

## 2. Winner mindset: judge-first checks (do these before submitting)
- **(a) Voice 10x faster than typing:** show the measured latency badge and one real typed entry for contrast, on screen.
- **(b) Trust is verifiable:** show a Voice Draft, the spoken readback, and the audit trail.
- **(c) The 30-second aha:** the first 30 seconds of the video is one messy Hinglish sentence with a correction becoming a verified entry and a receipt.
- **(d) Scope:** one flow, zero crashes. Do not add features now.

## 3. Using Antigravity without it breaking things
Set it to the mode where it asks for review before applying changes (name varies by version). Rules that stop most damage:
1. Put `AGENTS.md` in the repo root and also paste it into Antigravity's workspace rules.
2. `git tag baseline-green` before any agent touches the repo. If it makes a mess: `git reset --hard baseline-green`.
3. One task per chat. After each: run `npm test && npm run typecheck && npm run build`. Commit only if green.
4. Never accept edits to `tests/` or `src/core/` unless the task names them.
5. Paste any failing output or surprising diff to me and I will review it quickly. Reviews cost far less than rebuilding.

**Task prompts (copy each exactly, one per session):**
- **T1 Docker check.** "Read AGENTS.md. Do not change any code. Run `docker compose up --build`, open http://localhost:3000, and confirm the page loads and POST /api/parse returns JSON. Report exactly what you saw. If it fails, show the error and propose the smallest fix; do not apply it."
- **T2 Fresh-clone test.** "In an empty folder run `git clone <my repo>` then `docker compose up --build`. Confirm it starts with no .env. Report only; change nothing."
- **T3 README polish (optional).** "Read AGENTS.md. Edit README.md only. Add a short 'What it does' (5 lines) and a 'Known limits' list: Chrome or Edge needed for the mic, optional LLM keys, demo data is fictional. No other files."
- **T4 Photos (only if you choose to remove them, section 5).** "Read AGENTS.md. Delete the files in public/photos. In src/components/landing/Landing.tsx remove the GALLERY section, the hand photo block and the poster, keep everything else. Update tests/brand.test.tsx so the photo tests expect no photos. Run npm test, typecheck and build and show the output."

## 4. Demo video script (hard limit 3:00, aim for 2:50)
Record in Chrome, headset mic, quiet room, screen plus audio. Put English captions over Hindi lines.
| Time | Show | Say |
|---|---|---|
| 0:00-0:10 | Landing hero | "A shopkeeper in rush hour can't stop to type. Watch." |
| 0:10-0:50 | **Live mic.** Say: "Sunita didi ko aadha kilo dal, ek litre tel, 145... nahi 165 udhaar" | Point at the Verified card, the correction badge "145 → 165", the measured "Logged in" time, the ledger balance going up, the receipt button |
| 0:50-1:30 | Say: "Sharma ko teen kilo atta, sau rupaye udhaar" | Amber draft asks which Sharma. Reply "Sharma Medical", hear the readback, say "haan". Explain: it never guesses a number or a name |
| 1:30-1:55 | Say: "Ramesh bhai ne sau rupaye diye" | Balance clears, reminder cancelled |
| 1:55-2:20 | Audit trail, then one typed entry for contrast | "Raw words to structured entry, every step kept. Voice vs typing, measured." |
| 2:20-2:50 | Terminal: `docker compose up` then the repo and live link | "Runs with one command, no keys needed. Next: pilot with shops." |
Stop at 2:50. Upload as **unlisted**, then open it logged out to confirm it plays.

## 5. Photos in a public repo: decide this on Friday
The Pinterest-sourced photos have unknown licences and will be public in your repo. They are decoration, not part of the voice flow. Options: (a) confirm each licence, (b) run task T4 to remove them (the page keeps all illustrations), or (c) keep them and accept the risk. My recommendation is (b), because it removes the risk at almost no cost to the score. Fill in `docs/PHOTO-CREDITS.md` either way.

## 6. Deck: text-first, max 30 pages, only text is read
Export from Slides or Docs as a PDF with selectable text. Put every key fact in sentences, not in screenshots or chart images. Suggested pages (about 12):
1. **Title + one sentence.** Zaro: speak your khata. Name, theme, repo link.
2. **Problem.** Rush hour, lump-sum entries cause disputes, reminders chase paid customers.
3. **Users.** Solo kirana owners, chemists, hardware shops that sell on credit. Say you will validate this in a pilot.
4. **Solution.** Voice to structured entry to receipt, with confidence-gated drafts.
5. **How it works.** Pipeline: speech, normalise Devanagari/Hinglish, fix self-corrections, extract, confidence gate, draft or verified, ledger, receipt.
6. **Trust design.** Never guesses numbers or names, readback, audit trail, AI numbers must appear in the transcript.
7. **Evidence.** Test count, what the demo shows, measured timings from your own recording (not invented).
8. **Addressable market (use only sourced figures):**
   - About 63.4 million unincorporated non-agricultural enterprises employing about 111 million people (NSS 73rd round, 2015-16, MoSPI). The data is old, so say so. Trade is the largest sector by count (same survey, per Statista).
   - SIDBI's May 2025 report estimates an addressable MSME credit gap of about 24% of demand, roughly Rs 30 lakh crore. This is a modelled estimate, other bodies estimate differently, and Zaro does not claim to close it. Zaro's angle: itemised, verifiable records are the kind of data lenders can use. State that as a hypothesis.
   - Mark any TAM/SAM/SOM you compute as an **assumption** and show the arithmetic.
9. **Third-party dependencies, cost and risk** (the deck must cover this):
| Dependency | Used for | Cost | Risk | Mitigation |
|---|---|---|---|---|
| Browser Web Speech API | Voice capture | Free to users | Chrome/Edge only, needs internet, audio goes to the browser vendor's speech service, accuracy varies in noise and accents, no SLA | Typed fallback, sample chips, parser works on any transcript, swap in a hosted speech service later |
| Groq / Gemini (optional) | Help with free-form speech | Free tiers with limits, paid beyond | Rate limits, model changes, wrong outputs | Optional, numbers must match the transcript, deterministic fallback, built-in rate cap |
| WhatsApp link + UPI deep link | Receipts and payment | Free | WhatsApp often does not make upi:// tappable | HTTPS pay page and QR |
| Hosting | Live link | Free tier possible | Limits, downtime | Runs anywhere with docker compose |
| Open-source libraries | UI and validation | Free | Supply-chain risk | Pinned versions, lockfile |
10. **Go-to-market (label as plan, not results).** Pilot with a small number of shops, measure entry time, share of itemised sales, draft rate and later edits. Reach shopkeepers through personal networks, distributors and shopkeeper WhatsApp groups. Pricing is an open hypothesis.
11. **Roadmap to Round 3.** Real-audio accuracy testing, more languages through new lexicons, offline queue.
12. **Team and links.** Solo builder, repo, video, live link.
Only claim what your repo and video show. I can draft the full deck text once you confirm the rubric.

## 7. Submission-day checklist
- [ ] Repo is public, has README, `.env.example`, no secrets, `docker compose up --build` works from a fresh clone
- [ ] Video is under 3:00, unlisted or public, plays when logged out, shows live voice
- [ ] Deck PDF is under 10 MB and 30 pages, text is selectable
- [ ] Live link (optional) shows the same code
- [ ] Photo licences resolved or photos removed
- [ ] Submitted on Monday afternoon, status verified
