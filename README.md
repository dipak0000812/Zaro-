# Zaro

Say a sale out loud at the counter and Zaro writes it into the khata as an itemised udhaar entry. When it isn't sure who the customer is or what the total was, it holds the entry for one tap instead of guessing.

Built for **India Runs on Voice** (Scaler x Wispr Flow), Small Business / Livelihoods track.

[Live demo](https://zaro-te2m.vercel.app/) · [Demo video](https://youtu.be/X6ZFceWXRMU) · [Pitch deck](https://drive.google.com/file/d/1MQ3fZMOJuALusNm6XD4ToR-pZUArDfnA/view?usp=sharing) · [Architecture](docs/ARCHITECTURE.md) · [R&D notes](docs/RESEARCH_AND_DEVELOPMENT.md) · [Benchmark](docs/BENCHMARK.md)

*khata = the shop's credit ledger. udhaar = a sale on credit, paid later.*

---

## Try it in two minutes

Fastest: open the [live demo](https://zaro-te2m.vercel.app/). It runs in the browser with fictional shop data, and the sample chips work without a mic.

To run it locally:

```bash
git clone <repo-url> && cd zaro
docker compose up --build
```

Open http://localhost:3000 in Chrome or Edge. No `.env`, no API keys.

Tap the mic (or the matching sample chip) and say these four, in order:

1. *"Sharma ji corner wale ko do kilo chawal, ek pao chini, 165 udhaar"*
   Goes straight into the ledger: 2 kg rice, 250 g sugar, total 165.
2. *"Sunita didi ko aadha kilo dal, ek litre tel, 145... nahi 165 udhaar"*
   Books 165. The 145 is treated as a retraction and dropped.
3. *"Sharma ko teen kilo atta, sau rupaye udhaar"*
   Held in amber. There are two Sharmas (Sharma Ji, Sharma Medical). Tap the right one and it commits.
4. *"Ramesh bhai ne sau rupaye diye"*
   His balance drops by 100 and his pending payment reminder is cancelled.

Safari and Firefox don't support the browser speech API. Use the sample chips or the "Type instead" box there.

---

## The problem

A kirana counter has a queue, a weighing scale and both hands busy. Typing a customer, three items and an amount into a phone app doesn't fit into that, so the khata stays on paper.

Paper has its own failure. An entry like "Sharma Ji 165" has no items on it, so at month end the customer says *"maine itna kab liya?"* and there is nothing to show him. And a reminder sent to someone who already paid damages the relationship with a neighbour the shopkeeper sees every day.

Zaro goes after both: entry that costs the time it takes to say the sentence, and a record that holds up when someone disputes it.

## What it does

- Takes Hindi, English, Hinglish or Devanagari speech and extracts customer, items with quantity and unit, total and payment type.
- Handles corrections said out loud ("145... nahi 165").
- Refuses to guess. Ambiguous customer, near-miss name, per-kg rate with no quantity, or no amount at all: the entry is held as a Voice Draft with the reason attached.
- Sends the customer a WhatsApp link to an itemised receipt with a UPI pay link.
- Cancels a pending reminder the moment a payment is recorded.

## How the safety gate works

The worst thing a ledger can do is write a wrong entry that looks right. So every field the parser extracts carries a confidence score, and an entry is committed only if its lowest score is **0.85 or higher**. Below that it appears amber as a Voice Draft, tagged with why (`customer_ambiguous`, `customer_fuzzy`, `total_unclear`, `total_missing`), and one tap or one spoken name resolves it.

The parser is deterministic rules, with no model in the loop by default. Same transcript, same result, and every step is written to the entry's audit trail.

```
  Spoken audio -> Browser Web Speech API (hi-IN)
                        |
                        v
  Raw transcript -> Hindi/Hinglish normaliser          (src/core/canon.ts)
                        |
                        v
  Token spans -> Number and unit grammar,
                 retraction rewriter                    (src/core/numbers.ts)
                        |
                        v
  Candidates -> Kirana extractor                        (src/adapters/kirana/extract.ts)
                 - customer alias and phonetic matcher
                 - item and lexicon spans
                        |
                        v
  Confidence gate (min score >= 0.85)
                 |-- pass -> verified entry, committed
                 |-- fail -> amber Voice Draft, waits for the shopkeeper
```

The parser takes a plain transcript string, so the speech layer can be swapped for any other recognizer without touching it. Full data flow is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## What the parser handles

| # | Spoken | What Zaro does | Outcome |
|---|---|---|---|
| 1 | *Sharma ji corner wale ko do kilo chawal, ek pao chini, 165 udhaar* | Customer `c_sharma`, 2 kg rice, 250 g sugar, total 165 | Verified |
| 2 | *Sunita didi ko aadha kilo dal, ek litre tel, 145... nahi 165 udhaar* | Reads "nahi" as a retraction, commits 165, never counts 145 | Verified |
| 3 | *Sharma ko teen kilo atta, sau rupaye udhaar* | Two customers match (Sharma Ji, Sharma Medical) | Draft: `customer_ambiguous` |
| 4 | *Rajesh ko do sau udhaar* | "Rajesh" is close to the saved *Ramesh Bhai*, so the match is capped under 0.85 | Draft: `customer_fuzzy` |
| 5 | *Sunita didi ko 50 rupaye kilo chawal udhaar* | 50 is a rate per kg with no quantity, so it is never booked as a 50 rupee total | Draft: `total_unclear` |
| 6 | *Mohan chacha ko ek kilo chini aur ek packet maggi udhaar* | Items but no price, so it asks for the total | Draft: `total_missing` |
| 7 | *Ramesh bhai ne sau rupaye diye* | Balance down by 100, pending reminder cancelled as `paid` | Verified |
| 8 | Tap a customer name, or say "Sharma Ji" | Patches the one doubtful field and promotes the draft | Verified |

## Evidence

Run everything yourself:

```bash
npm ci
npm test            # 220 tests, 14 suites
npm run typecheck   # strict TypeScript, 0 errors
npm run bench       # 146-utterance adversarial benchmark
npx tsx benchmarks/run-eval.ts   # 100-utterance Hinglish regression
```

Two terms used below. A **silent error** is an entry committed as verified that is actually wrong. A **false hold** is an entry held as a draft that should have been committed.

| Check | Result |
|---|---|
| Unit and system tests | 220 / 220 passing |
| Type check | 0 errors |
| Adversarial benchmark: 146 utterances across 11 ambiguity categories | 0 silent errors. 71 committed correctly, 75 held. A naive baseline made 33 silent errors on the same inputs |
| Hinglish regression: 100 utterances | 0 silent errors, 0 false holds across the 55 that should verify |
| Parse latency in the browser | under 5 ms median, transcript to entry card |

What these numbers do not show:

- Both benchmarks run on text transcripts. Speech recognition errors are not part of them.
- The adversarial set is built to be hard, so 75 of 146 held is not how often an ordinary sentence gets held.
- The 5 ms is the parse step only. Saying the sentence and Chrome's recognition take longer. The gain is that nothing has to be typed.
- The numbers have not been checked against audio recorded at a working counter yet.

How the baseline is defined and how the cases were labelled is in [docs/BENCHMARK.md](docs/BENCHMARK.md).

## API

`POST /api/parse` takes a transcript and the merchant's customer list.

```json
{
  "transcript": "Sharma ji corner wale ko do kilo chawal, ek pao chini, 165 udhaar",
  "merchantId": "gupta_kirana",
  "customers": [
    {
      "id": "c_sharma",
      "name": "Sharma Ji (Corner Wale)",
      "aliases": ["sharma ji", "sharmaji", "corner wale", "शर्मा जी"],
      "phone": "910000000001",
      "balance": 320,
      "reminder": { "scheduled": true }
    }
  ]
}
```

Response, trimmed:

```json
{
  "entry": {
    "id": "ze_mx3ckohh_0",
    "status": "verified",
    "kind": "sale",
    "customer": { "value": "c_sharma", "confidence_score": 0.97, "needs_review": false },
    "items": [
      { "name": "chawal", "qty": 2, "unit": "kg", "amount": null },
      { "name": "chini", "qty": 0.25, "unit": "kg", "amount": null }
    ],
    "total": { "value": 165, "confidence_score": 0.97, "needs_review": false },
    "payment_type": { "value": "udhaar", "confidence_score": 0.95, "needs_review": false },
    "audit_trail": [
      { "step": "capture", "detail": "Transcript received" },
      { "step": "normalize", "detail": "Devanagari/Hinglish normalised to Roman" },
      { "step": "gate", "detail": "passed gate, auto-committed" }
    ]
  },
  "engine": "deterministic",
  "server_ms": 3
}
```

## Known limits

1. **Speech input is Chrome and Edge only.** It uses `webkitSpeechRecognition` fixed to `hi-IN`. Elsewhere, use the sample chips or "Type instead".
2. **The parser is offline, the microphone is not.** Parsing, the ledger reducer, the gate and the audit log run inside the client bundle with no network. Chrome's speech-to-text needs an internet connection.
3. **LLM fallback is optional and off by default.** Setting `GROQ_API_KEY` or `GEMINI_API_KEY` in `.env.local` adds a second pass for irregular phrasing. Anything it extracts is still checked against the numbers in the transcript.
4. **WhatsApp receipts only work from a deployed origin.** Links point to `<origin>/pay?id=...`, which a customer's phone cannot reach on `localhost`. Use the live demo for the hand-off.
5. **Demo data is fixtures.** Customer names, the `91000000000X` phone numbers and the balances are seeded for the demo, not real shopkeeper data.
6. **The ledger lives in browser `localStorage`.** It is per device, with no sync.

## What's next

- Test against audio recorded at real counters and publish the miss rate, so the benchmark covers recognition errors too.
- Replace `localStorage` with a synced store so one ledger works across the shopkeeper's devices.
- Move the speech layer off the Chrome-only API.

---

Stack: Next.js 14, TypeScript, Docker.
