# Portfolio Theme: "Working Draft"

An engineer's technical notebook — drafting tables, machinist ledgers, lab notebooks. Paper, ink, graphite. No cyberpunk, no glow, no dark-mode-with-neon-accent. Color is used the way an engineer uses a red pencil: sparingly, to mark what matters.

## Rationale

Most fullstack portfolios flatten a skill set into a tag cloud (Languages / Frameworks / Databases...). This stack is genuinely layered — hardware (ESP32/IoT) → data (Postgres/pgvector) → AI (RAG, agents) → backend → interface — so the design keeps that layering instead of hiding it.

## Color

| Token | Hex | Use |
|---|---|---|
| Paper | `#EDE7D9` | base background — warm kraft/manila, not cream |
| Ink | `#22271F` | primary text, near-black with a graphite-green undertone |
| Ledger Line | `#9C9584` | rules, grid lines, dividers |
| Brass | `#A9752B` | primary accent — annotations, links, active states |
| Signal Green | `#4C5F49` | secondary accent — AI/data-related content (RAG, vector search, agents) |
| Redline | `#8C3B2E` | rare use — corrections, callouts, "note to self" marginalia |

## Type

- **Display:** Fraunces (or Source Serif 4) — serif with ink-trap detailing, set large, slightly condensed. Reads like typeset engineering documentation, not a magazine headline.
- **Body:** Public Sans or Inter — quiet, legible, gets out of the way.
- **Utility / data / code:** IBM Plex Mono — stack labels, terminal snippets, API routes, version numbers.

## Layout — "cross-section," not a skills grid

One continuous vertical cross-section, ordered by where a request actually travels through the stack:

```
┌─────────────────────────────────────┐
│  HERO — a single request, traced     │
│  "trace a login → RBAC → session"    │
├─────────────────────────────────────┤
│  01  INTERFACE                       │
│      React · Flutter · Angular ·     │
│      Three.js/GSAP · Chart.js        │
│  ┄┄┄┄┄┄┄┄ signal line ┄┄┄┄┄┄┄┄┄┄┄     │
│  02  SERVICE                         │
│      Node/Express · Servlets/JSP ·   │
│      REST · bcrypt/sessions · RBAC   │
│  ┄┄┄┄┄┄┄┄ signal line ┄┄┄┄┄┄┄┄┄┄┄     │
│  03  DATA                            │
│      Postgres+pgvector/HNSW ·        │
│      MySQL · Firebase                │
│  ┄┄┄┄┄┄┄┄ signal line ┄┄┄┄┄┄┄┄┄┄┄     │
│  04  INTELLIGENCE                    │
│      Self-hosted Llama3/Gemma2 ·     │
│      RAG · ReAct agents · LoRA/PEFT  │
│  ┄┄┄┄┄┄┄┄ signal line ┄┄┄┄┄┄┄┄┄┄┄     │
│  05  EDGE                            │
│      ESP32/IoT · OpenCV/facial auth  │
│      · QR capture · Cloudflare Tunnel│
├─────────────────────────────────────┤
│  PROJECTS — case studies, not a grid │
│  (HRMS-AI, ROH ERP, lovewave)        │
├─────────────────────────────────────┤
│  CONTACT — plain, no gimmicks        │
└─────────────────────────────────────┘
```

Numbering is justified here (unlike most portfolios) because it's a real sequence — the actual path a request takes through the systems.

## Signature element

A thin ink line — the "signal trace" — runs down the left margin of the page, connecting the five layers. As you scroll, a small dot travels down it, and at each layer it briefly annotates in Brass, like a hand-marked note on a schematic:

- → auth check
- → hybrid search
- → agent decides next action

Motion is tied directly to real work (RAG, HITL agent flow), not decoration for its own sake. One bold move; everything else stays quiet.

## Copy tone

Written like documentation, not a sales pitch.

- Yes: "Handles session auth via bcrypt + express-session, RBAC enforced per route."
- No: "Expertly crafted secure authentication."

Plain verbs, specific nouns, matches the ledger aesthetic throughout.
