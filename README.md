# Zaro: voice khata (Milestones 1 + 2)

Speak a sale or a payment in Hindi, English or both. The app turns it into an itemised, confidence-gated, audited ledger entry, or a Voice Draft that cannot be committed until its doubt is resolved.


## What it does
Zaro is a voice-first udhaar (credit) ledger for Indian kirana shopkeepers.
Speak a sale or payment in Hindi, English or Hinglish and it produces a structured, audited ledger entry.
Every field carries a confidence score; low-confidence entries are held as Voice Drafts until the shopkeeper confirms them.
The deterministic parser covers the full demo; the parser runs offline; the mic needs internet.
An optional LLM (Groq or Gemini) can be added for free-form speech that the parser does not reach.

## Known limits
- **Languages: Hindi, English and Hinglish; speech recognition is fixed to hi-IN; other languages are not supported yet.**
- **Mic requires Chrome or Edge** — voice input uses the browser Web Speech API, which is not available in Firefox or Safari; audio goes to the browser's speech service.
- **Node 22+ needed for local `npm test`** (Docker builds on Node 20 and does not run tests).
- **LLM keys are optional** — without `GROQ_API_KEY` or `GEMINI_API_KEY` the app runs entirely on the deterministic parser; the full demo flow works without any key.
- **WhatsApp receipt links need a deployed HTTPS origin** (not localhost on mobile).
- **Demo data is fictional** — all customer names, balances and transactions shown in the sample chips are made-up test fixtures, not real shopkeeper records; demo phone numbers are placeholders.
- **Ledger is stored in browser localStorage**.

## Benchmark
For silent-error benchmarks and numbers, see [docs/BENCHMARK.md](docs/BENCHMARK.md).

## Run with Docker (recommended for judging)
```bash
docker compose up --build
# open http://localhost:3000   (no .env and no API keys needed)
```
- Voice input needs Chrome or Edge (Web Speech API) and microphone permission; `localhost` counts as a secure context. Without a mic, tap the sample chips or use "Type instead".
- Optional: copy `.env.example` to `.env` and set `GROQ_API_KEY` and/or `GEMINI_API_KEY` to let an LLM help with free-form speech. Without keys the app shows its full flow using the deterministic parser.
- Tests: `npm ci && npm test` (see npm test), typecheck: `npm run typecheck`.

## Run
```bash
npm install
npm test            # see npm test
npm run dev         # http://localhost:3000
npm run build && npm start
```
No API key is needed for anything in the demo. Optional: copy `.env.example` to `.env.local` and set `GROQ_API_KEY` and/or `GEMINI_API_KEY` (and the matching `*_MODEL`) to let an LLM help with free-form speech. Its numbers are always checked against the transcript.

## Deploy (Vercel)
Import the repo, add the optional env vars, deploy. WhatsApp receipts link to `<your-origin>/pay`, so judges' phones need the deployed URL (not localhost).

## 30-second demo script
1. Tap **Clean udhaar**: Verified card, chime, balance 320 to 485, WhatsApp receipt.
2. Tap **145... nahi 165**: the correction badge, same flow.
3. Tap **Which Sharma?**: amber draft, tap the customer, pick one, confirm.
4. Tap **Payment received**: Ramesh's balance clears and his reminder is cancelled.
5. Open the **Audit trail**: raw transcript to structured entry.
Then use the mic for the same sentences. The latency badge is measured in the browser from tap to card.

## Layout
- `src/core`: domain-free engine (normalise, numbers, corrections, gate, state machine)
- `src/adapters/kirana`: schema, lexicon, extractor, ledger, patch, readback, receipt, LLM grounding
- `src/session`: pure session reducer (commit, confirm, patch, edit, undo, persistence)
- `src/server`: LLM adapters (Groq, Gemini) and the fallback chain
- `src/app`: `/` single screen, `/api/parse`, `/pay`, manifest
- `docs/DESIGN-M1.md`, `docs/DESIGN-M2.md`

## Verified here vs. not
Verified in a sandbox: unit and UI-interaction tests, typecheck, production build, and live requests to `/`, `/api/parse`, `/pay` and the manifest.
NOT verified (please test on real devices before judging): microphone and Hindi speech recognition accuracy, Hindi text-to-speech voice availability, WhatsApp opening the receipt, the `upi://` hand-off on a phone, live Groq/Gemini calls and their default model names, PWA install, and the visual design in a real browser.

## Brand layer (landing page)
`/` is now a full landing page with the working app embedded as the live demo (`#demo`).
- Identity: warm paper `#FAFAF9`, ink `#111827`, marigold accent, pastel washes; Fraunces (display) + Inter (UI) + Noto Sans Devanagari, all self-hosted via fontsource, so there is no external font request and the page works offline.
- Art: 100% original vector illustrations in `src/components/art.tsx` (shopkeeper, customer, shop-front scene, 14 stickers, logomark). No stock or scraped images, so it stays light and crisp at any resolution.
- Motion: floating stickers, drifting blobs, waveform, typing caret, marquee, scroll reveals. All CSS or tiny hooks; everything stops under `prefers-reduced-motion`.
- The hero card runs the real parser on three sentences (Hinglish with a correction, Devanagari, a payment). It is not a mockup, and the page says so.
- Copy makes no stats, testimonials or logo claims (a test enforces this).

## Brand kit (v3)
Real logo from the concept board (vectorised), full icon set and social card, a floating pill nav, a Wispr-style voice ribbon, layered parallax floats, a phone-in-hand section with the real Zaro screen, a poster section, and a giant footer wordmark. See `docs/BRAND.md` and `docs/PHOTO-CREDITS.md` (the photo licences need your confirmation before a public launch).
