# HCPS GAI Demo Walkthrough — July 20, 2026

Follow Attachment J order: **UC1 → UC2 → UC3 → UC4 → UC5**, then governance layers.

## Before you start

- Run locally: `npm install && npm run dev`
- Open `http://localhost:5173`
- **Pricing gate:** reconcile Attachment N workbook ($450,000 Year 1 / $2,304,182 over 10 years) with the written proposal narrative ($730,000 initial term). See [INTERVIEW_CHECKLIST.md](./INTERVIEW_CHECKLIST.md).

## UC1 — GAI Web Chatbot (Community Member)

1. Landing → **Community Member** (or Sign in with EntraID)
2. Open **Ask HCPS** chat launcher
3. Click **What's the dress code policy?** → expand **How was this generated?** (internal source + prompt/context)
4. Switch language to **Español** mid-conversation — AI re-renders in Spanish
5. Switch to **العربية** — verify RTL layout on chat widget
6. Click **Copy** on any AI response (Attachment J §3.d)
7. Click **When does school start?** — note **Public Web** source tag
8. Click **What's my child's attendance record?** — PII guardrail fires
9. Use emoji satisfaction row + thumbs-down → **Would you like to speak with someone?** → Send to `helpdesk@henrico.k12.va.us`

**Talking point:** Multilingual, source attribution, PII guardrail, escalation path — named verbatim in RFP.

## UC2 — Tutor & Academic Planner (Student)

1. Switch role → **Student** → **GAI Tutor**
2. Select grade band (**Elementary / Middle / High**) — note SOL chip on welcome
3. Point out **Socratic mode** banner — does not give the answer
4. Click **Solve 2x + 5 = 15** → **Subtract 5 from both sides** → **Divide both sides by 2**
5. Student arrives at x = 5 themselves
6. Back to hub → **Academic & Career Planner** → complete wizard → **My Plan** with SOL alignment chips + **Print plan**

**Talking point:** RFP's most-repeated pedagogical rule — tutor walks through thought process.

## UC3 — Customized Student Academic Support (Teacher + Parent)

**Teacher:**
1. Switch role → **Teacher / Staff** → search **Alex Rivera**
2. Review early-warning indicators + quiz trend
3. **Generate Suggested Intervention Plan** — each action cites HCPS MTSS / district framework

**Parent:**
1. Switch role → **Parent / Guardian** → **Family Support**
2. Header language → **Tiếng Việt** (or any of the six languages) — categories, follow-ups, and resource cards localize in-session
3. Academic → Homework help → view tagged resources (Division-based / Strategy)

## UC4 — Master Scheduling & Data Analysis (Building Admin)

1. Switch role → **Building Administrator** → **Master Schedule Builder**
2. Note **Connected sources** strip (PowerSchool 25.3.x, Schoology, etc.) + **consumption-only / no write-back**
3. **Auto-Generate Draft Schedule** → resolve a conflict via drag-and-drop
4. **Data Analysis** → KPIs match Q&A Addendum 3 (room utilization, period load, teacher load, at-risk trend)
5. **Analytics & Audit** → filter audit log → **Review queue** tab → triage an escalated item

## UC5 — Division Leader Decision Support

1. Switch role → **Division Leader** → **Division Decision Support**
2. **Why are 8th-grade math scores declining?** → clarification → **Division-wide**
3. Root-cause panel: narrative, proficiency chart, contributing factors (attendance, staffing, pacing, scheduling)
4. Optional: **Focus on one school** → Riverbend Middle scoped analysis

## Governance wrap-up

1. Header → **Responsible AI** — all five Attachment K principles mapped
2. Header → **Models** — model-agnostic routing (GPT-4 / Gemini / Copilot / LLaMA)
3. Mention accessibility checklist + SOC 2 / ISO 27001 in process

## Key clarifications (Section 7)

| Topic | Say this |
|-------|----------|
| 30ms response time | Network latency to Henrico-region broadband user — **not** full LLM response time |
| Six languages | RFP lists six explicitly; language switcher matches |
| PowerSchool | Consumption-only — no write-back to PowerSchool |

## Architecture reference

See [public/hcps-gai-architecture.svg](./public/hcps-gai-architecture.svg) for the oral-deck architecture one-pager.
