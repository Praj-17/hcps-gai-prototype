# HCPS Generative AI — Interview Prototype

Front-end-only React demo for BayInfotech / HCPS RFP #25-2831-4ARA oral interview (July 20, 2026).

## Run locally

```bash
cd hcps-gai-prototype
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## What's included

- Role switcher (mock SSO) for 6 roles
- UC1: Website chatbot (policy Q&A, language switch, PII guardrail, escalation)
- UC2: Socratic tutor + academic planner
- UC3: Staff student insights + family intake wizard
- UC4: Master schedule auto-generate + conflict drag-and-drop + analysis charts
- UC5: Division leader root-cause query
- G6: Analytics & audit dashboard
- G7: Responsible AI panel (HCPS Attachment K principles)
- Scripted JSON only — no backend, no live LLM, no real student data

## Build

```bash
npm run build
npm run preview
```

## Spec

See `../HCPS_GAI_Prototype_Technical_Plan.md` for the full build specification.
