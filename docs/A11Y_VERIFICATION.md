# Accessibility Verification — Interview Demo

**Date:** July 12, 2026  
**App:** `hcps-gai-prototype`  
**Target:** WCAG 2.1 AA sanity check (local Lighthouse ≥ 90 — not formal certification)

---

## Implemented for interview

| Item | Status | Notes |
|------|--------|-------|
| Skip link to `#main-content` | Done | `SkipLink.jsx` in `AppShell` |
| Visible `:focus-visible` rings | Done | `a11y.css` + `--focus-ring` tokens |
| `aria-live="polite"` on chat surfaces | Done | UC1, UC2, UC5 |
| Modal focus trap + Escape | Done | `useFocusTrap.js` — Escalation, G7, Models, UC1 chat |
| RTL `dir=rtl` for Arabic/Dari | Done | Chat containers + global CSS |
| `prefers-reduced-motion` | Done | `a11y.css` |
| Self-hosted fonts (offline) | Done | Public Sans woff2 in `src/assets/fonts/` |

---

## Manual smoke (before July 20)

Run the [DEMO_WALKTHROUGH.md](./DEMO_WALKTHROUGH.md) path **keyboard-only**:

1. Tab to Skip link → Enter → main content  
2. UC1: Open chat → Tab through Copy, source panel, feedback, send  
3. Thumbs-down → Escalation modal → Tab trapped → Escape closes  
4. Responsible AI panel → Tab trapped → Escape closes  
5. Models panel → Tab trapped → Escape closes  
6. Switch to العربية → verify RTL chat layout  

---

## Lighthouse (local)

```bash
cd hcps-gai-prototype
npm run dev
# Chrome DevTools → Lighthouse → Accessibility category on /
```

Record score here after run:

| Page | Accessibility score | Date |
|------|---------------------|------|
| `/` (landing) | _Run locally_ | |
| `/homepage` (UC1 chat) | _Run locally_ | |

**Note:** Formal WCAG 2.1 AA / Section 508 / VA IT Access Act certification is a **production** deliverable — the Responsible AI panel states alignment is **in progress**.

---

## Known limits (honest for evaluators)

- No third-party VPAT or audit report  
- Family/staff page chrome remains mostly English (chat + family VI content localized)  
- Empathy/sentiment NLP not implemented (scripted tone only)
