<p align="center">
  <h1 align="center">Zaro </h1>
</p>

<p align="center">
  <strong>Voice-First Khata & Dispute-Proof Billing for India's 12 Million Kirana Counters</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.5-3178C6?style=flat-square&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss" alt="Tailwind" />
  <img src="https://img.shields.io/badge/Docker-Ready-2496ED?style=flat-square&logo=docker" alt="Docker" />
  <img src="https://img.shields.io/badge/Tests-220%20Passing-10B981?style=flat-square" alt="Tests" />
  <img src="https://img.shields.io/badge/Silent%20Errors-0%20%2F%20146-emerald?style=flat-square" alt="Benchmark" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/India%20Runs%20on%20Voice-Scaler%20x%20Wispr%20Flow-FF5722?style=flat-square" alt="Hackathon" />
  <img src="https://img.shields.io/badge/Track-Small%20Business%20%2F%20Livelihoods-4CAF50?style=flat-square" alt="Track" />
  <img src="https://img.shields.io/badge/Built%20By-Dipak%20Dhangar-9333EA?style=flat-square" alt="Author" />
</p>

<p align="center">
  <a href="#problem">Problem</a> •
  <a href="#solution">Solution</a> •
  <a href="#features">Features</a> •
  <a href="#evidence--benchmarks">Evidence</a> •
  <a href="#architecture">Architecture</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#setup--quickstart">Setup</a> •
  <a href="#api-reference">API</a> •
  <a href="#creator">Creator</a>
</p>

<p align="center">
  <a href="https://zaro-te2m.vercel.app/"><strong>Live Demo</strong></a> •
  <a href="https://youtu.be/X6ZFceWXRMU"><strong>Demo Video</strong></a> •
  <a href="docs/ARCHITECTURE.md"><strong>Architecture Spec</strong></a> •
  <a href="docs/RESEARCH_AND_DEVELOPMENT.md"><strong>R&D Findings</strong></a> •
  <a href="docs/BENCHMARK.md"><strong>Benchmark Report</strong></a>
</p>

---

## Overview

**Zaro** is an offline-first, sub-5-millisecond counter voice operating system built specifically for India’s 12 million kirana store owners. 

Say a sale out loud at the counter and Zaro writes it into the khata as an itemised udhaar entry. When it isn't sure who the customer is or what the total was, it holds the entry for one tap instead of guessing.

* **khata** = *the shop's informal credit ledger.*
* **udhaar** = *a sale on credit, to be settled later.*

```
"sharma ji corner wale ko do kilo chawal ek pao chini 165 udhaar"
  ──[ Sub-5ms Deterministic Parse ]──▶  ✓ Verified: 2 kg Chawal + 250 g Chini = ₹165
                                        💬 WhatsApp Itemized Receipt with UPI /pay Link
```

---

## Problem

### The Reality of Kirana Counters Today

India's retail landscape is powered by **12+ million neighborhood kirana stores**, handling over **$500+ billion** in annual unorganized commerce. Over **80% of transactions** rely on informal credit (*udhaar*), which binds local communities together.

**The fundamental bottleneck:** During the 7 PM rush hour, a solo shopkeeper has both hands physically occupied—scooping grains, balancing weighing scales, and packaging goods—while a queue of customers waits.

### What We Discovered at the Counter

Traditional bookkeeping tools fail under counter conditions:

| Method | Time Required | Physical Friction | Operational Failure |
|:---|:---:|:---|:---|
| **Manual Smartphone Apps** | 35–45 seconds | Eyes locked to screen, typing names & line items | **Queue breaks down.** Shopkeeper abandons app during rush hour. |
| **Paper Pad Scraps** | 5–10 seconds | Scribbled lump-sums (`Sharma Ji 165`) | **No itemisation.** Triggers month-end disputes (*"Maine itna kab liya?"*). |
| **Verbal Recollection** | 0 seconds | Pure mental memory | **Silent revenue leakage.** Unrecorded sales and misplaced trust. |

### The Two Costly Failures of Paper Khata

1. **The Itemisation Void & Month-End Disputes:** Scribbling a lump-sum like *"Sharma Ji 165"* lacks item details. Three weeks later, when the customer comes to clear their balance, disputes erupt over what was actually taken.
2. **The Awkward Relationship Damage:** When a customer repays debt, shopkeepers frequently forget to strike out the paper entry. Sending automated payment reminders chasing someone who already paid permanently damages neighbourhood trust.

```
Current Kirana Dilemma:
  Typing 35-45s per customer  ──▶  Queue walks away to competitor
  Scribbling lump-sums on paper ──▶  Month-end disputes & lost revenue
```

---

## Solution

### Our Approach: Voice-First with Zero Silent Errors

Instead of forcing a shopkeeper to type on glass, Zaro turns free-form counter speech—spoken in natural Hindi, English, Hinglish, or Devanagari—into verified, itemised credit entries in **under 5 milliseconds**, completely offline.

### The Zaro Operational Advantage

| Dimension | Manual Khata Apps | Paper Diaries | **Zaro Voice OS** | Advantage |
|:---|:---:|:---:|:---:|:---|
| **Entry Latency** | 35–45 seconds | 5–10 seconds | **< 5 ms deterministic parse** | **90% faster** |
| **Physical Friction** | Both hands occupied | One hand occupied | **100% hands-free voice** | Operates while packing goods |
| **Itemisation** | High friction to add rows | Lump-sum total only | **Auto-itemised quantities & units** | E.g. `2 kg chawal + 250 g chini` |
| **Mid-Sentence Fixes** | Manual backspacing | Scribbled-out illegible text | **Native retraction grammar** | Discards `145`, commits `165` on *"nahi"* |
| **Ambiguity Safety** | Silent mis-selection | Identical names confused | **Confidence-gated Voice Drafts** | Holds for 1-tap disambiguation |
| **Phonetic Near-Miss** | Silent booking error | Misattributed balances | **Fuzzy confidence capping** | Holds *"Rajesh"* vs *"Ramesh Bhai"* |
| **Customer Proof** | App screenshot | Argument over paper ledger | **Instant WhatsApp receipt link** | Itemised bill + embedded `/pay` UPI QR |
| **Repayment Friction** | Manual ledger strike-out | Manual page crossing | **Automated reminder kill-switch** | Flips to *"Cancelled · paid"* on payment |
| **Cloud Dependency** | Requires active cloud sync | Offline | **100% in-browser deterministic engine** | Zero API keys required |

### How It Works

```
  Step 1: Speak Naturally
  "sharma ji corner wale ko do kilo chawal, ek pao chini, 165 udhaar"
                            │
                            ▼
  Step 2: Deterministic Indic Normalisation & Grammar Gate (<5ms)
  • Extracts customer: c_sharma (Sharma Ji Corner Wale)
  • Parses units: "ek pao" ──▶ 250 grams | "do kilo" ──▶ 2 kg
  • Verifies price sanity: total ₹165 matches transcript numbers
                            │
                            ▼
  Step 3: Verification & Instant Customer Hand-Off
  • Confidence score = 0.97 (>= 0.85 threshold) ──▶ Auto-Committed Verified Entry
  • Updates customer balance (+₹165)
  • One-tap WhatsApp receipt sent with itemised breakdown & live UPI payment QR
```

---

## Features

### 8-Intent Counter Voice OS Matrix

Zaro is purpose-built to handle the exact linguistic nuances, colloquialisms, and retractions of Indian retail:

| # | Counter Intent / Pattern | Real Spoken Utterance | Zaro Deterministic Behavior | Verification Outcome |
|:---:|:---|:---|:---|:---:|
| **1** | **Clean Udhaar Sale** | *"Sharma ji corner wale ko do kilo chawal, ek pao chini, 165 udhaar"* | Resolves customer `c_sharma`, 2 kg rice, 250 g sugar, total ₹165. | **Verified** (auto-committed) |
| **2** | **Mid-Sentence Correction** | *"Sunita didi ko aadha kilo dal, ek litre tel, 145... nahi 165 udhaar"* | Detects retraction token *"nahi"*; discards 145, locks in ₹165 without double-counting. | **Verified** (auto-committed) |
| **3** | **Ambiguous Customer Hold** | *"Sharma ko teen kilo atta, sau rupaye udhaar"* | Matches 2 saved customers (`Sharma Ji` vs `Sharma Medical`). Refuses to guess. | **Amber Draft** (`customer_ambiguous`) |
| **4** | **Phonetic Near-Miss Guard** | *"Rajesh ko do sau udhaar"* | Phonetic match to saved *Ramesh Bhai* capped below 0.85 threshold. Asks *"Ramesh Bhai? Sahi hai?"*. | **Amber Draft** (`customer_fuzzy`) |
| **5** | **Per-Unit Rate Guard** | *"Sunita didi ko 50 rupaye kilo chawal udhaar"* | Recognises `50/kg` rate without quantity; never books bare ₹50 as total. | **Amber Draft** (`total_unclear`) |
| **6** | **Missing Amount Hold** | *"Mohan chacha ko ek kilo chini aur ek packet maggi udhaar"* | Itemised list parsed; prompts shopkeeper for missing rupee total. | **Amber Draft** (`total_missing`) |
| **7** | **Payment & Reminder Kill-Switch** | *"Ramesh bhai ne sau rupaye diye"* | Balance debited ₹100; pending payment reminder immediately cancelled as `paid`. | **Verified** (auto-committed) |
| **8** | **Voice Draft Disambiguation** | *Tap customer name or speak "Sharma Ji"* | Patches ambiguous field and promotes draft to verified ledger entry in 1 tap. | **Promoted to Verified** |

### The Zero-Silent-Error Confidence Gate

In financial software, **a wrong entry committed as verified is infinitely worse than asking for confirmation**. 

Every field extracted by Zaro carries an explainable confidence score. An entry is committed automatically only if every field clears **$\ge 0.85$ confidence**. Anything below is held in amber as a **Voice Draft**, tagged with the exact review reason (`customer_ambiguous`, `customer_fuzzy`, `total_unclear`, `total_missing`).

### Dispute-Proof WhatsApp Receipts & UPI `/pay` Links

When an udhaar sale is committed, Zaro formats an itemised receipt message with an embedded payment link (`<origin>/pay?id=...`). The customer receives an itemised breakdown on WhatsApp with a dynamic UPI QR code, eliminating month-end memory disputes.

---

## Evidence & Benchmarks

All metrics and claims are 100% reproducible directly from the repository test suites:

```bash
npm ci
npm test            # 220 tests, 14 suites (100% pass)
npm run typecheck   # Strict TypeScript, 0 errors
npm run bench       # 146-utterance adversarial benchmark
npx tsx benchmarks/run-eval.ts   # 100-utterance Hinglish regression
```

### Measured Proof Table

| Evaluation Suite | Verified Benchmark Metric | Industry Naive Baseline |
|:---|:---:|:---:|
| **Unit & Integration Tests** | **220 / 220 passing** (14 suites) | N/A |
| **TypeScript Typecheck** | **0 errors** (strict mode) | N/A |
| **146-Sentence Adversarial Benchmark** | **0 silent errors** (71 verified, 75 held as draft) | **33 silent wrong bookings** |
| **100-Sentence Hinglish Regression** | **0 silent errors**, **0 false holds** (55/55 verified) | >20% misattributed entries |
| **In-Browser Parse Latency** | **< 5 ms median** (transcript to entry card) | 800–2500 ms (Cloud LLMs) |

### Honest Evaluation Boundaries

* **Text Transcripts vs Audio:** Both benchmarks evaluate text transcripts. Browser speech recognition noise is decoupled from the parser.
* **Adversarial Set Composition:** The 146-sentence benchmark was deliberately constructed with extreme ambiguity and trick cases; a 75/146 draft hold rate is not representative of clean day-to-day speech.
* **Parse Latency vs Speech Latency:** The `<5 ms` measurement covers the deterministic parser. Speaking and browser speech-to-text processing take ~1–2 seconds.
* **No Real-Counter Audio Validation Yet:** Lab-tested on synthetic and counter-modeled utterances; real-world noisy counter audio recordings are planned for next release.

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     BROWSER SPEECH LAYER                        │
│   Web Speech API (hi-IN) / Microphone Input / Sample Chips      │
└─────────────────────────────────┬───────────────────────────────┘
                                  │ Raw transcript string
                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                   DETERMINISTIC PARSER CORE                     │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Canonical Indic Normalizer (src/core/canon.ts)          │   │
│   │ Devanagari ──▶ Roman | Colloquial number expansion       │   │
│   └─────────────────────────────┬───────────────────────────┘   │
│                                 ▼                               │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Number & Unit Grammar + Retraction (src/core/numbers.ts)│   │
│   │ "ek pao" ──▶ 0.25 kg | "145 nahi 165" ──▶ drops 145     │   │
│   └─────────────────────────────┬───────────────────────────┘   │
│                                 ▼                               │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Kirana Domain Extractor (src/adapters/kirana/extract.ts)│   │
│   │ Customer alias & phonetic matching | Item lexicons      │   │
│   └─────────────────────────────┬───────────────────────────┘   │
└─────────────────────────────────┼───────────────────────────────┘
                                  │ Parsed candidate entry
                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                     SAFETY GATE & LEDGER                        │
│                                                                 │
│   Confidence Gate Evaluator (min_confidence >= 0.85)            │
│       ├── Pass (>= 0.85)  ──▶  Green Verified Entry (Committed) │
│       └── Fail (< 0.85)   ──▶  Amber Voice Draft (Awaiting Tap) │
│                                                                 │
│   Session Reducer (src/adapters/kirana/session.ts)              │
│       • Updates customer balance in localStorage                │
│       • Triggers Reminder Kill-Switch on repayment              │
│       • Generates WhatsApp Itemised Receipt + /pay UPI link     │
└─────────────────────────────────────────────────────────────────┘
```

*For complete dataflow specifications and decoupling guarantees, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).*

---

## Tech Stack

| Layer | Technology | Purpose |
|:---|:---|:---|
| **Framework** | Next.js 14 (App Router) | High-performance React web framework |
| **Frontend UI** | React 18, Tailwind CSS | Responsive, counter-friendly glassmorphism UI |
| **Language** | TypeScript 5.5 (Strict) | End-to-end type safety across parsing and ledger |
| **Speech Layer** | Web Speech API (`hi-IN`) | Zero-latency, browser-native Indic speech recognition |
| **Parsing Engine** | Deterministic Regex & AST Grammar | Sub-5ms execution with zero LLM hallucination risks |
| **Containerization** | Docker, Docker Compose | Instant single-command evaluation for judges |
| **Persistence** | Browser `localStorage` | Fast, offline-first client-side persistence |

---

## Project Structure

```
zaro/
├── benchmarks/                 # Automated benchmark test runners
│   ├── eval-corpus.ts          # 100-sentence Hinglish test corpus
│   └── run-eval.ts             # Benchmark execution harness
├── docs/                       # Engineering & research documentation
│   ├── ARCHITECTURE.md         # Mermaid diagrams & pipeline specifications
│   ├── BENCHMARK.md            # 146-sentence benchmark taxonomy & results
│   ├── benchmark.json          # Verifiable benchmark dataset
│   └── RESEARCH_AND_DEVELOPMENT.md # 4 empirical engineering case studies
├── public/                     # Static assets & icons
├── src/
│   ├── adapters/
│   │   └── kirana/             # Kirana counter domain adapter
│   │       ├── demo.ts         # Pre-seeded customer fixtures & sample chips
│   │       ├── entry.ts        # Entry schema & confidence scorer
│   │       ├── extract.ts      # Domain extractor (customers, items, prices)
│   │       ├── session.ts      # Reducer state machine (ledger & reminders)
│   │       └── ui.tsx          # Interactive counter UI & receipts
│   ├── app/
│   │   ├── api/parse/          # Headless HTTP REST API endpoint
│   │   ├── pay/                # WhatsApp dispute-proof receipt landing page
│   │   ├── layout.tsx          # Root layout & meta tags
│   │   └── page.tsx            # Main application entry point
│   ├── core/                   # Decoupled core parsing engine
│   │   ├── canon.ts            # Indic phonetic & Devanagari normalizer
│   │   ├── numbers.ts          # Indic number grammar & retraction parser
│   │   └── types.ts            # Core AST & token type definitions
│   └── components/             # Reusable UI primitives
├── tests/                      # 14 test suites (220 automated unit tests)
│   ├── bench/                  # 146-sentence adversarial bench test suite
│   ├── nearmiss.test.ts        # Phonetic customer near-miss tests
│   └── probes.test.ts          # Edge-case speech pattern probes
├── Dockerfile                  # Standalone production container definition
├── docker-compose.yml          # Single-command local container orchestration
└── package.json
```

---

## Setup & Quickstart

### Prerequisites
* **Node.js** `>= 18.0.0` (or Docker)
* **Chrome or Edge Browser** (for native Web Speech API microphone support)

### Option 1: Docker (Single Command — Recommended for Judging)

Zero setup, no `.env` required, no external API keys needed:

```bash
# 1. Clone repository
git clone https://github.com/dipakdhangar/zaro.git
cd zaro

# 2. Build and launch container
docker compose up --build
```
Open **`http://localhost:3000`** in Google Chrome or Microsoft Edge.

---

### Option 2: Local Node.js Setup

```bash
# 1. Install dependencies
npm ci

# 2. Verify all test suites
npm test

# 3. Start local development server
npm run dev
```
Open **`http://localhost:3000`** in your browser.

---

### ⏱️ Try It in Two Minutes (Walkthrough)

Tap the microphone icon (or click the sample chips) and speak these 4 utterances in order:

1. **Clean Udhaar:**  
   *"Sharma ji corner wale ko do kilo chawal, ek pao chini, 165 udhaar"*  
   $\to$ Commits verified: 2 kg rice, 250 g sugar, total ₹165. Updates Sharma Ji's ledger balance.
2. **Mid-Sentence Self-Correction:**  
   *"Sunita didi ko aadha kilo dal, ek litre tel, 145... nahi 165 udhaar"*  
   $\to$ Commits ₹165. The `145` is dropped as a retraction on *"nahi"*.
3. **Ambiguity Disambiguation:**  
   *"Sharma ko teen kilo atta, sau rupaye udhaar"*  
   $\to$ Held as an amber Voice Draft (`customer_ambiguous`). Tap **Sharma Medical** to commit.
4. **Repayment & Reminder Kill-Switch:**  
   *"Ramesh bhai ne sau rupaye diye"*  
   $\to$ Balance clears to ₹0. Pending payment reminder is automatically cancelled with `paid`.

---

## API Reference

### `POST /api/parse`
Headless parser endpoint for counter speech transcripts.

#### Request
```json
POST /api/parse
Content-Type: application/json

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

#### Response (`200 OK`)
```json
{
  "entry": {
    "id": "ze_mx3ckohh_0",
    "merchant_id": "gupta_kirana",
    "status": "verified",
    "kind": "sale",
    "raw_transcript": "Sharma ji corner wale ko do kilo chawal, ek pao chini, 165 udhaar",
    "customer": { 
      "value": "c_sharma", 
      "confidence_score": 0.97, 
      "needs_review": false 
    },
    "items": [
      { "name": "chawal", "qty": 2, "unit": "kg", "amount": null },
      { "name": "chini", "qty": 0.25, "unit": "kg", "amount": null }
    ],
    "total": { 
      "value": 165, 
      "confidence_score": 0.97, 
      "needs_review": false 
    },
    "payment_type": { 
      "value": "udhaar", 
      "confidence_score": 0.95, 
      "needs_review": false 
    },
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

---

## Known Limits & Tradeoffs

1. **Browser Native Speech Support:** Voice input uses the browser's `webkitSpeechRecognition` engine (fixed to `hi-IN`). Fully supported on Chrome and Edge. On Safari/Firefox, use the sample chips or "Type instead".
2. **Offline Parser vs. Microphone Recognition:** The parser, grammar rules, session reducer, and audit logs run 100% offline inside the client bundle. Speech-to-text requires device internet as dictated by Google Chrome's Web Speech engine.
3. **Optional LLM Fallback:** Zero external API keys are required. If `GROQ_API_KEY` or `GEMINI_API_KEY` is provided, an optional second-pass LLM can parse irregular phrasing, with strict number-grounding against transcript numbers.
4. **WhatsApp Receipt Resolution:** WhatsApp links resolve to `<origin>/pay?id=...`. On `localhost`, a mobile hand-off cannot reach the container; a deployed HTTPS domain is used for live mobile testing.
5. **Fixtures Seed Data:** Pre-seeded customer names, balances, and phone numbers (`91000000000X`) are mock test fixtures.
6. **Local Persistence:** Ledger state is persisted directly in browser `localStorage`.

---

## Creator

| Name | Role | Focus Area | Location |
|:---|:---|:---|:---|
| **Dipak Dhangar** | Creator & Lead Engineer | Full-Stack Architecture, Indic Parsing, Audio Engine | Shirpur, Maharashtra, India |

* **Hackathon:** [India Runs on Voice](https://wisprflow.ai/) (Scaler x Wispr Flow)
* **Track:** Small Business / Livelihoods

---

## Documentation

* [ARCHITECTURE.md](docs/ARCHITECTURE.md) — Comprehensive system architecture, decoupling specs, and Mermaid diagrams.
* [RESEARCH_AND_DEVELOPMENT.md](docs/RESEARCH_AND_DEVELOPMENT.md) — 4 empirical case studies and production lessons learned.
* [BENCHMARK.md](docs/BENCHMARK.md) — 146-sentence adversarial benchmark taxonomy, methodology, and error analysis.

---

<p align="center">
  <strong>Zaro — Don't type your khata, just speak it.</strong>
</p>
