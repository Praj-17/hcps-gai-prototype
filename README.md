# HCPS Generative AI Solution

Front-end React demo for BayInfotech / HCPS RFP #25-2831-4ARA oral interview (July 20, 2026).

## Run locally

```bash
cd hcps-gai-prototype
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Evaluation feedback status

See **[EVALUATION_STATUS.md](./EVALUATION_STATUS.md)** for a Done / Process checklist mapped to every item in `HCPS_RFP_Demo_Evaluation.md` Section 6–7.

See **[../docs/INTERVIEW_IMPLEMENTATION_BACKLOG.md](../docs/INTERVIEW_IMPLEMENTATION_BACKLOG.md)** for the July 20 interview punch list (P0–P2).

## Demo walkthrough

See **[DEMO_WALKTHROUGH.md](./DEMO_WALKTHROUGH.md)** for the live demo script in Attachment J order (UC1 → UC5).

See **[INTERVIEW_CHECKLIST.md](./INTERVIEW_CHECKLIST.md)** for pricing reconciliation and pre-interview gates.

Architecture one-pager: **[public/hcps-gai-architecture.svg](./public/hcps-gai-architecture.svg)**

## What's included

- Role switcher with SSO-style sign-in for 6 roles
- UC1: Website chatbot (multilingual, source attribution, PII guardrail, escalation)
- UC2: Socratic tutor + academic planner
- UC3: Staff insights with cited interventions + family intake wizard
- UC4: Master schedule + data analysis + connected sources strip
- UC5: Division leader root-cause query
- Analytics & audit dashboard with human review queue
- Responsible AI panel (Attachment K) + model routing settings
- Scripted JSON only — no backend, no live LLM, no real student data

## Build & test

```bash
npm run build
npm run test:e2e   # requires dev server on :5173
```

## Spec

See `../HCPS_GAI_Prototype_Technical_Plan.md` for the full build specification.
