# Evaluation Remediation Status

Mapped 1:1 to [HCPS_RFP_Demo_Evaluation.md](./HCPS_RFP_Demo_Evaluation.md) Section 6–7.

**Legend:** Done = shipped in app · Process = documented / out-of-repo · Partial = code present, needs live proof in walkthrough

---

## Section 6.1 — Must-fix

| # | Feedback item | Status | Where to see it |
|---|---------------|--------|-----------------|
| 1 | UC1 chatbot: multilingual switch, source attribution, AI self-ID, escalation to helpdesk | **Done** | Community → Ask HCPS |
| 2 | UC2 Socratic tutor (guides, does not give the answer) | **Done** | Student → GAI Tutor + Socratic banner |
| 3 | UC5 Division Decision Support + root-cause (8th-grade math) | **Done** | Division Leader → Decision Support |
| 4 | Strip debug/mock/interview language from user-visible screens | **Done** | Landing, admin, footer, toasts |
| 5 | Verify Arabic / Dari RTL before Equity claim | **Done** | Language switcher → العربية / دری on chat |
| 6 | Reconcile pricing ($450k Y1 vs $730k narrative) | **Process** | [INTERVIEW_CHECKLIST.md](./INTERVIEW_CHECKLIST.md) — proposal team |

---

## Section 6.2 — High-impact adds

| # | Feedback item | Status | Where to see it |
|---|---------------|--------|-----------------|
| 7 | Attachment J use-case labels on screens | **Done** | `Use Case N` badge on hub + feature pages |
| 8 | Prompt/context + provenance disclosure | **Done** | Expand “How was this generated?” on AI replies |
| 9 | Citation under each Suggested Intervention | **Done** | Teacher → Insights → Generate plan |
| 10 | Human reviewer triage of escalated items | **Done** | Analytics → Review queue tab |
| 11 | Connected sources strip (PowerSchool, etc.) + no write-back | **Done** | Master Schedule / Data Analysis |
| 12 | Mobile / responsive breakpoint | **Done** | CSS breakpoints; resize browser &lt; 768px |
| 13 | Model-agnostic routing UI | **Done** | Header → Models |
| 14 | Live walkthrough in UC1→UC5 order | **Done** | [DEMO_WALKTHROUGH.md](./DEMO_WALKTHROUGH.md) |

---

## Section 6.3 — Polish

| # | Feedback item | Status | Where to see it |
|---|---------------|--------|-----------------|
| 15 | WCAG / 508 / VA Access Act callouts | **Done** | Responsible AI panel → Accessibility |
| 16 | SOC 2 / ISO 27001 “in process” honesty | **Done** | Responsible AI panel |
| 17 | Architecture “not a rebranded chatbot” visual | **Done** | [public/hcps-gai-architecture.svg](./public/hcps-gai-architecture.svg) |

---

## Section 7 — Consistency notes

| # | Item | Status |
|---|------|--------|
| 18 | 30ms = network latency (not LLM time) | **Process** — talking point in DEMO_WALKTHROUGH |
| 19 | Six languages (not five) | **Done** — switcher already has 6 |
| 20 | PowerSchool consumption-only | **Done** — Connected sources note |

---

## Summary

| Bucket | Done | Process / out-of-repo |
|--------|------|------------------------|
| 6.1 Must-fix | 5 / 6 | 1 (pricing) |
| 6.2 High-impact | 8 / 8 | — |
| 6.3 Polish | 3 / 3 | — |
| 7 Consistency | 2 / 3 | 1 (30ms talk track) |

**Only open gate before July 20:** pricing reconciliation with the proposal team.

**Interview code backlog:** see [`../docs/INTERVIEW_IMPLEMENTATION_BACKLOG.md`](../docs/INTERVIEW_IMPLEMENTATION_BACKLOG.md) — P0–P2 items implemented July 12, 2026.
