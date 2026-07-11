HCPS RFP 25-2831-4ARA - Demo Prototype Evaluation

_Buyer / Evaluator Read of the Generative AI Solution Prototype_

Prepared for: Maulik Shyani, President, BayInfotech LLC | Oral Presentation: July 20, 2026, 9:45-10:45 AM, Trampton Technology Center

# 1\. Bottom Line

This is graded the way HCPS will actually grade it: against the RFP's own 100-point rubric (Technical Approach/Capability/Function 40 pts, Project Approach/Timeline 20 pts, Experience/Qualifications 20 pts, Price 15 pts, Quality/Clarity of Proposal & Oral Presentation 5 pts), the five mandatory use cases in Attachment J, and the five Guiding AI Principles in Attachment K. Short answer: this is not 100% compliant yet, and no honest evaluator would say so. It is, however, a genuinely strong, well-designed foundation that already covers the hardest-to-fake parts of the RFP - and it has a clear, short punch list to close the gap before July 20.

What's working in your favor: the screens shown for Use Case 3 (Customized Student Academic Support), Use Case 4 (Master Scheduling & Data Analysis), and the Analytics & Audit/TRiSM monitoring layer are specific, on-brand, and line up almost word-for-word with language pulled directly from the RFP and the Q&A Addendum - including KPI categories (room utilization, period load, teacher load, schedule conflicts) that HCPS only revealed in Addendum 3, not the base RFP. That level of specificity reads as "we actually read the whole procurement file," which is rare and will register with evaluators.

What's working against you: no screenshot shows the three interaction screens evaluators will most want to see - the Use Case 1 chatbot conversation, the Use Case 2 Socratic tutor conversation, and the Use Case 5 Division Leader root-cause query screen. These are three of the five mandatory use cases, they are explicitly scored inside the 40-point Technical criterion, and Use Case 2's "tutor must not give the answer" requirement is the single most repeated pedagogical rule in the entire RFP. Right now the demo cannot prove it. Section 6 below is the fix list, ranked by priority.

**Working estimate against HCPS's own 100-point rubric, based only on what's been demonstrated so far: roughly 65-70/100, with a realistic, fixable path to 90+ if the Section 6 list is closed out before the interview.**

# 2\. What HCPS Is Actually Grading

## 2.1 Evaluation Criteria (100 pts total)

| **Criterion**                                                                  | **Weight** | **Maps to Tabs**   |
| ------------------------------------------------------------------------------ | ---------- | ------------------ |
| Technical Approach, Capability and Function - ability to meet Section II scope | **40**     | 2,3,8-16,21,22     |
| Project Approach, Timeline and Milestones                                      | **20**     | 8,17,18,21         |
| Experience, References and Qualifications                                      | **20**     | 4,5,6,7            |
| Price                                                                          | **15**     | 20 (Cost Proposal) |
| Quality/Clarity of Proposal Submission & Oral Presentation                     | **5**      | Section II         |

_Note the trap: the oral presentation line item is nominally worth only 5 of 100 points, but the RFP text separately requires the successful offeror to "demonstrate meaningful progress toward the delivery of a fully functional, production-ready GAI Solution by providing a working prototype or live demonstrations aligned with the RFP's defined requirements and use cases." Attachment J's five use cases are graded inside the 40-point Technical bucket, not the 5-point presentation line. The demo is functionally an audit of the 40-point claim, even though it's formally scored as 5 points._

## 2.2 The Five Mandatory Use Cases (Attachment J)

- UC1 - GAI Web Chatbot for Students, Families, and Community Members
- UC2 - GAI Tutor and Academic Planner (K-12, Career, Higher Ed)
- UC3 - GAI Solution for Customized Student Academic Support
- UC4 - GAI Solution for Master Scheduling and Data Analysis
- UC5 - GAI Solution for Division Leaders (Decision Making / Root Cause Analysis)

Per Q&A: "No use case will be indicated as more important than any others. All must be delivered to production in \[the\] 2-year contract period." HCPS also confirmed phased delivery is acceptable, but all five are contractually mandatory.

## 2.3 The Five Guiding AI Principles (Attachment K)

- Purposeful and Responsible
- Privacy and Security
- Human Oversight and Control
- Equitable and Inclusive
- Transparent, Explainable, and Reliable

HCPS wrote this document themselves after "2+ years" of AI governance groundwork. Evaluators will very likely have it open during your presentation. Mapping demo features 1:1 to these five principles - which the prototype's Responsible AI panel already does - is a genuinely smart move. Just make sure every claim in that panel is one you can back up live (see Section 6.5).

## 2.4 Oral Presentation Logistics (from the interview invitation)

- Date/Time: July 20, 2026, 9:45-10:45 AM
- Location: Trampton Technology Center, 555 Trampton Road, Suite A, Sandston, VA 23150 (in person)
- Format: 15 min Welcome/Introductions, 45 min Presentation and Discussion
- Max 3 associates in person; additional associates may join virtually
- Be prepared to discuss: firm/key-personnel qualifications, comparable experience, service approach, how requirements will be met, AND present the price proposal and be prepared to negotiate

_Per Q&A Addendum 3: "No expectation of a demo during presentation. Screenshots would be helpful during the presentation to illustrate company maturity. If a demo addresses specific use cases in the RFP, HCPS would entertain seeing the functionality for offeror to demonstrate maturity in the GAI market addressing specific RFP requirements/use cases." Translation: a demo is optional, but HCPS explicitly frames it as evidence of market maturity - which raises the bar. A demo that looks unfinished or clearly built overnight for the interview undercuts the maturity narrative more than showing no demo at all. See Section 6.4._

# 3\. Compliance Checklist - What the Prototype Screens Actually Prove

Status key: Demonstrated (shown working in the screenshots) · Partially Demonstrated (referenced or implied but not fully shown) · Not Shown (no screenshot evidence; may exist but wasn't provided).

| **Requirement Area**                                                                              | **Status**                 | **Evidence / Note**                                                                                                                                                                                                                                |
| ------------------------------------------------------------------------------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Role-based access (6 roles: Student, Parent, Community, Teacher, Building Admin, Division Leader) | **Demonstrated**           | Login/role picker and distinct home screens per role, each with its own nav badge and feature set.                                                                                                                                                 |
| SSO branding (EntraID / Google Workspace / Clever)                                                | **Partially Demonstrated** | Sign-in buttons shown; page explicitly labeled "mock SSO," so no evidence of real federation. See 6.4.                                                                                                                                             |
| UC1 - Web Chatbot (multilingual, source attribution, escalation)                                  | **Not Shown**              | Only an entry card ("Ask HCPS") shown for Parent/Community roles; no chat conversation captured.                                                                                                                                                   |
| UC2 - Socratic AI Tutor ("does not give answers")                                                 | **Not Shown**              | Career/pathway planner is shown and is strong; the tutoring conversation itself is not shown.                                                                                                                                                      |
| UC2 - Career/Academic Planner                                                                     | **Demonstrated**           | Career-field selector → generated pathway plan with recommended courses and next actions.                                                                                                                                                          |
| UC3 - Staff early-warning indicators & suggested interventions                                    | **Demonstrated**           | Attendance/tardy flags, quiz-score trend, "Generate Suggested Intervention Plan" with specific actions.                                                                                                                                            |
| UC3 - Family-facing tailored support / wraparound resources                                       | **Demonstrated**           | Guided intake (support type → follow-up) producing tagged resource cards (Division-based / Strategy).                                                                                                                                              |
| UC4 - Master Schedule Builder (PowerSchool-based automation)                                      | **Demonstrated**           | Auto-generate draft schedule, import/export XLSX/PDF, conflict count. Named school/enrollment shown (Riverbend High, ~1,680 students).                                                                                                             |
| UC4 - Data Analysis / scheduling KPIs                                                             | **Demonstrated (strong)**  | KPIs match Q&A Addendum 3 almost exactly: room utilization %, period load (sections & seats), teacher load, class-size distribution, at-risk trend.                                                                                                |
| UC5 - Division Leader interactive querying / root-cause analysis                                  | **Not Shown**              | Only an entry card ("Division Decision Support") shown; the query/root-cause screen itself is not shown.                                                                                                                                           |
| Audit logging (role, event type, severity, status)                                                | **Demonstrated (strong)**  | Full log table with PII declines, escalations, flagged content, export events across all 6 roles.                                                                                                                                                  |
| Usage analytics dashboard / exportable reporting                                                  | **Demonstrated**           | Interaction/flag/satisfaction/active-user KPIs, usage-by-role chart, filters, Export button.                                                                                                                                                       |
| Model versioning / update history disclosure                                                      | **Partially Demonstrated** | Shown once, in a small admin-only footer note ("G5: GAI-Prototype v1.0 (mock)") - not surfaced anywhere a family/student/teacher would see it.                                                                                                     |
| Source attribution + prompt/context disclosure                                                    | **Partially Demonstrated** | Claimed as a feature in the Responsible AI overview panel; not independently shown in an actual response screen. "Prompt/context used" disclosure specifically isn't evidenced anywhere.                                                           |
| Multilingual support (6 languages incl. RTL)                                                      | **Partially Demonstrated** | All 6 languages in the switcher (Eng/Español/العربية/دری/Português/Tiếng Việt); only Vietnamese carries a "(demo)" tag suggesting functional translation. RTL for Arabic/Dari is claimed in the trust panel but not independently shown rendering. |
| Feedback / escalation loop ("exit" venue, thumbs-down → human)                                    | **Partially Demonstrated** | A thumbs-down → "Escalated" event appears in the audit log, proving the mechanism exists, but the actual escalation UI/copy ("Would you like to speak with someone?") isn't shown.                                                                 |
| PII / content guardrails                                                                          | **Demonstrated**           | "PII decline" logged as its own event type for Community and Parent roles - good concrete evidence of a working guardrail.                                                                                                                         |
| Accessibility (WCAG 2.1 AA, Section 508, VA IT Access Act)                                        | **Not Shown**              | No visual evidence of screen-reader, keyboard-nav, or contrast testing in any screenshot.                                                                                                                                                          |
| Mobile / cross-device compatibility (iOS, Android, Chromebook, Windows)                           | **Not Shown**              | All screenshots appear to be a single desktop/browser viewport.                                                                                                                                                                                    |

# 4\. Use-Case-by-Use-Case UI/UX Rating

| **Use Case / Flow**                   | **Rating**                               | **Assessment**                                                                                                                                                                                                                                                                                               |
| ------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| UC1 - Chatbot                         | **Not gradable**                         | Can't be scored - no conversation screen was provided. This is the most publicly visible use case (students, families, and the general public); it should be the first thing built if it isn't already.                                                                                                      |
| UC2 - Tutor                           | **Not gradable**                         | Same issue - the RFP's most-quoted single requirement ("walks students through the thought process" instead of giving answers) is unverifiable from what was shared.                                                                                                                                         |
| UC2 - Career/Academic Planner         | **8 / 10**                               | Clean, low-friction flow (pick interests → generated plan with courses + next actions). Reads as genuinely useful, not a mockup. Would benefit from a visible tie to SOL standards, since that's the RFP's specific anchor for academic planning.                                                            |
| UC3 - Teacher / Staff Insights        | **8.5 / 10**                             | Early-warning indicators, quiz trend, and a one-click "Generate Suggested Intervention Plan" are exactly the language of the RFP. Missing: a citation/source for why each intervention was suggested (needed for the Explainability principle).                                                              |
| UC3 - Family Support intake           | **8.5 / 10**                             | Progressive-disclosure intake (support type → refine → resources) is a genuinely good pattern for a stressed parent. Resource tagging (Division-based / Strategy) is a nice transparency touch.                                                                                                              |
| UC4 - Master Schedule Builder         | **9 / 10**                               | The strongest screen in the set. Auto-generate, import/export, conflict counter, named real school context (Riverbend High). This is the one to lead the live demo with.                                                                                                                                     |
| UC4 - Data Analysis / KPIs            | **9 / 10**                               | KPI selection (room utilization, period load, class size, at-risk trend, attendance by grade) almost exactly mirrors what HCPS revealed only in Q&A Addendum 3 - a strong, evaluator-visible signal of diligence.                                                                                            |
| UC5 - Division Decision Support       | **Not gradable**                         | Only the entry card exists in what was shared. Division Leaders are a named persona and likely proximate to the evaluation panel - this gap is the highest-visibility risk in the whole set.                                                                                                                 |
| Analytics & Audit (cross-role, TRiSM) | **8.5 / 10**                             | Directly answers the RFP's II.B.8/II.B.9 logging checklist and explicitly names TRiSM in a footer tag - smart, since TRiSM is a section heading HCPS wrote themselves. Needs a copy pass (see 6.4) to remove developer-facing language.                                                                      |
| Responsible AI overview panel         | **9 / 10 concept, unverified execution** | Mapping all five Attachment K principles to specific, named features is the single best idea in the whole prototype - it does the evaluator's scoring work for them. Every claim in it must be demonstrable live (RTL, source attribution, prompt disclosure) or it becomes a liability instead of an asset. |

# 5\. Overall UI/UX Usability Score

| **Dimension**                         | **Score /10** | **Why**                                                                                                                                                               |
| ------------------------------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Visual design & brand consistency     | **8.5**       | Consistent navy/teal HCPS palette, consistent header/nav pattern across all 6 roles, clean card-based IA.                                                             |
| Information architecture / navigation | **8**         | Predictable "role home → feature cards → detail screen" pattern; consistent "All features" back-navigation.                                                           |
| Role-based workflow completeness      | **6**         | Strong for UC3/UC4; missing conversational core for UC1/UC2/UC5 - three of five mandatory use cases.                                                                  |
| Transparency / AI-disclosure UX       | **7.5**       | Excellent concept (principle-to-feature mapping panel); execution not independently verifiable everywhere it's claimed.                                               |
| Accessibility evidence                | **3**         | No visible proof of WCAG/508/keyboard/screen-reader testing anywhere in the set - a mandatory, scored requirement.                                                    |
| Feedback & escalation loop            | **7**         | Mechanism proven to exist via the audit log; the actual user-facing UI/copy for it isn't shown.                                                                       |
| Analytics & governance depth          | **8.5**       | Genuinely strong - this is the part of the RFP most vendors will under-build, and it's well-built here.                                                               |
| Demo polish / professional readiness  | **5.5**       | Visible debug/mock language ("UI-only for the demo," "(mock)", "Interview prototype") undercuts the "market maturity" story HCPS explicitly said it's evaluating for. |
| Overall (average)                     | **6.75**      | Strong bones, real gaps in coverage and polish - both fixable in the time remaining.                                                                                  |

# 6\. Full Improvement List - Ranked to Exceed Expectations

## 6.1 Must-fix before July 20 (highest priority - closes mandatory-scope gaps)

- Build and show a real UC1 chatbot conversation: multilingual mid-conversation switch, visible source attribution (internal HCPS vs. public web), explicit AI self-identification, and the escalation path ("Would you like to speak with someone?" → transcript emailed to <helpdesk@henrico.k12.va.us>). This is named almost verbatim in the RFP text.
- Build and show the UC2 Socratic tutor conversation, proving it walks a student through the thought process instead of giving the answer. This is the single most repeated pedagogical requirement in the RFP - expect it to be the first thing a technically literate evaluator asks to see live.
- Build and show the UC5 Division Decision Support screen: interactive querying with a query-refinement prompt, and a root-cause analysis output (the Q&A's own worked example - explaining an 8th-grade math score decline via attendance, staffing, pacing, and scheduling - is a ready-made script to demo against).
- Strip developer/debug language from every user-visible or evaluator-visible screen: "Filters apply client-side to bundled JSON (12 rows)," "Range preset is UI-only for the demo," "Model version tag (G5): GAI-Prototype v1.0 (mock)," and "Interview prototype - sign in to explore (mock SSO)." HCPS explicitly said a demo is meant to show "maturity in the GAI market" - labeling the login screen as an interview prototype undercuts that framing before the meeting even starts.
- Verify RTL rendering actually works for Arabic (العربية) and Dari (دری) before the Responsible AI panel claims it under the Equity & Inclusion principle. Only Vietnamese carries a working "(demo)" tag in the language switcher - don't put an unverified claim inside the one panel designed to build trust.
- Reconcile the pricing numbers before the interview: the Attachment N pricing workbook totals \$450,000 for Year 1 (all 5 use cases) and \$2,304,182 over 10 years; the written proposal narrative separately states "Total Cost Initial Term (Implementation + Year 1) = \$730,000." Price is worth 15 of 100 points and the invitation letter explicitly says to "be prepared to negotiate proposed pricing" - a mismatch here is the easiest, most avoidable point evaluators can catch.

## 6.2 High-impact adds (turn "compliant" into "clearly best-in-field")

- Label each screen with the exact Attachment J use case it satisfies (e.g., a small "Use Case 4: Master Scheduling & Data Analysis" tag). Evaluators are scoring against that attachment - make it effortless for them to check boxes while you talk.
- Surface a visible "prompt/context used" disclosure in at least one response screen. The RFP explicitly requires showing (i) AI awareness, (ii) source attribution, (iii) prompt/context, (iv) model versioning, and (v) provenance - the demo currently evidences (i), (ii) partially, and (iv) partially, but not (iii) or (v) anywhere visible.
- Add a one-line citation under each "Suggested Intervention Plan" item (e.g., "Based on: HCPS MTSS framework"). Ties directly to the RFP phrase "suggested interventions supported by research or district-defined best practices" and reinforces Explainability with almost no build cost.
- Add one screen showing a human reviewer triaging a flagged/escalated item from the audit log. You already have severity levels and statuses (Escalated, Under review, Resolved) - showing a person acting on one is a concrete, visual proof of "Human Oversight and Control," which is otherwise just implied.
- Ground the demo in HCPS's real, named systems: add a small "Connected sources" strip (PowerSchool 25.3.x, Schoology, Performance Matters, EntraID, Clever) to the Master Schedule Builder or Analytics screen. Costs almost nothing, and signals you read Addendum 3 closely rather than building a generic ed-tech mockup.
- Show at least one screen at a mobile/responsive breakpoint. The RFP explicitly requires iOS, Android, Chromebook, and Windows compatibility, and this is currently unverifiable - even a simple resized screenshot closes the gap.
- Make the "model-agnostic, no vendor lock-in" pitch tangible: a small settings/model-routing view (GPT-4 / Gemini / Copilot-aligned / LLaMA options) turns a claim that currently lives only in the written proposal text into something evaluators can see and remember.
- Run the live walkthrough in the RFP's own order - UC1 → UC2 → UC3 → UC4 → UC5 - so the panel can literally check off Attachment J while watching. Small thing, but it signals discipline, which matters given the proposal already states "no exceptions taken" and "no additional assumptions."

## 6.3 Polish (nice-to-have, do if time allows)

- Add explicit WCAG 2.1 AA / Section 508 / VA IT Accessibility Act (§2.2-3500) callouts somewhere in the Responsible AI panel or a dedicated accessibility screen, even if just a checklist of what's been tested.
- Show the SOC 2 Type II / ISO 27001 status explicitly and honestly (Q&A confirmed "in process" is an acceptable answer - don't let the trust panel imply full attainment if it isn't there yet).
- Consider a brief "why this beats a rebranded chatbot" visual - the written proposal explicitly denies being a rebranded commercial product; a one-slide architecture diagram (ingestion → RAG/knowledge → orchestration/guardrails → model routing → role-based UI → monitoring) would make that claim visible rather than asserted.

# 7\. Internal Consistency Issues Worth Resolving First

- 30ms figure: The RFP literally says "response time average under 30 milliseconds per request." Q&A clarified this means network latency to a Henrico-region broadband user, not full LLM response time (realistic ranges given: seconds for simple prompts, ~15s for complex, up to ~30s for in-depth/visualizations). If the presentation repeats "sub-30ms average response time" without that clarification, a technical evaluator may read it as an implausible LLM latency claim - state it precisely as network latency.
- Five vs. six languages: RFP body text says "top five languages" in one place but explicitly lists six (English, Spanish, Arabic, Dari, Portuguese, Vietnamese) elsewhere. Treat six as the operative requirement - this matches what the demo's language switcher already shows, so no change needed there, just be ready to explain the discrepancy if asked.
- PowerSchool integration direction: Q&A confirmed data flows are consumption-only, one-directional out of PowerSchool (no write-back). Make sure nothing in the Master Schedule Builder demo implies the system pushes changes back into PowerSchool directly - HCPS was explicit that it will not.

# 8\. Summary

The prototype is a genuinely strong start - better than a typical interview-stage mockup - with two screens (Master Schedule Builder and Data Analysis) that are ready to lead with today. The gap between where it is and "exceeds expectations against HCPS's own rubric" is specific and closeable: three missing conversational screens (UC1, UC2, UC5), a copy/polish pass to remove debug language, a couple of unverified trust-panel claims to firm up, and one pricing reconciliation. None of that requires rethinking the design - it requires finishing it.

**Prioritize in this order: (1) UC1/UC2/UC5 screens, since they close mandatory-scope gaps scored inside the 40-point Technical criterion; (2) the debug-language cleanup, since it's fast and directly protects the "market maturity" narrative HCPS said it's judging; (3) the pricing reconciliation, since it's a 15-point line item and the easiest thing for evaluators to catch; (4) everything in Section 6.2, time permitting.**