# Interview Checklist — Out-of-Repo Gates

## Pricing reconciliation (15 pts — CRITICAL)

Before July 20, align these numbers with the proposal team:

| Source | Amount |
|--------|--------|
| Attachment N pricing workbook — Year 1 (all 5 use cases) | **$450,000** |
| Attachment N — 10-year total | **$2,304,182** |
| Written proposal narrative — Initial Term (Implementation + Year 1) | **$730,000** |

**Action:** Pick one authoritative figure set for the oral presentation and negotiation. The invitation letter requires being prepared to discuss and negotiate pricing — a mismatch is the easiest point for evaluators to catch.

## Demo readiness

- [ ] All five Attachment J use cases demonstrable live (see [DEMO_WALKTHROUGH.md](./DEMO_WALKTHROUGH.md))
- [ ] Responsible AI panel claims each backed by a live click
- [ ] Arabic/Dari RTL verified on UC1 chat
- [ ] No user-visible "mock", "demo", "prototype", or "UI-only" strings on landing or admin screens
- [ ] E2E passes: `npm run test:e2e` (with dev server running)

## Oral presentation logistics

- **Date:** July 20, 2026, 9:45–10:45 AM
- **Location:** Trampton Technology Center, Sandston, VA
- **Format:** 15 min welcome + 45 min presentation/discussion
- **Max 3 associates in person**

## 30ms latency clarification

If asked about sub-30ms response time: state it as **network latency** to a Henrico-region broadband user per Q&A Addendum 3 — not LLM inference time (realistic LLM ranges: seconds for simple prompts, ~15s complex, up to ~30s for in-depth/visualizations).
